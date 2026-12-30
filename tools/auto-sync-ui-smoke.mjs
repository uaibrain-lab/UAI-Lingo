// Teste de integração do app com transporte simulado (não é Firebase real/DOM real).
import assert from 'node:assert/strict';
import {mkdtemp,mkdir,symlink,writeFile,rm,readdir,readFile} from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {blank} from '../src/store.js';
import {SYNC_POLICY} from '../src/auto-sync.js';
import {sampleCourses,ensureAllBuiltInLevels} from '../src/data.js';
await ensureAllBuiltInLevels('es-pt-a1');
const root=fileURLToPath(new URL('../',import.meta.url)),dir=await mkdtemp(path.join(os.tmpdir(),'lingo-auto-sync-'));
const fields=new Map(),handlers={},events={},storage=new Map();
const input={value:'',listeners:{},addEventListener(name,cb){this.listeners[name]=cb;}};
const main={innerHTML:'',addEventListener(){}},toast={textContent:'',className:'',classList:{add(){},remove(){}}};
let t=2_000_000,online=false;
const realNow=Date.now,realTimeout=globalThis.setTimeout,realClear=globalThis.clearTimeout,scheduled=new Map();
Date.now=()=>t;
let serial=0;
globalThis.setTimeout=(fn,delay,...args)=>{
 if(delay>=20_000){const key={id:++serial,unref(){}};scheduled.set(key,{fn:()=>fn(...args),at:t+delay});return key;}
 return realTimeout(fn,delay,...args);
};
globalThis.clearTimeout=key=>{if(!scheduled.delete(key))realClear(key);};
const wait=()=>new Promise(r=>realTimeout(r,20));
async function tick(ms){const until=t+ms;while(scheduled.size){const [key,task]=[...scheduled].sort((a,b)=>a[1].at-b[1].at)[0];if(task.at>until)break;t=task.at;scheduled.delete(key);task.fn();await wait();}t=until;await wait();}
try{
 await mkdir(path.join(dir,'src'));for(const d of ['sources','content','vendor'])await symlink(path.join(root,d),path.join(dir,d));
 for(const entry of await readdir(path.join(root,'src')))if(entry.endsWith('.js')&&!['app.js','firebase-sync.js'].includes(entry))await symlink(path.join(root,'src',entry),path.join(dir,'src',entry));
 await writeFile(path.join(dir,'package.json'),'{"type":"module"}');
 await writeFile(path.join(dir,'src/app.js'),await readFile(path.join(root,'src/app.js')));
 // As telas importam ../app.js: copiadas (não ligadas), para usarem a cópia de app.js deste teste.
 await mkdir(path.join(dir,'src/screens'));for(const f of await readdir(path.join(root,'src/screens')))await writeFile(path.join(dir,'src/screens',f),await readFile(path.join(root,'src/screens',f)));
 await writeFile(path.join(dir,'src/firebase-sync.js'),`
 let user=null;export const requests=[];let resolveFirst;
 export const configured=()=>true;export const currentUser=()=>user;
 export async function resume(){user={uid:'uidA',email:'test@example.test'};return user;}
 export const login=resume,loginEmail=resume,registerEmail=resume,resetEmailPassword=async()=>{};
 export async function logout(){user=null;}
 export function cloudPayload(s){return s;}
 export async function push(s){requests.push({kind:'push',snapshot:structuredClone(s)});if(requests.length===1)await new Promise(r=>resolveFirst=r);return structuredClone(s);}
 export async function pullAndMerge(s){requests.push({kind:'pull',snapshot:structuredClone(s)});return structuredClone(s);}
export async function deleteAccount(){requests.push({kind:'delete'});}
 export const finishFirst=()=>resolveFirst?.();
 `);
 globalThis.window={location:{hash:''},addEventListener(name,fn){events[name]=fn;},scrollTo(){}};
 globalThis.location={hash:'',protocol:'file:'};window.location=location;
 globalThis.document={documentElement:{dataset:{}},visibilityState:'visible',querySelector(s){return s==='#app'?main:s==='#toast'?toast:s==='#answer-input'&&main.innerHTML.includes('id="answer-input"')?input:null;},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
 Object.defineProperty(globalThis,'navigator',{value:{get onLine(){return online;}},configurable:true});
 globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
 const initial={...blank(),ownerUid:'uidA'};initial.settings.cloudSync={ownerUid:'uidA',dirty:false,lastSyncedAt:0};
 storage.set('uaibrain-linguas-local',JSON.stringify(initial));
 const cloud=await import(pathToFileURL(path.join(dir,'src/firebase-sync.js')));
 await import(pathToFileURL(path.join(dir,'src/app.js')));await wait();
 async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await wait();}
 const stored=()=>JSON.parse(storage.get('uaibrain-linguas-local'));
 assert.match(main.innerHTML,/Que idioma você quer aprender/);
 await act('begin-zero');assert.ok(stored().courseOnboarding['en-pt-a1']);assert.equal(stored().settings.cloudSync.dirty,true);assert.equal(cloud.requests.length,0);
 online=true;events.online();await wait();await wait();assert.equal(cloud.requests.length,1,'reconnection automatically pushes pending changes');
 assert.ok(cloud.requests[0].snapshot.courseOnboarding['en-pt-a1']);
 await act('select-course',{id:'fr-pt-a1'});await act('begin-zero');assert.ok(stored().courseOnboarding['fr-pt-a1']);
 // Finish an actual new-language lesson while the first guarded push is still in-flight.
 const spanish=sampleCourses.find(c=>c.id==='es-pt-a1'),lesson=spanish.units[0].lessons[0];
 await act('select-course',{id:spanish.id});await act('begin-zero');
 await act('start-lesson',{id:lesson.id});await act('theory-to-practice');
 for(const q of lesson.exercises){
  if(['choice','listen','dialogue'].includes(q.type)){await act('choose',{value:q.answer});await act('check-answer');}
  else if(q.type==='match'){for(let i=0;i<q.pairs.length;i++){await act('match-left',{index:String(i)});await act('match-right',{index:String(i)});}}
  else if(q.type==='order'){const used=new Set();for(const token of q.answer.split(/\s+/)){const i=q.tokens.findIndex((v,i)=>v===token&&!used.has(i));used.add(i);await act('add-token',{index:String(i)});}await act('check-answer');}
  else if(q.type==='type'){input.value=q.answer;input.listeners.input();await act('check-answer');}
  else if(q.type==='speak'){await act('toggle-manual');fields.set('speech-fallback',{value:q.answer});await act('speech-submit');}
  await act('next-question');
 }
 assert.equal(stored().sessions.length,1);assert.equal(stored().sessions[0].courseId,spanish.id);assert.equal(stored().sessions[0].correct,7);
 assert.equal(cloud.requests.length,1,'lesson completion must not bypass in-flight batched sync');

 cloud.finishFirst();await wait();await wait();
 assert.ok(stored().courseOnboarding['fr-pt-a1'],'concurrent change preserved');assert.equal(stored().settings.cloudSync.dirty,true);
 await tick(SYNC_POLICY.minInterval);assert.equal(cloud.requests.length,2);assert.ok(cloud.requests[1].snapshot.courseOnboarding['fr-pt-a1']);assert.equal(cloud.requests[1].snapshot.sessions[0].courseId,spanish.id);assert.equal(cloud.requests[1].snapshot.sessions[0].correct,7);assert.equal(stored().settings.cloudSync.dirty,false);
 await act('finish-return');await act('nav',{route:'ajustes'});assert.match(main.innerHTML,/Salvo na conta em/);
 await act('logout');await tick(SYNC_POLICY.pullInterval*2);assert.equal(cloud.requests.length,2,'logout suspends automatic sync');
 assert.equal(stored().ownerUid,'uidA');
 console.log('PASS: app offline -> reconnect -> automatic push -> concurrent language edit and completed Spanish lesson -> batched resync -> logout, simulated transport.');
}finally{
 scheduled.clear();Date.now=realNow;globalThis.setTimeout=realTimeout;globalThis.clearTimeout=realClear;
 await rm(dir,{recursive:true,force:true});
}
