import assert from 'node:assert/strict';
import {appSource} from './app-source.mjs';
import fs from 'node:fs';
import {OFICINA_LANGS,found,size,goal,read as saved,officeKey} from '../src/oficinas.js';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const script={ru:/\p{Script=Cyrillic}/u,ja:/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u,zh:/\p{Script=Han}/u};
for(const lang of OFICINA_LANGS){
 const p=JSON.parse(read(`content/oficinas/${lang}.json`));
 assert.ok(p.conversations.length>=12);assert.equal(new Set(p.conversations.map(c=>c.id)).size,p.conversations.length);assert.ok(p.writing.length>=12);assert.equal(new Set(p.writing.map(w=>w.id)).size,p.writing.length);
 for(const list of [p.conversations,p.writing])for(const level of ['A1','A2','B1','B2','C1','C2'])assert.ok(list.filter(x=>x.level===level).length>=2,`${lang} ${level}`);
 for(let i=1;i<p.conversations.length;i++)assert.ok(['A1','A2','B1','B2','C1','C2'].indexOf(p.conversations[i-1].level)<=['A1','A2','B1','B2','C1','C2'].indexOf(p.conversations[i].level),`${lang}: conversas fora da ordem de nível`);
 for(const c of p.conversations){assert.equal(c.turns.length,3);for(const t of c.turns){
  for(const k of ['task','tip','line','answer','linePt','answerPt'])assert.ok(t[k],`${lang} ${c.id} ${k}`);
  if(script[lang])assert.match(t.answer,script[lang]);
  if(lang==='ja'||lang==='zh')assert.ok(t.lineReading&&t.answerReading,`${lang} ${c.id} leitura`);
  assert.deepEqual(found(t.answer,t.keys).missing,[],`${lang} ${c.id}: expressão fora do exemplo`);}}
 for(const w of p.writing){assert.ok(w.plan.length>=3&&w.criteria.length>=3&&w.modelPt);
  assert.deepEqual(found(w.model,w.keys).missing,[],`${lang} ${w.id}: expressão fora do modelo`);
  assert.ok(size(w.model,lang)>=goal(w,lang)*.75,`${lang} ${w.id}: modelo curto (${size(w.model,lang)}/${goal(w,lang)})`);}
}
assert.equal(size("L'été, c'est bien.",'fr'),3);assert.equal(size('你好！再见。','zh'),4);
assert.equal(saved({[officeKey('es','w','meet')]:'{"v":1,"t":"x","c":[]}'},'es','w','meet').t,'x');
assert.equal(saved({x:'não é json'},'es','w','meet'),null);
assert.match(officeKey('zh','c','negotiate'),/^[a-z0-9:_-]{1,130}$/i);
assert.match(read('sw.js'),/oficinas\\\.js/);assert.match(appSource(),/import\('\.\/oficinas\.js'\)/);
{const es=JSON.parse(read('content/oficinas/es.json'));assert.ok(es.conversations.length>=24,'espanhol com conversas extras');assert.ok(es.writing.length>=24,'espanhol com escritas extras');}
console.log('PASS oficinas');
