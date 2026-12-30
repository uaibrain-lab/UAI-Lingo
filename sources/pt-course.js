// Curso com apoio em português, comum a todos os idiomas. Cada pasta sources/<curso>/ traz:
// grammar-<nível>.txt, vocab-<nível>.txt, lectures.txt e tests.txt.
// Gramática: @chave, "# conceito", regra em markdown, "! errado → certo. nota", "= exemplo | tradução" e "> tarefa de prática".
import {readFileSync,existsSync} from 'node:fs';
import {parseLectures} from './french-lectures.js';
const LEVELS=['a1','a2','b1','b2','c1','c2'];
export function parseGrammar(raw){
 return new Map(raw.split(/^@/m).slice(1).map(block=>{const [key,...lines]=block.trimEnd().split('\n');
  const concept=lines.filter(l=>l.startsWith('# ')).map(l=>l.slice(2)).join(' '),mistakes=lines.filter(l=>l.startsWith('! ')).map(l=>l.slice(2)),
   examples=lines.filter(l=>l.startsWith('= ')).map(l=>{const [source,target]=l.slice(2).split(' | ');return {source,target};});
  const practice=lines.filter(l=>l.startsWith('> ')).map(l=>l.slice(2)).join(' ');
  const rule=lines.filter(l=>!/^(# |! |= |> )/.test(l)).join('\n').trim();return [key.trim(),{concept,rule,mistakes,examples,practice}];}));
}
export function ptCourse({dir,courseId,keyPattern,lang,languageName,wrongItems=[],packLevels=[]}){
 const read=name=>{const url=new URL(name,dir);return existsSync(url)?readFileSync(url,'utf8'):'';};
 // Títulos originais -> português ("original|tradução"); o sufixo " · 1/2" é reaproveitado.
 const titles=new Map(read('titles.txt').split('\n').filter(Boolean).map(l=>l.split('|')));
 const grammar=new Map(LEVELS.flatMap(level=>[...parseGrammar(read(`grammar-${level}.txt`))]));
function addGrammar(units){
 for(const lesson of units.flatMap(u=>u.lessons)){
  const key=lesson.id.match(keyPattern)?.[1],pt=key&&grammar.get(key);if(!pt)continue;
  const old=lesson.theory;
  lesson.goal=lesson.description=pt.concept;
  lesson.theory={...old,lang:'pt',concept:pt.concept,rule:pt.rule,mistake:pt.mistakes.join('\n\n'),examples:pt.examples,...(pt.practice?{practice:pt.practice}:{}),original:{concept:old.concept,rule:old.rule,mistake:old.mistake}};
  lesson.exercises=lesson.exercises.filter(q=>!(q.id.includes('-mistake-')&&q.choices?.some(c=>wrongItems.includes(c))));
  for(const q of lesson.exercises){if(!q.id.includes('-mistake-'))continue;const note=pt.mistakes.find(m=>m.includes('→ '+q.answer));if(note)q.tip=note.replace(/\*/g,'');}
 }
}

// Significados do vocabulário e das frases:
// "palavra~definição | significado" ou "frase | tradução".
// Tradução das frases de uso do vocabulário: "frase|tradução" em usage.txt.
const usages=new Map(read('usage.txt').split('\n').filter(Boolean).map(l=>l.split('|')));
function ptPack(level,units){
 // Um par já traduzido num nível anterior vale nos seguintes; o do próprio nível tem prioridade.
 const gloss=new Map([...LEVELS.filter(l=>l!==level.toLowerCase()),level.toLowerCase()].flatMap(l=>read(`vocab-${l}.txt`).split('\n').filter(Boolean).map(line=>line.split(' | '))));
 const t={},missing=[];
 for(const lesson of units.flatMap(u=>u.lessons)){
  const kind=lesson.sourceRef?.kind;
  for(const e of lesson.theory?.examples||[]){
   const source=e.source.trim();
   if(kind==='vocabulary'){const g=gloss.get(`${source}~${e.definition}`);if(!g){missing.push(source);continue;}t[source]??=g;t[e.definition.trim()]=g;const u=e.usage?.trim();if(usages.has(u))t[u]=usages.get(u);}
   else if(kind==='phrasebook'){const g=gloss.get(source);if(!g){missing.push(source);continue;}t[source]=g;}
   else if(kind==='grammar'&&lesson.theory.lang==='pt'&&e.target)t[source]??=e.target;
  }
 }
 // Curso de imersão: o título das lições já explicadas em português também aparece traduzido.
 if(packLevels.length)for(const lesson of units.flatMap(u=>u.lessons))if(lesson.sourceRef?.kind==='grammar'&&lesson.theory.lang==='pt')t[lesson.title.trim()]=lesson.theory.concept;
 for(const item of units.flatMap(u=>[u,...u.lessons])){
  const [,base,suffix='']=item.title.trim().match(/^(.*?)( · \d+\/\d+)?$/)||[],found=titles.get(base);
  if(found)t[item.title.trim()]??=found+suffix;
  const about=titles.get(item.description?.trim());
  if(about)t[item.description.trim()]??=about;
 }
 if(missing.length)throw Error(`Sem tradução (${level}): ${missing.slice(0,8).join(', ')}`);
 // Leituras (romaji/pinyin) do vocabulário e das frases: "original|leitura" em readings.txt.
 const readings=new Map(read('readings.txt').split('\n').filter(Boolean).map(l=>l.split('|'))),r={};
 for(const e of units.flatMap(u=>u.lessons).flatMap(l=>l.theory?.examples||[]))for(const k of [e.source?.trim(),e.usage?.trim()])if(readings.has(k))r[k]=readings.get(k);
 return {schemaVersion:1,courseId,level:level.toUpperCase(),t,r,w:{}};
}

// Leitura ou diálogo original por unidade (lectures.txt), na primeira lição de gramática.
const lectures=read('lectures.txt')?parseLectures(read('lectures.txt')):[];
function addLectures(units){
 for(const lecture of lectures){
  const [level,n]=lecture.id.split('-'),unit=units.find(u=>u.id.includes(`-unit-${level}-unit-${n}-`));
  // Prefere a lição de gramática com poucas questões objetivas (senão o superteste da unidade não fecha).
  const grammarLessons=unit?.lessons.filter(l=>l.sourceRef?.kind==='grammar')||[];
  const short=l=>l.exercises.filter(q=>['type','order','choice','listen','read','dialogue'].includes(q.type)&&q.answer&&!q.id.startsWith(l.id+'-lect')).length<4;
  const lesson=grammarLessons.find(short)||grammarLessons[0]||unit?.lessons[0];// unidades sem gramática usam a primeira lição
  if(!lesson)throw Error(`Texto sem unidade: ${lecture.id}`);
  if(lesson.exercises.some(q=>q.id.startsWith(lesson.id+'-lect')))continue;
  lesson.exercises.push(...lecture.questions.map((q,i)=>({type:lecture.dialogue?'dialogue':'read',id:`${lesson.id}-lect${i+1}`,prompt:q.prompt,...(lecture.dialogue?{turns:lecture.turns}:{passage:lecture.passage}),choices:[q.answer,...q.wrong],answer:q.answer,tip:`O trecho que mostra isso: “${q.proof}”`})));
 }
}

// Falsos amigos (false-friends.txt, "palavra | nota"): a lição de vocabulário ou de frases que usa a palavra avisa no "erro comum".
const falseFriends=read('false-friends.txt').split('\n').filter(Boolean).map(l=>l.split(' | '));
function addFalseFriends(units){
 if(!falseFriends.length)return;
 for(const lesson of units.flatMap(u=>u.lessons)){if(!['vocabulary','phrasebook'].includes(lesson.sourceRef?.kind))continue;
  const text=(lesson.theory?.examples||[]).map(e=>`${e.source} ${e.usage||''}`).join(' ').toLowerCase();
  const hits=falseFriends.filter(([w])=>new RegExp(`(^|[^\\p{L}])${w}([^\\p{L}]|$)`,'u').test(text));
  if(hits.length)lesson.theory.mistake=hits.map(([w,note])=>`Falso amigo: ${w} ${note}.`).join(' ');
 }
}

// Questões do banco de avaliação: a dica explica o tema em vez de só repetir a resposta.
function addAssessmentTips(units){
 for(const lesson of units.flatMap(u=>u.lessons)){if(lesson.sourceRef?.kind!=='assessment')continue;
  for(const q of lesson.exercises){if(!String(q.tip||'').startsWith('Resposta do banco original'))continue;
   const pt=q.grammarSlug&&grammar.get('grammar-'+q.grammarSlug);
   if(pt){const m=pt.mistakes[0]?.replace(/\*/g,'').replace(/\s*\(.*\)\s*$/,'');q.tip=`Resposta: ${q.answer}. ${pt.concept}`+(m?` Erro comum: ${m}`:' Se errou, reveja a lição dessa regra.');}
   else if(q.skill==='reading')q.tip=`Resposta: ${q.answer}. Volte ao texto do enunciado e procure a frase que confirma a resposta.`;
   else if(q.skill==='vocabulary')q.tip=`Resposta: ${q.answer}. Se errou, anote a palavra com um exemplo e reveja-a nas lições de vocabulário do nível.`;
   else q.tip=`Resposta: ${q.answer}. Se errou, reveja a lição do tema antes de seguir.`;}
 }
}

// Leituras por lição de gramática (lectures-grammar.txt): "@chave-da-gramática", texto ou diálogo e duas perguntas.
const grammarLectures=read('lectures-grammar.txt')?parseLectures(read('lectures-grammar.txt')):[];
function addGrammarLectures(units){
 const byKey=new Map(units.flatMap(u=>u.lessons).map(l=>[l.id.match(keyPattern)?.[1],l]).filter(([k])=>k));
 for(const lecture of grammarLectures){const lesson=byKey.get(lecture.id);if(!lesson)continue;
  if(lesson.exercises.some(q=>q.id.startsWith(lesson.id+'-glect')))continue;
  lesson.exercises.push(...lecture.questions.map((q,i)=>({type:lecture.dialogue?'dialogue':'read',id:`${lesson.id}-glect${i+1}`,prompt:q.prompt,...(lecture.dialogue?{turns:lecture.turns}:{passage:lecture.passage}),choices:[q.answer,...q.wrong],answer:q.answer,tip:`O trecho que mostra isso: “${q.proof}”`})));
 }
}

// Prova inédita (tests.txt): não repete textos da prática; soma-se às questões por lição.
const unitTests=read('tests.txt')?parseLectures(read('tests.txt')):[];
function addTests(units){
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
function addReview(units){
 const gloss=new Map(LEVELS.flatMap(l=>read(`vocab-${l}.txt`).split('\n').filter(Boolean).map(line=>line.split(' | '))));
 const objective=q=>['type','order','choice','listen','read','dialogue'].includes(q.type)&&q.answer;
 const words=new Map(LEVELS.map(l=>[l,read(`vocab-${l}.txt`).split('\n').filter(Boolean).map(x=>x.split(' | ')[0]).filter(x=>!x.includes('~'))]));
 for(const l of units.flatMap(u=>u.lessons))if(l.sourceRef?.kind==='grammar'){for(const e of l.theory?.examples||[])if(e.target&&l.theory.lang==='pt')gloss.set(e.source.trim(),gloss.get(e.source.trim())||e.target);}
 for(const unit of units){
  const phrases=unit.lessons.filter(l=>l.sourceRef?.kind==='phrasebook').flatMap(l=>(l.theory?.examples||[]).map(e=>e.source.trim()));
  const level=unit.id.match(/-(?:unit|review)-([a-c][12])-/)?.[1];if(!level)continue;
  const pool=[...new Set([...phrases,...units.filter(u=>u.id.includes(`-review-${level}-`)).flatMap(u=>u.lessons).filter(l=>l.sourceRef?.kind==='phrasebook').flatMap(l=>(l.theory?.examples||[]).map(e=>e.source.trim()))])];
  for(const lesson of unit.lessons){
   const have=lesson.exercises.filter(objective).length,kind=lesson.sourceRef?.kind;if(have>=4)continue;
   // Pares (frase no idioma, significado) da própria lição; sem eles, usa as frases da unidade.
   let pairs=(lesson.theory?.examples||[]).map(e=>{const source=e.source.trim();return {source,meaning:kind==='vocabulary'?gloss.get(`${source}~${e.definition}`):kind==='grammar'?(lesson.theory.lang==='pt'?e.target:null):gloss.get(source)};}).filter(p=>p.meaning);
   if(!pairs.length)pairs=phrases.map(source=>({source,meaning:gloss.get(source)})).filter(p=>p.meaning);
   // Chinês e japonês: unidade sem frases próprias usa o vocabulário dela e, por último, as frases de revisão do nível.
   if(!pairs.length&&(lang==='zh'||lang==='ja')){
    const own=unit.lessons.filter(l=>l.sourceRef?.kind==='vocabulary').flatMap(l=>l.theory?.examples||[]).map(e=>({source:e.source.trim(),meaning:gloss.get(`${e.source.trim()}~${e.definition}`)}));
    pairs=[...own,...pool.map(source=>({source,meaning:gloss.get(source)}))].filter(p=>p.meaning);
   }
   if(!pairs.length)continue;
   const clean=t=>t.replace(/\s*\([^)]*\)/g,'').trim(),phrase=clean(pairs[0].source),meaning=pairs[0].meaning;
   // Erradas: frases da unidade e do nível, a partir de um ponto que depende da frase, para não repetir as mesmas três em todas as lições.
   const cand=[...new Set([...pool,...words.get(level)||[]])].filter(x=>x!==phrase&&gloss.get(x)&&gloss.get(x)!==meaning),start=cand.length?[...phrase].reduce((h,c)=>(h*31+c.codePointAt(0))%100003,7)%cand.length:0;
   const others=[...cand.slice(start),...cand.slice(0,start)].slice(0,3);if(others.length<3)continue;
   const id=n=>`${lesson.id}-rev${n}`,tokens=phrase.split(' ');
   const meanings=others.map(x=>gloss.get(x));
   const mixed=[...tokens].sort((a,b)=>a.localeCompare(b,lang));if(mixed.join(' ')===phrase)mixed.reverse();
   const made=[
    {type:'choice',id:id(1),prompt:`Como se diz em ${languageName}: “${meaning}”?`,answer:phrase,choices:[phrase,...others],tip:`${phrase} = ${meaning}`,exactChoice:true},
    {type:'choice',id:id(2),prompt:`O que significa?\n${phrase}`,answer:meaning,choices:[meaning,...meanings],tip:`${phrase} = ${meaning}`},
    {type:'listen',id:id(3),prompt:'Ouça e selecione a expressão exata.',answer:phrase,speech:phrase,choices:[phrase,...others],tip:`Transcrição: ${phrase}`,exactChoice:true},
    ...(tokens.length>1?[{type:'order',id:id(4),prompt:`Organize a expressão: “${meaning}”`,answer:phrase,tokens:mixed,tip:`Modelo: ${phrase}`}]:[])];
   // Chinês e japonês não separam palavras (não há "organize"): a quarta questão usa um segundo par.
   if((lang==='zh'||lang==='ja')&&made.length<4){
    const next=pairs[1]?clean(pairs[1].source):others[0],nextMeaning=pairs[1]?pairs[1].meaning:gloss.get(others[0]);
    const rest=[...new Set([phrase,...others,...pool,...words.get(level)||[]])].filter(x=>x!==next&&gloss.get(x)&&gloss.get(x)!==nextMeaning).slice(0,3);
    if(rest.length===3)made.push({type:'choice',id:id(4),prompt:`Como se diz em ${languageName}: “${nextMeaning}”?`,answer:next,choices:[next,...rest],tip:`${next} = ${nextMeaning}`,exactChoice:true});
   }
   lesson.exercises.push(...(kind==='phrasebook'?made:made.slice(0,4-have)));
  }
 }
}

 return {courseId,packLevels,grammar,lectures,grammarLectures,unitTests,ptPack,apply(units){addGrammar(units);addAssessmentTips(units);addFalseFriends(units);addLectures(units);addGrammarLectures(units);addTests(units);addReview(units);},
  applyTexts(units){addGrammar(units);addAssessmentTips(units);addFalseFriends(units);addLectures(units);addGrammarLectures(units);addTests(units);addReview(units);}};
}
