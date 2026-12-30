import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {courseManifest,validateCourse} from '../src/data.js';
import {english} from '../src/data-source.js';
import {frenchCourse} from '../src/francais-a1.js';
import {createPlacement} from '../src/placement.js';
const totals={
 'en-pt-a1':{units:87,lessons:192,exercises:2295,levels:[16,15,14,14,14,14]},
 'fr-pt-a1':{units:64,lessons:192,exercises:2496,levels:[15,12,10,9,9,9]},
};
const levels=['A1','A2','B1','B2','C1','C2'];
for(const source of [english,frenchCourse]){
 const expected=totals[source.id];
 assert.ok(expected,'Unexpected course ID');
 if(source.id==='fr-pt-a1')assert.equal(validateCourse(source),source);
 assert.equal(source.units.length,expected.units);
 assert.equal(source.units.flatMap(u=>u.lessons).length,expected.lessons);
 assert.equal(source.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).length,expected.exercises);
 assert.deepEqual(levels.map(level=>source.units.filter(u=>u.level===level).length),expected.levels);
 const head=courseManifest.courses[source.id];
 assert.deepEqual(head.units.map(u=>u.id),source.units.map(u=>u.id));
 assert.equal(head.locale,source.locale);
 const lessonIDs=new Set(), exerciseIDs=new Set();
 for(const level of levels){
  const ref=courseManifest.packs[`${source.id}:${level}`];
  assert.ok(ref,`${source.id} must have a ${level} pack`);
  const buf=fs.readFileSync(new URL('../'+ref.file,import.meta.url));
  assert.equal(buf.length,ref.bytes,`Byte count: ${ref.file}`);
  assert.equal(crypto.createHash('sha256').update(buf).digest('hex'),ref.sha256,`Hash: ${ref.file}`);
  const pack=JSON.parse(buf);
  assert.equal(pack.courseId,source.id);assert.equal(pack.level,level);assert.equal(pack.schemaVersion,1);
  assert.deepEqual(pack.units,source.units.filter(u=>u.level===level),`Pack must preserve all original content and IDs for ${level}`);
  assert.equal(pack.units.length,ref.units);
  assert.equal(pack.units.flatMap(u=>u.lessons).length,ref.lessons);
  assert.equal(pack.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).length,ref.exercises);
  for(const u of pack.units)for(const l of u.lessons){
   assert.ok(!lessonIDs.has(l.id),`Duplicate lesson ID ${l.id}`);lessonIDs.add(l.id);
   assert.ok(l.theory?.concept&&l.theory.rule&&l.theory.examples?.length);
   for(const q of l.exercises){assert.ok(!exerciseIDs.has(q.id),`Duplicate question ID ${q.id}`);exerciseIDs.add(q.id);}
  }
 }
}
for(const level of levels){
 const placement=createPlacement(frenchCourse,level);
 assert.ok(placement,'French placement null at '+level);
 assert.equal(placement.questions.length,9,`9 questions at ${level}`);
 assert.ok(placement.questions.every(q=>q.assessmentLevel&&q.id));
}
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/cache\.put\(req,response\.clone\(\)\)/);
assert.match(sw,/fr-pt-a1-a1\.json/);
assert.doesNotMatch(sw,/['"]\.\/content\/fr-pt-a1-c2\.json['"]/); // C2 is truly loaded on demand.
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(app,/placementPicker=true;render\(\);return;/);
assert.doesNotMatch(app,/módulo complementar A1|desta prévia|Testar conhecimentos A1/);
console.log('PASS: 2 courses, all 12 packs byte-for-byte faithful to authored content; full French A1–C2 (64/192/2496), level-specific 9-item placement, hashes, identities, optional French caching.');
