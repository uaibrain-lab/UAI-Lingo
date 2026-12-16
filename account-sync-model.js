// Modelo de sincronização puro, sem dependências de Firebase.
// Cada entrada mantém uma data; conflitos nunca descartam uma versão.
export const SHARDS=8;
export function shardFor(key){let h=2166136261;for(const c of key){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return (h>>>0)%SHARDS;}
// Preserve every field that the app needs to reconstruct question-by-question performance.
// Abort before writing remotely if an old/imported session cannot round-trip safely.
export function serializeCloudSession(session){
 if(!session||typeof session!=='object'||Array.isArray(session)||typeof session.id!=='string'||!session.id||session.id.length>180
  ||typeof session.courseId!=='string'||!session.courseId||typeof session.lessonId!=='string'||!session.lessonId
  ||typeof session.mode!=='string'||!session.mode||!Number.isFinite(Number(session.timestamp))
  ||!Number.isFinite(Number(session.correct))||!Number.isFinite(Number(session.total))||!Number.isFinite(Number(session.xp)))
  throw Error('Sessão incompatível com a nuvem. Nenhum histórico foi enviado; exporte seu backup local.');
 const details=session.details??[];
 if(!Array.isArray(details)||details.length>200)throw Error('Uma sessão contém detalhes demais ou inválidos. Nenhum histórico foi enviado; exporte seu backup local.');
 const stored=details.map(d=>{
  if(!d||typeof d!=='object'||Array.isArray(d)||!['read','dialogue','listen','type','order','choice','match','speak'].includes(d.type)||typeof d.correct!=='boolean'
     ||(d.id!==undefined&&(typeof d.id!=='string'||!d.id||d.id.length>180)))
   throw Error('Detalhes de sessão incompatíveis com a nuvem. Nenhum histórico foi omitido ou enviado.');
  // Only the stable, documented assessment fields are synchronized.
  return d.id===undefined?{type:d.type,correct:d.correct}:{id:d.id,type:d.type,correct:d.correct};
 });
 return {id:session.id,courseId:session.courseId,lessonId:session.lessonId,correct:session.correct,total:session.total,xp:session.xp,mode:session.mode,timestamp:session.timestamp,details:stored};
}
export function assertCloudSyncCoverage(state){
 // Never silently ignore older local records or trim a lesson's detailed results.
 if(!Array.isArray(state.sessions)||state.sessions.length>500)
  throw Error('O histórico supera as 500 sessões suportadas pela versão local. Nenhum dado foi enviado; exporte um backup.');
 const ids=new Set();
 for(const item of state.sessions){
  serializeCloudSession(item);
  if(ids.has(item.id))throw Error('Há sessões com IDs duplicados. Nenhum histórico foi enviado; exporte seu backup.');
  ids.add(item.id);
 }
 for(const [key,value] of Object.entries(state.writing||{})){
  if(!/^[a-z0-9:_-]{1,130}$/i.test(key)||typeof value!=='string'||value.length>6000)
   throw Error('Uma anotação não cabe no formato de sincronização. Exporte o backup JSON; nada foi enviado.');
 }
 if(Object.keys(state.writing||{}).length>400)
  throw Error('Há mais de 400 anotações. Exporte o backup JSON antes de sincronizar.');
}
export function validateRestoreOwnership(incoming,local,loggedUid){
 const original=incoming?.ownerUid||null;
 if(loggedUid&&original&&original!==loggedUid)
  throw Error('Este backup pertence a outra conta. Saia da conta atual e restaure em um dispositivo separado.');
 if(local?.ownerUid&&original!==local.ownerUid)
  throw Error('Este dispositivo está associado a outra conta. Exporte seus dados, desconecte e redefina o perfil local antes de restaurar.');
 if(loggedUid&&local?.ownerUid&&local.ownerUid!==loggedUid)
  throw Error('Conta atual não corresponde aos dados locais. Nenhuma restauração foi feita.');
 return true;
}
export function writingShards(state){assertCloudSyncCoverage(state);const shards=Array.from({length:SHARDS},()=>({}));for(const [key,text] of Object.entries(state.writing||{})){if(!/^[a-z0-9:_-]{1,130}$/i.test(key)||typeof text!=='string')throw Error('Anotação incompatível.');shards[shardFor(key)][key]={text:text,at:Math.max(0,Number(state.writingUpdatedAt?.[key])||0)};}return shards;}
export function sessionShards(state){
 assertCloudSyncCoverage(state);
 const shards=Array.from({length:SHARDS},()=>[]);
 for(const session of state.sessions||[])shards[shardFor(session.id)].push(serializeCloudSession(session));
 return shards;
}
export function safeSessionPayload(sessions){const payload={schemaVersion:1,sessions};if(sessions.length>120||new TextEncoder().encode(JSON.stringify(payload)).length>300000)throw Error('Bloco de sessões remoto acima do limite seguro. Exporte o backup antes de continuar.');return payload;}
const bytes=x=>new TextEncoder().encode(JSON.stringify(x)).length;
export function safeWritingPayload(writing){const payload={schemaVersion:1,writing};if(Object.keys(writing).length>120||bytes(payload)>600000)throw Error('Bloco de anotações acima do limite seguro. Exporte o backup JSON e revise o tamanho antes de sincronizar.');return payload;}
function recoveryKey(k,text,existing){let i=1,key;do{key=`recovered:${k}`.slice(0,114)+':'+String(i++);}while(Object.hasOwn(existing,key)&&existing[key]!==text);return key;}
export function mergeWriting(local,remote){const writing={...(local.writing||{})},writingUpdatedAt={...(local.writingUpdatedAt||{})};let recovered=0;
 for(const [k,v] of Object.entries(remote||{})){if(!/^[a-z0-9:_-]{1,130}$/i.test(k)||!v||typeof v.text!=='string')continue;const incoming=v.text.slice(0,6000),incomingAt=Math.max(0,Number(v.at)||0);const old=writing[k];if(old===undefined){writing[k]=incoming;writingUpdatedAt[k]=incomingAt;continue;}
 if(old===incoming){writingUpdatedAt[k]=Math.max(Number(writingUpdatedAt[k])||0,incomingAt);continue;}
 // Nunca sobrescrever: uma edição simultânea permanece em entrada de recuperação exportável.
 const localAt=Number(writingUpdatedAt[k])||0;
 if(incomingAt>localAt){const backupKey=recoveryKey(k,old,writing);if(!Object.hasOwn(writing,backupKey)){writing[backupKey]=old;writingUpdatedAt[backupKey]=localAt;recovered++;}writing[k]=incoming;writingUpdatedAt[k]=incomingAt;}
 else{const backupKey=recoveryKey(k,incoming,writing);if(!Object.hasOwn(writing,backupKey)){writing[backupKey]=incoming;writingUpdatedAt[backupKey]=incomingAt;recovered++;}}
 }
 if(Object.keys(writing).length>400)throw Error('Limite de anotações alcançado ao recuperar conflitos. Exporte o backup; a sincronização foi interrompida sem substituir as cópias.');
 return {...local,writing,writingUpdatedAt,recoveredCount:recovered};}
export function accountGuard(local,uid){if(!uid)throw Error('Entre em uma conta primeiro.');if(local.ownerUid&&local.ownerUid!==uid)throw Error('Este dispositivo tem dados de outra conta. Exporte o backup, redefina os dados locais e depois conecte a nova conta. Nenhum dado foi mesclado.');}
export function hasLocalProgress(state){return Boolean((state.sessions||[]).length||Object.keys(state.reviews||{}).length||Object.keys(state.writing||{}).length||(state.customCourses||[]).length||(state.waivers||[]).length);}
