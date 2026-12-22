// Gera content/vocab/<curso>.json: palavras, IPA e frases do FreeLingo (AGPL-3.0) + traduções autorais de sources/vocab-*.txt.
// Uso: node tools/build-vocab.mjs [--check]
import fs from 'node:fs';import {gunzipSync} from 'node:zlib';
const root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root));let bad=0;
for(const [course,source,file] of [['fr-pt-a1','fl-fr-fr','vocab-fr'],['en-pt-a1','fl-en-us','vocab-en']]){
 const seen=new Set(),words=[];
 for(const level of ['A1','A2','B1','B2','C1','C2'])for(const l of JSON.parse(gunzipSync(read(`content/${source}-${level.toLowerCase()}.json.gz`))).units.flatMap(u=>u.lessons)){
  const title=l.title.replace(/ · \d+\/\d+$/,'');if(l.sourceRef.kind!=='vocabulary'||/alphabet/i.test(title))continue;
  for(const e of l.theory.examples)if(!seen.has(e.source)){seen.add(e.source);words.push({level,title,e});}}
 const rows=read(`sources/${file}.txt`).toString().trim().split('\n').map(r=>r.split('|')),themes=[];
 rows.forEach(([at,name,list],i)=>{const from=Number(at),to=i+1<rows.length?Number(rows[i+1][0]):words.length,part=words.slice(from,to),pt=list.split(';');
  if(pt.length!==part.length||new Set(part.map(w=>w.level+w.title)).size!==1)throw Error(`Tema desalinhado: ${file} ${name}`);
  themes.push({id:`t${i+1}`,level:part[0].level,name,words:part.map((w,k)=>[w.e.source,pt[k].trim(),w.e.ipa||'',w.e.usage||''])});});
 const text=JSON.stringify({schemaVersion:1,courseId:course,themes})+'\n',out=new URL(`content/vocab/${course}.json`,root);
 if(process.argv.includes('--check')){if(!fs.existsSync(out)||fs.readFileSync(out,'utf8')!==text){console.error('OUT OF DATE',course);bad=1;}}else{fs.mkdirSync(new URL('content/vocab/',root),{recursive:true});fs.writeFileSync(out,text);}
 console.log(course,themes.length,'temas',words.length,'palavras',Math.round(text.length/1024)+' KB');}
process.exit(bad);
