import assert from 'node:assert/strict';
import fs from 'node:fs';
import {english,allLessons} from '../src/data.js';
import {newIndependentUnitIds,newIndependentScenarios} from '../src/independent-complete.js';
import {unitTestQuestions,scoreUnitTest,displayChoices} from '../src/learning.js';
import {assessmentReviewPlan} from '../src/assessment-feedback.js';
import {blank,mergeProgress,completedMap,sanitizeState} from '../src/store.js';

// Recorte apenas da lição original: novo teste verifica o banco composto completo.
const legacyUnit=(u)=>{const lessons=u.lessons.filter(l=>!l.id.startsWith('lab-')&&!l.id.startsWith('applied-')&&!l.id.startsWith('mastery-')&&!l.id.startsWith('context-')&&!l.id.startsWith('capstone-'));const originalIds=new Set(lessons.map(l=>l.id));return {...u,lessons,independentAssessment:{...u.independentAssessment,skip:u.independentAssessment.skip.filter(q=>originalIds.has(q.lessonId)),placement:u.independentAssessment.placement.filter(q=>originalIds.has(q.lessonId))}};};
assert.equal(newIndependentUnitIds.length,28);
assert.equal(newIndependentScenarios.length,40);
assert.equal(english.units.length,87);
assert.equal(allLessons(english).length,192);
assert.equal(allLessons(english).reduce((sum,l)=>sum+l.exercises.length,0),2295);
assert.equal(english.units.filter(u=>u.independentAssessment?.skip).length,87);
const allIds=new Set(),passages=new Set(),dialogs=new Set();let count=0;
for(const id of newIndependentUnitIds){
 const source=english.units.find(u=>u.id===id);assert.ok(source);const unit=legacyUnit(source);
 const skip=unitTestQuestions(unit,'skip'),placement=unitTestQuestions(unit,'placement');
 assert.equal(skip.length,4*unit.lessons.length,id);
 assert.equal(placement.length,2*unit.lessons.length,id);
 for(const lesson of unit.lessons){
  const qs=skip.filter(q=>q.lessonId===lesson.id),ps=placement.filter(q=>q.lessonId===lesson.id);
  assert.deepEqual(qs.map(q=>q.type),['read','dialogue','read','dialogue']);
  assert.deepEqual(ps.map(q=>q.type),['read','dialogue']);
  for(const q of qs){
   assert.ok(!allIds.has(q.id),'ID duplicado '+q.id);allIds.add(q.id);
   assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);
   assert.ok(q.choices.includes(q.answer));
   assert.ok(q.prompt.length>15);
   assert.deepEqual(displayChoices(q),displayChoices(q));
   assert.ok(!lesson.exercises.some(other=>other.id===q.id),'Questão de treino reutilizada');
   if(q.type==='read'){
    assert.ok(q.passage.length>=100);passages.add(q.passage);
    assert.ok(!lesson.exercises.some(other=>other.passage===q.passage),'Passagem da prática reutilizada');
   }else{
    assert.ok(q.turns.length>=3);let transcript=q.turns.map(x=>x.speaker+': '+x.text).join(' ');dialogs.add(transcript);
    assert.ok(!lesson.exercises.some(other=>JSON.stringify(other.turns)===JSON.stringify(q.turns)),'Diálogo da prática reutilizado');
   }
   count++;
  }
 }
 assert.ok(scoreUnitTest(unit,skip.map(q=>({questionId:q.id,correct:true})),'skip').pass,'Nota máxima '+id);
 assert.ok(!scoreUnitTest(unit,skip.map(q=>({questionId:q.id,correct:false})),'skip').pass,'Nota zero '+id);
 assert.ok(scoreUnitTest(unit,placement.map(q=>({questionId:q.id,correct:true})),'placement').pass,'Nivelamento '+id);
 const wrong=skip.map((q,i)=>({questionId:q.id,correct:i%4!==0}));
 const plan=assessmentReviewPlan(unit,skip,wrong);assert.ok(plan.length>0,'Plano de revisão '+id);
 assert.ok(plan.every(row=>unit.lessons.some(l=>l.id===row.lessonId)));
}
assert.equal(count,160);
assert.equal(passages.size,40);assert.equal(dialogs.size,40);
const prog=blank();const u=english.units.find(x=>x.id==='u13');
prog.waivers.push({courseId:english.id,unitId:u.id,lessonIds:u.lessons.map(l=>l.id),kind:'skip',score:91,timestamp:1000});
assert.equal(completedMap([],english.id,prog.waivers).size,3);
assert.equal(completedMap([],english.id,sanitizeState(mergeProgress(blank(),prog)).waivers).size,3);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r506/);assert.match(sw,/en-pt-a1-a1\.json/);
console.log(`PASS: ${newIndependentUnitIds.length} unidades inéditas, ${newIndependentScenarios.length} cenários de leitura e escuta, ${count} questões, revisão, progresso e PWA.`);
