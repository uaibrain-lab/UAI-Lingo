// Protocolo de sincronização v2: escala, incrementalidade, múltiplos dispositivos, migração v1 e falha fechada.
// Usa um Firestore em memória (relógio do servidor, transações, 1 MiB por documento e espelho das regras).
// Não substitui o Emulator real: ver tools/firebase-emulator-integration.mjs --run.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {blank,sanitizeState,mergeProgress} from '../src/store.js';
import {SYNC2,CHUNK_ID_PATTERN,buildChunks,chunkHash,validateChunkDoc,validateForCloud,mergeItems,reviewGroup,sessionChunkId} from '../src/sync-v2-model.js';
import {syncV2,normalizeMeta,V2_POLICY} from '../src/sync-v2-engine.js';

const DAY=86_400_000,T0=Date.UTC(2026,0,1);
const OPEN={...V2_POLICY,maxChunksPerRun:100000,dailyReads:1e9,dailyWrites:1e9}; // sem orçamento, para medir o protocolo puro
const clone=x=>JSON.parse(JSON.stringify(x));

class FakeFirestore{
 constructor(){this.docs=new Map();this.clock=1_800_000_000_000_000;this.reads=0;this.writes=0;this.legacy=null;this.legacyReads=0;this.beforeCommit=null;this.failCommitAt=null;this.commits=0;}
 async queryChanged(cursor){
  const out=[...this.docs].map(([id,d])=>({id,...clone(d)})).filter(d=>d.rev>cursor).sort((a,b)=>a.rev-b.rev);
  this.reads+=Math.max(1,out.length);return out;
 }
 async commit(entries){
  this.commits++;
  if(this.failCommitAt!==null&&this.commits===this.failCommitAt)throw Object.assign(Error('rede caiu'),{code:'unavailable'});
  if(this.beforeCommit){const hook=this.beforeCommit;this.beforeCommit=null;hook(this);}
  this.clock+=1000;const rev=this.clock,finals=[];
  this.reads+=entries.length;
  const staged=[];
  for(const e of entries){
   const remote=this.docs.get(e.id)?.items;
   const items=remote?mergeItems(e.kind,clone(e.items),clone(remote)):clone(e.items);
   const same=remote&&chunkHash(remote)===chunkHash(items);
   if(!same){
    const doc={schemaVersion:2,kind:e.kind,items,rev};
    validateChunkDoc(e.id,doc);
    assert.ok(new TextEncoder().encode(JSON.stringify(doc)).length<1_048_576,`${e.id} passou de 1 MiB`);
    staged.push([e.id,doc]);
   }
   finals.push({id:e.id,kind:e.kind,items,wrote:!same});
  }
  for(const [id,doc] of staged){this.docs.set(id,doc);this.writes++;}
  return finals;
 }
 async readLegacy(knownRev){
  this.legacyReads++;this.reads++;
  const rev=this.legacy?.main?.updatedAt??-1;
  if(rev===knownRev)return null;
  this.reads+=16;
  return this.legacy?{rev,main:clone(this.legacy.main),writing:clone(this.legacy.writing||[]),sessions:clone(this.legacy.sessions||[])}:{rev,main:null,writing:[],sessions:[]};
 }
}
class Device{
 constructor(server,name,now=1_800_000_000_000+3_600_000){this.server=server;this.name=name;this.now=now;this.state={...blank(),ownerUid:'UidAa55'};this.meta=null;this.last=null;}
 async sync({write=true}={}){
  const r=await syncV2({local:this.state,meta:this.meta,backend:this.server,write,now:this.now,policy:this.policy??OPEN});
  const {cloudRevision,cloudV2,cloudConverged,cloudStats,...state}=r;
  this.state=state;this.meta=cloudV2;this.last={converged:cloudConverged,...cloudStats};return r;
 }
 session(i,{day=0,courseId='en-pt-a1',lessonId=`lesson-${i%700}`,details}={}){
  const s={id:`${this.name}-s${i}`,courseId,lessonId,correct:3,total:4,xp:35,mode:'lesson',timestamp:T0+day*DAY+i,details:details??[{id:`${lessonId}-q1`,type:'choice',correct:true},{id:`${lessonId}-q2`,type:'listen',correct:false}]};
  this.state.sessions.push(s);return s;
 }
 review(courseId,exerciseId,at=1000){this.state.reviews[`${courseId}:${exerciseId}`]={repetitions:1,interval:1,lapses:0,due:at+DAY,last:at,lastCorrect:true};}
 note(key,text,at){this.state.writing[key]=text;this.state.writingUpdatedAt[key]=at;}
}
const ids=s=>new Set(s.sessions.map(x=>x.id));

