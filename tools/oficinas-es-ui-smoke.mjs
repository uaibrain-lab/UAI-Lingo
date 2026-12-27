// Interface (DOM simulado): Conversar no espanhol lista as 36 conversas, filtra por nível e abre uma das novas.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../',import.meta.url);
const realFetch=globalThis.fetch;
globalThis.fetch=async(url,...rest)=>{const m=String(url).match(/content\/(oficinas|vocab)\/[a-z0-9-]+\.json$/);if(m)return new Response(fs.readFileSync(new URL(m[0],root)));return realFetch(url,...rest);};
const fields=new Map();const handlers={};const storage=new Map();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{'es-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'es-pt-a1'},updatedAt:Date.now()}));
const main={innerHTML:'',addEventListener(){}};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
await import('../app.js');await new Promise(r=>setTimeout(r,30));
await act('nav',{route:'conversar'});for(let i=0;i<150&&!/No bar de tapas/.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));if(i%20===19)await act('nav',{route:'conversar'});}
assert.match(main.innerHTML,/No bar de tapas/,'conversa nova aparece na lista');assert.match(main.innerHTML,/Primeiro encontro/);
const count=(main.innerHTML.match(/data-action="of-open"/g)||[]).length;assert.equal(count,36,`36 conversas na lista (${count})`);
await act('of-level',{id:'C2'});assert.match(main.innerHTML,/Mediar um conflito/);assert.doesNotMatch(main.innerHTML,/No bar de tapas/);
await act('of-open',{id:'x-bar'});assert.match(main.innerHTML,/Qué te pongo/);
await act('nav',{route:'escrever'});for(let i=0;i<150&&!/Um anúncio de quarto/.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));if(i%20===19)await act('nav',{route:'escrever'});}
await act('of-level',{id:'todos'});
assert.match(main.innerHTML,/Um anúncio de quarto/,'escrita nova aparece na lista');
const wcount=(main.innerHTML.match(/data-action="of-open"/g)||[]).length;assert.equal(wcount,36,`36 propostas de escrita (${wcount})`);
console.log('PASS: Conversar e Escrever no espanhol com 36 conversas e 36 escritas, filtro por nível e conversa nova aberta.');
