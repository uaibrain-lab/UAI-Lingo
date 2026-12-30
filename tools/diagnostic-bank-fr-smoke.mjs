import assert from 'node:assert/strict';
import fs from 'node:fs';
import {frenchPreview as french,allLessons} from '../src/data.js';
import {DIAGNOSTIC_BANKS,FULL_SKILLS,diagnosticItemById} from '../src/diagnostic-bank.js';
import {createPlacement,gradePlacement} from '../src/placement.js';
import {unitTestQuestions,displayChoices} from '../src/learning.js';

// Diagnóstico de francês: mesmo formato do inglês, com 72 questões próprias.
const bank=DIAGNOSTIC_BANKS['fr-pt-a1'];assert.ok(bank,'banco de francês registrado');
const lessonIds=new Set(allLessons(french).map(l=>l.id));
const unitByLesson=new Map(french.units.flatMap(u=>u.lessons.map(l=>[l.id,u])));
const ids=new Set();
const practice=new Set(french.units.flatMap(u=>[...u.lessons.flatMap(l=>(l.exercises||[]).map(q=>q.speech||q.passage||q.prompt)),...unitTestQuestions(u,'skip').map(q=>q.passage||q.prompt)]).filter(Boolean));
for(const level of ['A1','A2','B1','B2','C1','C2'])for(const skill of FULL_SKILLS){
 const list=bank[level][skill];assert.equal(list.length,5,`${level} ${skill}: cinco variações`);
 for(const q of list){
  assert.ok(q.id.startsWith('dx-fr-')&&!ids.has(q.id),q.id);ids.add(q.id);
  assert.ok(lessonIds.has(q.lessonId),`${q.id}: lição ${q.lessonId} existe`);
  const unit=unitByLesson.get(q.lessonId);assert.equal(unit.id,q.unitId,`${q.id}: unidade coerente`);assert.equal(unit.level,level,`${q.id}: nível coerente`);
  assert.equal(new Set(q.choices).size,4,`${q.id}: quatro alternativas distintas`);
  assert.ok(q.choices.includes(q.answer)&&q.tip.length>20&&q.prompt.length>8,q.id);
  if(q.type==='read')assert.ok(q.passage.length>=100,`${q.id}: texto suficiente`);
  if(q.type==='listen')assert.ok(q.speech.length>=20);
  assert.ok(!practice.has(q.speech||q.passage||q.prompt),`${q.id}: inédita`);
  assert.equal(diagnosticItemById('fr-pt-a1',q.id).assessmentLevel,level);
  assert.equal(diagnosticItemById('en-pt-a1',q.id),null,'bancos separados');
 }
}
assert.equal(ids.size,120);
const firstShown=[...ids].map(id=>diagnosticItemById('fr-pt-a1',id)).filter(q=>displayChoices(q)[0]===q.answer).length;
assert.ok(firstShown<50,`resposta certa aparece primeiro em ${firstShown} de 120`);
// Rápido e completo, como no inglês.
const seen=new Set();
for(const attempt of [0,1,2]){
 const d=createPlacement(french,'A1',{attempt});
 assert.equal(d.mode,'quick');assert.equal(d.questions.length,9);assert.deepEqual(d.levels,['A1','A2','B1']);
 for(const q of d.questions){assert.ok(!seen.has(q.id));seen.add(q.id);}
}
const full=createPlacement(french,'A1',{mode:'full'});
assert.equal(full.questions.length,24);assert.deepEqual(full.levels,['A1','A2','B1','B2','C1','C2']);
const beginner=gradePlacement(full,full.questions.map(q=>({questionId:q.id,correct:q.assessmentLevel==='A1'&&['estrutura','uso'].includes(q.skill)})),french);
assert.equal(beginner.recommendedLevel,'A1','quem acerta só metade do A1 começa no A1');
assert.equal(french.units[beginner.recommendedUnit].id,'a1-u1');
// A trilha do A1 da agenda continua igual.
assert.deepEqual(french.units.slice(0,15).map(u=>u.id),Array.from({length:15},(_,i)=>`a1-u${i+1}`));
assert.deepEqual(french.units[0].lessons.map(l=>l.title),['Bonjour !','Je m’appelle…','Les nombres']);
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.doesNotMatch(app,/french\?'Testar o A1 →'/,'o francês agora tem diagnóstico do A1 ao C2');
{const used=new Set();for(const attempt of [0,1,2,3,4])for(const q of createPlacement(french,'A1',{mode:'full',attempt}).questions){assert.ok(!used.has(q.id),`${q.id} repetida`);used.add(q.id);}assert.equal(used.size,120);}
console.log('PASS: diagnóstico de francês com 120 questões próprias (cinco completos sem repetir) (A1 a C2), modo rápido (9) e completo (24), separado do inglês e sem mexer na trilha do A1.');
