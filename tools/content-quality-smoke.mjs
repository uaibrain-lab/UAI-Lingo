import assert from 'node:assert/strict';
import fs from 'node:fs';
const levels=['a1','a2','b1','b2','c1','c2'];
const types=new Set(['choice','type','speak','listen','order','match','read','dialogue']);
const result={};
for(const [course,expected] of [['en-pt-a1',{units:87,lessons:192,exercises:1459}],['fr-pt-a1',{units:64,lessons:192,exercises:1728}]]){
 const units=levels.flatMap(level=>JSON.parse(fs.readFileSync(new URL(`../content/${course}-${level}.json`,import.meta.url),'utf8')).units);
 const lessonIds=new Set(),questionIds=new Set(),typeCounts={};let lessons=0,exercises=0;
 for(const unit of units){
  assert.ok(levels.includes(unit.level.toLowerCase()));assert.ok(unit.id&&unit.title);assert.ok(unit.lessons.length>0);
  for(const lesson of unit.lessons){
   lessons++;assert.ok(!lessonIds.has(lesson.id));lessonIds.add(lesson.id);
   assert.ok(lesson.title&&lesson.goal);const t=lesson.theory;
   for(const key of ['concept','rule','mistake','practice'])assert.ok(typeof t[key]==='string'&&t[key].length>12,`${lesson.id}/${key}`);
   assert.ok(t.examples.length>=2);
   assert.ok(lesson.exercises.length>=6);
   for(const q of lesson.exercises){
    exercises++;assert.ok(types.has(q.type));assert.ok(q.id&&!questionIds.has(q.id),'Duplicate question ID '+q.id);questionIds.add(q.id);
    assert.ok(q.prompt&&q.tip);
    typeCounts[q.type]=(typeCounts[q.type]||0)+1;
    if(['choice','listen','read','dialogue'].includes(q.type)){
     assert.ok(Array.isArray(q.choices)&&q.choices.length>=3&&q.choices.length<=6,`${q.id} options`);
     assert.equal(q.choices.length,new Set(q.choices).size,`${q.id} duplicate choice`);
     assert.ok(q.choices.includes(q.answer),`${q.id} unanswerable`);
    }
    if(q.type==='read')assert.ok(typeof q.passage==='string'&&q.passage.length>30);
    if(q.type==='dialogue')assert.ok(Array.isArray(q.turns)&&q.turns.length>=2&&q.turns.every(t=>typeof t.text==='string'&&t.text&&typeof t.speaker==='string'&&t.speaker));
    if(q.type==='listen')assert.ok(typeof q.speech==='string'&&q.speech.length>=3);
    if(q.type==='match')assert.ok(q.pairs.length>=2&&new Set(q.pairs.map(p=>p[0])).size===q.pairs.length&&new Set(q.pairs.map(p=>p[1])).size===q.pairs.length);
    if(q.type==='order')assert.ok(q.tokens.length>=2&&q.answer.split(/\s+/).length>=2);
    if(['type','speak'].includes(q.type))assert.ok(typeof q.answer==='string'&&q.answer.length>1);
   }
  }
 }
 assert.deepEqual({units:units.length,lessons,exercises},expected);
 result[course]={...expected,skills:typeCounts};
}
assert.ok(result['en-pt-a1'].skills.read>200&&result['en-pt-a1'].skills.dialogue>200);
console.log('PASS authored curriculum integrity audit: '+JSON.stringify(result));
