// Inglês B2: como o ponto de cada lição aparece em conversas, reuniões e podcasts, com registro marcado.
// Mesmo formato de natural-en-a2.js; aplicado por natural-speech.js no build.
import {NATURAL_EN_B2_MORE} from './natural-en-b2-more.js';
const L=(en,pt,note,reg='informal')=>({source:en,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
export const NATURAL_EN_B2={
 'u35-fundamentos':{intro:'Deduções na fala vêm encurtadas: must’ve, can’t have, might’ve. E muitas vezes com I bet ou No way.',lines:[
  L('She must’ve forgotten.','Ela deve ter esquecido.','Must’ve é must have dito rápido, soa “mâstav”. Nunca escreva must of.'),
  L('He can’t have meant that.','Ele não pode ter dito isso a sério.','Can’t have + particípio é dedução negativa forte sobre o passado: he can’t have meant that.'),
  L('They might’ve gotten lost.','Eles podem ter se perdido.','Might’ve (might have) + particípio é possibilidade no passado: podem ter se perdido.'),
  L('I bet he’s still asleep.','Aposto que ele ainda está dormindo.','I bet (that) é “aposto que”, uma suposição forte. Asleep = dormindo.')],
  quiz:Q('Seu amigo não respondeu e sempre responde. Qual dedução soa natural?','He must’ve been busy.',['He must be busy yesterday.','He can be busy before.','He must to have been busy.'],'Must’ve + particípio = dedução forte sobre o passado.')},
 'applied-u35':{intro:'Graus de certeza na conversa: I’m positive, Chances are…, There’s no way…, I doubt it.',lines:[
  L('Chances are they’re stuck in traffic.','O mais provável é que estejam presos no trânsito.','Chances are… dá uma probabilidade alta: chances are they’re stuck in traffic.'),
  L('There’s no way she’s 40.','Não tem como ela ter 40 anos.','There’s no way (that)… é “não tem como”: there’s no way she’s 40.'),
  L('I doubt it.','Duvido.','I doubt it responde com pouca certeza: “acho que não”. Doubt tem b mudo: “daut”.','neutro'),
  L('I’m positive I locked the door.','Tenho certeza absoluta de que tranquei a porta.','Positive, aqui, é ter certeza absoluta: I’m positive (that)…')],
  quiz:Q('Como dizer “o mais provável é que chova”?','Chances are it’ll rain.',['The chances it rains are.','Probably chances it rains.','By chance it will rain.'],'Chances are (that) + frase é “o mais provável é que”: chances are it’ll rain.')},
 'u36-fundamentos':{intro:'Na fala, a coesão vem de marcadores curtos: On top of that, Plus, Anyway, The thing is.',lines:[
  L('Plus, it’s way cheaper.','Além disso, é bem mais barato.','Plus, no início da frase, é “além disso”, bem falado. Way cheaper = muito mais barato.'),
  L('On top of that, it was raining.','Pra piorar, estava chovendo.','On top of that é “ainda por cima”: soma mais um problema ao que já foi dito.'),
  L('Anyway, where was I?','Enfim, onde eu estava?','Anyway retoma o fio da conversa; where was I? = onde eu estava?'),
  L('That’s not to say it’s bad.','Isso não quer dizer que seja ruim.','That’s not to say… faz uma ressalva: isso não quer dizer que seja ruim.','neutro')],
  quiz:Q('Como acrescentar um problema: “ainda por cima, perdi a carteira”?','On top of that, I lost my wallet.',['Over of that, I lost my wallet.','In top of it, I lost my wallet.','Above that, I’ve lost my wallet.'],'On top of that = ainda por cima, além disso.')},
 'mastery-u36':{intro:'Para organizar um argumento falado: First off…, What’s more…, All in all…, At the end of the day…',lines:[
  L('First off, thanks for coming.','Antes de tudo, obrigado por virem.','First off é “para começar”, mais falado que firstly.'),
  L('What’s more, it saves time.','E mais: economiza tempo.','What’s more acrescenta um argumento mais forte: e mais, além disso.','neutro'),
  L('All in all, it was worth it.','No geral, valeu a pena.','All in all (no geral) fecha um balanço: all in all, it was worth it.'),
  L('At the end of the day, it’s your call.','No fim das contas, a decisão é sua.','At the end of the day é “no fim das contas”; your call é a sua decisão.')],
  quiz:Q('O que significa “It’s your call”?','A decisão é sua.',['É a sua ligação.','É a sua vez de falar.','Você deve ligar.'],'Call aqui = decisão. It’s your call = você decide.')},
 'u43-fundamentos':{intro:'Condicionais mistas na fala: If I’d listened, I wouldn’t be here now. As contrações I’d e wouldn’t são quase obrigatórias.',lines:[
  L('If I’d studied harder, I’d be a doctor by now.','Se eu tivesse estudado mais, já seria médico.','Passado imaginado, resultado no presente.'),
  L('If she weren’t so stubborn, she’d have said yes.','Se ela não fosse tão teimosa, teria dito sim.','Característica presente, resultado passado.'),
  L('I wouldn’t be so tired if I’d gone to bed earlier.','Eu não estaria tão cansado se tivesse dormido mais cedo.','Condicional misto: causa no passado (if I’d gone), efeito agora (I wouldn’t be).'),
  L('If only I’d known.','Se eu soubesse…','If only + past perfect lamenta o passado: se eu soubesse…')],
  quiz:Q('Como lamentar “se ao menos eu tivesse sabido”?','If only I’d known.',['If only I knew before.','If only I have known.','Only if I’d know.'],'If only + past perfect = arrependimento sobre o passado.')},
 'context-u43':{intro:'Arrependimentos e hipóteses na conversa: I should’ve…, I wish I’d…, Looking back…',lines:[
  L('I should’ve called you.','Eu devia ter te ligado.','Should have + particípio (should’ve) expressa arrependimento: I should’ve called you = eu devia ter ligado.'),
  L('I wish I’d taken that job.','Queria ter aceitado aquele emprego.','I wish + past perfect expressa arrependimento: I wish I’d taken that job. I’d = I had.'),
  L('Looking back, it was the right call.','Olhando para trás, foi a decisão certa.','Looking back é “olhando para trás”. The right call = a decisão certa.'),
  L('You could’ve told me!','Você podia ter me contado!','Could’ve (could have) + particípio reclama de algo que não foi feito: você podia ter me contado!')],
  quiz:Q('Como reclamar: “você podia ter me avisado!”?','You could’ve warned me!',['You could warned me!','You can have warned me!','You could to have warn me!'],'Could’ve + particípio = algo possível que não aconteceu.')},
 'u44-fundamentos':{intro:'Relatar argumentos na fala: She pointed out that…, He reckons…, Basically, what they’re saying is…',lines:[
  L('She pointed out that it’s too expensive.','Ela observou que é caro demais.','Point out that é apontar, observar: she pointed out that it’s too expensive.','neutro'),
  L('He reckons it’ll be fine.','Ele acha que vai dar certo.','Reckon = achar (britânico, também usado nos EUA).'),
  L('Basically, what they’re saying is no.','Basicamente, o que eles estão dizendo é não.','Basically resume; what they’re saying is… destaca a mensagem.'),
  L('He kept going on about the budget.','Ele não parava de falar do orçamento.','Go on about é falar sem parar sobre algo; kept + -ing = não parava de.')],
  quiz:Q('O que significa “She kept going on about her trip”?','Ela não parava de falar da viagem.',['Ela continuou viajando.','Ela foi de novo para a viagem.','Ela desistiu da viagem.'],'Go on about = falar sem parar (às vezes chato).')},
 'context-u44':{intro:'Para relatar com fidelidade, escolha bem o verbo: suggest, admit, deny, insist, imply.',lines:[
  L('He admitted he’d messed up.','Ele admitiu que tinha feito besteira.','Mess up é errar, fazer besteira. He’d messed up = he had messed up, no relato.'),
  L('She denied having seen the email.','Ela negou ter visto o e-mail.','Deny é seguido de verbo com -ing: she denied seeing the email (não denied to see).','neutro'),
  L('Are you implying I’m lying?','Você está insinuando que eu estou mentindo?','Imply é insinuar: are you implying I’m lying? Infer é o que o ouvinte conclui.','neutro'),
  L('He insisted on paying.','Ele fez questão de pagar.','Insist on + -ing é fazer questão de: he insisted on paying.')],
  quiz:Q('Como dizer “ele fez questão de pagar”?','He insisted on paying.',['He insisted to pay on.','He made question of paying.','He insisted in pay.'],'Insist on + -ing é fazer questão de: he insisted on paying.')},
 'u53-base':{intro:'Passivas complexas na fala e na mídia: It’s said that…, He’s believed to…, It turns out it was…',lines:[
  L('It’s said to be the best pizza in town.','Dizem que é a melhor pizza da cidade.','Be said to be é “dizem que é”: it’s said to be the best pizza in town.','neutro'),
  L('He’s thought to have left the country.','Acredita-se que ele tenha saído do país.','Be thought to have + particípio é linguagem de notícia: acredita-se que ele tenha saído.','neutro'),
  L('I got my hair cut.','Cortei o cabelo (no salão).','Get something done é mandar fazer: I got my hair cut (cortei o cabelo no salão).'),
  L('We’re having the kitchen redone.','Estamos reformando a cozinha.','Have something done é contratar alguém para fazer: we’re having the kitchen redone.')],
  quiz:Q('Você foi ao cabeleireiro. Como diz “cortei o cabelo”?','I got my hair cut.',['I cut my hair by myself at salon.','I had cut my hair to the salon.','I got cut my hair.'],'Get/have + objeto + particípio = mandar fazer.')},
 'capstone-u53':{intro:'A passiva também protege quem fala: The decision was made…, It was decided that…, Mistakes happened.',lines:[
  L('The decision was made last week.','A decisão foi tomada semana passada.','Na voz passiva, quem fez a ação pode ficar oculto: the decision was made. Repare no que o texto deixa de dizer.','neutro'),
  L('It’s been decided that we’ll move.','Ficou decidido que vamos nos mudar.','It’s been decided that… é passiva impessoal: ficou decidido que. Ninguém é apontado como responsável.','neutro'),
  L('Who was this signed off by?','Quem aprovou isto?','Sign off on é aprovar formalmente. Na pergunta passiva, by fica no fim: signed off by?'),
  L('Let’s not point fingers.','Não vamos ficar procurando culpados.','Point fingers é ficar culpando os outros. Let’s not… evita o conflito.')],
  quiz:Q('O que significa “Let’s not point fingers”?','Não vamos ficar culpando ninguém.',['Não vamos apontar o caminho.','Não vamos levantar a mão.','Não vamos contar com os dedos.'],'Point fingers = acusar, procurar culpados.')},
 'u54-base':{intro:'Conceder e contra-argumentar na fala: Granted, …, Fair enough, but…, Even so…, That being said…',lines:[
  L('Granted, it’s not perfect.','É verdade, não é perfeito.','Granted, it’s not perfect: admite o defeito antes de defender a ideia.'),
  L('That being said, I’d still go for it.','Dito isso, eu ainda toparia.','That being said (dito isso) mantém a posição; go for it é ir em frente, topar.'),
  L('Even though it’s far, it’s worth the trip.','Mesmo sendo longe, vale a viagem.','Even though (embora) admite um fato real. Worth the trip = vale a viagem.','neutro'),
  L('I hear you, but…','Te entendo, mas…','I hear you reconhece o que o outro sente antes de discordar com but.')],
  quiz:Q('Como começar uma concessão: “É verdade, é caro, mas…”?','Granted, it’s expensive, but…',['Grant it, it’s expensive, but…','Granting, it expensive, but…','Given, it’s expensive, so…'],'Granted abre uma concessão: é verdade, admito. Depois vem but com o contra-argumento.')},
 'mastery-u54':{intro:'Discordar sem soar agressivo: I’m not sure that’s entirely fair, I’d push back a little on that, With respect…',lines:[
  L('I’d push back a little on that.','Eu discordaria um pouco disso.','Push back on something é contestar com educação. A little suaviza ainda mais.','neutro'),
  L('I’m not sure that’s entirely fair.','Não sei se isso é totalmente justo.','I’m not sure that’s entirely fair suaviza a crítica: não sei se isso é totalmente justo.','neutro'),
  L('With all due respect, that’s not what happened.','Com todo o respeito, não foi isso que aconteceu.','With all due respect (com todo o respeito) é formal e prepara uma discordância firme.','neutro'),
  L('Let’s agree to disagree.','Vamos concordar em discordar.','Let’s agree to disagree encerra o debate em paz: cada um fica com sua opinião.')],
  quiz:Q('Como encerrar uma discussão em paz, aceitando opiniões diferentes?','Let’s agree to disagree.',['Let’s disagree to agree.','Let’s agree in disagreeing.','We agree that we disagree each.'],'Agree to disagree = aceitar que pensam diferente.')},
 'u55-base':{intro:'Ler fontes com crítica na conversa: Where’s that from?, That’s cherry-picking, Correlation isn’t causation.',lines:[
  L('Where’s that number from?','De onde vem esse número?','Where’s that number from? pergunta pela fonte de um dado. From vai para o fim.'),
  L('That’s a bit of a stretch.','Isso é meio forçado.','A stretch é uma conclusão forçada, que vai além da evidência: that’s a bit of a stretch.'),
  L('They’re cherry-picking the data.','Eles estão escolhendo só os dados que convêm.','Cherry-pick é escolher só os dados que favorecem a sua tese.'),
  L('Correlation isn’t causation.','Correlação não é causa.','Correlation isn’t causation: duas coisas andarem juntas não prova que uma causa a outra.','neutro')],
  quiz:Q('O que significa “That’s a bit of a stretch”?','Isso é meio forçado, exagerado.',['Isso é um alongamento.','Isso é um pouco longe.','Isso leva tempo.'],'A stretch = uma conclusão que vai além das evidências.')},
 'applied-u55':{intro:'Comparar evidências: The evidence is mixed, To be fair…, It depends who you ask.',lines:[
  L('The evidence is pretty mixed.','As evidências são bem divergentes.','Mixed evidence é evidência que aponta para lados diferentes. Pretty = bastante.'),
  L('To be fair, the sample was tiny.','Para ser justo, a amostra era minúscula.','To be fair (para ser justo) reconhece um ponto do outro lado. Tiny = minúsculo.'),
  L('It depends who you ask.','Depende de quem você pergunta.','It depends who you ask responde sobre temas polêmicos sem tomar partido.'),
  L('I’d take that study with a pinch of salt.','Eu veria esse estudo com desconfiança.','A pinch of salt = com ceticismo (britânico).')],
  quiz:Q('Como dizer “para ser justo, eles avisaram”?','To be fair, they did warn us.',['For be fair, they warned us.','Being fair, they warned.','To fair, they warned us.'],'To be fair = para ser justo. Did warn dá ênfase.')},
 'u56-base':{intro:'Negociação falada: Is there any wiggle room?, Meet me halfway, That’s a deal-breaker, Let’s sleep on it.',lines:[
  L('Is there any wiggle room on the price?','Tem alguma margem no preço?','Wiggle room é margem de negociação: is there any wiggle room on the price?'),
  L('Can we meet halfway?','Podemos chegar a um meio-termo?','Meet someone halfway é chegar a um meio-termo, com os dois lados cedendo.'),
  L('That’s a deal-breaker for us.','Isso inviabiliza o acordo para nós.','A deal-breaker é um ponto que inviabiliza o acordo, inegociável.'),
  L('Let me sleep on it.','Deixa eu pensar com calma.','Sleep on it é decidir depois de pensar com calma, de preferência no dia seguinte.')],
  quiz:Q('Como pedir um tempo para pensar antes de decidir?','Let me sleep on it.',['Let me sleep with it.','Let me dream about it now.','Let me rest the decision.'],'Sleep on it = pensar com calma antes de decidir.')},
 'capstone-u56':{intro:'Apresentações orais têm fórmulas: Let me walk you through…, Bear with me, To wrap up…',lines:[
  L('Let me walk you through the plan.','Deixa eu explicar o plano passo a passo.','Walk through = explicar etapa por etapa.','neutro'),
  L('Bear with me for a second.','Me deem um segundinho.','Bear with me = tenha paciência comigo. For a second = só um segundo.','neutro'),
  L('To wrap up, here are the key points.','Para fechar, aqui estão os pontos principais.','Wrap up é encerrar uma reunião ou apresentação: to wrap up, here are the key points.','neutro'),
  L('Any questions so far?','Alguma pergunta até aqui?','So far é “até agora”. Any questions so far? checa o público no meio da apresentação.','neutro')],
  quiz:Q('Seu slide travou e você precisa de um tempo. O que diz?','Bear with me for a second.',['Bare me a second.','Wait me one second.','Support me a second.'],'Bear with me pede paciência por um momento, comum em apresentações e ligações.')},
 'u70-avancado':{intro:'Na fala, a progressão de ideias usa marcadores curtos: So basically…, Which brings me to…, Having said that…',lines:[
  L('Which brings me to my next point.','O que me leva ao próximo ponto.','Which brings me to my next point faz a transição para o próximo item da apresentação.','neutro'),
  L('So basically, it comes down to money.','Então, basicamente, se resume a dinheiro.','Come down to é se resumir a: it comes down to money. Basically prepara o resumo.'),
  L('Having said that, there are exceptions.','Dito isso, há exceções.','Having said that (dito isso) faz uma ressalva depois de uma afirmação.','neutro'),
  L('Long story short, it didn’t work.','Resumindo, não funcionou.','Long story short (resumindo) pula os detalhes e vai ao resultado.')],
  quiz:Q('O que significa “It all comes down to timing”?','Tudo depende do momento certo.',['Tudo desce com o tempo.','O tempo acabou.','Chegou na hora.'],'Come down to = se resumir a, depender de.')},
 'depth-u70':{intro:'Contra-argumentos com coesão: Some might argue…, While that’s true…, Then again…',lines:[
  L('Some might argue it’s too risky.','Alguns poderiam argumentar que é arriscado demais.','Some might argue… antecipa a objeção antes de respondê-la.','neutro'),
  L('While that’s true, it misses the point.','Embora seja verdade, não é essa a questão.','Miss the point = não captar o essencial.'),
  L('Then again, I could be wrong.','Por outro lado, posso estar errado.','Then again é “por outro lado”, e relativiza o que se disse. I could be wrong mostra humildade.'),
  L('That’s beside the point.','Isso não vem ao caso.','Beside the point é irrelevante para o assunto: isso não vem ao caso.')],
  quiz:Q('Como dizer “isso não vem ao caso”?','That’s beside the point.',['That’s besides of the point.','That’s next to the point.','That’s out of case.'],'Beside the point = irrelevante para a discussão.')},
 'u71-avancado':{intro:'Phrasal verbs mudam o registro: no trabalho, look into, follow up, sort out; entre amigos, hang out, crash, bail.',lines:[
  L('Can you look into it?','Você pode verificar isso?','Look into é investigar, verificar: can you look into it? O it fica no fim.','neutro'),
  L('Sorry, I have to bail tonight.','Desculpa, vou ter que furar hoje.','Bail (on a plan) é furar, desistir de um plano em cima da hora. Informal.','gíria'),
  L('Can I crash at your place?','Posso dormir na sua casa?','Crash at someone’s place é dormir na casa de alguém, informal.','gíria'),
  L('We need to sort this out.','Precisamos resolver isso.','Sort out é resolver, organizar: we need to sort this out.')],
  quiz:Q('Seu amigo escreve “I have to bail, sorry”. O que aconteceu?','Ele vai furar o compromisso.',['Ele vai pagar a fiança.','Ele vai jogar bola.','Ele vai chegar mais cedo.'],'Bail (on something) = desistir de última hora.')},
 'capstone-u71':{intro:'Em e-mails e reuniões, phrasal verbs ficam neutros: reach out, follow up, circle back, loop someone in.',lines:[
  L('I’ll loop in Sarah.','Vou incluir a Sarah na conversa.','Loop someone in é incluir alguém na conversa ou no e-mail: I’ll loop in Sarah.','neutro'),
  L('Let’s circle back to this tomorrow.','Vamos voltar a isso amanhã.','Circle back to é voltar a um assunto depois, linguagem de escritório.','neutro'),
  L('I’m following up on our call.','Estou retomando nossa ligação.','Follow up on something é dar seguimento: I’m following up on our call.','neutro'),
  L('Feel free to reach out.','Fique à vontade para entrar em contato.','Feel free to + verbo é “fique à vontade para”. Reach out = entrar em contato.','neutro')],
  quiz:Q('Como dizer num e-mail “vou incluir o João na conversa”?','I’ll loop in João.',['I’ll circle João.','I’ll put João inside.','I’ll include João to loop.'],'Loop someone in = incluir alguém, deixar a par.')},
 'u72-avancado':{intro:'Expressões idiomáticas comuns: break the ice, hit the nail on the head, a piece of cake, under the weather.',lines:[
  L('I’m feeling a bit under the weather.','Tô meio indisposto.','I’m feeling a bit under the weather avisa que está meio mal sem dar detalhes.'),
  L('You hit the nail on the head.','Você acertou em cheio.','Hit the nail on the head = acertar exatamente.'),
  L('The exam was a piece of cake.','A prova foi moleza.','A piece of cake é algo muito fácil: a prova foi moleza.'),
  L('Let’s break the ice.','Vamos quebrar o gelo.','Break the ice é quebrar o gelo, começar a conversa num grupo.')],
  quiz:Q('Um colega diz “I’m a bit under the weather”. Como ele está?','Meio doente, indisposto.',['Com frio por causa da chuva.','Triste com o clima.','Muito animado.'],'Under the weather é estar um pouco doente, indisposto, não muito grave.')},
 'capstone-u72':{intro:'Colocações soam nativas: make a decision, take a break, pay attention, heavy traffic, strong coffee.',lines:[
  L('Let’s take a quick break.','Vamos fazer uma pausa rápida.','Pausa se faz com take: take a break. Make a break é calco do português.'),
  L('The traffic was really heavy.','O trânsito estava muito pesado.','Trânsito forte em inglês é heavy traffic, nunca strong traffic. É uma colocação fixa.'),
  L('I like my coffee strong.','Gosto do café forte.','Café forte é strong coffee, não heavy coffee. Cada nome tem o adjetivo que combina.','neutro'),
  L('She burst into tears.','Ela caiu no choro.','Burst into tears é cair no choro de repente. Burst não muda no passado.')],
  quiz:Q('Qual combinação é a natural em inglês?','heavy traffic',['strong traffic','fat traffic','big traffic of cars'],'Traffic combina com heavy (pesado) ou light (leve).')},
 'u73-avancado':{intro:'Em ensaios falados e debates: The evidence suggests…, It’s worth noting that…, That said…',lines:[
  L('It’s worth noting that the study was small.','Vale notar que o estudo era pequeno.','It’s worth noting that… destaca uma ressalva importante: vale notar que.','neutro'),
  L('The evidence suggests otherwise.','As evidências sugerem o contrário.','Otherwise, no fim, é “o contrário”: the evidence suggests otherwise.','neutro'),
  L('We can’t rule it out.','Não podemos descartar isso.','Rule out é descartar uma possibilidade: we can’t rule it out.'),
  L('It’s not black and white.','Não é preto no branco.','Black and white é “preto no branco”, simples e claro. It’s not black and white = é complicado.')],
  quiz:Q('Como dizer “não podemos descartar essa possibilidade”?','We can’t rule it out.',['We can’t rule out of it.','We can’t discard out it.','We can’t put it off.'],'Rule out é descartar uma possibilidade: we can’t rule it out. Put off seria adiar.')},
 'lab-u73':{intro:'Ponderar limitações: On the flip side…, The catch is…, It’s a trade-off.',lines:[
  L('The catch is it only works offline.','O problema é que só funciona offline.','The catch is… revela o porém escondido: the catch is it only works offline.'),
  L('On the flip side, it’s free.','Por outro lado, é de graça.','On the flip side é “por outro lado”, mais informal que on the other hand.'),
  L('It’s a trade-off.','É uma troca: ganha de um lado, perde do outro.','A trade-off é uma troca: ganha-se algo e perde-se outra coisa.'),
  L('It’s too good to be true.','É bom demais para ser verdade.','Too good to be true mostra desconfiança: bom demais para ser verdade.')],
  quiz:Q('Uma oferta parece perfeita, mas tem um porém. Como perguntar qual é?','What’s the catch?',['What’s the fish?','What’s the trap of it?','Where is the but?'],'What’s the catch? pergunta qual é o porém de uma oferta boa demais.')},
 'u74-avancado':{intro:'Em palestras e podcasts, ouça os marcadores: So here’s the thing…, Let me give you an example…, The bottom line is…',lines:[
  L('So here’s the thing.','Então, a questão é a seguinte.','So here’s the thing abre a ideia principal: a questão é a seguinte.'),
  L('Let me give you an example.','Deixa eu dar um exemplo.','Let me give you an example introduz um exemplo sem rodeios.','neutro'),
  L('The bottom line is, we need more data.','No fim das contas, precisamos de mais dados.','The bottom line é o essencial, a conclusão: the bottom line is…'),
  L('Now, you might be thinking…','Agora, vocês podem estar pensando…','Now, you might be thinking… antecipa a objeção do público numa apresentação.')],
  quiz:Q('Numa palestra, o que o marcador “The bottom line is…” introduz?','A conclusão principal.',['Uma piada.','O título do slide.','Uma pergunta ao público.'],'The bottom line = o resumo essencial, a conclusão.')},
 'lab-u74':{intro:'Identificar tese, ressalva e exemplo na escuta: My point is…, Granted…, Take…, for instance.',lines:[
  L('My point is, we can do better.','Meu ponto é: podemos fazer melhor.','My point is… deixa a tese explícita: o que eu quero dizer é que…'),
  L('Take Finland, for instance.','Veja a Finlândia, por exemplo.','Take X, for instance é “veja X, por exemplo”. For instance = for example.','neutro'),
  L('Now, that’s not the whole story.','Mas essa não é a história toda.','That’s not the whole story faz uma ressalva: isso não é tudo.'),
  L('Does that make sense?','Faz sentido?','Does that make sense? checa se o público entendeu: faz sentido?')],
  quiz:Q('Na palestra, a frase “Now, that’s not the whole story” sinaliza:','Uma ressalva ou complicação.',['O fim da palestra.','Uma piada.','Uma pergunta ao público.'],'Not the whole story = há mais a considerar.')},
 'u75-avancado':{intro:'Revisão B2 na fala: deduzir, conceder, contra-argumentar e propor, com naturalidade.',lines:[
  L('It must’ve been a mix-up.','Deve ter sido uma confusão.','A mix-up é uma confusão, um engano. Must’ve been = deve ter sido.'),
  L('Granted, we were late, but so were they.','Tá, a gente atrasou, mas eles também.','So + auxiliar + sujeito é “também”: so were they (eles também). Granted concede antes.'),
  L('Why don’t we split the difference?','Por que não dividimos a diferença?','Split the difference é dividir a diferença, chegar a um meio-termo.'),
  L('Let’s keep each other posted.','Vamos nos manter informados.','Keep someone posted é manter alguém informado. Each other = um ao outro.')],
  quiz:Q('Como dizer “a gente se mantém informado”?','Let’s keep each other posted.',['Let’s post each other.','Let’s keep informed us.','Let’s mail each other posts.'],'Keep someone posted = manter alguém a par.')},
 'depth-u75':{intro:'Avaliar trade-offs em equipe: The upside is…, The downside is…, On balance…, It’s a no-brainer.',lines:[
  L('The upside is it’s fast.','A vantagem é que é rápido.','The upside is… apresenta a vantagem; the downside, a desvantagem.'),
  L('On balance, I’d go with option B.','Pesando tudo, eu ficaria com a opção B.','On balance é “pesando prós e contras”. Go with = escolher.','neutro'),
  L('Honestly, it’s a no-brainer.','Sinceramente, nem precisa pensar.','A no-brainer é uma escolha óbvia, que não exige pensar.'),
  L('Let’s weigh the pros and cons.','Vamos pesar os prós e contras.','Weigh é pesar; the pros and cons são os prós e contras.','neutro')],
  quiz:Q('O que significa “It’s a no-brainer”?','É uma escolha óbvia.',['É uma ideia sem sentido.','É algo para quem não pensa.','É muito difícil.'],'No-brainer = decisão tão óbvia que não exige pensar.')}
};
// Mais duas falas por lição, só para ler e ouvir (natural-en-b2-more.js).
for(const [id,more] of Object.entries(NATURAL_EN_B2_MORE))if(NATURAL_EN_B2[id])NATURAL_EN_B2[id].more=more;
