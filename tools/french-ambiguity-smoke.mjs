// Editorial regression: context-clarified prompts and original answer keys.
// This test can establish stable fixtures; it cannot prove naturalness or CEFR level.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {frenchCourse} from '../src/francais-a1.js';
import {courseManifest} from '../src/course-manifest.js';
const byId=new Map(frenchCourse.units.flatMap(u=>u.lessons.flatMap(l=>l.exercises.map(q=>[q.id,q]))));
const fixtures=[
 ['a1-negation-q2','de',/não tem cachorro algum/i,/Un pode surgir/],
 ['a2-futur-q1','irons',/futur simple/i,/Allons é presente/],
 ['b1-pc-imparfait-q1','a sonné',/ação pontual/i,/Sonnait descreve/],
 ['b1-connecteurs-q2','donc',/consequência esperada/i,/Pourtant criaria/],
 ['b1-conditionnel-q1','Pourriez-vous m’aider ?',/condicional/i,/Pouvez-vous m’aider/],
 ['b1-hypothese-q2','réussiras',/resultado futuro/i,/Réussis \(presente\)/],
 ['b1-discours-rapporte-q1','était',/recuo do tempo/i,/manter o presente/],
 ['b1-cause-consequence-q2','car',/EXPLIQUE a causa/i,/Donc\/Alors/],
 ['b1-subj-vs-ind-q2','vienne',/redação formal/i,/pode ocorrer indicativo/],
 ['c1-subj-nuances-q1','puisse',/hipotético/i,/Peut seria possível/],
 ['c1-subj-nuances-q2','aie',/subjonctif passé/i,/Ai, no indicativo/],
 ['c1-humour-ironie-q1','é bom (litote)',/espetáculo/i,/Sem entonação e contexto/],
 ['c2-traduction-q2','ele afirma estar doente',/Sem afirmar se/i,/sem a frase por si só provar/],
];
for(const [id,answer,promptPattern,tipPattern] of fixtures){
 const q=byId.get(id);assert(q,'Missing historical ID '+id);
 assert.equal(q.type,'choice',id);assert.equal(q.answer,answer,id);
 assert.equal(q.choices.length,4,id);assert(q.choices.includes(answer),id);
 assert.match(q.prompt,promptPattern,id);assert.match(q.tip,tipPattern,id);
}
const lessons=new Map(frenchCourse.units.flatMap(u=>u.lessons.map(l=>[l.id,l])));
for(const [id,pattern] of [
 ['b1-hypothese',/presente também pode vir com presente/],
 ['b1-discours-rapporte',/manutenção do presente/],
 ['c1-subj-nuances',/indicativo pode surgir/],
])assert.match(lessons.get(id).theory.rule,pattern,id);
assert.equal(frenchCourse.units.flatMap(u=>u.lessons).length,192);
assert.equal(byId.size,2496);
const frPacks=Object.keys(courseManifest.packs).filter(k=>k.startsWith('fr-pt-a1:'));
assert.equal(frPacks.length,6);
for(const level of ['A1','A2','B1','B2','C1','C2']){
 const pack=JSON.parse(readFileSync(new URL(`../content/fr-pt-a1-${level.toLowerCase()}.json`,import.meta.url)));
 const unitQuestions=pack.units.flatMap(u=>u.lessons.flatMap(l=>l.exercises));
 assert.deepEqual(unitQuestions.map(q=>q.id), frenchCourse.units.filter(u=>u.level===level).flatMap(u=>u.lessons.flatMap(l=>l.exercises.map(q=>q.id))),level);
}
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r519/);
assert.doesNotMatch(sw,/clients\.claim\(|addEventListener\('install'[^\n]*skipWaiting\(/);
console.log(`PASS editorial French v53: ${fixtures.length} contextualized choices, 3 theory nuances, 192 lessons, 2496 IDs, 6 deterministic level packs`);
