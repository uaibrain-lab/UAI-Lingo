// Interface (DOM simulado): Conversar do francês mostra 114 desafios abertos (57 cenários), abre um em francês,
// salva uma resposta e, ao trocar para o inglês e voltar, cada curso mostra só os seus desafios.
import assert from 'node:assert/strict';
import {openSpeakingChallenges,validateOpenChallenges} from '../francais-defis.js';
import {frenchDialogue} from '../francais-ateliers.js';
assert.equal(validateOpenChallenges(),true);assert.equal(openSpeakingChallenges.length,57);
for(const l of ['A1','A2','B1','B2','C1','C2'])assert.equal(openSpeakingChallenges.filter(c=>c.level===l).length,['A1','A2','B1','B2','C1'].includes(l)?10:7,l);
for(const c of openSpeakingChallenges){const d=frenchDialogue(c.scenarioId);assert.ok(d,c.scenarioId);assert.equal(d.level,c.level);assert.ok(c.prompts.every(p=>!d.turns.some(t=>t.line===p.prompt)));}
const fields=new Map();const handlers={};const storage=new Map();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{'en-pt-a1':{mode:'zero'},'fr-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'fr-pt-a1'},updatedAt:Date.now()}));
const main={innerHTML:'',addEventListener(){}};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
const until=async(re,again)=>{for(let i=0;i<150&&!re.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));if(again&&i%20===19)await again();}};
await import('../app.js');await new Promise(r=>setTimeout(r,30));
await act('nav',{route:'conversar'});await until(/Desafios abertos — 114 situações/,()=>act('nav',{route:'conversar'}));
assert.match(main.innerHTML,/Converse em francês/);assert.match(main.innerHTML,/Desafios abertos — 114 situações/);
assert.equal((main.innerHTML.match(/data-action="challenge-open"/g)||[]).length,57);
await act('challenge-open',{id:'boulangerie'});assert.match(main.innerHTML,/lang="fr"/);assert.match(main.innerHTML,/Ouvir situação em francês/);assert.match(main.innerHTML,/Il n’y a plus de croissants/);
fields.set('challenge-answer',{value:'Bonjour ! Je prends un pain au chocolat, parce que je n’aime pas attendre. C’est combien ?'});
await act('challenge-save');assert.match(main.innerHTML,/motivo ou consequência/);assert.match(main.innerHTML,/pergunta/);
await act('challenge-back');assert.match(main.innerHTML,/Converse em francês/);
const en=JSON.parse(storage.get('uaibrain-linguas-local'));en.settings.courseId='en-pt-a1';storage.set('uaibrain-linguas-local',JSON.stringify(en));
await act('select-course',{id:'en-pt-a1'});await act('nav',{route:'conversar'});await until(/Apresentação inesperada/,()=>act('nav',{route:'conversar'}));
assert.match(main.innerHTML,/Apresentação inesperada/);assert.doesNotMatch(main.innerHTML,/Na padaria, com imprevisto/);
await act('select-course',{id:'fr-pt-a1'});await act('nav',{route:'conversar'});await until(/Na padaria, com imprevisto/,()=>act('nav',{route:'conversar'}));
assert.match(main.innerHTML,/Na padaria, com imprevisto/);assert.doesNotMatch(main.innerHTML,/Apresentação inesperada/);
console.log('PASS: desafios abertos do francês, 57 cenários e 114 situações, resposta salva com marcadores em francês, sem misturar com o inglês.');
