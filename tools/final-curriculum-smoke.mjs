import assert from 'node:assert/strict';
import {english,allLessons,validateCourse} from '../src/data.js';
import {finalEnglishUnits} from '../src/final-english-units.js';
import {unitTestQuestions,displayChoices,scoreUnitTest} from '../src/learning.js';
const expected={A1:16,A2:15,B1:14,B2:14,C1:14,C2:14},counts={};
for(const u of english.units)counts[u.level]=(counts[u.level]||0)+1;
assert.deepEqual(counts,expected);
assert.equal(english.units.length,87);
assert.equal(allLessons(english).length,192);
assert.equal(allLessons(english).reduce((n,l)=>n+l.exercises.length,0),2295);
assert.equal(finalEnglishUnits.length,23);
assert.deepEqual(finalEnglishUnits.map(u=>u.id),Array.from({length:23},(_,i)=>`u${i+65}`));
assert.equal(validateCourse(english,{maxBytes:4_000_000}),english);
const allIds=new Set(),correctPositions=[];
for(const u of finalEnglishUnits){
 assert.equal(u.lessons.length,1);
 const ls=u.lessons[0];
 for(const q of ls.exercises){assert.ok(!allIds.has(q.id));allIds.add(q.id);assert.ok(q.prompt.length>=15);}
 const read=ls.exercises.find(q=>q.type==='read');const listen=ls.exercises.find(q=>q.type==='dialogue');
 assert.ok(read.passage.length>150);
 assert.ok(listen.turns.length>=3);
 assert.ok(ls.theory.rule.length>=120);
 assert.ok(ls.theory.practice.length>=100);
 const placement=unitTestQuestions(u,'placement'),skip=unitTestQuestions(u,'skip');
 assert.equal(placement.length,2);assert.equal(skip.length,4);
 assert.deepEqual(placement.map(x=>x.type),['read','dialogue']);
 assert.deepEqual(skip.map(x=>x.type),['read','dialogue','read','dialogue']);
 assert.ok(skip.every(q=>!ls.exercises.some(t=>t.id===q.id)),'avaliações inéditas não estão nos exercícios');
 assert.ok(skip.filter(q=>q.type==='read').every(q=>q.passage!==read.passage));
 assert.ok(skip.filter(q=>q.type==='dialogue').every(q=>q.turns.map(t=>t.text).join('|')!==listen.turns.map(t=>t.text).join('|')));
 for(const q of skip){
  assert.ok(!allIds.has(q.id));allIds.add(q.id);
  assert.equal(q.choices.length,new Set(q.choices).size);
  assert.ok(q.choices.includes(q.answer));
  assert.deepEqual(displayChoices(q),displayChoices(q),'opções estáveis entre renders');
  assert.deepEqual([...displayChoices(q)].sort(),[...q.choices].sort(),'embaralhamento não altera dados');
  correctPositions.push(displayChoices(q).indexOf(q.answer));
 }
 assert.equal(scoreUnitTest(u,skip.map(q=>({questionId:q.id,correct:true})),'skip').pass,true);
 assert.equal(scoreUnitTest(u,skip.map((q,i)=>({questionId:q.id,correct:i!==0})),'skip').pass,false);
 assert.equal(scoreUnitTest(u,placement.map(q=>({questionId:q.id,correct:true})),'placement').pass,true);
}
assert.ok(new Set(correctPositions).size>=3,'a resposta correta não fica sempre na mesma posição');
const earliest=english.units.find(u=>u.id==='u1');assert.equal(earliest.lessons[0].id,'hello','IDs legados preservados');
const oldEnd=english.units.find(u=>u.id==='u64');assert.ok(oldEnd,'unidades legadas preservadas');
console.log(`PASS: cobertura ${english.units.length}/87, ${finalEnglishUnits.length} unidades novas, provas inéditas, embaralhamento e legado intacto.`);
