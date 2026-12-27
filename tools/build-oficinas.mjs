// Gera content/oficinas/<idioma>.json a partir de sources/oficinas/. Uso: node tools/build-oficinas.mjs [--check]
import fs from 'node:fs';
const root=new URL('../',import.meta.url),read=p=>fs.readFileSync(new URL(p,root),'utf8'),check=process.argv.includes('--check');
export const LANGS=['es','it','de','ru','ja','zh'];
const rows=raw=>raw.split('\n').filter(l=>l&&!l.startsWith('# '));
const fields=(line,n)=>{const f=line.split('|').map(x=>x.trim());if(f.length!==n)throw Error(`Esperava ${n} campos: ${line.slice(0,60)}`);return f;};
const talks=[],tasks=[];
{const lines=rows(read('sources/oficinas/base.txt'));
 for(let i=0;i<lines.length;i++){const l=lines[i];
  if(l[0]==='@'){const [id,level,title,setting,objective,partner,role]=fields(l.slice(1),7);
   talks.push({id,level,title,setting,objective,partner,role,turns:lines.slice(i+1,i+4).map(x=>{const [task,tip,linePt,answerPt]=fields(x,4);return {task,tip,linePt,answerPt};})});i+=3;}
  else if(l[0]==='#'){const [id,level,title,genre,situation,task,plan,criteria,min]=fields(l.slice(1),9);
   tasks.push({id,level,title,genre,situation,task,plan:plan.split(';'),criteria:criteria.split(';'),min:Number(min),modelPt:lines[++i]});}
  else throw Error('Linha inesperada: '+l.slice(0,60));}}
let changed=0;
for(const lang of LANGS){
 const east=lang==='ja'||lang==='zh',blocks=new Map(read(`sources/oficinas/${lang}.txt`).split(/^(?=[@#])/m).filter(Boolean).map(b=>{const [head,...rest]=b.trimEnd().split('\n');return [head,rest];}));
 if(blocks.size!==talks.length+tasks.length)throw Error(`${lang}: ${blocks.size} blocos`);
 const get=(key,n)=>{const b=blocks.get(key);if(b?.length!==n)throw Error(`${lang} ${key}: bloco incompleto`);return b;};
 const conversations=talks.map(c=>({...c,turns:get('@'+c.id,3).map((line,i)=>{const f=fields(line,east?5:3),[said,saidReading,answer,answerReading,keys]=east?f:[f[0],'',f[1],'',f[2]];
  return {...c.turns[i],line:said,...(saidReading&&{lineReading:saidReading}),answer,...(answerReading&&{answerReading}),keys:keys.split(';')};})}));
 // Conversas extras de um idioma só (sources/oficinas/<idioma>-extra.txt): @id | nível | título | situação | objetivo | parceiro | papel,
 // e três turnos: tarefa | dica | tradução da fala | tradução da resposta | fala | resposta | expressões (;).
 const extraWriting=[];const alts=new Map();
 const extraFile=new URL(`sources/oficinas/${lang}-extra.txt`,root);
 if(fs.existsSync(extraFile)){const lines=rows(fs.readFileSync(extraFile,'utf8'));
  for(let i=0;i<lines.length;i++){const l=lines[i];
   // Escrita extra numa linha: #id | nível | título | gênero | situação | tarefa | plano (;) | critérios (;) | mínimo | tradução do modelo | modelo | expressões (;)
   if(l[0]==='#'){const [id,level,title,genre,situation,task,plan,criteria,min,modelPt,model,keys]=fields(l.slice(1),12);
    if(extraWriting.some(w=>w.id===id)||tasks.some(t=>t.id===id))throw Error(`${lang}-extra: id repetido ${id}`);
    extraWriting.push({id,level,title,genre,situation,task,plan:plan.split(';'),criteria:criteria.split(';'),min:Number(min),modelPt,model,keys:keys.split(';')});continue;}
   // Rumo alternativo: ~id | rótulo | descrição, e duas falas no formato dos turnos (substituem os turnos 2 e 3).
   if(l[0]==='~'){const [id,label,description]=fields(l.slice(1),3);if(alts.has(id))throw Error(`${lang}-extra: rumo repetido ${id}`);
    alts.set(id,{label,description,turns:lines.slice(i+1,i+3).map(x=>{const [task,tip,linePt,answerPt,line,answer,keys]=fields(x,7);return {task,tip,linePt,answerPt,line,answer,keys:keys.split(';')};})});i+=2;continue;}
   if(l[0]!=='@')throw Error(`${lang}-extra: linha inesperada: ${l.slice(0,60)}`);
   const [id,level,title,setting,objective,partner,role]=fields(l.slice(1),7);
   if(conversations.some(c=>c.id===id))throw Error(`${lang}-extra: id repetido ${id}`);
   conversations.push({id,level,title,setting,objective,partner,role,turns:lines.slice(i+1,i+4).map(x=>{const [task,tip,linePt,answerPt,line,answer,keys]=fields(x,7);return {task,tip,linePt,answerPt,line,answer,keys:keys.split(';')};})});i+=3;}
  for(const [id,alt] of alts){const c=conversations.find(x=>x.id===id);if(!c)throw Error(`${lang}-extra: rumo sem conversa ${id}`);c.alt=alt;}
  const order=['A1','A2','B1','B2','C1','C2'];conversations.sort((a,b)=>order.indexOf(a.level)-order.indexOf(b.level));}
 const writing=tasks.map(t=>{const f=fields(get('#'+t.id,1)[0],east?3:2),[model,reading,keys]=east?f:[f[0],'',f[1]];return {...t,model,...(reading&&{modelReading:reading}),keys:keys.split(';')};});
 writing.push(...extraWriting);{const order=['A1','A2','B1','B2','C1','C2'];writing.sort((a,b)=>order.indexOf(a.level)-order.indexOf(b.level));}
 const file=new URL(`content/oficinas/${lang}.json`,root),out=JSON.stringify({schemaVersion:1,lang,conversations,writing})+'\n';
 if((fs.existsSync(file)?fs.readFileSync(file,'utf8'):'')!==out){changed++;if(!check){fs.mkdirSync(new URL('content/oficinas/',root),{recursive:true});fs.writeFileSync(file,out);}}
}
if(check&&changed){console.error(`oficinas desatualizadas: ${changed}`);process.exit(1);}
console.log(`oficinas ok: ${talks.length} conversas e ${tasks.length} propostas em ${LANGS.length} idiomas; ${changed} mudanças.`);
