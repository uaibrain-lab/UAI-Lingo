import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
// Um buraco na lista (",,") ou arquivo ausente faz cache.addAll falhar e o app perde o modo offline.
const src=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
const shell=new Function(src.match(/const SHELL=(\[[\s\S]*?\n\]);/)[1].replace(/^/,'return '))();
assert.equal(Object.keys(shell).length,shell.length,'SHELL com entradas vazias');
assert.equal(new Set(shell).size,shell.length,'SHELL com duplicatas');
for(const f of shell)if(f!=='./')assert.ok(existsSync(new URL('../'+f.slice(2),import.meta.url)),f);
// Todo módulo importado de forma fixa a partir do app.js precisa estar no SHELL; senão, quem instala
// e abre o app sem internet fica sem o módulo e o app não carrega.
const seen=new Set(),todo=['src/app.js'];
while(todo.length){const f=todo.pop();if(seen.has(f)||!existsSync(new URL('../'+f,import.meta.url)))continue;seen.add(f);
 const code=readFileSync(new URL('../'+f,import.meta.url),'utf8');
 for(const m of code.matchAll(/(?:import[^'"]*?from\s*|import\s*)['"]\.\/([\w./-]+\.js)['"]/g))todo.push(m[1]);}
for(const f of seen)assert.ok(shell.includes('./'+f),`${f} é importado pelo app mas não está no SHELL do sw.js`);
console.log(`sw-shell-smoke ok: ${shell.length} arquivos`);
