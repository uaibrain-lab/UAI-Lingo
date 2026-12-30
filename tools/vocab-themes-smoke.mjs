import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {THEME_COURSES,themeWords,themeProgress,spokenForm,buildDeck} from '../src/word-bank.js';
const root=new URL('../',import.meta.url);execFileSync(process.execPath,['tools/build-vocab.mjs','--check'],{cwd:root});let total=0;
for(const id of THEME_COURSES){const p=JSON.parse(fs.readFileSync(new URL(`content/vocab/${id}.json`,root)));assert.equal(p.courseId,id);const seen=new Set();
 assert.deepEqual([...new Set(p.themes.map(t=>t.level))],['A1','A2','B1','B2','C1','C2']);assert.equal(new Set(p.themes.map(t=>t.level+t.name)).size,p.themes.length,'nome repetido');
 for(const t of p.themes){for(const w of t.words)assert.ok(!w[3]||w[4]&&w[4]!==w[3],w[0]);assert.ok(t.name&&t.words.length>=2);const w=themeWords(t,id);assert.equal(new Set(w.map(x=>x.key)).size,w.length);for(const x of w){total++;assert.ok(x.source&&x.meaning&&!seen.has(x.source),x.source);seen.add(x.source);assert.ok(spokenForm(x.source));}
  assert.equal(buildDeck(w,{}).length,Math.min(8,w.length));}
 const find=s=>p.themes.flatMap(t=>t.words).find(w=>w[0]===s)[1];
 if(id==='fr-pt-a1'){assert.equal(find('le chien'),'o cachorro');assert.equal(find('poser un lapin'),'dar o bolo, não aparecer ao encontro');assert.equal(find('la natation'),'a natação');assert.equal(find('faire → j’ai fait'),'fazer');assert.ok(p.themes.some(t=>t.id==='x1'&&t.level==='A1'&&/irregulares no presente/.test(t.name)));assert.equal(find('le locuteur natif'),'o falante nativo');}
 else if(id==='es-pt-a1'){assert.equal(find('embarazada'),'grávida (não embaraçada)');assert.ok(p.themes.length>=10);assert.ok(p.themes.every(t=>t.id.startsWith('x')));}
 else{assert.equal(find('elephant'),'elefante');assert.equal(find('go, went, gone'),'ir');assert.equal(p.themes.filter(t=>/as três formas/.test(t.name)&&t.level==='A2').length,3);assert.equal(find('call it a day'),'encerrar por hoje');assert.equal(find('loquacious'),'loquaz, falador');}}
assert.equal(spokenForm('beau / belle'),'beau');assert.equal(spokenForm('be, was/were, been'),'be, was, were, been');assert.equal(spokenForm('faire → j’ai fait'),'faire, j’ai fait');assert.equal(spokenForm('être : je suis'),'être, je suis');assert.equal(spokenForm('worked (/t/)'),'worked');assert.equal(spokenForm('at 8:30'),'at 8:30');assert.equal(spokenForm('gentil(le)'),'gentil');assert.equal(spokenForm('bien que (+ subjonctif)'),'bien que');
assert.deepEqual(themeProgress([{key:'a'},{key:'b'}],{a:{due:5,interval:1}},10),{total:2,started:1,firm:0,due:1});
console.log(`PASS vocabulário por tema: ${total} palavras`);
