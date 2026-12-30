import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {estimateLevel,countWords,clock,readResults,SECTIONS,SETS,CANADA,canadaPack,sectionSpec} from '../src/tcf.js';
const root=new URL('../',import.meta.url);execFileSync(process.execPath,['tools/build-tcf.mjs','--check'],{cwd:root});
const course=JSON.stringify([1,2].map(n=>fs.readFileSync(new URL(`sources/fr-lectures-${n}.txt`,root),'utf8')));
for(const n of SETS){const p=JSON.parse(fs.readFileSync(new URL(`content/tcf/${n}.json`,root)));const ids=new Set(),pos=[0,0,0,0];
 for(const [k,s] of Object.entries(SECTIONS)){assert.equal(p[k].length,s.count);for(const q of p[k]){assert.ok(!ids.has(q.id));ids.add(q.id);assert.ok(q.why.length>10);
  if(k==='co'){assert.ok(q.turns.length&&q.turns.every(t=>t.speaker&&t.text),q.id);for(const t of q.turns)assert.ok(!course.includes(t.text)||t.text.length<25,'repetida da lição: '+t.text);}
  if(k==='ce')assert.ok(q.passage.length>60);if(k==='st')assert.ok(q.prompt.includes('___'));}}
 const all=[...p.co,...p.st,...p.ce],right=Object.fromEntries(all.map(q=>[q.id,q.answer]));assert.equal(all.length,76);
 assert.equal(estimateLevel(all,right).level,'C2');assert.equal(estimateLevel(all,{}).level,null);
 assert.equal(estimateLevel(all,Object.fromEntries(all.filter(q=>['A1','A2','B1'].includes(q.level)).map(q=>[q.id,q.answer]))).level,'B1');
 // Acertar só o difícil, por sorte, não eleva o nível.
 assert.equal(estimateLevel(all,Object.fromEntries(all.filter(q=>q.level==='C2').map(q=>[q.id,q.answer]))).level,null);}
const packs=SETS.map(n=>JSON.parse(fs.readFileSync(new URL(`content/tcf/${n}.json`,root))));
// Nenhuma questão se repete entre as provas.
const seen=new Set();for(const p of packs)for(const k of Object.keys(SECTIONS))for(const q of p[k]){const sig=q.prompt+'|'+(q.passage||'')+'|'+JSON.stringify(q.turns||'');assert.ok(!seen.has(sig),'repetida: '+q.id);seen.add(sig);}
const used=new Set();for(const id of CANADA){const p=canadaPack(id,packs.slice(0,3));for(const k of ['co','ce']){assert.equal(p[k].length,39);assert.equal(sectionSpec(id,k).count,39);for(const q of p[k]){assert.ok(!used.has(q.id),'repetida no Canada: '+q.id);used.add(q.id);}assert.ok(new Set(p[k].map(q=>q.id.split('-')[0])).size===3);}}
assert.equal(sectionSpec('ca1','co').minutes,35);assert.equal(sectionSpec('ca1','ce').minutes,60);assert.equal(sectionSpec(1,'ce').minutes,45);
assert.equal(countWords("C’est-à-dire  un bon sujet\n"),4);assert.equal(clock(125000),'2:05');
assert.equal(readResults({'tcf:r:a1':'{"v":1,"picks":{},"at":1}','tcf:r:b':'lixo','tcf:ee1:1':'texto'}).length,1);
assert.match(fs.readFileSync(new URL('sw.js',root),'utf8'),/tcf\\\.js/);
console.log('PASS simulado TCF: 4 provas de 76 questões e 2 no formato TCF Canada');
