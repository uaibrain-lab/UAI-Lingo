import assert from 'node:assert/strict';
import {appSource} from './app-source.mjs';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {EXAMS,examFor} from '../src/simulado-exams.js';
import {estimateLevel,countWords,clock,readResults} from '../src/simulado.js';
const root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root),'utf8');
execFileSync(process.execPath,['tools/build-simulado.mjs','--check'],{cwd:root});
let total=0;
for(const [course,e] of Object.entries(EXAMS)){assert.equal(examFor(course),e);assert.ok(e.source.url.startsWith('https://'));
 for(const n of e.sets){const p=JSON.parse(read(`content/simulado/${e.id}-${n}.json`)),ids=new Set();let longest=0,count=0;
  assert.equal(p.exam,e.id);assert.equal(p.id,n);assert.equal(p.ee.length,e.tasks.ee);assert.equal(p.eo.length,e.tasks.eo);
  for(const t of [...p.ee,...p.eo])assert.ok(t.text.length>80&&t.max>t.min,'tarefa curta: '+t.text);
  for(const k of e.order){const s=e.sections[k],qs=p[k];assert.equal(qs.length,s.count,k);assert.deepEqual(e.levels.map(l=>qs.filter(q=>q.level===l).length),s.plan);
   for(const q of qs){assert.ok(!ids.has(q.id));ids.add(q.id);assert.equal(q.choices.length,e.options);assert.equal(q.choices[0],q.answer);assert.equal(new Set(q.choices).size,e.options);
    assert.ok(q.why.length>=25,'explicação curta: '+q.id);assert.ok(q.task,'sem tarefa: '+q.id);
    if(k==='co')assert.ok(q.turns.length&&q.turns.every(t=>t.speaker&&t.text.length>3),q.id);else assert.ok(q.passage.length>=60,q.id);
    if(q.group){const g=qs.filter(x=>x.group===q.group);assert.ok(g.length>1);assert.ok(g.every(x=>JSON.stringify(x.turns||x.passage)===JSON.stringify(q.turns||q.passage)));}
    const L=q.choices.map(c=>c.length),m=Math.max(...L);count++;if(L[0]===m&&L.filter(x=>x===m).length===1)longest++;
    for(const w of q.choices.slice(1))assert.ok(w.length<=Math.max(12,q.answer.length*4),'errada longa demais: '+q.id);}}
  // A certa não pode ser quase sempre a mais longa: quem chuta pela aparência não deve passar.
  assert.ok(longest/count<=.25,`${e.id}-${n}: certa é a única mais longa em ${longest} de ${count}`);
  // Nada de dados pessoais do dono do projeto no conteúdo público.
  assert.ok(!/Belo Horizonte|13 de abril|2001/.test(JSON.stringify(p)));
  const all=e.order.flatMap(k=>p[k]),right=Object.fromEntries(all.map(q=>[q.id,q.answer])),top=e.levels.at(-1);
  assert.equal(estimateLevel(all,right,e.levels).level,top);assert.equal(estimateLevel(all,{},e.levels).level,null);
  assert.equal(estimateLevel(all,Object.fromEntries(all.filter(q=>['A1','A2','B1'].includes(q.level)).map(q=>[q.id,q.answer])),e.levels).level,'B1');
  assert.equal(estimateLevel(all,Object.fromEntries(all.filter(q=>q.level===top).map(q=>[q.id,q.answer])),e.levels).level,null);
  total+=all.length;}}
// Nenhuma questão se repete entre as provas do mesmo exame.
for(const e of Object.values(EXAMS)){const seen=new Set();for(const n of e.sets){const p=JSON.parse(read(`content/simulado/${e.id}-${n}.json`));for(const k of e.order)for(const q of p[k]){const sig=q.prompt+'|'+(q.passage||JSON.stringify(q.turns));assert.ok(!seen.has(sig),'repetida: '+q.id);seen.add(sig);}}}
assert.equal(countWords('Hola,  ¿qué tal?\n'),3);assert.equal(clock(125000),'2:05');
assert.equal(readResults({'sim:siele:r:a1':'{"v":1,"picks":{},"at":1}','sim:siele:r:b':'lixo','sim:outro:r:c':'{"v":1,"picks":{},"at":2}','sim:siele:ee1:1':'texto'},EXAMS['es-pt-a1']).length,1);
const sw=read('sw.js'),app=appSource();
assert.match(sw,/simulado\\\.js/);assert.match(sw,/\.\/src\/simulado-exams\.js/);assert.match(sw,/tcf\|simulado/);
assert.match(app,/'simulado'/);assert.match(app,/import\('\.\/simulado\.js'\)/);assert.match(app,/action\.startsWith\('sim-'\)/);
assert.match(read('.github/workflows/testes.yml'),/build-simulado\.mjs --check/);
console.log(`PASS simulado de prova oficial: ${Object.values(EXAMS).map(e=>e.title).join(', ')}, ${total} questões`);
