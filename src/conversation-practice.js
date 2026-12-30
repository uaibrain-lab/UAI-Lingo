// Oficinas autorais de conversação. Nenhuma voz real, IA ou API paga é utilizada.
// O reconhecimento de fala é opcional, fornecido pelo navegador; não mede pronúncia.
const t=(speaker,line,task,tip,example,focus)=>({speaker,line,task,tip,example,focus});
const s=(id,level,title,setting,objective,role,turns)=>({id,level,title,setting,objective,role,turns});
export const conversations=[
 s('greet-a1','A1','Primeiro encontro','Recepção de uma escola','Cumprimentar, apresentar-se e despedir-se.','Aluno',[
  t('Recepcionista','Hello! Welcome. What is your name?','Cumprimente e diga seu nome.','Comece com Hello e use My name is…','Hello! My name is Ana. Nice to meet you.',['hello','my name','nice to meet']),
  t('Recepcionista','Nice to meet you! Where are you from?','Diga de onde você é.','Use I am from + cidade ou país.','I am from Brazil, and I live in Recife.',['from','live']),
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
 s('hotel-a1','A1','Check-in no hotel','Recepção de um hotel em Nova York','Fazer o check-in, confirmar a reserva e perguntar sobre o café da manhã.','Hóspede',[
  t('Recepcionista','Good evening! Welcome to the Hudson Hotel. Do you have a reservation?','Diga que sim e dê seu nome.','Use Yes, under the name…','Yes, I do. It’s under the name Lucas Martins.',['yes','under the name']),
  t('Recepcionista','Perfect, I have it here. Three nights, right?','Confirme e pergunte sobre o café da manhã.','Use That’s right. Is breakfast included?','That’s right. Is breakfast included?',['that’s right','breakfast']),
  t('Recepcionista','Yes, from seven to ten on the second floor. Here’s your key.','Agradeça e pergunte sobre o wi-fi.','Use Thanks! What’s the Wi-Fi password?','Thanks! What’s the Wi-Fi password, please?',['thanks','wi-fi'])
 ]),
 s('bus-a1','A1','Pegando o ônibus','Ponto de ônibus em Boston','Perguntar o ônibus certo, o preço e onde descer.','Passageiro',[
  t('Motorista','Hi there. Where are you going?','Diga aonde você quer ir.','Use I’m going to…','Hi! I’m going to the museum.',['i’m going to','museum']),
  t('Motorista','Okay, that’s this bus. It’s two dollars.','Pergunte se pode pagar com cartão.','Use Can I pay by card?','Great. Can I pay by card?',['can i pay','card']),
  t('Motorista','Sure, just tap it here. I’ll tell you when to get off.','Agradeça a ajuda do motorista.','Use Thank you so much!','Thank you so much! That’s very kind.',['thank you','kind'])
 ]),
 s('supermarket-a1','A1','No supermercado','Caixa de um supermercado','Responder ao caixa, pedir ajuda para achar um produto e pagar.','Cliente',[
  t('Caixa','Hi there! Did you find everything you were looking for?','Responda e diga que não achou um item.','Use Almost… I couldn’t find…','Almost! I couldn’t find the milk. Where is it?',['couldn’t find','where']),
  t('Caixa','Oh, it’s in aisle four, next to the eggs. Do you want me to wait?','Agradeça e diga que vai buscar rapidinho.','Use Thanks, I’ll be quick.','Thanks! I’ll be really quick.',['thanks','quick']),
  t('Caixa','No problem. That’s twelve fifty. Do you need a bag?','Responda sobre a sacola e pague.','Use No, thanks, I have one ou Yes, please.','No, thanks, I have one. Can I pay by card?',['have one','card'])
 ]),
 s('clothes-a1','A1','Comprando uma camiseta','Loja de roupas','Pedir um tamanho, uma cor e perguntar o preço.','Cliente',[
  t('Vendedora','Hi there! Can I help you?','Diga que está procurando uma camiseta.','Use I’m looking for…','Yes, please. I’m looking for a T-shirt.',['looking for','t-shirt']),
  t('Vendedora','Sure! What size are you?','Diga seu tamanho e a cor que prefere.','Use I’m a medium e Do you have it in…?','I’m a medium. Do you have it in black?',['medium','black']),
  t('Vendedora','Yes, here you go. The fitting room is over there.','Agradeça e pergunte o preço.','Use Thanks! How much is it?','Thanks! How much is it?',['thanks','how much'])
 ]),
 s('classmate-a1','A1','Um colega novo','Intervalo de um curso de inglês','Trocar contato, dizer o que faz e combinar de estudar juntos.','Estudante',[
  t('Colega','Hi, I’m Sam. Are you new in this class?','Diga seu nome e que é novo na turma.','Use Yes, I’m… It’s my first day.','Yes, I’m Lucas. It’s my first day here.',['i’m','first day']),
  t('Colega','Cool! What do you do?','Diga o que você faz.','Use I’m a student ou I work in…','I’m a student. I study in the morning and work in the afternoon.',['student','morning']),
  t('Colega','Nice. Do you want to study together on Friday?','Aceite e peça o número do colega.','Use Sure! What’s your number?','Sure! What’s your phone number?',['sure','number'])
 ]),
 s('restroom-a1','A1','Onde fica o banheiro?','Um shopping center','Pedir uma informação simples e entender a resposta.','Visitante',[
  t('Segurança','Hello. Are you okay?','Pergunte onde fica o banheiro.','Use Excuse me, where is…?','Excuse me, where is the restroom, please?',['excuse me','where']),
  t('Segurança','It’s on the second floor, next to the food court.','Repita a informação para confirmar.','Use The second floor, next to…?','The second floor, next to the food court?',['second floor','next to']),
  t('Segurança','That’s right. The elevator is on your left.','Agradeça e diga que vai até lá.','Use Thank you so much! I’ll go now.','Great, thank you so much! I’ll go there now.',['thank you','go'])
 ]),
 s('appointment-a2','A2','Marcando uma consulta','Ligação para um consultório odontológico','Marcar um horário, combinar o dia e confirmar os detalhes.','Paciente',[
  t('Recepcionista','Good morning, Bright Smile Dental. How can I help you?','Diga que quer marcar uma consulta.','Use I’d like to make an appointment…','Good morning! I’d like to make an appointment for a check-up.',['appointment','check-up']),
  t('Recepcionista','Sure. We have Tuesday at ten or Thursday at four. Which is better for you?','Escolha um horário e explique por quê.','Use Thursday works better because…','Thursday at four works better, because I’m working on Tuesday morning.',['thursday','because']),
  t('Recepcionista','Great, you’re booked for Thursday at four. Can I have your phone number?','Dê o número e confirme o horário.','Use It’s… So that’s Thursday at four, right?','It’s 555-0184. So that’s Thursday at four, right?',['thursday','right'])
 ]),
 s('weekend-story-a2','A2','Como foi o fim de semana?','Segunda de manhã, na copa do trabalho','Contar o que você fez no fim de semana, em ordem, e reagir ao relato do colega.','Colega',[
  t('Colega','Hey! How was your weekend?','Diga que foi bom e conte o que fez no sábado.','Use It was great! On Saturday, I…','It was great! On Saturday, I went to the beach with some friends.',['saturday','went']),
  t('Colega','Nice! What did you do after that?','Conte o que fez depois, usando uma palavra de sequência.','Use After that… / Then…','After that, we had dinner at a small restaurant near the beach.',['after that','had']),
  t('Colega','Sounds fun. I just stayed home and watched movies.','Reaja e pergunte sobre um filme.','Use That sounds relaxing! Did you watch anything good?','That sounds relaxing! Did you watch anything good?',['sounds','did you'])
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
 s('haircut-a2','A2','No cabeleireiro','Barbearia do bairro','Explicar como quer o corte e responder a perguntas.','Cliente',[
  t('Barbeiro','Hey, what are we doing today?','Diga que quer só aparar.','Use Just a trim, please.','Just a trim, please. Not too short.',['just a trim','not too short']),
  t('Barbeiro','Got it. Shorter on the sides?','Responda e dê um detalhe.','Use Yes, a little shorter on the sides, but…','Yes, a little shorter on the sides, but keep the top longer.',['shorter on the sides','longer']),
  t('Barbeiro','All done. What do you think?','Elogie e pergunte o preço.','Use It looks great! How much is it?','It looks great! How much is it?',['looks great','how much'])
 ]),
 s('lost-item-a2','A2','Achados e perdidos','Balcão de achados e perdidos de uma estação','Descrever um objeto perdido e deixar um contato.','Passageiro',[
  t('Atendente','Hi, how can I help you?','Diga que perdeu sua mochila.','Use I lost my… on the…','Hi, I lost my backpack on the train this morning.',['lost my backpack','train']),
  t('Atendente','Can you describe it?','Descreva cor, tamanho e o que tem dentro.','Use It’s a… with… inside.','It’s a small black backpack with a laptop inside.',['black backpack','inside']),
  t('Atendente','Nothing like that yet. Can you leave a phone number?','Dê seu número e agradeça.','Use Sure, it’s… Thanks for your help.','Sure, it’s 555-0182. Thanks for your help.',['sure','thanks for your help'])
 ]),
 s('gym-a2','A2','Matrícula na academia','Recepção de uma academia','Perguntar preços, falar de experiências e combinar uma aula experimental.','Interessado',[
  t('Recepcionista','Hi! Are you interested in joining the gym?','Diga que sim e pergunte o preço da mensalidade.','Use Yes, I’m thinking about it. How much…?','Yes, I’m thinking about it. How much is the monthly membership?',['thinking about','how much']),
  t('Recepcionista','It’s thirty-five dollars a month, and the first week is free. Have you ever done any classes?','Conte sua experiência com exercícios.','Use I’ve never… ou I used to…','I used to go running, but I’ve never done a class.',['used to','never']),
  t('Recepcionista','No worries, the beginner class is on Tuesdays at seven. Would you like to try it?','Aceite e confirme o dia.','Use Sure, that sounds good ou I’ll come on…','Sure, that sounds good. I’ll come next Tuesday.',['sounds good','tuesday'])
 ]),
 s('return-a2','A2','Trocar uma compra','Balcão de trocas de uma loja de roupas','Explicar um problema com um produto e pedir troca.','Cliente',[
  t('Atendente','Hi! What can I do for you?','Diga que quer devolver uma camiseta e explique o motivo.','Use I would like to return… e It is too…','I would like to return this T-shirt. It is too small.',['return','small']),
  t('Atendente','Do you have the receipt?','Diga que tem o recibo e pergunte se pode trocar por outro tamanho.','Use Yes, here it is e Can I exchange…?','Yes, here it is. Can I exchange it for a medium?',['receipt','exchange','medium']),
  t('Atendente','Sure, let me check. Yes, we have it in medium.','Agradeça e confirme a troca.','Use Great, thanks e I will take…','Great, thanks! I will take the medium, then.',['thanks','medium'])
 ]),
 s('neighbor-a2','A2','Uma conversa com o vizinho','Corredor do prédio','Reclamar de um barulho com educação e combinar algo.','Morador',[
  t('Vizinho','Oh, hi. Is everything okay?','Explique com educação que a música estava alta ontem à noite.','Use I am sorry to bother you, but…','I am sorry to bother you, but the music was very loud last night.',['sorry','music','loud']),
  t('Vizinho','Oh no, I did not know. It was my birthday party.','Seja gentil e peça que ele avise da próxima vez.','Use No problem e Could you tell me next time?','No problem, happy birthday! Could you tell me next time?',['problem','next time']),
  t('Vizinho','Of course. Sorry again!','Encerre a conversa de forma simpática.','Use Do not worry e Have a good day.','Do not worry about it. Have a good day!',['worry','good day'])
 ]),
 s('delivery-a2','A2','A encomenda não chegou','Ligação para o atendimento de uma loja on-line','Explicar que um pedido não chegou e resolver o problema.','Cliente',[
  t('Atendente','Thanks for calling. How can I help?','Diga que sua encomenda não chegou e dê o número do pedido.','Use My order has not arrived e The order number is…','My order has not arrived yet. The order number is four five two one.',['order','arrived','number']),
  t('Atendente','I see. It says it was delivered yesterday at noon.','Diga que não recebeu e pergunte o que você pode fazer.','Use I did not get it e What can I do?','I did not get it. What can I do about it?',['did not','what can']),
  t('Atendente','I can send a new one tomorrow. Is that okay?','Aceite e confirme o endereço de entrega.','Use That is fine e My address is…','That is fine. My address is twelve Oak Street, apartment three.',['fine','address'])
 ]),
 s('bike-rental-a2','A2','Alugando uma bicicleta','Loja de aluguel de bicicletas perto da praia','Perguntar preços e regras, e combinar a devolução.','Turista',[
  t('Atendente','Hi there! Are you looking to rent a bike today?','Diga que sim e pergunte quanto custa por dia.','Use Yes, I am e How much is it for…?','Yes, I am. How much is it for a whole day?',['how much','day']),
  t('Atendente','It is twenty dollars a day, and you have to leave a deposit.','Pergunte se o capacete está incluído e se precisa reservar.','Use Is the helmet included? e Do I have to…?','Is the helmet included? And do I have to book in advance?',['included','have to']),
  t('Atendente','The helmet is free, and you do not have to book. When are you bringing it back?','Diga que devolve antes das seis e pergunte o que acontece se atrasar.','Use I will bring it back before… e What happens if…?','I will bring it back before six. What happens if I am late?',['bring it back','what happens'])
 ]),
 s('flat-viewing-a2','A2','Visitando um apartamento','Visita a um apartamento para alugar','Fazer perguntas sobre o aluguel, as contas e as regras do prédio.','Interessado',[
  t('Proprietária','So this is the living room. The flat has two bedrooms and a small balcony.','Diga que gostou e pergunte quanto é o aluguel.','Use It is really nice e How much is the rent?','It is really nice and bright. How much is the rent?',['rent','how much']),
  t('Proprietária','It is nine hundred a month. Water is included, but electricity is not.','Pergunte se pode ter animal de estimação.','Use Are pets allowed? ou Can I have a…?','Okay. Are pets allowed? I have a small cat.',['allowed','pets']),
  t('Proprietária','A cat is fine. The flat is free from the first of next month.','Diga que está interessado e pergunte quais são os próximos passos.','Use I am interested e What do I need to do next?','I am very interested. What do I need to do next?',['interested','next'])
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
 s('doctor-b1','B1','Consulta médica','Consultório de clínica geral','Descrever sintomas, responder a perguntas e entender o tratamento.','Paciente',[
  t('Médica','So, what brings you in today?','Descreva os sintomas e desde quando.','Use I’ve had… for…','I’ve had a bad cough for about a week, and I feel tired all the time.',['i’ve had','for about a week']),
  t('Médica','Any fever? And are you taking any medication?','Responda às duas perguntas.','Use I had a fever… but… e I’m not taking…','I had a fever two days ago, but not anymore. I’m not taking anything.',['fever','not taking']),
  t('Médica','It looks like a viral infection. Rest, drink lots of fluids and come back if it gets worse.','Confirme e pergunte sobre o trabalho.','Use So, should I… ? Can I…?','Okay, so rest and fluids. Can I go back to work tomorrow?',['rest','go back to work'])
 ]),
 s('car-rental-b1','B1','Alugando um carro','Balcão de locadora no aeroporto','Alugar um carro, entender o seguro e as regras.','Cliente',[
  t('Atendente','Hi! Do you have a reservation with us?','Diga que sim e confirme o tipo de carro.','Use Yes, I booked a… for…','Yes, I booked a compact car for five days.',['booked','five days']),
  t('Atendente','Great. Would you like to add full insurance? It’s fifteen dollars a day.','Pergunte o que o seguro cobre.','Use What exactly does it cover?','What exactly does it cover?',['what exactly','cover']),
  t('Atendente','Scratches, accidents and theft. Without it, you’d pay the first thousand dollars.','Decida e justifique.','Use I think I’ll take it, since…','I think I’ll take it, since I don’t know the roads here.',['i’ll take it','since'])
 ]),
 s('refund-b1','B1','Pedindo reembolso','Balcão de uma loja de eletrônicos','Explicar um defeito, escolher entre troca e reembolso e insistir com educação.','Cliente',[
  t('Atendente','Hi, how can I help you today?','Explique que o produto veio com defeito.','Use I bought… and it stopped working.','Hi, I bought these headphones last week and the left side stopped working.',['bought','stopped working']),
  t('Atendente','I’m sorry about that. Do you have the receipt with you?','Responda e diga o que prefere: troca ou reembolso.','Use I’d rather… ou I’d prefer…','Yes, here it is. I’d rather get a refund than a replacement.',['receipt','refund']),
  t('Atendente','Normally we only offer store credit after seven days.','Insista educadamente lembrando o defeito.','Use I understand, but… ou It was faulty from the start.','I understand, but they were faulty from the start, so I’d really appreciate a refund.',['understand','faulty'])
 ]),
 s('trip-plan-b1','B1','Planejando uma viagem','Conversa com uma amiga','Dar opinião, comparar opções e chegar a um acordo.','Amigo',[
  t('Amiga','So, where should we go for the long weekend? The beach or the mountains?','Dê sua preferência e explique por quê.','Use I’d rather… because…','I’d rather go to the mountains, because the beach will be really crowded.',['rather','because']),
  t('Amiga','Fair enough, but it’s going to be cold up there, isn’t it?','Concorde em parte e sugira uma solução.','Use That’s true, but we could…','That’s true, but we could book a place with a fireplace and bring warm clothes.',['true','could']),
  t('Amiga','Okay, you’ve convinced me. Who’s going to book it?','Ofereça-se para reservar e diga quando.','Use I’ll… tonight ou I can take care of it.','I’ll book it tonight and send you the link so you can check it.',['book','tonight'])
 ]),
 s('lost-luggage-b1','B1','Mala extraviada','Balcão de bagagem do aeroporto','Explicar que a mala não chegou, descrevê-la e combinar a entrega.','Passageiro',[
  t('Atendente','Good afternoon. How can I help you?','Explique que sua mala não apareceu na esteira.','Use My suitcase didn’t come out…','Hi, my suitcase didn’t come out on the belt. I was on the flight from Lisbon.',['suitcase','flight']),
  t('Atendente','I’m sorry to hear that. Could you describe it for me?','Descreva a mala com pelo menos dois detalhes.','Use It’s a… with… on it.','It’s a medium-sized blue suitcase with a yellow ribbon on the handle.',['blue','ribbon','handle']),
  t('Atendente','Thank you. It’s probably still in Lisbon. We can deliver it to your hotel tomorrow.','Aceite e pergunte o que fazer se precisar de coisas hoje.','Use That would be great. What if I need…?','That would be great. What if I need to buy some clothes tonight? Will you cover it?',['great','what if','cover'])
 ]),
 s('flatmate-b1','B1','Dividindo as tarefas','Cozinha de um apartamento compartilhado','Reclamar de um problema da casa e propor uma divisão justa.','Morador',[
  t('Colega de casa','Hey, you wanted to talk about something?','Diga com calma que a cozinha anda sempre suja.','Use I’ve noticed that… lately.','Yeah, I’ve noticed that the kitchen has been quite messy lately.',['noticed','lately']),
  t('Colega de casa','Oh, sorry. I’ve been really busy with work this month.','Mostre que entende e proponha uma escala de tarefas.','Use I get it, but maybe we could…','I get it, but maybe we could make a cleaning rota so it’s fair for everyone.',['get it','could','rota']),
  t('Colega de casa','That sounds fair. How would we split it?','Proponha uma divisão concreta.','Use How about if I… and you…?','How about if I do the kitchen on Mondays and you do it on Thursdays?',['how about','mondays'])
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
 s('interview-b2','B2','Entrevista de emprego','Entrevista por vídeo','Falar de experiências, pontos fracos e expectativas.','Candidato',[
  t('Recrutadora','Tell me about a project you’re proud of.','Descreva um projeto e o resultado.','Use I led… which resulted in…','I led a small team that redesigned our app, which resulted in twenty percent more users.',['i led','resulted in']),
  t('Recrutadora','What would you say is your biggest weakness?','Admita uma fraqueza e o que faz para melhorar.','Use I tend to… so I’ve started…','I tend to take on too much, so I’ve started planning my weeks more carefully.',['i tend to','i’ve started']),
  t('Recrutadora','Do you have any questions for us?','Faça uma pergunta relevante.','Use I was wondering…','I was wondering how you measure success in this role in the first six months.',['i was wondering','success'])
 ]),
 s('noise-b2','B2','Barulho do vizinho','Porta do apartamento vizinho','Reclamar de barulho com firmeza e buscar um acordo.','Morador',[
  t('Vizinho','Oh, hi. Is everything okay?','Explique o problema com calma.','Use I don’t want to be a pain, but…','I don’t want to be a pain, but the music was really loud last night until two.',['i don’t want to be a pain','until two']),
  t('Vizinho','Oh, sorry, I didn’t realize it was that loud.','Explique o impacto.','Use The thing is, I have to… early.','The thing is, I have to get up at six for work.',['the thing is','get up at six']),
  t('Vizinho','I get it. I’ll keep it down after ten on weeknights.','Aceite e reforce o acordo.','Use That would be great. And if…, just…','That would be great, thanks. And if you’re having a party, just give me a heads-up.',['that would be great','heads-up'])
 ]),
 s('team-meeting-b2','B2','Dividindo tarefas numa reunião','Reunião de equipe com a gerente','Aceitar uma tarefa com condições, propor alternativas e pedir apoio específico.','Analista',[
  t('Gerente','We’re behind schedule on the launch. Can you take on the user testing?','Aceite com uma condição sobre o prazo.','Use I can, as long as…','I can, as long as we push the report back a few days.',['as long as','push']),
  t('Gerente','That might be tricky. The client is expecting the report on Friday.','Proponha uma alternativa concreta.','Use What if…? ou How about…?','What if I send a short summary on Friday and the full report on Tuesday?',['what if','summary']),
  t('Gerente','That could work. Who would you need help from?','Peça apoio de forma específica.','Use I’d need… to help with…','I’d need Sam to help with recruiting participants, just for two days.',['i’d need','help with'])
 ]),
 s('salary-b2','B2','Negociando o salário','Ligação com a recrutadora depois da oferta','Agradecer a oferta, contrapropor com argumentos e negociar outros benefícios.','Candidato',[
  t('Recrutadora','Hi! I’m calling to let you know we’d like to offer you the position.','Agradeça e mostre interesse antes de negociar.','Use That’s great news… I’m really excited about…','That’s great news, thank you! I’m really excited about joining the team.',['great news','excited']),
  t('Recrutadora','The starting salary would be forty-five thousand a year. How does that sound?','Contraproponha com um argumento concreto.','Use I was hoping for… given my…','I was hoping for something closer to fifty, given my experience with data analysis.',['hoping for','given']),
  t('Recrutadora','I’m afraid that’s above our budget for this role.','Proponha outra forma de chegar a um acordo.','Use Would you be open to…?','I understand. Would you be open to an extra week of holiday or a review after six months?',['would you be open','review'])
 ]),
 s('mechanic-b2','B2','Um orçamento alto demais','Oficina mecânica','Questionar um orçamento, pedir explicações e negociar o que é urgente.','Cliente',[
  t('Mecânico','So, we’ve had a look at your car. The repair will come to about eight hundred pounds.','Mostre surpresa e peça que expliquem o valor.','Use That’s a lot more than… Could you break it down?','That’s a lot more than I expected. Could you break it down for me?',['more than','break it down']),
  t('Mecânico','Sure. The brakes need replacing, and the air conditioning isn’t working properly either.','Pergunte o que é urgente e o que pode esperar.','Use Which of these is urgent…?','Which of these is urgent? The air conditioning can probably wait until summer.',['urgent','wait']),
  t('Mecânico','The brakes are a safety issue, so I wouldn’t put those off.','Concorde e peça confirmação por escrito.','Use Fair enough… Could you send me…?','Fair enough, let’s do the brakes now. Could you send me the quote in writing?',['fair enough','in writing'])
 ]),
 s('group-project-b2','B2','Conflito no trabalho em grupo','Chamada de vídeo com colegas de faculdade','Apontar um problema sem acusar, ouvir o outro lado e redistribuir tarefas.','Estudante',[
  t('Colega','So, where are we with the presentation? The deadline’s on Monday.','Aponte com tato que uma parte ainda não foi feita.','Use I’ve noticed that… hasn’t been…','I’ve noticed that the research section hasn’t been started yet, and I’m a bit worried.',['noticed','worried']),
  t('Colega','Yeah, that’s my part. Sorry, I’ve had a really rough week.','Mostre empatia e proponha ajuda concreta.','Use I totally get it. Why don’t we…?','I totally get it. Why don’t we split your section so it’s less work for you?',['get it','split']),
  t('Colega','That would really help. How do you want to divide it?','Proponha uma divisão clara com prazos.','Use How about if I… and you… by…?','How about if I find the sources and you write the summary by Saturday night?',['how about','by saturday'])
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
 s('qa-talk-c1','C1','Perguntas depois da palestra','Sessão de perguntas numa conferência','Fazer uma pergunta crítica com cortesia e reagir à resposta.','Participante',[
  t('Palestrante','Thank you. Are there any questions?','Elogie e faça uma pergunta crítica.','Use Thanks for a fascinating talk. I was wondering whether…','Thanks for a fascinating talk. I was wondering whether your results would hold for smaller companies.',['fascinating talk','i was wondering whether']),
  t('Palestrante','That’s a great question. Our sample was mostly large firms, so I can’t say for sure.','Peça um esclarecimento sobre os dados.','Use Would you expect… given that…?','Would you expect a different pattern, given that small firms have fewer resources?',['would you expect','given that']),
  t('Palestrante','Possibly. It’s definitely something we’d like to look into.','Agradeça e sugira uma ideia.','Use Thanks. It might be worth…','Thanks. It might be worth partnering with a local business association for that.',['it might be worth','thanks'])
 ]),
 s('deadline-c1','C1','Pedindo mais prazo ao cliente','Chamada com um cliente','Pedir prorrogação, explicar o motivo e oferecer garantias.','Gerente de projeto',[
  t('Cliente','So, are we still on track for Friday?','Antecipe o problema com transparência.','Use I wanted to flag that…','I wanted to flag that we’ve hit an issue with the payment integration.',['i wanted to flag','issue']),
  t('Cliente','How serious is it, honestly?','Explique o impacto e peça mais prazo.','Use It’s not critical, but we’d need… to…','It’s not critical, but we’d need another week to test it properly.',['not critical','another week']),
  t('Cliente','A week is a lot. What can you guarantee?','Ofereça algo concreto.','Use What I can commit to is…','What I can commit to is a working demo by Friday and daily updates until launch.',['what i can commit to','daily updates'])
 ]),
 s('conference-call-c1','C1','Corrigindo um mal-entendido numa videochamada','Videochamada com um cliente','Corrigir uma interpretação errada com tato, reconhecer a ambiguidade e negociar uma solução.','Gerente de contas',[
  t('Cliente','So, just to confirm, you’re saying the price includes on-site support?','Corrija o mal-entendido com tato.','Use Not quite… what I meant was…','Not quite, I’m afraid. What I meant was that remote support is included.',['not quite','what i meant']),
  t('Cliente','Oh. That’s not what we understood from your proposal.','Reconheça a ambiguidade sem assumir toda a culpa.','Use I can see how… ou I take your point.','I can see how that could have been misread. Let me clarify it in writing.',['i can see how','clarify']),
  t('Cliente','We’d still need someone here for the first month.','Ofereça uma solução negociável.','Use We could look into… ou on the understanding that…','We could look into a one-month on-site package, on the understanding that it’s priced separately.',['look into','understanding'])
 ]),
 s('landlord-c1','C1','Disputa sobre o depósito do aluguel','Ligação com o proprietário depois da mudança','Contestar descontos indevidos com firmeza, citar provas e propor uma saída sem escalar o conflito.','Ex-inquilino',[
  t('Proprietário','I’ve gone through the flat, and I’m afraid I’ll be keeping three hundred pounds of your deposit.','Mostre que discorda e peça a justificativa com calma.','Use I have to say I’m surprised… Could you talk me through…?','I have to say I’m surprised. Could you talk me through what the deductions are for?',['surprised','talk me through']),
  t('Proprietário','Mainly the carpet in the bedroom. There’s a large stain that wasn’t there before.','Cite a prova que você tem a seu favor.','Use With all due respect… the inventory… shows…','With all due respect, the inventory we signed shows that stain was already there when I moved in.',['with all due respect','inventory']),
  t('Proprietário','Well, I don’t remember it being that bad.','Proponha uma solução e mencione o próximo passo sem ameaçar.','Use I’d rather we sorted this out between us, but otherwise…','I’d rather we sorted this out between us, but otherwise I’ll have to take it to the deposit scheme.',['sorted this out','otherwise'])
 ]),
 s('feedback-c1','C1','Dando um retorno difícil a um colega','Conversa individual no escritório','Dar uma crítica construtiva com tato, apoiar com exemplos e combinar mudanças concretas.','Coordenador',[
  t('Colega','You wanted a quick word? Is everything all right?','Abra a conversa com tato, sem rodeios demais.','Use I wanted to touch base about… nothing serious, but…','Yes, I wanted to touch base about the client reports. It’s nothing serious, but I think it’s worth discussing.',['touch base','worth discussing']),
  t('Colega','Oh. Was there a problem with them?','Dê um exemplo concreto e equilibre com um elogio.','Use Your analysis is…, but…','Your analysis is really sharp, but the last two reports went out with figures that hadn’t been double-checked.',['analysis','double-checked']),
  t('Colega','I’ve been under a lot of pressure, to be honest.','Reconheça a pressão e combine uma mudança prática.','Use That’s completely understandable. Going forward, how about…?','That’s completely understandable. Going forward, how about we build in a day for a second check before anything goes out?',['understandable','going forward'])
 ]),
 s('podcast-c1','C1','Entrevista num podcast','Gravação de um podcast sobre carreira','Contar uma trajetória com nuance, admitir erros e tirar uma lição sem soar ensaiado.','Convidado',[
  t('Apresentadora','So, you started out in engineering and ended up in design. What happened?','Resuma a mudança de rumo de forma envolvente.','Use It wasn’t so much… as…','It wasn’t so much a sudden change as a gradual realisation that I cared more about people than machines.',['wasn’t so much','realisation']),
  t('Apresentadora','Was there a moment when you thought you’d made a mistake?','Admita uma dificuldade real com honestidade.','Use Looking back… there were times when…','Looking back, there were times when I seriously doubted myself, especially during my first year as a junior.',['looking back','doubted']),
  t('Apresentadora','What would you say to someone thinking about making a similar move?','Dê um conselho com nuance, sem frase feita.','Use I’d say it’s worth… as long as…','I’d say it’s worth taking the leap, as long as you’re realistic about starting again near the bottom.',['worth','as long as'])
 ]),
 s('retirement-toast-c2','C2','Um discurso improvisado de despedida','Festa de aposentadoria de uma colega','Improvisar um discurso caloroso e espirituoso, com uma história concreta e um fecho que emocione sem exagero.','Colega',[
  t('Anfitrião','And now, I believe a few words from someone who’s worked with Margaret for fifteen years?','Aceite o convite com humor autodepreciativo.','Use I wasn’t expecting… so… bear with me…','I wasn’t expecting to be called up, so you’ll have to bear with me if I ramble.',['bear with me','ramble']),
  t('Convidado','Go on, tell them about the printer!','Conte uma história concreta que revele quem ela é.','Use What you need to know about Margaret is that…','What you need to know about Margaret is that when the printer broke the night before a deadline, she drove forty miles to borrow one rather than let us miss it.',['what you need to know','rather than']),
  t('Anfitrião','That’s so typical of her. Anything you’d like to wish her?','Feche com um desejo sincero, sem pieguice.','Use So, Margaret, here’s to…','So, Margaret, here’s to long lunches, no alarm clocks and finally having time for everything you kept putting off for us.',['here’s to','putting off'])
 ]),
 s('editor-c2','C2','Defendendo escolhas de estilo diante da editora','Reunião com a editora do seu livro','Defender escolhas de estilo com argumentos, ceder onde faz sentido e negociar sem soar defensivo.','Autor',[
  t('Editora','I love the manuscript, but I’d cut the second chapter. It slows everything down.','Reconheça a crítica e defenda a função do capítulo.','Use I take the point about pace, but… is doing a lot of work.','I take the point about pace, but that chapter is doing a lot of work: it’s the only place we see the narrator before things fall apart.',['take the point','doing a lot of work']),
  t('Editora','Readers may not have the patience to get there, though.','Proponha um meio-termo concreto.','Use What if we kept… but tightened…?','What if we kept the chapter but tightened it by a third and moved the flashback to the end?',['what if we','tightened']),
  t('Editora','That could work. And the narrator’s swearing? Some reviewers will hate it.','Mantenha uma escolha essencial com firmeza elegante.','Use I’d rather lose a few reviewers than…','Honestly, I’d rather lose a few reviewers than make him sound like someone he isn’t.',['i’d rather','than'])
 ]),
 s('dinner-politics-c2','C2','Desviando uma discussão no jantar','Jantar de família em que o assunto esquenta','Acalmar uma discussão acalorada com tato, sem tomar partido, e redirecionar a conversa com elegância.','Anfitrião',[
  t('Tio','I’m sorry, but anyone who believes that is frankly an idiot.','Intervenha com leveza, sem humilhar ninguém.','Use I think we can all agree to… without…','I think we can all agree to disagree on this one without anyone being called an idiot.',['agree to disagree','without']),
  t('Prima','No, hang on, he can’t just say things like that and get away with it.','Valide o incômodo e proponha uma pausa.','Use You’re absolutely entitled to…, but maybe…','You’re absolutely entitled to push back, but maybe tonight isn’t the night to settle it.',['entitled to','isn’t the night']),
  t('Tio','Fine, fine. So what are we supposed to talk about, then?','Redirecione a conversa com algo que una a todos.','Use Well, since you ask… speaking of…','Well, since you ask, speaking of things we all agree on, has anyone actually tried Grandma’s new dessert?',['since you ask','speaking of'])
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
 ]),
 s('panel-c2','C2','Painel sobre cidades e calor','Painel num festival de ideias','Defender uma posição matizada e responder a um contra-argumento.','Painelista',[
  t('Moderadora','Should cities ban cars from downtown during heat waves?','Tome posição com nuance.','Use In principle, yes, but the devil is in…','In principle, yes, but the devil is in who gets left behind when the buses can’t cope.',['in principle','left behind']),
  t('Moderadora','Isn’t that an argument for doing nothing?','Recuse a falsa dicotomia.','Use Not at all; it’s an argument for…','Not at all; it’s an argument for sequencing: transit first, restrictions second.',['not at all','sequencing']),
  t('Moderadora','And who should pay for that transit?','Discuta custos com precisão.','Use Arguably, those who benefit most…','Arguably, those who benefit most from cleaner air, which is to say, everyone, through progressive funding.',['arguably','progressive'])
 ]),
 s('crisis-c2','C2','Gerenciando uma crise pública','Entrevista coletiva de uma empresa','Admitir um erro, evitar promessas vagas e responder a perguntas duras.','Porta-voz',[
  t('Jornalista','Your company leaked the data of two million customers. Why should anyone trust you?','Admita o erro sem rodeios.','Use We let our customers down, and…','We let our customers down, and there’s no way to soften that.',['let our customers down','no way to soften']),
  t('Jornalista','Was this negligence?','Responda com precisão sem especular.','Use What we know so far is… What we don’t yet know is…','What we know so far is that an old server wasn’t updated. What we don’t yet know is whether that was a one-off.',['what we know so far','what we don’t yet know']),
  t('Jornalista','What are you doing about it?','Diga ações concretas e verificáveis.','Use As of today, we have… and an independent…','As of today, we’ve notified everyone affected, and an independent audit will be published in full.',['as of today','independent audit'])
 ]),
 s('radio-debate-c2','C2','Debate ao vivo no rádio','Estúdio de uma rádio, programa ao vivo','Responder a críticas sem fugir da pergunta, dar exemplos concretos e fechar com nuance.','Convidado',[
  t('Apresentador','Your critics say your proposal would hurt small businesses. How do you respond?','Responda à crítica sem rejeitá-la de cara.','Use That’s a fair concern, but… ou I’d argue…','That’s a fair concern, but I’d argue the bigger risk to small businesses is doing nothing.',['fair concern','i’d argue']),
  t('Apresentador','But isn’t that just a way of dodging the question?','Retome o ponto com um exemplo concreto.','Use Not at all. Take… for instance.','Not at all. Take a city that phases the change in gradually, with support for small shops first, for instance.',['not at all','for instance']),
  t('Apresentador','We’re almost out of time. One sentence for our listeners?','Feche com uma frase memorável e matizada.','Use Ultimately… ou If there’s one thing…','Ultimately, the question isn’t whether we change, but whether we do it fairly.',['ultimately','whether'])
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
