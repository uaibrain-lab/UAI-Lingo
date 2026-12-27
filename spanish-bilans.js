/* Projetos finais formativos de espanhol A1–C2. Todo o conteúdo do JSON é autoral.
   Mesma API de francais-bilans.js, para que a tela de avaliações sirva os dois cursos. */
import {gradeMilestone,countWords} from './level-milestones.js';
export const FRENCH_LEVELS=Object.freeze(['A1','A2','B1','B2','C1','C2']);
let cache=null;
export function validateFrenchBilans(data){
 if(!Array.isArray(data)||data.length!==6)throw Error('São necessárias seis avaliações de espanhol.');
 const used=new Set();
 for(const [idx,m] of data.entries()){
  if(m?.level!==FRENCH_LEVELS[idx]||m.id!==`es-finish-${m.level.toLowerCase()}`||!m.title||!m.focus||!Array.isArray(m.grammar)||m.grammar.length!==3)throw Error('Metadados de avaliação inválidos.');
  if(typeof m.passage!=='string'||m.passage.trim().split(/\s+/u).length<150||!Array.isArray(m.turns)||m.turns.length<6||!m.turns.every(x=>typeof x.speaker==='string'&&typeof x.text==='string'&&x.text.length>12))throw Error('Leitura ou diálogo insuficiente.');
  for(const [part,n] of [['reading',4],['listening',3]]){
   if(!Array.isArray(m[part])||m[part].length!==n)throw Error('Distribuição de questões inválida.');
   for(const [i,q] of m[part].entries()){
    if(q?.id!==`es-finish-${m.level.toLowerCase()}-${part==='reading'?'r':'l'}-${i+1}`||used.has(q.id))throw Error('IDs de questões inválidos.');used.add(q.id);
    if(typeof q.prompt!=='string'||q.prompt.length<12||!Array.isArray(q.choices)||q.choices.length!==4||new Set(q.choices).size!==4||!q.choices.every(x=>typeof x==='string'&&x.trim().length>=5)||!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>3||typeof q.explanation!=='string'||q.explanation.length<18)throw Error('Questão ou feedback inválido.');
   }
  }
  if(typeof m.writing?.prompt!=='string'||!Number.isInteger(m.writing.minWords)||!m.writing.target||typeof m.oral?.prompt!=='string'||m.checks?.length!==3)throw Error('Produção incompleta.');
 }
 return true;
}
export async function loadFrenchBilans(){
 if(cache)return cache;
 const res=await fetch(new URL('./content/spanish-milestones.json',import.meta.url));
 if(!res.ok)throw Error('Projetos de espanhol ainda não armazenados. Conecte-se uma vez.');
 const data=await res.json();validateFrenchBilans(data);cache=data;return data;
}
export const getFrenchBilan=(items,level)=>FRENCH_LEVELS.includes(level)?items.find(m=>m.level===level)||null:null;
export function frenchBilanKey(level,part){
 if(!FRENCH_LEVELS.includes(level)||!['objective','writing','oral','checks','history'].includes(part))throw Error('Chave de avaliação inválida.');
 return `milestone:es-pt-a1:${level.toLowerCase()}:${part}`;
}
export const gradeFrenchBilan=gradeMilestone;
export const frenchCountWords=countWords;
export function frenchBilanHistory(writing={},level){
 if(!FRENCH_LEVELS.includes(level))return [];
 try{const data=JSON.parse(writing[frenchBilanKey(level,'history')]||'[]');if(!Array.isArray(data))return [];
 return data.filter(x=>x&&Number.isSafeInteger(x.at)&&x.at>0&&Number.isInteger(x.reading)&&x.reading>=0&&x.reading<=4&&Number.isInteger(x.listening)&&x.listening>=0&&x.listening<=3).slice(-10);
 }catch{return [];}
}
export function frenchBilanProgress(items,writing={},level){
 const m=getFrenchBilan(items,level);if(!m)return null;
 let stored=null;try{const r=JSON.parse(writing[frenchBilanKey(level,'objective')]||'null');if(r?.version===1)stored=r.answers;}catch{}
 return {level,score:gradeFrenchBilan(m,stored),writtenWords:frenchCountWords(writing[frenchBilanKey(level,'writing')]),oralWords:frenchCountWords(writing[frenchBilanKey(level,'oral')])};
}
export function frenchBilanPortfolio(items,writing={}){
 validateFrenchBilans(items);
 const out=['# Portfólio integrador de espanhol — UaiBrain Línguas','','Atividades originais, formativas. **Não constituem certificação CEFR e não avaliam automaticamente escrita ou pronúncia.**','','Áudio sintético e transcrições de respostas não equivalem a uma prova oral humana.',''];
 for(const m of items){
  const info=frenchBilanProgress(items,writing,m.level),hist=frenchBilanHistory(writing,m.level);
  const note=part=>String(writing[frenchBilanKey(m.level,part)]||'').replace(/\r/g,'').slice(0,5900);
  out.push(`## ${m.level} · ${m.title}`,`Foco: ${m.focus}`,`Questões: ${info.score?`${info.score.reading}/4 leitura, ${info.score.listening}/3 escuta`:'não realizadas'}`,'');
  if(hist.length)out.push('Histórico: '+hist.map(h=>`${new Date(h.at).toISOString().slice(0,10)} · ${h.reading}/4 + ${h.listening}/3`).join(' | '),'');
  out.push('### Redação',m.writing.prompt,'',note('writing')||'_(não preenchida)_','','### Registro de produção oral',m.oral.prompt,'',note('oral')||'_(não preenchido)_','','### Autorrevisão');
  let checks=[];try{const v=JSON.parse(note('checks')||'[]');if(Array.isArray(v))checks=v;}catch{}
  out.push(...m.checks.map((c,i)=>`- [${checks[i]===true?'x':' '}] ${c}`),'','### Parecer do(a) professor(a)','- Adequação à tarefa:','- Coesão e progressão temática:','- Gramática, vocabulário e registro:','- Escuta e pronúncia (apenas com áudio real):','- Próximos passos:','');
 }
 return out.join('\n').slice(0,150000)+'\n';
}
