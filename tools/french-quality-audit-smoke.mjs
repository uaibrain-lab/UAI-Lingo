// Quality gate for the authored French curriculum. This checks structural correctness;
// it does NOT replace linguistic review by a qualified teacher.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {frenchCourse} from '../src/francais-a1.js';
import {courseManifest,isCorrectForLocale} from '../src/data.js';
import {grammarModules,validateGrammar} from '../src/francais-grammaire.js';
import {frenchCultureModules,validateCulture} from '../src/francais-lexique-culture.js';
import {validateFrenchBilans} from '../src/francais-bilans.js';

const levels=['A1','A2','B1','B2','C1','C2'];
const clean=s=>String(s).normalize('NFC').trim().toLocaleLowerCase('fr-FR');
const token=s=>clean(s).replace(/[.,!?;:«»]/g,'').replace(/\s+/g,' ').trim();
const ids=new Set(),lessonIds=new Set(),observed={};
let exerciseCount=0,lessonCount=0,choiceCount=0,typeCount=0,orderCount=0,listenCount=0,matchCount=0,speakCount=0,contextCount=0;
const flagged=[];
function checkCourse(course){
 for(const u of course.units)for(const lesson of u.lessons){
  lessonCount++;assert(!lessonIds.has(lesson.id),'Duplicate lesson '+lesson.id);lessonIds.add(lesson.id);
  assert(lesson.theory?.rule?.length>=120,`Short rule requiring review: ${lesson.id}`);
  assert(lesson.theory?.examples?.length>=1,`No example: ${lesson.id}`);
  for(const q of lesson.exercises){
   exerciseCount++;assert(!ids.has(q.id),'Duplicate exercise '+q.id);ids.add(q.id);
   assert(q.prompt?.trim()&&q.tip?.trim(),`Empty prompt/tip: ${q.id}`);
   observed[u.level]??={lessons:0,exercises:0};observed[u.level].exercises++;
   switch(q.type){
    case 'choice': case 'listen': {
     q.type==='choice'?choiceCount++:listenCount++;
     assert(Array.isArray(q.choices)&&q.choices.length===4,`Wrong choices length: ${q.id}`);
     assert(q.choices.includes(q.answer),`Missing key: ${q.id}`);
     // Accents distinguish a/à, ou/où; do not strip them for duplicate checks.
     assert.equal(new Set(q.choices.map(clean)).size,q.choices.length,`Duplicate choices: ${q.id}`);
     if(q.type==='listen')assert(typeof q.speech==='string'&&q.speech.length>6,`Audio lacks utterance: ${q.id}`);
     break;
    }
    case 'match': {
     matchCount++;
     assert.equal(new Set(q.pairs.map(x=>clean(x[0]))).size,q.pairs.length,`Repeated left pair: ${q.id}`);
     assert.equal(new Set(q.pairs.map(x=>clean(x[1]))).size,q.pairs.length,`Repeated right pair: ${q.id}`);
     break;
    }
    case 'order': {
     orderCount++;
     const a=q.tokens.map(token).sort(),b=q.answer.split(/\s+/).map(token).sort();
     assert.deepEqual(a,b,`Order tokens differ from answer: ${q.id}`);
     break;
    }
    case 'type': {
     typeCount++;
     const answers=[q.answer,...(q.aliases||[])];
     assert.equal(new Set(answers.map(clean)).size,answers.length,`Duplicate typed response: ${q.id}`);
     break;
    }
    case 'speak':speakCount++;assert(q.answer.length>=3,`Empty oral reference: ${q.id}`);break;
    case 'read': case 'dialogue': contextCount++;assert(q.choices.length===4&&new Set(q.choices.map(clean)).size===4&&q.choices.includes(q.answer),q.id);{const text=q.type==='read'?q.passage:q.turns.map(t=>t.text).join('\n');assert(text.length>=80,q.id);assert(text.includes(q.tip.match(/«\s(.+)\s»$/s)[1]),`Prova fora do texto: ${q.id}`);}break;
    default:assert.fail('Unexpected type '+q.type+' in '+q.id);
   }
   if(!q.id.includes('-lect'))assert(q.tip.length>=40,`Dica curta demais (${q.tip.length} caracteres): ${q.id}`);
   if(q.tip.length<13)flagged.push(`${u.level} ${q.id}: explicação curta (${q.tip.length} caracteres)`);
  }
  observed[u.level].lessons++;
 }
}
assert.equal(frenchCourse.id,'fr-pt-a1');checkCourse(frenchCourse);
assert.deepEqual([lessonCount,exerciseCount,choiceCount,listenCount,matchCount,orderCount,typeCount,speakCount],
 [192,2496,576,384,192,192,384,384]);
