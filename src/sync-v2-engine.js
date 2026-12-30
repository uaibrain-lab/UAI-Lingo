// Motor de sincronização v2 — puro e testável. O acesso ao Firestore entra por "backend".
//
// backend.queryChanged(cursor)    -> [{id,kind,items,rev}]  todos os blocos com rev > cursor (rev em MICROssegundos do servidor)
// backend.countAll()              -> número de blocos na nuvem (1 leitura); opcional
// backend.commit(entries)         -> [{id,kind,items}]      transação: lê, mescla (mergeItems), grava só se mudou
// backend.putDelta(id,items)      grava o arquivo de mudanças deste aparelho (1 gravação, 0 leituras); opcional
// backend.readLegacy(knownRev)    -> null | {rev,main,writing[],sessions[]}   documentos do protocolo v1
import {mergeProgress} from './store.js';
import {mergeWriting} from './account-sync-model.js';
import {buildChunks,chunkHash,foldChunks,mergeItems,buildDelta} from './sync-v2-model.js';

// overlapUs: o rev é o horário da requisição, não o do commit; uma transação ainda em curso pode aparecer
// com rev um pouco anterior ao de outro bloco já lido. Por isso o cursor só encosta no maior rev quando ele
// já tem mais de overlapUs; a reconciliação completa semanal cobre qualquer exceção remanescente.
export const V2_POLICY=Object.freeze({fullReconcileMs:7*86_400_000,legacyCheckMs:6*3_600_000,commitGroup:25,maxPasses:3,overlapUs:10_000_000,
 // O arquivo de mudanças é incorporado aos blocos definitivos a cada 3 dias (ou antes, se crescer demais).
 consolidateMs:3*86_400_000,deltaMarginMs:3_600_000,
 // Orçamento por aparelho e por dia (UTC), bem abaixo da cota do projeto, e teto de blocos gravados por execução.
 dailyReads:600,dailyWrites:300,maxChunksPerRun:100});
const isHash=x=>typeof x==='string'&&/^[0-9a-f]{16}$/.test(x);

export function normalizeMeta(meta){
 const hashes={};
 if(meta&&typeof meta==='object'&&meta.hashes&&typeof meta.hashes==='object')
  for(const [id,h] of Object.entries(meta.hashes))if(isHash(h))hashes[id]=h;
 const n=k=>Number.isSafeInteger(meta?.[k])&&meta[k]>=0?meta[k]:0;
 const u=meta?.usage,usage={day:typeof u?.day==='string'?u.day.slice(0,10):'',reads:Number.isSafeInteger(u?.reads)&&u.reads>=0?u.reads:0,writes:Number.isSafeInteger(u?.writes)&&u.writes>=0?u.writes:0};
 return {cursor:n('cursor'),hashes,legacyRev:Number.isSafeInteger(meta?.legacyRev)?meta.legacyRev:null,legacyCheckedAt:n('legacyCheckedAt'),fullAt:n('fullAt'),baseAt:n('baseAt'),usage};
}

function foldLegacy(state,legacy){
 let merged=legacy.main?mergeProgress(state,legacy.main):state;
 for(const doc of legacy.sessions||[])if(doc)merged=mergeProgress(merged,{sessions:doc.sessions||[]});
 for(const doc of legacy.writing||[])if(doc)merged=mergeWriting(merged,doc.writing||{});
 return merged;
}
function dirtyChunks(state,hashes){
 const dirty=[];
 for(const [id,{kind,items}] of buildChunks(state))if(hashes[id]!==chunkHash(items))dirty.push({id,kind,items});
 return dirty;
}

// O bloco remoto pode ter itens a mais que o local distribui em outro bloco (mudança de agrupamento). Se o local não
// acrescenta nada, guarda-se o hash LOCAL: assim o bloco não parece alterado para sempre nem é relido a cada sincronização.
function settleHashes(state,docs,hashes){
 if(!docs.length)return;
 const mine=buildChunks(state);
 for(const doc of docs){const local=mine.get(doc.id);if(!local)continue;
  if(chunkHash(mergeItems(doc.kind,local.items,doc.items))===chunkHash(doc.items))hashes[doc.id]=chunkHash(local.items);}
}