// 1. Escala real do catálogo: 9.000 sessões, 40.000 revisões, 2.000 anotações, domínio de 6.646 lições.
{
 const a=new Device(new FakeFirestore(),'A'),server=a.server;
 for(let i=0;i<9000;i++)a.session(i,{day:i%180,lessonId:`lesson-${i%6646}`});
 for(let l=0;l<4000;l++)for(let q=1;q<=10;q++)a.review('fl-cs-cz-a1',`fl-cs-cz-grammar-lesson${l}-a1-42bc04643979${q<8?`-ex-${(l*31+q).toString(16).padStart(12,'0')}`:`-q${q}`}`,1000+q);
 for(let i=0;i<2000;i++)a.note(`fr:note:${i}`,'Texto '.repeat(40),500+i);
 a.state.mastery={'en-pt-a1':Object.fromEntries(Array.from({length:6646},(_,i)=>[`lesson-${i}`,T0+i]))};
 a.state.waivers=Array.from({length:960},(_,i)=>({courseId:'en-pt-a1',unitId:`unit-${i}`,lessonIds:['a','b','c'],kind:'placement',score:90,timestamp:i}));
 a.state.videoWatched=Object.fromEntries(Array.from({length:800},(_,i)=>[`vid-${i}`,i+1]));
 a.state.courseOnboarding={'en-pt-a1':{choice:'zero',at:5}};
 const summary=validateForCloud(a.state);
 assert.ok(summary.chunks>300&&summary.items>50000,'catálogo grande deve caber em blocos');
 for(const [id,{kind,items}] of buildChunks(a.state)){assert.match(id,CHUNK_ID_PATTERN);assert.ok(Object.keys(items).length<=SYNC2.limits[kind],id);}
 await a.sync();
 assert.equal(a.last.converged,true);assert.ok(a.last.passes<=2);
 for(const [id,doc] of server.docs)assert.ok(new TextEncoder().encode(JSON.stringify(doc)).length<SYNC2.maxChunkBytes,id);
 assert.equal(server.docs.size,summary.chunks);
 // Aparelho novo recupera 100% do histórico, sem nenhum corte.
 const b=new Device(server,'B');await b.sync({write:false});
 assert.equal(b.state.sessions.length,9000);assert.equal(Object.keys(b.state.reviews).length,40000);
 assert.equal(Object.keys(b.state.writing).length,2000);assert.equal(Object.keys(b.state.mastery['en-pt-a1']).length,6646);
 assert.equal(b.state.waivers.length,960);assert.equal(Object.keys(b.state.videoWatched).length,800);assert.equal(b.state.courseOnboarding['en-pt-a1'].choice,'zero');
 assert.deepEqual([...ids(b.state)].sort(),[...ids(a.state)].sort());
 const detail=b.state.sessions.find(s=>s.id==='A-s7');assert.equal(detail.details.length,2);assert.equal(detail.details[0].id,'lesson-7-q1');
 // As próprias escritas são relidas uma vez (rev só existe no servidor); depois o custo cai ao mínimo.
 a.now+=60_000;await a.sync();
 // Custo incremental: nada mudou = nenhuma escrita e leitura mínima.
 server.writes=0;server.reads=0;await a.sync();
 assert.equal(server.writes,0,'sem mudanças não há escrita');assert.ok(server.reads<=3,`leituras sem mudança: ${server.reads}`);
 // Um exercício concluído altera poucos blocos, não o histórico inteiro.
 a.session(99999,{day:179,lessonId:'lesson-5'});a.review('fl-cs-cz-a1','fl-cs-cz-grammar-lesson1-a1-42bc04643979-q3',9000);
 server.writes=0;server.reads=0;a.now+=60_000;await a.sync();
 assert.ok(server.writes<=3,`gravações para 1 sessão + 1 revisão + domínio da lição: ${server.writes}`);assert.ok(server.reads<=6,`leituras: ${server.reads}`);
 a.now+=60_000;server.reads=0;await a.sync();assert.ok(server.reads<=3,`releitura das próprias escritas: ${server.reads}`);
 a.now+=60_000;server.reads=0;await a.sync();assert.ok(server.reads<=1,`estado estável: ${server.reads} leitura(s)`);
 console.log(`  escala: ${summary.chunks} blocos, ${summary.items} itens; 1 exercício = ${server.writes} gravações, ${server.reads} leituras`);
}

