// Interface (DOM simulado): Conversar do espanhol mostra 114 desafios abertos (57 cenários), abre um em espanhol,
// salva uma resposta e, ao trocar para o inglês e voltar, cada curso mostra só os seus desafios.
import assert from 'node:assert/strict';
import {openSpeakingChallenges,validateOpenChallenges} from '../spanish-defis.js';
import {readFileSync} from 'node:fs';
const esPack=JSON.parse(readFileSync(new URL('../content/oficinas/es.json',import.meta.url),'utf8'));const frenchDialogue=id=>esPack.conversations.find(c=>c.id===id);
assert.equal(validateOpenChallenges(),true);assert.equal(openSpeakingChallenges.length,57);
for(const l of ['A1','A2','B1','B2','C1','C2'])assert.equal(openSpeakingChallenges.filter(c=>c.level===l).length,["A1","A2","B1","B2","C1"].includes(l)?10:7,l);
for(const c of openSpeakingChallenges){const d=frenchDialogue(c.scenarioId);assert.ok(d,c.scenarioId);assert.equal(d.level,c.level);assert.ok(c.prompts.every(p=>!d.turns.some(t=>t.line===p.prompt)));}
import fs from 'node:fs';const root=new URL('../',import.meta.url),realFetch=globalThis.fetch;
globalThis.fetch=async(url,...rest)=>{const m=String(url).match(/content\/(oficinas|vocab)\/[a-z0-9-]+\.json$/);if(m)return new Response(fs.readFileSync(new URL(m[0],root)));return realFetch(url,...rest);};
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
await act('nav',{route:'conversar'});await until(/Desafios abertos — 114 situações/,()=>act('nav',{route:'conversar'}));
assert.match(main.innerHTML,/Conversas guiadas/);assert.match(main.innerHTML,/Desafios abertos — 114 situações/);
assert.equal((main.innerHTML.match(/data-action="challenge-open"/g)||[]).length,57);
await act('challenge-open',{id:'x-bar'});assert.match(main.innerHTML,/lang="es"/);assert.match(main.innerHTML,/Ouvir situação em espanhol/);assert.match(main.innerHTML,/ya no quedan croquetas/);
fields.set('challenge-answer',{value:'¡Hola! Pues una tortilla, porque tengo hambre. ¿Cuánto es?'});
await act('challenge-save');assert.match(main.innerHTML,/motivo ou consequência/);assert.match(main.innerHTML,/pergunta/);
await act('challenge-back');assert.match(main.innerHTML,/Conversas guiadas/);
const en=JSON.parse(storage.get('uaibrain-linguas-local'));en.settings.courseId='en-pt-a1';storage.set('uaibrain-linguas-local',JSON.stringify(en));
await act('select-course',{id:'en-pt-a1'});await act('nav',{route:'conversar'});await until(/Apresentação inesperada/,()=>act('nav',{route:'conversar'}));
assert.match(main.innerHTML,/Apresentação inesperada/);assert.doesNotMatch(main.innerHTML,/Trem perdido/);
await act('select-course',{id:'es-pt-a1'});await act('nav',{route:'conversar'});await until(/Trem perdido/,()=>act('nav',{route:'conversar'}));
assert.match(main.innerHTML,/Trem perdido/);assert.doesNotMatch(main.innerHTML,/Apresentação inesperada/);
console.log('PASS: desafios abertos do espanhol, 57 cenários e 114 situações, resposta salva com marcadores em espanhol, sem misturar com o inglês.');
