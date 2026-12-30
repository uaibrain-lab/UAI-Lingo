// A resposta certa não pode ficar quase sempre na mesma posição: o aluno perceberia o padrão
// e acertaria sem ler. Vale para as oficinas de gramática e de cultura do inglês, do espanhol e do francês.
import assert from 'node:assert/strict';
const files=[['src/english-grammar.js','grammarModules'],['src/spanish-grammar.js','grammarModules'],['src/francais-grammaire.js','grammarModules'],['src/english-culture.js','englishCultureModules'],['src/spanish-culture.js','spanishCultureModules'],['src/francais-lexique-culture.js','frenchCultureModules']];
// Oficinas de sons: as opções aparecem na ordem do arquivo, então nenhuma posição pode dominar.
for(const [file,name] of [['src/english-sons.js','englishSounds'],['src/spanish-sons.js','spanishSounds'],['src/francais-escuta.js','frenchSounds']]){const c=[0,0,0,0];const list=(await import('../'+file))[name];let longest=0;for(const x of list){c[x.answer]++;const L=x.choices.map(t=>t.length),max=Math.max(...L);if(L[x.answer]===max&&L.filter(l=>l===max).length===1)longest++;}assert.ok(longest/list.length<0.34,`${file}: nos sons, a resposta certa é a opção mais longa em ${longest} de ${list.length}`);assert.ok(Math.max(...c)/list.length<0.32,`${file}: sons com respostas concentradas (${c.join('/')})`);}
for(const [file,name] of files){
 const mods=(await import('../'+file))[name];const count=[0,0,0,0];let total=0;
 for(const m of mods)for(const q of m.questions){count[q.answer]++;total++;}
 const top=Math.max(...count)/total;
 assert.ok(top<0.32,`${file}: ${Math.round(top*100)}% das respostas na mesma posição (${count.join('/')})`);
 assert.ok(count.every(n=>n>0),`${file}: alguma posição nunca é a resposta (${count.join('/')})`);
 // Numa mesma oficina, as três (ou mais) respostas não podem ficar todas na mesma posição.
 for(const m of mods){const a=m.questions.map(q=>q.answer);assert.ok(a.length<3||new Set(a).size>1,`${file}: ${m.id} com todas as respostas na posição ${a[0]}`);}
}
// Diagnóstico: fora das questões de estrutura, a resposta certa não pode ser a opção mais longa (pista para quem chuta).
{const {DIAGNOSTIC_BANKS}=await import('../src/diagnostic-bank.js');for(const [course,bank] of Object.entries(DIAGNOSTIC_BANKS)){let longest=0,total=0;for(const skills of Object.values(bank))for(const [skill,list] of Object.entries(skills))for(const q of list){if(!q.choices||skill==='estrutura')continue;total++;const L=q.choices.map(c=>c.length),max=Math.max(...L);if(q.answer.length===max&&L.filter(l=>l===max).length===1)longest++;}
 assert.ok(longest/total<0.15,`${course}: em ${longest} de ${total} questões do diagnóstico a resposta certa é a opção mais longa`);}}
{for(const [file,name] of [['src/english-culture.js','englishCultureModules'],['src/francais-lexique-culture.js','frenchCultureModules'],['src/spanish-culture.js','spanishCultureModules']]){let longest=0,total=0;for(const m of (await import('../'+file))[name])for(const q of m.questions){total++;const L=q.choices.map(c=>c.length),max=Math.max(...L);if(L[q.answer]===max&&L.filter(l=>l===max).length===1)longest++;}
 const share=longest/total;assert.ok(share<0.3&&share>0.1,`${file}: a resposta certa é a opção mais longa em ${longest} de ${total} questões da cultura`);}}
{const fs=await import('node:fs');for(const lang of ['en','fr','es']){let longest=0,total=0;for(const lv of ['a1','a2','b1','b2','c1','c2']){const {gunzipSync}=await import('node:zlib');const raw=fs.readFileSync(new URL(`../content/${lang}-pt-a1-${lv}.json${lang==='es'?'.gz':''}`,import.meta.url));const pack=JSON.parse((lang==='es'?gunzipSync(raw):raw).toString('utf8'));for(const u of pack.units)for(const l of u.lessons)for(const q of l.exercises){if(!['read','dialogue'].includes(q.type)||!q.choices?.includes(q.answer))continue;total++;const L=q.choices.map(c=>c.length),max=Math.max(...L);if(q.answer.length===max&&L.filter(x=>x===max).length===1)longest++;}}
 const share=longest/total;assert.ok(share<0.3&&share>0.1,`${lang}: nas leituras e diálogos das lições, a certa é a opção mais longa em ${longest} de ${total}`);}}
{const fs=await import('node:fs');let longest=0,total=0;for(const n of [1,2,3,4]){const t=JSON.parse(fs.readFileSync(new URL(`../content/tcf/${n}.json`,import.meta.url),'utf8'));for(const q of [...t.co,...t.ce]){total++;const L=q.choices.map(c=>c.length),max=Math.max(...L);if(q.answer.length===max&&L.filter(x=>x===max).length===1)longest++;}}
 assert.ok(longest/total<0.3&&longest/total>0.1,`simulado TCF: a certa é a opção mais longa em ${longest} de ${total}`);}
{const fs=await import('node:fs');for(const lang of ['en','fr']){let longest=0,total=0;const r=JSON.parse(fs.readFileSync(new URL(`../content/real/${lang}.json`,import.meta.url),'utf8'));for(const it of r.items){if(it.kind==='palavras')continue;for(const q of it.questions){total++;const L=q.choices.map(c=>c.length),max=Math.max(...L);if(q.answer.length===max&&L.filter(x=>x===max).length===1)longest++;}}
 assert.ok(longest/total<0.3&&longest/total>0.1,`escutas reais ${lang}: a certa é a opção mais longa em ${longest} de ${total}`);}}
{let longest=0,total=0;const seen=new Set();const walk=o=>{if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);const ch=o.choices;if(Array.isArray(ch)&&ch.length>2&&ch.every(c=>typeof c==='string')){const a=o.answer??o.correct??o.correctIndex;const ans=typeof a==='number'?ch[a]:(ch.includes(a)?a:null);if(ans!=null){total++;const L=ch.map(c=>c.length),max=Math.max(...L);if(ans.length===max&&L.filter(x=>x===max).length===1)longest++;}}for(const v of Array.isArray(o)?o:Object.values(o))walk(v);};
 for(const f of ['src/public-domain-library.js','src/video-assessments.js','src/music-library.js','src/contrast-readings.js','src/advanced-readings.js'])for(const v of Object.values(await import('../'+f)))walk(v);
 assert.ok(longest/total<0.3&&longest/total>0.1,`escutas, vídeos e leituras avançadas do inglês: a certa é a opção mais longa em ${longest} de ${total}`);}
