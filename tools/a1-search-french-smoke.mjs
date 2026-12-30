import assert from 'node:assert/strict';
import {english,allLessons,isCorrectForLocale} from '../src/data.js';
import {independentA1UnitIds} from '../src/independent-a1.js';
import {unitTestQuestions,scoreUnitTest} from '../src/learning.js';
import {searchableUnits,matchesLesson} from '../src/lesson-search.js';
import fs from 'node:fs';
assert.deepEqual(independentA1UnitIds,['u1','u2','u3','u4','u5','u6']);
assert.equal(english.units.length,87);
assert.equal(english.units.filter(u=>u.independentAssessment?.skip).length,87);
const unique=new Set();let total=0;
for (const unitId of independentA1UnitIds){
 const unit=english.units.find(u=>u.id===unitId);
 assert.equal(unit.lessons.length,3);
 const exam=unitTestQuestions(unit,'skip');const placement=unitTestQuestions(unit,'placement');
 assert.equal(exam.length,12);assert.equal(placement.length,6);
 for(const lesson of unit.lessons){
  const four=exam.filter(q=>q.lessonId===lesson.id);
  assert.deepEqual(four.map(q=>q.type),['read','dialogue','read','dialogue']);
  assert.equal(placement.filter(q=>q.lessonId===lesson.id).length,2);
  for(const q of four){
   assert.ok(!unique.has(q.id),`ID repetido ${q.id}`);unique.add(q.id);
   assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);
   assert.equal(q.choices[0],q.answer);
   assert.ok(!lesson.exercises.some(other=>q.id===other.id||q.passage&&q.passage===other.passage||q.turns&&JSON.stringify(q.turns)===JSON.stringify(other.turns)));
   if(q.type==='read')assert.ok(q.passage.length>=100);
   else assert.ok(q.turns.length>=3);
   total++;
  }
 }
 assert.ok(scoreUnitTest(unit,exam.map(q=>({questionId:q.id,correct:true})),'skip').pass);
 assert.equal(scoreUnitTest(unit,exam.map((q,i)=>({questionId:q.id,correct:i!==0&&i!==3})),'skip').pass,false);
}
assert.equal(total,72);
assert.ok(searchableUnits(english.units,'quem sou eu','C2').some(u=>u.id==='u2'),'busca fora do nível atual');
assert.ok(searchableUnits(english.units,'saudações','B2').some(u=>u.id==='u1'),'busca por descrição');
assert.ok(searchableUnits(english.units,'NAO_EXISTE_UMA_AULA_123','A1').length===0);
assert.ok(searchableUnits(english.units,'','A2').every(u=>u.level==='A2'));
assert.ok(matchesLesson(allLessons(english)[0],'diga olá'));
assert.equal(isCorrectForLocale({answer:'où'},'ou','fr-FR'),false);
assert.equal(isCorrectForLocale({answer:'à'},'a','fr-FR'),false);
assert.equal(isCorrectForLocale({answer:'École'},'école!','fr-FR'),true);
assert.equal(isCorrectForLocale({answer:'Good morning'},'good morning!','en-US'),true);
// Francês falado: algarismos do reconhecedor, ne solto e t'as valem só em questões de falar.
const say=(answer,input)=>isCorrectForLocale({type:'speak',answer},input,'fr-FR');
assert.ok(say('Je prends le métro à huit heures.','je prends le métro à 8h'));
assert.ok(say('Le prochain bus passe dans dix minutes.','le prochain bus passe dans 10 minutes'));
assert.ok(say('Il a soixante-douze ans','il a 72 ans'));
assert.ok(say('Je ne comprends pas.','je comprends pas'));
assert.ok(say('T’as besoin d’aide ?','tu as besoin d’aide'));
assert.equal(say('Il a vingt ans','il a 22 ans'),false);
assert.equal(say('Où est la gare ?','ou est la gare'),false);
assert.equal(isCorrectForLocale({type:'type',answer:'Je ne comprends pas'},'je comprends pas','fr-FR'),false);
// Ditado: algarismos valem, mas o ne e a escrita do que se ouviu continuam exatos; "escreva por extenso" não aceita algarismo.
const dict=answer=>({type:'type',speech:answer,answer});
assert.ok(isCorrectForLocale(dict('Le prochain bus passe dans dix minutes.'),'Le prochain bus passe dans 10 minutes','fr-FR'));
assert.equal(isCorrectForLocale(dict('Je mange pas de viande.'),'Je ne mange pas de viande','fr-FR'),false);
assert.equal(isCorrectForLocale({type:'type',answer:'quatorze'},'14','fr-FR'),false);
// Traduções digitadas aceitam as outras formas certas.
const fr=JSON.parse(fs.readFileSync(new URL('../content/fr-pt-a1-a1.json',import.meta.url),'utf8')),frq=id=>fr.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).find(e=>e.id===id);
assert.ok(isCorrectForLocale(frq('a1-aide-q7'),'Comment dit-on merci en français ?','fr-FR'));
assert.ok(isCorrectForLocale(frq('a1-dates-q7'),'On est quel jour aujourd’hui ?','fr-FR'));
assert.ok(isCorrectForLocale(frq('a1-poste-banque-q7'),'Je veux ouvrir un compte.','fr-FR'));
assert.ok(isCorrectForLocale(frq('a1-nombres-q6'),'1 2 3 4 5','fr-FR'));
assert.ok(isCorrectForLocale(frq('a1-prix-q6'),'Ça coûte combien ?','fr-FR'));
const shell=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(shell,/en-pt-a1-a1\.json/);assert.match(shell,/lesson-search\.js/);
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(app,/lesson-search-input/);assert.match(app,/searchableUnits/);
assert.match(app,/course\(\)\.language/);
console.log(`PASS: 6 unidades A1, 18 lições, ${total} perguntas inéditas; busca geral; avaliação sensível a acentos em francês; PWA atualizado.`);
