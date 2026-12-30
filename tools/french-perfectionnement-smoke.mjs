import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {grammarModules,grammarById,gradeGrammar,grammarKey,validateGrammar} from '../src/francais-grammaire.js';
import {perfectionnementModules} from '../src/francais-grammaire-perfectionnement.js';
import {blank,sanitizeState} from '../src/store.js';
import {writingShards,mergeWriting} from '../src/account-sync-model.js';
assert.equal(validateGrammar(),true);
assert.equal(perfectionnementModules.length,12);
assert.equal(grammarModules.length,100);
const order=['B2','C1','C2'];
for(const level of order)assert.equal(perfectionnementModules.filter(m=>m.level===level).length,4);
const counts=[0,0,0,0];
for(const m of perfectionnementModules){
 assert.ok(m.id.startsWith('perfectionnement-'));
 assert.equal(grammarById(m.id),m);
 assert.equal(m.examples.length,2);
 assert.equal(m.reviewPoints.length,3);
 assert.ok(m.theory.length>=200);
 assert.ok(m.contrast.length>=80);
 assert.ok(m.pitfall.length>=45);
 assert.ok(m.production.length>=70);
 assert.equal(m.questions.length,3);
 for(const q of m.questions){
  counts[q.answer]++;
  assert.equal(q.choices.length,4);
  assert.equal(new Set(q.choices).size,4);
  assert.ok(q.why.length>=25);
 }
 assert.equal(gradeGrammar(m,m.questions.map(q=>q.answer)).correct,3);
 assert.equal(gradeGrammar(m,m.questions.map(q=>(q.answer+1)%4)).correct,0);
}
assert.deepEqual(counts,[9,9,9,9]);
const old=grammarKey('subjonctif-necessite','attempt');
const newKey=grammarKey('perfectionnement-cause-synthese','attempt');
const initial=sanitizeState({...blank(),writing:{[old]:JSON.stringify({version:1,answers:[1,3,0]}),[newKey]:JSON.stringify({version:1,answers:[1,2,3]})}});
assert.ok(initial.writing[old]&&initial.writing[newKey]);
assert.ok(writingShards(initial).flatMap(o=>Object.keys(o)).includes(newKey));
const newer=mergeWriting(blank(),{[newKey]:{text:initial.writing[newKey],at:123}});
assert.equal(newer.writing[newKey],initial.writing[newKey]);
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(sw,/francais-grammaire-perfectionnement\.js/);
assert.match(app,/grammarOnlyMistakes/);
assert.match(app,/Nenhum erro registrado neste filtro/);
assert.doesNotMatch(sw,/clients\.claim\(|addEventListener\('install'[^\n]*skipWaiting\(/);
console.log('PASS v0.44: 12 oficinas autorais, 36 perguntas balanceadas, 3 critérios por oficina, IDs legados, filtro de erros, escrita nos shards e offline.');
