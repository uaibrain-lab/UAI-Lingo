// Dados e interface (DOM simulado): seis projetos finais de espanhol A1–C2 na Prática, com leitura, escuta,
// correção, produções salvas no aparelho e troca para o francês sem misturar os projetos.
import assert from 'node:assert/strict';
import fs,{readFileSync} from 'node:fs';
import {validateFrenchBilans as validate,getFrenchBilan,frenchBilanKey,gradeFrenchBilan,frenchBilanPortfolio} from '../src/spanish-bilans.js';
const data=JSON.parse(readFileSync(new URL('../content/spanish-milestones.json',import.meta.url),'utf8'));
assert.equal(validate(data),true);assert.deepEqual(data.map(x=>x.level),['A1','A2','B1','B2','C1','C2']);
const used=new Set(),counts=[0,0,0,0];
for(const m of data){
 assert.equal(getFrenchBilan(data,m.level),m);assert.ok(m.passage.includes('\n\n'));
 const keys=[...m.reading,...m.listening].map(q=>q.correctIndex);
 assert.equal(gradeFrenchBilan(m,keys).total,7);assert.equal(gradeFrenchBilan(m,keys.map(x=>(x+1)%4)).total,0);
 for(const q of [...m.reading,...m.listening]){assert.ok(!used.has(q.id));used.add(q.id);counts[q.correctIndex]++;}
 assert.ok(frenchBilanKey(m.level,'writing').startsWith('milestone:es-pt-a1:'));
 assert.doesNotMatch(m.passage,/[çœ]|ão|ções|lh/,m.id+': texto em espanhol');
}
assert.equal(used.size,42);assert.ok(Math.max(...counts)<=42*.45,JSON.stringify(counts));
assert.match(frenchBilanPortfolio(data,{}),/Portfólio integrador de espanhol/);
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');assert.match(sw,/\.\/src\/spanish-bilans\.js/);assert.match(sw,/\.\/content\/spanish-milestones\.json/);
const root=new URL('../',import.meta.url),realFetch=globalThis.fetch;
globalThis.fetch=async(url,...rest)=>{const m=String(url).match(/content\/[A-Za-z0-9_./-]+\.json(\.gz)?$/);if(m)return new Response(fs.readFileSync(new URL(m[0],root)));return realFetch(url,...rest);};
const fields=new Map();const handlers={};const storage=new Map();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{'en-pt-a1':{mode:'zero'},'fr-pt-a1':{mode:'zero'},'es-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'es-pt-a1'},updatedAt:Date.now()}));
const main={innerHTML:'',addEventListener(){}};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},scrollY:0,SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
const until=async(re,again)=>{for(let i=0;i<150&&!re.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));if(again&&i%20===19)await again();}};
await import('../src/app.js');await new Promise(r=>setTimeout(r,30));
await act('nav',{route:'praticar'});await until(/Seis projetos finais em espanhol/,()=>act('nav',{route:'praticar'}));
assert.match(main.innerHTML,/ESPANHOL · AVALIAÇÕES A1–C2/);assert.equal((main.innerHTML.match(/data-action="fr-bilan-open"/g)||[]).length,6);
assert.match(main.innerHTML,/Primera semana en el polideportivo/);
await act('fr-bilan-open',{level:'B1'});
assert.match(main.innerHTML,/PROJETO FINAL · ESPANHOL/);assert.match(main.innerHTML,/class="reading-passage" lang="es"/);assert.match(main.innerHTML,/El banco de tiempo del barrio/);
assert.equal((main.innerHTML.match(/data-action="fr-bilan-choice"/g)||[]).length,28);assert.doesNotMatch(main.innerHTML,/milestone-transcript/);
const b1=data[2],keys=[...b1.reading,...b1.listening].map(q=>q.correctIndex);
for(const [i,k] of keys.entries())await act('fr-bilan-choice',{index:String(i),choice:String(k)});
await act('fr-bilan-grade');assert.match(main.innerHTML,/7\/7 questões corretas/);assert.match(main.innerHTML,/milestone-transcript/);
fields.set('fr-bilan-writing',{value:'Creo que el banco de tiempo une a los vecinos.'});fields.set('fr-bilan-oral',{value:'Hola, os cuento la idea.'});
await act('fr-bilan-save');
const saved=JSON.parse(storage.get('uaibrain-linguas-local')).writing;
assert.equal(saved[frenchBilanKey('B1','writing')],'Creo que el banco de tiempo une a los vecinos.');
assert.ok(!Object.keys(saved).some(k=>k.startsWith('milestone:fr-pt-a1:')));
await act('fr-bilan-back');
await act('select-course',{id:'fr-pt-a1'});await act('nav',{route:'praticar'});await until(/Seis projetos finais em francês/,()=>act('nav',{route:'praticar'}));
assert.match(main.innerHTML,/Une première visite à la médiathèque/);assert.doesNotMatch(main.innerHTML,/Primera semana en el polideportivo/);
await act('select-course',{id:'es-pt-a1'});await act('nav',{route:'praticar'});await until(/Seis projetos finais em espanhol/,()=>act('nav',{route:'praticar'}));
assert.match(main.innerHTML,/Primera semana en el polideportivo/);assert.doesNotMatch(main.innerHTML,/médiathèque/);
console.log('PASS: seis projetos finais de espanhol A1–C2 (42 questões), correção, produções salvas no aparelho e francês separado.');
