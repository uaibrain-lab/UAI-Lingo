import assert from 'node:assert/strict';
import fs from 'node:fs';
import {validateCourse} from '../src/data.js';
const code=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
for(const filename of ['writing-lab.js','advanced-readings.js','conversation-practice.js','conversation-branches.js']){
 assert.ok(code.includes(`import('./${filename}')`),'Lazy import is required for '+filename);
 assert.ok(!code.includes(`from './${filename}'`),'Static import should not eagerly run '+filename);
}
assert.match(code,/optionalPending=new Map/);
assert.match(code,/optionalLoaded=new Set/);
assert.match(code,/if\(needsOptional\(page\)&&\(!optionalLoaded\.has\(optionalKey\(page\)\)\|\|\(page==='gramatica'&&grammarFor!==course\(\)\.id\)\|\|\(page==='cultura'&&cultureFor!==course\(\)\.id\)\|\|\(page==='praticar'&&\(course\(\)\.id==='fr-pt-a1'\|\|hasSpanishGrammar\(\)\)&&bilansFor!==course\(\)\.id\)\|\|\(page==='conversar'&&\(hasFrenchAteliers\(\)\|\|hasEnglishExtras\(\)\|\|hasSpanishGrammar\(\)\)&&challengesFor!==course\(\)\.id\)\)\)/);
const cache=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
for(const f of ['src/writing-lab.js','src/advanced-readings.js','src/conversation-practice.js','src/conversation-branches.js','src/persistence-snapshot.js'])assert.ok(cache.includes(`'./${f}'`),'Modules still precached for offline use');
const example=JSON.parse(fs.readFileSync(new URL('../exemplos/espanhol-minicurso.json',import.meta.url),'utf8'));
assert.equal(validateCourse(example),example);
const broken=structuredClone(example);delete broken.units[0].level;
assert.throws(()=>validateCourse(broken),/level entre A1 e C2/);
assert.match(code,/Leia o texto em \$\{esc\((course\(\)\.language|langWord\(\))\)\}/);
assert.match(code,/class="dialogue-lines" lang="\$\{attributes\(course\(\)\.locale\)\}"/);
assert.equal((code.match(/id="essay-draft"/g)||[]).length,1);
console.log('PASS lazy workshops, offline cache, imported third-language fixture, native accessibility tags and validator rejection.');
