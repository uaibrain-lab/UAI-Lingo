// Tutor online (Gemini pelo Firebase AI Logic): só com App Check, histórico curto, e cai para a IA do aparelho sem travar.
import assert from 'node:assert/strict';
globalThis.window=globalThis;Object.defineProperty(globalThis,'navigator',{value:{onLine:true},configurable:true,writable:true});
const {freeTierRegion,cloudSettings,cloudReady,toGemini,cloudError,cloudGenerate,DEFAULT_CLOUD_MODEL}=await import('../src/tutor-cloud.js');
const {createTutor,tutorMessages}=await import('../src/tutor.js');
const base={apiKey:'k',projectId:'p',appId:'a'};
window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG=null;assert.equal(cloudSettings(),null);assert.equal(cloudReady(),false);
window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG={...base};assert.equal(cloudSettings(),null,'sem App Check não liga a IA online');
window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG={...base,appCheckSiteKey:'s'};assert.deepEqual(cloudSettings(),{model:DEFAULT_CLOUD_MODEL});assert.equal(cloudReady(),true);
assert.equal(cloudSettings({...base,appCheckSiteKey:'s',aiModel:'bad model!'}).model,DEFAULT_CLOUD_MODEL);assert.equal(cloudSettings({...base,appCheckSiteKey:'s',aiTutor:false}),null);
navigator.onLine=false;assert.equal(cloudReady(),false);navigator.onLine=true;
// Formato do Gemini: sistema à parte, turnos user/model, começa sempre pela pessoa, no máximo 7 turnos.
const msgs=[{role:'system',content:'S'},...Array.from({length:12},(_,i)=>({role:i%2?'assistant':'user',content:'m'+i})),{role:'user',content:'última'}];
const g=toGemini(msgs);assert.equal(g.systemInstruction,'S');assert.ok(g.contents.length<=7);assert.equal(g.contents[0].role,'user');assert.equal(g.contents.at(-1).parts[0].text,'última');assert.ok(g.contents.every(c=>['user','model'].includes(c.role)));
assert.equal(cloudError({message:'[429] RESOURCE_EXHAUSTED'}).fallback,true);assert.match(cloudError({message:'quota'}).message,/limite gratuito/);
assert.match(cloudError({code:'appCheck/fetch-status-error'}).message,/não liberou/);assert.equal(cloudError({message:'SAFETY'}).fallback,false);
// Carregamento sob demanda: App Check ligado uma vez antes de chamar a IA; resposta em pedaços.
const calls=[];let appChecks=0;
const fake={'firebase-app.js':{getApps:()=>[],getApp:()=>null,initializeApp:c=>({c})},'firebase-app-check.js':{ReCaptchaV3Provider:class{},initializeAppCheck:()=>{appChecks++;}},
 'firebase-ai.js':{GoogleAIBackend:class{},getAI:(app,o)=>({app,o}),getGenerativeModel:(svc,p,r)=>({generateContentStream:async req=>{calls.push({p,r,req});return {stream:(async function*(){yield {text:()=>'Hel'};yield {text:()=>'lo!'};})()};}})}};
