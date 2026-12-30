import {isRenderableCourse} from './course-validate.js';
const DB='uaibrain-linguas-db';const KEY='state';
export const blank=()=>({schemaVersion:1,sessions:[],reviews:{},mastery:{},writing:{},writingUpdatedAt:{},ownerUid:null,customVideos:[],videoWatched:{},waivers:[],courseOnboarding:{},customCourses:[],settings:{name:'Estudante',theme:'auto',dailyGoal:30,courseId:'en-pt-a1'},updatedAt:Date.now()});
// IndexedDB v3: o progresso deixa de ser um único registro. Sessões, revisões, domínio, anotações e vídeos
// assistidos ficam em stores próprios, uma entrada por chave, e cada exercício grava SÓ as entradas alteradas
// (diferença contra uma cópia-sombra em memória). O registro "kv" guarda apenas o restante, pequeno.
// Registros antigos (v1/v2, estado inteiro em "kv") são lidos e migrados na primeira gravação, atomicamente.
const COURSE_STORE='courses';
const MAP_STORES=['sessions','reviews','mastery','writing','watched'];
const STORAGE_FORMAT=3;
function open(){return new Promise((res,rej)=>{if(!('indexedDB' in window))return rej(Error('IndexedDB indisponível'));const request=indexedDB.open(DB,3);request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains('kv'))db.createObjectStore('kv');if(!db.objectStoreNames.contains(COURSE_STORE))db.createObjectStore(COURSE_STORE);for(const name of MAP_STORES)if(!db.objectStoreNames.contains(name))db.createObjectStore(name);};request.onsuccess=()=>res(request.result);request.onerror=()=>rej(request.error);});}
const MASTERY_SEP='\u0000';
async function read(){const db=await open();return new Promise((res,rej)=>{
 const tx=db.transaction(['kv',COURSE_STORE,...MAP_STORES],'readonly');
 const r=tx.objectStore('kv').get(KEY);const all=tx.objectStore(COURSE_STORE).getAll();
 const maps=Object.fromEntries(MAP_STORES.map(n=>[n,{keys:tx.objectStore(n).getAllKeys(),values:tx.objectStore(n).getAll()}]));
 tx.oncomplete=()=>{db.close();const state=r.result;const saved=all.result||[];if(state&&saved.length)state.customCourses=saved;
  let modern=false;
  if(state&&state.storage===STORAGE_FORMAT){
   modern=true;
   const zip=n=>maps[n].keys.result.map((k,i)=>[k,maps[n].values.result[i]]);
   state.sessions=maps.sessions.values.result;
   state.reviews=Object.fromEntries(zip('reviews'));
   const mastery={};for(const [k,v] of zip('mastery')){const i=String(k).indexOf(MASTERY_SEP);if(i<1)continue;(mastery[k.slice(0,i)]??={})[k.slice(i+1)]=v;}
   state.mastery=mastery;
   const writing={},writingUpdatedAt={};for(const [k,v] of zip('writing')){writing[k]=v.text;writingUpdatedAt[k]=v.at;}
   state.writing=writing;state.writingUpdatedAt=writingUpdatedAt;
   state.videoWatched=Object.fromEntries(zip('watched'));
  }
  res(state?{state,modern}:undefined);};
 tx.onerror=()=>{db.close();rej(tx.error);};});}

