import assert from 'node:assert/strict';
import {english} from '../src/data.js';
import {guides,lessonGuide,unitTestQuestions,scoreUnitTest} from '../src/learning.js';
import {blank,completedMap,mergeProgress,sanitizeState} from '../src/store.js';
const all=english.units.flatMap(unit=>unit.lessons);
assert.equal(Object.keys(guides).length,15);
for(const lesson of all){const g=lessonGuide(lesson);assert.ok(g.concept.length>=20);assert.ok(g.rule.length>=60);assert.ok(g.examples.length>=3);assert.ok(g.mistake.length>=30);assert.ok(g.practice.length>=20);}
for(const unit of english.units){
 const placement=unitTestQuestions(unit,'placement'),skip=unitTestQuestions(unit,'skip');
 assert.equal(placement.length,unit.lessons.length*2);assert.equal(skip.length,unit.lessons.length*4);
 assert.equal(new Set(skip.map(q=>q.id)).size,skip.length);
 for(const ls of unit.lessons)assert.equal(skip.filter(q=>q.lessonId===ls.id).length,4);
 assert.ok(placement.every(q=>['read','dialogue','type','listen'].includes(q.type))); // exercícios separados nas unidades aprofundadas
 const answers=skip.map(q=>({questionId:q.id,correct:true}));
 assert.equal(scoreUnitTest(unit,answers,'skip').pass,true);
 assert.equal(scoreUnitTest(unit,answers.slice(0,-1),'skip').pass,false);
 const wrong=answers.map(x=>({...x}));wrong[0].correct=false;assert.equal(scoreUnitTest(unit,wrong,'skip').pass,skip.length>=8,'Uma falha passa em provas de 8 ou mais questões se todas as lições atingirem 75%' );
 wrong[3].correct=false;assert.equal(scoreUnitTest(unit,wrong,'skip').pass,skip.length>12,'Duas falhas podem passar em provas com mais de 12 questões, se todas as lições atingirem 75%');
 const placementAnswers=placement.map(q=>({questionId:q.id,correct:true}));
 assert.equal(scoreUnitTest(unit,placementAnswers,'placement').pass,true);
 placementAnswers[0].correct=false;assert.equal(scoreUnitTest(unit,placementAnswers,'placement').pass,placement.length>=6,'A avaliação leva em conta unidades com 1 ou mais lições');
 placementAnswers[1].correct=false;assert.equal(scoreUnitTest(unit,placementAnswers,'placement').pass,false,'Duas falhas reprovam');
}
const old={schemaVersion:1,sessions:[],reviews:{},customCourses:[],settings:{theme:'light'}};
const migrated=sanitizeState(old);assert.deepEqual(migrated.waivers,[]);assert.deepEqual(migrated.courseOnboarding,{});
const baseline=blank();const u=english.units[0];baseline.waivers.push({courseId:english.id,unitId:u.id,lessonIds:u.lessons.map(x=>x.id),kind:'skip',score:100,timestamp:1000});
baseline.courseOnboarding[english.id]={choice:'placement',at:1000};assert.equal(completedMap([],english.id,baseline.waivers).size,3);
const low={id:'wrong',courseId:english.id,mode:'lesson',lessonId:'pronouns',correct:1,total:6,timestamp:1000};assert.equal(completedMap([low],english.id,[]).size,0);
const high={...low,id:'right',correct:5};assert.equal(completedMap([high],english.id,[]).size,1);
const remote=mergeProgress(blank(),baseline);assert.equal(remote.waivers.length,1);assert.equal(remote.courseOnboarding[english.id].choice,'placement');
assert.equal(sanitizeState(remote).waivers.length,1);
console.log(`PASS: ${all.length} teorias, ${english.units.length} supertestes, nivelamento e portfólio local.`);
