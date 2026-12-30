import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>JSON.parse(fs.readFileSync(new URL(p,import.meta.url),'utf8'));
const data=await import('../src/character-data.js');
const kanji=read('../content/chars/ja-kanji.json'),hanzi=read('../content/chars/zh-hanzi.json'),kana=read('../content/chars/ja-kana.json');
assert.equal(data.KANJI.length,164);assert.equal(data.HANZI.length,137);assert.equal(data.HIRAGANA.length,46);assert.equal(data.KATAKANA.length,46);
for(const [list,strokes] of [[data.KANJI,kanji],[data.HANZI,hanzi]])for(const it of list){const ch=it.c||it.ch;assert.ok(strokes[ch]&&strokes[ch].m.length>0,'strokes '+ch);assert.equal(strokes[ch].s.length,strokes[ch].m.length);}
for(const it of [...data.HIRAGANA,...data.KATAKANA]){const ch=it.c||it.ch;assert.ok(kana[ch]&&kana[ch].m.length>0,'kana '+ch);}
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');assert.match(app,new RegExp(`total:l==='ja'\\?${data.HIRAGANA.length+data.KATAKANA.length+data.KANJI.length}:${data.HANZI.length}`),'totais da Home precisam acompanhar os dados');
for(const list of [data.KANJI,data.HANZI]){assert.equal(new Set(list.map(i=>i.c)).size,list.length);for(const i of list){assert.ok(i.s&&i.s.length>8,'história '+i.c);assert.ok(i.m&&i.r,'campos '+i.c);}}
const kset=new Set(data.KANJI.map(i=>i.c)),hset=new Set(data.HANZI.map(i=>i.c));
for(const [list,set] of [[data.WORDS_JA,kset],[data.WORDS_ZH,hset]]){assert.equal(new Set(list.map(w=>w[0])).size,list.length,'palavra duplicada');for(const [w,r,m] of list){assert.ok(w&&r&&m);for(const c of w)if(/[\u3400-\u9fff]/.test(c))assert.ok(set.has(c),'caractere fora do laboratório em '+w+': '+c);}}
const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/CHARACTER_ASSETS/);assert.match(sw,/SKIP_WAITING/);assert.doesNotMatch(sw,/addEventListener\('install'[^\n]*skipWaiting\(/);
const m=read('../manifest.webmanifest');assert.ok(m.shortcuts.length>=3&&m.icons.some(i=>i.purpose==='maskable'));
console.log('character-lab-smoke ok');