assert.equal(contextCount,384);
assert.equal(validateGrammar(),true);assert.equal(grammarModules.length,100);
const lessonIndex=frenchCourse.units.flatMap(u=>u.lessons.map(l=>({id:l.id,level:u.level})));
assert.equal(validateCulture(lessonIndex),true);assert.equal(frenchCultureModules.length,66);
const bilans=JSON.parse(readFileSync(new URL('../content/french-milestones.json',import.meta.url)));
assert.equal(validateFrenchBilans(bilans),true);
const byId=new Map(frenchCourse.units.flatMap(u=>u.lessons.flatMap(l=>l.exercises.map(q=>[q.id,q]))));
const get=id=>{const q=byId.get(id);assert(q,'Unknown QC fixture '+id);return q;};
const accepted=(id,text)=>isCorrectForLocale(get(id),text,'fr-FR');
// Regression of confirmed pedagogical inconsistencies (not broad subjective adjudication).
assert(accepted('a1-directions-q7','La banque est près d’ici'));
assert(!accepted('a1-directions-q7','La banque est près'));
assert(accepted('a1-questions-q7','Quand arrives-tu ?'));
assert(!accepted('a1-questions-q7','Tu arrives quand ?'));
assert(!accepted('a1-questions-q7','Quand est-ce que tu arrives ?'));
assert(accepted('c1-inversion-q7','Peut-être sait-elle'));
assert(!accepted('c1-inversion-q7','Peut-être qu’elle sait'));
assert(accepted('c1-subj-nuances-q7','Je cherche quelqu’un qui sache parler français'));
assert(!accepted('c1-subj-nuances-q7','Je cherche quelqu’un qui sache français'));
assert(accepted('c2-synonymes-q7','C’est un éminent professeur'));
assert(!accepted('c2-synonymes-q7','Il est un éminent professeur'));
assert(accepted('c2-dictee-q1','a'));
assert(!accepted('c2-dictee-q1','à'));
assert(accepted('c2-dictee-q2','Où'));
assert(!accepted('c2-dictee-q2','Ou'));
assert(accepted('a2-y-en-q7','J’en veux un peu'));
assert(!accepted('a2-y-en-q7','J’en veux'));

// All built level packs must match source content and the manifest's SHA-256.
for(const level of levels){const pack=JSON.parse(readFileSync(new URL(`../content/fr-pt-a1-${level.toLowerCase()}.json`,import.meta.url)));
 assert.deepEqual(pack.units,frenchCourse.units.filter(u=>u.level===level));
 assert(courseManifest.packs[`fr-pt-a1:${level}`]);
}
const report=['# Auditoria automática do francês — v0.54.0','',
 'Esta é uma auditoria **estrutural e de consistência de gabaritos**, não uma revisão linguística independente.','','## Escopo verificado',
 `- ${frenchCourse.units.length} unidades, ${lessonCount} lições e ${exerciseCount} exercícios curriculares.`,
 `- ${choiceCount} escolhas, ${listenCount} escutas sintéticas, ${matchCount} associações, ${orderCount} ordenações, ${typeCount} respostas digitadas e ${speakCount} práticas orais.`,
 `- ${grammarModules.length} oficinas gramaticais (${grammarModules.reduce((s,m)=>s+m.questions.length,0)} questões) e ${frenchCultureModules.length} oficinas contextuais (${frenchCultureModules.reduce((s,m)=>s+m.questions.length,0)} questões).`,
 '- Seis avaliações integradoras A1–C2 com regras e índices verificados.',
 '- Unicidade dos IDs, existência de chaves, alternativas distintas com **acentos preservados**, tokens de ordenação e ligações do material de estudo.',
 '- Seis erratas herdadas testadas e treze enunciados/feedbacks recontextualizados na v53, sem mudança de IDs/gabaritos.','','## Distribuição curricular','',
 '| Nível | Lições | Exercícios |','|---|---:|---:|',...levels.map(l=>`| ${l} | ${observed[l]?.lessons||0} | ${observed[l]?.exercises||0} |`),'',
 '## Itens para triagem editorial (não são erros comprovados)','',
 ...(flagged.length?flagged.map(s=>'- '+s):['Nenhuma explicação abaixo do limite de triagem.']),'',
 '## Limitações e pendências','',
 '- O validador não comprova naturalidade, unicidade semântica das alternativas, precisão de todo o conteúdo, acessibilidade nem correspondência efetiva a CEFR.','- Gravações autênticas vinculadas externamente requerem conferência de disponibilidade/licença por humanos.',
 '- É necessária revisão por professor(a) com protocolo de dupla verificação dos níveis A1–C2 e correção de redação/fala reais.','- Homologação Firebase, PWA e testes físicos seguem pendentes.',''];
if(process.argv.includes('--report'))writeFileSync(new URL('../docs/AUDITORIA_FRANCES_V54.md',import.meta.url),report.join('\n'),'utf8');
// Alternativas de lacuna não podem ganhar um "à", "de" ou "hier" solto no fim só para ficarem mais longas.
for(const level of ['a1','a2','b1','b2','c1','c2']){const pack=JSON.parse(readFileSync(new URL(`../content/fr-pt-a1-${level}.json`,import.meta.url)));for(const u of pack.units)for(const l of u.lessons)for(const q of l.exercises)if(q.type==='choice'&&/___/.test(q.prompt||''))for(const c of q.choices)if(c!==q.answer&&c!=='pas de'&&/\s(à|de|hier)$/.test(c)&&!/\s(à|de)$/.test(q.answer))throw Error(`Alternativa artificial em ${q.id}: ${c}`);}
console.log(`PASS francês: ${lessonCount} lições, ${exerciseCount} exercícios, ${grammarModules.length} oficinas de gramática, ${frenchCultureModules.length} contextuais, seis bilans; seis erratas e acentos verificados; ${flagged.length} itens para triagem.`);