// 2. Dois dispositivos editando o mesmo dia/lição/anotação: tudo é preservado.
{
 const server=new FakeFirestore(),a=new Device(server,'A'),b=new Device(server,'B');
 a.session(1,{day:3});a.note('fr:essai:c1','Texto original',100);a.review('en-pt-a1','hello-q1',100);await a.sync();
 await b.sync();assert.equal(b.state.sessions.length,1);assert.equal(b.state.writing['fr:essai:c1'],'Texto original');
 a.session(2,{day:3});a.note('fr:essai:c1','Versão do A',200);a.review('en-pt-a1','hello-q1',300);
 b.session(3,{day:3});b.note('fr:essai:c1','Versão do B',250);b.review('en-pt-a1','hello-q1',200);b.review('en-pt-a1','hello-q2',150);
 await a.sync();await b.sync();await a.sync();
 assert.deepEqual([...ids(a.state)].sort(),['A-s1','A-s2','B-s3']);assert.deepEqual([...ids(b.state)].sort(),['A-s1','A-s2','B-s3']);
 assert.equal(a.state.writing['fr:essai:c1'],'Versão do B');
 for(const dev of [a,b])assert.ok(Object.values(dev.state.writing).includes('Versão do A'),'edição perdida na disputa deve ficar recuperável');
 assert.equal(a.state.reviews['en-pt-a1:hello-q1'].last,300,'revisão mais recente vence');assert.ok(a.state.reviews['en-pt-a1:hello-q2']);
 // Convergência: nova rodada sem alterações não escreve nada.
 server.writes=0;await a.sync();await b.sync();assert.equal(server.writes,0,'protocolo converge sem oscilar');
 assert.deepEqual(a.state.writing,b.state.writing);
 // Corrida entre pull e commit: outro aparelho grava no mesmo bloco no meio da transação.
 const c=new Device(server,'C'),d=new Device(server,'D');await c.sync();await d.sync();
 c.session(10,{day:3});
 server.beforeCommit=s=>{ // D grava na mesma sessão-bloco antes do commit de C
  const target=sessionChunkId({id:'C-s10',timestamp:T0+3*DAY+10});const doc=s.docs.get(target)||{schemaVersion:2,kind:'ses',items:{},rev:0};
  doc.items['D-intruso']={id:'D-intruso',courseId:'en-pt-a1',lessonId:'x',correct:1,total:1,xp:10,mode:'lesson',timestamp:T0+3*DAY+11,details:[]};doc.rev=++s.clock;s.docs.set(target,doc);
 };
 await c.sync();
 assert.ok(ids(c.state).has('D-intruso')||(await c.sync(),ids(c.state).has('D-intruso')),'bloco alterado por outro aparelho é mesclado, não sobrescrito');
 assert.ok(ids(c.state).has('C-s10'));
 const check=new Device(server,'E');await check.sync({write:false});assert.ok(ids(check.state).has('C-s10')&&ids(check.state).has('D-intruso'));
}

