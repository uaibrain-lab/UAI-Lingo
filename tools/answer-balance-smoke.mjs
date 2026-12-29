// A resposta certa não pode ficar quase sempre na mesma posição: o aluno perceberia o padrão
// e acertaria sem ler. Vale para as oficinas de gramática e de cultura do inglês, do espanhol e do francês.
import assert from 'node:assert/strict';
const files=[['english-grammar.js','grammarModules'],['spanish-grammar.js','grammarModules'],['francais-grammaire.js','grammarModules'],['english-culture.js','englishCultureModules'],['spanish-culture.js','spanishCultureModules'],['francais-lexique-culture.js','frenchCultureModules']];
// Oficinas de sons: as opções aparecem na ordem do arquivo, então nenhuma posição pode dominar.
for(const [file,name] of [['english-sons.js','englishSounds'],['spanish-sons.js','spanishSounds'],['francais-escuta.js','frenchSounds']]){const c=[0,0,0,0];const list=(await import('../'+file))[name];for(const x of list)c[x.answer]++;assert.ok(Math.max(...c)/list.length<0.32,`${file}: sons com respostas concentradas (${c.join('/')})`);}
for(const [file,name] of files){
 const mods=(await import('../'+file))[name];const count=[0,0,0,0];let total=0;
 for(const m of mods)for(const q of m.questions){count[q.answer]++;total++;}
 const top=Math.max(...count)/total;
 assert.ok(top<0.32,`${file}: ${Math.round(top*100)}% das respostas na mesma posição (${count.join('/')})`);
 assert.ok(count.every(n=>n>0),`${file}: alguma posição nunca é a resposta (${count.join('/')})`);
 // Numa mesma oficina, as três (ou mais) respostas não podem ficar todas na mesma posição.
 for(const m of mods){const a=m.questions.map(q=>q.answer);assert.ok(a.length<3||new Set(a).size>1,`${file}: ${m.id} com todas as respostas na posição ${a[0]}`);}
}
console.log('PASS: respostas das oficinas distribuídas entre as quatro posições nos três idiomas, e nenhuma oficina com todas as respostas na mesma posição.');
