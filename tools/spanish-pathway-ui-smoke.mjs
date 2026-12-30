// Interface (DOM simulado): a teoria das lições do espanhol mostra oficinas de gramática e de cultura ligadas a ela,
// abre a oficina e volta para a mesma lição, sem mudar IDs nem progresso das trilhas.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {SPANISH_GRAMMAR_LINKS,SPANISH_CULTURE_LINKS,spanishGrammarStatus} from '../src/spanish-parcours.js';
import {grammarModules} from '../src/spanish-grammar.js';
import {spanishCultureModules} from '../src/spanish-culture.js';
import {SPANISH_SOUND_LINKS} from '../src/spanish-sons-parcours.js';
import * as SONS from '../src/spanish-sons.js';
import {gunzipSync} from 'node:zlib';
// Oficinas de sons: toda lição do espanhol com fala natural (312) tem uma, e só com oficinas que existem.
{const sids=new Set(Object.values(SONS).find(Array.isArray).map(x=>x.id));let n=0;
 for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const u of JSON.parse(gunzipSync(readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units)for(const l of u.lessons){if(!l.natural?.lines)continue;n++;
  assert.ok(SPANISH_SOUND_LINKS[l.id]?.length,`lição sem oficina de sons: ${l.id}`);for(const x of SPANISH_SOUND_LINKS[l.id])assert.ok(sids.has(x.id),x.id);}
 assert.equal(n,312);}
import fs from 'node:fs';
const root=new URL('../',import.meta.url),realFetch=globalThis.fetch;
globalThis.fetch=async(url,...rest)=>{const m=String(url).match(/content\/[A-Za-z0-9_./-]+\.json(\.gz)?$/);if(m)return new Response(fs.readFileSync(new URL(m[0],root)));return realFetch(url,...rest);};
const SER='fl-es-es-grammar-ser-2828a47e9106';
const ids=new Set(grammarModules.map(m=>m.id));
assert.ok(Object.keys(SPANISH_GRAMMAR_LINKS).length>=310);
for(const list of Object.values(SPANISH_GRAMMAR_LINKS))for(const m of list){assert.ok(ids.has(m.id),m.id);assert.equal(m.title,grammarModules.find(x=>x.id===m.id).title);}
assert.equal(Object.keys(SPANISH_CULTURE_LINKS).length,spanishCultureModules.length);
assert.equal(new Set(Object.values(SPANISH_GRAMMAR_LINKS).flat().map(m=>m.id)).size,grammarModules.length,'toda oficina ligada a uma lição');
assert.equal(spanishGrammarStatus(SER,{'esgrammar1:ser-estar-basico:attempt':JSON.stringify({version:1,answers:[1,1,0]})})[0].status,'verificada');
assert.equal(spanishGrammarStatus(SER,{})[0].status,'não realizada');
assert.match(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/spanish-parcours\.js/);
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
await act('read-theory',{id:SER});await until(/GRAMÁTICA DO ESPANHOL/,()=>act('read-theory',{id:SER}));
assert.match(main.innerHTML,/REFORÇO OPCIONAL · GRAMÁTICA DO ESPANHOL/);assert.match(main.innerHTML,/Ser y estar: identidade e estado/);
await act('lesson-grammar-open',{id:'ser-estar-basico',lesson:SER});await until(/Soy de Recife/,()=>act('nav',{route:'gramatica'}));
assert.match(main.innerHTML,/Soy de Recife/);assert.match(main.innerHTML,/Voltar à lição/);
await act('grammar-return-lesson');await until(/REFORÇO OPCIONAL/);
assert.match(main.innerHTML,/REFORÇO OPCIONAL · GRAMÁTICA DO ESPANHOL/);
await act('read-theory',{id:'es-rutina'});await until(/Um dia em Bogotá/,()=>act('read-theory',{id:'es-rutina'}));
assert.match(main.innerHTML,/Um dia em Bogotá/);
await act('lesson-culture-open',{id:'rutina-bogota',lesson:'es-rutina'});await until(/TransMilenio/,()=>act('nav',{route:'cultura'}));
assert.match(main.innerHTML,/TransMilenio/);assert.match(main.innerHTML,/Voltar à lição/);
await act('read-theory',{id:'es-saludos'});await until(/SONS DO ESPANHOL/,()=>act('read-theory',{id:'es-saludos'}));
assert.match(main.innerHTML,/REFORÇO OPCIONAL · SONS DO ESPANHOL/);assert.match(main.innerHTML,/O h sempre mudo/);
await act('lesson-sound-open',{id:'h-muda',lesson:'es-saludos'});await until(/OFICINA DE SONS · A2/,()=>act('nav',{route:'acervo'}));
assert.match(main.innerHTML,/OFICINA DE SONS · A2/);assert.match(main.innerHTML,/Voltar à lição/);
await act('sound-return-lesson');await until(/SONS DO ESPANHOL/);assert.match(main.innerHTML,/REFORÇO OPCIONAL · SONS DO ESPANHOL/);
assert.match(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/spanish-sons-parcours\.js/);
console.log('PASS: teoria das lições do espanhol ligada às oficinas de gramática, de cultura e de sons, com ida e volta para a lição.');
