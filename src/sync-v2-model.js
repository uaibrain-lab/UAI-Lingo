// Protocolo de sincronização v2 — modelo puro (sem Firebase, sem DOM).
//
// Problema do v1: um documento "main" com sessões/revisões e 16 blocos fixos de
// 120 itens, reescritos por inteiro. Com milhares de lições isso estoura os limites
// de 1 MiB por documento e obriga a recusar (ou cortar) o histórico.
//
// v2 grava o progresso em BLOCOS pequenos e estáveis, em users/{uid}/sync2/{chunkId}:
//   ses_DDDDDD_S  sessões imutáveis, por dia UTC (DDDDDD = dias desde 1970) ; desde 23/12/2026, por quinzena) e hash(id)%4
//   day_XXXXXXXX  arquivo de mudanças de UM aparelho desde a última consolidação (chaves "tipo|chave")
//   rev_NNN       revisões espaçadas, 128 blocos; agrupadas por lição (uma lição = um bloco)
//   wri_NN        anotações, 64 blocos por hash da chave
//   mst_NN        domínio de lições, 16 blocos
//   wav_N         dispensas de unidade, 8 blocos
//   onb_0, vid_0  onboarding por curso e vídeos assistidos
// Cada bloco é { schemaVersion:2, kind, items:{chave:valor}, rev:<serverTimestamp> }.
// Um exercício concluído altera poucos blocos; a sincronização escreve só os blocos
// cujo hash mudou e lê só os blocos com rev >= cursor.
import {serializeCloudSession,mergeWriting} from './account-sync-model.js';
import {mergeProgress} from './store.js';

export const SYNC2=Object.freeze({
 collection:'sync2',
 schemaVersion:2,
 maxChunkBytes:900_000, // Firestore limita 1 MiB por documento; margem para metadados.
 maxItemBytes:8_192,
 limits:Object.freeze({ses:600,rev:1500,wri:100,mst:1500,wav:400,onb:200,day:2000,vid:2000}),
 shards:Object.freeze({ses:4,rev:128,wri:64,mst:16,wav:8})
});
export const CHUNK_ID_PATTERN=/^(ses_[0-9]{6}_[0-3]|rev_(0[0-9]{2}|1[01][0-9]|12[0-7])|wri_([0-5][0-9]|6[0-3])|mst_(0[0-9]|1[0-5])|wav_[0-7]|onb_0|vid_0|day_[a-z0-9]{8})$/;
const KEY_PATTERN=/^(?!__.*__$).{1,180}$/s;
const NOTE_PATTERN=/^[a-z0-9:_-]{1,130}$/i;
const SLUG_PATTERN=/^[a-z0-9-]{1,70}$/;
const num=x=>Number.isFinite(Number(x))?Number(x):0;
// Bytes UTF-8 de um valor JSON; o caminho rápido evita codificar textos que certamente cabem (até 3 bytes por unidade).
function fits(text,max){return text.length*3<=max||new TextEncoder().encode(text).length<=max;}
const pad=(n,w)=>String(n).padStart(w,'0');

