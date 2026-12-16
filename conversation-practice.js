// Oficinas autorais de conversação. Nenhuma voz real, IA ou API paga é utilizada.
// O reconhecimento de fala é opcional, fornecido pelo navegador; não mede pronúncia.
const t=(speaker,line,task,tip,example,focus)=>({speaker,line,task,tip,example,focus});
const s=(id,level,title,setting,objective,role,turns)=>({id,level,title,setting,objective,role,turns});
export const conversations=[
 s('greet-a1','A1','Primeiro encontro','Recepção de uma escola','Cumprimentar, apresentar-se e despedir-se.','Aluno',[
  t('Recepcionista','Hello! Welcome. What is your name?','Cumprimente e diga seu nome.','Comece com Hello e use My name is…','Hello! My name is Ana. Nice to meet you.',['hello','my name','nice to meet']),
  t('Recepcionista','Nice to meet you! Where are you from?','Diga de onde você é.','Use I am from + cidade ou país.','I am from Brazil, and I live in Belo Horizonte.',['from','live']),
  t('Recepcionista','Great! See you tomorrow.','Despeça-se de forma educada.','You can say See you tomorrow or Goodbye.','Thank you! See you tomorrow. Goodbye!',['thank','see you','goodbye'])
 ]),
 s('coffee-a1','A1','Na cafeteria','Pedido no balcão','Fazer pedidos, perguntar preços e agradecer.','Cliente',[
  t('Atendente','Good morning! What would you like?','Peça uma bebida e algo para comer.','Use I would like… e please.','Good morning! I would like tea and a sandwich, please.',['would like','please']),
  t('Atendente','Of course. Anything else?','Responda à oferta e peça o preço.','You can say No, thank you. How much is it?','No, thank you. How much is it?',['no','how much','thank']),
  t('Atendente','That is seven dollars. Have a nice day!','Agradeça e encerre a conversa.','Thank you ou Have a nice day também.','Thank you! Have a nice day too.',['thank','nice day'])
 ]),
 s('travel-a2','A2','Mudança de planos','Estação de trem','Explicar um problema e reorganizar compromissos.','Passageiro',[
  t('Funcionária','Hi there. How can I help you today?','Explique que perdeu o trem e precisa de outro horário.','Use I missed my train e Is there another…?','I missed my train. Is there another train this afternoon?',['missed','another','train']),
  t('Funcionária','The next one leaves at four. Does that work for you?','Confirme o horário e pergunte de qual plataforma ele sai.','Use That works ou What platform…?','Four o’clock works for me. What platform does it leave from?',['four','platform']),
  t('Funcionária','Platform three. Please arrive ten minutes early.','Repita a instrução importante e agradeça.','Use I will arrive… e Thank you.','I will arrive ten minutes early at platform three. Thank you!',['ten minutes','platform','thank'])
 ]),
 s('invitation-a2','A2','Um convite','Planejamento com um amigo','Aceitar, negociar horários e justificar preferências.','Amigo',[
  t('Amigo','Would you like to go to the museum on Saturday?','Aceite e pergunte a que horas.','Use I would love to… e What time…?','I would love to go. What time should we meet?',['love','time']),
  t('Amigo','How about nine in the morning?','Proponha um horário alternativo e dê uma razão.','Try Could we meet at… because…','Could we meet at eleven? I have a class early in the morning.',['eleven','because','class']),
  t('Amigo','Eleven is fine. Where should we meet?','Combine um local específico.','Use Let’s meet at…','Let’s meet at the main entrance at eleven.',['meet','entrance'])
 ]),
 s('work-b1','B1','Resolvendo um problema','Trabalho em equipe','Descrever acontecimentos, sugerir medidas e negociar responsabilidades.','Integrante do time',[
  t('Colega','The presentation is tomorrow, but the slides are not ready. What happened?','Explique o problema e o que já foi feito.','Use past simple ou present perfect para situar os fatos.','We finished the research yesterday, but we have not checked the slides yet.',['yesterday','slides']),
  t('Colega','What should we do first?','Proponha duas etapas e uma prioridade.','First… Then… ou We should…','First, we should review the data. Then we can shorten the introduction.',['first','then','should']),
  t('Colega','Can you take the introduction while I check the numbers?','Aceite ou renegocie responsabilidades com justificativa.','Explain what you can do and when.','Yes, I can edit the introduction tonight. Could you send me the figures first?',['introduction','figures','tonight'])
 ]),
 s('story-b1','B1','Um relato inesperado','Conversa entre amigos','Narrar acontecimentos e explicar consequências.','Amigo',[
  t('Amiga','You were late yesterday. What happened?','Conte o que aconteceu usando passado e uma circunstância.','Try I was… when…','I was walking to the station when my bus broke down.',['was','when']),
  t('Amiga','Oh no! How did you manage?','Explique como resolveu o problema.','Use I decided to… because…','I decided to call a taxi because I could not wait for another bus.',['decided','because']),
  t('Amiga','Would you do anything differently next time?','Reflita sobre uma decisão alternativa.','Next time, I will… ou I would…','Next time, I will leave earlier and check the timetable.',['next time','earlier'])
 ]),
 s('policy-b2','B2','Debate de trabalho','Reunião sobre trabalho remoto','Defender um ponto de vista e considerar uma objeção.','Funcionário',[
  t('Gestora','We are considering requiring everyone to return to the office. What do you think?','Apresente sua posição e uma razão verificável.','I believe… because… ou One benefit is…','I believe a hybrid policy would be more effective because it supports focused work and collaboration.',['because','hybrid']),
  t('Gestora','Some colleagues argue that remote work reduces teamwork.','Reconheça a preocupação sem abandonar sua proposta.','I understand the concern; however…','I understand the concern; however, scheduled team meetings can protect collaboration.',['however','team']),
  t('Gestora','How could we tell whether the policy is successful?','Sugira um critério mensurável e uma revisão futura.','We could compare… and review…','We could compare project deadlines and staff feedback, then review the results after three months.',['compare','review'])
 ]),
 s('evidence-b2','B2','Notícia controversa','Entrevista de rádio','Avaliar evidências e distinguir correlação de causa.','Convidado',[
  t('Apresentador','A headline says that students who exercise get better grades. Does that prove exercise causes success?','Explique a diferença entre correlação e causalidade.','The study shows an association, but…','The study suggests a correlation, but it does not prove that exercise causes higher grades.',['correlation','prove']),
  t('Apresentador','What else might explain the result?','Apresente uma explicação alternativa plausível.','Consider sleep, resources or other factors.','Students who sleep well may be more likely to exercise and to perform well academically.',['sleep','students']),
  t('Apresentador','What evidence would strengthen the claim?','Proponha uma forma de investigação melhor.','A controlled study or comparisons over time…','A controlled longitudinal study could help account for prior grades and other variables.',['study','control'])
 ]),
 s('negotiation-c1','C1','Negociação diplomática','Comitê acadêmico','Negociar concessões preservando nuances e objetivos.','Representante',[
  t('Coordenadora','We need to reduce the project budget by twenty percent. Can your team still deliver?','Reconheça a restrição e delimite condições.','We may be able to…, provided that…','We could potentially deliver the core outcomes, provided that the reporting scope is narrowed.',['provided','scope']),
  t('Coordenadora','That sounds like you want to drop the evaluation stage.','Corrija a interpretação sem confrontar a pessoa.','To clarify…, I was not suggesting…','To clarify, I was not suggesting we abandon evaluation, only that we prioritize its most informative measures.',['clarify','evaluation']),
  t('Coordenadora','What compromise would you propose?','Proponha uma solução equilibrada e uma condição de revisão.','One workable compromise would be…','One workable compromise would be a shorter pilot, followed by a review before wider implementation.',['compromise','review'])
 ]),
 s('report-c1','C1','Uma reportagem ambígua','Discussão editorial','Distinguir fato, inferência e enquadramento.','Editor',[
  t('Jornalista','The article says the program failed, but the data show mixed results. What concerns you?','Identifique um problema de enquadramento ou precisão.','The headline appears to… although…','The headline appears to overstate the evidence, although several outcomes did improve.',['headline','evidence']),
  t('Jornalista','Should we remove the critical comments?','Defenda a inclusão de visões diferentes com contexto.','Rather than…, we should…','Rather than removing criticism, we should contextualize it and identify which claims the data support.',['rather than','context']),
  t('Jornalista','How would you rewrite the conclusion?','Produza uma conclusão cautelosa e equilibrada.','Overall…, while…','Overall, the results are mixed: the program improved access while leaving important quality concerns unresolved.',['while','mixed'])
 ]),
 s('ethics-c2','C2','Uma escolha ética difícil','Debate público','Analisar pressupostos, consequências e tensões entre valores.','Debatedor',[
  t('Moderadora','Some say individual freedom should always outweigh collective safety. Is that a defensible absolute?','Questione o absoluto sem negar o valor da liberdade.','Distinguish a principle from an unlimited rule.','Freedom is a fundamental consideration, but treating it as absolute obscures cases in which choices impose serious risks on others.',['freedom','but']),
  t('Moderadora','Would that not let authorities justify almost any restriction?','Reconheça o risco e proponha limites verificáveis.','Use proportionality, oversight, evidence or duration.','That risk is real, which is why restrictions should be proportionate, evidence-based and subject to independent oversight.',['risk','oversight']),
  t('Moderadora','Can you reconcile these positions in one principle?','Sintetize as duas visões com uma condição.','A workable principle is… insofar as…','A workable principle protects autonomy unless a clearly evidenced and proportionate measure is needed to prevent substantial harm.',['unless','evidence'])
 ]),
 s('subtext-c2','C2','O que ficou implícito','Discussão literária','Interpretar ironia, subtexto e narrador pouco confiável.','Crítico',[
  t('Leitora','The narrator calls the meeting a triumph, yet everyone leaves angry. How do you read that?','Interprete a possível ironia distinguindo palavra e situação.','The contrast between… suggests…','The contrast between the narrator’s praise and the participants’ anger suggests deliberate irony.',['contrast','irony']),
  t('Leitora','Could the narrator simply be mistaken rather than deceptive?','Avalie pelo menos duas interpretações plausíveis.','While… it is also possible that…','While the narrator may be self-deceived, the exaggerated enthusiasm could also be calculated to conceal failure.',['while','could']),
  t('Leitora','What would make your interpretation more convincing?','Indique uma evidência textual concreta que procuraria.','Look for repeated contradictions or a change in perspective.','I would look for recurring contradictions between the narrator’s claims and the actions of other characters.',['contradictions','narrator'])
 ])
];
export const conversationLevels=['A1','A2','B1','B2','C1','C2'];
export function findConversation(id){return conversations.find(x=>x.id===id)||null;}
export function cleanConversation(raw,count){
 let data;try{data=typeof raw==='string'?JSON.parse(raw):raw;}catch{return Array(count).fill('');}
 if(!Array.isArray(data))return Array(count).fill('');
 return Array.from({length:count},(_,i)=>typeof data[i]==='string'?data[i].slice(0,1000):'');
}
export function normalizeConversationText(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9']+/g,' ').trim();}
export function reflection(turn,response){
 const value=' '+normalizeConversationText(response)+' ';
 const noticed=turn.focus.filter(f=>value.includes(' '+normalizeConversationText(f)+' '));
 return {noticed,other:turn.focus.filter(f=>!noticed.includes(f)),example:turn.example,
  note:'São apenas pistas de vocabulário no texto. Não avaliamos correção gramatical, fluência ou pronúncia automaticamente.'};
}
export function validateConversations(list=conversations){
 const ids=new Set();return list.length>=12&&list.every(c=>{
 if(ids.has(c.id)||!conversationLevels.includes(c.level)||c.turns.length!==3)return false;ids.add(c.id);
 return c.turns.every(t=>t.line.length>=20&&t.task.length>15&&t.example.length>20&&t.focus.length>=2&&t.tip.length>10);
 });
}
