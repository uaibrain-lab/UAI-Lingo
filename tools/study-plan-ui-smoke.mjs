// Teste do fluxo real de handlers/renderização com DOM mínimo, sem servidor/browser.
import assert from 'node:assert/strict';
import {sampleCourses} from '../src/data.js';
const fields=new Map(),handlers={},storage=new Map();
const main={innerHTML:'',addEventListener(){}},toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){return s==='#app'?main:s==='#toast'?toast:null;},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
await import('../src/app.js');await new Promise(r=>setTimeout(r,20));
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,15));}
await act('begin-zero');await act('nav',{route:'inicio'});
assert.match(main.innerHTML,/Criar plano/);
await act('nav',{route:'plano'});assert.match(main.innerHTML,/Monte seu plano/);
const set=(key,value)=>fields.set(key,{value:String(value)});
set('plan-target','A1');set('plan-weeks',8);set('plan-days',7);set('plan-minutes',25);
await act('plan-save');assert.match(main.innerHTML,/Seu calendário/);assert.match(main.innerHTML,/data-action="start-lesson"/);
let state=JSON.parse(storage.get('uaibrain-linguas-local'));assert.equal(state.settings.studyPlans['en-pt-a1'].weeks,8);assert.equal(state.sessions.length,0);
const first=sampleCourses[0].units[0].lessons[0].id;
await act('start-lesson',{id:first});assert.match(main.innerHTML,/ENTENDA O CONCEITO/);
await act('close-theory');await act('select-course',{id:'fr-pt-a1'});await act('begin-zero');await act('nav',{route:'inicio'});
assert.match(main.innerHTML,/Criar plano/);await act('nav',{route:'plano'});
set('plan-weeks',4);await act('plan-save');assert.match(main.innerHTML,/Seu calendário/);
state=JSON.parse(storage.get('uaibrain-linguas-local'));
assert.equal(state.settings.studyPlans['fr-pt-a1'].weeks,4);assert.equal(state.settings.studyPlans['en-pt-a1'].weeks,8);
await act('select-course',{id:'en-pt-a1'});await act('nav',{route:'plano'});assert.match(main.innerHTML,/value="8" selected/);
assert.equal(state.sessions.length,0);
console.log('PASS: iniciar, configurar, salvar, abrir lição e alternar EN/FR sem misturar planos.');
