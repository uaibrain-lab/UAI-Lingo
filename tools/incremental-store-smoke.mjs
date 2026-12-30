// Persistência incremental: cada exercício grava só as entradas alteradas (IndexedDB simulado, com contagem de operações).
import assert from 'node:assert/strict';

class FakeIDB{
 constructor(){this.stores=new Map();this.version=0;this.puts=0;this.deletes=0;this.clears=0;this.txCount=0;this.failNext=false;this.legacy=null;}
 open(name,version){
  const request={};const db=this;
  queueMicrotask(()=>{
   const upgrade=this.version<version;
   const api={objectStoreNames:{contains:n=>db.stores.has(n)},createObjectStore:n=>{db.stores.set(n,new Map());},close(){},
    transaction:(names,mode)=>db.transaction(names,mode)};
   request.result=api;
   if(upgrade){db.version=version;request.onupgradeneeded?.();}
   request.onsuccess?.();
  });
  return request;
 }
 transaction(names,mode){
  const db=this,tx={};this.txCount++;const fail=mode==='readwrite'&&this.failNext;if(fail)this.failNext=false;
  const log=[];
  tx.objectStore=n=>{const m=db.stores.get(n);return {
   get:k=>{const r={result:m.get(k)};return r;},
   getAll:()=>({result:[...m.values()]}),getAllKeys:()=>({result:[...m.keys()]}),
   put:(v,k)=>{log.push(()=>{m.set(k,structuredClone(v));db.puts++;});},
   delete:k=>{log.push(()=>{m.delete(k);db.deletes++;});},clear:()=>{log.push(()=>{m.clear();db.clears++;});}};};
  queueMicrotask(()=>queueMicrotask(()=>{if(fail){tx.error=Error('quota');tx.onabort?.();return;}for(const f of log)f();tx.oncomplete?.();}));
  return tx;
 }
}
const idb=new FakeIDB();
const ls=new Map();
globalThis.window=globalThis;globalThis.indexedDB=idb;
globalThis.localStorage={getItem:k=>ls.get(k)??null,setItem:(k,v)=>ls.set(k,v)};
const {blank,load,save,prepareSave,sanitizeState,recordReview}=await import('../src/store.js');

const T0=1_800_000_000_000;
const big=()=>{
 const s={...blank(),ownerUid:'UidAa55'};
 for(let i=0;i<9000;i++)s.sessions.push({id:'s'+i,courseId:'en-pt-a1',lessonId:'lesson-'+(i%6646),correct:3,total:4,xp:35,mode:'lesson',timestamp:T0+i,details:Array.from({length:10},(_,k)=>({id:`l${i}-q${k}`,type:'choice',correct:true}))});
 for(let i=0;i<40000;i++)s.reviews['en-pt-a1:l'+(i%4000)+'-q'+i]={repetitions:1,interval:1,lapses:0,due:1,last:1,lastCorrect:true};
 for(let i=0;i<2000;i++){s.writing['fr:n'+i]='Texto '.repeat(40);s.writingUpdatedAt['fr:n'+i]=i+1;}
 s.mastery={'en-pt-a1':Object.fromEntries(Array.from({length:6646},(_,i)=>[`lesson-${i}`,T0+i]))};
 s.waivers=Array.from({length:300},(_,i)=>({courseId:'c',unitId:`u${i}`,lessonIds:['a'],timestamp:i}));
 s.videoWatched=Object.fromEntries(Array.from({length:500},(_,i)=>[`v${i}`,i+1]));
 s.courseOnboarding={'en-pt-a1':{choice:'zero',at:5}};
 return s;
};

// 1. Primeira gravação (banco vazio) e releitura idêntica.
let state=await load();assert.equal(state.sessions.length,0);
state={...state,...big()};
let t=performance.now();let patch=prepareSave(state);const firstMs=performance.now()-t;
assert.equal(patch.full,true);assert.equal(patch.ops.sessions.puts.length,9000);assert.equal(patch.ops.reviews.puts.length,40000);
await save(patch);
assert.equal(idb.stores.get('sessions').size,9000);assert.equal(idb.stores.get('reviews').size,40000);assert.equal(idb.stores.get('writing').size,2000);
assert.equal(idb.stores.get('mastery').size,6646);assert.equal(idb.stores.get('watched').size,500);
assert.equal(idb.stores.get('kv').get('state').sessions.length,0,'o registro principal não carrega mais o histórico');
const reloaded=await load();
assert.equal(reloaded.sessions.length,9000);assert.equal(Object.keys(reloaded.reviews).length,40000);assert.equal(Object.keys(reloaded.writing).length,2000);
assert.equal(reloaded.writingUpdatedAt['fr:n7'],8);assert.equal(Object.keys(reloaded.mastery['en-pt-a1']).length,6646);
assert.equal(reloaded.waivers.length,300);assert.equal(reloaded.courseOnboarding['en-pt-a1'].choice,'zero');assert.equal(reloaded.videoWatched.v9,10);assert.equal(reloaded.ownerUid,'UidAa55');
assert.deepEqual(reloaded.sessions.find(s=>s.id==='s5').details,state.sessions[5].details);
state=reloaded;

