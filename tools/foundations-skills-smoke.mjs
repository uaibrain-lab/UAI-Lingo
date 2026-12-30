import assert from 'node:assert/strict';
import {english} from '../src/data.js';
import {independentFoundationIds} from '../src/independent-foundations.js';
import {unitTestQuestions,scoreUnitTest,displayChoices} from '../src/learning.js';
import {competencyStats} from '../src/skills.js';
import {blank,sanitizeState,mergeProgress} from '../src/store.js';

// Recorte apenas da lição original: novo teste verifica o banco composto completo.
const legacyUnit=(u)=>{const first=u.lessons[0].id;return {...u,lessons:[u.lessons[0]],independentAssessment:{...u.independentAssessment,skip:u.independentAssessment.skip.filter(q=>q.lessonId===first),placement:u.independentAssessment.placement.filter(q=>q.lessonId===first)}};};
assert.equal(independentFoundationIds.length,16);
assert.equal(english.units.filter(u=>u.independentAssessment?.skip).length,87);
let n=0;const allIds=new Set();
for(const id of independentFoundationIds){
 const source=english.units.find(u=>u.id===id);assert.ok(source,`unit ${id}`);const u=legacyUnit(source);
 assert.equal(u.lessons.length,1);
 const skip=unitTestQuestions(u,'skip'),placement=unitTestQuestions(u,'placement');
 assert.deepEqual(skip.map(q=>q.type),['read','dialogue','read','dialogue']);
 assert.deepEqual(placement.map(q=>q.type),['read','dialogue']);
 for(const q of [...skip]){
  assert.ok(!allIds.has(q.id));allIds.add(q.id);
  assert.equal(q.lessonId,u.lessons[0].id);
  assert.equal(new Set(q.choices).size,4);
  assert.ok(q.choices.includes(q.answer));
  assert.equal(displayChoices(q).length,4);
  assert.ok(!u.lessons[0].exercises.some(practice=>practice.id===q.id||practice.passage&&practice.passage===q.passage||practice.turns&&JSON.stringify(practice.turns)===JSON.stringify(q.turns)));
  if(q.type==='read')assert.ok(q.passage.length>=100);else assert.ok(q.turns.length>=3);
  n++;
 }
 assert.ok(scoreUnitTest(u,skip.map(q=>({questionId:q.id,correct:true})),'skip').pass);
 assert.ok(!scoreUnitTest(u,skip.map((q,i)=>({questionId:q.id,correct:i!==0})),'skip').pass);
}
assert.equal(n,64);
const d=blank(),cid=english.id;
d.sessions.push({id:'t1',courseId:cid,lessonId:'hello',mode:'lesson',correct:3,total:4,xp:45,timestamp:1,details:[{type:'read',correct:true},{type:'read',correct:false},{type:'dialogue',correct:true},{type:'speak',correct:false}]});
d.sessions.push({id:'t2',courseId:'other',lessonId:'x',mode:'lesson',correct:1,total:1,xp:10,timestamp:2,details:[{type:'read',correct:true}]});
const expected=competencyStats(d.sessions,cid);
assert.equal(expected.find(x=>x.id==='reading').percent,50);
assert.equal(expected.find(x=>x.id==='listening').percent,100);
assert.equal(expected.find(x=>x.id==='speech').percent,0);
assert.equal(expected.find(x=>x.id==='writing').percent,null);
const migrated=sanitizeState(d);assert.equal(migrated.sessions[0].details.length,4);
const merged=mergeProgress(blank(),migrated);assert.equal(competencyStats(merged.sessions,cid).find(x=>x.id==='reading').total,2);
console.log(`PASS: ${independentFoundationIds.length} unidades com provas independentes, ${n} itens, 5 competências e progresso legado preservado.`);
