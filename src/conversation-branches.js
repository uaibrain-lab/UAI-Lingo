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
 'appointment-a2':v('Horário ocupado','O horário escolhido acabou de ser reservado.',[
  f('Oh, I’m sorry, Thursday at four was just taken. Is Friday morning okay?','Pergunte por um horário específico na sexta.','Use Do you have anything at…?','No problem. Do you have anything at nine on Friday?',['friday','nine']),
  f('Yes, Friday at nine is free. Shall I book it?','Aceite e peça uma mensagem de lembrete.','Try Yes, please. Could you send me a reminder?','Yes, please. Could you send me a reminder by text?',['yes','reminder'])
 ]),
 'weekend-story-a2':v('Fim de semana em casa','Você não saiu no fim de semana.',[
  f('Really? You didn’t go anywhere?','Diga que ficou em casa e conte o que fez.','Use No, I stayed home and…','No, I stayed home and cooked a big lunch for my family.',['stayed home','cooked']),
  f('That sounds nice. What did you make?','Diga o que cozinhou e se ficou bom.','Try I made… It was…','I made lasagna. It was delicious, but it took hours!',['made','was'])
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
 ]),
 'diner-a1':v('O prato acabou','A cozinha não tem mais o que você pediu.',[
  f('Oh, I’m so sorry, we’re out of burgers today. Would you like the chicken sandwich instead?','Aceite a troca ou escolha outra coisa.','Use Sure, that’s fine ou What else do you have?','Sure, the chicken sandwich is fine, thanks.',['sure','fine']),
  f('Okay! Would you like fries or a salad with that?','Escolha o acompanhamento.','Use Fries, please ou A salad, please.','A salad, please. And could I get some water too?',['salad','water'])
 ]),
 'neighbor-a1':v('Pedido de favor','A vizinha precisa de ajuda com uma caixa.',[
  f('Actually, could you help me with this box? It’s really heavy.','Aceite ajudar a vizinha.','Use Sure, no problem.','Sure, no problem. Where do you want it?',['sure','no problem']),
  f('Just inside the door, thanks so much!','Responda ao agradecimento.','Use You’re welcome ou Anytime.','You’re welcome! Anytime.',['welcome','anytime'])
 ]),
 'pharmacy-a2':v('Precisa de médico','O farmacêutico recomenda ver um médico.',[
  f('Honestly, if it lasts more than three days, you should see a doctor.','Pergunte onde há atendimento rápido.','Use Is there a… near here?','Okay. Is there an urgent care near here?',['urgent care','near here']),
  f('Yes, two blocks down on Main Street. It opens at eight.','Confirme o lugar e o horário.','Use So, it’s on… and opens at…','Got it, two blocks down, and it opens at eight. Thanks!',['two blocks','eight'])
 ]),
 'roommate-a2':v('Mais uma questão','O colega também quer falar sobre visitas.',[
  f('Also, my sister is staying here this weekend. Is that okay with you?','Aceite e faça uma pergunta.','Use Sure, no problem. How long…?','Sure, no problem. How long is she staying?',['no problem','how long']),
  f('Just two nights. She’ll sleep on the couch.','Responda com simpatia.','Use That’s fine e Let me know if…','That’s fine. Let me know if she needs anything.',['that’s fine','let me know'])
 ]),
 'bank-b1':v('Compra suspeita','A compra não foi sua.',[
  f('Actually, I also see a charge from a store in Texas. Was that you?','Diga que não foi você.','Use No, that wasn’t me e I’ve never…','No, that wasn’t me. I’ve never been to Texas.',['wasn’t me','never']),
  f('Okay, I’ll cancel that card and send you a new one.','Pergunte o prazo e o reembolso.','Use How long will it take? e Will I get…?','How long will it take, and will I get the money back?',['how long','money back'])
 ]),
 'complaint-b1':v('Hotel lotado','Não há outro quarto livre.',[
  f('Unfortunately, we’re fully booked tonight. I can offer you a fan and a discount.','Negocie uma compensação melhor.','Use I appreciate it, but… e Would it be possible…?','I appreciate it, but would it be possible to get free breakfast too?',['appreciate','would it be possible']),
  f('Sure, I can add breakfast for both mornings.','Aceite e agradeça.','Use That works e Thanks for…','That works. Thanks for sorting it out.',['that works','thanks for'])
 ]),
 'landlord-b2':v('Proprietário inflexível','Ele não aceita negociar.',[
  f('I’m sorry, but fifteen is the number. Take it or leave it.','Peça tempo e mostre que tem opções.','Use I’ll need some time e I’m looking at…','I’ll need some time to think. I’m also looking at other options.',['some time','other options']),
  f('Fine, but I need an answer by Friday.','Confirme o prazo com firmeza.','Use You’ll have… by…','Understood. You’ll have my answer by Friday.',['answer','by friday'])
 ]),
 'feedback-b2':v('Colega na defensiva','O colega não gosta da crítica.',[
  f('Honestly, I think it needed all those slides.','Reconheça o ponto e mantenha a sugestão.','Use I get that, but… e from the audience’s side…','I get that, but from the audience’s side it was a lot of information.',['i get that','audience']),
  f('Maybe. I’ll think about it.','Encerre de forma positiva.','Use Sure e Either way…','Sure. Either way, the main message came across really well.',['either way','came across'])
 ]),
 'pitch-c1':v('Corte de verba','A diretora oferece metade da verba.',[
  f('I can only approve half of what you’re asking for.','Negocie o escopo sem perder o essencial.','Use If that’s the case… we’d need to…','If that’s the case, we’d need to narrow the scope and focus on the archive first.',['if that’s the case','narrow the scope']),
  f('That sounds reasonable. Send me a revised plan.','Comprometa-se com um prazo.','Use I’ll have it… by…','Absolutely. I’ll have a revised plan on your desk by Monday.',['revised plan','by monday'])
 ]),
 'patient-c1':v('Paciente preocupado','O paciente tem medo de antibióticos.',[
  f('I’d rather not take antibiotics. Can’t I just wait it out?','Respeite a preocupação e explique o risco.','Use I understand… but in this case…','I understand your concern, but in this case waiting could let it spread to your kidneys.',['understand your concern','in this case']),
  f('Oh. I didn’t know that. Okay, I’ll take them.','Reforce a adesão e ofereça apoio.','Use That’s a good call e Feel free to…','That’s a good call. Feel free to call us if you have any side effects.',['good call','feel free'])
 ]),
 'podcast-c2':v('Pergunta provocativa','O apresentador força uma resposta simples.',[
  f('Come on, yes or no: will translators make teachers obsolete?','Recuse a simplificação com elegância.','Use I’m not sure that’s… e It depends on…','I’m not sure that’s a yes-or-no question. It depends on what we think teachers are for.',['not sure','it depends on']),
  f('Fair enough. What are they for, then?','Dê sua visão com precisão.','Use If anything… e the point is…','If anything, the point is to keep people talking to each other, not to replace that.',['if anything','the point is'])
 ]),
 'mediation-c2':v('Ultimato','Um dos lados ameaça sair do projeto.',[
  f('Honestly, if nothing changes, I’m off this project.','Valide a frustração sem ceder ao ultimato.','Use I hear you, and… before we…','I hear you, and that’s a serious concern. Before we go there, can we try this for two weeks?',['i hear you','before we']),
  f('Two weeks. And then we review it.','Feche o acordo com clareza.','Use Agreed e Let’s put it in writing…','Agreed. Let’s put it in writing and review it together on the 15th.',['agreed','in writing'])
 ]),
 'hotel-a1':v('Quarto não está pronto','O quarto ainda está sendo limpo.',[
  f('I’m sorry, your room isn’t ready yet. It will be ready in about an hour.','Pergunte se pode deixar as malas.','Use Can I leave my bags here?','No problem. Can I leave my bags here?',['no problem','leave my bags']),
  f('Of course. You can wait in the lobby or go for a walk.','Diga o que vai fazer.','Use I think I’ll…','I think I’ll go for a walk. See you later!',['i think i’ll','walk'])
 ]),
 'bus-a1':v('Ônibus errado','O motorista diz que é outro ônibus.',[
  f('Oh, sorry, this bus doesn’t go to the museum. You need the number 39.','Pergunte onde pegar o 39.','Use Where can I take…?','Oh, okay. Where can I take the 39?',['where can i','39']),
  f('Right across the street. It comes every ten minutes.','Confirme e agradeça.','Use Across the street, got it.','Across the street, got it. Thanks!',['across the street','thanks'])
 ]),
 'haircut-a2':v('Curto demais','O corte ficou mais curto do que você queria.',[
  f('Okay, take a look. I think it came out pretty good!','Diga com educação que ficou curto.','Use It’s a bit shorter than I wanted, but…','It’s a bit shorter than I wanted, but it’s okay.',['a bit shorter','okay']),
  f('Sorry about that! It’ll grow back fast. Ten percent off today.','Agradeça o desconto.','Use That’s nice of you, thanks.','That’s nice of you, thanks. See you next month.',['nice of you','thanks'])
 ]),
 'lost-item-a2':v('Encontrado','A mochila foi encontrada.',[
  f('Wait, someone just turned in a black backpack. Is there anything to identify it?','Diga algo que prove que é sua.','Use There’s a… with my name on it.','Yes, there’s a notebook with my name on it.',['notebook','my name']),
  f('Here you go! Please sign here.','Agradeça com entusiasmo.','Use Thank you so much, you saved my day!','Thank you so much, you saved my day!',['thank you so much','saved my day'])
 ]),
 'doctor-b1':v('Exame extra','A médica quer um exame.',[
  f('I’d like you to get a chest X-ray, just to be sure.','Pergunte onde e quando fazer.','Use Where can I… and do I need…?','Sure. Where can I get it, and do I need an appointment?',['where can i','appointment']),
  f('There’s a lab downstairs. No appointment needed.','Agradeça e confirme o próximo passo.','Use Great, I’ll go… and then…','Great, I’ll go now and then send you the results.',['i’ll go now','results'])
 ]),
 'car-rental-b1':v('Upgrade oferecido','O atendente oferece um carro maior.',[
  f('We’re out of compact cars, but I can give you an SUV for the same price.','Pergunte sobre o consumo de combustível.','Use Is it much more expensive to…?','Is it much more expensive to fill up?',['more expensive','fill up']),
  f('A little, yes. But it’s more comfortable for long drives.','Aceite ou recuse com um motivo.','Use In that case, I’ll… because…','In that case, I’ll take it, because we’re driving to the mountains.',['in that case','because'])
 ]),
 'interview-b2':v('Pergunta sobre salário','A recrutadora pergunta sua pretensão salarial.',[
  f('Before we finish, what are your salary expectations?','Responda com uma faixa e um argumento.','Use Based on… I’m looking for something between…','Based on my experience and the market, I’m looking for something between seventy and eighty thousand.',['based on','between']),
  f('That’s a bit above our range. Would you be flexible?','Mostre flexibilidade com condição.','Use I’d be open to… if…','I’d be open to discussing it if there’s room for growth and a review after six months.',['i’d be open to','review'])
 ]),
 'noise-b2':v('Vizinho na defensiva','O vizinho não aceita bem a reclamação.',[
  f('Come on, it was Saturday night. People are allowed to have fun.','Reconheça o ponto e insista com respeito.','Use I totally get that, but…','I totally get that, but it was past two, and the walls are really thin.',['i totally get that','but']),
  f('Fine. What do you want me to do?','Proponha algo concreto.','Use How about… after midnight?','How about keeping the volume low after midnight? That seems fair to me.',['how about','fair'])
 ]),
 'qa-talk-c1':v('Resposta evasiva','O palestrante foge da pergunta.',[
  f('Well, I think the overall message still applies to everyone.','Insista com elegância.','Use With respect, I’m not sure that follows…','With respect, I’m not sure that follows from data on large firms alone.',['with respect','not sure that follows']),
  f('Fair point. I should be more careful with that claim.','Reconheça a concessão com cortesia.','Use I appreciate that…','I appreciate that, and I’m looking forward to the follow-up study.',['i appreciate that','looking forward'])
 ]),
 'deadline-c1':v('Cliente irritado','O cliente reage mal ao atraso.',[
  f('Honestly, this is the second delay. My boss won’t be happy.','Reconheça o problema sem se justificar demais.','Use You’re right, and I take responsibility…','You’re right, and I take responsibility for not raising it sooner.',['you’re right','take responsibility']),
  f('So what will be different this time?','Proponha uma mudança de processo.','Use Going forward, we’ll… so that…','Going forward, we’ll share risks every Monday, so that nothing catches you by surprise.',['going forward','so that'])
 ]),
 'panel-c2':v('Plateia cética','Alguém da plateia acusa o painel de elitismo.',[
  f('This all sounds great for people who live downtown. What about the rest of us?','Reconheça a crítica e reformule.','Use That’s a fair challenge, and precisely why…','That’s a fair challenge, and precisely why any plan should be judged by the outskirts, not the center.',['fair challenge','precisely why']),
  f('So you’d give the outskirts a veto?','Defina o critério sem exageros.','Use Not a veto, but…','Not a veto, but a measurable test: if commute times rise there, the policy gets revised.',['not a veto','measurable'])
 ]),
 'crisis-c2':v('Pergunta armadilha','O jornalista pede uma garantia impossível.',[
  f('Can you guarantee this will never happen again?','Recuse a promessa impossível com honestidade.','Use No one can honestly guarantee… What I can say is…','No one can honestly guarantee that. What I can say is that we’ll be far harder to breach.',['no one can honestly','what i can say']),
  f('That sounds like a dodge.','Mantenha a calma e dê um compromisso concreto.','Use I understand why it sounds that way. Concretely,…','I understand why it sounds that way. Concretely, we’ll report our security results every quarter.',['i understand why','concretely'])
 ]),
 'supermarket-a1':v('Item em falta','O produto que você procura acabou.',[
  f('Sorry, we’re out of milk today. We’ll get more tomorrow morning.','Pergunte se há outra opção.','Use Do you have…? ou Is there…?','Oh, okay. Do you have any oat milk instead?',['do you have','instead']),
  f('Yes, it’s on the top shelf. That’s twelve fifty, then.','Pague e agradeça.','Use Here you go e Thanks.','Here you go. Thanks for your help!',['here you go','thanks'])
 ]),
 'clothes-a1':v('Sem a cor certa','A loja não tem a camiseta preta no seu tamanho.',[
  f('Sorry, we don’t have it in black. We have it in white or blue.','Escolha outra cor.','Use I’ll take the… one.','Okay, I’ll take the blue one, please.',['blue','please']),
  f('Good choice! Do you want to try it on?','Responda e pergunte onde é o provador.','Use Yes, where is…?','Yes, please. Where is the fitting room?',['yes','fitting room'])
 ]),
 'classmate-a1':v('Sexta não dá','O colega não pode estudar na sexta.',[
  f('Oh, sorry, I can’t on Friday. I work late. What about Saturday?','Aceite outro dia e diga um horário.','Use Saturday is fine. At…?','Saturday is fine. At ten in the morning?',['saturday','ten']),
  f('Perfect. We can meet at the library.','Concorde e se despeça.','Use Great, see you…','Great, see you on Saturday!',['great','see you'])
 ]),
 'restroom-a1':v('Banheiro em manutenção','O banheiro mais perto está fechado.',[
  f('Oh, that one is closed today. There is another one on the first floor.','Pergunte como chegar ao outro.','Use How do I get there?','Okay. How do I get there?',['how','get there']),
  f('Take the stairs down. It’s next to the bank.','Repita e agradeça.','Use Down the stairs, next to… Thanks!','Down the stairs, next to the bank. Thanks!',['stairs','bank','thanks'])
 ]),
 'gym-a2':v('Horário que não serve','A aula de iniciantes é num horário ruim para você.',[
  f('Great! The beginner class is on Tuesdays at seven in the morning.','Diga que o horário é ruim e pergunte outra opção.','Use That’s a bit early for me. Is there…?','That’s a bit early for me. Is there an evening class?',['a bit early','evening']),
  f('There’s one on Thursdays at six p.m., but it’s usually full.','Peça para entrar na lista de espera.','Use Could you put me on…?','Could you put me on the waiting list, please?',['could you','waiting list'])
 ]),
 'return-a2':v('Sem o tamanho certo','A loja não tem o tamanho que você queria.',[
  f('Sorry, we are out of medium. Would you like a refund instead?','Pergunte por outra cor ou aceite o reembolso.','Use Do you have it in…? e A refund is fine.','Do you have it in another color? If not, a refund is fine.',['color','refund']),
  f('We have it in blue. Would you like to try it on?','Aceite e pergunte onde fica o provador.','Use Yes, please e Where is…?','Yes, please. Where is the fitting room?',['yes','fitting room'])
 ]),
 'neighbor-a2':v('Vizinho na defensiva','O vizinho acha que não fez nada de errado.',[
  f('Really? I do not think it was that loud.','Explique o horário e proponha um acordo.','Use It was after… e Can we agree on…?','It was after midnight. Can we agree on no music after eleven?',['midnight','agree','eleven']),
  f('Okay, that sounds fair. Eleven it is.','Agradeça e encerre de forma simpática.','Use Thanks for understanding.','Thanks for understanding. Have a nice evening!',['thanks','understanding'])
 ]),
 'delivery-a2':v('Reembolso em vez de reenvio','Você prefere o dinheiro de volta.',[
  f('We can send it again, or we can give you a refund. Which do you prefer?','Escolha o reembolso e pergunte quanto tempo demora.','Use I would prefer… e How long does it take?','I would prefer a refund. How long does it take?',['prefer','refund','how long']),
  f('It usually takes three to five days.','Agradeça e peça uma confirmação por e-mail.','Use Could you send me… by email?','Thank you. Could you send me a confirmation by email?',['confirmation','email'])
 ]),
 'bike-rental-a2':v('Bicicleta com problema','A bicicleta que você recebeu está com o freio fraco.',[
  f('Is everything okay with the bike? You look a bit worried.','Explique que o freio da frente não está bom.','Use The front brake is not working well.','The front brake is not working very well. Could you check it?',['brake','check']),
  f('Oh, sorry about that. You can take this one instead, it is brand new.','Agradeça e pergunte se o preço continua o mesmo.','Use Thanks! Is it the same price?','Thanks a lot! Is it still the same price?',['same price','thanks'])
 ]),
 'flat-viewing-a2':v('Sem animais','A proprietária não aceita animais no apartamento.',[
  f('I am sorry, but pets are not allowed in this building.','Diga que entende e pergunte se há outro apartamento disponível.','Use I understand e Do you have…?','I understand. Do you have another flat where pets are allowed?',['understand','another']),
  f('I have one on the next street, but it is a little smaller.','Peça para visitar e combine um horário.','Use Could I see it… ? e Is tomorrow okay?','Could I see it this week? Is tomorrow afternoon okay?',['see it','tomorrow'])
 ]),
 'refund-b1':v('Gerente envolvida','O atendente chama a gerente para decidir.',[
  f('Let me get my manager. She’s the one who decides on refunds.','Agradeça e espere com educação.','Use Sure, no problem ou Thanks, I’ll wait.','Sure, thanks. I’ll wait here.',['thanks','wait']),
  f('Hi, I’m the manager. I can offer a replacement today or a refund in five days.','Escolha uma opção e justifique.','Use I’ll take… because…','I’ll take the refund, because I don’t want the same model again.',['i’ll take','because'])
 ]),
 'trip-plan-b1':v('Orçamento apertado','A amiga lembra que o dinheiro está curto.',[
  f('The mountains sound nice, but the cabins are really expensive this time of year.','Proponha uma alternativa mais barata.','Use What if we… instead?','What if we stay in a hostel instead? It’s much cheaper.',['what if','instead','cheaper']),
  f('A hostel? I’m not sure I want to share a room with strangers.','Responda à objeção e chegue a um acordo.','Try We could book… so that…','We could book a private room so that we have some privacy.',['private room','so that'])
 ]),
 'lost-luggage-b1':v('Mala sem previsão','A empresa ainda não sabe onde está a mala.',[
  f('I’m afraid we can’t find it in the system yet. It might take a few days.','Peça um número de protocolo e pergunte como acompanhar.','Use Could I have a reference number?','Could I have a reference number so I can follow it online?',['reference number','follow']),
  f('Of course. Here it is. You can also call this number.','Pergunte sobre um reembolso de itens básicos.','Use Am I allowed to… and claim…?','Am I allowed to buy some basics and claim the money back later?',['allowed','claim'])
 ]),
 'flatmate-b1':v('Colega na defensiva','O colega acha que não é o único que faz bagunça.',[
  f('To be honest, I’m not the only one who leaves dishes in the sink.','Admita sua parte e mantenha a conversa calma.','Use You’re right, I’m guilty of that too.','You’re right, I’m guilty of that too. Let’s both make an effort.',['right','too','effort']),
  f('Okay, but how do we make sure it actually happens?','Proponha uma forma de lembrar as tarefas.','Use We could set… ou put… on the fridge.','We could put the rota on the fridge and set reminders on our phones.',['fridge','reminders'])
 ]),
 'team-meeting-b2':v('Recursos escassos','Não há ninguém disponível para ajudar.',[
  f('Unfortunately, everyone is fully booked this week.','Proponha reduzir o escopo.','Use In that case, could we…?','In that case, could we test with five users instead of ten?',['in that case','instead']),
  f('Five users… would that still give us useful results?','Defenda a proposta com um argumento.','Use It should, since… ou In my experience…','It should, since most major problems show up in the first few tests.',['it should','since'])
 ]),
 'salary-b2':v('Oferta final','A recrutadora diz que não pode subir nada.',[
  f('This is really our final offer, but the role does come with a hybrid schedule.','Peça um tempo para pensar e pergunte detalhes do trabalho híbrido.','Use Could I have a day to think…? How many days…?','Could I have a day to think it over? And how many days a week would be remote?',['think it over','remote']),
  f('Of course. It’s two days from home, and we’re flexible about which ones.','Agradeça e diga quando vai responder.','Use Thanks… I’ll get back to you by…','Thanks, that’s helpful. I’ll get back to you by tomorrow afternoon.',['get back to you','tomorrow'])
 ]),
 'mechanic-b2':v('Mecânico insistente','O mecânico diz que tudo precisa ser feito hoje.',[
  f('Honestly, I’d do everything today. If you wait, it could end up costing more.','Peça uma segunda opinião de forma educada.','Use I appreciate that, but I’d like to…','I appreciate that, but I’d like to get a second opinion before deciding.',['appreciate','second opinion']),
  f('That’s up to you. Just don’t drive too far with those brakes.','Mostre que entendeu o risco e combine o conserto dos freios.','Use Point taken. Can you at least…?','Point taken. Can you at least fix the brakes today, and I’ll think about the rest?',['point taken','at least'])
 ]),
 'group-project-b2':v('Colega que some','O colega diz que talvez não consiga entregar nada.',[
  f('To be honest, I’m not sure I can do anything this weekend.','Seja firme, mas compreensivo, e proponha um mínimo.','Use I understand, but we need… Could you at least…?','I understand, but we need everyone’s input. Could you at least do the final slide?',['understand','at least']),
  f('Okay, I can manage the final slide by Sunday.','Agradeça e confirme quem avisa o professor, se preciso.','Use Thanks… If anything changes, let me know…','Thanks, that helps. If anything changes, let me know so I can tell the professor.',['thanks','let me know'])
 ]),
 'conference-call-c1':v('Cliente irritado','O cliente acha que os termos mudaram depois da assinatura.',[
  f('Frankly, this feels like you changed the terms after we signed.','Acalme a situação sem admitir algo falso.','Use I understand your frustration, but…','I understand your frustration, but the terms haven’t changed; the wording just wasn’t clear enough.',['understand','wording']),
  f('So what are you going to do about it?','Proponha um próximo passo concreto.','Use What I’d suggest is… ou By the end of…','What I’d suggest is a short call with our legal team by the end of the week.',['i’d suggest','by the end'])
 ]),
 'landlord-c1':v('Proprietário irredutível','O proprietário se recusa a devolver o valor.',[
  f('Look, I’ve made my decision. The money’s staying with me.','Mantenha a calma e diga o que vai fazer, sem ser agressivo.','Use I’m sorry to hear that. In that case, I’ll…','I’m sorry to hear that. In that case, I’ll raise a dispute and send them the inventory and photos.',['in that case','dispute']),
  f('Fine. But that could take weeks.','Mostre que está disposto a esperar, deixando uma porta aberta.','Use I’m prepared to wait, although I’d still prefer…','I’m prepared to wait, although I’d still prefer to settle it directly if you change your mind.',['prepared to wait','settle'])
 ]),
 'feedback-c1':v('Colega na defensiva','O colega reage mal e diz que ninguém o avisou.',[
  f('Nobody ever told me the figures had to be checked twice.','Reconheça a falha de comunicação sem perder o ponto principal.','Use That’s a fair point, and I should have… That said…','That’s a fair point, and I should have made it clearer. That said, accuracy is what clients notice first.',['fair point','that said']),
  f('Fine. So what exactly do you want me to do differently?','Seja específico e ofereça apoio.','Use What would really help is… and I’m happy to…','What would really help is a quick checklist before sending, and I’m happy to go through the next one with you.',['would really help','happy to'])
 ]),
 'podcast-c1':v('Pergunta incômoda','A apresentadora pergunta sobre um projeto que fracassou.',[
  f('I read that your first start-up went bust after a year. Do you mind talking about that?','Aceite falar do assunto e mostre o que aprendeu.','Use Not at all. In hindsight…','Not at all. In hindsight, we were so focused on the product that we forgot to ask whether anyone needed it.',['not at all','in hindsight']),
  f('That’s refreshingly honest. Would you do it again?','Responda com nuance, sem um sim ou não simples.','Use Probably, but this time I’d…','Probably, but this time I’d spend far longer talking to potential users before writing a single line of code.',['probably','this time'])
 ]),
 'retirement-toast-c2':v('Microfone que falha','O microfone começa a chiar no meio do discurso.',[
  f('Sorry, we can’t hear you at the back!','Transforme o problema numa piada e continue.','Use Clearly… even the microphone…','Clearly even the microphone is getting emotional. I’ll just speak up, Margaret taught me that too.',['clearly','speak up']),
  f('Much better now! Keep going!','Retome o fio e feche com o brinde.','Use As I was saying… so, raise your glasses…','As I was saying, we’ll miss her more than we’d admit. So, raise your glasses: to Margaret.',['as i was saying','raise your glasses'])
 ]),
 'editor-c2':v('Editora irredutível','A editora diz que o capítulo sai de qualquer forma.',[
  f('I hear you, but sales are telling us shorter books do better. The chapter has to go.','Peça uma prova concreta antes de aceitar.','Use Before we decide, could we… so we’re not guessing?','Before we decide, could we test both versions with a few early readers, so we’re not guessing?',['before we decide','not guessing']),
  f('Two weeks, then. But if they find it slow, it’s out.','Aceite as condições com elegância.','Use That seems fair. If they…, I’ll…','That seems fair. If they find it slow, I’ll cut it myself, no arguments.',['seems fair','no arguments'])
 ]),
 'dinner-politics-c2':v('Tio que insiste','O tio volta ao assunto na sobremesa.',[
  f('Look, I’m just saying, someone has to tell the truth around here.','Reconheça a intenção dele e mantenha o limite.','Use I know you mean well, but… tonight.','I know you mean well, but we agreed to give it a rest tonight.',['mean well','give it a rest']),
  f('All right, all right. But we’re having this conversation another time.','Aceite com humor e proponha um momento melhor.','Use Deal. Next time… over a coffee…','Deal. Next time, just the two of us, over a coffee and with no one shouting.',['deal','next time'])
 ]),
 'radio-debate-c2':v('Pergunta de ouvinte','Uma ouvinte liga com uma objeção pessoal.',[
  f('We have a caller, Maria, who runs a bakery. She says she simply can’t afford this.','Responda à ouvinte com empatia e precisão.','Use I hear you, Maria… would…','I hear you, Maria. That’s exactly why the first two years would include support for small shops.',['i hear you','support']),
  f('She’s asking how she can trust that this support will actually arrive.','Reconheça a desconfiança e dê uma garantia verificável.','Use That’s a reasonable doubt… will be published…','That’s a reasonable doubt. The funding will be published every quarter so anyone can check it.',['reasonable','published'])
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
