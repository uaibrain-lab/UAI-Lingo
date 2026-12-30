// Interface (DOM simulado): a página Palavras do espanhol mostra os temas autorais e abre um tema.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../',import.meta.url);
const realFetch=globalThis.fetch;
globalThis.fetch=async(url,...rest)=>{const s=String(url);if(process.env.DBG)console.log("FETCH",s);const m=s.match(/content\/vocab\/[a-z0-9-]+\.json$/);if(m)return new Response(fs.readFileSync(new URL(m[0],root)));return realFetch(url,...rest);};
const fields=new Map();const handlers={};const storage=new Map();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{'es-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'es-pt-a1'},updatedAt:Date.now()}));
const main={innerHTML:'',addEventListener(){}};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
await import('../src/app.js');await new Promise(r=>setTimeout(r,30));
await act('nav',{route:'palavras'});for(let i=0;i<100&&!/Frases de sobreviv/.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));await act('nav',{route:'palavras'});}
if(!/Vocabulário por tema/.test(main.innerHTML)){console.log(main.innerHTML.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,1500));}assert.match(main.innerHTML,/Vocabulário por tema/);assert.match(main.innerHTML,/Frases de sobrevivência/);assert.match(main.innerHTML,/data-id="C2"/);
await act('vocab-open',{id:'x1'});assert.match(main.innerHTML,/No entiendo\./);assert.match(main.innerHTML,/lang="es/);
console.log('PASS: Palavras do espanhol com temas autorais do A1 ao C2, abrindo o tema de sobrevivência.');
