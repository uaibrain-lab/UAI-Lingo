import assert from 'node:assert/strict';
import {english,allLessons} from '../src/data.js';
import {blank,sanitizeState} from '../src/store.js';
import {unitTestQuestions} from '../src/learning.js';
const handlers={};const storage=new Map();const inputs=new Map();
const main={innerHTML:'',addEventListener(){}};
const typeField={value:'',listeners:{},addEventListener(ev,fn){this.listeners[ev]=fn;}};
const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
const init=blank();init.courseOnboarding[english.id]={choice:'zero',at:Date.now()};
init.waivers=english.units.slice(0,12).map(u=>({courseId:english.id,unitId:u.id,lessonIds:u.lessons.map(l=>l.id),kind:'skip',score:100,timestamp:Date.now()}));
storage.set('uaibrain-linguas-local',JSON.stringify(init));
globalThis.location={hash:'',protocol:'file:'};globalThis.window={location,addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;if(sel==='#answer-input')return typeField;return null;},getElementById(id){return inputs.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
await import('../src/app.js');await new Promise(r=>setTimeout(r,30));
async function click(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,8));}
await click('nav',{route:'aprender'});
await click('read-theory',{id:'u19-fundamentos'});
assert.match(main.innerHTML,/PRODUÇÃO AUTORAL/);
assert.match(main.innerHTML,/Descrever pessoas/);
inputs.set('essay-draft',{value:'My colleague is thoughtful and enjoys explaining complex ideas in a clear way.'});
await click('save-writing');await new Promise(r=>setTimeout(r,30));
assert.equal(sanitizeState(JSON.parse(storage.get('uaibrain-linguas-local'))).writing[`${english.id}:u19-fundamentos`],inputs.get('essay-draft').value);
await click('theory-to-practice');
const lesson=allLessons(english).find(l=>l.id==='u19-fundamentos');
for(const q of lesson.exercises){
 if(['choice','listen','read','dialogue'].includes(q.type))await click('choose',{value:q.answer});
 if(q.type==='order'){const pool=q.tokens.map((w,i)=>({w,i}));for(const word of q.answer.split(' ')){const k=pool.findIndex(x=>x.w===word);assert.ok(k>=0);await click('add-token',{index:String(pool.splice(k,1)[0].i)});}}
 if(q.type==='type'){typeField.value=q.answer;typeField.listeners.input?.();}
 if(q.type==='speak'){await click('toggle-manual');inputs.set('speech-fallback',{value:q.answer});await click('speech-submit');}
 if(q.type==='read')assert.match(main.innerHTML,/reading-passage/);
 if(q.type==='dialogue'){assert.match(main.innerHTML,/Ouvir diálogo/);await click('toggle-transcript');assert.match(main.innerHTML,/Nora/);}
 if(q.type!=='speak')await click('check-answer');
 assert.match(main.innerHTML,/Boa!|Continuar|Ver resultado/);await click('next-question');
}
assert.match(main.innerHTML,/Você chegou mais longe/);
await click('finish-return');
await click('start-unit-test',{id:'u19'});
const exam=unitTestQuestions(english.units.find(u=>u.id==='u19'),'skip');
assert.equal(exam.length,8,'a oficina adicional deve ampliar o superteste');
assert.deepEqual(exam.slice(0,4).map(q=>q.type),['read','dialogue','read','dialogue']);
assert.deepEqual(exam.slice(4).map(q=>q.type),['read','read','dialogue','dialogue']);
assert.ok(exam.every(q=>!lesson.exercises.some(p=>p.id===q.id)), 'provas não reutilizam questões da prática');
for(const q of exam){
 if(['read','dialogue'].includes(q.type)){assert.match(main.innerHTML,q.type==='read'?/Texto de interpretação/:/Escuta de conversa/);await click('exam-choice',{value:q.answer});}
 if(q.type==='type'){typeField.value=q.answer;typeField.listeners.input?.();}
 if(q.type==='order'){const pool=q.tokens.map((w,i)=>({w,i}));for(const word of q.answer.split(' ')){const k=pool.findIndex(x=>x.w===word);assert.ok(k>=0);await click('exam-add-token',{index:String(pool.splice(k,1)[0].i)});}}
 await click('exam-submit');
}
assert.match(main.innerHTML,/VOCÊ PASSOU NO TESTE/);
console.log('PASS: portfólio local, teoria, 7 modalidades, texto, transcrição, diálogo e superteste com interpretação + áudio.');