// Alternativas fora do lugar: nenhuma opção errada pode ser um texto inteiro (muito mais longa que a certa)
// nem se repetir em várias questões, como acontecia nas unidades u49–u64 do inglês.
{const fs=await import('node:fs');
 for(const lang of ['en','fr'])for(const lv of ['a1','a2','b1','b2','c1','c2']){
  const pack=JSON.parse(fs.readFileSync(new URL(`../content/${lang}-pt-a1-${lv}.json`,import.meta.url),'utf8')),wrong=new Map();
  for(const u of pack.units)for(const l of u.lessons)for(const q of l.exercises){if(!Array.isArray(q.choices))continue;
   for(const c of q.choices){if(c===q.answer)continue;assert.ok(c.length<=4*Math.max(q.answer.length,30),`${q.id}: alternativa errada longa demais (${c.slice(0,40)}…)`);if(c.length>25)wrong.set(c,(wrong.get(c)||0)+1);}}
  for(const [c,n] of wrong)assert.ok(n<=6,`${lang} ${lv}: a alternativa “${c.slice(0,40)}” se repete em ${n} questões`);}}
console.log('PASS: respostas das oficinas distribuídas entre as quatro posições nos três idiomas, nenhuma oficina com todas as respostas na mesma posição e, no diagnóstico, nas leituras de cultura, nas leituras das lições, nas escutas reais e no simulado TCF, a resposta certa não costuma ser a opção mais longa.');
