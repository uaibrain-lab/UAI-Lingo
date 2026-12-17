import {mergeProgress} from './store.js';
import {mergeWriting} from './account-sync-model.js';
// Agendador independente do Firebase. Sem listeners caros por documento nem polling em segundo plano.
// Plano gratuito (Spark): 20 mil gravações e 50 mil leituras por dia para TODOS os usuários juntos.
// Por isso a nuvem é um backup/ponte entre aparelhos, não um fluxo em tempo real: lotes de, no mínimo, 10 minutos,
// consulta de mudanças a cada 30 minutos e orçamento diário por aparelho (ver V2_POLICY.daily*).
export const SYNC_POLICY=Object.freeze({debounce:60_000,maxWait:600_000,minInterval:600_000,pullInterval:1_800_000,retryBase:60_000,retryMax:900_000,quotaRetry:3_600_000});
export function cloudProgressSignature(state){
 return JSON.stringify([state.sessions||[],state.reviews||{},state.mastery||{},state.writing||{},state.writingUpdatedAt||{},state.waivers||[],state.courseOnboarding||{},state.videoWatched||{}]);
}
// Metadados locais, também no backup; não são transmitidos ao Firestore.
// v2: cursor incremental e hashes dos blocos já sincronizados (ver sync-v2-engine.js). Só otimizam: perdê-los
// apenas força uma releitura completa; os merges nunca dependem deles para preservar dados.
export function syncMetadata(state){
 const owner=state.ownerUid,meta=state.settings?.cloudSync;
 if(!owner)return {ownerUid:null,dirty:false,lastSyncedAt:0,remoteRevision:null,v2:null};
 if(meta?.ownerUid!==owner||typeof meta.dirty!=='boolean')return {ownerUid:owner,dirty:true,lastSyncedAt:0,remoteRevision:null,v2:null};
 return {ownerUid:owner,dirty:meta.dirty,lastSyncedAt:Number.isFinite(meta.lastSyncedAt)&&meta.lastSyncedAt>=0?meta.lastSyncedAt:0,remoteRevision:validRemoteRevision(meta.remoteRevision),v2:meta.v2&&typeof meta.v2==='object'?meta.v2:null};
}
export function validRemoteRevision(value){return Number.isSafeInteger(value)&&value>=0?value:null;}
export function canSkipRemoteShards(known,observed){return validRemoteRevision(known)!==null&&validRemoteRevision(known)===validRemoteRevision(observed);}
export function nextRemoteRevision(prior,now=Date.now()){return Math.max(now,(validRemoteRevision(prior)??-1)+1);}
export function setSyncMetadata(state,patch){
 state.settings={...state.settings,cloudSync:{...syncMetadata(state),...patch,ownerUid:state.ownerUid||null}};
}
export function classifySyncError(error) {
 const code=String(error?.code||'').split('/').pop();
 if(code==='resource-exhausted')return 'quota';
 if(['unavailable','deadline-exceeded','aborted','cancelled','network-request-failed','unknown','internal'].includes(code))return 'retry';
 return 'blocked'; // permissões, autenticação, payload inválido: não consumir cotas repetindo.
}
export function createAutoSyncScheduler({context,synchronize,onError=()=>{},onSchedule=()=>{},now=Date.now,setTimer=setTimeout,clearTimer=clearTimeout,policy=SYNC_POLICY}){
 let timer=null,busy=false,firstDirty=null,lastChange=null,nextRetry=0,attempt=0,blocked=false,lastAttempt=null,epoch=0;
 function cancelTimer(){if(timer!==null)clearTimer(timer);timer=null;}
 function reset(){epoch++;cancelTimer();firstDirty=lastChange=null;nextRetry=0;attempt=0;blocked=false;lastAttempt=null;}
 function schedule(reason='check'){
  cancelTimer();
  const c=context(),t=now();
  if(!c.eligible||busy||blocked)return;
  if(c.dirty){
   if(firstDirty===null)firstDirty=t;
   if(lastChange===null||reason==='change')lastChange=t;
  }else firstDirty=lastChange=null;
  const last=Math.min(t,Math.max(0,c.lastSyncedAt||0,lastAttempt??0));
  const ready=c.dirty?Math.min(lastChange+policy.debounce,firstDirty+policy.maxWait):last+policy.pullInterval;
  const due=Math.max(ready,last+policy.minInterval,nextRetry);
  // Primeira sincronização ou reconexão não precisa esperar uma nova edição.
  const target=(reason==='resume'&&c.dirty&&last===0)?Math.max(t,nextRetry):Math.max(t,due);
  timer=setTimer(()=>{timer=null;void run();},Math.max(0,target-t));
  timer?.unref?.();
  onSchedule({dirty:c.dirty,at:target});
 }
 async function run(){
  if(busy||blocked)return;
  const c=context();if(!c.eligible)return;
  busy=true;lastAttempt=now();const startedEpoch=epoch;
  try{
   await synchronize({dirty:c.dirty});
   if(startedEpoch===epoch){attempt=0;nextRetry=0;blocked=false;firstDirty=lastChange=null;}
  }catch(error){
   if(startedEpoch!==epoch)return;
   const kind=classifySyncError(error);attempt++;
   if(kind==='blocked')blocked=true;
   else nextRetry=now()+(kind==='quota'?policy.quotaRetry:Math.min(policy.retryMax,policy.retryBase*2**Math.min(attempt-1,8)));
   onError(error,kind);
  }finally{busy=false;schedule();}
 }
 return {schedule,stop:reset,pause:cancelTimer,retry(){reset();schedule('resume');}};
}

const CLOUD_FIELDS=['sessions','reviews','mastery','waivers','courseOnboarding','videoWatched','writing','writingUpdatedAt'];
export function mergeSyncResponse(current,remote,changed){
 if(!changed)return {...current,...Object.fromEntries(CLOUD_FIELDS.filter(k=>remote[k]!==undefined).map(k=>[k,remote[k]]))};
 const merged=mergeProgress(current,remote);
 const notes=Object.fromEntries(Object.entries(remote.writing||{}).map(([key,text])=>[key,{text,at:Number(remote.writingUpdatedAt?.[key])||0}]));
 return mergeWriting(merged,notes);
}
