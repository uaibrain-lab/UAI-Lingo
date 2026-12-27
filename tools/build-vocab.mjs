// Gera content/vocab/<curso>.json: palavras, IPA e frases do FreeLingo (AGPL-3.0) + traduções autorais de sources/vocab-*.txt.
// Uso: node tools/build-vocab.mjs [--check]
import fs from 'node:fs';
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
for(const [course,file] of [['fr-pt-a1','vocab-fr'],['en-pt-a1','vocab-en'],['es-pt-a1','vocab-es']]){
 const seen=new Set(),words=[],hasBase=fs.existsSync(new URL(`sources/${file}-base.json`,root));
 for(const l of hasBase?JSON.parse(read(`sources/${file}-base.json`)):[]){const {level}=l,title=l.title.replace(/ · \d+\/\d+$/,'');if(/alphabet/i.test(title))continue;
  for(const e of l.examples)if(!seen.has(e.source)){seen.add(e.source);words.push({level,title,e});}}
 const phrases=hasBase?new Map(read(`sources/${file}-frases.txt`).toString().trim().split('\n').map(l=>{const i=l.indexOf('|');return [l.slice(0,i),l.slice(i+1).split(' / ')];})):new Map();
 const rows=hasBase?read(`sources/${file}.txt`).toString().trim().split('\n').map(r=>r.split('|')):[],themes=[];
 rows.forEach(([at,name,list],i)=>{const from=Number(at),to=i+1<rows.length?Number(rows[i+1][0]):words.length,part=words.slice(from,to),pt=list.split(';');
  if(pt.length!==part.length||new Set(part.map(w=>w.level+w.title)).size!==1)throw Error(`Tema desalinhado: ${file} ${name}`);
  const tr=phrases.get(`t${i+1}`);if(tr&&tr.length!==part.length)throw Error(`Frases desalinhadas: ${file} t${i+1}`);
  themes.push({id:`t${i+1}`,level:part[0].level,name,words:part.map((w,k)=>[WORD[w.e.source]||w.e.source,pt[k].trim(),w.e.ipa||'',FIX[w.e.usage]||w.e.usage||'',...(tr?[tr[k].trim()]:[])])});});
 // Temas autorais extras (sources/<arquivo>-extra.json), cada um logo depois do último tema do mesmo nível.
 const extraFile=new URL(`sources/${file}-extra.json`,root);
 if(fs.existsSync(extraFile))for(const t of JSON.parse(fs.readFileSync(extraFile,'utf8')).themes){
  if(themes.some(x=>x.id===t.id))throw Error(`Tema extra repetido: ${file} ${t.id}`);
  for(const w of t.words)if(w.length!==5||!w[0]||!w[1]||!w[3]||!w[4])throw Error(`Palavra extra incompleta: ${file} ${w[0]}`);
  const ORDER=['A1','A2','B1','B2','C1','C2'],rank=ORDER.indexOf(t.level);let at=-1;themes.forEach((x,k)=>{if(ORDER.indexOf(x.level)<=rank)at=k;});themes.splice(at+1,0,{id:t.id,level:t.level,name:t.name,words:t.words});}
 const text=JSON.stringify({schemaVersion:1,courseId:course,themes})+'\n',out=new URL(`content/vocab/${course}.json`,root);
 if(process.argv.includes('--check')){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==text){console.error('OUT OF DATE',course);bad=1;}}else{fs.mkdirSync(new URL('content/vocab/',root),{recursive:true});fs.writeFileSync(out,text);}
 console.log(course,themes.length,'temas',words.length,'palavras',Math.round(text.length/1024)+' KB');}
process.exit(bad);
