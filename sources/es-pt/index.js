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
  const lesson=unit?.lessons.find(l=>l.sourceRef?.kind==='grammar');if(!lesson)throw Error(`Texto sem unidade: ${lecture.id}`);
  if(lesson.exercises.some(q=>q.id.startsWith(lesson.id+'-lect')))continue;
  lesson.exercises.push(...lecture.questions.map((q,i)=>({type:lecture.dialogue?'dialogue':'read',id:`${lesson.id}-lect${i+1}`,prompt:q.prompt,...(lecture.dialogue?{turns:lecture.turns}:{passage:lecture.passage}),choices:[q.answer,...q.wrong],answer:q.answer,tip:`O trecho que mostra isso: “${q.proof}”`})));
 }
}
