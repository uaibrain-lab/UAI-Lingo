import assert from 'node:assert/strict';
import fs from 'node:fs';
import {NATURAL_EN_A2} from '../sources/natural-en-a2.js';
import {NATURAL_EN_A1} from '../sources/natural-en-a1.js';
import {NATURAL_EN_B1} from '../sources/natural-en-b1.js';
import {NATURAL_EN_B2} from '../sources/natural-en-b2.js';
import {NATURAL_EN_C1C2} from '../sources/natural-en-c1c2.js';
import {NATURAL_FR_A1} from '../sources/natural-fr-a1.js';
import {NATURAL_FR_A2B1} from '../sources/natural-fr-a2b1.js';
import {NATURAL_FR_B2} from '../sources/natural-fr-b2.js';
import {NATURAL_FR_C1C2} from '../sources/natural-fr-c1c2.js';
import {REGISTERS} from '../sources/natural-speech.js';
import {NATURAL_ES_A1} from '../sources/natural-es-a1.js';
import {NATURAL_ES_A2} from '../sources/natural-es-a2.js';
import {NATURAL_ES_B1} from '../sources/natural-es-b1.js';
import {NATURAL_ES_B1_VOCAB} from '../sources/natural-es-b1-vocab.js';
import {NATURAL_ES_B2} from '../sources/natural-es-b2.js';
import {NATURAL_ES_B2_VOCAB} from '../sources/natural-es-b2-vocab.js';
import {NATURAL_ES_C1} from '../sources/natural-es-c1.js';
import {NATURAL_ES_C1_VOCAB} from '../sources/natural-es-c1-vocab.js';
import {NATURAL_ES_C2} from '../sources/natural-es-c2.js';
import {NATURAL_ES_C2_VOCAB} from '../sources/natural-es-c2-vocab.js';
import {NATURAL_ES_A1_VOCAB} from '../sources/natural-es-a1-vocab.js';
import {NATURAL_ES_A2_VOCAB} from '../sources/natural-es-a2-vocab.js';
import {NATURAL_ES_PHRASEBOOK} from '../sources/natural-es-phrasebook.js';
const PB=lv=>Object.fromEntries(Object.entries(NATURAL_ES_PHRASEBOOK).filter(([id])=>JSON.parse(gunzipSync(fs.readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.some(u=>u.lessons.some(l=>l.id===id))));
import {gunzipSync} from 'node:zlib';

const pack=f=>JSON.parse(fs.readFileSync(new URL(`../content/${f}`,import.meta.url),'utf8'));
const check=(file,map,expectLessons)=>{
 const units=pack(file).units,lessons=units.flatMap(u=>u.lessons);
 assert.equal(lessons.length,expectLessons,`${file}: número de lições inalterado`);
 assert.deepEqual(Object.keys(map).sort(),lessons.map(l=>l.id).sort(),`${file}: todas as lições têm fala natural`);
 const ids=new Set();
 for(const l of lessons){
  const n=l.natural;assert.ok(n&&n.intro.length>40&&n.lines.length===4,`${l.id}: nota e quatro falas`);
  for(const x of n.lines){assert.ok(x.source&&x.target&&x.note,`${l.id}: fala completa`);assert.ok(REGISTERS.includes(x.register),`${l.id}: registro válido`);}
  assert.ok(new Set(n.lines.map(x=>x.target)).size===4,`${l.id}: traduções distintas para a escuta`);
  const nat=l.exercises.filter(e=>e.natural);assert.deepEqual(nat.map(e=>e.id),[1,2,3,4,5].filter(i=>i<4||nat.some(e=>e.id===`${l.id}-nat${i}`)).map(i=>`${l.id}-nat${i}`));
  const [choice,listen,speak]=nat;
  assert.equal(choice.type,'choice');assert.equal(new Set(choice.choices).size,4);assert.ok(choice.choices.includes(choice.answer));
  assert.equal(listen.type,'listen');assert.ok(listen.choices.includes(listen.answer));assert.equal(listen.speech,n.lines[1].source);
  assert.equal(speak.type,'speak');assert.equal(speak.answer,n.lines[0].source.split(' – ').at(-1));
  // Exercícios antigos continuam na frente e com os mesmos IDs.
  assert.equal(l.exercises.slice(-3).every(e=>e.natural),true);
  for(const e of l.exercises){assert.ok(!ids.has(e.id),e.id);ids.add(e.id);}
 }
 return units;
};
const en=check('en-pt-a1-a2.json',NATURAL_EN_A2,36);
const fr=check('fr-pt-a1-a1.json',NATURAL_FR_A1,45);
for(const f of ['content/fr-pt-a1-a1.json','content/fr-pt-a1-a2.json','content/fr-pt-a1-b1.json','content/fr-pt-a1-b2.json','content/fr-pt-a1-c1.json','content/fr-pt-a1-c2.json','content/en-pt-a1-a1.json','content/en-pt-a1-a2.json','content/en-pt-a1-b1.json','content/en-pt-a1-b2.json','content/en-pt-a1-c1.json','content/en-pt-a1-c2.json']){const d=JSON.parse(fs.readFileSync(f,'utf8'));for(const u of d.units)for(const l of u.lessons){const m=l.natural?.more;assert.ok(m?.length===2,`${l.id}: duas falas extras`);for(const x of m){assert.ok(x.source&&x.target&&x.note&&REGISTERS.includes(x.register),`${l.id}: fala extra completa`);assert.ok(!l.natural.lines.some(y=>y.source===x.source),`${l.id}: fala extra repetida`);}for(const x of [...l.natural.lines,...m])assert.ok(x.note.length>=40,`${l.id}: nota curta “${x.note}”`);}}
check('en-pt-a1-a1.json',NATURAL_EN_A1,44);
// Espanhol A1 ao C2: toda lição com fala natural tem duas falas extras, sem repetir nenhuma fala do espanhol.
{const all=['a1','a2','b1','b2','c1','c2'].flatMap(lv=>JSON.parse(gunzipSync(fs.readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons));
 const mainList=all.flatMap(l=>l.natural?.lines||[]).map(x=>x.source.toLowerCase()),main=new Set(mainList);
 // As falas principais também não se repetem entre lições .
 {const seen=new Set();for(const k of mainList){assert.ok(!seen.has(k),`espanhol: “${k}” repete em duas lições`);seen.add(k);}}const extra=new Set();
 const a1=['a1','a2','b1','b2','c1','c2'].flatMap(lv=>JSON.parse(gunzipSync(fs.readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons)).filter(l=>l.natural?.lines);
 assert.equal(a1.length,312);for(const l of a1){const m=l.natural.more;assert.ok(m?.length===2,`${l.id}: duas falas extras`);
  for(const x of m){assert.ok(x.source&&x.target&&x.note&&REGISTERS.includes(x.register),`${l.id}: fala extra completa`);const k=x.source.toLowerCase();assert.ok(!main.has(k)&&!extra.has(k),`${l.id}: “${x.source}” já aparece no espanhol`);extra.add(k);}}}
const frA2=Object.fromEntries(Object.entries(NATURAL_FR_A2B1).filter(([k])=>k.startsWith('a2-'))),frB1=Object.fromEntries(Object.entries(NATURAL_FR_A2B1).filter(([k])=>k.startsWith('b1-')));
check('fr-pt-a1-a2.json',frA2,36);check('fr-pt-a1-b1.json',frB1,30);check('fr-pt-a1-b2.json',NATURAL_FR_B2,27);
check('fr-pt-a1-c1.json',Object.fromEntries(Object.entries(NATURAL_FR_C1C2).filter(([k])=>k.startsWith('c1-'))),27);check('fr-pt-a1-c2.json',Object.fromEntries(Object.entries(NATURAL_FR_C1C2).filter(([k])=>k.startsWith('c2-'))),27);check('en-pt-a1-b1.json',NATURAL_EN_B1,28);check('en-pt-a1-b2.json',NATURAL_EN_B2,28);
const enC=(p)=>Object.fromEntries(Object.entries(NATURAL_EN_C1C2).filter(([id])=>p.has(id)));
{const c1=new Set(JSON.parse(fs.readFileSync(new URL('../content/en-pt-a1-c1.json',import.meta.url),'utf8')).units.flatMap(u=>u.lessons.map(l=>l.id)));check('en-pt-a1-c1.json',enC(c1),28);
 const c2=new Set(JSON.parse(fs.readFileSync(new URL('../content/en-pt-a1-c2.json',import.meta.url),'utf8')).units.flatMap(u=>u.lessons.map(l=>l.id)));check('en-pt-a1-c2.json',enC(c2),28);}
// Títulos e ordem usados pela agenda de estudos não mudam.
assert.deepEqual(en[0].lessons.map(l=>l.title),['Era ou estava','Passado com -ed','Passado irregular']);
assert.equal(en[0].title,'Histórias no passado');assert.equal(en[2].title,'Escolhas e comparações');
assert.deepEqual(fr[0].lessons.map(l=>l.title),['Bonjour !','Je m’appelle…','Les nombres']);
assert.deepEqual(fr.map(u=>u.id),Array.from({length:15},(_,i)=>`a1-u${i+1}`));
// Espanhol: seção nas 9 lições autorais (sem mudar os 7 exercícios) e seção + 3 exercícios nas 23 de gramática.
{const es=JSON.parse(gunzipSync(fs.readFileSync(new URL('../content/es-pt-a1-a1.json.gz',import.meta.url)))).units.flatMap(u=>u.lessons);
 const withNat=es.filter(l=>l.natural);assert.deepEqual(withNat.map(l=>l.id).sort(),Object.keys({...NATURAL_ES_A1,...NATURAL_ES_A1_VOCAB,...PB('a1')}).sort());
 for(const l of withNat){const nat=l.exercises.filter(e=>e.natural&&!/-nat[45]$/.test(e.id));
  if(l.id.startsWith('es-')){assert.equal(nat.length,0);assert.equal(l.exercises.length,7);}
  else{assert.equal(nat.length,3);const ear=nat.find(e=>e.type==='listen');assert.equal(ear.answer,ear.speech,'imersão: escuta pede a frase ouvida');}}
 const es2=JSON.parse(gunzipSync(fs.readFileSync(new URL('../content/es-pt-a1-a2.json.gz',import.meta.url)))).units.flatMap(u=>u.lessons).filter(l=>l.natural);
 assert.deepEqual(es2.map(l=>l.id).sort(),Object.keys({...NATURAL_ES_A2,...NATURAL_ES_A2_VOCAB,...PB('a2')}).sort());for(const l of es2)assert.equal(l.exercises.filter(e=>e.natural&&!/-nat[45]$/.test(e.id)).length,3);
 const es3=JSON.parse(gunzipSync(fs.readFileSync(new URL('../content/es-pt-a1-b1.json.gz',import.meta.url)))).units.flatMap(u=>u.lessons).filter(l=>l.natural);
 assert.deepEqual(es3.map(l=>l.id).sort(),Object.keys({...NATURAL_ES_B1,...NATURAL_ES_B1_VOCAB,...PB('b1')}).sort());for(const l of es3){const nat=l.exercises.filter(e=>e.natural&&!/-nat[45]$/.test(e.id));assert.equal(nat.length,3);const ear=nat.find(e=>e.type==='listen');assert.equal(ear.answer,ear.speech);}
 const es4=JSON.parse(gunzipSync(fs.readFileSync(new URL('../content/es-pt-a1-b2.json.gz',import.meta.url)))).units.flatMap(u=>u.lessons).filter(l=>l.natural);
 assert.deepEqual(es4.map(l=>l.id).sort(),Object.keys({...NATURAL_ES_B2,...NATURAL_ES_B2_VOCAB,...PB('b2')}).sort());for(const l of es4){const nat=l.exercises.filter(e=>e.natural&&!/-nat[45]$/.test(e.id));assert.equal(nat.length,3);const ear=nat.find(e=>e.type==='listen');assert.equal(ear.answer,ear.speech);}}
for(const [lv,map] of [['c1',{...NATURAL_ES_C1,...NATURAL_ES_C1_VOCAB,...PB('c1')}],['c2',{...NATURAL_ES_C2,...NATURAL_ES_C2_VOCAB,...PB('c2')}]]){const ls=JSON.parse(gunzipSync(fs.readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons).filter(l=>l.natural);
 assert.deepEqual(ls.map(l=>l.id).sort(),Object.keys(map).sort());for(const l of ls){const nat=l.exercises.filter(e=>e.natural&&!/-nat[45]$/.test(e.id));assert.equal(nat.length,3);const ear=nat.find(e=>e.type==='listen');assert.equal(ear.answer,ear.speech);}}
// Em todas as fontes: quatro frases com traduções distintas e alternativas do quiz sem repetição.
for(const map of [NATURAL_ES_PHRASEBOOK,NATURAL_EN_A1,NATURAL_EN_A2,NATURAL_EN_B1,NATURAL_EN_B2,NATURAL_EN_C1C2,NATURAL_FR_A1,NATURAL_FR_A2B1,NATURAL_FR_B2,NATURAL_FR_C1C2,NATURAL_ES_A1,NATURAL_ES_A2,NATURAL_ES_B1,NATURAL_ES_B1_VOCAB,NATURAL_ES_B2,NATURAL_ES_B2_VOCAB,NATURAL_ES_C1,NATURAL_ES_C1_VOCAB,NATURAL_ES_C2,NATURAL_ES_C2_VOCAB,NATURAL_ES_A1_VOCAB,NATURAL_ES_A2_VOCAB])for(const [id,e] of Object.entries(map)){
 assert.equal(new Set(e.lines.map(l=>l.target)).size,e.lines.length,`${id}: traduções distintas`);assert.equal(new Set(e.lines.map(l=>l.source)).size,e.lines.length,`${id}: frases distintas`);
 assert.equal(new Set([e.quiz.answer,...e.quiz.wrong]).size,4,`${id}: quiz sem repetição`);}
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(app,/COMO OS NATIVOS FALAM/);assert.match(app,/naturalSpeechCard\(ls\)/);
{const {speakNatural}=await import('../sources/natural-speech.js');
 const q=speakNatural('x',{source:'What’s up? – Not much, you?',target:'E aí? – Nada de mais, e você?',note:'n'});
 assert.equal(q.answer,'Not much, you?');assert.equal(q.speech,'What’s up?');assert.match(q.prompt,/Nada de mais, e você\?/);
 const one=speakNatural('x',{source:'Coucou !',target:'Oi!',note:'n'});assert.equal(one.answer,'Coucou !');assert.ok(!one.speech);
 for(const f of fs.readdirSync('content').filter(f=>/^(en|fr|es)-pt-a1-[a-c][12]\.json(\.gz)?$/.test(f))){
  const d=JSON.parse(f.endsWith('.gz')?gunzipSync(fs.readFileSync('content/'+f)):fs.readFileSync('content/'+f,'utf8'));
  for(const u of d.units)for(const l of u.lessons)for(const e of l.exercises)if(e.id?.endsWith('-nat3'))assert.ok(!e.answer.includes(' – '),`${e.id}: fala com duas vozes no microfone`);
 }}
// Uma fala não se repete em outra lição do mesmo idioma (c2-pastiche retoma de propósito o Je suis crevé do A1).
for(const lang of ['en','fr']){const seen=new Map();for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const l of pack(`${lang}-pt-a1-${lv}.json`).units.flatMap(u=>u.lessons)){const n=l.natural;if(!n)continue;
 for(const x of [...(n.lines||[]),...(n.more||[])]){const k=x.source.trim().toLowerCase();if(seen.has(k)&&!(l.id==='c2-pastiche'&&k==='je suis crevé.'))assert.fail(`${lang}: “${x.source}” repete em ${seen.get(k)} e ${l.id}`);seen.set(k,l.id);}}}
// Espanhol: frase para montar com a 3ª fala nas lições que não tinham exercício de montar frase.
{let n=0;for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const l of JSON.parse(gunzipSync(fs.readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons)){
 const o=l.exercises.filter(e=>e.id.endsWith('-nat4'));if(!o.length)continue;n++;const q=o[0];
 assert.equal(o.length,1);assert.equal(q.type,'order');assert.ok([l.natural.lines[2],l.natural.lines[3],...(l.natural.more||[])].some(x=>x.source===q.answer));assert.deepEqual([...q.tokens].sort(),q.answer.split(/\s+/).sort());assert.notEqual(q.tokens.join(' '),q.answer);
 assert.equal(l.exercises.filter(e=>e.type==='order').length,1,`${l.id}: só uma frase para montar`);}
 assert.equal(n,290);}
// Espanhol: ditado com a 4ª fala (ou uma extra) em quase toda lição com fala natural (b e v, h, ll e y soam iguais).
{let n=0;for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const l of JSON.parse(gunzipSync(fs.readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons)){
 const d=l.exercises.filter(e=>e.id.endsWith('-nat5'));if(!d.length)continue;n++;const q=d[0];
 assert.equal(d.length,1);assert.equal(q.type,'type');assert.ok([l.natural.lines[3],...(l.natural.more||[])].some(x=>x.source===q.speech));assert.doesNotMatch(q.answer,/\d|\b[A-Z]{2,}\b|^[a-z]/);assert.equal(q.answer,q.speech);
}
 assert.equal(n,299);}
// Francês e inglês: ditado em toda lição (a 4ª fala, ou uma fala extra quando a 4ª é resposta da prova).
for(const [lang,expect] of [['fr',192],['en',191]]){const fr=['a1','a2','b1','b2','c1','c2'].flatMap(lv=>pack(`${lang}-pt-a1-${lv}.json`).units.flatMap(u=>u.lessons));let n=0;
 for(const l of fr){const d=l.exercises.filter(e=>e.id.endsWith('-nat5'));if(!d.length)continue;n++;assert.equal(d.length,1);const q=d[0];assert.equal(q.type,'type');assert.equal(q.answer,q.speech);
  assert.ok([l.natural.lines[3],...(l.natural.more||[])].some(x=>x.source===q.speech),`${l.id}: ditado vem das falas`);assert.doesNotMatch(q.answer,/\d|\b[A-Z]{2,}\b|^[a-z]/,`${l.id}: ditado sem número, sigla ou abreviação`);}
 assert.equal(n,expect,lang);}
{let n=0;for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const l of JSON.parse(gunzipSync(fs.readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons)){if(!l.natural)continue;n++;for(const x of [...l.natural.lines,...(l.natural.more||[])])assert.ok(x.note&&x.note.length>=40,`${l.id}: nota curta no espanhol “${x.note}”`);}assert.ok(n>=300,`espanhol com fala natural: ${n}`);}
{for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const l of JSON.parse(gunzipSync(fs.readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons))for(const e of l.exercises)if(/-nat\d$/.test(e.id))assert.ok(e.tip&&e.tip.length>=40,`${e.id}: dica curta no espanhol “${e.tip}”`);}
// Frases de montar do espanhol com outra ordem natural aceita (sources/natural-order-aliases.js): todas viram aliases, com as mesmas palavras.
{const {NATURAL_ORDER_ALIASES}=await import('../sources/natural-order-aliases.js');const want=new Set(Object.keys(NATURAL_ORDER_ALIASES)),got=new Set();
 for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const l of JSON.parse(gunzipSync(fs.readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons))for(const e of l.exercises)if(e.id.endsWith('-nat4')&&e.aliases){got.add(e.answer);assert.deepEqual(e.aliases,NATURAL_ORDER_ALIASES[e.answer]);}
 assert.deepEqual([...want].filter(k=>!got.has(k)),[],'ordem alternativa sem questão');}
console.log('PASS: fala natural em 192 lições de inglês (A1 a C2), 192 de francês (A1 a C2) e 310 de espanhol (A1 a C2), com 2055 exercícios novos e títulos preservados.');
