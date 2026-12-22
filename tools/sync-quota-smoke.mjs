// Orçamento de cota: a sincronização lê e grava só o essencial. Usa um servidor em memória; não mede o Firebase real.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {blank,recordReview} from '../store.js';
import {SYNC2,buildChunks,chunkHash,mergeItems,validateChunkDoc,reviewChunkId,writingChunkId} from '../sync-v2-model.js';
import {syncV2,V2_POLICY} from '../sync-v2-engine.js';
import {mergeWriting} from '../account-sync-model.js';
import {cardKey} from '../word-bank.js';
import * as chars from '../character-data.js';
const DAY=864e5,T0=Date.UTC(2027,0,4,12),clone=x=>JSON.parse(JSON.stringify(x));
class Server{docs=new Map();reads=0;writes=0;clock=0;
 async queryChanged(c){const o=[...this.docs].filter(([,d])=>d.rev>c).map(([id,d])=>({id,...clone(d)})).sort((a,b)=>a.rev-b.rev);this.reads+=Math.max(1,o.length);return o;}
 async countAll(){this.reads++;return this.docs.size;}
 async commit(es){this.reads+=es.length;return es.map(e=>{const r=this.docs.get(e.id)?.items,items=r?mergeItems(e.kind,clone(e.items),clone(r)):clone(e.items),wrote=!r||chunkHash(r)!==chunkHash(items);if(wrote){const d={schemaVersion:2,kind:e.kind,items,rev:this.clock*1000};validateChunkDoc(e.id,d);this.docs.set(e.id,d);this.writes++;}return {id:e.id,kind:e.kind,items,wrote};});}}
class Phone{constructor(s,now=T0){this.s=s;this.now=now;this.state={...blank(),ownerUid:'u'};this.meta=null;}
 async sync(write=true,policy={...V2_POLICY,dailyReads:1e9,dailyWrites:1e9,maxChunksPerRun:1e9}){this.s.clock=this.now;this.s.reads=this.s.writes=0;const {cloudV2,cloudStats,cloudConverged,cloudRevision,...st}=await syncV2({local:this.state,meta:this.meta,backend:this.s,write,now:this.now,policy});this.state=st;this.meta=cloudV2;this.now+=6e5;return {r:this.s.reads,w:this.s.writes,ok:cloudConverged,...cloudStats};}
 lesson(i,t=this.now){this.state.sessions.push({id:'s'+t+'-'+i,courseId:'fl-ja-jp',lessonId:'l'+i,correct:9,total:10,xp:30,mode:'lesson',timestamp:t,details:[{id:`l${i}-q1`,type:'choice',correct:true}]});}
 cards(n,from=0){for(let i=from;i<from+n;i++)this.state.reviews=recordReview(this.state.reviews,cardKey('fl-ja-jp','palavra'+i),true,this.now);}
 chars(n,from=0){for(let i=from;i<from+n;i++){const k='chr:ja:u'+(0x4e00+i).toString(16);this.state.writing[k]=JSON.stringify({b:1,d:this.now});this.state.writingUpdatedAt[k]=this.now;}}}