// ---- Cópia-sombra do que já está gravado + cálculo das diferenças ----
let shadow=null,needFull=true,previousCourseIds=null,courseRevision=0,courseDirty=false,coursesSnapshot=[],coursesSnapshotRevision=null,kvFingerprint=null;
const freshShadow=()=>({sessions:new Map(),reviews:new Map(),mastery:new Map(),writing:new Map(),writingAt:new Map(),watched:new Map()});
const sameFlat=(a,b)=>{if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object')return false;const ka=Object.keys(a);if(ka.length!==Object.keys(b).length)return false;for(const k of ka){if(a[k]!==b[k])return false;}return true;};
// Sessões são imutáveis; o único campo que cresce é o rastro por questão.
const sameSession=(a,b)=>a.id===b.id&&a.timestamp===b.timestamp&&a.correct===b.correct&&a.total===b.total&&a.xp===b.xp&&a.lessonId===b.lessonId&&(a.details?.length||0)===(b.details?.length||0);
function diffMap(sh,iterate,same,copy){
 const puts=[];let visited=0;
 iterate((k,v)=>{visited++;
  const old=sh.get(k);
  if(old===v){if(v===undefined&&!sh.has(k)){puts.push([k,copy(v)]);sh.set(k,v);}}
  else if(old===undefined&&!sh.has(k)){puts.push([k,copy(v)]);sh.set(k,v);}
  else{if(!same(old,v))puts.push([k,copy(v)]);sh.set(k,v);}
 });
 const dels=[];
 if(sh.size!==visited){const seen=new Set();iterate(k=>seen.add(k));for(const k of [...sh.keys()])if(!seen.has(k)){dels.push(k);sh.delete(k);}}
 return {puts,dels};
}
const prim=x=>x;
function diffAll(state){
 const sh=shadow;
 const sessions=diffMap(sh.sessions,cb=>{for(const s of state.sessions||[])if(s&&typeof s.id==='string')cb(s.id,s);},sameSession,structuredClone);
 const reviews=diffMap(sh.reviews,cb=>{for(const k in state.reviews)cb(k,state.reviews[k]);},sameFlat,structuredClone);
 const mastery=diffMap(sh.mastery,cb=>{const m=state.mastery||{};for(const c in m){const l=m[c];if(l&&typeof l==='object')for(const id in l)cb(c+MASTERY_SEP+id,l[id]);}},()=>false,prim);
 const watched=diffMap(sh.watched,cb=>{for(const k in state.videoWatched)cb(k,state.videoWatched[k]);},()=>false,prim);
 // Anotações: texto e data mudam juntos.
 const writing={puts:[],dels:[]},w=state.writing||{},at=state.writingUpdatedAt||{};let seen=0;
 for(const k in w){seen++;const text=w[k],stamp=Number(at[k])||0;if(sh.writing.get(k)!==text||sh.writingAt.get(k)!==stamp){writing.puts.push([k,{text,at:stamp}]);sh.writing.set(k,text);sh.writingAt.set(k,stamp);}}
 if(sh.writing.size!==seen){for(const k of [...sh.writing.keys()])if(!Object.hasOwn(w,k)){writing.dels.push(k);sh.writing.delete(k);sh.writingAt.delete(k);}}
 return {sessions,reviews,mastery,writing,watched};
}
// Parte do estado que vai à nuvem mas não vive em stores por chave (barato: não serializa as dispensas).
const cloudFingerprint=state=>{const w=state.waivers;return `${w?.length||0}:${w?.[w.length-1]?.timestamp??''}:${JSON.stringify(state.courseOnboarding||{})}`;};
const nonEmpty=o=>Object.values(o).some(x=>x.puts.length||x.dels.length);
/**
 * Calcula, de forma síncrona e barata, o que mudou desde a última gravação. Deve ser chamada logo após cada
 * alteração do estado; o resultado vai para save() e é aplicado em ordem. Não clona o histórico.
 * onChange(cloudChanged) roda antes do cálculo do "kv", para que marcadores de sincronização entrem no mesmo lote.
 */
export function prepareSave(state,revision=courseRevision,onChange=()=>{}){
 const full=needFull;
 if(full||!shadow){shadow=freshShadow();needFull=false;kvFingerprint=null;}
 const ops=diffAll(state);
 const cloudFp=cloudFingerprint(state);
 const cloudChanged=nonEmpty(ops)||cloudFp!==shadow.cloudFp;
 shadow.cloudFp=cloudFp;
 onChange(cloudChanged);
 const kvKey=JSON.stringify([state.ownerUid,state.settings,state.customVideos,state.schemaVersion])+cloudFp;
 let kv=null;
 if(full||kvKey!==kvFingerprint){
  kv={...state,customCourses:[],sessions:[],reviews:{},mastery:{},writing:{},writingUpdatedAt:{},videoWatched:{},storage:STORAGE_FORMAT};
  kv=structuredClone(kv);kvFingerprint=kvKey;
 }
 const ids=(state.customCourses||[]).map(c=>c.id).join('\0');
 let courses=null,courseCommit=null;
 if(previousCourseIds===null||ids!==previousCourseIds||courseDirty){
  if(coursesSnapshotRevision!==revision||previousCourseIds===null||ids!==previousCourseIds){coursesSnapshot=structuredClone(state.customCourses||[]);coursesSnapshotRevision=revision;}
  courses=coursesSnapshot;courseCommit={ids,revision};
 }
 return {format:STORAGE_FORMAT,full,ops,kv,courses,courseCommit,cloudChanged,live:()=>state};
}
async function applyPatch(patch){const db=await open();return new Promise((res,rej)=>{
 const tx=db.transaction(['kv',COURSE_STORE,...MAP_STORES],'readwrite');
 if(patch.full)for(const n of MAP_STORES)tx.objectStore(n).clear();
 const put=(store,{puts,dels})=>{const os=tx.objectStore(store);for(const [k,v] of puts)os.put(v,k);for(const k of dels)os.delete(k);};
 put('sessions',patch.ops.sessions);put('reviews',patch.ops.reviews);put('mastery',patch.ops.mastery);put('watched',patch.ops.watched);put('writing',patch.ops.writing);
 if(patch.kv)tx.objectStore('kv').put(patch.kv,KEY);
 if(patch.courses){const store=tx.objectStore(COURSE_STORE);store.clear();for(const c of patch.courses)store.put(c,c.id);}
 tx.oncomplete=()=>{db.close();if(patch.courseCommit){previousCourseIds=patch.courseCommit.ids;if(courseRevision===patch.courseCommit.revision)courseDirty=false;}res();};
 tx.onerror=()=>{db.close();rej(tx.error);};tx.onabort=()=>{db.close();rej(tx.error||Error('Transação interrompida.'));};
});}
export function markCoursesDirty(){courseDirty=true;courseRevision++;}
export function getCourseRevision(){return courseRevision;}
function readFallback(){try{return sanitizeState(JSON.parse(localStorage.getItem('uaibrain-linguas-local')||'null'));}catch{return blank();}}
export async function load(){
 try{
  const result=await read();
  if(result){
   previousCourseIds=null;const state=sanitizeState(result.state);
   shadow=freshShadow();kvFingerprint=null;needFull=!result.modern; // formato antigo: a primeira gravação migra tudo
   if(result.modern){diffAll(state);shadow.cloudFp=cloudFingerprint(state);needFull=false;}
   return state;
  }
  needFull=true;return readFallback();
 }catch{needFull=true;return readFallback();}
}
// Aceita um lote de prepareSave() ou, por compatibilidade, o estado inteiro.
export async function save(input){
 const patch=input&&input.ops?input:prepareSave(input);
 try{await applyPatch(patch);}catch(error){
  needFull=true; // o lote se perdeu: a próxima gravação reescreve tudo a partir do estado atual
  // Não descartar silenciosamente um curso grande se o armazenamento alternativo estiver cheio.
  try{const content=JSON.stringify(patch.live());if(new TextEncoder().encode(content).byteLength>2_500_000)throw Error('IndexedDB indisponível; dados grandes não cabem com segurança no armazenamento alternativo. Exporte um backup.');localStorage.setItem('uaibrain-linguas-local',content);}catch{throw Error('Não deu para salvar seu progresso neste aparelho. Baixe um backup em Ajustes, em Seus dados e backup, para não perder nada.');}
 }}
// Os cursos importados de espanhol, italiano e alemão foram unidos aos originais: o progresso acompanha.
const MERGED_COURSES={'fl-es-es':'es-pt-a1','fl-it-it':'it-pt-a1','fl-de-de':'de-pt-a1'};
const OWN_UNITS=3; // unidades autorais que agora vêm antes das importadas
export function migrateCourses(value){
 if(!value||typeof value!=='object')return value;
 const key=k=>String(k).split(':').map(p=>MERGED_COURSES[p]||p).join(':');
 const course=id=>MERGED_COURSES[id]||id;
 // A chave já no curso novo vence a antiga.
 const map=(obj,merge)=>{if(!obj||typeof obj!=='object'||Array.isArray(obj))return obj;const out={};for(const [k,v] of Object.entries(obj))if(key(k)===k)out[k]=v;for(const [k,v] of Object.entries(obj)){const n=key(k);if(n!==k)out[n]=n in out?(merge?merge(out[n],v):out[n]):v;}return out;};
 const rows=list=>Array.isArray(list)?list.map(x=>x&&MERGED_COURSES[x.courseId]?{...x,courseId:course(x.courseId)}:x):list;
 const onboarding={...(value.courseOnboarding||{})};
 for(const [old,now] of Object.entries(MERGED_COURSES)){const record=onboarding[old];if(!record)continue;delete onboarding[old];
  if(!onboarding[now])onboarding[now]=Number.isInteger(record.recommendedUnit)?{...record,recommendedUnit:record.recommendedUnit+OWN_UNITS}:record;}
 const settings=value.settings&&typeof value.settings==='object'?{...value.settings,...(value.settings.courseId?{courseId:course(value.settings.courseId)}:{}),...(value.settings.studyPlans?{studyPlans:map(value.settings.studyPlans)}:{})}:value.settings;
 return {...value,sessions:rows(value.sessions),waivers:rows(value.waivers),reviews:map(value.reviews),mastery:map(value.mastery,(a,b)=>({...b,...a})),writing:map(value.writing),writingUpdatedAt:map(value.writingUpdatedAt),courseOnboarding:onboarding,settings};
}
const count=v=>{const n=Number(v);return Number.isFinite(n)&&n>=0?n:0;};
const cleanSession=s=>({...s,correct:count(s.correct),total:count(s.total),xp:count(s.xp),timestamp:count(s.timestamp)});
function cleanSettings(raw,courses){
 const base=blank().settings,out={...base,theme:'dark',...(raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{})};
 out.name=typeof out.name==='string'?out.name.slice(0,35):base.name;
 out.dailyGoal=count(out.dailyGoal)||base.dailyGoal;
 if(!['auto','light','dark'].includes(out.theme))out.theme='dark';
 if(typeof out.courseId!=='string'||!/^[a-z0-9-]{1,60}$/.test(out.courseId))out.courseId=base.courseId;
 const own=courses.find(c=>c.id===out.courseId);
 if(own&&!own.units.some(u=>u.lessons.length))out.courseId=base.courseId;
 return out;
}
export function sanitizeState(value){value=migrateCourses(value);const init=blank();if(!value||typeof value!=='object'||!Array.isArray(value.sessions))return init;const courses=Array.isArray(value.customCourses)?value.customCourses.filter(isRenderableCourse).slice(0,15):[];return {schemaVersion:1,sessions:value.sessions.filter(s=>s&&typeof s.id==='string'&&typeof s.lessonId==='string').map(cleanSession),reviews:value.reviews&&typeof value.reviews==='object'&&!Array.isArray(value.reviews)?value.reviews:{},mastery:mergeMastery(value.mastery||{},masteryFromSessions(value.sessions.filter(Boolean))),writingUpdatedAt:value.writingUpdatedAt&&typeof value.writingUpdatedAt==='object'&&!Array.isArray(value.writingUpdatedAt)?Object.fromEntries(Object.entries(value.writingUpdatedAt).filter(([k,v])=>/^[a-z0-9:_-]{1,130}$/i.test(k)&&Number.isSafeInteger(Number(v))&&Number(v)>=0)):{},ownerUid:typeof value.ownerUid==='string'&&/^[A-Za-z0-9]{1,128}$/.test(value.ownerUid)?value.ownerUid:null,writing:typeof value.writing==='object'&&value.writing&&!Array.isArray(value.writing)?Object.fromEntries(Object.entries(value.writing).filter(([k,v])=>/^[a-z0-9:_-]{1,130}$/i.test(k)&&typeof v==='string').map(([k,v])=>[k,v.slice(0,6000)])):{},customVideos:Array.isArray(value.customVideos)?value.customVideos.filter(v=>v&&typeof v.videoId==='string'&&/^[a-zA-Z0-9_-]{11}$/.test(v.videoId)&&typeof v.title==='string'&&['A1','A2','B1','B2','C1','C2'].includes(v.level)).slice(0,100).map(v=>({videoId:v.videoId,id:'personal-'+v.videoId,title:v.title.slice(0,130),channel:String(v.channel||'Criador do vídeo').slice(0,90),level:v.level,topic:String(v.topic||'Conversação').slice(0,75),objective:String(v.objective||'').slice(0,400),prompts:Array.isArray(v.prompts)?v.prompts.filter(x=>typeof x==='string').slice(0,5).map(x=>x.slice(0,280)):[],custom:true})):[],videoWatched:value.videoWatched&&typeof value.videoWatched==='object'&&!Array.isArray(value.videoWatched)?Object.fromEntries(Object.entries(value.videoWatched).filter(([k,v])=>/^[a-z0-9_-]{1,75}$/i.test(k)&&Number.isFinite(Number(v)))): {},waivers:Array.isArray(value.waivers)?value.waivers.filter(w=>w&&typeof w.courseId==='string'&&typeof w.unitId==='string'&&Array.isArray(w.lessonIds)):[],courseOnboarding:value.courseOnboarding&&typeof value.courseOnboarding==='object'&&!Array.isArray(value.courseOnboarding)?value.courseOnboarding:{},customCourses:courses,settings:cleanSettings(value.settings,courses),updatedAt:Date.now()};}
export function mergeProgress(local,remote){const map=new Map();for(const s of [...(remote.sessions||[]),...(local.sessions||[])])if(s&&typeof s.id==='string'){const previous=map.get(s.id);
 // Prefer the more informative question trace on merges between old and new clients.
 // Never discard question IDs already synchronized because an older local copy omitted them.
 const detailScore=x=>Array.isArray(x?.details)?x.details.length+2*x.details.filter(d=>typeof d?.id==='string'&&d.id).length:0;
 const best=previous&&detailScore(previous)>detailScore(s)?previous.details:s.details;
 map.set(s.id,previous?{...s,...(Array.isArray(best)?{details:best}:{})}:s);}const reviews={...(remote.reviews||{})};for(const [id,r] of Object.entries(local.reviews||{})){if(!reviews[id]||Number(r?.last||0)>=Number(reviews[id]?.last||0))reviews[id]=r;}const waivers=new Map();for(const w of [...(remote.waivers||[]),...(local.waivers||[])])if(w?.courseId&&w?.unitId&&Array.isArray(w.lessonIds))waivers.set(`${w.courseId}:${w.unitId}`,w);const courseOnboarding={...(remote.courseOnboarding||{}),...(local.courseOnboarding||{})};const mastery=mergeMastery(remote.mastery||{},local.mastery||{},masteryFromSessions(remote.sessions||[]),masteryFromSessions(local.sessions||[]));return {...local,mastery,sessions:[...map.values()].sort((a,b)=>Number(a.timestamp||0)-Number(b.timestamp||0)),reviews,waivers:[...waivers.values()],courseOnboarding,videoWatched:{...(remote.videoWatched||{}),...(local.videoWatched||{})},updatedAt:Date.now()};}
export function recordReview(reviews,id,correct,date=Date.now()){const prev=reviews[id]||{repetitions:0,interval:0,lapses:0};const repetitions=correct?prev.repetitions+1:0;const interval=correct?(repetitions===1?1:repetitions===2?3:Math.min(90,Math.ceil(prev.interval*2.2))):0;return {...reviews,[id]:{repetitions,interval,lapses:prev.lapses+(correct?0:1),due:date+(correct?interval*86400000:600000),last:date,lastCorrect:correct}};}
export const isoDay=(date)=>{const d=new Date(date);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;};
// Sequência de dias. Um dia sem estudo não quebra a sequência se for fora dos dias do plano de estudos (planDays:
// 0 = domingo ... 6 = sábado) ou se for a folga da semana (um dia por semana, de segunda a domingo). Tudo é calculado
// das sessões salvas: nada novo para guardar nem sincronizar, e o resultado é o mesmo em todos os aparelhos.
export function streakInfo(sessions,{planDays=null,now=Date.now()}={}){
 const days=new Set();let first=Infinity;
 for(const s of sessions||[]){const t=Number(s?.timestamp);if(!Number.isFinite(t)||t<=0)continue;days.add(isoDay(t));first=Math.min(first,t);}
 const today=new Date(now),todayKey=isoDay(today),studiedToday=days.has(todayKey);
 const plan=Array.isArray(planDays)&&planDays.length&&planDays.length<7?new Set(planDays):null;
 const weekOf=d=>{const m=new Date(d);m.setDate(m.getDate()-((m.getDay()+6)%7));return isoDay(m);};
 const restWeeks=new Set();let n=0,rest=0;const d=new Date(today);
 if(!studiedToday)d.setDate(d.getDate()-1);
 const floor=isoDay(first===Infinity?now:first);
 for(let i=0;i<4000&&isoDay(d)>=floor;i++,d.setDate(d.getDate()-1)){
  if(days.has(isoDay(d))){n++;continue;}
  if(plan&&!plan.has(d.getDay()))continue;
  const w=weekOf(d);
  if(!restWeeks.has(w)){restWeeks.add(w);rest++;continue;}
  break;
 }
 return {days:n,studiedToday,restUsedThisWeek:restWeeks.has(weekOf(today)),restDays:rest};
}
export function streak(sessions,options){return streakInfo(sessions,options).days;}
// Maior sequência já feita (para conquistas que não somem quando a sequência atual acaba).
export function bestStreak(sessions,{planDays=null}={}){
 const ends=[...new Set((sessions||[]).map(s=>Number(s?.timestamp)).filter(t=>Number.isFinite(t)&&t>0).map(t=>isoDay(t)))].sort();
 let best=0,checked=0;
 for(let i=ends.length-1;i>=0&&checked<400;i--,checked++){const [y,m,d]=ends[i].split('-').map(Number);best=Math.max(best,streakInfo(sessions,{planDays,now:new Date(y,m-1,d,23,59).getTime()}).days);}
 return best;
}
export function masteryFromSessions(sessions){const mastery={};for(const s of sessions||[])if(s?.courseId&&s?.lessonId&&s?.mode==='lesson'&&s.total>0&&s.correct/s.total>=.7){const course=mastery[s.courseId]||{};course[s.lessonId]=Math.max(Number(course[s.lessonId]||0),Number(s.timestamp||0));mastery[s.courseId]=course;}return mastery;}
export function mergeMastery(...sources){const result={};for(const src of sources)if(src&&typeof src==='object'&&!Array.isArray(src)){for(const [cid,lessons] of Object.entries(src)){if(!/^[a-z0-9-]{1,70}$/.test(cid)||!lessons||typeof lessons!=='object'||Array.isArray(lessons))continue;const target=result[cid]||{};for(const [lid,date] of Object.entries(lessons))if(/^[a-z0-9-]{1,70}$/.test(lid)&&Number.isFinite(Number(date)))target[lid]=Math.max(Number(target[lid]||0),Number(date));result[cid]=target;}}return result;}
export function completedMap(sessions,courseId,waivers=[],mastery={},units=[]){const ids=new Set(sessions.filter(s=>s.courseId===courseId&&s.mode==='lesson'&&s.total>0&&s.correct/s.total>=.7).map(s=>s.lessonId));for(const id of Object.keys(mastery?.[courseId]||{}))ids.add(id);for(const w of waivers)if(w.courseId===courseId){for(const id of w.lessonIds||[])ids.add(id);} /* Novas lições não recebem domínio retroativo. */ return ids;}
export function sessionXP(sessions){return sessions.reduce((sum,s)=>sum+Math.max(0,Math.min(200,Number(s.xp)||0)),0);}
export function todayXP(sessions){const today=isoDay(Date.now());return sessions.filter(s=>isoDay(s.timestamp)===today).reduce((sum,s)=>sum+(s.xp||0),0);}
