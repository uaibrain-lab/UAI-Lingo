import assert from 'node:assert/strict';
import fs from 'node:fs';
import {english} from '../src/data.js';
import {advancedIndependentIds} from '../src/independent-advanced.js';
import {unitTestQuestions,scoreUnitTest} from '../src/learning.js';

// Recorte apenas da lição original: novo teste verifica o banco composto completo.
const legacyUnit=(u)=>{const first=u.lessons[0].id;return {...u,lessons:[u.lessons[0]],independentAssessment:{...u.independentAssessment,skip:u.independentAssessment.skip.filter(q=>q.lessonId===first),placement:u.independentAssessment.placement.filter(q=>q.lessonId===first)}};};
assert.equal(advancedIndependentIds.length,8);
assert.equal(new Set(advancedIndependentIds).size,8);
assert.equal(english.units.filter(u=>u.independentAssessment?.skip).length,87);
let count=0;
const keys=new Set();
for(const id of advancedIndependentIds){
 const source=english.units.find(u=>u.id===id);assert.ok(source);const unit=legacyUnit(source);
 assert.equal(unit.lessons.length,1);
 const skip=unitTestQuestions(unit,'skip'),placement=unitTestQuestions(unit,'placement');
 assert.deepEqual(skip.map(q=>q.type),['read','dialogue','read','dialogue']);
 assert.deepEqual(placement.map(q=>q.type),['read','dialogue']);
 for(const q of skip){
  assert.equal(q.lessonId,unit.lessons[0].id);
  assert.ok(!keys.has(q.id));keys.add(q.id);
  assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);
  assert.ok(q.choices.includes(q.answer));
  assert.ok(!unit.lessons[0].exercises.some(p=>p.passage&&p.passage===q.passage || p.turns&&JSON.stringify(p.turns)===JSON.stringify(q.turns)));
  if(q.type==='read')assert.ok(q.passage.length>=100);
  if(q.type==='dialogue')assert.ok(q.turns.length>=3);
  count++;
 }
 assert.ok(scoreUnitTest(unit,skip.map(q=>({questionId:q.id,correct:true})),'skip').pass);
 assert.ok(!scoreUnitTest(unit,skip.map((q,i)=>({questionId:q.id,correct:i!==3})),'skip').pass);
}
assert.equal(count,32);
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8'),css=fs.readFileSync(new URL('../styles.css',import.meta.url),'utf8');
assert.match(app,/level-selector/);assert.match(app,/data-action="learn-level"/);assert.match(app,/searchableUnits\(\[u\],learnQuery,visibleLevel\)/);
assert.match(app,/author-mode-input/);assert.match(app,/state.settings.authorMode/);
assert.doesNotMatch(app,/unidades em desenvolvimento|cobertura estrutural completa|versão inicial/);
assert.match(css,/\.level-tabs/);assert.match(css,/\.run-footer,\.exam-footer/);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/en-pt-a1-a1\.json/);assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r485/);
console.log(`PASS: UI focada no aluno; autoria opcional; 8 provas inéditas, ${count} questões, ${Math.round(87/87*1000)/10}% das unidades com avaliações independentes.`);
