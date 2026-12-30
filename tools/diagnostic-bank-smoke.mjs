import assert from 'node:assert/strict';
import fs from 'node:fs';
import {english,allLessons} from '../src/data.js';
import {DIAGNOSTIC_BANKS,FULL_SKILLS,diagnosticItemById} from '../src/diagnostic-bank.js';
import {createPlacement,gradePlacement} from '../src/placement.js';
import {unitTestQuestions,displayChoices} from '../src/learning.js';

const bank=DIAGNOSTIC_BANKS['en-pt-a1'];
const lessonIds=new Set(allLessons(english).map(l=>l.id));
const unitByLesson=new Map(english.units.flatMap(u=>u.lessons.map(l=>[l.id,u])));
const ids=new Set();
// Nada do diagnóstico pode repetir o texto da prática nem dos supertestes.
const practice=new Set(english.units.flatMap(u=>[...u.lessons.flatMap(l=>(l.exercises||[]).map(q=>q.speech||q.passage||q.prompt)),...unitTestQuestions(u,'skip').map(q=>q.passage||q.prompt)]).filter(Boolean));
for(const level of ['A1','A2','B1','B2','C1','C2'])for(const skill of FULL_SKILLS){
 const list=bank[level][skill];assert.equal(list.length,5,`${level} ${skill}: cinco variações`);
 for(const q of list){
  assert.ok(!ids.has(q.id),q.id);ids.add(q.id);
  assert.ok(lessonIds.has(q.lessonId),`${q.id}: lição ${q.lessonId} existe`);
  const unit=unitByLesson.get(q.lessonId);assert.equal(unit.id,q.unitId,`${q.id}: unidade coerente`);assert.equal(unit.level,level,`${q.id}: nível coerente`);
  assert.equal(new Set(q.choices).size,4,`${q.id}: quatro alternativas distintas`);
  assert.ok(q.choices.includes(q.answer)&&q.tip.length>20&&q.prompt.length>8);
  if(q.type==='read')assert.ok(q.passage.length>=100,`${q.id}: texto suficiente`);
  if(q.type==='listen')assert.ok(q.speech.length>=20);
  assert.ok(!practice.has(q.speech||q.passage||q.prompt),`${q.id}: inédita`);
  assert.equal(diagnosticItemById('en-pt-a1',q.id).assessmentLevel,level);
 }
}
assert.equal(ids.size,120);
// A resposta certa não pode ser sempre a primeira alternativa exibida.
const firstShown=[...ids].map(id=>diagnosticItemById('en-pt-a1',id)).filter(q=>displayChoices(q)[0]===q.answer).length;
assert.ok(firstShown<50,`resposta certa aparece primeiro em ${firstShown} de 120`);

// Rápido: 9 questões, três faixas, estrutura + escuta + leitura, e muda a cada tentativa.
const seen=new Set();
for(const attempt of [0,1,2]){
 const d=createPlacement(english,'A2',{attempt});
 assert.equal(d.mode,'quick');assert.equal(d.questions.length,9);assert.deepEqual(d.levels,['A1','A2','B1']);
 for(const level of d.levels){const qs=d.questions.filter(q=>q.assessmentLevel===level);assert.deepEqual(qs.map(q=>q.skill),['estrutura','escuta','leitura']);assert.ok(new Set(qs.map(q=>q.unitId)).size>=2);}
 assert.ok(d.questions.some(q=>q.type==='listen'));
 for(const q of d.questions){assert.ok(!seen.has(q.id),'tentativas diferentes não repetem questões');seen.add(q.id);}
}
// Cinco diagnósticos completos seguidos não repetem nenhuma questão.
{const used=new Set();for(const attempt of [0,1,2,3,4])for(const q of createPlacement(english,'A1',{mode:'full',attempt}).questions){assert.ok(!used.has(q.id),`${q.id} repetida na tentativa ${attempt}`);used.add(q.id);}assert.equal(used.size,120);}
// Completo: 24 questões, quatro habilidades em todos os níveis.
const full=createPlacement(english,'A1',{mode:'full'});
assert.equal(full.questions.length,24);assert.deepEqual(full.levels,['A1','A2','B1','B2','C1','C2']);
const answers=full.questions.map(q=>({questionId:q.id,correct:['A1','A2'].includes(q.assessmentLevel)||(q.assessmentLevel==='B1'&&q.skill!=='uso')}));
const graded=gradePlacement(full,answers,english);
assert.equal(graded.recommendedLevel,'B2','B1 com 3 de 4 conta como dominado; B2 vira o ponto de partida');
assert.equal(graded.skills.length,4);assert.equal(graded.skills.find(s=>s.skill==='uso').total,6);
assert.equal(english.units[graded.recommendedUnit].level,'B2');
const weak=gradePlacement(full,full.questions.map(q=>({questionId:q.id,correct:q.assessmentLevel==='A1'||(q.assessmentLevel==='A2'&&q.skill==='leitura')})),english);
assert.equal(weak.recommendedLevel,'A2');
// O app guarda o resultado localmente e mostra as questões erradas.
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(app,/Questões que você errou/);assert.match(app,/placement-set-mode/);assert.match(app,/uai-diagnostic:/);
assert.match(fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/diagnostic-bank\.js/);
console.log('PASS: diagnóstico de inglês com 120 questões próprias (cinco completos sem repetir), modo rápido (9) e completo (24), variação entre tentativas e correção por habilidade.');