// 3. Migração: dados do protocolo v1 são importados para v2 sem apagar os documentos v1.
{
 const server=new FakeFirestore();
 const legacySession={id:'old-1',courseId:'fr-pt-a1',lessonId:'a1-1',correct:2,total:2,xp:25,mode:'lesson',timestamp:T0,details:[{id:'q1',type:'choice',correct:true}]};
 server.legacy={main:{schemaVersion:1,sessions:[legacySession],reviews:{'fr-pt-a1:q1':{last:5,repetitions:1}},mastery:{},waivers:[],courseOnboarding:{},videoWatched:{},updatedAt:1_700_000_000_000},
  writing:[{writing:{'fr:k':{text:'nota antiga',at:7}}}],sessions:[{sessions:[{...legacySession,id:'old-2',timestamp:T0+1}]}]};
 const snapshot=JSON.stringify(server.legacy);
 const a=new Device(server,'A');await a.sync();
 assert.equal(a.last.legacyImported,true);assert.deepEqual([...ids(a.state)].sort(),['old-1','old-2']);assert.equal(a.state.writing['fr:k'],'nota antiga');assert.ok(a.state.reviews['fr-pt-a1:q1']);
 assert.equal(JSON.stringify(server.legacy),snapshot,'documentos v1 permanecem intactos');
 const b=new Device(server,'B');await b.sync({write:false});assert.equal(b.state.sessions.length,2,'aparelho novo lê v2 sem depender do v1');
 // Dentro do intervalo de verificação o v1 não é relido; passado o intervalo, só 1 leitura se nada mudou.
 server.legacyReads=0;a.now+=V2_POLICY.legacyCheckMs/2;await a.sync();assert.equal(server.legacyReads,0);
 a.now+=V2_POLICY.legacyCheckMs;await a.sync();assert.equal(server.legacyReads,1);assert.equal(a.last.legacyImported,false);
 // Aparelho com versão antiga que gravou no v1 depois da migração: é incorporado na verificação seguinte.
 server.legacy.main.sessions.push({...legacySession,id:'old-3',timestamp:T0+2});server.legacy.main.updatedAt+=1;
 a.now+=V2_POLICY.legacyCheckMs;await a.sync();assert.ok(ids(a.state).has('old-3'));
}

// 4. Falha fechada: dados incompatíveis nunca são cortados nem enviados; falha de rede não corrompe.
{
 const server=new FakeFirestore(),a=new Device(server,'A');
 a.session(1);const before=JSON.stringify(a.state);
 a.state.sessions.push({...a.state.sessions[0],id:'ruim',details:[{id:'q',type:'inexistente',correct:true}]});
 assert.throws(()=>validateForCloud(a.state),/Nenhum histórico foi omitido/);
 await assert.rejects(()=>a.sync(),/Nenhum histórico foi omitido/);assert.equal(server.docs.size,0,'nada enviado');
 a.state.sessions.pop();
 assert.throws(()=>validateForCloud({...a.state,sessions:[a.state.sessions[0],a.state.sessions[0]]}),/duplicados/);
 assert.throws(()=>validateForCloud({...a.state,reviews:{'k':{x:'y'.repeat(9000)}}}),/grande demais/);
 assert.throws(()=>validateForCloud({...a.state,writing:{'ok:key':'a'.repeat(6001)}}),/não cabe/);
 assert.throws(()=>validateForCloud({...a.state,writing:{'chave inválida':'a'}}),/não cabe/);
 assert.equal(JSON.stringify(a.state).includes('ruim'),false);void before;
 // Mais de 600 sessões no mesmo sub-bloco falha explicitamente em vez de descartar.
 const crowded={...blank(),sessions:Array.from({length:4000},(_,i)=>({id:`x${i}`,courseId:'en-pt-a1',lessonId:'l',correct:1,total:1,xp:1,mode:'lesson',timestamp:T0}))};
 assert.throws(()=>validateForCloud(crowded),/excedeu 600 registros/);
 // Queda de rede no meio de vários grupos: nada é perdido e a nova tentativa conclui sem duplicar.
 const b=new Device(server,'B');for(let i=0;i<4000;i++)b.session(i,{day:i%100});
 server.failCommitAt=2;await assert.rejects(()=>b.sync(),/rede caiu/);
 const writtenBefore=server.docs.size;assert.ok(writtenBefore>0);assert.equal(b.state.sessions.length,4000);
 await b.sync();assert.equal(b.last.converged,true);
 const c=new Device(server,'C');await c.sync({write:false});assert.equal(c.state.sessions.length,4000);
}

