// Gera content/simulado/<exame>-<n>.json a partir de sources/simulado-<exame>-<n>.txt. Uso: node tools/build-simulado.mjs [--check]
// Questões originais no formato das provas oficiais listadas em simulado-exams.js. Não contém itens dos exames oficiais.
// Sintaxe: "#ce" ou "#co" abre a parte; "@B1" abre a questão; "@B1 +" usa o mesmo texto ou áudio da anterior (grupo);
// "% Tarea 3 · …" dá o nome da tarefa às questões seguintes; "? pergunta | certa | errada | …"; "= por quê" (em português).
// Na escuta, cada linha "Nome: fala" é um turno; na leitura, as linhas viram o texto. "#ee" e "#eo": "enunciado|mín|máx".
import fs from 'node:fs';
import {EXAMS} from '../src/simulado-exams.js';
const root=new URL('../',import.meta.url),fail=m=>{throw Error(m);};let bad=0;
const byId=Object.fromEntries(Object.values(EXAMS).map(e=>[e.id,e]));
for(const file of fs.readdirSync(new URL('sources/',root)).filter(f=>/^simulado-[a-z]+-\d+\.txt$/.test(f)).sort()){
 const [,examId,num]=/^simulado-([a-z]+)-(\d+)\.txt$/.exec(file),n=Number(num),exam=byId[examId]||fail('exame desconhecido: '+examId);
 if(!exam.sets.includes(n))fail(`${file}: prova ${n} não está em sets`);
 const raw=fs.readFileSync(new URL('sources/'+file,root),'utf8'),out={schemaVersion:1,exam:examId,id:n};
 for(const part of raw.split(/^#/m).slice(1)){const nl=part.indexOf('\n'),name=part.slice(0,nl).trim(),body=part.slice(nl+1).trim();
  if(name==='ee'||name==='eo'){out[name]=body.split('\n').map(l=>{const [text,a,b]=l.split('|');if(!text||!(Number(b)>Number(a)))fail(`${file} ${name}: ${l}`);return {text:text.trim(),min:Number(a),max:Number(b)};});if(out[name].length!==exam.tasks[name])fail(`${file} ${name}: ${out[name].length} tarefas`);continue;}
  const spec=exam.sections[name]||fail(`${file}: parte ${name}`);let label='',prev=null;
  out[name]=body.split(/^@/m).filter(Boolean).map((b,i)=>{const [head,...lines]=b.trim().split('\n'),[level,flag]=head.trim().split(/\s+/),l=lines.filter(x=>{if(x.startsWith('% ')){label=x.slice(2).trim();return false;}return true;});
   const q=l.find(x=>x.startsWith('? ')),why=l.find(x=>x.startsWith('= ')),ctx=l.filter(x=>x!==q&&x!==why&&x.trim());if(!q||!why)fail(`${file} ${name} ${i+1}: falta ? ou =`);
   const [prompt,answer,...wrong]=q.slice(2).split(' | ').map(s=>s.trim()),id=`${examId}${n}-${name}${i+1}`;
   if(!exam.levels.includes(level))fail(`${file} ${id}: nível ${level}`);
   if(wrong.length!==exam.options-1||new Set([answer,...wrong]).size!==exam.options)fail(`${file} ${id}: alternativas`);
   let extra;if(flag==='+'){if(!prev||ctx.length)fail(`${file} ${id}: + sem anterior ou com texto próprio`);prev.group=prev.group||prev.id;extra={group:prev.group,...(name==='co'?{turns:prev.turns}:{passage:prev.passage})};}
   else extra=name==='co'?{turns:ctx.map(t=>{const k=t.indexOf(': ');if(k<1)fail(`${file} ${id}: turno sem nome`);return {speaker:t.slice(0,k),text:t.slice(k+2)};})}:{passage:ctx.join('\n')};
   if(name==='co'?!extra.turns.length:!extra.passage)fail(`${file} ${id}: sem ${name==='co'?'áudio':'texto'}`);
   const item={id,level,...(label?{task:label}:{}),prompt,answer,choices:[answer,...wrong],why:why.slice(2).trim(),...extra};prev=item;return item;});
  const counts=exam.levels.map(v=>out[name].filter(q=>q.level===v).length);if(JSON.stringify(counts)!==JSON.stringify(spec.plan))fail(`${file} ${name}: ${counts} (esperado ${spec.plan})`);
  if(out[name].some((q,i,a)=>i&&exam.levels.indexOf(q.level)<exam.levels.indexOf(a[i-1].level)))fail(`${file} ${name}: dificuldade fora de ordem`);}
 for(const k of [...exam.order,'ee','eo'])if(!out[k])fail(`${file}: falta #${k}`);
 const text=JSON.stringify(out)+'\n',target=new URL(`content/simulado/${examId}-${n}.json`,root);
 if(process.argv.includes('--check')){if(!fs.existsSync(target)||fs.readFileSync(target,'utf8')!==text){console.error('OUT OF DATE',file);bad=1;}}else{fs.mkdirSync(new URL('content/simulado/',root),{recursive:true});fs.writeFileSync(target,text);}
 console.log(`${exam.title} ${n}: ${exam.order.map(k=>out[k].length).join('+')} questões, ${out.ee.length} escritas, ${out.eo.length} falas`);}
process.exit(bad);
