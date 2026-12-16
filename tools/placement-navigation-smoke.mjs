import assert from 'node:assert/strict';
import {english,allLessons} from '../data.js';
import {createPlacement,gradePlacement,placementLessonAllowed} from '../placement.js';
import {completedMap,blank,sanitizeState} from '../store.js';

for(const selected of ['A1','A2','B1','B2','C1','C2']){
 const diagnostic=createPlacement(english,selected);
 assert.equal(diagnostic.questions.length,9,'nove questões no diagnóstico, sem bloco por unidade');
 assert.equal(new Set(diagnostic.questions.map(q=>q.id)).size,9);
 assert.equal(diagnostic.levels.length,3);
 for(const level of diagnostic.levels){
  const qs=diagnostic.questions.filter(q=>q.assessmentLevel===level);
  assert.equal(qs.length,3);
  assert.ok(new Set(qs.map(q=>q.unitId)).size>=2,'usar amostra de diferentes unidades');
 }
 const correct=diagnostic.questions.map(q=>({questionId:q.id,correct:true}));
 const perfect=gradePlacement(diagnostic,correct,english);
 assert.equal(perfect.total,9);
 assert.equal(perfect.recommendedLevel,diagnostic.levels[2]);
 const bad=gradePlacement(diagnostic,correct.map(a=>({...a,correct:false})),english);
 assert.equal(bad.recommendedLevel,diagnostic.levels[0]);
 const partial=gradePlacement(diagnostic,correct.map((a,i)=>({...a,correct:i<3})),english);
 assert.equal(partial.recommendedLevel,diagnostic.levels[1]);
}
const unit=english.units.find(u=>u.id==='u65');
assert.ok(unit.lessons.length>=2);
const oldLesson=unit.lessons[0],newLesson=unit.lessons[1];
const waivers=[{courseId:english.id,unitId:unit.id,lessonIds:[oldLesson.id],timestamp:12,kind:'skip',score:100}];
const learned=completedMap([],english.id,waivers,{},english.units);
assert.ok(learned.has(oldLesson.id));
assert.ok(!learned.has(newLesson.id),'não concluir automaticamente conteúdo novo');
const list=allLessons(english);
assert.ok(placementLessonAllowed(list,newLesson.id,learned,english.units,0,waivers,english.id),'acesso mantido com dispensa antiga');
const c2=english.units.findIndex(u=>u.level==='C2');
const initial=blank();initial.courseOnboarding[english.id]={choice:'placement',recommendedUnit:c2,selfRated:'C2',diagnosticScore:80};
const saved=sanitizeState(initial);
assert.equal(saved.courseOnboarding[english.id].recommendedUnit,c2);
assert.equal(completedMap(saved.sessions,english.id,saved.waivers).size,0,'nivelamento não dá aprovação automática');
assert.ok(placementLessonAllowed(list,english.units[c2].lessons[0].id,new Set(),english.units,c2),'iniciar no nível recomendado');
console.log('PASS: diagnóstico por autoavaliação A1–C2, 9 questões, recomendação, saltos sem domínio fictício e progresso antigo.');
