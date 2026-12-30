// Regressão da auditoria de 30/12/2026: backup hostil não injeta HTML nem trava o app, e o deploy não leva o .git.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sanitizeState} from '../src/store.js';
import {isRenderableCourse} from '../src/course-validate.js';
const evil='<img src=x onerror=alert(1)>';
const s=sanitizeState({sessions:[{id:'s',lessonId:'l',courseId:'c',xp:evil,correct:evil,total:'7',timestamp:5}],customCourses:[null,{id:'x'}],settings:{courseId:'x',name:{},dailyGoal:evil,theme:evil}});
assert.deepEqual([s.sessions[0].xp,s.sessions[0].correct,s.sessions[0].total],[0,0,7]);
assert.deepEqual(s.customCourses,[]);
assert.deepEqual([s.settings.name,s.settings.dailyGoal,s.settings.theme],['Estudante',30,'dark']);
const draft={id:'custom-a',title:'A',language:'A',locale:'es',units:[{id:'unidade-1',level:'A1',lessons:[]}]};
assert.ok(isRenderableCourse(draft),'rascunho do estúdio continua válido');
assert.equal(sanitizeState({sessions:[],customCourses:[draft]}).customCourses.length,1);
assert.ok(!isRenderableCourse({...draft,units:[null]}));
const ignore=JSON.parse(readFileSync(new URL('../firebase.json',import.meta.url))).hosting.ignore;
assert.ok(ignore.includes('**/.git/**'));
console.log('restore-hardening: ok');
