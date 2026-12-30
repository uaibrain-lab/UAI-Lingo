import assert from 'node:assert/strict';
import fs from 'node:fs';
import {sampleCourses,allLessons,validateCourse,isCorrectForLocale} from '../src/data.js';
import {advancedReadings,gradeAdvancedReading} from '../src/advanced-readings.js';
import {unitTestQuestions} from '../src/learning.js';
import {blank,sanitizeState} from '../src/store.js';
const en=sampleCourses[0],fr=sampleCourses[1];
assert.equal(en.id,'en-pt-a1');assert.equal(en.units.length,87);assert.equal(allLessons(en).length,192);
assert.equal(fr.id,'fr-pt-a1');assert.equal(validateCourse(fr).id,fr.id);assert.equal(fr.units.length,64);assert.equal(allLessons(fr).length,192);
assert.deepEqual(['A1','A2','B1','B2','C1','C2'].map(level=>fr.units.filter(u=>u.level===level).length),[15,12,10,9,9,9]);
assert.equal(allLessons(fr).reduce((n,l)=>n+l.exercises.length,0),2496);
const qids=new Set();for(const l of allLessons(fr))for(const q of l.exercises){assert.ok(!qids.has(q.id));qids.add(q.id);if(['choice','listen'].includes(q.type))assert.ok(q.choices.includes(q.answer));}
assert.ok(fr.units.every(u=>unitTestQuestions(u,'skip').length===12));
assert.equal(isCorrectForLocale({answer:'où'},'ou','fr-FR'),false);
assert.equal(isCorrectForLocale({answer:'Bonjour'},'bonjour!','fr-FR'),true);
assert.equal(advancedReadings.length,6);assert.equal(advancedReadings.every(r=>['B2','C1','C2'].includes(r.level)),true);
for(const r of advancedReadings){assert.ok(r.passage.length>=700);assert.equal(r.questions.length,4);assert.equal(new Set(r.questions.map(q=>q.id)).size,4);for(const q of r.questions){assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);assert.ok(q.explanation.length>20);}assert.equal(gradeAdvancedReading(r.id,r.questions.map(q=>q.correctIndex)).correct,4);assert.equal(gradeAdvancedReading(r.id,[0,0,0]),null);}
let state=blank();state.mastery[en.id]={hello:1234};state.writing['advanced-reading:c2-translation:reflection']='My interpretation...';state=sanitizeState(JSON.parse(JSON.stringify(state)));
assert.equal(state.mastery[en.id].hello,1234);assert.equal(state.writing['advanced-reading:c2-translation:reflection'],'My interpretation...');
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');assert.match(sw,/content\/fr-pt-a1-a1\.json/);assert.match(sw,/advanced-readings\.js/);
// UI integration smoke under simplified DOM (not physical device or visual test).
const memory=new Map(),handlers={},nodes=new Map(),app={innerHTML:''};let currentHash='';
const toast={textContent:'',className:'',classList:{remove(){}}};
globalThis.window={location:{get hash(){return currentHash},set hash(x){currentHash=x}},addEventListener(){},scrollTo(){}};
globalThis.location={get hash(){return currentHash},set hash(x){currentHash=x},protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){return sel==='#app'?app:sel==='#toast'?toast:null;},getElementById(id){return nodes.get(id)||null;},addEventListener(k,fn){handlers[k]=fn;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{configurable:true,value:{onLine:false}});
globalThis.localStorage={getItem(k){return memory.get(k)||null},setItem(k,v){memory.set(k,v)}};
await import('../src/app.js');
const pause=()=>new Promise(resolve=>setTimeout(resolve,45));await pause();
async function click(action,dataset={}){handlers.click({target:{closest:()=>({disabled:false,dataset:{action,...dataset},classList:{toggle(){}},setAttribute(){},querySelector(){return {textContent:''}}})}});await pause();}
await click('begin-zero');await click('nav',{route:'praticar'});assert.match(app.innerHTML,/Entenda além das palavras/);
const r=advancedReadings[0];await click('reading-open',{id:r.id});assert.match(app.innerHTML,/When the timetable changed/);
for(const [i,q] of r.questions.entries())await click('reading-answer',{index:String(i),choice:String(q.correctIndex)});
await click('reading-grade');assert.match(app.innerHTML,/4\/4 respostas corretas/);
nodes.set('reading-reflection-text',{value:'The statistical average hides the waiting time.'});await click('reading-save-reflection');
let saved=JSON.parse(memory.get('uaibrain-linguas-local'));assert.ok(saved.writing[`advanced-reading:${r.id}:answers`]);assert.match(saved.writing[`advanced-reading:${r.id}:reflection`],/average/);
await click('reading-back');await click('nav',{route:'cursos'});assert.match(app.innerHTML,/Francês do zero ao avançado/);assert.ok(!app.innerHTML.includes('AINDA SEM CONTEÚDO</span><h2>Francês</h2>'));
await click('select-course',{id:fr.id});await click('nav',{route:'aprender'});assert.match(app.innerHTML,/Premiers contacts|testar|Escolher meu nível/i);assert.doesNotMatch(app.innerHTML,/Compreenda em profundidade/);
await click('nav',{route:'praticar'});assert.doesNotMatch(app.innerHTML,/Entenda além das palavras/);
await click('begin-zero');await click('nav',{route:'conversar'});assert.match(app.innerHTML,/Converse em francês/);assert.match(app.innerHTML,/Premier contact/);
await click('nav',{route:'cursos'});await click('select-course',{id:en.id});await click('nav',{route:'praticar'});assert.match(app.innerHTML,/Entenda além das palavras/);
saved=JSON.parse(memory.get('uaibrain-linguas-local'));assert.equal(saved.settings.courseId,en.id);assert.ok(saved.writing[`advanced-reading:${r.id}:answers`]);
console.log('PASS: cursos isolados; francês A1–C2 com oficinas de conversação, navegação e cache.');
