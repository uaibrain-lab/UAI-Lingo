// Aplica a camada "Como se fala de verdade" às lições existentes, sem tocar em IDs, títulos, ordem
// ou exercícios antigos. Cada lição ganha `natural` (nota + falas com tradução e registro) e três
// exercícios novos no fim: escolha da forma natural, escuta de uma fala real e produção oral.
// Usado só no build e nos testes Node.
import {NATURAL_ORDER_ALIASES} from './natural-order-aliases.js';
export const REGISTERS=['neutro','informal','gíria'];
// exercises:false só acrescenta a seção (trilhas cujo número de exercícios é fixo).
// listen:'text' faz a escuta pedir a frase ouvida, como nos cursos de imersão.
// Uma fala com duas vozes (“pergunta – resposta”) vira uma resposta: a pessoa ouve a pergunta e
// diz só a resposta, como faria numa conversa de verdade.
export function speakNatural(id,line){
 const src=line.source.split(' – '),tgt=line.target.split(' – ');
 if(src.length===2&&tgt.length===2)return{id:`${id}-nat3`,type:'speak',prompt:`Alguém te pergunta “${src[0]}”. Responda do jeito que um nativo diria: “${tgt[1]}”`,speech:src[0],answer:src[1],tip:line.note,natural:true};
 return{id:`${id}-nat3`,type:'speak',prompt:`Fale do jeito que um nativo diria: “${line.target}”`,answer:line.source,tip:line.note,natural:true};
}
// Frase para montar com a terceira fala (3 a 10 palavras, sem duas vozes); null se não couber, e aí
// applyNatural tenta a quarta fala e as falas extras.
export function orderNatural(id,line){
 if(!line?.source||line.source.includes(' – '))return null;
 const words=line.source.split(/\s+/).filter(Boolean);if(words.length<3||words.length>10)return null;
 let tokens=[...words].sort((a,b)=>a.localeCompare(b));const ans=words.join(' ');
 // Nem na ordem certa nem invertida: as duas entregariam a resposta.
 if(tokens.join(' ')===ans||[...tokens].reverse().join(' ')===ans)tokens=[...tokens.slice(1),tokens[0]];
 const sameWords=v=>v.toLowerCase().replace(/[¿?¡!.,;:]/g,'').split(/\s+/).filter(Boolean).sort().join(' '),alt=NATURAL_ORDER_ALIASES[line.source]||[];
 for(const a of alt)if(sameWords(a)!==sameWords(ans))throw Error('Ordem alternativa com outras palavras: '+a);
 return{id:`${id}-nat4`,type:'order',prompt:`Monte a fala do jeito que um nativo diria: “${line.target}”`,tokens,answer:line.source,...(alt.length?{aliases:alt}:{}),tip:line.note,natural:true};
}
// Ditado com a quarta fala: ouvir e escrever. A correção ignora maiúsculas e pontuação; no francês e no espanhol
// os acentos contam (o app avisa “quase” antes), e no inglês as contrações valem como a forma completa.
export function dictationNatural(id,line){
 if(!line?.source||line.source.includes(' – '))return null;const words=line.source.split(/\s+/).filter(Boolean);if(words.length<2||words.length>12)return null;
 // Números, siglas e abreviações de mensagem (btw, omw) têm mais de uma escrita certa: ficam fora do ditado.
 if(/\d|\b[A-Z]{2,}\b/.test(line.source)||/^[a-z]/.test(line.source))return null;
 return{id:`${id}-nat5`,type:'type',prompt:'Ouça a fala do dia a dia e escreva o que você ouviu.',speech:line.source,answer:line.source,tip:`${line.target} · ${line.note}`,natural:true};
}
// dictation:true acrescenta esse ditado nas lições que ainda não têm exercício de escrever; 'all' em todas
// (no francês, onde o som e a escrita se separam muito, o ditado vale em toda lição). avoid(frase) pula uma fala
// que já é resposta da prova da lição: o ditado usa então uma das falas extras.
// order:true acrescenta essa frase para montar nas lições que ainda não têm exercício de montar frase.
export function applyNatural(units,map,{label='Como se fala de verdade',exercises=true,listen='meaning',order=false,dictation=false,avoid=()=>false}={}){
 const byId=new Map(units.flatMap(u=>u.lessons.map(l=>[l.id,l])));
 let applied=0;
 for(const [id,data] of Object.entries(map)){
  const lesson=byId.get(id);
  if(!lesson)throw Error(`Fala natural: lição ${id} não existe.`);
  const lines=data.lines.map(x=>({...x}));
  lesson.natural={label,intro:data.intro,lines,...(Array.isArray(data.more)&&data.more.length?{more:data.more.map(x=>({...x}))}:{})};
  if(!exercises||lesson.exercises.some(e=>e.id===`${id}-nat1`))continue;
  const heard=lines[1];
  lesson.exercises.push(
   {id:`${id}-nat1`,type:'choice',prompt:data.quiz.prompt,choices:[data.quiz.answer,...data.quiz.wrong],answer:data.quiz.answer,tip:data.quiz.tip,natural:true},
   listen==='text'?{id:`${id}-nat2`,type:'listen',prompt:'Ouça a fala do dia a dia e escolha a frase que você ouviu.',speech:heard.source,choices:lines.map(x=>x.source),answer:heard.source,tip:`${heard.target} · ${heard.note}`,natural:true}
    :{id:`${id}-nat2`,type:'listen',prompt:'Ouça a fala do dia a dia e escolha o que ela quer dizer.',speech:heard.source,choices:lines.map(x=>x.target),answer:heard.target,tip:heard.note,natural:true},
   speakNatural(id,lines[0])
  );
  if(order&&!lesson.exercises.some(e=>e.type==='order')){const o=[lines[2],lines[3],...(data.more||[])].map(x=>orderNatural(id,x)).find(Boolean);if(o)lesson.exercises.push(o);}
  if(dictation==='all'||(dictation&&!lesson.exercises.some(e=>e.type==='type'))){const d=[lines[3],...(data.more||[])].filter(x=>x&&!avoid(x.source)).map(x=>dictationNatural(id,x)).find(Boolean);if(d)lesson.exercises.push(d);}
  applied++;
 }
 return applied;
}
