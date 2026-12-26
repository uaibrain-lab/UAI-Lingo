// Gera content/fala/<idioma>.json a partir de sources/fala/. Uso: node tools/build-fala.mjs [--check]
import fs from 'node:fs';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8'),check=process.argv.includes('--check');
export const LANGS=['en','fr','es','it','de','ru','ja','zh'],REG=['n','i','g'];
const split=(line,n,where)=>{const f=line.split('|').map(x=>x.trim());if(f.length!==n||f.some(x=>!x))throw Error(`${where}: esperava ${n} campos em "${line.slice(0,60)}"`);return f;};
const base=read('sources/fala/base.txt').split('\n').filter(l=>l&&!l.startsWith('#')).map(l=>{const [id,level,title,setting]=split(l,4,'base');return {id,level,title,setting};});
let changed=0,exprs=0;
for(const lang of LANGS){
 const east=lang==='ja'||lang==='zh',blocks=new Map(read(`sources/fala/${lang}.txt`).split(/^(?=@)/m).filter(Boolean).map(b=>{const [head,...rest]=b.trimEnd().split('\n');return [head.slice(1).trim(),rest];}));
 if(blocks.size!==base.length)throw Error(`${lang}: ${blocks.size} cenas, esperava ${base.length}`);
 const scenes=base.map(s=>{const rows=blocks.get(s.id),where=`${lang} ${s.id}`;if(!rows)throw Error(`${where}: falta`);
  const lines=[],words=[],notes=[];
  for(const row of rows.filter(Boolean)){
   if(/^[AB]: /.test(row)){const f=split(row.slice(3),east?3:2,where);lines.push({who:row[0],text:f[0],...(east&&{reading:f[1]}),pt:f.at(-1)});}
   else if(row.startsWith('* ')){const f=split(row.slice(2),east?5:4,where);const [expr,reading,pt,formal,reg]=east?f:[f[0],'',...f.slice(1)];if(!REG.includes(reg))throw Error(`${where}: registro ${reg}`);words.push({expr,...(reading&&{reading}),pt,formal,reg});}
   else if(row.startsWith('! '))notes.push(row.slice(2));
   else throw Error(`${where}: linha inesperada "${row.slice(0,60)}"`);}
  if(lines.length<6||words.length<6)throw Error(`${where}: cena curta`);
  for(const k of ['expr','pt','formal'])if(new Set(words.map(w=>w[k].toLowerCase())).size!==words.length)throw Error(`${where}: ${k} repetido`);
  exprs+=words.length;return {...s,lines,words,notes};});
 const file=new URL(`content/fala/${lang}.json`,root),out=JSON.stringify({schemaVersion:1,lang,scenes})+'\n';
 if((fs.existsSync(file)?fs.readFileSync(file,'utf8'):'')!==out){changed++;if(!check)fs.writeFileSync(file,out);}
}
if(check&&changed){console.error(`fala desatualizada: ${changed}`);process.exit(1);}
console.log(`fala ok: ${base.length} cenas em ${LANGS.length} idiomas, ${exprs} expressões; ${changed} mudanças.`);
