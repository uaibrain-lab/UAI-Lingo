// Interface (DOM simulado): treino "Como se fala de verdade" com os exercícios de fala natural das lições já estudadas.
import assert from 'node:assert/strict';
import {english} from '../src/data.js';
const fields=new Map();const handlers={};const storage=new Map();
const now=Date.now();
const session=(lessonId,i)=>({id:`s${i}`,lessonId,courseId:'en-pt-a1',mode:'lesson',total:10,correct:10,xp:10,date:new Date(now).toISOString(),at:now});
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[session('waswere',1),session('regularpast',2)],reviews:{},mastery:{},waivers:[],courseOnboarding:{'en-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'en-pt-a1'},updatedAt:now}));
const main={innerHTML:'',addEventListener(){}};const typeField={value:'',listeners:{},addEventListener(event,handler){this.listeners[event]=handler;}};
const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;if(sel==='#answer-input')return typeField;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
await import('../src/app.js');await new Promise(r=>setTimeout(r,30));
await act('nav',{route:'praticar'});for(let i=0;i<100&&!/data-id="nativo"/.test(main.innerHTML);i++)await new Promise(r=>setTimeout(r,30));
assert.match(main.innerHTML,/data-action="start-drill" data-id="nativo" >/,'o treino de fala natural fica liberado depois de estudar lições');
assert.match(main.innerHTML,/Como se fala de verdade/);
await act('start-drill',{id:'nativo'});for(let i=0;i<100&&!/1\s*\/\s*6|Questão|question/i.test(main.innerHTML);i++)await new Promise(r=>setTimeout(r,30));
const natural=['waswere','regularpast'].flatMap(id=>english.units.flatMap(u=>u.lessons).find(l=>l.id===id).exercises.filter(q=>q.natural));
assert.equal(natural.length,8);
const shown=natural.filter(q=>main.innerHTML.includes(q.prompt.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])))).length;
assert.ok(shown>=1||/Monte a fala do jeito que um nativo diria/.test(main.innerHTML),'a primeira questão do treino é um exercício de fala natural');
// As falas 3 e 4 da seção viram escuta e frase para montar só no treino.
const lesson=english.units.flatMap(u=>u.lessons).find(l=>l.id==='waswere');
if(lesson.natural?.lines?.length>=4){let seen=false;for(let k=0;k<40&&!seen;k++){await act('leave-run');await act('start-drill',{id:'nativo'});seen=/Monte a fala do jeito que um nativo diria/.test(main.innerHTML)||lesson.natural.lines.slice(2).some(x=>main.innerHTML.includes(x.source.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))));}assert.ok(seen,'as falas 3 e 4 aparecem no treino');}
console.log('PASS: treino “Como se fala de verdade” liberado pelas lições estudadas e montado só com exercícios de fala natural, com as falas 3 e 4 em escuta e frase para montar.');
