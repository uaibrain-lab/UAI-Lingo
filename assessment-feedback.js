// Orientações locais e transparentes; não são avaliação automática de proficiência.
const descriptions={
 read:'Leitura e interpretação',dialogue:'Escuta de conversas',listen:'Escuta de frases',
 type:'Escrita',order:'Construção de frases',choice:'Escolha contextual',speak:'Expressão oral'
};
const actions={
 read:'Releia a passagem e procure as pistas que justificam a resposta, sem depender apenas de palavras isoladas.',
 dialogue:'Escute a conversa mais uma vez sem ler a transcrição; depois confira quem disse cada informação.',
 listen:'Ouça a frase em velocidade normal e repita-a antes de consultar a transcrição.',
 type:'Escreva uma frase nova usando a regra e compare a estrutura com os exemplos.',
 order:'Observe a posição do sujeito, verbo e complementos nos exemplos da teoria.',
 choice:'Volte à explicação e explique por que as alternativas incorretas não servem neste contexto.',
 speak:'Repita as expressões lentamente e compare com os áudios do conteúdo.'
};
export function assessmentReviewPlan(unit,questions=[],answers=[],limit=3){
 if(!unit?.lessons?.length||questions.length!==answers.length)return [];
 const byLesson=new Map(unit.lessons.map(l=>[l.id,{lessonId:l.id,title:l.title,wrong:0,total:0,types:new Map()}]));
 questions.forEach((question,i)=>{
  const row=byLesson.get(question?.lessonId);if(!row)return;
  row.total++;
  if(answers[i]?.correct===true)return;
  row.wrong++;
  const t=question?.type||'choice';row.types.set(t,(row.types.get(t)||0)+1);
 });
 return [...byLesson.values()].filter(row=>row.wrong).sort((a,b)=>b.wrong/Math.max(b.total,1)-a.wrong/Math.max(a.total,1)||b.wrong-a.wrong).slice(0,limit).map(row=>{
  const [type]=[...row.types].sort((a,b)=>b[1]-a[1])[0];
  return {lessonId:row.lessonId,title:row.title,wrong:row.wrong,total:row.total,
   skill:descriptions[type]||'Compreensão',advice:actions[type]||actions.choice};
 });
}
