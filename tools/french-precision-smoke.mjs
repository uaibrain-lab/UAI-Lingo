import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {courseManifest} from '../src/course-manifest.js';
import {precisionGrammarModules} from '../src/francais-grammaire-precision.js';
import {grammarById,grammarKey,grammarModules,gradeGrammar,validateGrammar} from '../src/francais-grammaire.js';
import {grammarRecommendations,validateGrammarPathway} from '../src/francais-grammaire-parcours.js';
import {blank,sanitizeState} from '../src/store.js';
import {writingShards,mergeWriting} from '../src/account-sync-model.js';
assert.equal(validateGrammar(),true);
assert.equal(precisionGrammarModules.length,9);
assert.equal(grammarModules.length,100);
assert.equal(grammarModules.flatMap(m=>m.questions).length,300);
assert.deepEqual(['B2','C1','C2'].map(level=>precisionGrammarModules.filter(m=>m.level===level).length),[5,1,3]);
const linked={
 'b2-passe-simple':'precision-passe-simple','b2-futur-anterieur':'precision-futur-anterieur',
 'b2-mise-en-relief':'precision-emphase','b2-nominalisation':'precision-nominalisation',
 'b2-registres':'precision-registres','c1-inversion':'precision-inversion',
 'c2-accord-participe':'precision-accord-participe','c2-ponctuation-style':'precision-ponctuation',
 'c2-dictee':'precision-homophones'
};
for(const [lesson,id] of Object.entries(linked))assert.ok(grammarRecommendations(lesson).some(m=>m.id===id),lesson);
for(const absent of ['c1-litterature','c2-expressions-litt'])assert.equal(grammarRecommendations(absent).length,0);
for(const module of precisionGrammarModules){
 assert.equal(grammarById(module.id),module);
 assert.equal(module.questions.length,3);
 assert.deepEqual(gradeGrammar(module,module.questions.map(q=>q.answer)).correct,3);
 assert.equal(gradeGrammar(module,module.questions.map(q=>(q.answer+1)%4)).correct,0);
 if(['C1','C2'].includes(module.level))assert.equal(module.reviewPoints?.length,3);
 assert.ok(module.examples.every(e=>e.fr.length>=10&&e.pt.length>=10));
}
const c=courseManifest.courses['fr-pt-a1'];const lessons=c.units.flatMap(u=>u.lessons.map(l=>({id:l.id,level:u.level})));
const summary=validateGrammarPathway(lessons,grammarModules);
assert.deepEqual([summary.lessons,summary.linkedLessons,summary.unlinkedLessons.length,summary.links],[192,190,2,248]);
const oldKey=grammarKey('etre-identite','production'), newKey=grammarKey('precision-accord-participe','production');
const original='Je suis étudiant et je prépare mon examen de français.';
const newer='Les lettres que nous avons écrites montrent cette difficulté.';
const state=sanitizeState({...blank(),writing:{[oldKey]:original,[newKey]:newer}});
assert.equal(state.writing[oldKey],original);assert.equal(state.writing[newKey],newer);
assert.ok(writingShards(state).some(shard=>newKey in shard));
const merged=mergeWriting(blank(),{[newKey]:{text:newer,at:44}});
assert.equal(merged.writing[newKey],newer);
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r514/);
assert.match(sw,/\.\/src\/francais-grammaire-precision\.js/);
console.log('PASS 9 oficinas autorais, 27 questões, 9 links pertinentes, 2 lacunas deliberadas (literatura e provérbios), persistência legado/novo, offline.');
