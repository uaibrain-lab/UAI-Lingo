// Enredos alternativos escritos e revisáveis. Nenhuma IA ou geração dinâmica externa.
// A primeira resposta é comum aos dois percursos; o estudante decide como a conversa continua.
// 'classic' preserva literalmente o roteiro anterior e o progresso já salvo.
const v=(label,description,followups)=>({label,description,followups});
const f=(line,task,tip,example,focus)=>({line,task,tip,example,focus});
export const alternatePaths={
 'greet-a1':v('Alguém precisa de ajuda','A recepcionista também procura uma sala.',[
  f('Thank you! I am new here, too. Do you know where room five is?','Diga que não sabe ou indique um caminho simples.','Use I do not know ou Go straight.','I am sorry, I do not know. We can ask the teacher.',['sorry','know','ask']),
  f('Good idea! Shall we go together?','Aceite ou recuse educadamente.','Use Yes, let us ou Sorry, I cannot.','Yes, let us go together.',['yes','together'])
 ]),
 'coffee-a1':v('Pedido indisponível','A cafeteria não tem sua primeira escolha.',[
  f('Sorry, we do not have tea today. Would you like juice instead?','Escolha outra bebida e pergunte o preço.','Try Yes, please. How much is…?','Yes, orange juice, please. How much is it?',['juice','please','how much']),
  f('It is four dollars. Anything else?','Finalize com educação.','Use That is all e Thank you.','That is all, thank you!',['all','thank'])
 ]),
 'travel-a2':v('Atraso adicional','O transporte sofre uma nova mudança.',[
  f('Unfortunately, the four o’clock train is delayed by thirty minutes.','Confirme o atraso e peça uma alternativa.','Use Is there a bus…?','I understand. Is there a bus that leaves earlier?',['bus','earlier']),
  f('There is a bus at four fifteen, but it costs more.','Escolha um transporte e justifique.','Try I will take… because…','I will take the bus because I need to arrive before five.',['bus','because'])
 ]),
 'invitation-a2':v('Conflito de horário','O amigo só pode ir mais tarde.',[
  f('Actually, the museum opens late on Saturday. Could we meet in the afternoon?','Combine um horário da tarde.','Use Could we meet at…?','Sure! Could we meet at two in the afternoon?',['two','afternoon']),
  f('Two is great. Would you prefer the museum café or the entrance?','Escolha um local e confirme o encontro.','Try Let us meet at…','Let us meet at the entrance at two.',['entrance','meet'])
 ]),
 'work-b1':v('Mudança de prioridade','O líder muda o prazo do trabalho.',[
  f('The manager now needs a short summary by noon. What can we do?','Adapte o plano e delegue uma tarefa.','First…, while you…','I can prepare the summary while you review the key figures.',['summary','figures']),
  f('What if we cannot finish the full presentation today?','Proponha um plano alternativo realista.','We could…, then…','We could send the summary today and finish the slides tomorrow.',['summary','tomorrow'])
 ]),
 'story-b1':v('Dúvida sobre a história','Um amigo pede mais informações.',[
  f('Wait, I heard the trains were running normally. Are you sure about the delay?','Esclareça o mal-entendido usando uma sequência temporal.','Use First… and then…','The trains were fine, but my bus broke down before I reached the station.',['but','bus']),
  f('I see. What did you learn from the experience?','Explique o aprendizado usando passado e futuro.','I learned that… so next time…','I learned to check different routes, so next time I will leave earlier.',['learned','next time'])
 ]),
 'policy-b2':v('Objeção concreta','A gestora exige um plano de acompanhamento.',[
  f('But how would new employees learn from colleagues if they rarely meet in person?','Reconheça a dificuldade e proponha uma solução específica.','Although…, we could…','Although onboarding is harder remotely, we could schedule in-person mentoring every week.',['although','mentoring']),
  f('What evidence would make you reconsider your recommendation?','Defina um critério de revisão sem defender uma posição absoluta.','If…, I would…','If retention and project quality declined, I would reconsider the balance between remote and office days.',['if','reconsider'])
 ]),
 'evidence-b2':v('Fonte pouco confiável','O apresentador cita uma pesquisa sem metodologia.',[
  f('The article does not say how many students participated. Is that a serious limitation?','Explique por que amostra e seleção importam.','A small or biased sample may…','Yes. Without knowing the sample size or how students were selected, we cannot assess how reliable the claim is.',['sample','selected']),
  f('How should a responsible headline describe the finding?','Reescreva a alegação com cautela.','Use may be associated with, not proves.','A study suggests an association between exercise and grades, but the cause remains uncertain.',['association','uncertain'])
 ]),
 'negotiation-c1':v('Impasse institucional','Uma das partes rejeita sua primeira solução.',[
  f('The board refuses to shorten the evaluation stage. Which other concessions are possible?','Formule uma alternativa que preserve a avaliação.','Consider phasing scope or postponing nonessential activities.','If evaluation must remain intact, we could phase nonessential activities and publish a revised schedule.',['evaluation','could']),
  f('Would that not merely postpone the same financial problem?','Reconheça o risco e defina uma condição transparente.','Acknowledge the trade-off and set a decision point.','It could, unless we establish a funding checkpoint and stop the second phase if the evidence is insufficient.',['unless','phase'])
 ]),
 'report-c1':v('Pressão editorial','A editora quer um título mais dramático.',[
  f('Our editor wants a dramatic headline to attract readers. Can we do that responsibly?','Proponha um título interessante sem exagerar conclusões.','Distinguish interest from certainty.','We can make the tension clear without claiming failure: the program improved access but left quality questions unresolved.',['without','but']),
  f('What supporting context should appear in the first paragraph?','Identifique limitações metodológicas e fatos prioritários.','Mention the observed results and their scope.','The introduction should identify the measured outcomes, the comparison period and the uncertainties behind the conclusion.',['outcomes','uncertainties'])
 ]),
 'ethics-c2':v('Contraexemplo moral','Uma participante apresenta um caso-limite.',[
  f('Suppose a restriction prevents immediate harm but disproportionately affects a vulnerable minority.','Explore a tensão entre resultados e equidade.','Distinguish effectiveness, distribution and legitimacy.','Even if the restriction reduces harm overall, its unequal burden demands justification, safeguards and less intrusive alternatives.',['even if','alternatives']),
  f('Can a policy remain legitimate when affected people had no voice in shaping it?','Discuta legitimidade procedimental sem simplificar o dilema.','Consider participation, transparency and accountability.','Its legitimacy is weakened if affected communities were excluded, though urgent action may still require transparent review and meaningful redress.',['though','review'])
 ]),
 'subtext-c2':v('Leitura concorrente','O grupo propõe uma interpretação oposta.',[
  f('Another reader argues that the narrator is fully sincere, despite the obvious contradictions.','Compare interpretações sem declarar certeza infundada.','Use while, nevertheless and textual evidence.','That reading is possible, although the patterned contradictions suggest that the narrator may be concealing more than they realize.',['although','contradictions']),
  f('Which passage would help us decide between the readings?','Proponha evidências textuais que possam falsificar sua hipótese.','Consider shifts in voice, perspective or chronology.','I would examine passages where other characters react to the same event and test whether those reactions undermine the narrator’s account.',['characters','narrator'])
 ])
};
export const RUBRICS={
 A1:['Minha resposta atende ao pedido?','Usei palavras claras e expressões simples?','Mantive um tom educado?'],
 A2:['Respondi com detalhes de tempo, lugar ou motivo?','Usei estruturas compatíveis com a situação?','Minha mensagem é compreensível sem contexto extra?'],
 B1:['Organizei acontecimentos ou argumentos claramente?','Justifiquei a resposta quando necessário?','Conectei ideias sem perder o fio da conversa?'],
 B2:['Respondi à objeção ou ao ponto central?','Fundamentei minha proposta com justificativas?','Distingui fatos, hipóteses e opiniões?'],
 C1:['Explicitei limites e ressalvas relevantes?','Adaptei o registro ao interlocutor?','Usei linguagem precisa para negociar ou argumentar?'],
 C2:['Considerei interpretações e pressupostos alternativos?','Preservei nuances sem transformar possibilidades em certezas?','Demonstrei precisão e adequação ao contexto?']
};
export function getConversationTurn(scenario,index,path='classic'){
 const base=scenario?.turns?.[index];if(!base)return null;
 if(index===0||path!=='alternate'||!alternatePaths[scenario.id])return base;
 const variation=alternatePaths[scenario.id].followups[index-1];return variation?{...base,...variation}:base;
}
export function validateAlternatePaths(scenarios){
 return scenarios.every(c=>{const p=alternatePaths[c.id];return Boolean(p&&p.label&&p.description&&p.followups.length===c.turns.length-1&&p.followups.every(t=>t.line.length>20&&t.task.length>15&&t.tip.length>10&&t.example.length>20&&t.focus.length>=2))});
}
export function getSelfReview(raw,turns=3){
 let parsed;try{parsed=typeof raw==='string'?JSON.parse(raw):raw;}catch{parsed=null;}
 return Array.from({length:turns},(_,i)=>Array.from({length:3},(_,j)=>parsed?.[i]?.[j]===true));
}
