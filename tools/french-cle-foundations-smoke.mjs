import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {foundationalGrammarModules} from '../src/francais-grammaire-fondamentaux.js';
import {grammarModules,grammarKey,grammarById,gradeGrammar,validateGrammar} from '../src/francais-grammaire.js';
import {blank,sanitizeState} from '../src/store.js';
import {writingShards,mergeWriting} from '../src/account-sync-model.js';

assert.equal(validateGrammar(),true);
assert.equal(foundationalGrammarModules.length,12);
assert.equal(grammarModules.length,100);
assert.equal(grammarModules.reduce((n,m)=>n+m.questions.length,0),300);
for(const level of ['A1','A2','B1'])assert.equal(foundationalGrammarModules.filter(m=>m.level===level).length,4);
const ids=new Set(grammarModules.map(m=>m.id));assert.equal(ids.size,100);
for(const m of foundationalGrammarModules){
 assert.equal(grammarById(m.id),m);
 assert.match(m.id,/^fondations-/);
 assert.ok(m.theory.length>200 && m.contrast.length>80 && m.pitfall.length>45 && m.production.length>70);
 assert.equal(m.questions.length,3);
 assert.equal(gradeGrammar(m,m.questions.map(q=>q.answer)).correct,3);
 assert.equal(gradeGrammar(m,m.questions.map(q=>(q.answer+1)%4)).correct,0);
}
// Mesmo namespace persistente: progresso anterior continua legível, o novo apenas acrescenta chaves.
const oldKey=grammarKey('etre-identite','production');
const newKey=grammarKey('fondations-possessifs','production');
const state=sanitizeState({...blank(),writing:{[oldKey]:'Je suis étudiante à Lyon.',[newKey]:'Mon amie arrive demain.'}});
assert.equal(state.writing[oldKey],'Je suis étudiante à Lyon.');
assert.equal(state.writing[newKey],'Mon amie arrive demain.');
const shards=writingShards(state);const all=shards.flatMap(s=>Object.keys(s));
assert.ok(all.includes(oldKey)&&all.includes(newKey));
const cloud=mergeWriting(blank(),{[newKey]:{text:state.writing[newKey],at:123}});
assert.equal(cloud.writing[newKey],state.writing[newKey]);
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(sw,/francais-grammaire-fondamentaux\.js/);
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r485/);
assert.match(app,/grammarModules\.length/);
assert.match(app,/grammar-mistakes/);
assert.ok(app.indexOf('<h2>1. Entenda a ideia</h2>')<app.indexOf('<h2>2. Pratique o que aprendeu</h2>'));
console.log('PASS v0.48.0: 12 fundamentos originais A1-B1, 36 questões, esquema de progresso anterior, shards e pré-cache.');
