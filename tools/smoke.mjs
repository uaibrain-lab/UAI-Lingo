import assert from 'node:assert/strict';
import {english,allLessons,isCorrect,validateCourse} from '../src/data.js';
import {blank,recordReview,streak,completedMap,sessionXP,mergeProgress,sanitizeState} from '../src/store.js';
const all=allLessons(english);
assert.equal(english.units.length,87);
assert.equal(all.length,192);
assert.ok(all.reduce((n,l)=>n+l.exercises.length,0)>=850);
for(const lesson of all){
 {const core=lesson.exercises.filter(e=>!e.natural),extra=lesson.exercises.length-core.length;assert.ok(core.length>=6&&core.length<=10);{const opt=lesson.exercises.filter(e=>/-nat[45]$/.test(e.id)).length;assert.ok(extra===0||extra===3+opt,'fala natural: três exercícios extras, mais a frase para montar e o ditado quando houver');}}
 const seen=new Set();for(const q of lesson.exercises){assert.ok(!seen.has(q.id));seen.add(q.id);assert.ok(['choice','order','type','listen','speak','match','read','dialogue'].includes(q.type));if(['choice','read','dialogue'].includes(q.type))assert.ok(q.choices.includes(q.answer));if(q.type==='read')assert.ok(q.passage.length>100);if(q.type==='dialogue')assert.ok(q.turns.length>=2);if(q.type==='order')assert.equal(q.tokens.slice().sort().join('|'),q.answer.split(' ').sort().join('|'));assert.ok(isCorrect(q,q.answer));}
}
assert.equal(isCorrect({answer:'Good morning'},'good morning!'),true);
assert.equal(isCorrect({answer:"I don't understand"},'I don’t understand.'),true);
let reviews=recordReview({},'q1',false,1000);assert.equal(reviews.q1.lapses,1);assert.equal(reviews.q1.due,601000);
reviews=recordReview(reviews,'q1',true,700000);assert.equal(reviews.q1.repetitions,1);assert.equal(reviews.q1.due,700000+86400000);
const initial=blank();assert.equal(initial.sessions.length,0);
const today={id:'x',courseId:english.id,lessonId:'hello',mode:'lesson',timestamp:Date.now(),xp:75,correct:6,total:6};
initial.sessions.push(today);assert.equal(streak(initial.sessions),1);assert.equal(completedMap(initial.sessions,english.id).size,1);assert.equal(sessionXP(initial.sessions),75);
const merged=mergeProgress(initial,{sessions:[today,{...today,id:'y',xp:20}],reviews:{}});assert.equal(merged.sessions.length,2);
assert.equal(validateCourse(english,{maxBytes:4_000_000}).id,english.id);
// Persistência do domínio independentemente do limite de sessões antigas.
const masteryBackup={ [english.id]: {'hello': 12345} };
assert.equal(completedMap([],english.id,[],masteryBackup).has('hello'),true);
const mergedMastery=mergeProgress({ ...initial,mastery:masteryBackup },{sessions:[],reviews:{},mastery:{[english.id]:{'time':23456}}});
assert.equal(completedMap([],english.id,[],mergedMastery.mastery).has('hello'),true);
assert.equal(completedMap([],english.id,[],mergedMastery.mastery).has('time'),true);
const mature=sanitizeState({schemaVersion:1,sessions:[today],settings:{},reviews:{}});
assert.equal(completedMap([],english.id,[],mature.mastery).has('hello'),true);

console.log(`PASS: ${english.units.length} unidades, ${all.length} lições, ${all.reduce((n,l)=>n+l.exercises.length,0)} atividades, interpretação, diálogos e persistência.`);
