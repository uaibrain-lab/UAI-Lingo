// Inglês B1: como o ponto de cada lição aparece em conversas reais, com registro marcado.
// Mesmo formato de natural-en-a2.js; aplicado por natural-speech.js no build.
import {NATURAL_EN_B1_MORE} from './natural-en-b1-more.js';
const L=(en,pt,note,reg='informal')=>({source:en,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
export const NATURAL_EN_B1={
 'u32-fundamentos':{intro:'Ao contar o que estava acontecendo, nativos usam was/were + -ing com contrações e conectores como when, while e all of a sudden.',lines:[
  L('I was just leaving when you called.','Eu estava saindo quando você ligou.','Just = naquele exato momento.'),
  L('We were having dinner when the power went out.','A gente estava jantando quando a luz acabou.','Power went out = a luz acabou.'),
  L('While I was waiting, I scrolled through my phone.','Enquanto esperava, fiquei passando o celular.','Scroll through = rolar a tela.'),
  L('All of a sudden, everyone started laughing.','De repente, todo mundo começou a rir.','All of a sudden = de repente.')],
  quiz:Q('Como dizer “eu estava saindo quando você ligou”?','I was just leaving when you called.',['I just left when you were calling.','I was leave when you called.','I left while you call.'],'Ação em andamento (was leaving) interrompida por um evento (called).')},
 'applied-u32':{intro:'Em histórias, nativos marcam o cenário com was/were + -ing e a virada com e de repente: So I was walking home, and guess what…',lines:[
  L('So I was walking home, and this guy stops me…','Aí eu estava voltando para casa e um cara me para…','O presente (stops) dá emoção à narrativa.'),
  L('It was pouring, and I wasn’t wearing a jacket.','Estava chovendo muito e eu estava sem casaco.','Pour = chover forte.'),
  L('What were you doing at two in the morning?','O que você estava fazendo às duas da manhã?','Pergunta com past continuous.','neutro'),
  L('I wasn’t paying attention, sorry.','Eu não estava prestando atenção, desculpa.','Pay attention = prestar atenção.','neutro')],
  quiz:Q('Você se distraiu e perdeu o que foi dito. Como se desculpa?','Sorry, I wasn’t paying attention.',['Sorry, I didn’t pay the attention.','Sorry, I wasn’t paying the attention of you.','Sorry, I no was attention.'],'Pay attention, sem artigo. No past continuous: wasn’t paying.')},
 'u33-fundamentos':{intro:'Na conversa, o present perfect aparece em novidades (I’ve just…, Have you heard…?) e o passado simples quando o momento importa.',lines:[
  L('Have you heard? Sam’s got a new job.','Você soube? O Sam arrumou emprego novo.','Have you heard? introduz uma novidade.'),
  L('I’ve been there a couple of times.','Já fui lá algumas vezes.','A couple of = umas duas, algumas.'),
  L('I went last year, actually.','Na verdade, fui no ano passado.','Com last year, passado simples.'),
  L('I haven’t seen him in ages.','Faz séculos que não o vejo.','In ages = há muito tempo (EUA).')],
  quiz:Q('Você quer contar uma novidade: “Você soube? A Ana se mudou.”','Have you heard? Ana’s moved.',['Did you hear yet? Ana moves.','Have you listened? Ana moved.','You heard? Ana has move.'],'Have you heard? é a abertura natural para novidades.')},
 'mastery-u33':{intro:'Experiências sem data usam present perfect; quando você conta o detalhe, passa para o passado simples.',lines:[
  L('Have you ever tried sushi? – Yeah, I had it in Tokyo.','Você já experimentou sushi? – Já, comi em Tóquio.','A pergunta usa perfect; o detalhe, passado.'),
  L('I’ve never been so scared in my life.','Nunca tive tanto medo na vida.','Never + perfect para exagero.'),
  L('We’ve known each other since kindergarten.','A gente se conhece desde o jardim de infância.','Since + ponto de partida.'),
  L('How long have you been learning English?','Há quanto tempo você estuda inglês?','Present perfect continuous para duração.','neutro')],
  quiz:Q('Como perguntar há quanto tempo alguém estuda inglês?','How long have you been learning English?',['How long are you learning English?','How much time you learn English?','Since when you learn English?'],'How long have you been + -ing? pergunta a duração até agora.')},
 'u34-fundamentos':{intro:'Hipóteses na fala usam I’d, if I were you e I wish com contrações: I’d go, I wouldn’t worry.',lines:[
  L('If I won the lottery, I’d quit my job.','Se eu ganhasse na loteria, largaria o emprego.','No segundo condicional, if + passado e would na outra parte: If I won the lottery, I’d quit. I’d = I would.'),
  L('If I were you, I wouldn’t worry.','Se eu fosse você, não me preocuparia.','If I were you é a forma padrão.','neutro'),
  L('I wish I had more time.','Queria ter mais tempo.','I wish + passado = desejo sobre o presente.'),
  L('What would you do?','O que você faria?','Pergunta para pedir opinião.','neutro')],
  quiz:Q('Como dar o conselho “se eu fosse você, não me preocuparia”?','If I were you, I wouldn’t worry.',['If I was you, I won’t worry.','If I am you, I wouldn’t worry.','If I were you, I don’t worry.'],'If I were you + would/wouldn’t é a estrutura do conselho.')},
 'context-u34':{intro:'Para comparar alternativas imaginárias: I’d rather…, It’d be easier if…, What if…?',lines:[
  L('I’d rather take the train, to be honest.','Pra ser sincero, eu preferiria ir de trem.','I’d rather = eu preferiria.'),
  L('It’d be way easier if we left early.','Seria bem mais fácil se a gente saísse cedo.','It’d = it would. Com if + passado, a hipótese é imaginária: it’d be easier if we left early.'),
  L('What if it rains?','E se chover?','What if…? levanta uma hipótese.'),
  L('I wouldn’t do that if I were you.','Eu não faria isso se fosse você.','Aviso educado.','neutro')],
  quiz:Q('Como levantar uma hipótese: “e se o voo atrasar?”','What if the flight’s delayed?',['What if the flight would delay?','And if the flight delays it?','How if the flight is delay?'],'What if + presente = e se…?')},
 'u41-fundamentos':{intro:'Na fala, that substitui who e which com frequência, e o pronome muitas vezes some: the guy (that) I met.',lines:[
  L('That’s the guy I told you about.','É o cara de quem te falei.','Pronome omitido e preposição no fim.'),
  L('The place we went to last night was amazing.','O lugar aonde fomos ontem à noite era incrível.','Sem which/that, preposição no fim.'),
  L('My friend who lives in Boston is coming.','Meu amigo que mora em Boston está vindo.','Who para pessoas.','neutro'),
  L('Is that the book that everyone’s talking about?','É esse o livro de que todo mundo está falando?','That para coisas.')],
  quiz:Q('Qual frase soa mais natural na conversa?','That’s the restaurant I was talking about.',['That’s the restaurant about which I was talking.','That’s the restaurant what I was talking about.','That’s the restaurant I was talking about it.'],'Na fala, o pronome relativo some e a preposição vai para o fim.')},
 'context-u41':{intro:'Para dar contexto sobre alguém ou algo na conversa, nativos encaixam orações com vírgula e expressões como who, by the way.',lines:[
  L('My boss, who’s super chill, said it’s fine.','Meu chefe, que é super tranquilo, disse que tudo bem.','Oração entre vírgulas acrescenta informação.'),
  L('We stayed at an Airbnb, which was way cheaper.','Ficamos num Airbnb, o que foi bem mais barato.','Which retomando a frase inteira.'),
  L('The woman whose car got towed was furious.','A mulher cujo carro foi guinchado ficou furiosa.','Whose = cujo, cuja, e indica posse: the woman whose car got towed = a mulher cujo carro foi guinchado.','neutro'),
  L('That’s where I grew up.','Foi ali que eu cresci.','Where para lugares.')],
  quiz:Q('Como dizer “ficamos com meus primos, o que foi divertido”?','We stayed with my cousins, which was fun.',['We stayed with my cousins, what was fun.','We stayed with my cousins, that was fun.','We stayed with my cousins, who was fun.'],'Which, depois de vírgula, pode retomar a ideia inteira.')},
 'u42-fundamentos':{intro:'Na fala, a passiva aparece muito com get: My phone got stolen, We got stuck in traffic.',lines:[
  L('My phone got stolen.','Meu celular foi roubado.','Get + particípio = passiva informal.'),
  L('We got stuck in traffic.','A gente ficou preso no trânsito.','Get stuck = ficar preso.'),
  L('The flight’s been cancelled.','O voo foi cancelado.','Passiva no present perfect.','neutro'),
  L('It was made in China.','Foi feito na China.','Passiva clássica.','neutro')],
  quiz:Q('Como contar, do jeito falado, que sua bicicleta foi roubada?','My bike got stolen.',['My bike was stole.','My bike got steal.','My bike was robbed.'],'Get + particípio é a passiva da conversa: got stolen. Rob é para a pessoa ou o lugar roubado (I was robbed); a coisa é stolen.')},
 'mastery-u42':{intro:'Quando quem fez importa, nativos dizem by; quando não, evitam com they ou a passiva: They’re fixing the road / The road’s being fixed.',lines:[
  L('They’re fixing the road outside.','Estão consertando a rua aqui fora.','They impessoal: alguém, não se sabe quem.'),
  L('The road’s being fixed.','A rua está sendo consertada.','Passiva no presente contínuo.','neutro'),
  L('It was designed by a local artist.','Foi projetado por um artista local.','By quando o agente importa.','neutro'),
  L('Mistakes were made.','Erros foram cometidos.','Clássico para não assumir a culpa.')],
  quiz:Q('Por que alguém diria “Mistakes were made” em vez de “I made mistakes”?','Para evitar dizer quem errou.',['Para soar mais informal.','Porque é a única forma correta.','Para dizer que os erros foram pequenos.'],'A passiva sem agente esconde o responsável.')},
 'u49-base':{intro:'Ao recontar uma conversa, nativos usam said, told me e muito o like: And she was like, “No way!”',lines:[
  L('He said he’d be here by six.','Ele disse que estaria aqui às seis.','No discurso indireto, will vira would: « I’ll be here by six » → he said he’d be here by six.'),
  L('She told me not to worry.','Ela me disse para não me preocupar.','Ordem no discurso indireto: tell + pessoa + (not) to + verbo. She told me not to worry.'),
  L('And she was like, “No way!”','E ela foi tipo: “Não acredito!”','Be like = dizer, reagir. Muito usado na fala jovem.','gíria'),
  L('He asked if I was okay.','Ele perguntou se eu estava bem.','Ask if = perguntar se.','neutro')],
  quiz:Q('Na fala informal, “And he was like, ‘Seriously?’” significa:','E ele disse/reagiu: “Sério?”',['E ele era parecido com “Sério?”.','E ele gostou do “Sério?”.','E ele estava sério.'],'Be like introduz uma fala ou reação na conversa informal.')},
 'applied-u49':{intro:'Para relatar sem distorcer: according to, she mentioned that, he claimed that. Cada verbo mostra quanto você acredita.',lines:[
  L('She mentioned that the deadline moved.','Ela comentou que o prazo mudou.','Mention = comentar de passagem.','neutro'),
  L('He claimed he didn’t know.','Ele alegou que não sabia.','Claim = alegar, com dúvida.','neutro'),
  L('According to Tom, the meeting’s off.','Segundo o Tom, a reunião foi cancelada.','Be off = estar cancelado.'),
  L('They promised they’d call back.','Eles prometeram que ligariam de volta.','Promise + would.','neutro')],
  quiz:Q('Qual verbo de relato mostra dúvida sobre o que a pessoa disse?','claimed',['said','mentioned','explained'],'Claim = alegar. Indica que você não tem certeza de que é verdade.')},
 'u50-base':{intro:'Phrasal verbs são a base da fala: figure out, come up with, run into, put off. Em textos formais aparecem menos.',lines:[
  L('I can’t figure it out.','Não consigo entender / resolver isso.','Figure out = descobrir, entender.'),
  L('I ran into an old friend yesterday.','Encontrei um velho amigo por acaso ontem.','Run into = encontrar por acaso.'),
  L('Let’s put it off until next week.','Vamos adiar para a semana que vem.','Put off = adiar.'),
  L('She came up with a great idea.','Ela teve uma ótima ideia.','Come up with = criar, ter (ideia).')],
  quiz:Q('O que significa “I ran into my teacher at the mall”?','Encontrei meu professor por acaso no shopping.',['Corri até meu professor no shopping.','Bati no meu professor no shopping.','Fugi do meu professor no shopping.'],'Run into someone = topar com alguém por acaso.')},
 'capstone-u50':{intro:'Em atendimento e trabalho: hold on, put you through, look into it, get back to you.',lines:[
  L('Hold on a sec, please.','Só um segundo, por favor.','Hold on = aguarde.'),
  L('I’ll put you through to the manager.','Vou transferir você para o gerente.','Put through = transferir ligação.','neutro'),
  L('We’ll look into it.','Vamos verificar isso.','Look into = investigar.','neutro'),
  L('I’ll get back to you by Friday.','Te dou um retorno até sexta.','Get back to = responder depois.','neutro')],
  quiz:Q('No trabalho, como prometer uma resposta até amanhã?','I’ll get back to you by tomorrow.',['I’ll come back you until tomorrow.','I’ll return you for tomorrow.','I’ll answer back you tomorrow by.'],'Get back to someone = dar retorno. By = até (prazo).')},
 'u51-base':{intro:'Ao resolver problemas, nativos suavizam: I was wondering if…, Would it be possible to…?, No worries if not.',lines:[
  L('I was wondering if you could help me.','Eu queria saber se você poderia me ajudar.','I was wondering if you could… é um dos pedidos mais educados: o passado contínuo suaviza.','neutro'),
  L('Would it be possible to change the date?','Seria possível mudar a data?','Muito usado em atendimento.','neutro'),
  L('No worries if not!','Sem problemas se não der!','Tira a pressão do pedido.'),
  L('What seems to be the problem?','Qual parece ser o problema?','Pergunta de quem atende.','neutro')],
  quiz:Q('Como fazer um pedido bem educado: “queria saber se você poderia…”?','I was wondering if you could…',['I was asking me if you can…','I’m wonder if you could…','I wondered you could…'],'I was wondering if… é a forma educada mais comum.')},
 'capstone-u51':{intro:'Em equipe: Here’s the thing, How about we…?, Let’s figure it out together, That works for me.',lines:[
  L('Here’s the thing: we’re short on time.','A questão é a seguinte: estamos sem tempo.','Here’s the thing introduz o problema.'),
  L('How about we split the work?','Que tal a gente dividir o trabalho?','How about we…? propõe solução.'),
  L('That works for me.','Por mim, tudo bem.','Aceita a proposta.','neutro'),
  L('Let’s touch base tomorrow.','Vamos nos falar amanhã.','Touch base = alinhar rapidamente.','neutro')],
  quiz:Q('Como propor “que tal a gente dividir a conta?”','How about we split the bill?',['How about if splitting the bill?','What about we to split the bill?','What do you think to split the bill?'],'How about we + verbo base? propõe uma solução.')},
 'u52-base':{intro:'Ao opinar com argumento na fala: The way I see it…, For example…, That said…',lines:[
  L('The way I see it, it’s worth the money.','Do meu ponto de vista, vale o dinheiro.','The way I see it = na minha opinião.'),
  L('Take my sister, for example.','Veja minha irmã, por exemplo.','Take X, for example = introduz exemplo.'),
  L('That said, it’s not for everyone.','Dito isso, não é para todo mundo.','That said = mesmo assim.','neutro'),
  L('It’s worth it.','Vale a pena.','Worth it = valer a pena.')],
  quiz:Q('Como dizer “vale a pena” em inglês?','It’s worth it.',['It’s worth the pain.','It values the pain.','It’s worthy pain.'],'It’s worth it = vale a pena.')},
 'mastery-u52':{intro:'Para contra-argumentar: Sure, but…, I get that, but…, Even so…, Not necessarily.',lines:[
  L('Sure, but it’s still expensive.','Tá, mas continua caro.','Sure, but concede e contrapõe.'),
  L('I get that, but think about the long run.','Entendo, mas pensa a longo prazo.','In the long run = a longo prazo.'),
  L('Not necessarily.','Não necessariamente.','Discordância curta e educada.','neutro'),
  L('Even so, I’d give it a try.','Mesmo assim, eu tentaria.','Give it a try = tentar.')],
  quiz:Q('Alguém diz que caro é sempre melhor. Como discordar de forma curta e educada?','Not necessarily.',['No necessary.','Not obligatory.','Necessarily no.'],'Not necessarily = não necessariamente.')},
 'u65-avancado':{intro:'Em entrevistas e podcasts, ouça marcadores de opinião e de fonte: In my experience…, From what I’ve seen…, Studies show…',lines:[
  L('In my experience, it really depends.','Pela minha experiência, depende muito.','Marca opinião pessoal.','neutro'),
  L('From what I’ve seen, people love it.','Pelo que vi, as pessoas adoram.','Generalização a partir da experiência.'),
  L('That’s a great question.','Ótima pergunta.','Comum em entrevistas, às vezes para ganhar tempo.','neutro'),
  L('I mean, it’s complicated.','Quer dizer, é complicado.','I mean introduz esclarecimento ou hesitação.')],
  quiz:Q('Num podcast, o convidado diz “From what I’ve seen…”. O que isso indica?','Que ele vai falar a partir da própria experiência.',['Que ele vai citar uma pesquisa científica.','Que ele vai mostrar um vídeo.','Que ele não sabe nada do assunto.'],'From what I’ve seen = pelo que eu vi. Opinião baseada em experiência.')},
 'depth-u65':{intro:'Para avaliar uma entrevista, separe certeza de suspeita: We found… x We think… x It might be…',lines:[
  L('We’re pretty sure it’s the battery.','Temos quase certeza de que é a bateria.','Pretty sure = bastante certeza.'),
  L('It might be a coincidence.','Pode ser coincidência.','Might indica uma possibilidade fraca: it might be a coincidence = pode ser coincidência.','neutro'),
  L('There’s no evidence for that yet.','Ainda não há evidência disso.','Evidence é incontável: não tem plural nem a. Diga some evidence ou a piece of evidence.','neutro'),
  L('I wouldn’t jump to conclusions.','Eu não tiraria conclusões precipitadas.','Jump to conclusions = precipitar-se.')],
  quiz:Q('O que significa “Don’t jump to conclusions”?','Não tire conclusões precipitadas.',['Não pule as conclusões do texto.','Não chegue ao fim.','Não pule de alegria.'],'Jump to conclusions = concluir rápido demais, sem provas.')},
 'u66-avancado':{intro:'Discordar com respeito: I see where you’re coming from, but…, I’m not sure I agree, Let me play devil’s advocate.',lines:[
  L('I see where you’re coming from, but…','Entendo seu ponto de vista, mas…','Reconhece a lógica do outro.','neutro'),
  L('I’m not sure I agree with that.','Não sei se concordo com isso.','Discordância suave.','neutro'),
  L('Let me play devil’s advocate here.','Deixa eu bancar o advogado do diabo.','Defender o lado oposto para testar a ideia.'),
  L('Fair point.','Bom argumento.','Reconhece um argumento do outro.')],
  quiz:Q('Como reconhecer a lógica de alguém antes de discordar?','I see where you’re coming from, but…',['I see from where you come, but…','I know where you came, but…','I look your coming, but…'],'I see where you’re coming from = entendo o seu ponto de vista.')},
 'lab-u66':{intro:'Para não interromper e ainda entrar na conversa: Can I just jump in?, Sorry, go ahead, Just to add to that…',lines:[
  L('Can I just jump in here?','Posso só dar um pitaco?','Jump in = entrar na conversa.'),
  L('Sorry, go ahead.','Desculpa, pode falar.','Quando duas pessoas falam juntas.','neutro'),
  L('Just to add to that…','Só para complementar…','Acrescenta ao ponto anterior.','neutro'),
  L('Could you clarify what you mean?','Pode esclarecer o que você quer dizer?','Pedido formal de esclarecimento.','neutro')],
  quiz:Q('Você e outra pessoa começam a falar ao mesmo tempo. O que diz?','Sorry, go ahead.',['Sorry, go front.','Sorry, you first talk.','Sorry, follow.'],'Go ahead = pode falar, vá em frente.')},
 'u67-avancado':{intro:'E-mails com argumento: I’m reaching out because…, I’d appreciate it if…, Would you be open to…?',lines:[
  L('I’m reaching out about the invoice.','Estou entrando em contato sobre a fatura.','Reach out = entrar em contato.','neutro'),
  L('I’d appreciate it if you could check.','Eu agradeceria se você pudesse verificar.','Pedido formal e educado.','neutro'),
  L('Would you be open to a quick call?','Você toparia uma ligação rápida?','Open to = disposto a.','neutro'),
  L('Thanks in advance!','Desde já, obrigado!','Fecho comum de e-mail.','neutro')],
  quiz:Q('Como começar um e-mail dizendo “estou entrando em contato sobre…”?','I’m reaching out about…',['I’m reaching you out for…','I’m entering in contact about…','I contact out about…'],'Reach out = entrar em contato. Muito usado em e-mails de trabalho.')},
 'capstone-u67':{intro:'Para insistir educadamente: Just following up on…, As mentioned…, I understand, however…',lines:[
  L('Just following up on my last email.','Só retomando meu último e-mail.','Follow up = dar seguimento.','neutro'),
  L('As I mentioned, the deadline is Friday.','Como mencionei, o prazo é sexta.','Retoma algo já dito.','neutro'),
  L('I understand the delay; however, we need an answer.','Entendo o atraso; no entanto, precisamos de uma resposta.','However é formal e vem depois de ponto e vírgula ou ponto, seguido de vírgula: …; however, we need…','neutro'),
  L('Let me know if you have any questions.','Qualquer dúvida, me avise.','Fecho padrão.','neutro')],
  quiz:Q('Como cobrar uma resposta educadamente num e-mail?','Just following up on my last email.',['Why you didn’t answer my email?','I am waiting your answer since days.','Answer my last email, please now.'],'Just following up… é a cobrança educada padrão.')},
 'u68-avancado':{intro:'Notícias usam reportedly, allegedly, sources say. Na conversa, as pessoas dizem I read that… ou Apparently…',lines:[
  L('Apparently, the store’s closing down.','Parece que a loja vai fechar.','Apparently = pelo que dizem.'),
  L('I read somewhere that it’s not true.','Li em algum lugar que não é verdade.','Somewhere = em algum lugar.'),
  L('The suspect allegedly fled the scene.','O suspeito teria fugido do local.','Allegedly = supostamente.','neutro'),
  L('Take it with a grain of salt.','Não leve isso tão a sério.','With a grain of salt = com desconfiança.')],
  quiz:Q('O que significa “take it with a grain of salt”?','Desconfiar um pouco, não acreditar totalmente.',['Temperar a comida.','Aceitar como verdade absoluta.','Fazer algo devagar.'],'With a grain of salt = com ceticismo.')},
 'lab-u68':{intro:'Para checar uma notícia na conversa: Where did you hear that?, Is that confirmed?, That headline’s misleading.',lines:[
  L('Where did you hear that?','Onde você ouviu isso?','Pergunta pela fonte.','neutro'),
  L('Is that actually confirmed?','Isso é confirmado mesmo?','Actually = de fato.'),
  L('The headline’s kind of misleading.','A manchete é meio enganosa.','Misleading = enganoso.'),
  L('Let’s fact-check it.','Vamos checar os fatos.','Fact-check = verificar.')],
  quiz:Q('Como perguntar a fonte de uma notícia que um amigo contou?','Where did you hear that?',['Where you heard that from it?','From where did you listen that?','Who told you that from?'],'Where did you hear that? pergunta de onde veio a informação.')},
 'u69-avancado':{intro:'Revisão B1 na fala: relatar, justificar, supor e propor, tudo com marcadores naturais como The main thing is…',lines:[
  L('The main thing is we stay on budget.','O principal é a gente não estourar o orçamento.','The main thing is = o mais importante é.'),
  L('It probably happened because nobody checked.','Provavelmente aconteceu porque ninguém conferiu.','Inferência moderada.','neutro'),
  L('Long story short, it worked out.','Resumindo, deu certo.','Work out = dar certo.'),
  L('Why don’t we try it next month?','Por que não testamos no mês que vem?','Why don’t we…? propõe.')],
  quiz:Q('Como dizer “no fim, deu certo”?','In the end, it worked out.',['In the end, it worked outside.','In the final, it gave right.','At the end, it worked.'],'Work out = dar certo, resolver-se.')},
 'depth-u69':{intro:'Para defender uma proposta: One option would be…, The downside is…, I think it’s worth a shot.',lines:[
  L('One option would be to start small.','Uma opção seria começar pequeno.','Would suaviza a proposta: one option would be to start small, em vez de we must start small.','neutro'),
  L('The downside is it takes longer.','A desvantagem é que demora mais.','Downside = ponto negativo.'),
  L('It’s worth a shot.','Vale a tentativa.','Worth a shot = vale tentar.'),
  L('What’s the worst that could happen?','O que de pior pode acontecer?','Argumento para tentar algo.')],
  quiz:Q('Como dizer “a desvantagem é o preço”?','The downside is the price.',['The down part is the price.','The disadvantage of is the price.','The underside is the price.'],'Downside = desvantagem. Upside = vantagem.')}
};
// Mais duas falas por lição, só para ler e ouvir (natural-en-b1-more.js).
for(const [id,more] of Object.entries(NATURAL_EN_B1_MORE))if(NATURAL_EN_B1[id])NATURAL_EN_B1[id].more=more;
