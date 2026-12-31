import assert from 'node:assert/strict';
import fs from 'node:fs';
import {english,allLessons,validateCourse} from '../src/data.js';
import {masteryLabUnitIds,masteryLabContent} from '../src/mastery-labs.js';
import {unitTestQuestions,scoreUnitTest,displayChoices} from '../src/learning.js';
import {blank,sanitizeState,mergeProgress,completedMap} from '../src/store.js';
import {assessmentReviewPlan} from '../src/assessment-feedback.js';

const expected=['u22','u25','u28','u33','u42','u52','u36','u54','u37','u58','u40','u63'];
assert.deepEqual(masteryLabUnitIds,expected);
assert.equal(english.units.length,87);
assert.equal(allLessons(english).length,192);
assert.equal(allLessons(english).reduce((sum,l)=>sum+l.exercises.length,0),2295);
assert.equal(english.units.filter(u=>u.lessons.length>=2).length,87);
assert.equal(validateCourse(english,{maxBytes:4_000_000}),english);
const allIds=new Set(),levels=new Set(),reviewed=new Set();
for(const unit of english.units){
 levels.add(unit.level);
 for(const lesson of unit.lessons)for(const q of lesson.exercises){
  assert.ok(!allIds.has(q.id),`ID de prática repetido: ${q.id}`);allIds.add(q.id);
 }
 const skip=unitTestQuestions(unit,'skip'),place=unitTestQuestions(unit,'placement');
 assert.equal(skip.length,unit.lessons.length*4,unit.id);
 assert.equal(place.length,unit.lessons.length*2,unit.id);
 for(const q of skip){
  assert.ok(!allIds.has(q.id),`ID de prova repetido: ${q.id}`);allIds.add(q.id);
  assert.ok(q.choices.includes(q.answer),`${unit.id}: resposta fora das alternativas`);
  assert.equal(new Set(q.choices).size,q.choices.length,`${unit.id}: alternativas duplicadas`);
  assert.deepEqual(displayChoices(q),displayChoices(q));
 }
}
assert.equal(levels.size,6);
let practice=0,examQuestions=0;
for(const id of expected){
 const unit=english.units.find(u=>u.id===id),lab=masteryLabContent.find(l=>l.id===id);
 assert.ok(unit&&lab);
 assert.equal(unit.lessons.length,2,`Não era unidade de uma aula: ${id}`);
 const lesson=unit.lessons.find(l=>l.id===`mastery-${id}`);
 assert.ok(lesson,`Oficina ausente: ${id}`);
 assert.equal(lesson.exercises.filter(e=>!e.natural).length,7);practice+=7;
 assert.equal(lesson.exercises.filter(q=>q.type==='read').length,2);
 assert.equal(lesson.exercises.filter(q=>q.type==='dialogue').length,2);
 assert.ok(lesson.theory.rule.length>100);
 assert.ok(lesson.theory.practice.length>65);
 assert.equal(lesson.theory.examples.length>=5,true);
 const qs=unitTestQuestions(unit,'skip').filter(q=>q.lessonId===lesson.id);
 const ps=unitTestQuestions(unit,'placement').filter(q=>q.lessonId===lesson.id);
 assert.deepEqual(qs.map(q=>q.type),['read','dialogue','read','dialogue']);
 assert.deepEqual(ps.map(q=>q.type),['read','dialogue']);
 assert.equal(qs.length,4);examQuestions+=4;
 for(const q of qs){
  assert.equal(q.choices.length,3);
  assert.ok(q.type==='read' ? q.passage===lab.examPassage : JSON.stringify(q.turns)===JSON.stringify(lab.examTurns.map(([speaker,text])=>({speaker,text}))));
  assert.ok(q.type==='read' ? !lesson.exercises.some(x=>x.passage===q.passage) : !lesson.exercises.some(x=>JSON.stringify(x.turns)===JSON.stringify(q.turns)),`Repetiu estímulo do treino: ${id}`);
 }
 const test=unitTestQuestions(unit,'skip'),allCorrect=test.map(q=>({questionId:q.id,correct:true}));
 assert.ok(scoreUnitTest(unit,allCorrect,'skip').pass,id);
 assert.ok(!scoreUnitTest(unit,test.map(q=>({questionId:q.id,correct:false})),'skip').pass,id);
 assert.ok(scoreUnitTest(unit,unitTestQuestions(unit,'placement').map(q=>({questionId:q.id,correct:true})),'placement').pass,id);
 const wrong=test.map((q,i)=>({questionId:q.id,correct:i%4!==0}));
 const plan=assessmentReviewPlan(unit,test,wrong);
 assert.ok(plan.length>0,id);reviewed.add(id);
 const legacy=blank();legacy.waivers.push({courseId:english.id,unitId:id,lessonIds:[unit.lessons[0].id],kind:'skip',score:90,timestamp:42});
 const restored=sanitizeState(mergeProgress(blank(),legacy));
 const completed=completedMap([],english.id,restored.waivers);
 assert.ok(completed.has(unit.lessons[0].id),`${id} perdeu conclusão antiga`);
 assert.ok(!completed.has(lesson.id),`${id} liberou aula nova indevidamente`);
}
assert.equal(practice,84);assert.equal(examQuestions,48);assert.equal(reviewed.size,12);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r533/);assert.match(sw,/en-pt-a1-a1\.json/);
const data=fs.readFileSync(new URL('../src/data-source.js',import.meta.url),'utf8');
assert.match(data,/applyMasteryLabs/);
console.log('PASS: 12 oficinas em A1–C2, 84 práticas, 48 questões inéditas, 6 níveis, bancos completos, gabaritos, revisão, offline e progresso legado.');
