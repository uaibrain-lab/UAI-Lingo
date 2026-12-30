// Application handlers and HTML rendering in a minimal DOM, with WebGPU absent.
import assert from 'node:assert/strict';
import {sampleCourses} from '../src/data.js';
const fields=new Map(),handlers={},storage=new Map([['uai-picked','1']]);// idioma já escolhido
const main={innerHTML:'',addEventListener(){}},tutor={innerHTML:'',querySelector(){return null;}},toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:'#/tutor'},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'#/tutor',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){return s==='#app'?main:s==='#toast'?toast:s==='#tutor-view'&&main.innerHTML.includes('id="tutor-view"')?tutor:s==='#tutor-input'?fields.get(s):null;},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
await import('../src/app.js');await new Promise(r=>setTimeout(r,20));
const act=async(action,dataset={})=>{handlers.click({target:{closest:()=>({dataset:{action,...dataset},disabled:false})}});await new Promise(r=>setTimeout(r,20));};
const send=async(value)=>{fields.set('#tutor-input',{value});await act('tutor-send');};
assert.doesNotMatch(main.innerHTML,/data-action="tutor-start"/);// sem WebGPU: só o material do curso, sem botão de ativar
assert.match(main.innerHTML,/data-action="tutor-guide"/);
assert.match(main.innerHTML,/<textarea id="tutor-input"[^>]*>/);
assert.doesNotMatch(main.innerHTML,/<textarea id="tutor-input"[^>]*disabled/);
await act('tutor-guide',{guide:'summary'});assert.match(tutor.innerHTML,/Good morning é usado/);
await send('Como digo bom dia em inglês?');assert.match(tutor.innerHTML,/<p>Good morning\.<\/p>/);assert.match(tutor.innerHTML,/Lição: Diga olá/);
await send('<img src=x onerror=alert(1)>');assert.match(tutor.innerHTML,/&lt;img src=x onerror=alert\(1\)&gt;/);assert.doesNotMatch(tutor.innerHTML,/<img src=x/);
await act('tutor-clear');assert.doesNotMatch(tutor.innerHTML,/Good morning\./);
await act('nav',{route:'cursos'});await act('select-course',{id:'fr-pt-a1'});await act('nav',{route:'tutor'});
await send('Como digo bom dia em francês?');assert.match(tutor.innerHTML,/<p>Bonjour\.<\/p>/);assert.doesNotMatch(tutor.innerHTML,/Good morning/);
await act('tutor-guide',{guide:'mistake'});assert.match(tutor.innerHTML,/Bonne nuit/);
await act('nav',{route:'inicio'});await act('begin-zero');await act('start-lesson',{id:sampleCourses[1].units[0].lessons[0].id});
assert.match(main.innerHTML,/data-action="tutor-lesson"/);
await act('tutor-lesson',{id:sampleCourses[1].units[0].lessons[0].id});
assert.match(main.innerHTML,/Voltar à lição/);assert.doesNotMatch(main.innerHTML,/<p>Bonjour\.<\/p>/);
await act('tutor-back');assert.match(main.innerHTML,/ENTENDA O CONCEITO/);
const state=JSON.parse(storage.get('uaibrain-linguas-local'));assert.equal(state.sessions.length,0);assert.doesNotMatch(JSON.stringify(state),/abacaxi|Good morning|onerror|tutor-history/);
console.log('PASS tutor actual app handlers, lesson access/return, EN/FR isolation, no GPU, escaped output, no progress mutation');
