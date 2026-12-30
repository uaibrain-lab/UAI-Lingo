// Interface (DOM simulado): a teoria das lições do francês mostra oficinas de sons ligadas a ela,
// abre a oficina na página Escuta e sons e volta para a mesma lição, sem mudar IDs nem progresso.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {FRENCH_SOUND_LINKS,frenchSoundsForLesson} from '../src/francais-sons-parcours.js';
import {frenchSounds} from '../src/francais-escuta.js';
import fs from 'node:fs';
const root=new URL('../',import.meta.url),realFetch=globalThis.fetch;
globalThis.fetch=async(url,...rest)=>{const m=String(url).match(/content\/[A-Za-z0-9_./-]+\.json(\.gz)?$/);if(m)return new Response(fs.readFileSync(new URL(m[0],root)));return realFetch(url,...rest);};

const ids=new Set(frenchSounds.map(x=>x.id));assert.ok(Object.keys(FRENCH_SOUND_LINKS).length>=192);for(const lv of ['a1','a2','b1','b2','c1','c2']){const d=JSON.parse(readFileSync(new URL(`../content/fr-pt-a1-${lv}.json`,import.meta.url),'utf8'));for(const u of d.units)for(const l of u.lessons){assert.ok(FRENCH_SOUND_LINKS[l.id],`lição ${lv} sem oficina de sons: `+l.id);for(const x of FRENCH_SOUND_LINKS[l.id])assert.ok(ids.has(x.id),x.id);}}
for(const list of Object.values(FRENCH_SOUND_LINKS))for(const m of list){assert.ok(ids.has(m.id),m.id);assert.equal(m.title,frenchSounds.find(x=>x.id===m.id).topic);}
assert.match(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/francais-sons-parcours\.js/);
const fields=new Map();const handlers={};const storage=new Map();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{'en-pt-a1':{mode:'zero'},'fr-pt-a1':{mode:'zero'},'es-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'fr-pt-a1'},updatedAt:Date.now()}));
const main={innerHTML:'',addEventListener(){}};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
const until=async(re,again)=>{for(let i=0;i<150&&!re.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));if(again&&i%20===19)await again();}};
await import('../src/app.js');await new Promise(r=>setTimeout(r,30));
await act('read-theory',{id:'a1-salut'});await until(/SONS DO FRANCÊS/,()=>act('read-theory',{id:'a1-salut'}));
assert.match(main.innerHTML,/REFORÇO OPCIONAL · SONS DO FRANCÊS/);assert.match(main.innerHTML,/O som de oi/);
assert.match(main.innerHTML,/Mais 2 falas do dia a dia/);assert.match(main.innerHTML,/Bisous, à demain !/);
await act('lesson-sound-open',{id:'oi-wa',lesson:'a1-salut'});await until(/OFICINA DE SONS · A1/,()=>act('nav',{route:'acervo'}));
assert.match(main.innerHTML,/OFICINA DE SONS · A1/);assert.match(main.innerHTML,/Voltar à lição/);
await act('sound-return-lesson');await until(/REFORÇO OPCIONAL · SONS DO FRANCÊS/);
assert.match(main.innerHTML,/REFORÇO OPCIONAL · SONS DO FRANCÊS/);
console.log('PASS: lições do francês (todas as 192, do A1 ao C2) ligadas a conjuntos de oficinas de sons, com ida e volta para a lição.');
