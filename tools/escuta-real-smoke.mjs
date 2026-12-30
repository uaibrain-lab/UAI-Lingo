import assert from 'node:assert/strict';
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {gradeGap,score,order,readReal,realKey,KINDS} from '../src/escuta-real.js';
const root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root),'utf8');execFileSync(process.execPath,['tools/build-real.mjs','--check'],{cwd:root});
const csp=/"value": "(default-src[^"]+)"/.exec(read('firebase.json'))[1],rule=n=>csp.split(';').map(s=>s.trim()).find(s=>s.startsWith(n+' ')).split(' ').slice(1);
const allowed=(url,n)=>rule(n).some(r=>r.startsWith('https://')&&(r.includes('*.')?new URL(url).hostname.endsWith(r.split('*')[1]):new URL(url).origin===r));
for(const lang of ['en','fr','es','it','de','ru','ja','zh']){const main=['en','fr'].includes(lang),p=JSON.parse(read(`content/real/${lang}.json`));assert.ok(p.items.length>=(main?19:3),lang);
 for(const x of p.items){assert.ok(KINDS[x.kind]);for(const u of x.media.src||x.questions.flatMap(q=>q.clip.src))assert.ok(allowed(u,x.media.type==='ted'?'frame-src':'media-src'),'CSP bloqueia '+u);
  if(x.media.type==='clips')assert.ok(x.level==='A1'&&x.gaps.length===x.questions.length&&x.questions.every(q=>q.clip.by&&q.clip.page));
  for(const q of x.questions){assert.equal(new Set(q.choices).size,4);assert.deepEqual([...order(q,x.id)].sort(),[...q.choices].sort());}
  const all=score(x,x.questions.map(q=>q.answer),x.gaps.map(g=>g.answer));assert.equal(all.correct,all.total);assert.equal(score(x,[],[]).correct,0);}
 // A resposta certa não pode cair sempre na mesma posição.
 const pos=[0,0,0,0];for(const x of p.items)for(const q of x.questions)pos[order(q,x.id).indexOf(q.answer)]++;assert.ok(Math.min(...pos)>=(main?5:1),lang+' '+pos);}
assert.equal(gradeGap('décès','deces'),'quase');assert.equal(gradeGap('l’eau',"L'eau"),'certo');assert.equal(gradeGap('loi','roi'),'errado');assert.equal(gradeGap('loi',''),'errado');
assert.equal(readReal({[realKey('fr','a')]:'{"v":1,"correct":3,"total":7,"at":1}'},'fr','a').correct,3);assert.equal(readReal({[realKey('fr','a')]:'x'},'fr','a'),null);
assert.match(read('sw.js'),/escuta-real\\\.js/);
console.log('PASS escuta real');
