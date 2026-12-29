// Inglês B2: como o ponto de cada lição aparece em conversas, reuniões e podcasts, com registro marcado.
// Mesmo formato de natural-en-a2.js; aplicado por natural-speech.js no build.
import {NATURAL_EN_B2_MORE} from './natural-en-b2-more.js';
const L=(en,pt,note,reg='informal')=>({source:en,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
export const NATURAL_EN_B2={
 'u35-fundamentos':{intro:'Deduções na fala vêm encurtadas: must’ve, can’t have, might’ve. E muitas vezes com I bet ou No way.',lines:[
  L('She must’ve forgotten.','Ela deve ter esquecido.','Must’ve = must have: soa “mustuv”.'),
  L('He can’t have meant that.','Ele não pode ter dito isso a sério.','Can’t have = dedução negativa forte.'),
  L('They might’ve gotten lost.','Eles podem ter se perdido.','Might’ve = possibilidade no passado.'),
  L('I bet he’s still asleep.','Aposto que ele ainda está dormindo.','I bet = aposto que.')],
  quiz:Q('Seu amigo não respondeu e sempre responde. Qual dedução soa natural?','He must’ve been busy.',['He must be busy yesterday.','He can be busy before.','He must to have been busy.'],'Must’ve + particípio = dedução forte sobre o passado.')},
 'applied-u35':{intro:'Graus de certeza na conversa: I’m positive, Chances are…, There’s no way…, I doubt it.',lines:[
  L('Chances are they’re stuck in traffic.','O mais provável é que estejam presos no trânsito.','Chances are = provavelmente.'),
  L('There’s no way she’s 40.','Não tem como ela ter 40 anos.','There’s no way = impossível.'),
  L('I doubt it.','Duvido.','Resposta curta de baixa certeza.','neutro'),
  L('I’m positive I locked the door.','Tenho certeza absoluta de que tranquei a porta.','Positive = certeza total.')],
  quiz:Q('Como dizer “o mais provável é que chova”?','Chances are it’ll rain.',['The chances it rains are.','Probably chances it rains.','By chance it will rain.'],'Chances are (that)… = é provável que.')},
 'u36-fundamentos':{intro:'Na fala, a coesão vem de marcadores curtos: On top of that, Plus, Anyway, The thing is.',lines:[
  L('Plus, it’s way cheaper.','Além disso, é bem mais barato.','Plus no início = além disso.'),
  L('On top of that, it was raining.','Pra piorar, estava chovendo.','On top of that = ainda por cima.'),
  L('Anyway, where was I?','Enfim, onde eu estava?','Anyway retoma o fio.'),
  L('That’s not to say it’s bad.','Isso não quer dizer que seja ruim.','Ressalva elegante.','neutro')],
  quiz:Q('Como acrescentar um problema: “ainda por cima, perdi a carteira”?','On top of that, I lost my wallet.',['Over of that, I lost my wallet.','In top of it, I lost my wallet.','Above that, I’ve lost my wallet.'],'On top of that = ainda por cima, além disso.')},
 'mastery-u36':{intro:'Para organizar um argumento falado: First off…, What’s more…, All in all…, At the end of the day…',lines:[
  L('First off, thanks for coming.','Antes de tudo, obrigado por virem.','First off = primeiro, para começar.'),
  L('What’s more, it saves time.','E mais: economiza tempo.','What’s more = além disso.','neutro'),
  L('All in all, it was worth it.','No geral, valeu a pena.','All in all = no geral.'),
  L('At the end of the day, it’s your call.','No fim das contas, a decisão é sua.','Your call = sua decisão.')],
  quiz:Q('O que significa “It’s your call”?','A decisão é sua.',['É a sua ligação.','É a sua vez de falar.','Você deve ligar.'],'Call aqui = decisão. It’s your call = você decide.')},
 'u43-fundamentos':{intro:'Condicionais mistas na fala: If I’d listened, I wouldn’t be here now. As contrações I’d e wouldn’t são quase obrigatórias.',lines:[
  L('If I’d studied harder, I’d be a doctor by now.','Se eu tivesse estudado mais, já seria médico.','Passado imaginado, resultado no presente.'),
  L('If she weren’t so stubborn, she’d have said yes.','Se ela não fosse tão teimosa, teria dito sim.','Característica presente, resultado passado.'),
  L('I wouldn’t be so tired if I’d gone to bed earlier.','Eu não estaria tão cansado se tivesse dormido mais cedo.','Ordem invertida, mesma lógica.'),
  L('If only I’d known.','Se eu soubesse…','If only = quem dera, lamento.')],
  quiz:Q('Como lamentar “se ao menos eu tivesse sabido”?','If only I’d known.',['If only I knew before.','If only I have known.','Only if I’d know.'],'If only + past perfect = arrependimento sobre o passado.')},
 'context-u43':{intro:'Arrependimentos e hipóteses na conversa: I should’ve…, I wish I’d…, Looking back…',lines:[
  L('I should’ve called you.','Eu devia ter te ligado.','Should have + particípio (should’ve) expressa arrependimento: I should’ve called you = eu devia ter ligado.'),
  L('I wish I’d taken that job.','Queria ter aceitado aquele emprego.','I wish + past perfect = arrependimento.'),
  L('Looking back, it was the right call.','Olhando para trás, foi a decisão certa.','Looking back = em retrospecto.'),
  L('You could’ve told me!','Você podia ter me contado!','Could’ve = reclamação suave.')],
  quiz:Q('Como reclamar: “você podia ter me avisado!”?','You could’ve warned me!',['You could warned me!','You can have warned me!','You could to have warn me!'],'Could’ve + particípio = algo possível que não aconteceu.')},
 'u44-fundamentos':{intro:'Relatar argumentos na fala: She pointed out that…, He reckons…, Basically, what they’re saying is…',lines:[
  L('She pointed out that it’s too expensive.','Ela observou que é caro demais.','Point out = apontar, observar.','neutro'),
  L('He reckons it’ll be fine.','Ele acha que vai dar certo.','Reckon = achar (britânico, também usado nos EUA).'),
  L('Basically, what they’re saying is no.','Basicamente, o que eles estão dizendo é não.','Resume a mensagem.'),
  L('He kept going on about the budget.','Ele não parava de falar do orçamento.','Go on about = falar sem parar sobre.')],
  quiz:Q('O que significa “She kept going on about her trip”?','Ela não parava de falar da viagem.',['Ela continuou viajando.','Ela foi de novo para a viagem.','Ela desistiu da viagem.'],'Go on about = falar sem parar (às vezes chato).')},
 'context-u44':{intro:'Para relatar com fidelidade, escolha bem o verbo: suggest, admit, deny, insist, imply.',lines:[
  L('He admitted he’d messed up.','Ele admitiu que tinha feito besteira.','Mess up = errar, fazer besteira.'),
  L('She denied having seen the email.','Ela negou ter visto o e-mail.','Deny é seguido de verbo com -ing: she denied seeing the email (não denied to see).','neutro'),
  L('Are you implying I’m lying?','Você está insinuando que eu estou mentindo?','Imply = insinuar.','neutro'),
  L('He insisted on paying.','Ele fez questão de pagar.','Insist on + -ing = fazer questão.')],
  quiz:Q('Como dizer “ele fez questão de pagar”?','He insisted on paying.',['He insisted to pay on.','He made question of paying.','He insisted in pay.'],'Insist on + -ing = fazer questão de.')},
 'u53-base':{intro:'Passivas complexas na fala e na mídia: It’s said that…, He’s believed to…, It turns out it was…',lines:[
  L('It’s said to be the best pizza in town.','Dizem que é a melhor pizza da cidade.','Is said to be = dizem que é.','neutro'),
  L('He’s thought to have left the country.','Acredita-se que ele tenha saído do país.','Linguagem de notícia.','neutro'),
  L('I got my hair cut.','Cortei o cabelo (no salão).','Get something done = mandar fazer.'),
  L('We’re having the kitchen redone.','Estamos reformando a cozinha.','Have something done = mandar fazer.')],
  quiz:Q('Você foi ao cabeleireiro. Como diz “cortei o cabelo”?','I got my hair cut.',['I cut my hair by myself at salon.','I had cut my hair to the salon.','I got cut my hair.'],'Get/have + objeto + particípio = mandar fazer.')},
 'capstone-u53':{intro:'A passiva também protege quem fala: The decision was made…, It was decided that…, Mistakes happened.',lines:[
  L('The decision was made last week.','A decisão foi tomada semana passada.','Na voz passiva, quem fez a ação pode ficar oculto: the decision was made. Repare no que o texto deixa de dizer.','neutro'),
  L('It’s been decided that we’ll move.','Ficou decidido que vamos nos mudar.','It has been decided that…','neutro'),
  L('Who was this signed off by?','Quem aprovou isto?','Sign off = aprovar formalmente.'),
  L('Let’s not point fingers.','Não vamos ficar procurando culpados.','Point fingers = culpar.')],
  quiz:Q('O que significa “Let’s not point fingers”?','Não vamos ficar culpando ninguém.',['Não vamos apontar o caminho.','Não vamos levantar a mão.','Não vamos contar com os dedos.'],'Point fingers = acusar, procurar culpados.')},
 'u54-base':{intro:'Conceder e contra-argumentar na fala: Granted, …, Fair enough, but…, Even so…, That being said…',lines:[
  L('Granted, it’s not perfect.','É verdade, não é perfeito.','Granted = admito que.'),
  L('That being said, I’d still go for it.','Dito isso, eu ainda toparia.','Go for it = tentar, ir em frente.'),
  L('Even though it’s far, it’s worth the trip.','Mesmo sendo longe, vale a viagem.','Even though = embora.','neutro'),
  L('I hear you, but…','Te entendo, mas…','Reconhece antes de discordar.')],
  quiz:Q('Como começar uma concessão: “É verdade, é caro, mas…”?','Granted, it’s expensive, but…',['Grant it, it’s expensive, but…','Granting, it expensive, but…','Given, it’s expensive, so…'],'Granted = é verdade, admito.')},
 'mastery-u54':{intro:'Discordar sem soar agressivo: I’m not sure that’s entirely fair, I’d push back a little on that, With respect…',lines:[
  L('I’d push back a little on that.','Eu discordaria um pouco disso.','Push back = contestar com educação.','neutro'),
  L('I’m not sure that’s entirely fair.','Não sei se isso é totalmente justo.','Suaviza a crítica.','neutro'),
  L('With all due respect, that’s not what happened.','Com todo o respeito, não foi isso que aconteceu.','Formal e firme.','neutro'),
  L('Let’s agree to disagree.','Vamos concordar em discordar.','Encerra o debate em paz.')],
  quiz:Q('Como encerrar uma discussão em paz, aceitando opiniões diferentes?','Let’s agree to disagree.',['Let’s disagree to agree.','Let’s agree in disagreeing.','We agree that we disagree each.'],'Agree to disagree = aceitar que pensam diferente.')},
 'u55-base':{intro:'Ler fontes com crítica na conversa: Where’s that from?, That’s cherry-picking, Correlation isn’t causation.',lines:[
  L('Where’s that number from?','De onde vem esse número?','Pergunta pela fonte.'),
  L('That’s a bit of a stretch.','Isso é meio forçado.','A stretch = conclusão exagerada.'),
  L('They’re cherry-picking the data.','Eles estão escolhendo só os dados que convêm.','Cherry-pick = selecionar a dedo.'),
  L('Correlation isn’t causation.','Correlação não é causa.','Frase clássica de ciência.','neutro')],
  quiz:Q('O que significa “That’s a bit of a stretch”?','Isso é meio forçado, exagerado.',['Isso é um alongamento.','Isso é um pouco longe.','Isso leva tempo.'],'A stretch = uma conclusão que vai além das evidências.')},
 'applied-u55':{intro:'Comparar evidências: The evidence is mixed, To be fair…, It depends who you ask.',lines:[
  L('The evidence is pretty mixed.','As evidências são bem divergentes.','Mixed = divergente.'),
  L('To be fair, the sample was tiny.','Para ser justo, a amostra era minúscula.','To be fair = sendo justo.'),
  L('It depends who you ask.','Depende de quem você pergunta.','Resposta sobre temas polêmicos.'),
  L('I’d take that study with a pinch of salt.','Eu veria esse estudo com desconfiança.','A pinch of salt = com ceticismo (britânico).')],
  quiz:Q('Como dizer “para ser justo, eles avisaram”?','To be fair, they did warn us.',['For be fair, they warned us.','Being fair, they warned.','To fair, they warned us.'],'To be fair = para ser justo. Did warn dá ênfase.')},
 'u56-base':{intro:'Negociação falada: Is there any wiggle room?, Meet me halfway, That’s a deal-breaker, Let’s sleep on it.',lines:[
  L('Is there any wiggle room on the price?','Tem alguma margem no preço?','Wiggle room = margem de negociação.'),
  L('Can we meet halfway?','Podemos chegar a um meio-termo?','Meet halfway = ceder dos dois lados.'),
  L('That’s a deal-breaker for us.','Isso inviabiliza o acordo para nós.','Deal-breaker = ponto inegociável.'),
  L('Let me sleep on it.','Deixa eu pensar com calma.','Sleep on it = decidir depois de pensar.')],
  quiz:Q('Como pedir um tempo para pensar antes de decidir?','Let me sleep on it.',['Let me sleep with it.','Let me dream about it now.','Let me rest the decision.'],'Sleep on it = pensar com calma antes de decidir.')},
 'capstone-u56':{intro:'Apresentações orais têm fórmulas: Let me walk you through…, Bear with me, To wrap up…',lines:[
  L('Let me walk you through the plan.','Deixa eu explicar o plano passo a passo.','Walk through = explicar etapa por etapa.','neutro'),
  L('Bear with me for a second.','Me deem um segundinho.','Bear with me = tenha paciência.','neutro'),
  L('To wrap up, here are the key points.','Para fechar, aqui estão os pontos principais.','Wrap up = encerrar.','neutro'),
  L('Any questions so far?','Alguma pergunta até aqui?','So far = até agora.','neutro')],
  quiz:Q('Seu slide travou e você precisa de um tempo. O que diz?','Bear with me for a second.',['Bare me a second.','Wait me one second.','Support me a second.'],'Bear with me = tenha paciência comigo.')},
 'u70-avancado':{intro:'Na fala, a progressão de ideias usa marcadores curtos: So basically…, Which brings me to…, Having said that…',lines:[
  L('Which brings me to my next point.','O que me leva ao próximo ponto.','Transição em apresentações.','neutro'),
  L('So basically, it comes down to money.','Então, basicamente, se resume a dinheiro.','Come down to = se resumir a.'),
  L('Having said that, there are exceptions.','Dito isso, há exceções.','Having said that = dito isso.','neutro'),
  L('Long story short, it didn’t work.','Resumindo, não funcionou.','Long story short = resumindo.')],
  quiz:Q('O que significa “It all comes down to timing”?','Tudo depende do momento certo.',['Tudo desce com o tempo.','O tempo acabou.','Chegou na hora.'],'Come down to = se resumir a, depender de.')},
 'depth-u70':{intro:'Contra-argumentos com coesão: Some might argue…, While that’s true…, Then again…',lines:[
  L('Some might argue it’s too risky.','Alguns poderiam argumentar que é arriscado demais.','Antecipa a objeção.','neutro'),
  L('While that’s true, it misses the point.','Embora seja verdade, não é essa a questão.','Miss the point = não captar o essencial.'),
  L('Then again, I could be wrong.','Por outro lado, posso estar errado.','Then again = por outro lado.'),
  L('That’s beside the point.','Isso não vem ao caso.','Beside the point = irrelevante.')],
  quiz:Q('Como dizer “isso não vem ao caso”?','That’s beside the point.',['That’s besides of the point.','That’s next to the point.','That’s out of case.'],'Beside the point = irrelevante para a discussão.')},
 'u71-avancado':{intro:'Phrasal verbs mudam o registro: no trabalho, look into, follow up, sort out; entre amigos, hang out, crash, bail.',lines:[
  L('Can you look into it?','Você pode verificar isso?','Look into = investigar.','neutro'),
  L('Sorry, I have to bail tonight.','Desculpa, vou ter que furar hoje.','Bail = desistir de um plano.','gíria'),
  L('Can I crash at your place?','Posso dormir na sua casa?','Crash = dormir na casa de alguém.','gíria'),
  L('We need to sort this out.','Precisamos resolver isso.','Sort out = resolver.')],
  quiz:Q('Seu amigo escreve “I have to bail, sorry”. O que aconteceu?','Ele vai furar o compromisso.',['Ele vai pagar a fiança.','Ele vai jogar bola.','Ele vai chegar mais cedo.'],'Bail (on something) = desistir de última hora.')},
 'capstone-u71':{intro:'Em e-mails e reuniões, phrasal verbs ficam neutros: reach out, follow up, circle back, loop someone in.',lines:[
  L('I’ll loop in Sarah.','Vou incluir a Sarah na conversa.','Loop in = incluir alguém.','neutro'),
  L('Let’s circle back to this tomorrow.','Vamos voltar a isso amanhã.','Circle back = retomar depois.','neutro'),
  L('I’m following up on our call.','Estou retomando nossa ligação.','Follow up = dar seguimento.','neutro'),
  L('Feel free to reach out.','Fique à vontade para entrar em contato.','Reach out = contatar.','neutro')],
  quiz:Q('Como dizer num e-mail “vou incluir o João na conversa”?','I’ll loop in João.',['I’ll circle João.','I’ll put João inside.','I’ll include João to loop.'],'Loop someone in = incluir alguém, deixar a par.')},
 'u72-avancado':{intro:'Expressões idiomáticas comuns: break the ice, hit the nail on the head, a piece of cake, under the weather.',lines:[
  L('I’m feeling a bit under the weather.','Tô meio indisposto.','Under the weather = um pouco doente.'),
  L('You hit the nail on the head.','Você acertou em cheio.','Hit the nail on the head = acertar exatamente.'),
  L('The exam was a piece of cake.','A prova foi moleza.','A piece of cake = muito fácil.'),
  L('Let’s break the ice.','Vamos quebrar o gelo.','Break the ice = começar a conversa.')],
  quiz:Q('Um colega diz “I’m a bit under the weather”. Como ele está?','Meio doente, indisposto.',['Com frio por causa da chuva.','Triste com o clima.','Muito animado.'],'Under the weather = levemente doente.')},
 'capstone-u72':{intro:'Colocações soam nativas: make a decision, take a break, pay attention, heavy traffic, strong coffee.',lines:[
  L('Let’s take a quick break.','Vamos fazer uma pausa rápida.','Take a break, não make a break.'),
  L('The traffic was really heavy.','O trânsito estava muito pesado.','Heavy traffic, não strong traffic.'),
  L('I like my coffee strong.','Gosto do café forte.','Strong coffee.','neutro'),
  L('She burst into tears.','Ela caiu no choro.','Burst into tears = desatar a chorar.')],
  quiz:Q('Qual combinação é a natural em inglês?','heavy traffic',['strong traffic','fat traffic','big traffic of cars'],'Traffic combina com heavy (pesado) ou light (leve).')},
 'u73-avancado':{intro:'Em ensaios falados e debates: The evidence suggests…, It’s worth noting that…, That said…',lines:[
  L('It’s worth noting that the study was small.','Vale notar que o estudo era pequeno.','It’s worth noting = vale destacar.','neutro'),
  L('The evidence suggests otherwise.','As evidências sugerem o contrário.','Otherwise = o contrário.','neutro'),
  L('We can’t rule it out.','Não podemos descartar isso.','Rule out = descartar.'),
  L('It’s not black and white.','Não é preto no branco.','Não é simples.')],
  quiz:Q('Como dizer “não podemos descartar essa possibilidade”?','We can’t rule it out.',['We can’t rule out of it.','We can’t discard out it.','We can’t put it off.'],'Rule out = descartar. Put off = adiar.')},
 'lab-u73':{intro:'Ponderar limitações: On the flip side…, The catch is…, It’s a trade-off.',lines:[
  L('The catch is it only works offline.','O problema é que só funciona offline.','The catch = o porém escondido.'),
  L('On the flip side, it’s free.','Por outro lado, é de graça.','On the flip side = por outro lado.'),
  L('It’s a trade-off.','É uma troca: ganha de um lado, perde do outro.','Trade-off = compensação.'),
  L('It’s too good to be true.','É bom demais para ser verdade.','Desconfiança.')],
  quiz:Q('Uma oferta parece perfeita, mas tem um porém. Como perguntar qual é?','What’s the catch?',['What’s the fish?','What’s the trap of it?','Where is the but?'],'What’s the catch? = qual é o porém?')},
 'u74-avancado':{intro:'Em palestras e podcasts, ouça os marcadores: So here’s the thing…, Let me give you an example…, The bottom line is…',lines:[
  L('So here’s the thing.','Então, a questão é a seguinte.','Abre a tese.'),
  L('Let me give you an example.','Deixa eu dar um exemplo.','Introduz exemplo.','neutro'),
  L('The bottom line is, we need more data.','No fim das contas, precisamos de mais dados.','The bottom line = o essencial.'),
  L('Now, you might be thinking…','Agora, vocês podem estar pensando…','Antecipa a objeção do público.')],
  quiz:Q('Numa palestra, o que o marcador “The bottom line is…” introduz?','A conclusão principal.',['Uma piada.','O título do slide.','Uma pergunta ao público.'],'The bottom line = o resumo essencial, a conclusão.')},
 'lab-u74':{intro:'Identificar tese, ressalva e exemplo na escuta: My point is…, Granted…, Take…, for instance.',lines:[
  L('My point is, we can do better.','Meu ponto é: podemos fazer melhor.','Tese explícita.'),
  L('Take Finland, for instance.','Veja a Finlândia, por exemplo.','Take X, for instance = exemplo.','neutro'),
  L('Now, that’s not the whole story.','Mas essa não é a história toda.','Ressalva.'),
  L('Does that make sense?','Faz sentido?','Checa se o público entendeu.')],
  quiz:Q('Na palestra, a frase “Now, that’s not the whole story” sinaliza:','Uma ressalva ou complicação.',['O fim da palestra.','Uma piada.','Uma pergunta ao público.'],'Not the whole story = há mais a considerar.')},
 'u75-avancado':{intro:'Revisão B2 na fala: deduzir, conceder, contra-argumentar e propor, com naturalidade.',lines:[
  L('It must’ve been a mix-up.','Deve ter sido uma confusão.','Mix-up = engano, confusão.'),
  L('Granted, we were late, but so were they.','Tá, a gente atrasou, mas eles também.','So were they = eles também.'),
  L('Why don’t we split the difference?','Por que não dividimos a diferença?','Split the difference = meio-termo.'),
  L('Let’s keep each other posted.','Vamos nos manter informados.','Keep posted = manter atualizado.')],
  quiz:Q('Como dizer “a gente se mantém informado”?','Let’s keep each other posted.',['Let’s post each other.','Let’s keep informed us.','Let’s mail each other posts.'],'Keep someone posted = manter alguém a par.')},
 'depth-u75':{intro:'Avaliar trade-offs em equipe: The upside is…, The downside is…, On balance…, It’s a no-brainer.',lines:[
  L('The upside is it’s fast.','A vantagem é que é rápido.','Upside = vantagem.'),
  L('On balance, I’d go with option B.','Pesando tudo, eu ficaria com a opção B.','On balance = pesando prós e contras.','neutro'),
  L('Honestly, it’s a no-brainer.','Sinceramente, nem precisa pensar.','No-brainer = escolha óbvia.'),
  L('Let’s weigh the pros and cons.','Vamos pesar os prós e contras.','Weigh = pesar.','neutro')],
  quiz:Q('O que significa “It’s a no-brainer”?','É uma escolha óbvia.',['É uma ideia sem sentido.','É algo para quem não pensa.','É muito difícil.'],'No-brainer = decisão tão óbvia que não exige pensar.')}
};
// Mais duas falas por lição, só para ler e ouvir (natural-en-b2-more.js).
for(const [id,more] of Object.entries(NATURAL_EN_B2_MORE))if(NATURAL_EN_B2[id])NATURAL_EN_B2[id].more=more;
