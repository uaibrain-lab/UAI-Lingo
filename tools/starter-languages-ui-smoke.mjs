// Real app handlers/rendering on minimal DOM; no physical browser or microphone.
import assert from 'node:assert/strict';
import {sampleCourses,ensureAllBuiltInLevels} from '../src/data.js';
for(const id of ['es-pt-a1','it-pt-a1','de-pt-a1'])await ensureAllBuiltInLevels(id);
const fields=new Map(),handlers={},storage=new Map(),utterances=[];
const main={innerHTML:'',addEventListener(){}},tutor={innerHTML:'',querySelector(){return null;}},toast={textContent:'',className:'',classList:{add(){},remove(){}}};
const answerInput={value:'',listeners:{},addEventListener(name,cb){this.listeners[name]=cb;}};
globalThis.window={location:{hash:'#/cursos'},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'#/cursos',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){return s==='#app'?main:s==='#toast'?toast:s==='#answer-input'&&main.innerHTML.includes('id="answer-input"')?answerInput:s==='#tutor-view'&&main.innerHTML.includes('id="tutor-view"')?tutor:s==='#tutor-input'?fields.get(s):null;},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
globalThis.SpeechSynthesisUtterance=class {constructor(text){this.text=text;}};
globalThis.speechSynthesis={cancel(){},getVoices(){return sampleCourses.map(c=>({lang:c.locale}));},speak(utter){utterances.push(utter);}};
window.speechSynthesis=speechSynthesis;
await import('../src/app.js');await new Promise(r=>setTimeout(r,20));
const act=async(action,dataset={})=>{handlers.click({target:{closest:()=>({dataset:{action,...dataset},disabled:false})}});await new Promise(r=>setTimeout(r,8));};
const saved=()=>JSON.parse(storage.get('uaibrain-linguas-local'));
assert.match(main.innerHTML,/Seus idiomas/);
// Só inglês, francês e espanhol passaram de 75% (course-release.js); as outras línguas continuam abrindo pelo id.
assert.equal((main.innerHTML.match(/data-action="select-course"/g)||[]).length,3);assert.doesNotMatch(main.innerHTML,/data-id="(it-pt-a1|de-pt-a1|fl-ja-jp|fl-ru-ru|fl-zh-cn)"/);
assert.doesNotMatch(main.innerHTML,/AINDA SEM CONTEÚDO/);
let n=0;
for(const c of sampleCourses.filter(c=>c.merged)){
 await act('select-course',{id:c.id});assert.match(main.innerHTML,/Você já sabe um pouco de/);
 
 await act('begin-zero');assert.match(main.innerHTML,/A1/);assert.equal(document.documentElement.dataset.courseLocale,c.locale);
 await act('nav',{route:'inicio'});assert(main.innerHTML.includes(c.greeting));if(c.id!=='es-pt-a1')assert.doesNotMatch(main.innerHTML,/data-route="acervo"/); // no English/French-only links (espanhol tem Sons do espanhol)
 await act('nav',{route:'ajustes'});assert(main.innerHTML.includes('Testar áudio em '+c.language.toLocaleLowerCase('pt-BR')));await act('test-voice');assert.equal(utterances.at(-1).lang,c.locale);assert.equal(utterances.at(-1).text,c.voiceSample);
 await act('nav',{route:'tutor'});fields.set('#tutor-input',{value:'Como digo bom dia em '+c.language+'?'});await act('tutor-send');
 assert.match(tutor.innerHTML,/tutor-message assistant/);assert.match(tutor.innerHTML,/Lição:/);
 await act('nav',{route:'aprender'});
 const l=c.units[0].lessons[0];await act('start-lesson',{id:l.id});assert.match(main.innerHTML,/ENTENDA O CONCEITO/);
 await act('theory-audio',{text:l.theory.examples[0].source});assert.equal(utterances.at(-1).lang,c.locale);
 await act('theory-to-practice');
 for(const q of l.exercises){
  if(['choice','listen','dialogue'].includes(q.type)){if(q.type==='listen'){await act('listen');assert.equal(utterances.at(-1).lang,c.locale);assert.equal(utterances.at(-1).text,q.speech);}await act('choose',{value:q.answer});await act('check-answer');}
  else if(q.type==='match'){for(let i=0;i<q.pairs.length;i++){await act('match-left',{index:String(i)});await act('match-right',{index:String(i)});}}
  else if(q.type==='order'){const used=new Set();for(const token of q.answer.split(/\s+/)){const i=q.tokens.findIndex((v,i)=>v===token&&!used.has(i));used.add(i);await act('add-token',{index:String(i)});}await act('check-answer');}
  else if(q.type==='type'){answerInput.value=q.answer;answerInput.listeners.input();await act('check-answer');}
  else if(q.type==='speak'){await act('toggle-manual');fields.set('speech-fallback',{value:q.answer});await act('speech-submit');}
  assert.match(main.innerHTML,/Boa! Você acertou/,'answer '+q.id);await act('next-question');
 }
 assert.match(main.innerHTML,/7\/7/);assert.equal(saved().sessions.length,++n);assert.equal(saved().sessions.at(-1).courseId,c.id);
 assert.equal(Object.keys(saved().mastery[c.id]).length,1);assert.equal(Object.keys(saved().reviews).filter(k=>k.startsWith(c.id+':')).length,7);
 await act('finish-return');await act('nav',{route:'progresso'});assert.match(main.innerHTML,/Seu progresso/);assert.match(main.innerHTML,/XP DO IDIOMA/);{const x=saved().sessions.at(-1);// 7 acertos: 85 de base, +10 de combo (do 3º ao 7º) e o baú, que varia de 5 a 30.
  assert.equal(x.correct*10+15,85);assert.equal(x.comboXP,10);assert.equal(x.combo,7);assert.ok(x.chest>=5&&x.chest<=30);assert.equal(x.xp,95+x.chest);assert.match(main.innerHTML,new RegExp(`<strong>${x.xp}</strong>`));}
 await act('nav',{route:'cursos'});
}
assert.equal(Object.keys(saved().courseOnboarding).length,3);assert.equal(saved().sessions.length,3);
{const es=saved().sessions.find(x=>x.courseId==='es-pt-a1').xp,all=saved().sessions.reduce((n,x)=>n+x.xp,0);await act('select-course',{id:'es-pt-a1'});await act('nav',{route:'progresso'});assert.match(main.innerHTML,new RegExp(`<strong>${es}</strong>`));assert.doesNotMatch(main.innerHTML.split('<div class="stat-grid">')[1].split('</div></div>')[0],new RegExp(`<strong>${all}</strong>`));assert.match(main.innerHTML,new RegExp(`xp-pill[^>]*>.*?<strong>${all}</strong> <span>XP`));}
await act('nav',{route:'cursos'});await act('select-course',{id:'en-pt-a1'});assert.match(main.innerHTML,/Você já sabe um pouco de inglês/i);
assert.equal(saved().mastery['en-pt-a1'],undefined);assert.equal(saved().sessions.length,3);
// Prática dentro da trilha: cada unidade de espanhol e francês traz exercícios do seu nível; o botão abre o exercício já no nível.
for(const id of ['es-pt-a1','fr-pt-a1']){await act('nav',{route:'cursos'});await act('select-course',{id});await act('begin-zero').catch(()=>{});await act('nav',{route:'aprender'});
 assert.match(main.innerHTML,/class="unit-practice"/,id);const steps=[...main.innerHTML.matchAll(/data-action="path-step" data-route="([a-z]+)" data-level="([A-C][12])"/g)];assert.ok(steps.length>=2,id+' sem prática na unidade');assert.ok(new Set(steps.map(x=>x[1])).size>2,id+' as unidades repetem o mesmo exercício');
 // fala, escuta e as oficinas buscam arquivos pela rede, que este teste não tem: abre um que vem do próprio app.
 const m=steps.find(x=>['gramatica','cultura','videos','musicas','acervo'].includes(x[1]));assert.ok(m,id);
 await act('path-step',{route:m[1],level:m[2]});for(let i=0;i<60&&!location.hash.endsWith('/'+m[1]);i++)await new Promise(r=>setTimeout(r,10));assert.equal(location.hash.replace(/^#/,''),'/'+m[1],id);}
console.log('PASS catalog before onboarding, 3 language selections, locale audio, tutor, complete 7/7 lessons each, isolated mastery/reviews/stats, return to English');
