import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {sampleCourses,courseManifest,validateCourse,allLessons,isCorrectForLocale,ensureAllBuiltInLevels} from '../src/data.js';
import {starterCourses} from '../sources/starter-courses.js';
import {unitTestQuestions,scoreUnitTest} from '../src/learning.js';
import {createPlacement} from '../src/placement.js';
import {tutorMaterial,answerCourseQuestion} from '../src/tutor-course.js';
import {blank,completedMap,mergeProgress,recordReview} from '../src/store.js';
import {dueReviewItems} from '../src/review-queue.js';
import {sessionShards} from '../src/account-sync-model.js';
import {savePlan,readPlan,planLevels,buildStudyPlan} from '../src/study-plan.js';
import {matchingVoices} from '../src/speech.js';
assert.equal(sampleCourses.length,8);
const fixtures=[['es-pt-a1','es-ES','Espanhol','Buenos días.'],['it-pt-a1','it-IT','Italiano','Buongiorno.'],['de-pt-a1','de-DE','Alemão','Guten Morgen']];
const state=blank(),allIds=new Set();
for(const [id,locale,language,greeting] of fixtures){
 const full=sampleCourses.find(c=>c.id===id);await ensureAllBuiltInLevels(id);
 assert.equal(full.locale,locale);assert.equal(full.coverage,'immersion');assert.equal(full.merged,true);for(const u of full.units)assert(u.lessons.length>0);
 // As três primeiras unidades são as autorais em português; o material importado vem depois.
 const c={...full,units:full.units.slice(0,3)},lessons=allLessons(c);assert.equal(lessons.length,9);
 assert(allLessons(full).slice(9).every(l=>l.sourceRef&&l.theory.kind==='immersion'));
 const own=starterCourses.find(s=>s.id===id).units;assert.deepEqual(c.units.map(u=>u.lessons),own.map(u=>u.lessons));
 for(const level of ['A1','A2','B1','B2','C1','C2']){const pack=courseManifest.packs[id+':'+level],buf=fs.readFileSync(new URL('../'+pack.file,import.meta.url));
  assert.equal(pack.bytes,buf.length);assert.equal(crypto.createHash('sha256').update(buf).digest('hex'),pack.sha256);}
 for(const l of lessons){
  assert.match(l.id,new RegExp('^'+locale.slice(0,2)+'-'));assert(!allIds.has(l.id));allIds.add(l.id);
  assert.deepEqual(l.exercises.map(q=>q.type),['choice','match','order','listen','type','speak','dialogue']);
  for(const q of l.exercises){
   assert(!allIds.has(q.id));allIds.add(q.id);
   if(q.choices){assert(q.choices.includes(q.answer));assert.equal(q.choices.filter(v=>isCorrectForLocale(q,v,locale)).length,1,'ambiguous normalized options '+q.id);}
   if(q.type==='order'){assert(q.tokens.length>=2);assert.deepEqual([...q.tokens].sort(),q.answer.split(/\s+/).sort());}
   if(q.type==='match'){assert.equal(new Set(q.pairs.map(p=>p[0])).size,q.pairs.length);assert.equal(new Set(q.pairs.map(p=>p[1])).size,q.pairs.length);}
   if(q.type==='listen')assert.equal(q.speech,q.answer);
   if(q.type==='dialogue')assert.equal(q.turns.length,2);
  }
 }
 for(const u of c.units){const qs=unitTestQuestions(u,'skip');assert.equal(qs.length,12);assert(scoreUnitTest(u,qs.map(q=>({questionId:q.id,correct:true}))).pass);}
 assert(createPlacement(full,'A1').questions.length>=3);
 assert.deepEqual(planLevels(c,c.units[0].id),['A1']);
 state.settings=savePlan(c,state.settings,{version:1,startUnit:c.units[0].id,targetLevel:'A1',startDate:'2026-12-16',weeks:4,minutes:25,days:5});
 assert.equal(buildStudyPlan(c,readPlan(c,state.settings),{today:'2026-12-16'}).total,9);
 const materials=lessons.map(l=>tutorMaterial(l,l.theory));
 assert.match(answerCourseQuestion({language,courseId:id,material:materials[0],materials},'Como digo bom dia em '+language+'?').content,new RegExp(greeting.replace('.','\\.')));
 const l=lessons[0],session={id:'test-'+id,lessonId:l.id,courseId:id,timestamp:1,total:7,correct:7,xp:85,mode:'lesson',details:l.exercises.map(q=>({id:q.id,type:q.type,correct:true}))};
 state.sessions.push(session);state.reviews=recordReview(state.reviews,id+':'+l.exercises[0].id,true,0);
 assert.deepEqual([...completedMap(state.sessions,id)],[l.id]);assert.equal(dueReviewItems(lessons,completedMap(state.sessions,id),state.reviews,id,86400001).length,1);
}
for(const [id] of fixtures){assert.equal(readPlan(sampleCourses.find(c=>c.id===id),state.settings).targetLevel,'A1');}
assert.equal(sessionShards(state).flat().length,3);assert.equal(mergeProgress(blank(),state).sessions.length,3);
assert.equal(completedMap(state.sessions,'en-pt-a1').size,0);
assert(!isCorrectForLocale({answer:'año'},'ano','es-ES'));
assert(!isCorrectForLocale({answer:'más'},'mas','es-ES'));
assert(!isCorrectForLocale({answer:'caffè'},'caffe','it-IT'));
assert(!isCorrectForLocale({answer:'schön'},'schon','de-DE'));
assert(isCorrectForLocale({answer:'Bitte schön!'},'bitte scho\u0308n','de-DE'));
const voices=[{lang:'en-US',localService:true},{lang:'es-ES',localService:false},{lang:'es-MX',localService:true},{lang:'es-ES',localService:true}];
assert.deepEqual(matchingVoices(voices,'es-ES').map(v=>[v.lang,v.localService]),[['es-ES',true],['es-MX',true],['es-ES',false]]);
assert.equal(matchingVoices(voices,'de-DE').length,0);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');for(const [id] of fixtures)assert(!sw.includes('./content/'+id),'pacotes comprimidos são baixados sob demanda');
// Caminho do navegador: índice e nível são baixados só quando o curso é aberto.
const savedProcess=globalThis.process;
try{
 globalThis.process=undefined;
 const runtime=await import('../src/data.js?browser-starter-test');
 assert.equal(runtime.sampleCourses.length,8);
 for(const [id] of fixtures){
  const c=runtime.sampleCourses.find(c=>c.id===id);assert(runtime.needsOutline(c));
  let requests=0;const fetcher=async url=>{requests++;return new Response(fs.readFileSync(url))};
  const [a,b]=await Promise.all([runtime.ensureBuiltInLevel(id,'A1',fetcher),runtime.ensureBuiltInLevel(id,'A1',fetcher)]);
  assert.equal(a,b);assert.equal(requests,2);assert.equal(a.units[0].lessons[0].exercises.length,7);
  await runtime.ensureBuiltInLevel(id,'A1',fetcher);assert.equal(requests,2);
 }
}finally{globalThis.process=savedProcess;}
console.log('PASS 3 merged courses / 27 authored lessons first, hashes, lazy browser registry, A1 tests, isolated review/plan/sessions, locale grading and tutor');
