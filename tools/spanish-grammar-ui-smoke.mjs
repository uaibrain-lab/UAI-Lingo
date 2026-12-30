// Interface (DOM simulado): Gramática aplicada do espanhol lista 95 oficinas, abre uma, corrige as três questões,
// e trocar para o inglês e voltar não mistura as oficinas dos dois idiomas.
import assert from 'node:assert/strict';
import {grammarModules,validateGrammar} from '../src/spanish-grammar.js';
assert.equal(validateGrammar(),true);assert.equal(grammarModules.length,95);
for(const [l,n] of [['A1',17],['A2',18],['B1',15],['B2',15],['C1',15],['C2',15]])assert.equal(grammarModules.filter(m=>m.level===l).length,n,l);
const fields=new Map();const handlers={};const storage=new Map();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{'en-pt-a1':{mode:'zero'},'fr-pt-a1':{mode:'zero'},'es-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'es-pt-a1'},updatedAt:Date.now()}));
const main={innerHTML:'',addEventListener(){}};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
const until=async(re,again)=>{for(let i=0;i<150&&!re.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));if(again&&i%20===19)await again();}};
await import('../src/app.js');await new Promise(r=>setTimeout(r,30));
await act('nav',{route:'gramatica'});await until(/GRAMÁTICA DO ESPANHOL/,()=>act('nav',{route:'gramatica'}));
assert.match(main.innerHTML,/GRAMÁTICA DO ESPANHOL/);assert.match(main.innerHTML,/Ser y estar: identidade e estado/);
assert.equal((main.innerHTML.match(/data-action="grammar-open"/g)||[]).length,95);
await act('grammar-open',{id:'muy-mucho'});assert.match(main.innerHTML,/lang="es"/);assert.match(main.innerHTML,/La comida está muy rica/);
for(const [i,c] of grammarModules.find(m=>m.id==='muy-mucho').questions.map((q,i)=>[i,q.answer]))await act('grammar-choice',{index:String(i),choice:String(c)});
await act('grammar-grade');assert.match(main.innerHTML,/3 de 3 respostas corretas/);
await act('grammar-back');
const en=JSON.parse(storage.get('uaibrain-linguas-local'));en.settings.courseId='en-pt-a1';storage.set('uaibrain-linguas-local',JSON.stringify(en));
await act('select-course',{id:'en-pt-a1'});await act('nav',{route:'gramatica'});await until(/GRAMÁTICA DO INGLÊS/,()=>act('nav',{route:'gramatica'}));
assert.match(main.innerHTML,/GRAMÁTICA DO INGLÊS/);assert.doesNotMatch(main.innerHTML,/Ser y estar/);
await act('select-course',{id:'es-pt-a1'});await act('nav',{route:'gramatica'});await until(/GRAMÁTICA DO ESPANHOL/,()=>act('nav',{route:'gramatica'}));
assert.match(main.innerHTML,/Ser y estar/);assert.doesNotMatch(main.innerHTML,/GRAMÁTICA DO INGLÊS/);
console.log('PASS: Gramática aplicada do espanhol com 95 oficinas, correção das questões e troca de idioma sem misturar oficinas.');
