import assert from 'node:assert/strict';
import fs from 'node:fs';
import {advancedReadings} from '../src/advanced-readings.js';
import {contrasts,getContrast,gradeContrast,verifyQuotedEvidence,synthesisGuidance,validateContrasts} from '../src/contrast-readings.js';
import {blank,sanitizeState} from '../src/store.js';
import {english} from '../src/data-source.js';
import {frenchCourse} from '../src/francais-a1.js';
import {createPlacement} from '../src/placement.js';
assert.equal(validateContrasts(advancedReadings),true);
assert.equal(contrasts.length,6);
const allIds=new Set();
for(const a of advancedReadings){
 const b=getContrast(a.id);assert.ok(b,'Missing counterpart '+a.id);
 assert.ok(b.passage.length>=580);assert.notEqual(b.passage,a.passage);
 assert.equal(b.questions.length,3);const grade=gradeContrast(a.id,b.questions.map(q=>q.correctIndex));
 assert.equal(grade.correct,3);assert.equal(grade.total,3);
 assert.ok(grade.feedback.every(q=>q.correct));
 for(const q of b.questions){assert.ok(!allIds.has(q.id));allIds.add(q.id);assert.equal(new Set(q.choices).size,4);assert.ok(q.prompt.length>=19);assert.ok(q.explanation.length>=45);}
 const citeA=a.passage.match(/.{35,55}/)?.[0]||a.passage.slice(0,38);
 const citeB=b.passage.slice(15,85).replace(/\s+/g,' ');
 assert.equal(verifyQuotedEvidence(a.passage,citeA),true);
 assert.equal(verifyQuotedEvidence(b.passage,citeB),true);
 assert.equal(verifyQuotedEvidence(b.passage,citeA),false);
 assert.equal(verifyQuotedEvidence(a.passage,'good'),false);
 assert.equal(verifyQuotedEvidence(a.passage,'<script>alert(1)</script>'),false);
 const s=synthesisGuidance(citeA,citeB,'Both sources reveal constraints, but the second text adds an institutional dimension. A fair solution would make the costs public.',a.passage,b.passage);
 assert.equal(s.aValid,true);assert.equal(s.bValid,true);assert.ok(s.words>=20);
 assert.equal(gradeContrast(a.id,[0,1]),null);
 assert.equal(gradeContrast(a.id,['0',1,2]),null);
}
assert.equal(gradeContrast('missing',[1,1,1]),null);
const state=blank();state.mastery['en-pt-a1']={hello:168};state.writing['advanced-reading:c2-consensus:contrast']=JSON.stringify({graded:true,answers:[0,3,2],at:168});state.writing['advanced-reading:c2-consensus:evidence-a']='The committee’s final statement';state.writing['advanced-reading:c2-consensus:evidence-b']='the initial declaration is deliberately provisional';state.writing['advanced-reading:c2-consensus:synthesis']='A careful synthesis...';
const restored=sanitizeState(JSON.parse(JSON.stringify(state)));
for(const [k,v] of Object.entries(state.writing))assert.equal(restored.writing[k],v,'Backup key '+k);
assert.equal(restored.mastery['en-pt-a1'].hello,168);
assert.equal(english.units.length,87);assert.equal(frenchCourse.units.length,64);assert.equal(frenchCourse.units.flatMap(u=>u.lessons).length,192);assert.equal(frenchCourse.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).length,2496);
assert.equal(createPlacement(frenchCourse,'C2').questions.length,9);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');assert.match(sw,/v676-natural/);assert.match(sw,/contrast-readings\.js/);assert.doesNotMatch(sw,/clients\.claim\(|addEventListener\('install'[^\n]*skipWaiting\(/);
console.log('PASS: 6 paired texts, 18 new cross-source questions, grounded citations, written evidence and backup; English/FR unchanged.');
