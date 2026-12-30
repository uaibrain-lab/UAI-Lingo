import assert from 'node:assert/strict';
import fs from 'node:fs';
import {english,allLessons} from '../src/data.js';
import {newLabUnitIds} from '../src/skill-labs.js';
import {writingRubric,wordCount,readChecklist} from '../src/writing-rubrics.js';
import {unitTestQuestions,scoreUnitTest} from '../src/learning.js';
import {blank,sanitizeState,completedMap} from '../src/store.js';
assert.deepEqual(newLabUnitIds,['u20','u30','u66','u68','u73','u74','u78','u85']);
assert.equal(english.units.length,87);
assert.equal(allLessons(english).length,192);
assert.equal(allLessons(english).reduce((total,l)=>total+l.exercises.length,0),2295);
const allQuestionIds=new Set();let examCount=0,practCount=0;
for(const unit of english.units){
 for(const lesson of unit.lessons){
  for(const q of lesson.exercises){assert.ok(!allQuestionIds.has(q.id),q.id);allQuestionIds.add(q.id);}
 }
}
for(const id of newLabUnitIds){
 const u=english.units.find(u=>u.id===id);assert.ok(u);
 const l=u.lessons.find(l=>l.id===`lab-${id}`);assert.ok(l);
 assert.equal(l.theory.examples.length>=5,true);
 assert.ok(l.theory.rule.length>=60);
 assert.ok(l.theory.practice.length>=50);
 assert.equal(l.exercises.filter(e=>!e.natural).length,7);practCount+=l.exercises.filter(e=>!e.natural).length;
 const practicalPassages=new Set(l.exercises.filter(q=>q.type==='read').map(q=>q.passage));
 const practicalDialogues=new Set(l.exercises.filter(q=>q.type==='dialogue').map(q=>JSON.stringify(q.turns)));
 assert.equal(practicalPassages.size,1);assert.equal(practicalDialogues.size,1);
 const skip=unitTestQuestions(u,'skip'),placement=unitTestQuestions(u,'placement');
 assert.equal(skip.length,u.lessons.length*4);assert.equal(placement.length,u.lessons.length*2);
 const newSkip=skip.filter(q=>q.lessonId===l.id),newPlacement=placement.filter(q=>q.lessonId===l.id);
 assert.deepEqual(newSkip.map(q=>q.type),['read','read','dialogue','dialogue']);
 assert.deepEqual(newPlacement.map(q=>q.type),['read','dialogue']);
 for(const q of newSkip){
  assert.ok(!allQuestionIds.has(q.id),'ID de exame duplicado '+q.id);allQuestionIds.add(q.id);
  assert.ok(q.prompt.length>14);assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);
  assert.ok(q.choices.includes(q.answer));
  if(q.type==='read'){assert.ok(q.passage.length>=100);assert.ok(!practicalPassages.has(q.passage));}
  else {assert.ok(q.turns.length>=3);assert.ok(!practicalDialogues.has(JSON.stringify(q.turns)));}
  examCount++;
 }
 assert.ok(scoreUnitTest(u,skip.map(q=>({questionId:q.id,correct:true})),'skip').pass);
 assert.ok(!scoreUnitTest(u,skip.map(q=>({questionId:q.id,correct:false})),'skip').pass);
 assert.ok(scoreUnitTest(u,placement.map(q=>({questionId:q.id,correct:true})),'placement').pass);
}
assert.equal(examCount,32);assert.equal(practCount,56);
for(const l of ['A1','A2','B1','B2','C1','C2']){
 const r=writingRubric(l);assert.equal(r.length,4);assert.ok(r.every(x=>x.length>24));
 assert.deepEqual(readChecklist('[true,false,true,false]',l),[true,false,true,false]);
 assert.deepEqual(readChecklist('{bad json',l),[false,false,false,false]);
}
assert.equal(wordCount('I have two ideas.'),4);
assert.equal(wordCount('  '),0);
const old=blank();old.waivers.push({courseId:english.id,unitId:'u20',lessonIds:['u20-trajetos'],kind:'skip',score:95,timestamp:1});
const migrated=sanitizeState(old);assert.equal(migrated.waivers[0].lessonIds.length,1);
const cache=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');assert.match(cache,/uaibrain-linguas-v676-natural-20261226-r513/);assert.match(cache,/en-pt-a1-a1\.json/);assert.match(cache,/writing-rubrics\.js/);
console.log(`PASS: ${newLabUnitIds.length} oficinas, ${practCount} atividades, ${examCount} itens de prova inéditos, 6 rubricas, progresso e cache.`);
