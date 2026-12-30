import assert from 'node:assert/strict';
import {sampleCourses} from '../src/data.js';
import {buildStudyPlan,savePlan,readPlan,validatePlan,planLevels} from '../src/study-plan.js';
import {dueReviewItems,reviewIsDue} from '../src/review-queue.js';
import {recordReview,sanitizeState,blank} from '../src/store.js';
const [en,fr]=sampleCourses;
const mk=(course,opts={})=>({version:1,startDate:'2026-12-14',startUnit:course.units[0].id,targetLevel:'A1',weeks:8,days:5,minutes:25,...opts});
const today='2026-12-14';
const ids=p=>p.days.flatMap(d=>d.lessons.map(l=>l.id));
for(const c of [en,fr]){
 const p=mk(c),schedule=buildStudyPlan(c,p,{today});
 const expected=c.units.filter(u=>u.level==='A1').flatMap(u=>u.lessons.map(l=>l.id));
 assert.deepEqual(ids(schedule),expected);
 assert.equal(schedule.overflow,0);assert.equal(schedule.deadline,'2027-02-07');
 assert.ok(schedule.days.every(d=>d.lessons.length<=d.capacity&&d.capacity<=2));
 assert.ok(schedule.days.every(d=>![0,6].includes(new Date(d.date+'T00:00Z').getUTCDay())));
 const done=expected[0];
 const updated=buildStudyPlan(c,p,{today,completed:new Set([done]),completedToday:new Set([done])});
 assert.equal(updated.done,1);assert.equal(updated.doneToday,1);assert.equal(updated.today.capacity,1);
 assert.deepEqual(ids(updated),expected.slice(1));
 const late=buildStudyPlan(c,p,{today:'2027-02-06'});
 assert.equal(late.overflow,expected.length); // last weekend, no study slots
 assert.equal(buildStudyPlan(c,p,{today:'2027-02-08'}).expired,true);
 assert.equal(buildStudyPlan(c,p,{today,completed:new Set(expected)}).pending,0);
 const short=buildStudyPlan(c,mk(c,{targetLevel:'C2',weeks:4,days:3,minutes:15}),{today});
 assert.ok(short.overflow>0);assert.equal(ids(short).length+short.overflow,short.pending);assert.equal(new Set(ids(short)).size,ids(short).length);
 const b1=c.units.find(u=>u.level==='B1');
 assert.deepEqual(planLevels(c,b1.id),['B1','B2','C1','C2']);
 assert.ok(!validatePlan(c,mk(c,{startUnit:b1.id})));
 assert.equal(validatePlan(c,mk(c,{startDate:'2026-02-30'})),null);
}
let settings=savePlan(en,blank().settings,mk(en));
settings=savePlan(fr,settings,mk(fr,{weeks:12}));
assert.equal(readPlan(en,settings).weeks,8);assert.equal(readPlan(fr,settings).weeks,12);
const restored=sanitizeState(JSON.parse(JSON.stringify({...blank(),settings})));
assert.equal(readPlan(fr,restored.settings).weeks,12);
assert.equal(readPlan(fr,{studyPlans:{[fr.id]:{weeks:4}}}),null);
const t=Date.UTC(2026,11,14);let reviews=recordReview({},en.id+':q',false,t);
assert.equal(reviewIsDue(reviews[en.id+':q'],t),false);
assert.equal(reviewIsDue(reviews[en.id+':q'],t+600000),true);
reviews=recordReview(reviews,en.id+':q',true,t+600000);
assert.equal(reviews[en.id+':q'].lapses,1);
assert.equal(reviewIsDue(reviews[en.id+':q'],t+600001),false);
assert.equal(reviewIsDue(reviews[en.id+':q'],t+600000+86400000),true);
const lessons=[{id:'l1',title:'One',exercises:[{id:'q'},{id:'q2'},{id:'q3'}]},{id:'l2',title:'Two',exercises:[{id:'q4'}]}];
reviews[en.id+':q2']={due:t-2,lapses:0};reviews[en.id+':q3']={due:t-3,lapses:0};reviews[en.id+':q4']={due:t-4};reviews[fr.id+':q']={due:t-20};
assert.deepEqual(dueReviewItems(lessons,new Set(['l1']),reviews,en.id,t+600001).map(q=>q.id),['q3','q2']);
// Ter, qui e sáb: campo opcional; inválido some e o plano volta para seg, qua e sex.
{const alt=validatePlan(fr,mk(fr,{days:3,weekdays:[2,4,6]}));assert.deepEqual(alt.weekdays,[2,4,6]);
 assert.ok(buildStudyPlan(fr,alt,{today}).days.every(d=>[2,4,6].includes(new Date(d.date+'T00:00:00Z').getUTCDay())));
 assert.equal(validatePlan(fr,mk(fr,{days:3,weekdays:[0,1,2]})).weekdays,undefined);
 assert.equal(validatePlan(fr,mk(fr,{days:5,weekdays:[2,4,6]})).weekdays,undefined);
 assert.equal(validatePlan(fr,mk(fr,{days:3})).weekdays,undefined);}
console.log('PASS: planos EN/FR, calendário, capacidade, atraso, conclusão, isolamento, backup e fila de revisões.');
