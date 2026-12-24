// Gera content/real/<idioma>.json a partir de sources/escuta-<idioma>.txt. Uso: node tools/build-real.mjs [--check]
// Mídia humana tocada direto da fonte original. Só entra texto em domínio público ou CC BY/BY-SA; TED leva apenas perguntas próprias.
import fs from 'node:fs';
import crypto from 'node:crypto';
const root=new URL('../',import.meta.url),fail=m=>{throw Error(m);};let bad=0;
const LEVELS=['A1','A2','B1','B2','C1','C2'],KINDS=['palavras','musica','historia','noticia','filme','palestra','discurso','entrevista'];
const plain=s=>s.replace(/[’‘]/g,"'").replace(/[\s\u00a0]+/g,' ').toLowerCase();
function media(ref){const [k,rest]=[ref[0],ref.slice(2)],commons='https://upload.wikimedia.org/wikipedia/commons/';
 if(k==='W'){const name=rest.split('/').pop();return {type:'audio',src:[`${commons}transcoded/${rest}/${name}.mp3`,commons+rest]};}
 if(k==='V'){const [path,span]=rest.split('#'),name=path.split('/').pop(),[start,end]=span.split(',').map(Number);if(!(end>start))fail(ref);return {type:'video',start,end,src:[`${commons}transcoded/${path}/${name}.480p.vp9.webm`,`${commons}transcoded/${path}/${name}.360p.mpeg4.mov`].map(u=>`${u}#t=${start},${end}`)};}
 if(k==='G'){const [book,n]=rest.split('-'),nn=String(Number(n)-(book==='20971'?1:0)).padStart(2,'0'),ia=book==='20971'?`fables_lafontaine_01_librivox/fables_01_${nn}_lafontaine`:book==='19616'?`aesop_fables_volume_one_librivox/fables_01_${nn}_aesop`:fail(ref);return {type:'audio',src:[`https://archive.org/download/${ia}_64kb.mp3`,`https://www.gutenberg.org/files/${book}/mp3/${rest}.mp3`]};}
 if(k==='A'&&/^[A-Za-z0-9_-]+\/[A-Za-z0-9_-]+\.mp3$/.test(rest))return {type:'audio',src:[`https://archive.org/download/${rest}`]};
 if(k==='T'&&/^[a-z0-9_]+$/.test(rest))return {type:'ted',src:[`https://embed.ted.com/talks/${rest}`]};
 return fail('mídia desconhecida: '+ref);}
// Pronúncia de uma palavra no Wikimedia Commons: o caminho do arquivo vem do MD5 do nome.
function clip(file){const name=file.replace(/ /g,'_'),h=crypto.createHash('md5').update(name).digest('hex'),path=`${h[0]}/${h.slice(0,2)}/${encodeURIComponent(name)}`,base='https://upload.wikimedia.org/wikipedia/commons/';
 return {src:[`${base}transcoded/${path}/${encodeURIComponent(name)}.mp3`,base+path],page:`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(name)}`};}
function wordSet(lang,id,lines,get){const rows=lines.filter(l=>l.startsWith('♪ ')).map(l=>{const [file,written,meaning,wrong,by]=l.slice(2).split(' | ').map(s=>s.trim()),others=String(wrong).split(', '),[word,...alt]=String(written).split('/');if(!by||others.length!==3||new Set([meaning,...others]).size!==4)fail(`${id}: ${l}`);return {word,alt,meaning,others,clip:{...clip(file),by}};});
 if(rows.length<4||!get('credit')||!get('intro'))fail(id+' incompleto');
 return {questions:rows.map((r,i)=>({prompt:`Gravação ${i+1}: o que significa?`,answer:r.meaning,choices:[r.meaning,...r.others],why:`Você ouviu “${r.word}”.`,clip:r.clip})),gaps:rows.map(r=>({before:'',answer:r.word,...(r.alt.length?{alt:r.alt}:{}),after:'',clip:r.clip})),words:rows.map(r=>[r.word,r.meaning]),text:''};}
for(const lang of ['en','fr','es','it','de','ru','ja','zh']){const ids=new Set(),raw=fs.readFileSync(new URL(`sources/escuta-${lang}.txt`,root),'utf8');
 const items=raw.split(/^@ /m).slice(1).map(b=>{const [meta,body='']=b.split(/^text:$/m),lines=meta.trim().split('\n'),[id,level,kind,title,ref,page]=lines[0].split(' | ').map(s=>s.trim()),get=k=>lines.find(l=>l.startsWith(k+': '))?.slice(k.length+2);
  if(ids.has(id)||!/^[a-z0-9-]+$/.test(id)||!LEVELS.includes(level)||!KINDS.includes(kind)||!/^https:/.test(page||''))fail(lang+' '+lines[0]);ids.add(id);
  if(kind==='palavras')return {id,level,kind,title,page,credit:get('credit'),intro:get('intro'),media:{type:'clips'},...wordSet(lang,id,lines,get)};
  const text=body.trim(),flat=plain(text),questions=[];
  lines.forEach((l,i)=>{if(!l.startsWith('? '))return;const [prompt,answer,...wrong]=l.slice(2).split(' | ').map(s=>s.trim()),why=lines[i+1];if(wrong.length!==3||new Set([answer,...wrong]).size!==4||!why?.startsWith('= '))fail(`${id}: ${l}`);questions.push({prompt,answer,choices:[answer,...wrong],why:why.slice(2)});});
  const gaps=lines.filter(l=>l.startsWith('_ ')).map(l=>{const m=/^_ (.*)\[(.+?)\](.*)$/.exec(l);if(!m)fail(id+': '+l);const [answer,...alt]=m[2].split('/');if(!flat.includes(plain(m[1]+answer+m[3])))fail(`${id}: trecho fora do texto: ${l}`);return {before:m[1],answer,...(alt.length?{alt}:{}),after:m[3]};});
  const words=lines.filter(l=>l.startsWith('* ')).map(l=>l.slice(2).split(' = '));
  if(questions.length<4||words.length<2||words.some(w=>w.length!==2)||!get('credit')||!get('intro'))fail(id+' incompleto');
  if(kind==='palestra'?text||gaps.length:!text||gaps.length<2)fail(id+': texto e ditado');
  return {id,level,kind,title,page,credit:get('credit'),intro:get('intro'),media:media(ref),questions,gaps,words,text};}).sort((a,b)=>LEVELS.indexOf(a.level)-LEVELS.indexOf(b.level));
 const out=JSON.stringify({schemaVersion:1,lang,items})+'\n',target=new URL(`content/real/${lang}.json`,root);
 if(process.argv.includes('--check')){if(!fs.existsSync(target)||fs.readFileSync(target,'utf8')!==out){console.error('OUT OF DATE',lang);bad=1;}}else{fs.mkdirSync(new URL('content/real/',root),{recursive:true});fs.writeFileSync(target,out);}
 console.log(`Escuta ${lang}: ${items.length} gravações, ${items.reduce((n,x)=>n+x.questions.length,0)} perguntas, ${items.reduce((n,x)=>n+x.gaps.length,0)} lacunas`);}
process.exit(bad);
