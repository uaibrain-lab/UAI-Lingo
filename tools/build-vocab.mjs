// Gera content/vocab/<curso>.json: palavras, IPA e frases do FreeLingo (AGPL-3.0) + traduções autorais de sources/vocab-*.txt.
// Uso: node tools/build-vocab.mjs [--check]
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';
const root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root));let bad=0;
// Correção de fato no exemplo original (Edimburgo não fica no norte).
const FIX={'Edinburgh is in the north of Scotland.':'Inverness is in the north of Scotland.',
 // Números que envelhecem, uma palavra fora de sentido e um gênero trocado.
 'La francophonie réunit 88 pays.':'La francophonie réunit des pays des cinq continents.',
 'La France compte 49 sites au patrimoine mondial.':'La France compte de nombreux sites au patrimoine mondial.',
 "L'OIF regroupe 88 États et gouvernements.":"L'OIF regroupe des États et des gouvernements du monde entier.",
 "Son style fleurdelisé n'est pas du goût de tous.":'Le drapeau fleurdelisé est celui du Québec.',
 'Le polysyndète ralentit le rythme de la phrase.':'La polysyndète ralentit le rythme de la phrase.'};
const WORD={'le polysyndète':'la polysyndète'};
for(const [course,source,file] of [['fr-pt-a1','fl-fr-fr','vocab-fr'],['en-pt-a1','fl-en-us','vocab-en']]){
 const seen=new Set(),words=[];
 for(const level of ['A1','A2','B1','B2','C1','C2'])for(const l of JSON.parse(gunzipSync(read(`content/${source}-${level.toLowerCase()}.json.gz`))).units.flatMap(u=>u.lessons)){
  const title=l.title.replace(/ · \d+\/\d+$/,'');if(l.sourceRef.kind!=='vocabulary'||/alphabet/i.test(title))continue;
  for(const e of l.theory.examples)if(!seen.has(e.source)){seen.add(e.source);words.push({level,title,e});}}
 const phrases=new Map(read(`sources/${file}-frases.txt`).toString().trim().split('\n').map(l=>{const i=l.indexOf('|');return [l.slice(0,i),l.slice(i+1).split(' / ')];}));
 const rows=read(`sources/${file}.txt`).toString().trim().split('\n').map(r=>r.split('|')),themes=[];
 rows.forEach(([at,name,list],i)=>{const from=Number(at),to=i+1<rows.length?Number(rows[i+1][0]):words.length,part=words.slice(from,to),pt=list.split(';');
  if(pt.length!==part.length||new Set(part.map(w=>w.level+w.title)).size!==1)throw Error(`Tema desalinhado: ${file} ${name}`);
  const tr=phrases.get(`t${i+1}`);if(tr&&tr.length!==part.length)throw Error(`Frases desalinhadas: ${file} t${i+1}`);
  themes.push({id:`t${i+1}`,level:part[0].level,name,words:part.map((w,k)=>[WORD[w.e.source]||w.e.source,pt[k].trim(),w.e.ipa||'',FIX[w.e.usage]||w.e.usage||'',...(tr?[tr[k].trim()]:[])])});});
 const text=JSON.stringify({schemaVersion:1,courseId:course,themes})+'\n',out=new URL(`content/vocab/${course}.json`,root);
 if(process.argv.includes('--check')){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==text){console.error('OUT OF DATE',course);bad=1;}}else{fs.mkdirSync(new URL('content/vocab/',root),{recursive:true});fs.writeFileSync(out,text);}
 console.log(course,themes.length,'temas',words.length,'palavras',Math.round(text.length/1024)+' KB');}
process.exit(bad);
