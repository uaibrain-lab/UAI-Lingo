// Interface (DOM simulado): Léxico e cultura do espanhol lista 57 oficinas, abre uma, corrige as três questões,
// e trocar para o francês e voltar não mistura as oficinas dos dois idiomas.
import assert from 'node:assert/strict';
import {spanishCultureModules,validateCulture} from '../spanish-culture.js';
assert.equal(validateCulture(),true);assert.equal(spanishCultureModules.length,57);
for(const l of ['A1','A2','B1','B2','C1','C2'])assert.equal(spanishCultureModules.filter(m=>m.level===l).length,['A1','A2','B1','B2','C1'].includes(l)?10:7,l);
const fields=new Map();const handlers={};const storage=new Map();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{'en-pt-a1':{mode:'zero'},'fr-pt-a1':{mode:'zero'},'es-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'es-pt-a1'},updatedAt:Date.now()}));
const main={innerHTML:'',addEventListener(){}};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
const until=async(re,again)=>{for(let i=0;i<150&&!re.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));if(again&&i%20===19)await again();}};
await import('../app.js');await new Promise(r=>setTimeout(r,30));
await act('nav',{route:'cultura'});await until(/ESPANHOL · LÉXICO/,()=>act('nav',{route:'cultura'}));
assert.match(main.innerHTML,/ESPANHOL · LÉXICO/);assert.match(main.innerHTML,/Tapas num bar de Granada/);
assert.equal((main.innerHTML.match(/data-action="culture-open"/g)||[]).length,57);
await act('culture-open',{id:'tapas-granada'});assert.match(main.innerHTML,/lang="es"/);assert.match(main.innerHTML,/Ouvir texto em espanhol/);assert.match(main.innerHTML,/dos tapas gratis/);
for(const [i,c] of spanishCultureModules.find(m=>m.id==='tapas-granada').questions.map((q,i)=>[i,q.answer]))await act('culture-choice',{index:String(i),choice:String(c)});
await act('culture-grade');assert.match(main.innerHTML,/3\/3 respostas corretas/);
await act('culture-back');
const fr=JSON.parse(storage.get('uaibrain-linguas-local'));fr.settings.courseId='fr-pt-a1';storage.set('uaibrain-linguas-local',JSON.stringify(fr));
await act('select-course',{id:'fr-pt-a1'});await act('nav',{route:'cultura'});await until(/FRANCÊS · LÉXICO/,()=>act('nav',{route:'cultura'}));
assert.match(main.innerHTML,/FRANCÊS · LÉXICO/);assert.doesNotMatch(main.innerHTML,/Tapas num bar/);
await act('select-course',{id:'es-pt-a1'});await act('nav',{route:'cultura'});await until(/ESPANHOL · LÉXICO/,()=>act('nav',{route:'cultura'}));
assert.match(main.innerHTML,/Tapas num bar/);assert.doesNotMatch(main.innerHTML,/FRANCÊS · LÉXICO/);
console.log('PASS: Léxico e cultura do espanhol com 57 oficinas, correção das questões e troca de idioma sem misturar oficinas.');
