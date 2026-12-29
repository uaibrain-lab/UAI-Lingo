import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {writingTasks,writingLevels,getWritingTask,writingKey,validateWritingTasks,sanitizeWritingText,wordTotal,writingSignals,getWritingChecks} from '../writing-lab.js';
import {blank,sanitizeState} from '../store.js';
assert.equal(validateWritingTasks(),true);
assert.equal(writingTasks.length,57);
for(const level of writingLevels){assert.equal(writingTasks.filter(x=>x.level===level).length,["A1","A2","B1","B2","C1"].includes(level)?10:7);}
for(const task of writingTasks){assert.ok(task.min>0&&task.min<task.max);assert.equal(new Set(task.criteria).size,4);assert.equal(new Set(task.plan).size,4);assert.ok(task.model.length>70);}
for(const task of writingTasks){const n=wordTotal(task.model);assert.ok(n>=task.min*.75&&n<=task.max,`${task.id}: modelo com ${n} palavras (${task.min}–${task.max})`);}
assert.equal(getWritingTask('fake'),null);
assert.throws(()=>writingKey('fake','draft'));
assert.throws(()=>writingKey(writingTasks[0].id,'invalid'));
assert.equal(wordTotal('Hello, my name is Ana.'),5);
assert.equal(wordTotal('well-known examples'),2);
assert.equal(sanitizeWritingText('x'.repeat(6000)).length,5500);
assert.equal(writingSignals(writingTasks[0],'hello there').lengthStatus,'short');
assert.equal(writingSignals(writingTasks[0],'word '.repeat(50)).lengthStatus,'within');
assert.equal(writingSignals(writingTasks[0],'word '.repeat(130)).lengthStatus,'long');
assert.deepEqual(getWritingChecks('invalid'),[false,false,false,false]);
assert.deepEqual(getWritingChecks('[true,false,true]'),[true,false,true,false]);
let state=blank();const task=writingTasks[0];state.writing[writingKey(task.id,'draft')]='My first composition.';
state.writing[writingKey(task.id,'revision')]='My revised composition with more details.';
state.writing[writingKey(task.id,'checks')]='[true,false,false,true]';
state=sanitizeState(JSON.parse(JSON.stringify(state)));
assert.equal(state.writing[writingKey(task.id,'draft')],'My first composition.');
assert.equal(state.writing[writingKey(task.id,'revision')],'My revised composition with more details.');
assert.ok(readFileSync(new URL('../sw.js',import.meta.url),'utf8').includes('./writing-lab.js'));
// Execute navegação e persistência usando DOM simulado, sem confundir com teste visual ou físico.
const memory=new Map(),handlers={},nodes=new Map();
const app={innerHTML:''},toast={textContent:'',className:'',classList:{remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){return sel==='#app'?app:sel==='#toast'?toast:null;},getElementById(id){return nodes.get(id)||null;},addEventListener(k,fn){handlers[k]=fn;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{configurable:true,value:{onLine:false}});
globalThis.localStorage={getItem(k){return memory.get(k)||null;},setItem(k,v){memory.set(k,v);}};
await import('../app.js');
const pause=()=>new Promise(r=>setTimeout(r,45));await pause();
async function click(action,dataset={}){handlers.click({target:{closest:()=>({disabled:false,dataset:{action,...dataset},classList:{toggle(){}},setAttribute(){},querySelector(){return {textContent:''};}})}});await pause();}
await click('begin-zero');await click('nav',{route:'escrever'});
assert.match(app.innerHTML,/Escreva. Releia. Reescreva/);
await click('writing-filter',{level:'C2'});assert.match(app.innerHTML,/perspectivas incompatíveis/);assert.doesNotMatch(app.innerHTML,/Apresente-se a um colega/);
await click('writing-filter',{level:'todos'});await click('writing-open',{id:task.id});
assert.match(app.innerHTML,/Sua primeira versão/);assert.match(app.innerHTML,/Escreva em inglês/);
nodes.set('writing-first',{value:'Hi! I am Ana from Brazil. I study English and play sports with my friends. What do you enjoy doing?'})
await click('writing-save-draft');assert.match(app.innerHTML,/Reescreva com mais clareza/);
let saved=JSON.parse(memory.get('uaibrain-linguas-local'));
assert.ok(saved.writing[writingKey(task.id,'draft')].startsWith('Hi!'));
nodes.set('writing-second',{value:'Hi! My name is Ana. I am from Brazil, and I study English every morning. I enjoy football and reading with my friends. What hobbies do you like?'});
await click('writing-save-revision');assert.match(app.innerHTML,/Compare suas versões/);
await click('writing-check',{index:'1'});
nodes.set('writing-reflection',{value:'I need to make the final question clearer.'});await click('writing-save-reflection');
saved=JSON.parse(memory.get('uaibrain-linguas-local'));
assert.deepEqual(getWritingChecks(saved.writing[writingKey(task.id,'checks')]),[false,true,false,false]);
assert.equal(saved.writing[writingKey(task.id,'reflection')],'I need to make the final question clearer.');
await click('writing-back');await click('writing-open',{id:task.id});assert.match(app.innerHTML,/What hobbies do you like/);
await click('nav',{route:'inicio'});assert.match(app.innerHTML,/HOJE · \d+ DE \d+ XP|META DE HOJE/);
const restored=sanitizeState(saved);assert.equal(restored.writing[writingKey(task.id,'revision')],saved.writing[writingKey(task.id,'revision')]);
console.log('PASS: 57 tarefas, 6 níveis, análise transparente, fluxo completo de escrita e revisão, backup, navegação e cache.');
