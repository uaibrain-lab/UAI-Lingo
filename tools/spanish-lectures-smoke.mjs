import assert from 'node:assert/strict';
import {lectures} from '../sources/es-pt/index.js';
assert.equal(lectures.length,42);assert.equal(new Set(lectures.map(l=>l.id)).size,42);
for(const l of lectures){
 const text=l.dialogue?l.turns.map(t=>t.text).join(' '):l.passage;assert.equal(l.questions.length,2,l.id);
 for(const q of l.questions){const options=[q.answer,...q.wrong];assert.equal(options.length,4,l.id);assert.equal(new Set(options).size,4,l.id);assert.ok(text.includes(q.proof),`${l.id}: ${q.proof}`);}
}
console.log('spanish-lectures-smoke ok: 42 textos, 84 perguntas');