export async function syncV2({local,meta,backend,write=true,device=null,now=Date.now(),policy=V2_POLICY}){
 let m=normalizeMeta(meta),state=local;
 const stats={fetched:0,applied:0,written:0,passes:0,fullReconcile:false,weeklyCheck:false,committed:0,delta:false,legacyImported:false,legacyChecked:false};
 // Reconciliação completa periódica (e em dispositivo novo): relê tudo e reconstrói os hashes.
 // Orçamento diário: ao esgotar, falha como cota (o agendador espera 1 h e o app segue funcionando offline).
 const today=new Date(now).toISOString().slice(0,10);
 if(m.usage.day!==today)m={...m,usage:{day:today,reads:0,writes:0}};
 if(m.usage.reads>=policy.dailyReads||(write&&m.usage.writes>=policy.dailyWrites))
  throw Object.assign(Error('Limite diário gratuito de sincronização deste aparelho atingido. O progresso continua salvo localmente e será enviado depois.'),{code:'resource-exhausted'});
 // Conferência semanal: em vez de reler tudo, relê só o que mudou desde a última e compara a contagem de blocos.
 // Releitura completa apenas em aparelho novo, sem metadados ou se a contagem não bater.
 let since=m.cursor;
 if(m.fullAt===0||now-m.fullAt>policy.fullReconcileMs){
  if(m.fullAt&&m.cursor&&backend.countAll&&Object.keys(m.hashes).length){stats.weeklyCheck=true;since=Math.max(0,Math.min(m.cursor,m.fullAt*1000)-policy.overlapUs);m={...m,fullAt:now};}
  else{m={...m,cursor:0,hashes:{},fullAt:now};since=0;stats.fullReconcile=true;}
 }
 // Dados do protocolo v1 são importados uma vez e conferidos de tempos em tempos; nunca apagados.
 if(backend.readLegacy&&(m.legacyCheckedAt===0||now-m.legacyCheckedAt>=policy.legacyCheckMs)){
  const legacy=await backend.readLegacy(m.legacyRev);
  m={...m,legacyCheckedAt:now};stats.legacyChecked=true;
  if(legacy){state=foldLegacy(state,legacy);m={...m,legacyRev:legacy.rev};stats.legacyImported=true;}
 }
 let docs=await backend.queryChanged(since);stats.fetched=docs.length;
 if(stats.weeklyCheck&&await backend.countAll()!==new Set([...Object.keys(m.hashes),...docs.map(d=>d.id)]).size){
  m={...m,cursor:0,hashes:{}};stats.fullReconcile=true;docs=await backend.queryChanged(0);stats.fetched+=docs.length;
 }
 let newest=0;const hashes={...m.hashes},fresh=[];
 for(const doc of docs){
  newest=Math.max(newest,doc.rev);
  const h=chunkHash(doc.items);
  if(hashes[doc.id]===h)continue; // o próprio bloco já conhecido (limite do cursor ou escrita deste aparelho)
  fresh.push(doc);hashes[doc.id]=h;
 }
 state=foldChunks(state,fresh);stats.applied=fresh.length;settleHashes(state,fresh,hashes);
 const cursor=newest===0?m.cursor:Math.max(m.cursor,now*1000-newest>policy.overlapUs?newest:newest-policy.overlapUs);
 m={...m,cursor,hashes};
 let converged=true;
 const deltaId=/^[a-z0-9]{8}$/.test(device||'')&&backend.putDelta?`day_${device}`:null;
 let consolidate=write;
 if(write&&deltaId&&m.baseAt&&!stats.fullReconcile&&now>=m.baseAt&&now-m.baseAt<policy.consolidateMs){
  // Caso comum: tudo o que este aparelho mudou desde a última consolidação vai num único documento só dele.
  const dirty=dirtyChunks(state,m.hashes),delta=dirty.length?buildDelta(dirty,m.baseAt-policy.deltaMarginMs):{};
  if(delta){consolidate=false;stats.delta=true;
   if(dirty.length){const h=chunkHash(delta);if(m.hashes[deltaId]!==h){await backend.putDelta(deltaId,delta);m.hashes[deltaId]=h;stats.written++;}}}
 }
 if(consolidate){
  converged=false;
  for(let pass=0;pass<policy.maxPasses;pass++){
   const all_dirty=dirtyChunks(state,m.hashes);
   if(!all_dirty.length){converged=true;break;}
   // Teto por execução e pelo que resta do orçamento do dia; o restante segue pendente (converged=false).
   const room=Math.max(0,Math.min(policy.maxChunksPerRun-stats.written,policy.dailyWrites-m.usage.writes-stats.written));
   const dirty=all_dirty.slice(0,room);
   if(!dirty.length)break;
   stats.passes++;
   const all=[];
   for(let i=0;i<dirty.length;i+=policy.commitGroup){
    const finals=await backend.commit(dirty.slice(i,i+policy.commitGroup));
    for(const f of finals){m.hashes[f.id]=chunkHash(f.items);if(f.wrote!==false)stats.written++;}
    all.push(...finals);stats.committed+=finals.length;
   }
   state=foldChunks(state,all); // uma única mesclagem por rodada (CPU baixa em celulares)
   settleHashes(state,all,m.hashes);
  }
  if(converged)m={...m,baseAt:now};
  // Se as rodadas se esgotaram sem estabilizar, o app mantém o estado "pendente" e tenta de novo depois.
 }
 // Contabilidade aproximada de leituras (consultas, legado e releitura nas transações) e gravações.
 m={...m,usage:{day:m.usage.day,reads:m.usage.reads+Math.max(1,stats.fetched)+(stats.legacyImported?17:1)*(stats.legacyChecked?1:0)+(stats.weeklyCheck?1:0)+stats.committed,writes:m.usage.writes+stats.written}};
 return {...state,cloudRevision:m.cursor,cloudV2:m,cloudConverged:converged,cloudStats:stats};
}
