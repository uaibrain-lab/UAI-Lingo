import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {frenchCourse as c} from '../src/francais-a1.js';
import {assessments} from '../sources/french-assessments.js';
import {unitTestQuestions} from '../src/learning.js';
import {createPlacement} from '../src/placement.js';
const lessons=c.units.flatMap(u=>u.lessons),raw=s=>s.trim().toLowerCase(),norm=s=>raw(s).replace(/[’']/g,"'").replace(/[^\p{L}\p{N}' ]/gu,' ').replace(/ +/g,' ').trim(),bad=[];
assert.deepEqual([...assessments.keys()].sort(),lessons.map(l=>l.id).sort());
const used=new Set();for(const l of lessons){for(const e of l.theory.examples)used.add(norm(e.source));for(const e of l.exercises)for(const t of [e.answer,e.speech])if(t)used.add(norm(t));}
const tcf=readFileSync(new URL('../sources/tcf-1.txt',import.meta.url),'utf8');
for(const [id,rows] of assessments){if(rows.length!==6){bad.push(`${id}: ${rows.length} linhas`);continue;}
 rows.forEach((x,i)=>{const ear=i===2||i===5,gap=[0,1,4].includes(i),o=x.slice(ear?0:1),key=ear?x[0]:i===3?x[1]:x[0].replace('___',x[1]);
  if(o.length!==4||new Set(o.map(raw)).size!==4)bad.push(`${id} ${i+1}: alternativas`);
  if(ear&&new Set(o.map(norm)).size!==4)bad.push(`${id} ${i+1}: escuta ambígua`);
  if(gap&&x[0].split('___').length!==2)bad.push(`${id} ${i+1}: lacuna`);
  if(norm(key).split(' ').length>2&&used.has(norm(key)))bad.push(`${id} ${i+1}: já aparece na lição: ${key}`);
  if(ear&&tcf.includes(x[0]))bad.push(`${id} ${i+1}: já está no simulado`);});}
assert.deepEqual(bad,[]);
const all=new Set();for(const u of c.units){for(const [kind,k] of [['skip',4],['placement',2]]){const q=unitTestQuestions(u,kind);assert.equal(q.length,k*u.lessons.length,u.id+kind);assert.ok(q.every(x=>/-(?:prova|diag)\d$/.test(x.id)));for(const x of q){assert.ok(!all.has(x.id));all.add(x.id);assert.ok(x.choices.includes(x.answer));}}}
assert.equal(all.size,1152);const d=createPlacement(c,'B1');assert.equal(d.questions.length,9);assert.ok(d.questions.some(q=>q.type==='listen'));
console.log('PASS provas do francês: 1152 perguntas inéditas');
