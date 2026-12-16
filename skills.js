// Indicadores do histórico, não estimativa de nível CEFR ou correção de pronúncia.
export const SKILL_GROUPS=[
 {id:'reading',name:'Compreensão escrita',types:['read']},
 {id:'listening',name:'Compreensão auditiva',types:['dialogue','listen']},
 {id:'writing',name:'Escrita e construção',types:['type','order']},
 {id:'vocabulary',name:'Vocabulário e associação',types:['choice','match']},
 {id:'speech',name:'Reconhecimento de palavras faladas',types:['speak']}
];
const typeToSkill=Object.fromEntries(SKILL_GROUPS.flatMap(g=>g.types.map(t=>[t,g.id])));
export function competencyStats(sessions,courseId){
 const counts=Object.fromEntries(SKILL_GROUPS.map(g=>[g.id,{...g,correct:0,total:0,percent:null}]));
 for(const session of sessions||[]){
  if(session?.courseId!==courseId||!Array.isArray(session.details))continue;
  for(const result of session.details){const skill=counts[typeToSkill[result?.type]];
   if(!skill||typeof result?.correct!=='boolean')continue;
   skill.total+=1;if(result.correct)skill.correct+=1;
  }
 }
 return SKILL_GROUPS.map(g=>({...counts[g.id],percent:counts[g.id].total?Math.round(100*counts[g.id].correct/counts[g.id].total):null}));
}
