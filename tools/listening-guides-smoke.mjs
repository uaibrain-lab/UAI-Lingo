import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {curatedVideos,embedUrl,watchUrl} from '../src/youtube-library.js';
import {getListeningGuide,noteKey,sanitizeListeningNote} from '../src/listening-guides.js';
import {gradeVideoQuiz} from '../src/video-assessments.js';
import {blank,sanitizeState} from '../src/store.js';
const additions=curatedVideos.filter(v=>v.id.startsWith('ted-')&&v.id!=='ted-creativity-c2');
assert.equal(additions.length,3);
for(const v of additions){
 assert.ok(['B2','C1','C2'].includes(v.level));
 assert.match(v.transcriptUrl,/^https:\/\/www\.ted\.com\/talks\//);
 assert.ok(v.sourceVerified&&v.sourceStatus);assert.match(watchUrl(v),/^https:\/\/www\.youtube\.com\/watch/);
 assert.match(embedUrl(v),/^https:\/\/www\.youtube-nocookie\.com\/embed/);
 assert.equal(v.quiz.length,4);
 assert.ok(v.quiz.some(q=>q.answer!==0),'gabaritos não devem ficar sempre na posição 0');
 for(const q of v.quiz){assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert.ok(q.answer>=0&&q.answer<4);assert.ok(q.explanation.length>25);}
 assert.equal(gradeVideoQuiz(v,v.quiz.map(q=>q.answer)).percent,100);
 assert.equal(gradeVideoQuiz(v,v.quiz.map(q=>(q.answer+1)%4)).percent,0);
 assert.equal(gradeVideoQuiz(v,v.quiz.slice(1).map(q=>q.answer)),null);
 const guide=getListeningGuide(v);assert.ok(guide.before.length>20&&guide.evidence.length>20&&guide.after.length>20);
 assert.ok(noteKey(v,'before').includes(v.videoId));
}
assert.throws(()=>noteKey(additions[0],'INVALID'));
assert.equal(sanitizeListeningNote(' hello  '),'hello');
assert.equal(sanitizeListeningNote('x'.repeat(2600)).length,2500);
assert.ok(getListeningGuide(curatedVideos[0]).before.length>10,'todo vídeo precisa de guia de estudo');
const raw=blank();raw.writing[noteKey(additions[0],'evidence')]='Because she focuses on listening.';
assert.equal(sanitizeState(JSON.parse(JSON.stringify(raw))).writing[noteKey(additions[0],'evidence')],'Because she focuses on listening.');
const appCode=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(appCode,/media-answer-expected/);assert.match(appCode,/media-answer-incorrect/);
assert.match(appCode,/saveListeningNotes\(media\)/);assert.match(appCode,/getListeningGuide\(v\)/);
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r485/);assert.match(sw,/\.\/src\/listening-guides\.js/);
// Simulação da interface: salva o roteiro e confirma revisão visual com escolhas marcadas.
const nodes=new Map(),handlers={};const local=new Map();
const app={innerHTML:''};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
let answers=[2,2,1,3];
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(selector){
 if(selector==='#app')return app;if(selector==='#toast')return toast;
 const found=selector.match(/^\[name="media-q-(\d+)"\]:checked$/);
 if(found)return {value:String(answers[Number(found[1])])};
 return null;
},getElementById:id=>nodes.get(id)||null,addEventListener(k,f){handlers[k]=f;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,v)};
await import('../src/app.js');await new Promise(r=>setTimeout(r,30));
async function click(action,dataset={}){handlers.click({target:{closest:()=>({disabled:false,dataset:{action,...dataset}})}});await new Promise(r=>setTimeout(r,15))}
await click('begin-zero');await click('nav',{route:'videos'});
await click('video-filter',{level:'B2'});
assert.match(app.innerHTML,/10 ways to have a better conversation/);
await click('video-open',{id:'ted-conversation-b2'});
assert.match(app.innerHTML,/O que eu acho que vou ouvir/);
assert.match(app.innerHTML,/Escute com atenção aos detalhes/);
for(const id of ['listening-before','listening-evidence','listening-after','video-notes'])nodes.set(id,{value:`Notes about ${id}`});
await click('video-save-notes');await new Promise(r=>setTimeout(r,35));
let saved=JSON.parse(local.get('uaibrain-linguas-local'));
assert.equal(saved.writing[noteKey(additions.find(v=>v.id==='ted-conversation-b2'),'before')],'Notes about listening-before');
await click('media-grade',{kind:'video'});
assert.match(app.innerHTML,/Resposta esperada/);
assert.match(app.innerHTML,/Sua escolha/);
assert.match(app.innerHTML,/checked disabled/);
assert.match(app.innerHTML,/Escute com atenção aos detalhes/);
await click('video-back');await click('video-open',{id:'ted-conversation-b2'});
assert.match(app.innerHTML,/10 ways to have a better conversation/);
console.log('PASS: 3 palestras oficiais, 12 questões autorais, roteiro de escuta, correção legível e persistência local.');
