import assert from 'node:assert/strict';
import {appSource} from './app-source.mjs';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {PT_PACKS,ensurePt,markdown,meaningExercises,translation,promptText,orderable} from '../src/theory-pt.js';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root));
const sw=read('sw.js').toString();assert.match(sw,/theory-pt\.js/);assert.match(sw,/chars\|pt\|en\|vocab\|tcf/);
// Texto de usuário/pacote nunca vira HTML.
assert.ok(!markdown('<img src=x onerror=1> **a** | b').includes('<img'));
assert.match(markdown('| a | b |\n|---|---|\n| 1 | 2 |'),/<table>/);
const app=appSource().toString(),cut=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b));
// A ajuda (leitura + tradução da resposta) existe só na prática, nunca em prova ou diagnóstico.
assert.ok(cut('function renderRun()','function renderRunReview').includes('run-support'));
assert.equal(app.split('class="run-support"').length,2);
assert.ok(cut('function renderRun()','function renderRunReview').includes('promptText('));
let total=0,extras=0;
for(const [id,levels] of Object.entries(PT_PACKS).filter(([id])=>!['es-pt-a1','it-pt-a1','de-pt-a1'].includes(id)))for(const level of levels){
 const file=`content/pt/${id}-${level.toLowerCase()}.json`,pack=JSON.parse(read(file));
 const course=JSON.parse(zlib.gunzipSync(read(`content/${id}-${level.toLowerCase()}.json.gz`)));course.id=id;
 const original=course.units.flatMap(u=>u.lessons).map(l=>l.exercises.map(e=>e.id));
 await ensurePt(id,level,course,async()=>({ok:true,json:async()=>pack}));
 const has=s=>assert.ok(!s||Object.hasOwn(pack.t,String(s).trim()),`${id} sem tradução: ${String(s).slice(0,60)}`);
 const ids=new Set();
 // Russo, e japonês e chinês do A2 em diante: só vocabulário e frases traduzidos (a explicação continua em chinês).
 const partial=id==='fl-ru-ru'||level!=='A1';
 course.units.flatMap(u=>u.lessons).forEach((l,i)=>{total++;const k=l.sourceRef.kind;
  if(['fl-ru-ru','fl-ja-jp','fl-zh-cn'].includes(id)&&level!=='A1'&&k!=='assessment'||id==='fl-ru-ru'&&k!=='assessment'){has(l.title);if(k==='grammar')assert.equal(l.theory.lang,'pt',l.id);} // russo, japonês e chinês: títulos e gramática em português
  if(!partial&&k!=='assessment'){has(l.title);has(l.description);}
  if(!partial&&k==='grammar'){has(l.theory.rule);has(l.theory.mistake);}
  for(const e of partial&&k!=='vocabulary'&&k!=='phrasebook'?[]:l.theory.examples){has(e.source);if(k==='vocabulary'){has(e.definition);has(partial&&!/^fl-(ru|ja|zh)/.test(id)?null:e.usage);}else has(partial?null:e.context||e.target);if(!partial&&/[ぁ-ヿ一-鿿]/.test(e.source))assert.ok(pack.r[e.source.trim()],'leitura '+e.source);}
  if(/^fl-(ja|zh)/.test(id)&&level!=='A1'&&k!=='assessment')for(const e of l.theory.examples)for(const x of [e.source,e.usage])if(/[ぁ-ヿ一-鿿]/.test(x||'')&&!x.includes('万葉仮名')&&!/[|\n]/.test(x))assert.ok(pack.r[x.trim()],id+' leitura '+x);
  // Todos os exercícios originais continuam lá, na mesma ordem.
  assert.deepEqual(l.exercises.filter(e=>!e.ptExtra).map(e=>e.id),original[i]);
  for(const e of l.exercises){assert.ok(!ids.has(e.id),'ID repetido '+e.id);ids.add(e.id);if(!e.ptExtra)continue;extras++;assert.ok(e.id.length<200);
   if(e.type==='choice'){assert.ok(e.choices.includes(e.answer)&&e.choices.length>=3&&new Set(e.choices).size===e.choices.length,e.id);}
   else assert.deepEqual([...e.tokens].sort(),e.answer.split(' ').sort(),e.id);}
 });
 for(const row of Object.values(pack.w))for(const w of row)assert.ok(w[0]&&w[1]&&w[2]);
 for(const v of Object.values(pack.t))assert.ok(v&&!/[{}]/.test(v)&&(v.split('**').length%2===1));
}
// Espanhol e italiano: todo vocabulário e frase importados têm significado em português, sem perder exercícios.
let spanish=0;
for(const id of ['es-pt-a1','it-pt-a1','de-pt-a1'])for(const level of PT_PACKS[id]){
 const pack=JSON.parse(read(`content/pt/${id}-${level.toLowerCase()}.json`)),course=JSON.parse(zlib.gunzipSync(read(`content/${id}-${level.toLowerCase()}.json.gz`)));course.id=id;
 const lessons=course.units.flatMap(u=>u.lessons),original=lessons.map(l=>l.exercises.map(e=>e.id));
 await ensurePt(id,level,course,async url=>{assert.match(String(url),/content\/pt\//);return {ok:true,json:async()=>pack};});
 lessons.forEach((l,i)=>{const k=l.sourceRef?.kind;
  if(k==='vocabulary'||k==='phrasebook')for(const e of l.theory.examples){assert.ok(pack.t[e.source.trim()],e.source);if(k==='vocabulary')assert.ok(pack.t[e.definition.trim()],e.definition);spanish++;}
  assert.deepEqual(l.exercises.filter(e=>!e.ptExtra).map(e=>e.id),original[i]);const ids=new Set();
  for(const e of l.exercises){assert.ok(!ids.has(e.id),e.id);ids.add(e.id);if(!e.ptExtra)continue;assert.ok(e.choices.includes(e.answer)&&new Set(e.choices).size===e.choices.length&&e.choices.length>=3,e.id);
   // O enunciado de significado não pode trocar a palavra perguntada pela resposta.
   if(e.prompt.startsWith('O que significa?'))assert.equal(promptText(id,e.prompt,'pt'),e.prompt);}
 });
}
assert.ok(spanish>3000,String(spanish));assert.equal(translation('it-pt-a1','madre'),'mãe');assert.equal(translation('de-pt-a1','die Mutter'),'a mãe');
assert.equal(translation('es-pt-a1','madre'),'mãe');
assert.equal(translation('fl-ja-jp','水'),'água');
assert.equal(promptText('fl-ja-jp','Qual?\n飲み物としての水。','pt'),'Qual?\nÁgua para beber.');
assert.equal(promptText('fl-ja-jp','Qual?\n飲み物としての水。','orig'),'Qual?\n飲み物としての水。');
console.log(`theory-pt-smoke ok: ${total} lições, ${extras} exercícios de significado, ${spanish} itens de espanhol e italiano em português`);