// 2. Um exercício concluído: poucas entradas, sem reescrever o histórico.
{
 await save(prepareSave(state)); // a primeira gravação após carregar também regrava os cursos importados, uma única vez
 idb.puts=idb.deletes=idb.clears=0;
 state.sessions.push({id:'novo',courseId:'en-pt-a1',lessonId:'lesson-1',correct:4,total:4,xp:55,mode:'lesson',timestamp:T0+99999,details:[{id:'lesson-1-q1',type:'choice',correct:true}]});
 state.reviews=recordReview(state.reviews,'en-pt-a1:lesson-1-q1',true,T0+99999); // copia o objeto, como o app faz
 state.mastery['en-pt-a1']['lesson-1']=T0+99999;
 const times=[];let p;
 for(let i=0;i<20;i++){t=performance.now();p=prepareSave(state);times.push(performance.now()-t);if(i===0){assert.equal(p.ops.sessions.puts.length,1);assert.equal(p.ops.reviews.puts.length,1);assert.equal(p.ops.mastery.puts.length,1);assert.equal(p.cloudChanged,true);await save(p);}else assert.equal(p.cloudChanged,false,'sem mudança nova não há alteração para a nuvem');}
 times.sort((a,b)=>a-b);const median=times[10];
 assert.equal(idb.clears,0);assert.ok(idb.puts<=4,`gravações por exercício: ${idb.puts}`);
 console.log(`  prepareSave: primeira carga completa ${firstMs.toFixed(0)} ms; por exercício (mediana) ${median.toFixed(1)} ms; ${idb.puts} entradas gravadas (antes: ~235 ms e 9,6 MB)`);
 // Nos runners do CI a máquina varia muito; o limite continua bem abaixo dos ~235 ms de antes.
 const limit=process.env.CI?70:40;
 assert.ok(median<limit,`mediana ${median} ms (limite ${limit})`);
 // Escrever o campo "sombra" repetidas vezes sem alterar nada não gera gravações.
 idb.puts=0;await save(prepareSave(state));assert.equal(idb.puts,0);
}

// 3. Sincronização devolve cópias iguais por valor: nada é regravado.
{
 const copy=structuredClone(state);const p=prepareSave({...state,sessions:copy.sessions,reviews:copy.reviews,mastery:copy.mastery});
 assert.equal(p.ops.sessions.puts.length,0);assert.equal(p.ops.reviews.puts.length,0);assert.equal(p.cloudChanged,false);
}

// 4. Remoções (restaurar backup menor) são propagadas.
{
 const smaller={...state,sessions:state.sessions.slice(0,100),reviews:Object.fromEntries(Object.entries(state.reviews).slice(0,50)),writing:{},writingUpdatedAt:{}};
 const p=prepareSave(smaller);assert.equal(p.ops.sessions.dels.length,state.sessions.length-100);assert.equal(p.ops.reviews.dels.length,Object.keys(state.reviews).length-50);assert.equal(p.ops.writing.dels.length,2000);
 await save(p);assert.equal(idb.stores.get('sessions').size,100);assert.equal(idb.stores.get('writing').size,0);
 const back=await load();assert.equal(back.sessions.length,100);assert.equal(Object.keys(back.reviews).length,50);
 state=back;
}

// 5. Migração do formato antigo (estado inteiro no registro kv).
{
 const legacyDb=new FakeIDB();globalThis.indexedDB=legacyDb;
 for(const n of ['kv','courses','sessions','reviews','mastery','writing','watched'])legacyDb.stores.set(n,new Map());legacyDb.version=3;
 const old=big();old.sessions=old.sessions.slice(0,50);old.reviews=Object.fromEntries(Object.entries(old.reviews).slice(0,30));
 legacyDb.stores.get('kv').set('state',structuredClone(old));
 const loaded=await load();assert.equal(loaded.sessions.length,50);assert.equal(Object.keys(loaded.reviews).length,30);
 const p=prepareSave(loaded);assert.equal(p.full,true,'primeira gravação migra tudo');await save(p);
 assert.equal(legacyDb.stores.get('sessions').size,50);assert.equal(legacyDb.stores.get('kv').get('state').storage,3);assert.equal(legacyDb.stores.get('kv').get('state').sessions.length,0);
 const again=await load();assert.equal(again.sessions.length,50);assert.equal(Object.keys(again.reviews).length,30);assert.equal(again.writing['fr:n3'],old.writing['fr:n3']);
 globalThis.indexedDB=idb;
}

// 6. Falha de gravação: nada se perde; a próxima gravação reescreve tudo.
{
 state.sessions.push({id:'depois',courseId:'en-pt-a1',lessonId:'x',correct:1,total:1,xp:10,mode:'lesson',timestamp:T0+5,details:[]});
 idb.failNext=true;await save(prepareSave(state)); // cai no armazenamento alternativo
 assert.ok(ls.get('uaibrain-linguas-local').includes('"depois"'),'progresso preservado no armazenamento alternativo');
 const p=prepareSave(state);assert.equal(p.full,true);await save(p);assert.equal(idb.stores.get('sessions').has('depois'),true);
}
console.log('PASS persistência incremental: 1 exercício = poucas entradas gravadas, releitura idêntica, remoções, migração do formato antigo e recuperação de falha');
