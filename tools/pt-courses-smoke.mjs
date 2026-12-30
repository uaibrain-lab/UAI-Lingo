import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {unitTestQuestions,scoreUnitTest} from '../src/learning.js';
import {PT_COURSES,PT_TEXTS} from '../sources/pt-courses.js';
for(const {courseId,lectures,unitTests} of [...PT_COURSES,...PT_TEXTS]){
 const textsOnly=PT_TEXTS.some(c=>c.courseId===courseId),cjk=/-(ja|zh)-/.test(courseId),count=courseId==='fl-ru-ru'?48:42;// o russo tem 8 unidades por nível
 const pack=level=>JSON.parse(gunzipSync(readFileSync(new URL(`../content/${courseId}-${level}.json.gz`,import.meta.url))));
 for(const [list,size] of [[unitTests,count*2],[lectures,count]]){
  assert.equal(list.length,size,courseId);assert.equal(new Set(list.map(l=>l.id)).size,size,courseId);
  for(const t of list){const text=t.dialogue?t.turns.map(x=>x.text).join(' '):t.passage;assert.equal(t.questions.length,2,t.id);if(list===unitTests)assert.ok(t.dialogue?t.turns.length>=2:text.length>=(cjk?(courseId.includes("zh")?36:40):100),`${courseId} ${t.id}`);
   for(const q of t.questions){assert.equal(new Set([q.answer,...q.wrong]).size,4,`${courseId} ${t.id}`);assert.ok(text.includes(q.proof),`${courseId} ${t.id}: ${q.proof}`);}}
 }
 let covered=0;
 for(const level of ['a1','a2','b1','b2','c1','c2'])for(const u of pack(level).units){
  if(u.transferAssessment)covered++;
  // Todo superteste precisa abrir e poder ser aprovado, inclusive nas unidades de revisão.
  if(textsOnly?u.transferAssessment:!u.id.startsWith(`${courseId.slice(0,2)}-`))for(const kind of ['skip','placement']){const qs=unitTestQuestions(u,kind);assert.ok(qs.length,`${u.id} ${kind}`);assert.equal(new Set(qs.map(q=>q.id)).size,qs.length,u.id);assert.ok(scoreUnitTest(u,qs.map(q=>({questionId:q.id,correct:true})),kind).pass,u.id);}
 }
 assert.equal(covered,count,courseId);
 console.log(`${courseId}: ${count} textos de prática + ${count*2} de prova ok`);
}
{let n=0;for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const l of JSON.parse(gunzipSync(readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons)){if(l.sourceRef?.kind!=='grammar')continue;n++;assert.ok(l.theory.examples.length>=4&&l.theory.examples.every(e=>e.source&&e.target),`${l.id}: quatro exemplos traduzidos`);assert.ok(l.theory.mistake?.includes('→'),`${l.id}: erro comum`);assert.ok(l.theory.practice.length>=60&&!l.theory.practice.startsWith('Leia as regras'),`${l.id}: tarefa de prática própria`);assert.ok(l.exercises.some(q=>q.type==='read'||q.type==='dialogue'),`${l.id}: leitura ou diálogo`);}
 assert.equal(n,137,'lições de gramática do espanhol');console.log(`espanhol: ${n} lições de gramática com 4 exemplos traduzidos, erro comum, tarefa de prática própria e leitura`);}
{let n=0;for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const l of JSON.parse(gunzipSync(readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons))for(const q of l.exercises){if(!q.id.includes('-glect'))continue;n++;const proof=q.tip.match(/“(.+)”/)[1],text=q.passage||q.turns.map(t=>t.text).join(' ');assert.ok(text.includes(proof),`${q.id}: o trecho da dica está no texto`);assert.ok(q.choices.includes(q.answer)&&new Set(q.choices).size===4,`${q.id}: alternativas`);}
 assert.ok(n>=190,`leituras das lições de gramática do espanhol: ${n}`);console.log(`espanhol: ${n} perguntas de leitura nas lições de gramática, com o trecho da dica no texto`);}
// Ditado, fala e escuta do espanhol nunca usam frase-modelo com lacuna ([nombre]) nem duas formas juntas (contento/a, A / B):
// o modelo fica na teoria, e o exercício usa a frase completa de sources/es-pt/frases-modelo.txt.
{let n=0,alt=0;for(const lv of ['a1','a2','b1','b2','c1','c2'])for(const l of JSON.parse(gunzipSync(readFileSync(new URL(`../content/es-pt-a1-${lv}.json.gz`,import.meta.url)))).units.flatMap(u=>u.lessons))for(const q of l.exercises){if(!['type','speak','listen'].includes(q.type))continue;n++;
  for(const t of [q.answer,q.speech||'',...(q.choices||[]),...(q.aliases||[])])assert.ok(!/\[|[a-zñ]\/[a-zñ]| \/ /i.test(t),`${l.id}: ${t}`);if(q.aliases?.length)alt++;}
 assert.ok(alt>=30,`formas alternativas aceitas: ${alt}`);console.log(`espanhol: ${n} ditados, falas e escutas sem lacuna nem barra, ${alt} com a outra forma aceita`);}
