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
 s('diner-a1','A1','No restaurante americano','Mesa de uma lanchonete','Pedir comida, responder a perguntas do garçom e pedir a conta.','Cliente',[
  t('Garçonete','Hi, I’m Jess, I’ll be your server. Can I get you something to drink?','Peça uma bebida.','Use Can I get… please?','Hi! Can I get an iced tea, please?',['can i get','please']),
  t('Garçonete','Sure thing. Are you ready to order?','Peça um prato e diga como quer.','Use I’ll have… with…','Yes, I’ll have the burger with fries, please.',['i’ll have','with']),
  t('Garçonete','Great choice. Anything else for you?','Diga que é só isso e peça a conta.','Try That’s it e Can we get the check?','That’s it, thanks. Can we get the check, please?',['that’s it','check'])
 ]),
 s('neighbor-a1','A1','Um vizinho novo','Corredor do prédio','Cumprimentar, apresentar-se e oferecer ajuda.','Vizinho',[
  t('Vizinha','Hi! Are you the new guy in 4B?','Confirme e diga seu nome.','Use Yes, I am e I’m…','Yes, I am! I’m Lucas. Nice to meet you.',['yes','i’m','nice to meet']),
  t('Vizinha','Nice to meet you too! I’m Karen. How do you like the building?','Diga do que você gosta.','Use I like… because…','I like it a lot. It’s quiet and close to the subway.',['i like','close to']),
  t('Vizinha','Let me know if you need anything!','Agradeça e despeça-se.','Use Thanks, that’s really nice e See you around.','Thanks, that’s really nice of you. See you around!',['thanks','see you'])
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
 s('pharmacy-a2','A2','Na farmácia','Balcão de uma farmácia nos EUA','Explicar sintomas e pedir um remédio sem receita.','Cliente',[
  t('Farmacêutico','Hi there, how can I help you?','Diga o que você sente e desde quando.','Use I have a… since…','Hi, I have a sore throat and a headache since yesterday.',['sore throat','since']),
  t('Farmacêutico','Do you have a fever or any allergies?','Responda sobre febre e alergias.','Use No fever, but… e I’m allergic to…','No fever, but I’m allergic to penicillin.',['no fever','allergic']),
  t('Farmacêutico','Okay, these lozenges should help. Take one every four hours.','Confirme a instrução e agradeça.','Repita a instrução: So, one every…','So, one every four hours. Thanks a lot!',['every four hours','thanks'])
 ]),
 s('roommate-a2','A2','Combinando com o colega de quarto','Cozinha de um apartamento dividido','Combinar tarefas da casa e resolver um pequeno problema.','Colega',[
  t('Colega','Hey, can we talk about the dishes for a sec?','Concorde em conversar e peça desculpas.','Use Sure e Sorry, I…','Sure. Sorry, I forgot to wash them last night.',['sure','sorry','forgot']),
  t('Colega','No worries. Maybe we could make a schedule?','Aceite e proponha uma divisão.','Use How about I… and you…?','Good idea. How about I do dishes on weekdays and you do weekends?',['how about','weekdays']),
  t('Colega','Deal. And what about taking out the trash?','Ofereça-se para uma tarefa.','Use I can… e every…','I can take out the trash every Tuesday and Friday.',['i can','every'])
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
 s('bank-b1','B1','Problema no banco','Atendimento por telefone','Explicar um problema com o cartão e pedir uma solução.','Cliente',[
  t('Atendente','Thanks for calling. How can I help you today?','Explique que seu cartão foi bloqueado.','Use My card was blocked e I can’t…','Hi, my card was blocked this morning and I can’t pay for anything.',['blocked','can’t']),
  t('Atendente','I see. Did you make any unusual purchases recently?','Explique o que aconteceu.','Use I bought… online / from…','Yes, I bought a plane ticket online from a foreign website.',['bought','online']),
  t('Atendente','That flagged our system. I can unlock it now. Anything else?','Peça confirmação e uma precaução.','Use Could you… e so that it doesn’t…','Could you add a travel notice so that it doesn’t happen again?',['could you','travel notice'])
 ]),
 s('complaint-b1','B1','Reclamação no hotel','Recepção de um hotel','Reclamar com educação e negociar uma solução.','Hóspede',[
  t('Recepcionista','Good evening. Is everything okay with your room?','Explique o problema com educação.','Use I’m afraid… e It’s…','I’m afraid not. The air conditioning isn’t working and it’s really hot.',['i’m afraid','isn’t working']),
  t('Recepcionista','I’m sorry about that. I can send someone up in an hour.','Explique por que uma hora é demais.','Use The thing is… e I have…','The thing is, I have an early flight and I need to sleep soon.',['the thing is','early flight']),
  t('Recepcionista','I understand. Would you like to switch rooms instead?','Aceite e peça um detalhe.','Use That would be great e Could it be…?','That would be great. Could it be a quiet one, away from the elevator?',['would be great','quiet'])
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
 s('landlord-b2','B2','Negociando o aluguel','Ligação com o proprietário','Negociar um aumento de aluguel com argumentos.','Inquilino',[
  t('Proprietário','So, as I mentioned in my email, the rent is going up by fifteen percent.','Mostre surpresa e peça a justificativa.','Use That’s quite a jump e Could you explain…?','That’s quite a jump. Could you explain what’s behind the increase?',['quite a jump','could you explain']),
  t('Proprietário','Property taxes went up, and similar places charge more now.','Argumente com fatos a seu favor.','Use I understand, but… e I’ve always…','I understand, but I’ve always paid on time and taken good care of the place.',['i understand, but','on time']),
  t('Proprietário','That’s true. What did you have in mind?','Faça uma contraproposta.','Use Would you consider… if…?','Would you consider eight percent if I signed for another two years?',['would you consider','if i signed'])
 ]),
 s('feedback-b2','B2','Dando um retorno difícil','Conversa com um colega de trabalho','Dar uma crítica construtiva sem ofender.','Colega',[
  t('Colega','So, what did you think of my presentation?','Comece pelo positivo.','Use Overall… e I really liked…','Overall, it was solid. I really liked how you opened with a real example.',['overall','i really liked']),
  t('Colega','Thanks! Was there anything you’d change?','Faça a crítica com cuidado.','Use One thing I’d suggest is… e It might…','One thing I’d suggest is cutting a few slides. It might feel a bit long.',['i’d suggest','might']),
  t('Colega','Hmm, which ones would you cut?','Seja específico e ofereça ajuda.','Use Maybe the ones about… e I’m happy to…','Maybe the ones about the budget. I’m happy to go through them with you.',['maybe the ones','go through'])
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
 s('pitch-c1','C1','Defendendo um projeto','Reunião com a diretoria','Apresentar uma proposta, responder a objeções e negociar o prazo.','Coordenador',[
  t('Diretora','You have five minutes. What’s the proposal?','Apresente a ideia e o benefício principal.','Use In a nutshell… e which would…','In a nutshell, we want to digitize our records, which would save the team hours every week.',['in a nutshell','which would']),
  t('Diretora','It sounds expensive, and we’re already over budget.','Reconheça a objeção e reduza o risco.','Use That’s a fair concern e we could start with…','That’s a fair concern. We could start with a pilot in one department to keep costs down.',['fair concern','pilot']),
  t('Diretora','And when would we see results?','Dê um prazo condicionado.','Use Assuming… we’d have…','Assuming we get the green light this month, we’d have the first data by March.',['assuming','green light'])
 ]),
 s('patient-c1','C1','Explicando um diagnóstico','Consultório médico','Explicar um diagnóstico com clareza e combinar o tratamento.','Médico',[
  t('Paciente','So, doctor, what’s going on with me?','Explique o diagnóstico em linguagem simples.','Evite jargão: What you have is…','What you have is a urinary tract infection. It’s very common and easy to treat.',['what you have is','easy to treat']),
  t('Paciente','Okay. What do I need to do?','Explique o tratamento com dose e duração.','Use You’ll take… twice a day for…','You’ll take an antibiotic twice a day for five days, even if you feel better sooner.',['twice a day','even if']),
  t('Paciente','And what if it doesn’t get better?','Dê sinais de alerta claros.','Use If you notice… come back…','If you notice a fever or back pain, come back right away or go to the ER.',['if you notice','right away'])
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
 ]),
 s('podcast-c2','C2','Um podcast sobre idiomas','Gravação de um podcast','Sustentar uma tese com nuance, conceder e matizar.','Convidado',[
  t('Apresentador','With AI translators everywhere, is learning a language still worth it?','Formule uma tese firme e matizada.','Use I’d argue that… isn’t the same as…','I’d argue that it is. Translating a language isn’t the same as living in it.',['i’d argue','isn’t the same as']),
  t('Apresentador','But surely most people will just stop bothering.','Faça uma concessão e contraponha.','Use Granted… but…','Granted, many will. But others will learn precisely because it no longer has to be useful.',['granted','precisely because']),
  t('Apresentador','So languages become a luxury?','Feche com uma ideia própria.','Use More than… it’s a way of…','More than a luxury, it’s a way of seeing the world that no machine can hand you.',['more than','a way of'])
 ]),
 s('mediation-c2','C2','Mediando um conflito','Reunião de equipe','Resumir posições, reformular sem tomar partido e propor um meio-termo.','Mediador',[
  t('Colega','This isn’t going to work. He always misses deadlines!','Resuma as duas posições com neutralidade.','Use If I’m hearing this right… while…','If I’m hearing this right, deadlines are the issue for you, while for him it’s missing information.',['if i’m hearing this right','while']),
  t('Colega','He never tells anyone anything!','Troque a generalização por fatos.','Use It sounds like… over the last…','It sounds like some updates slipped through over the last couple of weeks, is that fair?',['it sounds like','is that fair']),
  t('Colega','Fine. So what do we do?','Proponha um meio-termo verificável.','Use What if we… so that…?','What if we did a quick check-in every Monday, so that deadlines and questions are on the table?',['what if we','so that'])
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
