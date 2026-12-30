import assert from 'node:assert/strict';
import fs from 'node:fs';
import {everydayListening} from '../src/everyday-listening.js';
import {openArchive,archiveById,gradeArchiveQuestions,validateArchive} from '../src/public-domain-library.js';
import {blank,sanitizeState} from '../src/store.js';
assert.equal(everydayListening.length,13);
assert.equal(openArchive.length,40);
assert.equal(validateArchive(),true);
const origins=new Set(),ids=new Set(),keyCounts=[0,0,0,0];
for(const e of everydayListening){
 assert.equal(e.type,'spoken'); assert.equal(e.delivery,'external-link');
 assert.ok(e.transcriptSource===e.source);assert.ok(e.source.startsWith('https://'));
 assert.ok(!('excerpt' in e));assert.ok(e.rights.length>50);assert.ok(e.rightsSource.startsWith('https://'));
 assert.ok(e.segment.length>50);assert.equal(e.prompts.length,3);assert.equal(e.questions.length,4);
 assert.equal(archiveById(e.id),e);assert.ok(!ids.has(e.id));ids.add(e.id);origins.add(e.origin);
 let answers=[];
 for(const q of e.questions){
  assert.equal(q.choices.length,4);assert.equal(new Set(q.choices).size,4);
  assert.ok(q.explanation.length>20);assert.ok(Number.isInteger(q.correctIndex));
  assert.ok(q.correctIndex>=0&&q.correctIndex<=3);keyCounts[q.correctIndex]++;
  answers.push(q.correctIndex);
 }
 assert.equal(gradeArchiveQuestions(e,answers).correct,4);
 assert.equal(gradeArchiveQuestions(e,answers.map(a=>(a+1)%4)).correct,0);
 assert.equal(gradeArchiveQuestions(e,answers.slice(1)),null);
}
assert.ok(origins.has('Estados Unidos'));assert.ok(origins.has('Austrália'));
assert.ok(origins.has('British Council (publicador)'));
assert.deepEqual(keyCounts,[13,13,13,13]);
const altered=structuredClone(openArchive);altered[0].source='https://untrusted.example/audio';assert.throws(()=>validateArchive(altered),/não autorizada/);
const bad=structuredClone(openArchive);bad[bad.length-1].questions[0].choices[0]=bad[bad.length-1].questions[0].choices[1];assert.throws(()=>validateArchive(bad),/inválida/);
const state=blank(),e=everydayListening[4];
for(const [key,value] of Object.entries({before:'Hypothesis about accents',evidence:'Regional expressions',summary:'My own detailed summary',notes:'Vocabulary notes',quiz:JSON.stringify({answers:e.questions.map(q=>q.correctIndex)})}))state.writing[`archive:${e.id}:${key}`]=value;
const copy=sanitizeState(JSON.parse(JSON.stringify(state)));
for(const kind of ['before','evidence','summary','notes','quiz'])assert.equal(copy.writing[`archive:${e.id}:${kind}`],state.writing[`archive:${e.id}:${kind}`]);
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');assert.match(app,/archive-region/);assert.match(app,/e\.origin/);assert.match(app,/Ouvir na fonte original/);assert.doesNotMatch(app,/O áudio e a transcrição estão na mesma página oficial da NASA/);
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');assert.match(sw,/everyday-listening\.js/);assert.match(sw,/v676-natural/);
const hosting=JSON.parse(fs.readFileSync(new URL('../firebase.json',import.meta.url),'utf8'));
assert.ok(hosting.hosting.headers[0].headers.some(x=>x.key==='Content-Security-Policy'));
console.log('PASS: 13 real-world English resources, 52 verified answer structures, 3 source origins, rights, backup, UI and offline cache.');
