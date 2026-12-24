import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {unitTestQuestions,scoreUnitTest} from '../learning.js';
import {lectures,unitTests} from '../sources/es-pt/index.js';
assert.equal(unitTests.length,84);
for(const t of unitTests){const text=t.dialogue?t.turns.map(x=>x.text).join(' '):t.passage;assert.equal(t.questions.length,2,t.id);assert.ok(t.dialogue?t.turns.length>=2:text.length>=100,t.id);for(const q of t.questions){assert.equal(new Set([q.answer,...q.wrong]).size,4,t.id);assert.ok(text.includes(q.proof),`${t.id}: ${q.proof}`);}}
let covered=0;
for(const level of ['a1','a2','b1','b2','c1','c2']){const pack=JSON.parse(gunzipSync(readFileSync(new URL(`../content/es-pt-a1-${level}.json.gz`,import.meta.url))));
 for(const u of pack.units.filter(u=>u.transferAssessment)){covered++;for(const kind of ['skip','placement']){const qs=unitTestQuestions(u,kind);assert.ok(qs.length>u.transferAssessment[kind].length,u.id);assert.equal(new Set(qs.map(q=>q.id)).size,qs.length,u.id);assert.ok(scoreUnitTest(u,qs.map(q=>({questionId:q.id,correct:true})),kind).pass,u.id);}}}
assert.equal(covered,42);
assert.equal(lectures.length,42);assert.equal(new Set(lectures.map(l=>l.id)).size,42);
for(const l of lectures){
 const text=l.dialogue?l.turns.map(t=>t.text).join(' '):l.passage;assert.equal(l.questions.length,2,l.id);
 for(const q of l.questions){const options=[q.answer,...q.wrong];assert.equal(options.length,4,l.id);assert.equal(new Set(options).size,4,l.id);assert.ok(text.includes(q.proof),`${l.id}: ${q.proof}`);}
}
console.log('spanish-lectures-smoke ok: 42 textos de prática + 84 de prova');
// Todo superteste do espanhol precisa abrir, inclusive nas unidades de revisão.
for(const level of ['a1','a2','b1','b2','c1','c2'])for(const u of JSON.parse(gunzipSync(readFileSync(new URL(`../content/es-pt-a1-${level}.json.gz`,import.meta.url)))).units)for(const kind of ['skip','placement'])assert.ok(unitTestQuestions(u,kind).length,`${u.id} ${kind}`);
