// Interface (DOM simulado): diagnóstico completo de inglês com correção por habilidade, resultado salvo
// e reaberto, e a lição A2 com a seção de fala natural e seus três exercícios.
import assert from 'node:assert/strict';
import {allLessons,english} from '../src/data.js';
import {createPlacement} from '../src/placement.js';
const fields=new Map();const handlers={};const storage=new Map();
const main={innerHTML:'',addEventListener(){}};const typeField={value:'',listeners:{},addEventListener(event,handler){this.listeners[event]=handler;}};
const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;if(sel==='#answer-input')return typeField;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
await import('../src/app.js');await new Promise(r=>setTimeout(r,20));
await act('select-course',{id:'en-pt-a1'});await new Promise(r=>setTimeout(r,20));
await act('begin-placement');assert.match(main.innerHTML,/Rápido/);assert.match(main.innerHTML,/24 questões do A1 ao C2/);
await act('placement-set-level',{level:'A2'});await act('placement-set-mode',{mode:'full'});assert.match(main.innerHTML,/data-mode="full" aria-pressed="true"/);
await act('placement-start');assert.match(main.innerHTML,/Questão <strong>1\/24<\/strong>/);
const d=createPlacement(english,'A2',{mode:'full',attempt:0});
// Acerta A1 e A2; no B1 erra uso e escuta (2 de 4), então o ponto de partida é o B1.
const wrongIds=new Set(d.questions.filter(q=>q.assessmentLevel==='B1'&&['uso','escuta'].includes(q.skill)||['B2','C1','C2'].includes(q.assessmentLevel)).map(q=>q.id));
for(const q of d.questions){const value=wrongIds.has(q.id)?q.choices.find(c=>c!==q.answer):q.answer;await act('exam-choice',{value});await act('exam-submit');}
assert.match(main.innerHTML,/PONTO DE PARTIDA SUGERIDO/);assert.match(main.innerHTML,/B1 —/);
assert.match(main.innerHTML,/Por habilidade/);assert.match(main.innerHTML,/Uso natural e vocabulário/);
assert.match(main.innerHTML,new RegExp(`Questões que você errou \\(${wrongIds.size}\\)`));
assert.match(main.innerHTML,/Ver a lição/);assert.match(main.innerHTML,/Áudio:/);
const saved=JSON.parse(storage.get('uai-diagnostic:en-pt-a1'));assert.equal(saved.items.length,24);assert.equal(saved.mode,'full');
await act('finish-exam');assert.match(main.innerHTML,/Resultado do último diagnóstico/);
await act('placement-last');assert.match(main.innerHTML,/FEITO EM/);assert.match(main.innerHTML,new RegExp(`Questões que você errou \\(${wrongIds.size}\\)`));
await act('finish-exam');
// A próxima tentativa usa outras questões.
await act('begin-placement');assert.match(main.innerHTML,/data-mode="full" aria-pressed="true"/);await act('placement-set-mode',{mode:'quick'});await act('placement-start');
assert.match(main.innerHTML,/Questão <strong>1\/9<\/strong>/);assert.match(main.innerHTML,/spicy food/,'tentativa 2 começa pela variação 2 de estrutura A1');
// Lição A2 com fala natural (a teoria é livre).
await act('review-exam-theory',{id:'waswere'});
assert.match(main.innerHTML,/Era ou estava/);assert.match(main.innerHTML,/COMO OS NATIVOS FALAM/);assert.match(main.innerHTML,/I was so tired last night\./);assert.match(main.innerHTML,/register-informal/);
console.log('PASS: diagnóstico completo (24) com correção por habilidade, resultado reaberto do aparelho, nova tentativa com outras questões e fala natural na teoria do A2.');
