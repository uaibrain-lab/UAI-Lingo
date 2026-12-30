// Interface (DOM simulado): o curso de espanhol abre o simulado no formato SIELE, corrige na hora no treino,
// faz a prova completa com relógio (leitura e escuta), estima o nível no fim, e o francês não mostra esse simulado.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../',import.meta.url);
const pack=JSON.parse(fs.readFileSync(new URL('content/simulado/siele-1.json',root),'utf8'));
const realFetch=globalThis.fetch;
globalThis.fetch=async(url,...rest)=>{const m=String(url).match(/content\/(simulado|oficinas|vocab)\/[a-z0-9-]+\.json$/);if(m)return new Response(fs.readFileSync(new URL(m[0],root)));return realFetch(url,...rest);};
const fields=new Map();const handlers={};const storage=new Map();
storage.set('uaibrain-linguas-local',JSON.stringify({schemaVersion:1,sessions:[],reviews:{},mastery:{},waivers:[],courseOnboarding:{'es-pt-a1':{mode:'zero'},'fr-pt-a1':{mode:'zero'}},settings:{name:'Estudante',theme:'dark',dailyGoal:30,courseId:'es-pt-a1'},updatedAt:Date.now()}));
const main={innerHTML:'',addEventListener(){}};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){},SpeechRecognition:null,webkitSpeechRecognition:null};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(sel){if(sel==='#app')return main;if(sel==='#toast')return toast;return null;},querySelectorAll(){return [];},getElementById(id){return fields.get(id)||null;},addEventListener(ev,cb){handlers[ev]=cb;},createElement(){return {id:'',innerHTML:'',querySelector:()=>({focus(){}}),remove(){fields.delete(this.id);}};},body:{appendChild(el){fields.set(el.id,el);}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)};
async function act(action,dataset={}){const el={dataset:{action,...dataset},disabled:false,textContent:''};handlers.click({target:{closest:()=>el}});await new Promise(r=>setTimeout(r,5));}
const until=async(re,again)=>{for(let i=0;i<150&&!re.test(main.innerHTML);i++){await new Promise(r=>setTimeout(r,30));if(again&&i%20===19)await again();}};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
await import('../src/app.js');await new Promise(r=>setTimeout(r,30));
await act('nav',{route:'simulado'});await until(/Treine para o SIELE Global/,()=>act('nav',{route:'simulado'}));
assert.match(main.innerHTML,/Treine para o SIELE Global/);assert.match(main.innerHTML,/SIMULADO<\/strong>/);
assert.match(main.innerHTML,/Compreensão de leitura<\/strong><span>38 questões · 60 min/);assert.match(main.innerHTML,/Compreensão auditiva<\/strong><span>38 questões · 55 min/);
assert.match(main.innerHTML,/siele\.org/);assert.equal((main.innerHTML.match(/data-action="sim-task"/g)||[]).length,7);
// Treino da leitura: correção na hora e explicação em português.
await act('sim-start',{id:'ce',mode:'treino'});await act('sim-section');
assert.match(main.innerHTML,/Tarea 1 · Textos breves/);assert.match(main.innerHTML,/PISCINA MUNICIPAL/);
await act('sim-pick',{value:pack.ce[0].answer});assert.match(main.innerHTML,/Certo\./);assert.match(main.innerHTML,/duas da tarde/);
await act('sim-go',{id:'6'});assert.match(main.innerHTML,/Querida Paula/);assert.match(main.innerHTML,/Tarea 2/);
await act('sim-pick',{value:pack.ce[6].choices[1]});assert.match(main.innerHTML,new RegExp('A resposta é “'+esc(pack.ce[6].answer)));
await act('sim-leave');assert.match(main.innerHTML,/Você tem um simulado em andamento/);
await act('sim-discard');await act('accept-confirm');assert.doesNotMatch(main.innerHTML,/Você tem um simulado em andamento/);
// Prova completa com relógio: a escuta toca duas vezes por áudio, e as perguntas do mesmo áudio aparecem juntas.
await act('sim-start',{id:'ce,co',mode:'real'});await act('sim-section');assert.match(main.innerHTML,/sim-timer/);
for(const [i,q] of pack.ce.entries()){await act('sim-pick',{value:q.answer});if(i<pack.ce.length-1)await act('sim-next');}
await act('sim-close');assert.match(main.innerHTML,/Compreensão auditiva/);await act('sim-section');
assert.match(main.innerHTML,/Este áudio vale para 5 questões/);assert.match(main.innerHTML,/Ouvir \(2 de 2\)/);
await act('sim-play');assert.doesNotMatch(main.innerHTML,/data-action="sim-prev"/);
for(const [i,q] of pack.co.entries()){await act('sim-pick',{value:q.answer});if(i<pack.co.length-1)await act('sim-next');}
await act('sim-close');assert.match(main.innerHTML,/76 de 76 acertos/);assert.match(main.innerHTML,/perto do nível <strong>C1/);
const saved=JSON.parse(storage.get('uaibrain-linguas-local'));assert.ok(saved.sessions.some(s=>s.lessonId==='simulado-siele'&&s.correct===76));
await act('sim-home');assert.match(main.innerHTML,/Seus resultados/);assert.match(main.innerHTML,/76 de 76 · perto de C1/);
// O francês segue com o TCF e não mostra o simulado do espanhol.
const fr=JSON.parse(storage.get('uaibrain-linguas-local'));fr.settings.courseId='fr-pt-a1';storage.set('uaibrain-linguas-local',JSON.stringify(fr));
await act('select-course',{id:'fr-pt-a1'});await act('nav',{route:'simulado'});await until(/ainda não tem simulado/,()=>act('nav',{route:'simulado'}));
assert.match(main.innerHTML,/ainda não tem simulado/);assert.doesNotMatch(main.innerHTML,/SIELE/);
// O inglês tem o simulado no formato Linguaskill, com as próprias questões.
const en=JSON.parse(storage.get('uaibrain-linguas-local'));en.settings.courseId='en-pt-a1';storage.set('uaibrain-linguas-local',JSON.stringify(en));
await act('select-course',{id:'en-pt-a1'});await act('nav',{route:'simulado'});await until(/Treine para o Linguaskill/,()=>act('nav',{route:'simulado'}));
assert.match(main.innerHTML,/Leitura<\/strong><span>30 questões · 40 min/);assert.doesNotMatch(main.innerHTML,/SIELE/);
await act('sim-start',{id:'co',mode:'treino'});await act('sim-section');assert.match(main.innerHTML,/Listen and select/);assert.match(main.innerHTML,/lang="en"/);
await act('sim-leave');
console.log('PASS: simulado SIELE do espanhol com treino, prova completa com relógio, nível estimado, francês sem o simulado do espanhol e inglês com o Linguaskill.');
process.exit(0);