const s=new Server(),a=new Phone(s);
for(let d=0;d<365;d++)for(let i=0;i<5;i++)a.lesson(d*5+i,T0-(365-d)*DAY+i*1000);a.cards(500);a.chars(200);
await a.sync();await a.sync();await a.sync();const total=s.docs.size;
let x=await a.sync(false);assert.deepEqual([x.r,x.w],[1,0],'sem mudança: 1 leitura e nenhuma gravação');
x=await a.sync();assert.deepEqual([x.r,x.w],[1,0]);
// Um lote de 10 min: 2 lições, 15 cartões e 10 caracteres.
a.lesson(1);a.lesson(2,a.now+3e5);a.cards(15,100);a.chars(10,20);x=await a.sync();const batch=x;assert.ok(x.ok&&x.w<=11,`lote gravou ${x.w}`);assert.ok(x.r<=x.w+1);
x=await a.sync();assert.ok(x.r<=batch.w&&x.w===0,'só relê os blocos do último lote');
// Semanal: não relê o histórico.
a.now+=V2_POLICY.fullReconcileMs;await a.sync(); // a 1ª conferência ainda relê o envio inicial
for(let d=0;d<6;d++){a.now+=DAY;for(let i=0;i<5;i++)a.lesson(d*5+i);a.cards(15,d*15);a.chars(10,d*10);await a.sync();}
await a.sync();a.now+=DAY*1.5;x=await a.sync();assert.equal(x.fullReconcile,false);assert.equal(x.weeklyCheck,true);assert.ok(x.r<60,`semanal leu ${x.r} de ${total}`);assert.equal(x.w,0);const weekly=x.r;
// Bloco sumido: contagem diferente força a releitura e o reenvio.
const before=s.docs.size;s.docs.delete([...s.docs.keys()][3]);a.now+=V2_POLICY.fullReconcileMs+1;x=await a.sync();assert.equal(x.fullReconcile,true);assert.equal(s.docs.size,before);
// Bloco com itens que o local distribui em outro lugar não fica eternamente pendente.
const id=writingChunkId('nota-a'),alien='chr:ja:u4e00';assert.notEqual(writingChunkId(alien),id);
s.docs.set(id,{schemaVersion:2,kind:'wri',items:{...(s.docs.get(id)?.items||{}),[alien]:{text:'{"b":0}',at:1}},rev:a.now*1000});a.state.writing['nota-a']='oi';a.state.writingUpdatedAt['nota-a']=a.now;
await a.sync();await a.sync();x=await a.sync();assert.deepEqual([x.r,x.w,x.ok],[1,0,true]);
// Dois aparelhos convergem, sem cópias de recuperação para caracteres.
const b=new Phone(s,a.now);await b.sync();b.now+=6e5;b.chars(1,20);await b.sync();a.now=b.now;await a.sync();assert.deepEqual(a.state.writing,b.state.writing);assert.ok(!Object.keys(a.state.writing).some(k=>k.startsWith('recovered:chr')));
assert.ok(Object.keys(mergeWriting({writing:{n:'x'},writingUpdatedAt:{n:1}},{n:{text:'y',at:2}}).writing).some(k=>k.startsWith('recovered:')),'textos escritos continuam protegidos');
// Capacidade: nenhum curso estoura o limite do bloco.
const most=ids=>Math.max(...Object.values(ids.reduce((m,k)=>({...m,[k]:(m[k]||0)+1}),{})));
const glyph=l=>[...new Set(l.flat().map(e=>typeof e==='string'?e:e.c||e.ch||e[0]).filter(c=>typeof c==='string'&&[...c].length===1))];
const keys=[...glyph([...chars.HIRAGANA,...chars.KATAKANA,...chars.KANJI].map(e=>Array.isArray(e)?e[0]:e)).map(c=>'chr:ja:u'+c.codePointAt(0).toString(16)),...glyph(chars.HANZI.map(e=>Array.isArray(e)?e[0]:e)).map(c=>'chr:zh:u'+c.codePointAt(0).toString(16))];
assert.ok(keys.length>=380,`caracteres lidos: ${keys.length}`);const chr=most(keys.map(writingChunkId));assert.ok(chr<=80,`caracteres por bloco ${chr}`);
let words=0;for(const course of ['fl-ja-jp','fl-de-de','fl-fr-fr','fl-zh-cn']){const set=new Set();for(const f of fs.readdirSync(new URL('../content/',import.meta.url)).filter(f=>f.startsWith(course)&&f.endsWith('.gz')))JSON.parse(gunzipSync(fs.readFileSync(new URL('../content/'+f,import.meta.url))),(k,v)=>{if(k==='source'&&typeof v==='string')set.add(v);return v;});words=Math.max(words,most([...set].map(w=>reviewChunkId(cardKey(course,w)))));}
assert.ok(words>0&&words<SYNC2.limits.rev*.8,`cartões por bloco ${words}`);
assert.ok(buildChunks(a.state).size>0);
console.log(`PASS cota: ${total} blocos guardados; parado 1 leitura/0 gravações; lote (2 lições+15 cartões+10 caracteres) ${batch.r} leituras/${batch.w} gravações; conferência semanal ${weekly} leituras; máx. ${chr} caracteres e ${words} cartões por bloco`);
