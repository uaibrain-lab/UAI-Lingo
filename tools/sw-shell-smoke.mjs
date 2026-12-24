import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
// Um buraco na lista (",,") ou arquivo ausente faz cache.addAll falhar e o app perde o modo offline.
const src=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
const shell=new Function(src.match(/const SHELL=(\[[\s\S]*?\n\]);/)[1].replace(/^/,'return '))();
assert.equal(Object.keys(shell).length,shell.length,'SHELL com entradas vazias');
assert.equal(new Set(shell).size,shell.length,'SHELL com duplicatas');
for(const f of shell)if(f!=='./')assert.ok(existsSync(new URL('../'+f.slice(2),import.meta.url)),f);
console.log(`sw-shell-smoke ok: ${shell.length} arquivos`);