const load=async f=>fake[f];let out='';
assert.equal(await cloudGenerate(msgs,{load,onToken:t=>{out+=t;}}),'Hello!');assert.equal(out,'Hello!');
await cloudGenerate(msgs,{load});assert.equal(appChecks,1,'App Check só uma vez');
assert.equal(calls[0].p.model,DEFAULT_CLOUD_MODEL);assert.equal(calls[0].p.systemInstruction,'S');assert.ok(calls[0].p.generationConfig.maxOutputTokens<=500);assert.ok(calls[0].r.timeout>0);
// Tutor: com a IA online, conversa sem baixar nada; se falhar sem IA do aparelho, uma linha de aviso e a tela segue usável.
const ctx={courseId:'en-pt-a1',language:'Inglês',level:'A1',lesson:'Hello',lessonId:'l1',material:null,materials:[]};
let next=async(m,o)=>{o.onToken('Hi ');o.onToken('there');return 'Hi there';};
const t=createTutor({supported:()=>false,cloud:{ready:()=>true,generate:(m,o)=>next(m,o),explain:e=>cloudError(e)}});
t.mode('conversation');assert.equal(t.send(ctx,'Hello!'),true);await new Promise(r=>setTimeout(r,5));
let v=t.snapshot;assert.equal(v.status,'idle');assert.equal(v.history.at(-1).content,'Hi there');assert.equal(v.history.at(-2).content,'Hello!');
next=async()=>{throw Object.assign(Error('[429] quota'),{});};assert.equal(t.send(ctx,'Again'),true);await new Promise(r=>setTimeout(r,5));
v=t.snapshot;assert.equal(v.status,'idle');assert.match(v.error,/limite gratuito/);assert.doesNotMatch(v.error,/baixe/,'sem suporte a IA local, não manda baixar');
// Com a IA do aparelho pronta, a falha online cai para ela.
const posted=[];class W{constructor(){this.onmessage=null;}postMessage(m){posted.push(m);if(m.type==='init')setTimeout(()=>this.onmessage({data:{id:m.id,type:'ready'}}),1);if(m.type==='generate')setTimeout(()=>{this.onmessage({data:{id:m.id,type:'token',text:'local'}});this.onmessage({data:{id:m.id,type:'done'}});},1);}terminate(){}}
const t2=createTutor({supported:()=>true,makeWorker:()=>new W(),cloud:{ready:()=>true,generate:async()=>{throw Error('Failed to fetch');},explain:e=>cloudError(e)}});
t2.start();await new Promise(r=>setTimeout(r,10));assert.equal(t2.snapshot.status,'ready');t2.mode('conversation');t2.send(ctx,'Hello');await new Promise(r=>setTimeout(r,20));
v=t2.snapshot;assert.equal(v.history.at(-1).content,'local');assert.match(v.notice,/aparelho/);assert.equal(v.status,'ready');assert.ok(posted.some(m=>m.type==='generate'));
// Parar uma resposta online não desliga a IA do aparelho.
let release;const t3=createTutor({supported:()=>false,cloud:{ready:()=>true,generate:()=>new Promise(r=>{release=r;}),explain:e=>cloudError(e)}});t3.mode('conversation');t3.send(ctx,'Oi');assert.equal(t3.snapshot.status,'generating');t3.stop();assert.equal(t3.snapshot.status,'idle');await new Promise(r=>setTimeout(r,1));release?.('x');await new Promise(r=>setTimeout(r,1));assert.equal(t3.snapshot.history.length,1,'a resposta que chegou depois de parar não entra');
// Plano grátis fora do EEE, Suíça e Reino Unido: pelo fuso do aparelho.
for(const z of ['America/Sao_Paulo','America/New_York','Asia/Tokyo','Europe/Istanbul','Europe/Moscow','Africa/Lagos',''])assert.equal(freeTierRegion(z),true,z);
for(const z of ['Europe/Paris','Europe/Lisbon','Europe/London','Europe/Zurich','Europe/Berlin','Atlantic/Canary','Atlantic/Reykjavik'])assert.equal(freeTierRegion(z),false,z);
{const {readFileSync}=await import('node:fs');const shared=readFileSync(new URL('../src/firebase-shared.js',import.meta.url),'utf8'),cfg=readFileSync(new URL('../firebase-config.js',import.meta.url),'utf8');
 assert.match(shared,/ReCaptchaEnterpriseProvider/);assert.match(cfg,/appCheckProvider: "enterprise"/);assert.match(cfg,/appCheckSiteKey: "6L[\w-]{30,}"/);assert.doesNotMatch(cfg,/secret/i);}
// Tom: responde direto qualquer dúvida do idioma, curto, sem hesitar, sem puxar para a lição nem empurrar exercício.
{const sys=tutorMessages({language:'Francês',level:'A1',lesson:'Bonjour !',material:{rule:'Saudações',examples:[{source:'Bonjour',target:'Olá'}]}},'explain',[],'Como fala prazer em te conhecer?')[0].content;
 assert.match(sys,/com segurança qualquer dúvida/);assert.match(sys,/não proponha exercício/);assert.match(sys,/sem markdown/);assert.match(sys,/primeira linha/);
 assert.doesNotMatch(sys,/não tem certeza|indique a incerteza|atividade curta|tutor experimental/);}
console.log('tutor cloud ok');
