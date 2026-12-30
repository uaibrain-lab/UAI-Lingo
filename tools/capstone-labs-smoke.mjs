import assert from 'node:assert/strict';
import fs from 'node:fs';
import {english,allLessons,validateCourse} from '../src/data.js';
import {capstoneLabUnitIds,capstoneLabContent} from '../src/capstone-labs.js';
import {unitTestQuestions,scoreUnitTest,displayChoices} from '../src/learning.js';
import {blank,mergeProgress,sanitizeState,completedMap} from '../src/store.js';
import {assessmentReviewPlan} from '../src/assessment-feedback.js';

const ids=['u50','u51','u67','u53','u56','u71','u72','u57','u60','u77','u80','u81','u61','u62','u82','u83','u86'];
assert.deepEqual(capstoneLabUnitIds,ids);
assert.equal(english.units.length,87);
assert.equal(allLessons(english).length,192);
assert.equal(allLessons(english).reduce((n,l)=>n+l.exercises.length,0),2295);
assert.ok(english.units.every(u=>u.lessons.length>=2));
assert.equal(validateCourse(english,{maxBytes:4_000_000}),english);
assert.deepEqual(Object.fromEntries(['A1','A2','B1','B2','C1','C2'].map(level=>[level,english.units.filter(u=>u.level===level).length])),{A1:16,A2:15,B1:14,B2:14,C1:14,C2:14});
const allIds=new Set();
for(const unit of english.units){
  const practice =unit.lessons.flatMap(ls=>ls.exercises);
  const skip=unitTestQuestions(unit,'skip'),place=unitTestQuestions(unit,'placement');
  assert.equal(skip.length,4*unit.lessons.length,`${unit.id} skip`);
  assert.equal(place.length,2*unit.lessons.length,`${unit.id} placement`);
  for(const q of [...practice,...skip]){
    assert.ok(!allIds.has(q.id),`ID reutilizado: ${q.id}`);allIds.add(q.id);
    if(q.type==='read'||q.type==='dialogue'||q.type==='choice'||q.type==='listen'){
      assert.ok(q.choices.includes(q.answer),`Gabarito ausente: ${q.id}`);
      assert.equal(new Set(q.choices).size,q.choices.length,`Opções duplicadas: ${q.id}`);
      assert.deepEqual(displayChoices(q),displayChoices(q));
    }
  }
  for(const q of skip){
    const ls=unit.lessons.find(l=>l.id===q.lessonId);
    assert.ok(ls,`Lição associada inexistente: ${q.id}`);
    assert.ok(!ls.exercises.some(p=>p.id===q.id),`Prova reciclou questão de treino: ${q.id}`);
    if(q.type==='read')assert.ok(!ls.exercises.some(p=>p.passage===q.passage),`Prova reciclou texto: ${q.id}`);
    if(q.type==='dialogue')assert.ok(!ls.exercises.some(p=>p.turns&&JSON.stringify(p.turns)===JSON.stringify(q.turns)),`Prova reciclou diálogo: ${q.id}`);
  }
}
let practice=0,exam=0;
for(const id of ids){
 const unit=english.units.find(u=>u.id===id),s=capstoneLabContent.find(s=>s.id===id);
 assert.ok(unit&&s);
 assert.equal(unit.lessons.length,2,`${id} duas aulas`);
 const lesson=unit.lessons.find(l=>l.id===`capstone-${id}`);
 assert.ok(lesson,`${id} aula nova ausente`);
 assert.equal(lesson.exercises.filter(e=>!e.natural).length,7);practice+=7;
 assert.ok(lesson.theory.rule.length>=100);
 assert.ok(lesson.theory.practice.length>=85);
 assert.equal(lesson.theory.examples.length>=5,true);
 assert.equal(lesson.exercises.filter(q=>q.type==='read').length,2);
 assert.equal(lesson.exercises.filter(q=>q.type==='dialogue').length,2);
 const skip=unitTestQuestions(unit,'skip'),place=unitTestQuestions(unit,'placement');
 const qs=skip.filter(q=>q.lessonId===lesson.id),ps=place.filter(q=>q.lessonId===lesson.id);
 assert.deepEqual(qs.map(q=>q.type),['read','dialogue','read','dialogue']);exam+=qs.length;
 assert.deepEqual(ps.map(q=>q.type),['read','dialogue']);
 assert.equal(qs[0].passage,s.examPassage);
 assert.deepEqual(qs[1].turns,s.examTurns.map(([speaker,text])=>({speaker,text})));
 assert.ok(!lesson.exercises.some(q=>q.passage===s.examPassage));
 assert.ok(!lesson.exercises.some(q=>q.turns&&JSON.stringify(q.turns)===JSON.stringify(qs[1].turns)));
 assert.ok(scoreUnitTest(unit,skip.map(q=>({questionId:q.id,correct:true})),'skip').pass);
 assert.ok(!scoreUnitTest(unit,skip.map(q=>({questionId:q.id,correct:false})),'skip').pass);
 assert.ok(scoreUnitTest(unit,place.map(q=>({questionId:q.id,correct:true})),'placement').pass);
 const wrong=skip.map((q,i)=>({questionId:q.id,correct:i%4!==0}));
 assert.ok(assessmentReviewPlan(unit,skip,wrong).length>0);
 const prev=blank();prev.waivers.push({courseId:english.id,unitId:id,lessonIds:[unit.lessons[0].id],kind:'skip',score:93,timestamp:42});
 const merged=sanitizeState(mergeProgress(blank(),prev));
 const done=completedMap([],english.id,merged.waivers,merged.mastery);
 assert.ok(done.has(unit.lessons[0].id),`Perdeu progresso: ${id}`);
 assert.ok(!done.has(lesson.id),`Concluiu sem estudar: ${id}`);
}
assert.equal(practice,119);assert.equal(exam,68);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r490/);
assert.match(sw,/en-pt-a1-a1\.json/);
console.log(`PASS: ${ids.length} oficinas, ${practice} práticas, ${exam} itens de prova inéditos; 87/87 com ≥2 aulas, integridade e progresso legado.`);
