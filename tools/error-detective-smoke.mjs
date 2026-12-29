// Detetive de erros: banco válido (en, fr, es) e treino na interface (DOM simulado), liberado pelo nível estudado.
import assert from 'node:assert/strict';
import {DETECTIVE,LEVELS,detectiveQuestions} from '../error-detective.js';
import {english} from '../data.js';
for(const [course,items] of Object.entries(DETECTIVE)){
 const total=course==='es-pt-a1'?90:100,low=course==='es-pt-a1'?15:20;
 assert.equal(items.length,total,course);assert.equal(new Set(items.map(x=>x.id)).size,total);
 for(const lv of LEVELS)assert.equal(items.filter(x=>x.level===lv).length,['A1','A2'].includes(lv)?low:15,`${course} ${lv}`);
 for(const x of items){const all=[x.right,x.wrong,...x.others];assert.ok(LEVELS.includes(x.level));
  assert.equal(new Set(all.map(s=>s.toLowerCase())).size,4,`${x.id}: quatro frases diferentes`);
  assert.ok(x.tip.length>=25&&/[.!?]$/.test(x.tip),`${x.id}: explicação`);assert.ok(!/'/.test(all.join('')),`${x.id}: apóstrofo tipográfico`);}
 assert.equal(new Set(items.map(x=>x.wrong)).size,total,`${course}: frases erradas únicas`);
 assert.equal(detectiveQuestions(course,new Set()).length,0);assert.equal(detectiveQuestions(course,new Set(["A1"])).length,low);assert.equal(detectiveQuestions(course,new Set(["A2","A1"])).length,low*2);
 assert.equal(detectiveQuestions(course,new Set(["C2"])).length,total);const q=detectiveQuestions(course,new Set(['B2']))[0];assert.equal(q.type,'choice');assert.ok(q.choices.includes(q.answer)&&q.choices.length===4);}
// Interface: depois de uma lição A1 de inglês, o treino aparece com 8 questões e abre a primeira.
const fields=new Map(),handlers={},storage=new Map(),now=Date.now();
const first=english.units[0].lessons[0];
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[{id:'s1',lessonId:first.id,courseId:'en-pt-a1',mode:'lesson',total:10,correct:10,xp:10,date:new Date(now).toISOString(),at:now}],reviews:{},mastery:{},waivers:[],courseOnboarding:{'en-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'en-pt-a1'},updatedAt:now}));
const main={innerHTML:'',addEventListener(){}},toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){}};globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){return s==='#app'?main:s==='#toast'?toast:null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
await import('../app.js');await new Promise(r=>setTimeout(r,30));
const act=async(action,dataset={})=>{handlers.click({target:{closest:()=>({dataset:{action,...dataset},disabled:false})}});await new Promise(r=>setTimeout(r,10));};
await act('nav',{route:'praticar'});for(let i=0;i<100&&!/data-id="detetive"/.test(main.innerHTML);i++)await new Promise(r=>setTimeout(r,30));
assert.match(main.innerHTML,/Detetive de erros<\/strong><small>20 questões/,'o treino mostra as 20 questões do A1');
await act('start-drill',{id:'detetive'});for(let i=0;i<100&&!/Ache o erro/.test(main.innerHTML);i++)await new Promise(r=>setTimeout(r,30));
assert.match(main.innerHTML,/🔎 Ache o erro<\/h1><figure class="detective-wrong"><figcaption>Alguém escreveu:<\/figcaption><p lang="[^"]+">[^<]+<\/p>/);
const item=DETECTIVE['en-pt-a1'].find(x=>x.level==='A1'&&main.innerHTML.includes(x.wrong));assert.ok(item,'a questão mostrada vem do banco A1');const q={answer:item.right};
const wrongChoice=item.wrong;await act('choose',{value:wrongChoice});await act('check-answer');assert.doesNotMatch(main.innerHTML,/Boa! Você acertou/);assert.ok(main.innerHTML.includes(item.tip.replace(/’/g,'’').slice(0,20)),'mostra por que está errado');
// Termina o treino: a frase errada volta em Meus erros.
for(let k=0;k<20&&!/finish-wrap/.test(main.innerHTML);k++){await act('next-question');if(/finish-wrap/.test(main.innerHTML))break;const cur=DETECTIVE['en-pt-a1'].find(x=>main.innerHTML.includes(x.wrong));if(cur){await act('choose',{value:cur.right});await act('check-answer');}}
await act('finish-return');await act('nav',{route:'praticar'});for(let i=0;i<50&&!/data-id="erros"/.test(main.innerHTML);i++)await new Promise(r=>setTimeout(r,30));
assert.match(main.innerHTML,/Meus erros<\/strong><small>1 questão/,'a frase errada do detetive entra em Meus erros');
console.log('PASS: Detetive de erros com 100 frases no inglês e no francês e 90 no espanhol (en, fr, es, A1 a C2), liberado pelo nível estudado, jogável no Praticar, e o que se erra volta em Meus erros.');