// 5. Reconciliação completa periódica repõe blocos que sumiram do servidor e corta a dependência do cursor.
{
 const server=new FakeFirestore(),a=new Device(server,'A');
 for(let i=0;i<50;i++)a.session(i,{day:i});await a.sync();const n=server.docs.size;
 const lost=[...server.docs.keys()][0];server.docs.delete(lost);
 server.writes=0;await a.sync();assert.equal(server.writes,0,'dentro da janela os hashes evitam regravação');
 a.now+=V2_POLICY.fullReconcileMs+1;await a.sync();
 assert.equal(a.last.fullReconcile,true);assert.equal(server.docs.size,n,'bloco ausente foi reenviado');
}

// 6. Metadados corrompidos são normalizados; o conjunto de sincronização local nunca depende deles para preservar dados.
{
 assert.deepEqual(normalizeMeta(null),{cursor:0,hashes:{},legacyRev:null,legacyCheckedAt:0,fullAt:0,baseAt:0,usage:{day:'',reads:0,writes:0}});
 assert.deepEqual(normalizeMeta({cursor:-1,hashes:{a:'zz',ses_000001_0:'0123456789abcdef'}}).hashes,{ses_000001_0:'0123456789abcdef'});
 const server=new FakeFirestore(),a=new Device(server,'A');a.session(1);await a.sync();
 const b=new Device(server,'B');b.meta={cursor:Number.MAX_SAFE_INTEGER,hashes:{},fullAt:b.now};b.session(2);await b.sync();
 assert.equal(server.docs.size>=2,true,'nada do servidor é apagado por metadados inválidos');
 b.now+=V2_POLICY.fullReconcileMs+1;await b.sync();
 assert.equal(b.state.sessions.length,2,'a reconciliação completa recupera o que o cursor adulterado escondeu');
}

