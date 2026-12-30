import assert from 'node:assert/strict';
import {blank} from '../src/store.js';
import {createAutoSyncScheduler,cloudProgressSignature,syncMetadata,setSyncMetadata,mergeSyncResponse,classifySyncError,SYNC_POLICY,validRemoteRevision,canSkipRemoteShards,nextRemoteRevision} from '../src/auto-sync.js';

let t=1_000_000,eligible=true,dirty=false,lastSyncedAt=t,lastResult=null, calls=[],fail=null;
const tasks=new Map();let id=0;
const clock={now:()=>t,setTimer:(fn,delay)=>{const key=++id;tasks.set(key,{fn,at:t+delay});return key;},clearTimer:key=>tasks.delete(key)};
const flush=async()=>{await Promise.resolve();await Promise.resolve();await Promise.resolve();};
async function advance(ms){
 const until=t+ms;
 while(tasks.size){
  const [key,task]=[...tasks].sort((a,b)=>a[1].at-b[1].at)[0];if(task.at>until)break;
  t=task.at;tasks.delete(key);task.fn();await flush();
 }
 t=until;await flush();
}
const sync=createAutoSyncScheduler({...clock,context:()=>({eligible,dirty,lastSyncedAt}),synchronize:async p=>{
 calls.push(p);if(fail)throw fail;dirty=false;lastSyncedAt=t;
},onError:(_,kind)=>{lastResult=kind;}});
dirty=true;sync.schedule('change');
await advance(20_000);dirty=true;sync.schedule('change');
await advance(SYNC_POLICY.minInterval-20_001);assert.equal(calls.length,0,'coalesce and cooldown');
await advance(1);assert.deepEqual(calls,[{dirty:true}]);
await advance(SYNC_POLICY.pullInterval-1);assert.equal(calls.length,1);await advance(1);assert.deepEqual(calls[1],{dirty:false});
eligible=false;sync.pause();dirty=true;sync.schedule('change');await advance(600_000);assert.equal(calls.length,2,'offline does not read');
eligible=true;sync.schedule('resume');await advance(SYNC_POLICY.debounce);assert.equal(calls.length,3,'reconnect flushes saved changes');
fail=Object.assign(Error('network'),{code:'unavailable'});dirty=true;sync.schedule('change');await advance(SYNC_POLICY.minInterval);
assert.equal(lastResult,'retry');assert.equal(calls.length,4);
await advance(SYNC_POLICY.minInterval-1);assert.equal(calls.length,4);
fail=null;await advance(1);assert.equal(calls.length,5);assert.equal(dirty,false);
fail=Object.assign(Error('quota'),{code:'resource-exhausted'});dirty=true;sync.schedule('change');await advance(SYNC_POLICY.minInterval);
assert.equal(lastResult,'quota');const quotaCalls=calls.length;await advance(SYNC_POLICY.quotaRetry-1);assert.equal(calls.length,quotaCalls);
fail=null;await advance(1);assert.equal(calls.length,quotaCalls+1);
dirty=true;fail=Object.assign(Error('permission'),{code:'permission-denied'});sync.schedule('change');await advance(SYNC_POLICY.minInterval);assert.equal(lastResult,'blocked');
const blockedCalls=calls.length;sync.schedule('change');await advance(10_000_000);assert.equal(calls.length,blockedCalls);
fail=null;sync.retry();await advance(SYNC_POLICY.debounce);assert.equal(calls.length,blockedCalls+1);
sync.stop();assert.equal(tasks.size,0);
assert.equal(classifySyncError(Error('incompatible payload')),'blocked');
const state={...blank(),ownerUid:'test-user'};assert.equal(syncMetadata(state).dirty,true);setSyncMetadata(state,{dirty:false,lastSyncedAt:123});
assert.equal(syncMetadata(state).dirty,false);assert.equal(syncMetadata(JSON.parse(JSON.stringify(state))).lastSyncedAt,123);
const sig=cloudProgressSignature(state);state.settings.theme='light';assert.equal(cloudProgressSignature(state),sig);
const base=blank(),session=(id)=>({id,lessonId:'hello',courseId:'en-pt-a1',mode:'lesson',timestamp:1,correct:1,total:1,xp:10});
const sent={...base,sessions:[session('s1')],writing:{note:'old'},writingUpdatedAt:{note:1}};
const local={...sent,settings:{...sent.settings,theme:'light'},sessions:[...sent.sessions,session('s2')],writing:{note:'new'},writingUpdatedAt:{note:2}};
const remote={...sent,sessions:[...sent.sessions,session('s3')]};
const merged=mergeSyncResponse(local,remote,true);assert.deepEqual(merged.sessions.map(s=>s.id).sort(),['s1','s2','s3']);assert.equal(merged.writing.note,'new');assert(Object.values(merged.writing).includes('old'));assert.equal(merged.settings.theme,'light');
const clean=mergeSyncResponse(local,remote,false);assert.equal(clean.settings.theme,'light');assert.deepEqual(clean.sessions,remote.sessions);
assert.equal(validRemoteRevision(undefined),null);
assert.equal(canSkipRemoteShards(null,null),false);
assert.equal(canSkipRemoteShards(123,123),true);
assert.equal(canSkipRemoteShards(123,124),false);
assert.equal(nextRemoteRevision(123,100),124,'monotonic revision despite clock skew');
assert.equal(nextRemoteRevision(123,150),150);
setSyncMetadata(state,{remoteRevision:150});
assert.equal(syncMetadata(JSON.parse(JSON.stringify(state))).remoteRevision,150);
console.log('PASS: debounce, cooldown, clean pull, offline/reconnect, retry, quota, permanent failure, metadata, concurrent progress merge.');
