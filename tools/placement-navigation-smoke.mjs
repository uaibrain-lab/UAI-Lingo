import {courseManifest} from '../src/course-manifest.js';
import assert from 'node:assert/strict';
import {english,allLessons} from '../src/data.js';
import {createPlacement,gradePlacement,placementLessonAllowed,recommendedUnitIndex} from '../src/placement.js';
import {completedMap,blank,sanitizeState} from '../src/store.js';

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
// Unidades inseridas depois: nivelamento antigo continua no mesmo lugar e nada volta a trancar.
const fr=courseManifest.courses['fr-pt-a1'],frList=fr.units.flatMap(u=>u.lessons),a2=fr.units.findIndex(u=>u.id==='a2-u1');
assert.equal(recommendedUnitIndex(fr.units,{choice:'placement',recommendedUnit:6}),a2,'registro antigo ainda aponta para o A2');
assert.equal(recommendedUnitIndex(fr.units,{choice:'placement',recommendedUnit:a2,recommendedUnitId:'a2-u1'}),a2);
assert.equal(recommendedUnitIndex(fr.units,{choice:'zero'}),0);
const oldA1=new Set(fr.units.filter(u=>u.level==='A1'&&!u.added).flatMap(u=>u.lessons.map(l=>l.id)));
assert.ok(placementLessonAllowed(frList,fr.units[a2].lessons[0].id,oldA1,fr.units,0),'A2 segue aberto para quem terminou o A1 anterior');
const added=fr.units.find(u=>u.added);
assert.ok(placementLessonAllowed(frList,added.lessons[0].id,oldA1,fr.units,0),'unidade nova disponível');
assert.ok(!placementLessonAllowed(frList,added.lessons[1].id,oldA1,fr.units,0));
assert.ok(placementLessonAllowed(frList,'a2-pc-etre',new Set(['a2-pc-etre']),fr.units,0),'lição concluída pode ser refeita');
console.log('PASS: diagnóstico por autoavaliação A1–C2, 9 questões, recomendação, saltos sem domínio fictício e progresso antigo.');
