import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {EN_PACKS,PT_PACKS,ensurePt,translation,situation,toolbar} from '../src/theory-pt.js';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root));let items=0,extras=0;
for(const [id,levels] of Object.entries(EN_PACKS)){assert.ok(!PT_PACKS[id]);for(const level of levels){
 const pack=JSON.parse(read(`content/en/${id}-${level.toLowerCase()}.json`)),course=JSON.parse(zlib.gunzipSync(read(`content/${id}-${level.toLowerCase()}.json.gz`)));course.id=id;
 const lessons=course.units.flatMap(u=>u.lessons),before=lessons.map(l=>l.exercises.map(e=>e.id)),sources=new Set(lessons.flatMap(l=>(l.theory.examples||[]).map(e=>e.source.trim())));
 await ensurePt(id,level,course,async url=>{assert.match(String(url),/content\/en\//);return {ok:true,json:async()=>pack};});
 for(const [k,v] of Object.entries(pack.t)){items++;assert.ok(sources.has(k.replace(/^@/,'')),`${id} ${k}`);assert.ok(v.trim()&&v.length<400);}
 lessons.forEach((l,i)=>{assert.deepEqual(l.exercises.filter(e=>!e.ptExtra).map(e=>e.id),before[i]);const ids=new Set();for(const e of l.exercises){assert.ok(!ids.has(e.id));ids.add(e.id);if(!e.ptExtra)continue;extras++;assert.equal(e.type,'choice');assert.ok(e.choices.includes(e.answer)&&new Set(e.choices).size===e.choices.length&&e.choices.length>=3);}});}}
assert.equal(situation('fl-fr-fr','x'),null);
// Nenhum curso depende mais do apoio em inglês: todos os antigos passaram para o português.
assert.equal(Object.keys(EN_PACKS).length,0);assert.match(toolbar('both',true),/aria-pressed="true">Com inglês/);
console.log(`english-help-smoke ok: ${items} traduções, ${extras} exercícios de significado`);
