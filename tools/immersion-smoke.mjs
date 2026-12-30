// Validate all 36 real packs and the same lazy browser loader, not synthetic data.
import assert from 'node:assert/strict';
import {diagnosticBank} from '../src/diagnostic-bank.js';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {sampleCourses,courseManifest,ensureAllBuiltInLevels,allLessons,isBuiltInLevelLoaded,isCorrectForLocale} from '../src/data.js';
import {createPlacement,gradePlacement} from '../src/placement.js';
import {tutorMaterial,lookupCoursePhrase} from '../src/tutor-course.js';
import {blank,completedMap,mergeProgress,recordReview} from '../src/store.js';
import {sessionShards} from '../src/account-sync-model.js';
const locales=['es-ES','it-IT','de-DE','ja-JP','ru-RU','zh-CN'];
const levels=['A1','A2','B1','B2','C1','C2'], courses=sampleCourses.filter(c=>c.coverage==='immersion');
assert.deepEqual(courses.map(c=>c.locale),locales);
assert.equal(sampleCourses.length,8);assert.equal(Object.keys(courseManifest.packs).length,48);
const stats={lessons:0,exercises:0,words:0,phrases:0,bank:0,units:0,grammar:0};
const state=blank(),allIds=new Set();
for(const c of courses){
 assert.equal(c.source.license,'AGPL-3.0');
 assert.equal(c.source.revision,'3eb525375ca7285c8443dc1fd66bd39321332970');
 assert.equal(c.source.stats.curriculumUnits,48);
 assert(!isBuiltInLevelLoaded(c.id,'A1'));assert.equal(c.units[0].lessons[0].exercises.length,0);
 for(const level of levels){
  const p=courseManifest.packs[c.id+':'+level],bytes=fs.readFileSync(new URL('../'+p.file,import.meta.url));
  assert.equal(p.encoding,'gzip');assert.equal(p.bytes,bytes.length);
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),p.sha256);
  const raw=gunzipSync(bytes);assert.equal(raw.length,p.uncompressedBytes);
  const data=JSON.parse(raw);assert.equal(data.courseId,c.id);assert.equal(data.level,level);
 }
 await ensureAllBuiltInLevels(c.id);
 assert(levels.every(l=>isBuiltInLevelLoaded(c.id,l)));
 // Espanhol, italiano e alemão abrem com 9 lições autorais em português; o restante é o material importado.
 const own=allLessons(c).filter(l=>!l.sourceRef);assert.equal(own.length,c.merged?9:0);
 const lessons=allLessons(c).filter(l=>l.sourceRef),questions=lessons.flatMap(l=>l.exercises);
 const grammar=lessons.filter(l=>l.sourceRef.kind==='grammar');
 assert.equal(grammar.length,c.source.stats.grammarTopics);
 assert.equal(questions.filter(q=>q.upstreamQuestionId).length,c.source.stats.bankQuestions);
 assert.equal(lessons.filter(l=>l.sourceRef.kind==='vocabulary').reduce((n,l)=>n+l.theory.examples.length,0),c.source.stats.words);
 assert.equal(lessons.filter(l=>l.sourceRef.kind==='phrasebook').reduce((n,l)=>n+l.theory.examples.length,0),c.source.stats.phrases);
 for(const u of c.units){assert(u.lessons.length>0);assert(!allIds.has(u.id));allIds.add(u.id);}
 for(const l of lessons){
  assert(l.theory.kind==='immersion'&&l.theory.rule&&l.theory.concept&&l.exercises.length);
  assert(!allIds.has(l.id));allIds.add(l.id);assert.match(l.id,/^[a-z0-9-]{1,70}$/);
  for(const q of l.exercises){
   assert(!allIds.has(q.id));allIds.add(q.id);assert(q.prompt&&q.answer);assert(isCorrectForLocale(q,q.answer,c.locale));
   if(q.choices){assert(q.choices.includes(q.answer));assert.equal(q.choices.filter(v=>isCorrectForLocale(q,v,c.locale)).length,1);}
   if(q.type==='listen')assert.equal(q.speech,q.answer);
   if(q.type==='match'){assert.equal(new Set(q.pairs.map(p=>p[0])).size,q.pairs.length);assert.equal(new Set(q.pairs.map(p=>p[1])).size,q.pairs.length);}
  }
 }
 for(const rating of levels){
  const d=createPlacement(c,rating);assert.equal(d.questions.length,9,`${c.locale} ${rating}`);assert(d.questions.every(q=>diagnosticBank(c.id)?q.id.startsWith('dx-'):q.upstreamQuestionId));
  const result=gradePlacement(d,d.questions.map(q=>({questionId:q.id,correct:true})),c);assert.equal(result.correct,9);
 }
 const l=lessons[0],m=tutorMaterial(l,l.theory);assert(m.immersion);
 if(m.examples.length)assert.deepEqual(lookupCoursePhrase([m],m.examples[0].source,'toPortuguese'),[]);
 const session={id:'immersion-test-'+c.id,courseId:c.id,lessonId:l.id,total:l.exercises.length,correct:l.exercises.length,xp:50,timestamp:1,mode:'lesson',details:l.exercises.map(q=>({id:q.id,type:q.type,correct:true}))};
 state.sessions.push(session);state.reviews=recordReview(state.reviews,c.id+':'+l.exercises[0].id,true,0);
 assert.deepEqual([...completedMap(state.sessions,c.id)],[l.id]);
 stats.lessons+=lessons.length;stats.exercises+=questions.length;stats.words+=c.source.stats.words;stats.phrases+=c.source.stats.phrases;stats.bank+=c.source.stats.bankQuestions;stats.units+=c.source.stats.curriculumUnits;stats.grammar+=grammar.length;
}
assert.equal(sessionShards(state).flat().length,6);assert.equal(mergeProgress(blank(),state).sessions.length,6);assert.equal(completedMap(state.sessions,'en-pt-a1').size,0);
assert(!isCorrectForLocale({answer:'ば'},'は','ja-JP'));
assert(!isCorrectForLocale({answer:'ма́ма'},'мама','ru-RU'));
assert(!isCorrectForLocale({answer:'łódź'},'lodz','pl-PL'));
assert(!isCorrectForLocale({answer:'mā'},'mǎ','zh-CN'));
assert(isCorrectForLocale({answer:'각'},'각','ko-KR'));
assert(!isCorrectForLocale({answer:'가'},'카','ko-KR'));
// Browser code path: lazy gzip, concurrent request dedupe, hash rejection,
// and on-demand cache eligibility. No network is used.
const processBackup=globalThis.process;
try {
 globalThis.process=undefined;
 const runtime=await import('../src/data.js?immersion-browser');
 const c=runtime.sampleCourses.find(x=>x.locale==='ja-JP');
 assert(!runtime.isBuiltInLevelLoaded(c.id,'A1'));assert(runtime.needsOutline(c)&&c.lessonCount>200);
 await assert.rejects(()=>runtime.ensureOutline(c.id,async url=>{const bad=fs.readFileSync(url);bad[40]^=1;return new Response(bad);}),/Integridade/);assert(runtime.needsOutline(c));
 let requests=0;const fetcher=async url=>{requests++;return new Response(fs.readFileSync(url));};
 const [a,b]=await Promise.all([runtime.ensureBuiltInLevel(c.id,'A1',fetcher),runtime.ensureBuiltInLevel(c.id,'A1',fetcher)]);
 assert.equal(a,b);assert.equal(requests,2,'um índice e um nível, sem downloads repetidos');assert.equal(runtime.allLessons(c).length,c.lessonCount);assert(a.units[0].lessons[0].exercises.length);
 assert(!runtime.isBuiltInLevelLoaded(c.id,'A2'));
 await assert.rejects(()=>runtime.ensureBuiltInLevel(c.id,'A2',async url=>{const corrupt=fs.readFileSync(url);corrupt[5]^=1;return new Response(corrupt);}),/Integridade inválida|incorrect header|gzip|Tamanho/i);
 assert(!runtime.isBuiltInLevelLoaded(c.id,'A2'));await runtime.ensureBuiltInLevel(c.id,'A2',fetcher);
}finally{globalThis.process=processBackup;}
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert(sw.includes('fl-[a-z]{2,3}-[a-z]{2}')&&sw.includes('\\.gz'));
assert(!sw.includes('./content/fl-')); // all 36 compressed packs are lazy, no install bulk download
console.log('PASS 6 variants / 36 verified level packs / native script grading, source bank diagnostics, isolated progress, browser gzip/tamper tests:',JSON.stringify(stats));
