// Revisão formativa do acervo. Não atribui nota CEFR nem modifica XP, lições ou SRS.
// Pequenos registros JSON em state.writing: exportação e backup já existentes.
const MAX_ATTEMPTS=12;
export function readArchiveAttempts(raw){
 let rows;try{rows=JSON.parse(raw||'[]');}catch{return [];}
 if(!Array.isArray(rows))return [];
 return rows.filter(x=>x&&Number.isFinite(x.at)&&x.at>0&&Number.isInteger(x.correct)&&Number.isInteger(x.total)&&x.total>=1&&x.total<=12&&x.correct>=0&&x.correct<=x.total&&['full','errors'].includes(x.mode)).slice(-MAX_ATTEMPTS).map(x=>({at:x.at,correct:x.correct,total:x.total,mode:x.mode}));
}
export function archiveAttempt(entry,answers,indices=null,at=Date.now()){
 if(!Array.isArray(entry?.questions)||!Array.isArray(answers)||answers.length!==entry.questions.length)throw Error('Respostas incompletas');
 const count=entry.questions.length,selected=indices===null?[...Array(count).keys()]:indices;
 if(!Array.isArray(selected)||!selected.length||new Set(selected).size!==selected.length||selected.some(i=>!Number.isInteger(i)||i<0||i>=count))throw Error('Índices de revisão inválidos');
 if(selected.some(i=>!Number.isInteger(answers[i])||answers[i]<0||answers[i]>=entry.questions[i].choices.length))throw Error('Responda somente as perguntas exibidas');
 const correct=selected.filter(i=>answers[i]===entry.questions[i].correctIndex).length;
 return {at:Number.isFinite(at)&&at>0?at:Date.now(),correct,total:selected.length,mode:indices===null?'full':'errors'};
}
export function appendArchiveAttempt(raw,attempt){return JSON.stringify([...readArchiveAttempts(raw),attempt].slice(-MAX_ATTEMPTS));}
export function archiveMissedIndices(entry,answers){
 if(!Array.isArray(entry?.questions)||!Array.isArray(answers)||answers.length!==entry.questions.length)return [];
 return entry.questions.flatMap((q,i)=>answers[i]!==q.correctIndex?[i]:[]);
}
// Portfólio de texto autoral para revisão humana. Não inclui áudio/transcrição do provedor.
export function archiveReflectionMarkdown(entry,writing={}){
 if(!entry?.id||entry.type!=='spoken')throw Error('Atividade de áudio inválida');
 const get=kind=>String(writing[`archive:${entry.id}:${kind}`]||'').slice(0,4000).trim();
 let attempts=readArchiveAttempts(get('attempts'));
 if(!attempts.length)try{
  const old=JSON.parse(get('quiz')||'null');
  if(old?.answers)attempts=[archiveAttempt(entry,old.answers,Array.isArray(old.indices)?old.indices:null,old.at)];
 }catch{}
 const lines=[`# UaiBrain Línguas — Portfólio de escuta`,
  '',`**Atividade:** ${entry.title}`,`**Nível editorial:** ${entry.level} (não certifica proficiência)`,
  `**Origem:** ${entry.creator}`,`**Fonte do áudio/transcrição:** ${entry.source}`,
  '',`> As respostas abaixo são anotações do estudante. Avaliação de língua, evidências e pronúncia exige revisão humana.`,
  '',`## Antes de ouvir`,get('before')||'(sem registro)',
  '',`## Evidências percebidas`,get('evidence')||'(sem registro)',
  '',`## Síntese autoral em inglês`,get('summary')||'(sem registro)',
  '',`## Tese ou posição central`,get('claim')||'(sem registro)',
  '',`## Evidências e limitações`,get('limits')||'(sem registro)',
  '',`## Aplicação ou contra-argumento`,get('transfer')||'(sem registro)',
  '',`## Notas livres`,get('notes')||'(sem registro)',
  '',`## Autoavaliação por evidências (declaração do estudante, não nota de proficiência)`,...ARCHIVE_RUBRIC.map(item=>`- ${item.label}: ${ARCHIVE_RUBRIC_STAGES[readArchiveRubric(get('rubric'))[item.id]]||'Não preenchido'}`),
  '',`## Próxima escuta sugerida`,...archiveRubricNextSteps(get('rubric')).map(step=>`- ${step}`),
  '',`## Agenda pessoal de reescuta`,`- ${archiveReListenLabel(get('relisten'))} (não é nota nem lembrete automático)`,
  '',`## Tentativas objetivas (sem XP/nível)`,...(attempts.length?attempts.map(a=>`- ${new Date(a.at).toISOString().slice(0,10)} · ${a.mode==='errors'?'revisão parcial':'tentativa completa'} · ${a.correct}/${a.total}`):['- Nenhuma tentativa registrada']),
  '',`**Observação:** esta exportação não contém áudio, transcrição ou exercícios originais do provedor.`,'' ];
 return lines.join('\n');
}
// Autorrevisão sem motor de IA, validação de professor ou nota CEFR.
// 0: ainda não; 1: parcialmente; 2: registrei evidência verificável.
export const ARCHIVE_RUBRIC=Object.freeze([
 Object.freeze({id:'idea',label:'Expliquei a ideia central com minhas palavras',tip:'Resuma a tese em uma ou duas frases sem copiar a transcrição.'}),
 Object.freeze({id:'evidence',label:'Identifiquei uma evidência concreta no áudio',tip:'Anote o momento aproximado ou quem sustentou a afirmação.'}),
 Object.freeze({id:'nuance',label:'Distingui fato, opinião e incerteza',tip:'Mostre ao menos uma interpretação alternativa ou uma limitação.'}),
 Object.freeze({id:'revision',label:'Defini o que vou melhorar na próxima escuta',tip:'Escolha um trecho para ouvir novamente e uma dúvida para verificar.'})
]);
export const ARCHIVE_RUBRIC_STAGES=Object.freeze(['Ainda não','Parcialmente','Com evidência']);
export function readArchiveRubric(raw){
 let value;try{value=JSON.parse(raw||'{}');}catch{return {};}
 if(!value||typeof value!=='object'||Array.isArray(value))return {};
 const cleaned={};for(const {id} of ARCHIVE_RUBRIC)if([0,1,2].includes(value[id]))cleaned[id]=value[id];
 return cleaned;
}
export function updateArchiveRubric(raw,criterion,stage){
 if(!ARCHIVE_RUBRIC.some(item=>item.id===criterion)||!Number.isInteger(stage)||stage<0||stage>2)throw Error('Autoavaliação inválida');
 return JSON.stringify({...readArchiveRubric(raw),[criterion]:stage});
}
export function archiveRubricNextSteps(raw){
 const values=readArchiveRubric(raw);
 return ARCHIVE_RUBRIC.filter(item=>values[item.id]!==2).map(item=>item.tip);
}

