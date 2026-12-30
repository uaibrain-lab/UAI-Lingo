import assert from 'node:assert/strict';
import {english} from '../src/data.js';
import {unitTestQuestions} from '../src/learning.js';
import {blank} from '../src/store.js';
const handlers={},storage=new Map(),main={innerHTML:''},toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.location={hash:'',protocol:'file:'};
globalThis.window={location,addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},getElementById(){return null;},addEventListener(event,cb){handlers[event]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
const seed=blank();seed.waivers=english.units.slice(0,6).map(u=>({courseId:english.id,unitId:u.id,lessonIds:u.lessons.map(l=>l.id),kind:'test-fixture',score:100,timestamp:1000}));storage.set('uaibrain-linguas-local',JSON.stringify(seed));
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
await import('../src/app.js');await new Promise(r=>setTimeout(r,20));
async function act(action,extra={}){handlers.click({target:{closest:()=>({disabled:false,dataset:{action,...extra}})}});await new Promise(r=>setTimeout(r,5));}
await act('begin-zero');await act('nav',{route:'aprender'});await act('start-unit-test',{id:'u7'});
const u=english.units.find(x=>x.id==='u7'),questions=unitTestQuestions(u,'skip');
for(let i=0;i<questions.length;i++){
 const q=questions[i];await act('exam-choice',{value:[0,1,4].includes(i)?q.choices[1]:q.answer});
 await act('exam-submit');
}
assert.match(main.innerHTML,/Seu próximo passo/);
assert.match(main.innerHTML,/Leitura e interpretação/);
assert.match(main.innerHTML,/Entenda os pontos que faltaram/);
assert.match(main.innerHTML,/Como revisar:/);
assert.match(main.innerHTML,/data-action="review-exam-theory"/);
assert.match(main.innerHTML,/Revisar teoria/);
await act('review-exam-theory',{id:'articles'});
assert.match(main.innerHTML,/ENTENDA O CONCEITO/);
console.log('PASS: avaliação completa de u7 com erros, plano de revisão renderizado e link de teoria funcional.');
