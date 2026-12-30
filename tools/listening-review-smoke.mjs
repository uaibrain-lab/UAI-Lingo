import assert from 'node:assert/strict';
import {everydayListening} from '../src/everyday-listening.js';
import {openArchive,validateArchive} from '../src/public-domain-library.js';
import {readArchiveAttempts,archiveAttempt,appendArchiveAttempt,archiveMissedIndices,archiveReflectionMarkdown} from '../src/listening-review.js';
import {blank,sanitizeState} from '../src/store.js';
import fs from 'node:fs';
assert.equal(validateArchive(),true);
assert.equal(everydayListening.length,13);
const added=everydayListening.filter(e=>e.id.startsWith('bc-')&&e.level==='C1');
assert.equal(added.length,5);
for(const e of added){
 assert.equal(e.creator,'British Council LearnEnglish');
 assert.match(e.source,/^https:\/\/learnenglish\.britishcouncil\.org\/free-resources\/listening\/c1\//);
 assert.equal(e.transcriptSource,e.source);
 assert.equal(e.questions.length,4);
 assert.ok(e.prompts.every(prompt=>prompt.length>=45));
 for(const q of e.questions){assert.equal(q.choices.length,4);assert.ok(q.explanation.length>20);}
 const ok=e.questions.map(q=>q.correctIndex),wrong=[(ok[0]+1)%4,...ok.slice(1)];
 assert.deepEqual(archiveMissedIndices(e,wrong),[0]);
 const first=archiveAttempt(e,wrong,null,1000);
 assert.deepEqual(first,{at:1000,correct:3,total:4,mode:'full'});
 const revised=archiveAttempt(e,ok,[0],2000);
 assert.deepEqual(revised,{at:2000,correct:1,total:1,mode:'errors'});
 let raw=appendArchiveAttempt('',first);raw=appendArchiveAttempt(raw,revised);
 assert.deepEqual(readArchiveAttempts(raw),[first,revised]);
 const state=blank();state.writing[`archive:${e.id}:attempts`]=raw;
 for(const k of ['claim','limits','transfer'])state.writing[`archive:${e.id}:${k}`]='Evidence based English response';
 const restored=sanitizeState(JSON.parse(JSON.stringify(state)));
 assert.equal(restored.writing[`archive:${e.id}:attempts`],raw);
 const markdown=archiveReflectionMarkdown(e,restored.writing);assert.match(markdown,/Portfólio de escuta/);assert.match(markdown,/3\/4/);assert.match(markdown,/Evidence based English response/);assert.doesNotMatch(markdown,/### Transcript/);
 for(const k of ['claim','limits','transfer'])assert.equal(restored.writing[`archive:${e.id}:${k}`],'Evidence based English response');
}
const e=added[0],all=e.questions.map(q=>q.correctIndex);
assert.throws(()=>archiveAttempt(e,all,[]),/Índices/);
assert.throws(()=>archiveAttempt(e,all,[0,0]),/Índices/);
assert.throws(()=>archiveAttempt(e,all,[10]),/Índices/);
assert.throws(()=>archiveAttempt(e,[0]),/Respostas incompletas/);
assert.deepEqual(readArchiveAttempts('INVALID'),[]);
assert.deepEqual(readArchiveAttempts('null'),[]);
assert.equal(readArchiveAttempts(JSON.stringify(Array(15).fill({at:1000,correct:3,total:4,mode:'full'}))).length,12);
assert.equal(readArchiveAttempts('[{"at":"2020","correct":10,"total":2,"mode":"full"}]').length,0);
for(const filename of ['src/app.js','sw.js']){
 const code=fs.readFileSync(new URL('../'+filename,import.meta.url),'utf8');
 assert.match(code,/listening-review\.js/);
}
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
for(const name of ['archive-retry-errors','archiveReviewIndices','archiveRecordAttempt','archive-history','archive-export','claim','limits','transfer'])assert.ok(app.includes(name),name);
console.log('PASS v34: 5 C1 references, 20 questions, error-only review, bounded history, backups, critical-writing hooks.');
