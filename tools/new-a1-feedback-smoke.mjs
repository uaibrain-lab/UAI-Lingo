import assert from 'node:assert/strict';
import fs from 'node:fs';
import {english} from '../src/data.js';
import {independentA1NextIds} from '../src/independent-a1-next.js';
import {unitTestQuestions,scoreUnitTest} from '../src/learning.js';
import {assessmentReviewPlan} from '../src/assessment-feedback.js';

assert.deepEqual(independentA1NextIds,['u7','u8','u9','u10','u11','u12']);
assert.equal(english.units.filter(u=>u.independentAssessment?.skip).length,87);
const allIds=new Set(),passages=new Set(),dialogues=new Set();let count=0;
for(const id of independentA1NextIds){
 const u=english.units.find(x=>x.id===id);assert.equal(u.lessons.length,3);
 const skip=unitTestQuestions(u,'skip'),placement=unitTestQuestions(u,'placement');
 assert.equal(skip.length,12);assert.equal(placement.length,6);
 for(const lesson of u.lessons){
  const quiz=skip.filter(q=>q.lessonId===lesson.id);
  assert.deepEqual(quiz.map(q=>q.type),['read','dialogue','read','dialogue']);
  assert.equal(placement.filter(q=>q.lessonId===lesson.id).length,2);
  for(const q of quiz){
   assert.ok(!allIds.has(q.id),`duplicate ${q.id}`);allIds.add(q.id);
   assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);
   assert.equal(q.choices[0],q.answer);
   assert.ok(!lesson.exercises.some(other=>other.id===q.id||q.passage&&other.passage===q.passage||q.turns&&JSON.stringify(other.turns)===JSON.stringify(q.turns)));
   if(q.type==='read'){assert.ok(q.passage.length>=100);passages.add(q.passage);}else {assert.ok(q.turns.length>=3);dialogues.add(JSON.stringify(q.turns));}
   count++;
  }
 }
 assert.ok(scoreUnitTest(u,skip.map(q=>({questionId:q.id,correct:true})),'skip').pass);
 assert.ok(!scoreUnitTest(u,skip.map((q,i)=>({questionId:q.id,correct:i%4!==0})),'skip').pass);
 const answers=skip.map((q,i)=>({questionId:q.id,correct:![0,1,4].includes(i),response:i===0?'Resposta de teste':q.answer}));
 const plan=assessmentReviewPlan(u,skip,answers);assert.ok(plan.length>=1&&plan.length<=3);
 assert.equal(plan[0].lessonId,u.lessons[0].id);
 assert.equal(plan[0].wrong,2);assert.ok(plan[0].skill&&plan[0].advice.length>20);
 assert.equal(assessmentReviewPlan(u,skip,skip.map(()=>({correct:true}))).length,0);
}
assert.equal(count,72);assert.equal(passages.size,18);assert.equal(dialogues.size,18);
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(app,/assessmentReviewPlan\(unit,exam\.questions,exam\.answers\)/);
assert.match(app,/Seu próximo passo/);assert.match(app,/Como revisar:/);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r485/);assert.match(sw,/en-pt-a1-a1\.json/);assert.match(sw,/assessment-feedback\.js/);
console.log(`PASS: ${independentA1NextIds.length} novas unidades, ${count} questões, 18 textos inéditos, 18 diálogos, plano de revisão e PWA.`);