// Planejamento local e voluntário de reescuta (não é nota nem lembrete push).
// Intervalos em horas decorridas, sem rastreamento remoto ou mudança de XP/SRS.
export const ARCHIVE_RELISTEN_DAYS=Object.freeze([1,3,7,14]);
export function readArchiveReListen(raw){
 let v;try{v=JSON.parse(raw||'null');}catch{return null;}
 if(!v||typeof v!=='object'||Array.isArray(v)||!Number.isInteger(v.step)||v.step<0||v.step>=ARCHIVE_RELISTEN_DAYS.length||!Number.isSafeInteger(v.due)||v.due<1_600_000_000_000||v.due>4_100_000_000_000||!Number.isSafeInteger(v.updated)||v.updated<1_600_000_000_000||v.updated>v.due)return null;
 return {step:v.step,due:v.due,updated:v.updated};
}
export function scheduleArchiveReListen(raw,action,now=Date.now()){
 if(!Number.isSafeInteger(now)||now<1_600_000_000_000||now>4_000_000_000_000)throw Error('Data inválida');
 if(!['start','complete'].includes(action))throw Error('Ação de revisão inválida');
 const prior=readArchiveReListen(raw);
 if(action==='complete'&&!prior)throw Error('Não há revisão programada');
 const step=action==='start'?0:Math.min(ARCHIVE_RELISTEN_DAYS.length-1,prior.step+1);
 return JSON.stringify({step,due:now+ARCHIVE_RELISTEN_DAYS[step]*86_400_000,updated:now});
}
export function isArchiveReListenDue(raw,now=Date.now()){
 const plan=readArchiveReListen(raw);return Boolean(plan&&plan.due<=now);
}
export function archiveReListenLabel(raw,now=Date.now()){
 const plan=readArchiveReListen(raw);if(!plan)return 'Sem revisão programada';
 if(plan.due<=now)return 'Reescuta pendente';
 return `Próxima reescuta: ${new Date(plan.due).toLocaleDateString('pt-BR')}`;
}