// 7. Regras do Firestore (verificação estática) espelham o modelo.
{
 const rules=readFileSync(new URL('../firestore.rules',import.meta.url),'utf8');
 assert.match(rules,/match \/users\/\{uid\}\/sync2\/\{chunkId\}/);
 assert.ok(rules.includes(CHUNK_ID_PATTERN.source.replace(/\\\//g,'/')),'padrão de IDs das regras = modelo');
 const m=rules.match(/function maxItems\(kind\) \{([\s\S]*?)\}/)[1];
 const flat=m.replace(/\s+/g,' ');
 for(const [kind,max] of Object.entries(SYNC2.limits))assert.ok(kind==='vid'?flat.includes(`: ${max};`):flat.includes(`kind == '${kind}' ? ${max}`)||flat.includes(`: kind == '${kind}' ? ${max}`),`limite ${kind}=${max} nas regras`);
 assert.match(rules,/request\.resource\.data\.rev == request\.time/);assert.match(rules,/schemaVersion == 2/);
 assert.match(rules,/allow delete: if request\.auth != null && request\.auth\.uid == uid/);assert.match(rules,/match \/users\/\{uid\}\/progress\/\{docId\}/,'regras v1 mantidas para leitura de legado');
 assert.throws(()=>validateChunkDoc('ses_000001_0',{schemaVersion:2,kind:'rev',items:{},rev:1}),/kind/);
 assert.throws(()=>validateChunkDoc('ses_000001_9',{schemaVersion:2,kind:'ses',items:{},rev:1}),/id de bloco/);
 assert.throws(()=>validateChunkDoc('rev_001',{schemaVersion:2,kind:'rev',items:{},rev:1,extra:1}),/campos/);
 assert.throws(()=>validateChunkDoc('wri_01',{schemaVersion:2,kind:'wri',items:Object.fromEntries(Array.from({length:101},(_,i)=>[`k${i}`,{}])),rev:1}),/limite/);
}

// 8. Agrupamento por lição e determinismo dos IDs dos blocos.
{
 assert.equal(reviewGroup('en-pt-a1:hello-q3'),'en-pt-a1:hello');
 assert.equal(reviewGroup('fl-cs-cz-a1:fl-cs-cz-grammar-cs-alphabet-a1-42bc04643979-mis-6d05818fb345'),'fl-cs-cz-a1:fl-cs-cz-grammar-cs-alphabet-a1-42bc04643979');
 const s={id:'abc',timestamp:T0+5};assert.equal(sessionChunkId(s),sessionChunkId({...s}));
 assert.match(sessionChunkId({id:'x',timestamp:-5}),/^ses_000000_/);
}
// 9. Nenhuma truncagem silenciosa ao carregar, restaurar ou mesclar (antes: 500 sessões, 400 anotações, 200 dispensas, 300 vídeos).
{
 const big={...blank(),ownerUid:'UidAa55',
  sessions:Array.from({length:1200},(_,i)=>({id:`s${i}`,courseId:'en-pt-a1',lessonId:`l${i}`,correct:1,total:2,xp:10,mode:'lesson',timestamp:T0+i})),
  writing:Object.fromEntries(Array.from({length:900},(_,i)=>[`fr:n${i}`,`t${i}`])),writingUpdatedAt:Object.fromEntries(Array.from({length:900},(_,i)=>[`fr:n${i}`,i+1])),
  waivers:Array.from({length:300},(_,i)=>({courseId:'c',unitId:`u${i}`,lessonIds:['a']})),videoWatched:Object.fromEntries(Array.from({length:500},(_,i)=>[`v${i}`,i+1]))};
 const loaded=sanitizeState(big);
 assert.equal(loaded.sessions.length,1200);assert.equal(Object.keys(loaded.writing).length,900);assert.equal(Object.keys(loaded.writingUpdatedAt).length,900);
 assert.equal(loaded.waivers.length,300);assert.equal(Object.keys(loaded.videoWatched).length,500);
 const merged=mergeProgress(loaded,{sessions:Array.from({length:300},(_,i)=>({id:`r${i}`,courseId:'en-pt-a1',lessonId:'x',correct:1,total:1,xp:1,mode:'lesson',timestamp:i})),waivers:[{courseId:'d',unitId:'z',lessonIds:['a']}]});
 assert.equal(merged.sessions.length,1500);assert.equal(merged.waivers.length,301);
 const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
 assert.doesNotMatch(app,/state\.sessions\.slice\(-500\)/,'o app não apara mais o histórico ao concluir uma lição');
}
// 10. Proteção das cotas gratuitas: teto por execução, orçamento diário por aparelho e reinício no dia seguinte.
{
 const server=new FakeFirestore(),a=new Device(server,'A');a.policy={...V2_POLICY,maxChunksPerRun:10,dailyWrites:25,dailyReads:1e9};
 for(let i=0;i<400;i++)a.session(i,{day:i%90});
 await a.sync();assert.equal(a.last.converged,false,'backlog grande é dividido em várias execuções');assert.ok(a.last.written<=10);
 await a.sync();await a.sync();assert.ok(server.writes<=25,`orçamento diário respeitado: ${server.writes}`);
 await assert.rejects(()=>a.sync(),e=>e.code==='resource-exhausted'&&/Limite diário/.test(e.message),'esgotado: falha como cota (agendador espera 1 h)');
 const pull=await a.sync({write:false}).catch(e=>e);assert.ok(!(pull instanceof Error&&pull.code==='resource-exhausted')||a.meta.usage.reads>=a.policy.dailyReads,'leitura continua possível enquanto o orçamento de leitura existir');
 const stored=server.docs.size;a.now+=DAY;await a.sync();assert.ok(server.docs.size>stored,'no dia seguinte o envio continua de onde parou');
 a.policy={...a.policy,dailyWrites:1000,maxChunksPerRun:1000};await a.sync();assert.equal(a.last.converged,true);
 const b=new Device(server,'B');await b.sync({write:false});assert.equal(b.state.sessions.length,400,'nenhuma sessão perdida pelo fracionamento');
 // Limite de leituras: só consultas são contadas e o dia vira.
 const c=new Device(server,'C');c.policy={...V2_POLICY,dailyReads:3};await c.sync({write:false});await assert.rejects(()=>c.sync({write:false}),e=>e.code==='resource-exhausted');
}
console.log('PASS sync v2: 9.000 sessões/40.000 revisões/2.000 anotações sem corte; escrita incremental; dois aparelhos convergem; migração v1; falha fechada; regras espelhadas');
