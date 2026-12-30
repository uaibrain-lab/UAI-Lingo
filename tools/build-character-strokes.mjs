// Gera content/chars/*.json (traços e linhas medianas) a partir de fontes abertas, para uso 100% offline.
// Uso: node tools/build-character-strokes.mjs <hanzi-writer-data/> <hanzi-writer-data-jp/data/> <animCJK/graphicsJaKana.txt>
// Fontes (licenças preservadas em content/chars/LICENSES.md): Make Me a Hanzi / Arphic PL, animCJK (APL + LGPL).
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {KANJI,HANZI,HIRAGANA,KATAKANA} from '../src/character-data.js';
const [,, zhDir, jaDir, kanaFile]=process.argv;
if(!zhDir||!jaDir||!kanaFile){console.error('Uso: node tools/build-character-strokes.mjs <zh-dir> <ja-dir> <graphicsJaKana.txt>');process.exit(2);}
const out=path.join(path.dirname(fileURLToPath(import.meta.url)),'..','content','chars');
fs.mkdirSync(out,{recursive:true});
const round=n=>Math.round(n);
const compact=d=>({s:d.strokes,m:d.medians.map(m=>m.map(p=>[round(p[0]),round(p[1])]))});
function fromDir(dir,chars){const res={},missing=[];for(const c of chars){const f=path.join(dir,c+'.json');if(!fs.existsSync(f)){missing.push(c);continue;}res[c]=compact(JSON.parse(fs.readFileSync(f,'utf8')));}return {res,missing};}
const write=(name,obj)=>{const text=JSON.stringify(obj);fs.writeFileSync(path.join(out,name),text);console.log(name,Object.keys(obj).length,'caracteres',(text.length/1024).toFixed(0)+' KB');};
const kanji=fromDir(jaDir,KANJI.map(k=>k.c));
const hanzi=fromDir(zhDir,HANZI.map(k=>k.c));
const kana={};const wanted=new Set([...HIRAGANA,...KATAKANA].map(k=>k.c));
// O animCJK desenha alguns hiragana com laços (あ お す な ぬ ね の は ほ ま み む め よ る) repetindo o traço com um início
// deslocado, para a animação. Para ensino isso criaria traços a mais, então removemos as cópias (mesma cauda de pontos).
const sharedTail=(a,b)=>{let n=0;while(n<Math.min(a.length,b.length)&&a[a.length-1-n][0]===b[b.length-1-n][0]&&a[a.length-1-n][1]===b[b.length-1-n][1])n++;return n;};
function dedupeLoops(c){const s=[],m=[];c.m.forEach((med,i)=>{if(m.some(prev=>sharedTail(prev,med)>=3))return;s.push(c.s[i]);m.push(med);});return {s,m};}
for(const line of fs.readFileSync(kanaFile,'utf8').split('\n')){if(!line.trim())continue;const d=JSON.parse(line);if(wanted.has(d.character))kana[d.character]=dedupeLoops(compact(d));}
// Contagem oficial de traços: a geração falha se algum kana divergir.
const EXPECTED='あ3い2う2え2お3か3き4く1け3こ2さ3し1す2せ3そ1た4ち2つ1て1と2な4に3ぬ2ね2の1は3ひ1ふ4へ1ほ4ま3み2む3め2も3や3ゆ2よ2ら2り2る1れ2ろ1わ2を3ん1ア2イ2ウ3エ3オ3カ2キ3ク2ケ3コ2サ3シ3ス2セ2ソ2タ3チ3ツ3テ3ト2ナ2ニ2ヌ2ネ4ノ1ハ2ヒ2フ1ヘ1ホ4マ2ミ3ム2メ2モ3ヤ2ユ2ヨ3ラ2リ2ル2レ1ロ3ワ2ヲ3ン2';
const wrongCount=[...EXPECTED.matchAll(/(.)(\d)/gu)].filter(([,c,n])=>kana[c]&&kana[c].s.length!==Number(n)).map(([,c,n])=>`${c} (esperado ${n}, obtido ${kana[c].s.length})`);
if(wrongCount.length){console.error('Contagem de traços divergente:',wrongCount.join(', '));process.exit(1);}
const missingKana=[...wanted].filter(c=>!kana[c]);
write('ja-kanji.json',kanji.res);write('zh-hanzi.json',hanzi.res);write('ja-kana.json',kana);
const problems=[...kanji.missing.map(c=>'kanji '+c),...hanzi.missing.map(c=>'hanzi '+c),...missingKana.map(c=>'kana '+c)];
if(problems.length){console.error('FALTANDO:',problems.join(', '));process.exit(1);}
