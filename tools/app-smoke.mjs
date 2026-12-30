import assert from 'node:assert/strict';
import {allLessons,english} from '../src/data.js';
import {unitTestQuestions} from '../src/learning.js';
import {createPlacement} from '../src/placement.js';
const fields=new Map();const handlers={};const storage=new Map();
const main={innerHTML:'',addEventListener(){}};const typeField={value:'',listeners:{},addEventListener(event,handler){this.listeners[event]=handler;}};
const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;if(sel==='#answer-input')return typeField;return null;},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}},};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
await import('../src/app.js');await new Promise(r=>setTimeout(r,20));
assert.match(main.innerHTML,/Que idioma você quer aprender/);await act('select-course',{id:'en-pt-a1'});await new Promise(r=>setTimeout(r,20));assert.match(main.innerHTML,/Você já sabe um pouco de inglês/i);
await act('begin-zero');
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
await act('nav',{route:'aprender'});assert.match(main.innerHTML,/Primeiros contatos/);
await act('start-lesson',{id:'hello'});assert.match(main.innerHTML,/ENTENDA O CONCEITO/);assert.match(main.innerHTML,/Good evening/);
await act('theory-to-practice');assert.match(main.innerHTML,/Como se diz/);
const lesson=allLessons(english)[0];
for(let i=0;i<lesson.exercises.length;i++){
 const q=lesson.exercises[i];
 if(['choice','listen','read','dialogue'].includes(q.type))await act('choose',{value:q.answer});
 if(q.type==='match')for(let j=0;j<q.pairs.length;j++){await act('match-left',{index:String(j)});await act('match-right',{index:String(j)});}
 if(q.type==='order'){
 const pool=q.tokens.map((w,index)=>({w,index}));for(const part of q.answer.split(' ')){const k=pool.findIndex(t=>t.w===part);assert.ok(k>=0);await act('add-token',{index:String(pool.splice(k,1)[0].index)});}}
 if(q.type==='speak'){await act('toggle-manual');fields.set('speech-fallback',{value:q.answer});await act('speech-submit');}
 if(q.type==='type'){typeField.value=q.answer;typeField.listeners.input?.();}
 if(q.type!=='match'&&q.type!=='speak')await act('check-answer');

 assert.match(main.innerHTML,/Continuar|Ver resultado|Boa!/);
 await act('next-question');
}
assert.match(main.innerHTML,/Você chegou mais longe/);await act('finish-return');assert.match(main.innerHTML,/lesson-row done/);
await act('nav',{route:'progresso'});assert.match(main.innerHTML,/Como você vai em cada habilidade/);assert.match(main.innerHTML,/Compreensão escrita/);assert.match(main.innerHTML,/Reconhecimento de palavras faladas/);await act('nav',{route:'aprender'});
// Superteste contém 12 itens: 4 por lição da primeira unidade.
await act('nav',{route:'aprender'});
assert.match(main.innerHTML,/data-action="start-unit-test"/);
await act('start-unit-test',{id:'u1'});
assert.match(main.innerHTML,/SUPERTESTE DA UNIDADE/);
// Superteste agora usa banco independente por lição, em vez da prática.
const examQs=unitTestQuestions(english.units[0],'skip');
assert.equal(examQs.length,12);
for(const q of examQs){
 if(['choice','listen','read','dialogue'].includes(q.type))await act('exam-choice',{value:q.answer});
 if(q.type==='order'){
  const pool=q.tokens.map((w,index)=>({w,index}));for(const part of q.answer.split(' ')){const k=pool.findIndex(t=>t.w===part);assert.ok(k>=0);await act('exam-add-token',{index:String(pool.splice(k,1)[0].index)});}
 }
 if(q.type==='type'){typeField.value=q.answer;typeField.listeners.input?.();}
 await act('exam-submit');
}
assert.match(main.innerHTML,/VOCÊ PASSOU NO TESTE/);
assert.match(main.innerHTML,/12 \/ 12/);
await act('finish-exam');assert.match(main.innerHTML,/Refazer superteste/);
await act('begin-placement');assert.match(main.innerHTML,/Como você avalia seu Inglês/i);
await act('placement-set-level',{level:'B2'});assert.match(main.innerHTML,/aria-pressed="true"><strong>B2/);
await act('placement-start');assert.match(main.innerHTML,/TESTE DE NIVELAMENTO/);assert.match(main.innerHTML,/data-action="cancel-exam"/);
const diagnostic=createPlacement(english,'B2');assert.equal(diagnostic.questions.length,9);
const respond=async q=>{
 if(['choice','read','dialogue','listen'].includes(q.type))await act('exam-choice',{value:q.answer});
 else if(q.type==='type'){typeField.value=q.answer;typeField.listeners.input?.();}
 else if(q.type==='order'){const parts=q.answer.split(' '),pool=q.tokens.map((word,index)=>({word,index}));for(const part of parts){const k=pool.findIndex(x=>x.word===part);await act('exam-add-token',{index:String(pool.splice(k,1)[0].index)});}}
};
await respond(diagnostic.questions[0]);await act('exam-submit');
await act('exam-previous');assert.match(main.innerHTML,/Questão <strong>1\/9<\/strong>/);
await act('exam-submit'); // resposta anterior preservada
for(const q of diagnostic.questions.slice(1)){await respond(q);await act('exam-submit');}
assert.match(main.innerHTML,/PONTO DE PARTIDA SUGERIDO/);
assert.match(main.innerHTML,/C1/);
await act('finish-exam');assert.match(main.innerHTML,/aria-label="Nível C1/);
const startUnit=english.units.find(u=>u.level==='C1');
await act('start-lesson',{id:startUnit.lessons[0].id});assert.match(main.innerHTML,/GUIA DE ESTUDOS/);
await act('close-theory');
await act('nav',{route:'estudio'});assert.doesNotMatch(main.innerHTML,/Seus cursos locais/);
await act('nav',{route:'ajustes'});assert.match(main.innerHTML,/Recursos para criar cursos/);
fields.set('name-input',{value:'Estudante'});fields.set('goal-input',{value:'30'});fields.set('theme-input',{value:'dark'});fields.set('author-mode-input',{value:'on'});
await act('save-settings');await act('nav',{route:'estudio'});assert.match(main.innerHTML,/Seus cursos locais/);
await act('studio-new');fields.set('new-title',{value:'Espanhol próprio'});fields.set('new-language',{value:'Espanhol'});fields.set('new-locale',{value:'es-ES'});
await act('studio-create');assert.match(main.innerHTML,/Espanhol próprio/);
fields.set('lesson-name-unidade-1',{value:'Saudações'});await act('studio-add-lesson',{id:'unidade-1'});
fields.set('question-type',{value:'choice'});fields.set('question-prompt',{value:'Traduza olá'});fields.set('question-answer',{value:'Hola'});fields.set('question-items',{value:'Hola; Adiós; Gracias'});fields.set('question-speech',{value:''});fields.set('question-tip',{value:'Olá é hola.'});
await act('studio-add-question');assert.match(main.innerHTML,/Traduza olá/);
console.log('PASS: onboarding, teoria, jornada, superteste, diagnóstico de 9 questões com navegação anterior, XP, 6 tipos e estúdio.');
