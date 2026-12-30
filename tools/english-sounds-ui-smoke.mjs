// Interface (DOM simulado): o Acervo do inglês mostra 36 oficinas de sons, abre uma, responde e guarda a resposta
// no aparelho; o francês continua com as próprias oficinas de sons.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {englishSounds,englishSoundById,englishSoundKey,validateEnglishSounds} from '../src/english-sons.js';
assert.equal(validateEnglishSounds(),true);assert.equal(englishSounds.length,36);
const counts=[0,0,0,0];for(const x of englishSounds)counts[x.answer]++;assert.ok(Math.max(...counts)<=englishSounds.length*.45,'respostas variadas');
assert.match(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/english-sons\.js/);
const fields=new Map();const handlers={};const storage=new Map();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{'en-pt-a1':{mode:'zero'},'fr-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'en-pt-a1'},updatedAt:Date.now()}));
const main={innerHTML:'',addEventListener(){}};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
const until=async(re,again)=>{for(let i=0;i<150&&!re.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));if(again&&i%20===19)await again();}};
await import('../src/app.js');await new Promise(r=>setTimeout(r,30));
await act('nav',{route:'acervo'});await until(/Oficinas de sons do inglês \(36\)/,()=>act('nav',{route:'acervo'}));
assert.match(main.innerHTML,/Oficinas de sons do inglês \(36\)/);assert.match(main.innerHTML,/TH surdo: think, three/);
assert.equal((main.innerHTML.match(/data-action="en-sound-open"/g)||[]).length,36);
await act('archive-level',{level:'A1'});assert.match(main.innerHTML,/Oficinas de sons do inglês \(6\)/);
await act('en-sound-open',{id:'th-think'});assert.match(main.innerHTML,/OFICINA DE SONS · A1/);assert.match(main.innerHTML,/lang="en"/);
const item=englishSoundById('th-think');
await act('en-sound-choice',{choice:String(item.answer)});await act('en-sound-grade');
assert.match(main.innerHTML,/✓ Resposta correta/);
assert.equal(JSON.parse(storage.get('uaibrain-linguas-local')).writing[englishSoundKey('th-think','answer')],String(item.answer));
await act('en-sound-retry');assert.doesNotMatch(main.innerHTML,/✓ Resposta correta/);
await act('en-sound-back');assert.match(main.innerHTML,/Oficinas de sons do inglês/);
await act('select-course',{id:'fr-pt-a1'});await act('nav',{route:'acervo'});await until(/Oficinas de sons \(36\)/,()=>act('nav',{route:'acervo'}));
assert.doesNotMatch(main.innerHTML,/Oficinas de sons do inglês/);
console.log('PASS: 36 oficinas de sons do inglês no Acervo, filtro por nível, resposta salva no aparelho e francês separado.');
