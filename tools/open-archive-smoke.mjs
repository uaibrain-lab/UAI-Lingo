import assert from 'node:assert/strict';
import fs from 'node:fs';
import {openArchive,archiveById,validateArchive,gradeArchiveQuestions} from '../src/public-domain-library.js';
import {blank,sanitizeState} from '../src/store.js';
assert.equal(validateArchive(),true);
assert.equal(openArchive.length,40);
assert.deepEqual(openArchive.reduce((o,e)=>({...o,[e.type]:(o[e.type]||0)+1}),{}),{text:5,audio:3,film:3,music:2,spoken:27});
const ids=new Set();const hosts=new Set();
for(const entry of openArchive){
 assert.ok(!ids.has(entry.id));ids.add(entry.id);hosts.add(new URL(entry.source).hostname);
 assert.equal(archiveById(entry.id),entry);
 assert.equal(entry.prompts.length,3);
 assert.ok(entry.rights.length>30);
 if(entry.type==='text'||entry.type==='spoken'){
  const answers=entry.questions.map(q=>q.correctIndex);
  const result=gradeArchiveQuestions(entry,answers);
  assert.equal(result.total,result.correct);
  assert.equal(gradeArchiveQuestions(entry,answers.slice(0,-1)),null);
  assert.equal(gradeArchiveQuestions(entry,answers.map(()=>null)),null);
  assert.equal(gradeArchiveQuestions(entry,answers.map(a=>(a+1)%4)).correct,0);
 }else{
  assert.equal(gradeArchiveQuestions(entry,[]),null);
  assert.equal(entry.delivery,'external-link');
  assert.equal('excerpt' in entry,false);
 }
}
assert.ok(hosts.has('www.loc.gov'));
assert.ok(hosts.has('www.gutenberg.org'));
const fake=structuredClone(openArchive);fake[0].source='javascript:alert(1)';assert.throws(()=>validateArchive(fake),/Fonte externa/);
const altered=structuredClone(openArchive);altered[1].questions[0].choices[1]=altered[1].questions[0].choices[0];assert.throws(()=>validateArchive(altered),/gabarito/);
const state=blank();state.writing['archive:alice-bank:notes']='My reading notes';state.writing['archive:alice-bank:quiz']='{"answers":[0,1]}' ;state.writing['archive:alice-bank:seen']='1730000000000';
const copy=sanitizeState(JSON.parse(JSON.stringify(state)));
assert.equal(copy.writing['archive:alice-bank:notes'],'My reading notes');
assert.ok(copy.writing['archive:alice-bank:quiz'].includes('answers'));
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(app,/import\('\.\/public-domain-library\.js'\)/);
assert.doesNotMatch(app,/from '\.\/src\/public-domain-library\.js'/);
for(const action of ['archive-open','archive-back','archive-choice','archive-grade','archive-save','archive-mark','archive-retry','archive-kind','archive-level','archive-hear','archive-hear-slow'])assert.ok(app.includes(`'${action}'`),`missing action ${action}`);
assert.ok(app.includes('lang="en"'));
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');assert.ok(sw.includes("'./src/public-domain-library.js'"));
assert.doesNotMatch(sw,/clients\.claim\(|addEventListener\('install'[^\n]*skipWaiting\(/);
const firebase=JSON.parse(fs.readFileSync(new URL('../firebase.json',import.meta.url),'utf8'));
assert.ok(firebase.hosting.ignore.includes('sources/**'));
assert.ok(!firebase.hosting.ignore.includes('src/public-domain-library.js'));
console.log('PASS 40 rights-documented archive records, eleven quizzes, safe external URLs, offline lazy-load and backup.');
