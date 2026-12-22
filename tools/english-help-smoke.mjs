import assert from 'node:assert/strict';
import fs from 'node:fs';
import zlib from 'node:zlib';
import {EN_PACKS,PT_PACKS,ensurePt,translation,situation,promptText,tipText,examplesHTML,toolbar} from '../theory-pt.js';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root));let items=0,extras=0;
for(const [id,levels] of Object.entries(EN_PACKS)){assert.ok(!PT_PACKS[id]);for(const level of levels){
 const pack=JSON.parse(read(`content/en/${id}-${level.toLowerCase()}.json`)),course=JSON.parse(zlib.gunzipSync(read(`content/${id}-${level.toLowerCase()}.json.gz`)));course.id=id;
 const lessons=course.units.flatMap(u=>u.lessons),before=lessons.map(l=>l.exercises.map(e=>e.id)),sources=new Set(lessons.flatMap(l=>(l.theory.examples||[]).map(e=>e.source.trim())));
 await ensurePt(id,level,course,async url=>{assert.match(String(url),/content\/en\//);return {ok:true,json:async()=>pack};});
 for(const [k,v] of Object.entries(pack.t)){items++;assert.ok(sources.has(k.replace(/^@/,'')),`${id} ${k}`);assert.ok(v.trim()&&v.length<400);}
 lessons.forEach((l,i)=>{assert.deepEqual(l.exercises.filter(e=>!e.ptExtra).map(e=>e.id),before[i]);const ids=new Set();for(const e of l.exercises){assert.ok(!ids.has(e.id));ids.add(e.id);if(!e.ptExtra)continue;extras++;assert.equal(e.type,'choice');assert.ok(e.choices.includes(e.answer)&&new Set(e.choices).size===e.choices.length&&e.choices.length>=3);}});}}
assert.equal(translation('fl-de-de','der Kellner'),'Waiter (male)');assert.equal(translation('fl-es-es','Necesito un bolígrafo.'),'I need a pen.');assert.ok(situation('fl-fr-fr',"J'ai mal à la tête.").includes('headache'));
// O enunciado nunca é trocado pelo inglês: entregaria a resposta.
assert.equal(promptText('fl-es-es','Lee:\nNecesito un bolígrafo.','pt'),'Lee:\nNecesito un bolígrafo.');assert.equal(tipText('fl-es-es','Necesito un bolígrafo.','pt'),'Necesito un bolígrafo. = I need a pen.');
const html=examplesHTML('fl-es-es',{sourceRef:{kind:'grammar'},theory:{examples:[{source:'Necesito un bolígrafo.'}]}},'pt','es-ES');assert.match(html,/<b lang="en">I need a pen\.<\/b>/);assert.ok(!examplesHTML('fl-es-es',{sourceRef:{kind:'grammar'},theory:{examples:[{source:'Necesito un bolígrafo.'}]}},'orig','es-ES').includes('pen'));
assert.match(toolbar('both',true),/aria-pressed="true">Com inglês/);
console.log(`english-help-smoke ok: ${items} traduções, ${extras} exercícios de significado`);