export function fnv32(text,seed=2166136261){let h=seed>>>0;for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
// JSON com chaves ordenadas: o hash não pode depender da ordem de inserção entre dispositivos.
export function stable(x){
 if(Array.isArray(x)){let s='[';for(let i=0;i<x.length;i++)s+=(i?',':'')+stable(x[i]);return s+']';}
 if(x&&typeof x==='object'){let s='{',first=true;for(const k of Object.keys(x).sort()){const v=x[k];if(v===undefined)continue;s+=(first?'':',')+JSON.stringify(k)+':'+stable(v);first=false;}return s+'}';}
 return JSON.stringify(x)??'null';
}
// Hash de 64 bits (duas FNV-1a) do conteúdo canônico. Só detecta alteração; nunca decide conflitos.
export function chunkHash(items){const text=stable(items);return fnv32(text).toString(16).padStart(8,'0')+fnv32(text,0x9747b28c).toString(16).padStart(8,'0');}

// Exercícios têm IDs como "<lição>-q3" ou "<lição>-ex-<hash>"; revisões da mesma lição ficam juntas.
// Cartões de vocabulário dividem 4 blocos por curso: um treino de 15 palavras não pode virar 15 gravações.
export function reviewGroup(key){const card=/^(.+:cartao)-[0-9a-z]+$/.exec(String(key));if(card)return `${card[1]}#${fnv32(String(key))%4}`;return String(key).replace(/-(?:q\d+|[a-z]{1,6}-[0-9a-f]{8,16})$/,'');}
export function sessionDay(timestamp){return Math.min(999999,Math.max(0,Math.floor(num(timestamp)/86_400_000)));}
// Desde 23/12/2026 as sessões são agrupadas por quinzena: um aparelho novo lê ~100 blocos por ano, não um por dia.
// Dias anteriores mantêm o endereço antigo: nada é reenviado.
export const SESSION_WINDOW_FROM=20810,SESSION_WINDOW_DAYS=14;
// Sessões com data anterior a 2024 (relógio errado) vão para o bloco do dia 0, como as sem data: as regras só aceitam dias de 2024 em diante.
export const SESSION_MIN_DAY=19723;
export function sessionChunkId(session){const raw=sessionDay(session.timestamp),day=raw<SESSION_MIN_DAY?0:raw,start=day>=SESSION_WINDOW_FROM?SESSION_WINDOW_FROM+Math.floor((day-SESSION_WINDOW_FROM)/SESSION_WINDOW_DAYS)*SESSION_WINDOW_DAYS:day;return `ses_${pad(start,6)}_${fnv32(session.id)%SYNC2.shards.ses}`;}
export const reviewChunkId=key=>`rev_${pad(fnv32(reviewGroup(key))%SYNC2.shards.rev,3)}`;
// Progresso de caracteres ("chr:<idioma>:u<hex>"): 4 blocos por idioma, para um treino gravar poucos documentos.
export function writingChunkId(key){const c=/^(chr:[a-z]{2}):u([0-9a-f]+)$/.exec(key);return `wri_${pad(c?fnv32(c[1])%16*4+(fnv32(key)>>>8)%4:fnv32(key)%SYNC2.shards.wri,2)}`;}
export const masteryChunkId=key=>`mst_${pad(fnv32(key)%SYNC2.shards.mst,2)}`;
export const waiverChunkId=key=>`wav_${fnv32(key)%SYNC2.shards.wav}`;
export const kindOf=id=>String(id).split('_')[0];

function plain(value,what){
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error(`${what} incompatível com a nuvem. Nenhum dado foi enviado; exporte o backup JSON.`);
 const text=JSON.stringify(value);
 if(!fits(text,SYNC2.maxItemBytes))throw Error(`${what} grande demais para sincronizar. Nenhum dado foi omitido ou enviado; exporte o backup JSON.`);
 return JSON.parse(text);
}
function put(chunks,id,key,value){
 const kind=kindOf(id);let chunk=chunks.get(id);
 if(!chunk){chunk={kind,items:{}};chunks.set(id,chunk);}
 chunk.items[key]=value;
}

// Converte o estado local em blocos. Falha fechada: nunca descarta nem corta registros.
export function buildChunks(state){
 const chunks=new Map();
 const seen=new Set();
 for(const session of state.sessions||[]){
  const stored=serializeCloudSession(session);
  if(!KEY_PATTERN.test(stored.id))throw Error('ID de sessão incompatível com a nuvem. Nenhum histórico foi enviado; exporte seu backup.');
  if(seen.has(stored.id))throw Error('Há sessões com IDs duplicados. Nenhum histórico foi enviado; exporte seu backup.');
  seen.add(stored.id);put(chunks,sessionChunkId(stored),stored.id,stored);
 }
 for(const [key,review] of Object.entries(state.reviews||{})){
  if(!KEY_PATTERN.test(key))throw Error('Histórico de revisão incompatível com a nuvem. Exporte o backup JSON; nenhum dado foi enviado.');
  put(chunks,reviewChunkId(key),key,plain(review,'Registro de revisão'));
 }
 for(const [key,text] of Object.entries(state.writing||{})){
  if(!NOTE_PATTERN.test(key)||typeof text!=='string'||text.length>6000)throw Error('Uma anotação não cabe no formato de sincronização. Exporte o backup JSON; nada foi enviado.');
  put(chunks,writingChunkId(key),key,{text,at:Math.max(0,num(state.writingUpdatedAt?.[key]))});
 }
 for(const [courseId,lessons] of Object.entries(state.mastery||{})){
  if(!SLUG_PATTERN.test(courseId)||!lessons||typeof lessons!=='object')continue;
  for(const [lessonId,at] of Object.entries(lessons)){
   if(!SLUG_PATTERN.test(lessonId)||!Number.isFinite(Number(at)))continue;
   const key=`${courseId}:${lessonId}`;put(chunks,masteryChunkId(key),key,Number(at));
  }
 }
 for(const waiver of state.waivers||[]){
  if(!waiver?.courseId||!waiver?.unitId||!Array.isArray(waiver.lessonIds))continue;
  const key=`${waiver.courseId}:${waiver.unitId}`;
  if(!KEY_PATTERN.test(key))throw Error('Dispensa de unidade incompatível com a nuvem. Exporte o backup JSON; nada foi enviado.');
  put(chunks,waiverChunkId(key),key,plain(waiver,'Dispensa de unidade'));
 }
 for(const [courseId,value] of Object.entries(state.courseOnboarding||{})){
  if(!KEY_PATTERN.test(courseId))throw Error('Diagnóstico de curso incompatível com a nuvem. Exporte o backup JSON; nada foi enviado.');
  put(chunks,'onb_0',courseId,plain(value,'Diagnóstico de curso'));
 }
 for(const [key,value] of Object.entries(state.videoWatched||{})){
  if(!KEY_PATTERN.test(key)||!Number.isFinite(Number(value)))continue;
  put(chunks,'vid_0',key,Number(value));
 }
 for(const [id,chunk] of chunks){
  const count=Object.keys(chunk.items).length;
  if(count>SYNC2.limits[chunk.kind])throw Error(`O bloco ${id} excedeu ${SYNC2.limits[chunk.kind]} registros. Nada foi omitido ou enviado; exporte o backup JSON.`);
  if(!fits(JSON.stringify(chunk.items),SYNC2.maxChunkBytes))throw Error(`O bloco ${id} excedeu o tamanho seguro. Nada foi omitido ou enviado; exporte o backup JSON.`);
 }
 return chunks;
}
export function validateForCloud(state){const chunks=buildChunks(state);let items=0;for(const c of chunks.values())items+=Object.keys(c.items).length;return {schemaVersion:SYNC2.schemaVersion,chunks:chunks.size,items};}

// Espelho exato das regras do Firestore para documentos de users/{uid}/sync2.
export function validateChunkDoc(id,data){
 const fail=m=>{throw Error(`Regras recusariam ${id}: ${m}`);};
 if(!CHUNK_ID_PATTERN.test(id))fail('id de bloco inválido');
 if(!data||typeof data!=='object')fail('documento vazio');
 const extra=Object.keys(data).filter(k=>!['schemaVersion','kind','items','rev'].includes(k));
 if(extra.length)fail('campos não previstos '+extra.join(','));
 if(data.schemaVersion!==SYNC2.schemaVersion)fail('schemaVersion');
 if(data.kind!==kindOf(id))fail('kind não corresponde ao id');
 if(!data.items||typeof data.items!=='object'||Array.isArray(data.items))fail('items deve ser mapa');
 if(Object.keys(data.items).length>SYNC2.limits[data.kind])fail('registros acima do limite');
 if(data.rev===undefined||data.rev===null)fail('rev ausente');
 return true;
}

// Mescla dois mapas de um mesmo bloco. Nunca descarta chaves; só escolhe a versão mais informativa por chave.
const detailScore=x=>Array.isArray(x?.details)?x.details.length+2*x.details.filter(d=>typeof d?.id==='string'&&d.id).length:0;
export function mergeItems(kind,local,remote){
 const out={...(remote||{})};
 for(const [key,mine] of Object.entries(local||{})){
  const theirs=out[key];
  if(theirs===undefined){out[key]=mine;continue;}
  switch(kind){
   case 'ses':out[key]=detailScore(theirs)>detailScore(mine)?{...mine,details:theirs.details}:mine;break;
   case 'rev':out[key]=num(mine?.last)>=num(theirs?.last)?mine:theirs;break;
   case 'wri':out[key]=num(mine?.at)>=num(theirs?.at)?mine:theirs;break;
   case 'mst':case 'vid':out[key]=Math.max(num(mine),num(theirs));break;
   case 'wav':out[key]=num(mine?.timestamp)>=num(theirs?.timestamp)?mine:theirs;break;
   case 'onb':out[key]=num(mine?.at)>=num(theirs?.at)?mine:theirs;break;
   default:out[key]=mine;
  }
 }
 return out;
}

// Horário de cada registro, para separar o que mudou desde a última consolidação.
const itemTime=(kind,v)=>kind==='ses'||kind==='wav'?num(v?.timestamp):kind==='rev'?num(v?.last):kind==='wri'||kind==='onb'?num(v?.at):num(v);
// Arquivo de mudanças: só os registros recentes dos blocos alterados. Retorna null se algum bloco mudou por um registro
// antigo (ex.: backup importado) ou se ficou grande: nesses casos os blocos definitivos são gravados.
export function buildDelta(dirty,since,{maxItems=1200,maxBytes=250_000}={}){
 const items={};let count=0;
 for(const {kind,items:all} of dirty){let hit=false;
  for(const [key,v] of Object.entries(all)){const t=itemTime(kind,v);if(t&&t<since)continue;items[`${kind}|${key}`]=v;hit=true;if(++count>maxItems)return null;}
  if(!hit)return null;}
 return fits(JSON.stringify(items),maxBytes)?items:null;
}
export function splitDelta(items){const out={};for(const [k,v] of Object.entries(items||{})){const i=k.indexOf('|');if(i===3)(out[k.slice(0,3)]??={})[k.slice(4)]=v;}return Object.entries(out).map(([kind,items])=>({kind,items}));}

// Incorpora blocos remotos ao estado local usando as mesmas regras do restante do app.
export function foldChunks(local,docs){
 if(!docs.length)return local;
 const remote={sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{},videoWatched:{}};let notes={};
 for(const doc of docs.flatMap(d=>d.kind==='day'?splitDelta(d.items):[d])){
  const items=doc.items||{};
  switch(doc.kind){
   case 'ses':remote.sessions.push(...Object.values(items));break;
   case 'rev':remote.reviews=mergeItems('rev',items,remote.reviews);break; // a mesma chave pode estar em dois blocos
   case 'wri':notes=mergeItems('wri',items,notes);break;
   case 'mst':for(const [key,at] of Object.entries(items)){const i=key.indexOf(':');if(i<1)continue;const c=key.slice(0,i),l=key.slice(i+1);const m=remote.mastery[c]??={};m[l]=Math.max(num(m[l]),num(at));}break;
   case 'wav':remote.waivers.push(...Object.values(items));break;
   case 'onb':Object.assign(remote.courseOnboarding,items);break;
   case 'vid':Object.assign(remote.videoWatched,items);break;
  }
 }
 let merged=mergeProgress(local,remote);
 // mergeProgress dá preferência ao dispositivo local; aqui vence o registro mais recente.
 const courseOnboarding={...merged.courseOnboarding},videoWatched={...merged.videoWatched};
 for(const [k,v] of Object.entries(remote.courseOnboarding))if(num(v?.at)>num(courseOnboarding[k]?.at))courseOnboarding[k]=v;
 for(const [k,v] of Object.entries(remote.videoWatched))videoWatched[k]=Math.max(num(videoWatched[k]),num(v));
 merged={...merged,courseOnboarding,videoWatched};
 return Object.keys(notes).length?mergeWriting(merged,notes):merged;
}
