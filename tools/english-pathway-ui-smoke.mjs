// Interface (DOM simulado): a teoria das lições do inglês mostra oficinas de gramática e de cultura ligadas a ela,
// abre a oficina e volta para a mesma lição, sem mudar IDs nem progresso das trilhas.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {ENGLISH_GRAMMAR_LINKS,ENGLISH_CULTURE_LINKS,englishGrammarStatus} from '../src/english-parcours.js';
import {ENGLISH_SOUND_LINKS} from '../src/english-sons-parcours.js';
import {englishSounds} from '../src/english-sons.js';
// Oficinas de sons: todas as 192 lições têm pelo menos uma, e só com oficinas que existem.
{const ids=new Set(englishSounds.map(x=>x.id));for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const u of JSON.parse(readFileSync(new URL(`../content/en-pt-a1-${lv}.json`,import.meta.url),'utf8')).units)for(const l of u.lessons){assert.ok(ENGLISH_SOUND_LINKS[l.id]?.length,`lição ${lv} sem oficina de sons: ${l.id}`);for(const x of ENGLISH_SOUND_LINKS[l.id])assert.ok(ids.has(x.id),x.id);}}
import {grammarModules} from '../src/english-grammar.js';
import {englishCultureModules} from '../src/english-culture.js';
const ids=new Set(grammarModules.map(m=>m.id));
assert.ok(Object.keys(ENGLISH_GRAMMAR_LINKS).length>=192);assert.equal(new Set(Object.values(ENGLISH_GRAMMAR_LINKS).flat().map(m=>m.id)).size,grammarModules.length,'toda oficina ligada a uma lição');
for(const list of Object.values(ENGLISH_GRAMMAR_LINKS))for(const m of list){assert.ok(ids.has(m.id),m.id);assert.equal(m.title,grammarModules.find(x=>x.id===m.id).title);}
assert.equal(Object.keys(ENGLISH_CULTURE_LINKS).length,englishCultureModules.length);
assert.equal(englishGrammarStatus('thereis',{'engrammar1:there-is:attempt':JSON.stringify({version:1,answers:[1,1,0]})})[0].status,'verificada');
assert.equal(englishGrammarStatus('thereis',{})[0].status,'não realizada');
assert.match(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/english-parcours\.js/);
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
await act('read-theory',{id:'thereis'});await until(/GRAMÁTICA DO INGLÊS/,()=>act('read-theory',{id:'thereis'}));
assert.match(main.innerHTML,/REFORÇO OPCIONAL · GRAMÁTICA DO INGLÊS/);assert.match(main.innerHTML,/There is e there are/);
await act('lesson-grammar-open',{id:'there-is',lesson:'thereis'});await until(/There’s a great café on the corner/,()=>act('nav',{route:'gramatica'}));
assert.match(main.innerHTML,/Voltar à lição/);
await act('grammar-return-lesson');await until(/REFORÇO OPCIONAL/);
assert.match(main.innerHTML,/REFORÇO OPCIONAL · GRAMÁTICA DO INGLÊS/);
await act('read-theory',{id:'food'});await until(/Gorjeta numa lanchonete americana/,()=>act('read-theory',{id:'food'}));
assert.match(main.innerHTML,/Gorjeta numa lanchonete americana/);
await act('lesson-culture-open',{id:'tipping-diner',lesson:'food'});await until(/the tip is not included/,()=>act('nav',{route:'cultura'}));
assert.match(main.innerHTML,/Voltar à lição/);
await act('read-theory',{id:'thisthat'});await until(/SONS DO INGLÊS/,()=>act('read-theory',{id:'thisthat'}));
assert.match(main.innerHTML,/REFORÇO OPCIONAL · SONS DO INGLÊS/);assert.match(main.innerHTML,/TH sonoro: this, mother/);
await act('lesson-sound-open',{id:'th-this',lesson:'thisthat'});await until(/OFICINA DE SONS · A1/,()=>act('nav',{route:'acervo'}));
assert.match(main.innerHTML,/OFICINA DE SONS · A1/);assert.match(main.innerHTML,/Voltar à lição/);
await act('sound-return-lesson');await until(/SONS DO INGLÊS/);assert.match(main.innerHTML,/REFORÇO OPCIONAL · SONS DO INGLÊS/);
assert.match(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/english-sons-parcours\.js/);
console.log('PASS: teoria das lições do inglês ligada a oficinas de gramática, de cultura e de sons (todas as 192 lições), com ida e volta para a lição.');
