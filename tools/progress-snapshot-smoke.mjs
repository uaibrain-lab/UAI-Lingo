import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createProgressSnapshotter} from '../src/persistence-snapshot.js';
import {blank,markCoursesDirty,getCourseRevision} from '../src/store.js';

const snapshot=createProgressSnapshotter();
const state=blank();
state.customCourses=[{id:'custom-bulky',units:[{level:'A1',lessons:[{id:'x',content:'x'.repeat(350_000)}]}]}];
let courseClones=0;
const original=globalThis.structuredClone;
globalThis.structuredClone=value=>{
 if(Array.isArray(value)&&value[0]?.id==='custom-bulky')courseClones++;
 return original(value);
};
try{
 markCoursesDirty();
 const rev=getCourseRevision();
 const first=snapshot(state,rev);
 assert.equal(courseClones,1);
 state.sessions.push({id:'s1',lessonId:'x',courseId:'custom-bulky',total:3,correct:3,xp:35,timestamp:1,mode:'lesson'});
 const second=snapshot(state,rev);
 assert.equal(courseClones,1,'Progress-only writes should not clone bulky course');
 assert.strictEqual(first.customCourses,second.customCourses,'Frozen-by-convention reused course snapshot');
 assert.equal(first.sessions.length,0);
 assert.equal(second.sessions.length,1);
 state.sessions[0].correct=1;
 const third=snapshot(state,rev);
 assert.equal(second.sessions[0].correct,3,'An earlier queued snapshot stays unchanged');
 assert.equal(third.sessions[0].correct,1);
 state.customCourses[0].units[0].lessons[0].content='new author edit';
 markCoursesDirty();
 const updated=snapshot(state,getCourseRevision());
 assert.equal(courseClones,2);
 assert.equal(first.customCourses[0].units[0].lessons[0].content.length,350_000);
 assert.equal(updated.customCourses[0].units[0].lessons[0].content,'new author edit');
 state.customCourses=[];
 markCoursesDirty();
 const removed=snapshot(state,getCourseRevision());
 assert.deepEqual(removed.customCourses,[]);
}finally{globalThis.structuredClone=original;}
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(app,/prepareSave\(state,getCourseRevision\(\)/);
assert.match(app,/markCoursesDirty\(\)/);
console.log('PASS stable queued progress snapshots, no redundant 350KB course clones, course edits and removals preserve snapshots.');
