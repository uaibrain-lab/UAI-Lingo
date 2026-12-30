import assert from 'node:assert/strict';
import fs from 'node:fs';
import {english,allLessons,validateCourse} from '../src/data.js';
import {appliedLabUnitIds} from '../src/applied-labs.js';
import {unitTestQuestions,scoreUnitTest,displayChoices} from '../src/learning.js';
import {blank,sanitizeState,completedMap,mergeProgress} from '../src/store.js';
import {assessmentReviewPlan} from '../src/assessment-feedback.js';

const expected=['u19','u21','u23','u24','u32','u49','u35','u55','u45','u59','u39','u64'];
assert.deepEqual(appliedLabUnitIds,expected);
assert.equal(english.units.length,87);
assert.equal(allLessons(english).length,192);
assert.equal(allLessons(english).reduce((sum,lesson)=>sum+lesson.exercises.length,0),2295);
assert.equal(validateCourse(english,{maxBytes:4_000_000}),english);
assert.equal(english.units.filter(u=>u.lessons.length>=2).length,87);
const allIds=new Set();for(const unit of english.units)for(const lesson of unit.lessons)for(const question of lesson.exercises){
 assert.ok(!allIds.has(question.id),`Pergunta duplicada ${question.id}`);allIds.add(question.id);
}
let practice=0,exams=0,reading=0,dialogs=0;
for(const id of expected){
 const unit=english.units.find(u=>u.id===id),lesson=unit.lessons.find(l=>l.id===`applied-${id}`);
 assert.ok(unit&&lesson,id);
 assert.equal(lesson.exercises.filter(e=>!e.natural).length,7);
 assert.equal(lesson.theory.examples.length>=5,true);
 assert.ok(lesson.theory.rule.length>95,id);
 assert.ok(lesson.theory.practice.length>65,id);
 const read=lesson.exercises.filter(q=>q.type==='read');
 const dialogue=lesson.exercises.filter(q=>q.type==='dialogue');
 assert.equal(read.length,2);assert.equal(dialogue.length,2);
 assert.ok(read.every(q=>q.passage.length>190));
 assert.ok(dialogue.every(q=>q.turns.length>=3));
 const skip=unitTestQuestions(unit,'skip'),placement=unitTestQuestions(unit,'placement');
 assert.equal(skip.length,unit.lessons.length*4,id);
 assert.equal(placement.length,unit.lessons.length*2,id);
 const qs=skip.filter(q=>q.lessonId===lesson.id),ps=placement.filter(q=>q.lessonId===lesson.id);
 assert.deepEqual(qs.map(q=>q.type),['read','read','dialogue','dialogue']);
 assert.deepEqual(ps.map(q=>q.type),['read','dialogue']);
 for(const q of qs){
  assert.ok(!allIds.has(q.id),`ID da prova repetido ${q.id}`);allIds.add(q.id);
  assert.ok(q.choices.includes(q.answer));assert.equal(q.choices.length,3);assert.equal(new Set(q.choices).size,3);
  assert.deepEqual(displayChoices(q),displayChoices(q));
  assert.ok(q.type==='read'?!read.some(p=>p.passage===q.passage):!dialogue.some(p=>JSON.stringify(p.turns)===JSON.stringify(q.turns)),`Material reciclado ${id}`);
  if(q.type==='read')reading++;else dialogs++;
  exams++;
 }
 assert.ok(scoreUnitTest(unit,skip.map(q=>({questionId:q.id,correct:true})),'skip').pass);
 assert.ok(!scoreUnitTest(unit,skip.map(q=>({questionId:q.id,correct:false})),'skip').pass);
 assert.ok(scoreUnitTest(unit,placement.map(q=>({questionId:q.id,correct:true})),'placement').pass);
 const wrong=skip.map((q,i)=>({questionId:q.id,correct:i%4!==0}));
 assert.ok(assessmentReviewPlan(unit,skip,wrong).length>0);
 practice+=lesson.exercises.filter(e=>!e.natural).length;
}
assert.equal(practice,84);assert.equal(exams,48);assert.equal(reading,24);assert.equal(dialogs,24);
const old=blank();const u=english.units.find(x=>x.id==='u19');old.waivers.push({courseId:english.id,unitId:'u19',lessonIds:['u19-fundamentos'],kind:'skip',score:93,timestamp:42});
let stored=sanitizeState(mergeProgress(blank(),old));
assert.deepEqual(stored.waivers[0].lessonIds,['u19-fundamentos']);
assert.ok(completedMap([],english.id,stored.waivers).has('u19-fundamentos'));
assert.ok(!completedMap([],english.id,stored.waivers).has('applied-u19'),'Novas lições não devem aparecer dominadas pela dispensa antiga');
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r485/);assert.match(sw,/en-pt-a1-a1\.json/);
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(app,/Ouvir devagar/);assert.match(app,/hear-dialogue-slow/);assert.match(app,/speakConversation\(currentQ\(\)\.turns,course\(\)\.locale,\.68\)/);
console.log(`PASS: ${expected.length} oficinas em seis níveis, ${practice} práticas, ${exams} questões inéditas, testes, PWA, escuta lenta e progresso legado.`);
