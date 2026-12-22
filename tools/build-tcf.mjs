// Gera content/tcf/<n>.json a partir de sources/tcf-<n>.txt. Uso: node tools/build-tcf.mjs [--check]
// Questões originais no formato do TCF tout public (29 + 18 + 29). Não contém itens do exame oficial.
import fs from 'node:fs';
const root=new URL('../',import.meta.url),fail=m=>{throw Error(m);};let bad=0;
const PLAN={co:[4,5,6,6,5,3],st:[3,3,4,4,2,2],ce:[4,5,6,6,5,3]},LEVELS=['A1','A2','B1','B2','C1','C2'];
for(const file of fs.readdirSync(new URL('sources/',root)).filter(f=>/^tcf-\d+\.txt$/.test(f)).sort()){const n=Number(/\d+/.exec(file)[0]),raw=fs.readFileSync(new URL('sources/'+file,root),'utf8').replace(/(?<=\S) (?=[?!;»](?:\s|$)|:\s)/gm,(m,i,t)=>/^\w+$/.test(t.slice(t.lastIndexOf('\n',i)+1,i))?m:'\u00a0').replace(/« /g,'«\u00a0'),out={schemaVersion:1,id:n};
 for(const part of raw.split(/^#/m).slice(1)){const nl=part.indexOf('\n'),name=part.slice(0,nl).trim(),body=part.slice(nl+1).trim();
  if(name==='ee'||name==='eo'){out[name]=body.split('\n').map(l=>{const [text,a,b]=l.split('|');return {text,min:Number(a),max:Number(b)};});if(out[name].length!==3)fail(name);continue;}
  out[name]=body.split(/^@/m).filter(Boolean).map((b,i)=>{const [level,...l]=b.trim().split('\n'),q=l.find(x=>x.startsWith('? ')),why=l.find(x=>x.startsWith('= ')),ctx=l.filter(x=>x!==q&&x!==why),[prompt,answer,...wrong]=q.slice(2).split(' | ').map(s=>s.trim());
   if(wrong.length!==3||new Set([answer,...wrong]).size!==4||!why)fail(`${file} ${name} ${i+1}`);
   return {id:`tcf${n}-${name}${i+1}`,level,prompt,answer,choices:[answer,...wrong],why:why.slice(2),...(name==='co'?{turns:ctx.map(t=>{const k=t.indexOf(': ');return {speaker:t.slice(0,k),text:t.slice(k+2)};})}:name==='ce'?{passage:ctx.join('\n')}:{})};});
  const counts=LEVELS.map(v=>out[name].filter(q=>q.level===v).length);if(JSON.stringify(counts)!==JSON.stringify(PLAN[name]))fail(`${file} ${name}: ${counts}`);
  if(out[name].some((q,i,a)=>i&&LEVELS.indexOf(q.level)<LEVELS.indexOf(a[i-1].level)))fail('dificuldade fora de ordem');}
 const text=JSON.stringify(out)+'\n',target=new URL(`content/tcf/${n}.json`,root);
 if(process.argv.includes('--check')){if(!fs.existsSync(target)||fs.readFileSync(target,'utf8')!==text){console.error('OUT OF DATE',file);bad=1;}}else{fs.mkdirSync(new URL('content/tcf/',root),{recursive:true});fs.writeFileSync(target,text);}
 console.log(`TCF ${n}: ${out.co.length}+${out.st.length}+${out.ce.length} questões`);}
process.exit(bad);
