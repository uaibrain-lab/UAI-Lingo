// Interface (DOM simulado): numa lição do espanhol, a frase para montar e o ditado feitos com as falas
// de "Como se fala de verdade" aparecem no fim; o ditado tem o botão de áudio na voz do espanhol.
import assert from 'node:assert/strict';
import {sampleCourses,ensureAllBuiltInLevels} from '../src/data.js';
const es=sampleCourses.find(c=>c.id==='es-pt-a1');await ensureAllBuiltInLevels(es.id);
const fields=new Map(),handlers={},storage=new Map(),utterances=[];
const main={innerHTML:'',addEventListener(){}},toast={textContent:'',className:'',classList:{add(){},remove(){}}};
const answerInput={value:'',listeners:{},addEventListener(name,cb){this.listeners[name]=cb;}};
globalThis.window={location:{hash:'#/cursos'},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'#/cursos',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){return s==='#app'?main:s==='#toast'?toast:s==='#answer-input'&&main.innerHTML.includes('id="answer-input"')?answerInput:null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
globalThis.SpeechSynthesisUtterance=class {constructor(text){this.text=text;}};
globalThis.speechSynthesis={cancel(){},getVoices(){return [{lang:'es-ES'}];},speak(u){utterances.push(u);}};window.speechSynthesis=speechSynthesis;
// As lições anteriores já estudadas, para a lição escolhida estar liberada.
const all=es.units.flatMap(u=>u.lessons),target=all.findIndex(x=>x.id.startsWith('fl-es-es-vocabulary-nacionalidades-a1-')),now=Date.now();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:all.slice(0,target).map((x,i)=>({id:`s${i}`,lessonId:x.id,courseId:es.id,mode:'lesson',total:10,correct:10,xp:10,date:new Date(now).toISOString(),at:now})),reviews:{},mastery:{},waivers:[],courseOnboarding:{[es.id]:{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:es.id},updatedAt:now}));
await import('../src/app.js');await new Promise(r=>setTimeout(r,3));
const act=async(action,dataset={})=>{handlers.click({target:{closest:()=>({dataset:{action,...dataset},disabled:false})}});await new Promise(r=>setTimeout(r,12));};
await act('nav',{route:'aprender'});
const l=es.units.flatMap(u=>u.lessons).find(x=>x.id.startsWith('fl-es-es-vocabulary-nacionalidades-a1-'));
const order=l.exercises.find(q=>q.id.endsWith('-nat4')),dict=l.exercises.find(q=>q.id.endsWith('-nat5'));
assert.ok(order&&dict,'a lição tem frase para montar e ditado');
await act('start-lesson',{id:l.id});for(let i=0;i<200&&!/ENTENDA O CONCEITO|theory-to-practice/.test(main.innerHTML);i++)await new Promise(r=>setTimeout(r,20));
await act('theory-to-practice');for(let i=0;i<100&&!/run-wrap/.test(main.innerHTML);i++)await new Promise(r=>setTimeout(r,20));
let sawOrder=false,sawDict=false;
for(const q of l.exercises){
 if(['choice','listen','dialogue','read'].includes(q.type)){await act('choose',{value:q.answer});await act('check-answer');}
 else if(q.type==='match'){for(let i=0;i<q.pairs.length;i++){await act('match-left',{index:String(i)});await act('match-right',{index:String(i)});}}
 else if(q.type==='order'){assert.match(main.innerHTML,/ORGANIZE AS PALAVRAS/);const used=new Set();for(const w of q.answer.split(/\s+/)){const i=q.tokens.findIndex((t,k)=>t===w&&!used.has(k));used.add(i);await act('add-token',{index:String(i)});}await act('check-answer');sawOrder=q===order;}
 else if(q.type==='type'){
  if(q===dict){assert.match(main.innerHTML,/escreva o que você ouviu/);assert.match(main.innerHTML,/data-action="listen"/,'o ditado tem o botão de ouvir');
   await act('listen');assert.equal(utterances.at(-1).text,q.speech);assert.match(utterances.at(-1).lang,/^es/);sawDict=true;}
  answerInput.value=q===dict?q.answer.toLowerCase().replace(/[¿?¡!.,]/g,''):q.answer;answerInput.listeners.input();await act('check-answer');
  if(/Quase!/.test(main.innerHTML))await act('check-answer');}
 else if(q.type==='speak'){await act('toggle-manual');fields.set('speech-fallback',{value:q.answer});await act('speech-submit');}
 assert.match(main.innerHTML,/Boa! Você acertou/,'resposta '+q.id);await act('next-question');
}
assert.ok(sawOrder&&sawDict);assert(main.innerHTML.includes(l.exercises.length+'/'+l.exercises.length));
console.log('PASS: lição do espanhol com frase para montar e ditado (áudio na voz do espanhol; sem maiúscula e pontuação ainda vale).');
