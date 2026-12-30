// Real app handlers/rendering on minimal DOM; no physical browser or microphone.
import assert from 'node:assert/strict';
import {sampleCourses,ensureAllBuiltInLevels} from '../src/data.js';
for(const c of sampleCourses)if(c.coverage==='immersion')await ensureAllBuiltInLevels(c.id);
const fields=new Map(),handlers={},storage=new Map(),utterances=[];
const main={innerHTML:'',addEventListener(){}},tutor={innerHTML:'',querySelector(){return null;}},toast={textContent:'',className:'',classList:{add(){},remove(){}}};
const answerInput={value:'',listeners:{},addEventListener(name,cb){this.listeners[name]=cb;}};
globalThis.window={location:{hash:'#/cursos'},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'#/cursos',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){return s==='#app'?main:s==='#toast'?toast:s==='#answer-input'&&main.innerHTML.includes('id="answer-input"')?answerInput:s==='#tutor-view'&&main.innerHTML.includes('id="tutor-view"')?tutor:s==='#tutor-input'?fields.get(s):null;},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
globalThis.SpeechSynthesisUtterance=class {constructor(text){this.text=text;}};
globalThis.speechSynthesis={cancel(){},getVoices(){return sampleCourses.map(c=>({lang:c.locale}));},speak(utter){utterances.push(utter);}};
window.speechSynthesis=speechSynthesis;
await import('../src/app.js');await new Promise(r=>setTimeout(r,3));
const act=async(action,dataset={})=>{handlers.click({target:{closest:()=>({dataset:{action,...dataset},disabled:false})}});await new Promise(r=>setTimeout(r,12));};
const saved=()=>JSON.parse(storage.get('uaibrain-linguas-local'));
assert.match(main.innerHTML,/Um mundo de idiomas/);
// Só inglês, francês e espanhol passaram de 75% (course-release.js); as outras línguas continuam abrindo pelo id.
assert.equal((main.innerHTML.match(/data-action="select-course"/g)||[]).length,3);assert.doesNotMatch(main.innerHTML,/data-id="(it-pt-a1|de-pt-a1|fl-ja-jp|fl-ru-ru|fl-zh-cn)"/);
assert.doesNotMatch(main.innerHTML,/AINDA SEM CONTEÚDO/);
let n=0;
for(const c of sampleCourses.filter(c=>c.coverage==='immersion'&&!c.merged)){
 await act('select-course',{id:c.id});
 for(let i=0;i<80&&!main.innerHTML.includes('As instruções dos exercícios são sempre em português');i++)await new Promise(r=>setTimeout(r,10));
 assert.match(main.innerHTML,/As instruções dos exercícios são sempre em português/);assert.equal(document.documentElement.dataset.courseLocale,c.locale);
 await act('begin-zero');await act('nav',{route:'aprender'});
 const l=c.units[0].lessons[0];
 await act('start-lesson',{id:l.id});assert.match(main.innerHTML,/ENTENDA O CONCEITO/);
 if(l.theory.lang!=='pt')assert.match(main.innerHTML,/nem sempre são traduções/);
 await act('theory-audio',{text:l.theory.examples[0].source});assert.equal(utterances.at(-1).lang,c.locale);
 await act('theory-to-practice');
 for(const q of l.exercises){
  if(['choice','listen','dialogue','read'].includes(q.type)){if(q.type==='listen'){await act('listen');assert.equal(utterances.at(-1).lang,c.locale);}await act('choose',{value:q.answer});await act('check-answer');}
  else if(q.type==='match'){for(let i=0;i<q.pairs.length;i++){await act('match-left',{index:String(i)});await act('match-right',{index:String(i)});}}
  else if(q.type==='type'){answerInput.value=q.answer;answerInput.listeners.input();await act('check-answer');}
  else if(q.type==='speak'){await act('toggle-manual');fields.set('speech-fallback',{value:q.answer});await act('speech-submit');}
  assert.match(main.innerHTML,/Boa! Você acertou/,'answer '+q.id);await act('next-question');
 }
 assert(main.innerHTML.includes(l.exercises.length+'/'+l.exercises.length));assert.equal(saved().sessions.length,++n);assert.equal(saved().sessions.at(-1).courseId,c.id);
 assert.equal(Object.keys(saved().mastery[c.id]).length,1);
 await act('finish-return');await act('nav',{route:'cursos'});// A língua oculta que a pessoa começou volta à lista: a contagem cresce a cada curso estudado.
 assert.ok(main.innerHTML.includes(n===1?'1 destes cursos usa lições de imersão':`${n} destes cursos usam lições de imersão`));assert.match(main.innerHTML,/Em desenvolvimento · /);
}
assert.equal(Object.keys(saved().courseOnboarding).length,3);assert.equal(saved().sessions.length,3);
console.log('PASS real handlers: catalog, onboarding, theory/voice locale, first lesson completed with full score in every immersion variant, isolated progress');
