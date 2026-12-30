import assert from 'node:assert/strict';
import fs from 'node:fs';
import {english,allLessons,validateCourse} from '../src/data.js';
import {contextLabUnitIds,contextLabContent} from '../src/context-labs.js';
import {unitTestQuestions,scoreUnitTest,displayChoices} from '../src/learning.js';
import {blank,sanitizeState,mergeProgress,completedMap} from '../src/store.js';
import {assessmentReviewPlan} from '../src/assessment-feedback.js';

const expected=['u26','u27','u29','u31','u34','u41','u43','u44','u38','u46','u47','u48'];
assert.deepEqual(contextLabUnitIds,expected);
assert.equal(english.units.length,87);
assert.equal(allLessons(english).length,192);
assert.equal(allLessons(english).reduce((a,l)=>a+l.exercises.length,0),2295);
assert.equal(english.units.filter(u=>u.lessons.length>=2).length,87);
assert.equal(validateCourse(english,{maxBytes:4_000_000}),english);
const ids=new Set();
for(const unit of english.units){
 for(const ls of unit.lessons)for(const q of ls.exercises){assert.ok(!ids.has(q.id),`Duplicate practice ${q.id}`);ids.add(q.id);}
 for(const type of ['skip','placement']){
  const qs=unitTestQuestions(unit,type);assert.equal(qs.length,unit.lessons.length*(type==='skip'?4:2),`${unit.id} ${type}`);
  for(const q of qs){if(type==='skip'){assert.ok(!ids.has(q.id),`Duplicate assessment ${q.id}`);ids.add(q.id);}assert.ok(q.choices.includes(q.answer));assert.equal(new Set(q.choices).size,q.choices.length);assert.deepEqual(displayChoices(q),displayChoices(q));}
 }
}
let practice=0,exam=0;
for(const id of expected){
 const unit=english.units.find(u=>u.id===id), spec=contextLabContent.find(x=>x.id===id);
 assert.ok(unit&&spec);
 assert.equal(unit.lessons.length,2);
 const newLesson=unit.lessons.find(l=>l.id===`context-${id}`);
 assert.ok(newLesson);assert.equal(newLesson.exercises.filter(e=>!e.natural).length,7);
 assert.equal(newLesson.theory.examples.length>=5,true);
 assert.ok(newLesson.theory.rule.length>=100);
 assert.ok(newLesson.theory.practice.length>=65);
 assert.equal(newLesson.exercises.filter(q=>q.type==='read').length,2);
 assert.equal(newLesson.exercises.filter(q=>q.type==='dialogue').length,2);
 const skip=unitTestQuestions(unit,'skip'),placement=unitTestQuestions(unit,'placement');
 const newQs=skip.filter(q=>q.lessonId===newLesson.id),placementQs=placement.filter(q=>q.lessonId===newLesson.id);
 assert.deepEqual(newQs.map(q=>q.type),['read','dialogue','read','dialogue']);
 assert.deepEqual(placementQs.map(q=>q.type),['read','dialogue']);
 for(const q of newQs){
  assert.equal(q.choices.length,3);
  assert.ok(q.type==='read' ? q.passage===spec.examPassage : JSON.stringify(q.turns)===JSON.stringify(spec.examTurns.map(([speaker,text])=>({speaker,text}))));
  assert.ok(q.type==='read' ? !newLesson.exercises.some(x=>x.passage===q.passage) : !newLesson.exercises.some(x=>JSON.stringify(x.turns)===JSON.stringify(q.turns)),`Practice reused in exam ${id}`);
 }
 assert.equal(scoreUnitTest(unit,skip.map(q=>({questionId:q.id,correct:true})),'skip').pass,true);
 assert.equal(scoreUnitTest(unit,skip.map(q=>({questionId:q.id,correct:false})),'skip').pass,false);
 assert.equal(scoreUnitTest(unit,placement.map(q=>({questionId:q.id,correct:true})),'placement').pass,true);
 assert.ok(assessmentReviewPlan(unit,skip,skip.map((q,i)=>({questionId:q.id,correct:i%3!==0}))).length>0);
 const old=blank();old.waivers.push({courseId:english.id,unitId:id,lessonIds:[unit.lessons[0].id],kind:'skip',score:100,timestamp:42});
 const restored=sanitizeState(mergeProgress(blank(),old));const comp=completedMap([],english.id,restored.waivers);
 assert.ok(comp.has(unit.lessons[0].id));assert.ok(!comp.has(newLesson.id));
 practice+=newLesson.exercises.filter(e=>!e.natural).length;exam+=newQs.length;
}
assert.equal(practice,84);assert.equal(exam,48);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r490/);assert.match(sw,/en-pt-a1-a1\.json/);
console.log(`PASS: ${expected.length} oficinas, ${practice} atividades, ${exam} questões independentes, 87/87 unidades com pelo menos duas aulas e compatibilidade do progresso.`);
