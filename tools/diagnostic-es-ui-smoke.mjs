// Interface (DOM simulado): diagnóstico rápido de espanhol, com resultado salvo e erros listados.
import assert from 'node:assert/strict';
import {sampleCourses,ensureAllBuiltInLevels} from '../src/data.js';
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
await act('select-course',{id:'es-pt-a1'});await new Promise(r=>setTimeout(r,20));
await act('begin-placement');for(let i=0;i<200&&!(/24 questões do A1 ao C2/.test(main.innerHTML)&&/data-level="C2"/.test(main.innerHTML));i++){await new Promise(r=>setTimeout(r,50));if(i%20===19)await act('begin-placement');}assert.match(main.innerHTML,/24 questões do A1 ao C2/);assert.match(main.innerHTML,/data-level="C2"/);
await act('placement-set-level',{level:'A1'});await act('placement-set-mode',{mode:'quick'});
// No CI os pacotes do espanhol demoram a carregar: se a prova ainda não abriu, pede de novo.
await act('placement-start');for(let i=0;i<500&&!(/Questão <strong>1\/9/.test(main.innerHTML)&&/Nosotros ___ de Brasil/.test(main.innerHTML));i++){await new Promise(r=>setTimeout(r,50));if(i%40===39&&!/Questão <strong>/.test(main.innerHTML)){if(!/data-level="A1"/.test(main.innerHTML))await act('begin-placement');await act('placement-set-level',{level:'A1'});await act('placement-set-mode',{mode:'quick'});await act('placement-start');}}assert.match(main.innerHTML,/Questão <strong>1\/9<\/strong>/);assert.match(main.innerHTML,/Nosotros ___ de Brasil/);
await ensureAllBuiltInLevels('es-pt-a1');const d=createPlacement(sampleCourses.find(c=>c.id==='es-pt-a1'),'A1',{mode:'quick',attempt:0});
// Quem está começando: acerta só a estrutura e a escuta do A1 e erra o resto.
const right=new Set(d.questions.filter(q=>q.assessmentLevel==='A1'&&q.skill!=='leitura').map(q=>q.id));
for(const q of d.questions){await act('exam-choice',{value:right.has(q.id)?q.answer:q.choices.find(c=>c!==q.answer)});await act('exam-submit');}
assert.match(main.innerHTML,/PONTO DE PARTIDA SUGERIDO/);assert.match(main.innerHTML,/A2 —/,'2 de 3 no A1 conta como dominado');
assert.match(main.innerHTML,/Questões que você errou \(7\)/);assert.match(main.innerHTML,/Ver a lição/);
const saved=JSON.parse(storage.get('uai-diagnostic:es-pt-a1'));assert.equal(saved.items.length,9);assert.equal(saved.mode,'quick');
assert.equal(storage.get('uai-diagnostic:en-pt-a1')??null,null,'resultado do espanhol não se mistura com o do inglês');
await act('finish-exam');assert.match(main.innerHTML,/Resultado do último diagnóstico/);
await act('placement-last');assert.match(main.innerHTML,/FEITO EM/);
console.log('PASS: diagnóstico rápido de espanhol na interface, com erros listados, resultado salvo à parte e reaberto.');
