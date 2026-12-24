// Explicações de gramática do espanhol em português (sources/es-pt/grammar-<nível>.txt).
// Formato: @chave, "# conceito", regra em markdown, "! errado → certo. nota" e "= exemplo | tradução".
import {readFileSync,existsSync} from 'node:fs';
import {parseLectures} from '../french-lectures.js';
export function parseGrammar(raw){
 return new Map(raw.split(/^@/m).slice(1).map(block=>{const [key,...lines]=block.trimEnd().split('\n');
  const concept=lines.filter(l=>l.startsWith('# ')).map(l=>l.slice(2)).join(' '),mistakes=lines.filter(l=>l.startsWith('! ')).map(l=>l.slice(2)),
   examples=lines.filter(l=>l.startsWith('= ')).map(l=>{const [source,target]=l.slice(2).split(' | ');return {source,target};});
  const rule=lines.filter(l=>!/^(# |! |= )/.test(l)).join('\n').trim();return [key.trim(),{concept,rule,mistakes,examples}];}));
}
export const grammar=new Map(['a1','a2','b1','b2','c1','c2'].flatMap(level=>{const url=new URL(`./grammar-${level}.txt`,import.meta.url);return existsSync(url)?[...parseGrammar(readFileSync(url,'utf8'))]:[];}));
// Itens do material original que marcavam como erro uma frase correta.
const WRONG_ITEMS=['Vamos a la playa mañana.','Tú tienes razón, más yo no.','Si yo fuera tú, estudiaba más.'];
export function addSpanishGrammar(units){
 for(const lesson of units.flatMap(u=>u.lessons)){
  const key=lesson.id.match(/^fl-es-es-(grammar-.+)-[0-9a-f]{12}$/)?.[1],pt=key&&grammar.get(key);if(!pt)continue;
  const old=lesson.theory;
  lesson.goal=lesson.description=pt.concept;
  lesson.theory={...old,lang:'pt',concept:pt.concept,rule:pt.rule,mistake:pt.mistakes.join('\n\n'),examples:pt.examples,original:{concept:old.concept,rule:old.rule,mistake:old.mistake}};
  lesson.exercises=lesson.exercises.filter(q=>!(q.id.includes('-mistake-')&&q.choices?.some(c=>WRONG_ITEMS.includes(c))));
  for(const q of lesson.exercises){if(!q.id.includes('-mistake-'))continue;const note=pt.mistakes.find(m=>m.includes('→ '+q.answer));if(note)q.tip=note.replace(/\*/g,'');}
 }
}

// Significados do vocabulário e das frases em português (sources/es-pt/vocab-<nível>.txt):
// "palavra~definição | significado" ou "frase | tradução".
const LEVELS=['a1','a2','b1','b2','c1','c2'];
export function spanishPtPack(level,units){
 // Um par já traduzido num nível anterior vale nos seguintes; o do próprio nível tem prioridade.
 const gloss=new Map([...LEVELS.filter(l=>l!==level.toLowerCase()),level.toLowerCase()].flatMap(l=>readFileSync(new URL(`./vocab-${l}.txt`,import.meta.url),'utf8').split('\n').filter(Boolean).map(line=>line.split(' | '))));
 const t={},missing=[];
 for(const lesson of units.flatMap(u=>u.lessons)){
  const kind=lesson.sourceRef?.kind;
  for(const e of lesson.theory?.examples||[]){
   const source=e.source.trim();
   if(kind==='vocabulary'){const g=gloss.get(`${source}~${e.definition}`);if(!g){missing.push(source);continue;}t[source]??=g;t[e.definition.trim()]=g;}
   else if(kind==='phrasebook'){const g=gloss.get(source);if(!g){missing.push(source);continue;}t[source]=g;}
   else if(kind==='grammar'&&lesson.theory.lang==='pt'&&e.target)t[source]??=e.target;
  }
 }
 if(missing.length)throw Error(`Sem tradução (${level}): ${missing.slice(0,8).join(', ')}`);
 return {schemaVersion:1,courseId:'es-pt-a1',level:level.toUpperCase(),t,r:{},w:{}};
}

// Leitura ou diálogo original por unidade (sources/es-pt/lectures.txt), na primeira lição de gramática.
export const lectures=parseLectures(readFileSync(new URL('./lectures.txt',import.meta.url),'utf8'));
export function addSpanishLectures(units){
 for(const lecture of lectures){
  const [level,n]=lecture.id.split('-'),unit=units.find(u=>u.id.includes(`-unit-${level}-unit-${n}-`));
  // Prefere a lição de gramática com poucas questões objetivas (senão o superteste da unidade não fecha).
  const grammarLessons=unit?.lessons.filter(l=>l.sourceRef?.kind==='grammar')||[];
  const short=l=>l.exercises.filter(q=>['type','order','choice','listen','read','dialogue'].includes(q.type)&&q.answer&&!q.id.startsWith(l.id+'-lect')).length<4;
  const lesson=grammarLessons.find(short)||grammarLessons[0];if(!lesson)throw Error(`Texto sem unidade: ${lecture.id}`);
  if(lesson.exercises.some(q=>q.id.startsWith(lesson.id+'-lect')))continue;
  lesson.exercises.push(...lecture.questions.map((q,i)=>({type:lecture.dialogue?'dialogue':'read',id:`${lesson.id}-lect${i+1}`,prompt:q.prompt,...(lecture.dialogue?{turns:lecture.turns}:{passage:lecture.passage}),choices:[q.answer,...q.wrong],answer:q.answer,tip:`O trecho que mostra isso: “${q.proof}”`})));
 }
}

// Prova inédita (sources/es-pt/tests.txt): não repete textos da prática; soma-se às questões por lição.
export const unitTests=parseLectures(readFileSync(new URL('./tests.txt',import.meta.url),'utf8'));
export function addSpanishTests(units){
 for(const unit of units){
  const [,level,n]=unit.id.match(/-unit-([a-c][12])-unit-(\d+)-/)||[];if(!level)continue;
  const banks=['T','D'].map(k=>unitTests.find(t=>t.id===`${level}-${n}-${k}`));if(banks.some(b=>!b))continue;
  const lessonId=(unit.lessons.find(l=>l.sourceRef?.kind==='grammar')||unit.lessons[0]).id;
  const make=b=>b.questions.map((q,i)=>({type:b.dialogue?'dialogue':'read',id:`${unit.id}-prova-${b.id.slice(-1)}${i+1}`,lessonId,prompt:q.prompt,...(b.dialogue?{turns:b.turns}:{passage:b.passage}),choices:[q.answer,...q.wrong],answer:q.answer}));
  const [t,d]=banks.map(make);
  unit.transferAssessment={skip:[...t,...d],placement:[t[0],d[0]]};
 }
}

// Partes curtas de "Expressões e revisão" (uma frase só): acrescenta questões objetivas para o superteste fechar.
export function addSpanishReview(units){
 const gloss=new Map(LEVELS.flatMap(l=>readFileSync(new URL(`./vocab-${l}.txt`,import.meta.url),'utf8').split('\n').filter(Boolean).map(line=>line.split(' | '))));
 const objective=q=>['type','order','choice','listen','read','dialogue'].includes(q.type)&&q.answer;
 for(const unit of units){
  const phrases=unit.lessons.filter(l=>l.sourceRef?.kind==='phrasebook').flatMap(l=>(l.theory?.examples||[]).map(e=>e.source.trim()));
  const level=unit.id.match(/-(?:unit|review)-([a-c][12])-/)?.[1];if(!level)continue;
  const pool=[...new Set([...phrases,...units.filter(u=>u.id.includes(`-review-${level}-`)).flatMap(u=>u.lessons).filter(l=>l.sourceRef?.kind==='phrasebook').flatMap(l=>(l.theory?.examples||[]).map(e=>e.source.trim()))])];
  for(const lesson of unit.lessons){
   if(lesson.sourceRef?.kind!=='phrasebook'||lesson.exercises.filter(objective).length>=4)continue;
   const phrase=lesson.theory?.examples?.[0]?.source.trim(),meaning=gloss.get(phrase);if(!phrase||!meaning)continue;
   const others=pool.filter(x=>x!==phrase&&gloss.get(x)&&gloss.get(x)!==meaning).slice(0,3);if(others.length<3)continue;
   const id=n=>`${lesson.id}-rev${n}`,tokens=phrase.split(' ');
   const mixed=[...tokens].sort((a,b)=>a.localeCompare(b,'es'));if(mixed.join(' ')===phrase)mixed.reverse();
   lesson.exercises.push(
    {type:'choice',id:id(1),prompt:`Como se diz em espanhol: “${meaning}”?`,answer:phrase,choices:[phrase,...others],tip:`${phrase} = ${meaning}`,exactChoice:true},
    {type:'choice',id:id(2),prompt:`O que significa?\n${phrase}`,answer:meaning,choices:[meaning,...others.map(x=>gloss.get(x))],tip:`${phrase} = ${meaning}`},
    {type:'listen',id:id(3),prompt:'Ouça e selecione a expressão exata.',answer:phrase,speech:phrase,choices:[phrase,...others],tip:`Transcrição: ${phrase}`,exactChoice:true},
    ...(tokens.length>1?[{type:'order',id:id(4),prompt:`Organize a expressão: “${meaning}”`,answer:phrase,tokens:mixed,tip:`Modelo: ${phrase}`}]:[]));
  }
 }
}
