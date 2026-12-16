/* Projetos finais formativos A1–C2, sem pontuação CEFR ou desbloqueio. */
export const LEVEL_ORDER=['A1','A2','B1','B2','C1','C2'];
let cached=null;
export function validateMilestones(items){
 if(!Array.isArray(items)||items.length!==6)throw Error('Os seis projetos finais são obrigatórios.');
 const ids=new Set();
 for(const [position,item] of items.entries()){
  if(item?.level!==LEVEL_ORDER[position]||item.id!==`finish-${item.level.toLowerCase()}`)throw Error('Nível ou identificador incorreto.');
  if(typeof item.passage!=='string'||item.passage.trim().split(/\s+/u).length<125)throw Error('Texto final insuficiente.');
  if(!Array.isArray(item.turns)||item.turns.length<6||!item.turns.every(t=>typeof t.speaker==='string'&&typeof t.text==='string'&&t.text.length>10))throw Error('Diálogo final incompleto.');
  for(const [type,size] of [['reading',4],['listening',3]]){
   if(!Array.isArray(item[type])||item[type].length!==size)throw Error('Cobertura de competências inválida.');
   for(const q of item[type]){
    if(!/^finish-(a1|a2|b1|b2|c1|c2)-(r|l)-[1-4]$/.test(q?.id)||ids.has(q.id))throw Error('ID repetido ou incorreto.');
    ids.add(q.id);
    if(typeof q.prompt!=='string'||!Array.isArray(q.choices)||q.choices.length!==4||new Set(q.choices).size!==4||!q.choices.every(t=>typeof t==='string'&&t.length>2)||!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>3||typeof q.explanation!=='string'||q.explanation.length<12)throw Error('Questão final inválida.');
   }
  }
  if(typeof item.writing?.prompt!=='string'||!Number.isInteger(item.writing.minWords)||!item.oral?.prompt||item.checks?.length!==3)throw Error('Produção final incompleta.');
 }
 return true;
}
export async function loadMilestones(){
 if(cached)return cached;
 const response=await fetch(new URL('./content/english-milestones.json',import.meta.url));
 if(!response.ok)throw Error('Projetos finais indisponíveis offline. Conecte-se uma vez para baixar o pacote.');
 const data=await response.json();validateMilestones(data);cached=data;return cached;
}
export const getMilestone=(items,level)=>LEVEL_ORDER.includes(level)?items.find(m=>m.level===level)||null:null;
export function milestoneKey(level,part){
 if(!LEVEL_ORDER.includes(level)||!['objective','writing','oral','checks','history'].includes(part))throw Error('Chave inválida.');
 return `milestone:en-pt-a1:${level.toLowerCase()}:${part}`;
}
export function gradeMilestone(item,answers){
 if(!item||!Array.isArray(answers)||answers.length!==7)return null;
 const questions=[...item.reading,...item.listening];
 if(answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=questions[i].choices.length))return null;
 const reading=answers.slice(0,4).filter((a,i)=>a===questions[i].correctIndex).length;
 const listening=answers.slice(4).filter((a,i)=>a===questions[i+4].correctIndex).length;
 return {reading,listening,total:reading+listening,maximum:7,feedback:questions.map((q,i)=>({id:q.id,correct:answers[i]===q.correctIndex,answer:q.correctIndex,explanation:q.explanation}))};
}
export function milestoneProgress(items,writing,level){
 const item=getMilestone(items,level);if(!item)return null;
 let answers=null;try{const v=JSON.parse(writing?.[milestoneKey(level,'objective')]||'null');if(v?.version===1&&Array.isArray(v.answers))answers=v.answers;}catch{}
 const score=gradeMilestone(item,answers);
 return {level,score,writingWords:countWords(writing?.[milestoneKey(level,'writing')]),oralWords:countWords(writing?.[milestoneKey(level,'oral')])};
}
export function countWords(s){return String(s||'').trim().split(/\s+/u).filter(Boolean).length;}
export function milestoneHistory(writing,level){
 if(!LEVEL_ORDER.includes(level))return [];
 try{
  const data=JSON.parse(writing?.[milestoneKey(level,'history')]||'[]');
  if(!Array.isArray(data))return [];
  return data.filter(x=>x&&Number.isFinite(x.at)&&x.at>=0&&x.at<8640000000000000&&Number.isInteger(x.reading)&&x.reading>=0&&x.reading<=4&&Number.isInteger(x.listening)&&x.listening>=0&&x.listening<=3).slice(-10);
 }catch{return [];}
}
// Local, voluntary export for teacher review; never claims to evaluate open responses.
export function milestonePortfolioMarkdown(items,writing={}){
 validateMilestones(items);
 const out=['# Portfólio integrador de inglês — UaiBrain Línguas','','Material autoral de treino. **Não constitui certificação CEFR nem avaliação automática de escrita/fala.**','','Não inclui áudios ou dados pessoais de conta; só respostas locais escolhidas para exportação.',''];
 for (const m of items){
  const p=milestoneProgress(items,writing,m.level),history=milestoneHistory(writing,m.level);
  const note=s=>String(s||'').replace(/\r/g,'').slice(0,5900);
  out.push(`## ${m.level} · ${m.title}`,`Foco: ${m.focus}`,'');
  out.push(p.score?`Questões objetivas: leitura ${p.score.reading}/4, escuta ${p.score.listening}/3 (amostra formativa).`:'Questões objetivas: ainda não respondidas.');
  if(history.length)out.push('Histórico de tentativas (objetivas): '+history.map(h=>`${new Date(h.at).toISOString().slice(0,10)} ${h.reading}/4 + ${h.listening}/3`).join('; '));
  out.push('','### Produção escrita',`Proposta: ${m.writing.prompt}`,'',note(writing?.[milestoneKey(m.level,'writing')])||'_(não preenchida)_','','### Expressão oral — transcrição ou roteiro',`Proposta: ${m.oral.prompt}`,'',note(writing?.[milestoneKey(m.level,'oral')])||'_(não preenchida)_','','### Autorrevisão');
  let checked=[];try{const v=JSON.parse(writing?.[milestoneKey(m.level,'checks')]||'[]');if(Array.isArray(v))checked=v;}catch{}
  out.push(...m.checks.map((c,i)=>`- [${checked[i]===true?'x':' '}] ${c}`),'','### Revisão humana (a preencher)','- Adequação à tarefa:','- Clareza e organização:','- Vocabulário, precisão e registro:','- Interação, inteligibilidade e pronúncia (se houver gravação externa):','- Próximos passos:','');
 }
 return out.join('\n').slice(0,150000)+'\n';
}
