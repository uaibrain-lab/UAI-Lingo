// Inglês B1: como o ponto de cada lição aparece em conversas reais, com registro marcado.
// Mesmo formato de natural-en-a2.js; aplicado por natural-speech.js no build.
import {NATURAL_EN_B1_MORE} from './natural-en-b1-more.js';
const L=(en,pt,note,reg='informal')=>({source:en,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
export const NATURAL_EN_B1={
 'u32-fundamentos':{intro:'Ao contar o que estava acontecendo, nativos usam was/were + -ing com contrações e conectores como when, while e all of a sudden.',lines:[
  L('I was just leaving when you called.','Eu estava saindo quando você ligou.','Was just leaving: just marca o exato momento em que a ligação interrompeu a ação.'),
  L('We were having dinner when the power went out.','A gente estava jantando quando a luz acabou.','O past continuous (were having) mostra a ação em andamento; o simple past (went out) é o que a interrompeu. Power went out = a luz acabou.'),
  L('While I was waiting, I scrolled through my phone.','Enquanto esperava, fiquei passando o celular.','While + past continuous dá a ação de fundo; scroll through é rolar a tela.'),
  L('All of a sudden, everyone started laughing.','De repente, todo mundo começou a rir.','All of a sudden é “de repente”, e abre a mudança na história.')],
  quiz:Q('Como dizer “eu estava saindo quando você ligou”?','I was just leaving when you called.',['I just left when you were calling.','I was leave when you called.','I left while you call.'],'Ação em andamento (was leaving) interrompida por um evento (called).')},
 'applied-u32':{intro:'Em histórias, nativos marcam o cenário com was/were + -ing e a virada com e de repente: So I was walking home, and guess what…',lines:[
  L('So I was walking home, and this guy stops me…','Aí eu estava voltando para casa e um cara me para…','O presente (stops) dá emoção à narrativa.'),
  L('It was pouring, and I wasn’t wearing a jacket.','Estava chovendo muito e eu estava sem casaco.','Pour, para chuva, é chover forte: it was pouring. O past continuous descreve a cena.'),
  L('What were you doing at two in the morning?','O que você estava fazendo às duas da manhã?','What were you doing…? pergunta o que estava em andamento num momento do passado.','neutro'),
  L('I wasn’t paying attention, sorry.','Eu não estava prestando atenção, desculpa.','Pay attention é prestar atenção. O past continuous mostra o que estava acontecendo naquele momento.','neutro')],
  quiz:Q('Você se distraiu e perdeu o que foi dito. Como se desculpa?','Sorry, I wasn’t paying attention.',['Sorry, I didn’t pay the attention.','Sorry, I wasn’t paying the attention of you.','Sorry, I no was attention.'],'Pay attention, sem artigo. No past continuous: wasn’t paying.')},
 'u33-fundamentos':{intro:'Na conversa, o present perfect aparece em novidades (I’ve just…, Have you heard…?) e o passado simples quando o momento importa.',lines:[
  L('Have you heard? Sam’s got a new job.','Você soube? O Sam arrumou emprego novo.','Have you heard? anuncia uma novidade. Sam’s got = Sam has got (Sam tem).'),
  L('I’ve been there a couple of times.','Já fui lá algumas vezes.','Been there com present perfect conta experiências: I’ve been there. A couple of times = algumas vezes.'),
  L('I went last year, actually.','Na verdade, fui no ano passado.','Com um tempo terminado, como last year, o inglês usa o simple past: I went.'),
  L('I haven’t seen him in ages.','Faz séculos que não o vejo.','In ages (nos EUA) ou for ages é “há séculos”. O present perfect mostra que continua sem ver.')],
  quiz:Q('Você quer contar uma novidade: “Você soube? A Ana se mudou.”','Have you heard? Ana’s moved.',['Did you hear yet? Ana moves.','Have you listened? Ana moved.','You heard? Ana has move.'],'Have you heard? é a abertura natural para novidades.')},
 'mastery-u33':{intro:'Experiências sem data usam present perfect; quando você conta o detalhe, passa para o passado simples.',lines:[
  L('Have you ever tried sushi? – Yeah, I had it in Tokyo.','Você já experimentou sushi? – Já, comi em Tóquio.','A pergunta usa perfect; o detalhe, passado.'),
  L('I’ve never been so scared in my life.','Nunca tive tanto medo na vida.','Never + present perfect com so reforça: I’ve never been so scared (nunca tive tanto medo).'),
  L('We’ve known each other since kindergarten.','A gente se conhece desde o jardim de infância.','Since + ponto de início com present perfect: we’ve known each other since kindergarten. Know não vai para o contínuo.'),
  L('How long have you been learning English?','Há quanto tempo você estuda inglês?','Present perfect continuous para duração.','neutro')],
  quiz:Q('Como perguntar há quanto tempo alguém estuda inglês?','How long have you been learning English?',['How long are you learning English?','How much time you learn English?','Since when you learn English?'],'How long have you been + -ing? pergunta a duração até agora.')},
 'u34-fundamentos':{intro:'Hipóteses na fala usam I’d, if I were you e I wish com contrações: I’d go, I wouldn’t worry.',lines:[
  L('If I won the lottery, I’d quit my job.','Se eu ganhasse na loteria, largaria o emprego.','No segundo condicional, if + passado e would na outra parte: If I won the lottery, I’d quit. I’d = I would.'),
  L('If I were you, I wouldn’t worry.','Se eu fosse você, não me preocuparia.','If I were you dá conselho; were vale para todas as pessoas. A outra parte usa would.','neutro'),
  L('I wish I had more time.','Queria ter mais tempo.','I wish + passado = desejo sobre o presente.'),
  L('What would you do?','O que você faria?','What would you do? pede a opinião do outro numa situação hipotética.','neutro')],
  quiz:Q('Como dar o conselho “se eu fosse você, não me preocuparia”?','If I were you, I wouldn’t worry.',['If I was you, I won’t worry.','If I am you, I wouldn’t worry.','If I were you, I don’t worry.'],'If I were you + would/wouldn’t é a estrutura do conselho.')},
 'context-u34':{intro:'Para comparar alternativas imaginárias: I’d rather…, It’d be easier if…, What if…?',lines:[
  L('I’d rather take the train, to be honest.','Pra ser sincero, eu preferiria ir de trem.','I’d rather + verbo básico, sem to: I’d rather take the train. To be honest suaviza.'),
  L('It’d be way easier if we left early.','Seria bem mais fácil se a gente saísse cedo.','It’d = it would. Com if + passado, a hipótese é imaginária: it’d be easier if we left early.'),
  L('What if it rains?','E se chover?','What if it rains? = e se chover? Depois de what if, o presente para algo possível.'),
  L('I wouldn’t do that if I were you.','Eu não faria isso se fosse você.','I wouldn’t… if I were you dá um aviso educado: eu não faria isso se fosse você.','neutro')],
  quiz:Q('Como levantar uma hipótese: “e se o voo atrasar?”','What if the flight’s delayed?',['What if the flight would delay?','And if the flight delays it?','How if the flight is delay?'],'What if + frase levanta uma hipótese: e se…? What if the flight’s delayed?')},
 'u41-fundamentos':{intro:'Na fala, that substitui who e which com frequência, e o pronome muitas vezes some: the guy (that) I met.',lines:[
  L('That’s the guy I told you about.','É o cara de quem te falei.','That’s the guy I told you about: sem who e com about no fim, como se fala.'),
  L('The place we went to last night was amazing.','O lugar aonde fomos ontem à noite era incrível.','Na fala, o pronome relativo cai e a preposição vai para o fim: the place we went to.'),
  L('My friend who lives in Boston is coming.','Meu amigo que mora em Boston está vindo.','Who retoma pessoas: my friend who lives in Boston. Is coming = está vindo, combinado.','neutro'),
  L('Is that the book that everyone’s talking about?','É esse o livro de que todo mundo está falando?','That retoma coisas; who, pessoas. Talk about: a preposição fica no fim.')],
  quiz:Q('Qual frase soa mais natural na conversa?','That’s the restaurant I was talking about.',['That’s the restaurant about which I was talking.','That’s the restaurant what I was talking about.','That’s the restaurant I was talking about it.'],'Na fala, o pronome relativo some e a preposição vai para o fim.')},
 'context-u41':{intro:'Para dar contexto sobre alguém ou algo na conversa, nativos encaixam orações com vírgula e expressões como who, by the way.',lines:[
  L('My boss, who’s super chill, said it’s fine.','Meu chefe, que é super tranquilo, disse que tudo bem.','Oração entre vírgulas acrescenta informação.'),
  L('We stayed at an Airbnb, which was way cheaper.','Ficamos num Airbnb, o que foi bem mais barato.','Depois de vírgula, which retoma a frase inteira: which was way cheaper (o que foi bem mais barato).'),
  L('The woman whose car got towed was furious.','A mulher cujo carro foi guinchado ficou furiosa.','Whose = cujo, cuja, e indica posse: the woman whose car got towed = a mulher cujo carro foi guinchado.','neutro'),
  L('That’s where I grew up.','Foi ali que eu cresci.','Where retoma um lugar: that’s where I grew up. Grow up = crescer, ser criado.')],
  quiz:Q('Como dizer “ficamos com meus primos, o que foi divertido”?','We stayed with my cousins, which was fun.',['We stayed with my cousins, what was fun.','We stayed with my cousins, that was fun.','We stayed with my cousins, who was fun.'],'Which, depois de vírgula, pode retomar a ideia inteira.')},
 'u42-fundamentos':{intro:'Na fala, a passiva aparece muito com get: My phone got stolen, We got stuck in traffic.',lines:[
  L('My phone got stolen.','Meu celular foi roubado.','Get + particípio é a passiva informal: my phone got stolen (roubaram meu celular).'),
  L('We got stuck in traffic.','A gente ficou preso no trânsito.','Get stuck é ficar preso: we got stuck in traffic. Get + particípio aparece muito na fala.'),
  L('The flight’s been cancelled.','O voo foi cancelado.','Has been + particípio é a passiva no present perfect: o voo foi cancelado (e continua assim).','neutro'),
  L('It was made in China.','Foi feito na China.','Was + particípio é a passiva clássica: it was made in China. Made é o particípio de make.','neutro')],
  quiz:Q('Como contar, do jeito falado, que sua bicicleta foi roubada?','My bike got stolen.',['My bike was stole.','My bike got steal.','My bike was robbed.'],'Get + particípio é a passiva da conversa: got stolen. Rob é para a pessoa ou o lugar roubado (I was robbed); a coisa é stolen.')},
 'mastery-u42':{intro:'Quando quem fez importa, nativos dizem by; quando não, evitam com they ou a passiva: They’re fixing the road / The road’s being fixed.',lines:[
  L('They’re fixing the road outside.','Estão consertando a rua aqui fora.','They impessoal: alguém, não se sabe quem.'),
  L('The road’s being fixed.','A rua está sendo consertada.','Is being + particípio é a passiva em andamento: the road’s being fixed (está sendo consertada).','neutro'),
  L('It was designed by a local artist.','Foi projetado por um artista local.','Use by só quando quem fez importa: it was designed by a local artist.','neutro'),
  L('Mistakes were made.','Erros foram cometidos.','Mistakes were made usa a passiva para não dizer quem errou: clássico de quem evita a culpa.')],
  quiz:Q('Por que alguém diria “Mistakes were made” em vez de “I made mistakes”?','Para evitar dizer quem errou.',['Para soar mais informal.','Porque é a única forma correta.','Para dizer que os erros foram pequenos.'],'A passiva sem agente esconde o responsável.')},
 'u49-base':{intro:'Ao recontar uma conversa, nativos usam said, told me e muito o like: And she was like, “No way!”',lines:[
  L('He said he’d be here by six.','Ele disse que estaria aqui às seis.','No discurso indireto, will vira would: « I’ll be here by six » → he said he’d be here by six.'),
  L('She told me not to worry.','Ela me disse para não me preocupar.','Ordem no discurso indireto: tell + pessoa + (not) to + verbo. She told me not to worry.'),
  L('And she was like, “No way!”','E ela foi tipo: “Não acredito!”','Be like = dizer, reagir. Muito usado na fala jovem.','gíria'),
  L('He asked if I was okay.','Ele perguntou se eu estava bem.','No relato de pergunta, use if e a ordem normal: he asked if I was okay.','neutro')],
  quiz:Q('Na fala informal, “And he was like, ‘Seriously?’” significa:','E ele disse/reagiu: “Sério?”',['E ele era parecido com “Sério?”.','E ele gostou do “Sério?”.','E ele estava sério.'],'Be like introduz uma fala ou reação na conversa informal.')},
 'applied-u49':{intro:'Para relatar sem distorcer: according to, she mentioned that, he claimed that. Cada verbo mostra quanto você acredita.',lines:[
  L('She mentioned that the deadline moved.','Ela comentou que o prazo mudou.','Mention é comentar de passagem: she mentioned that the deadline moved.','neutro'),
  L('He claimed he didn’t know.','Ele alegou que não sabia.','Claim é alegar, e sugere dúvida sobre o que se diz. No relato, know vira didn’t know.','neutro'),
  L('According to Tom, the meeting’s off.','Segundo o Tom, a reunião foi cancelada.','According to + pessoa atribui a informação. The meeting’s off = a reunião foi cancelada.'),
  L('They promised they’d call back.','Eles prometeram que ligariam de volta.','No relato, will vira would: they promised they’d call back. Call back = ligar de volta.','neutro')],
  quiz:Q('Qual verbo de relato mostra dúvida sobre o que a pessoa disse?','claimed',['said','mentioned','explained'],'Claim = alegar. Indica que você não tem certeza de que é verdade.')},
 'u50-base':{intro:'Phrasal verbs são a base da fala: figure out, come up with, run into, put off. Em textos formais aparecem menos.',lines:[
  L('I can’t figure it out.','Não consigo entender / resolver isso.','Figure out é descobrir, entender: I can’t figure it out. O pronome it fica no meio.'),
  L('I ran into an old friend yesterday.','Encontrei um velho amigo por acaso ontem.','Run into someone é encontrar alguém por acaso. No passado: ran into.'),
  L('Let’s put it off until next week.','Vamos adiar para a semana que vem.','Put off é adiar: let’s put it off. O pronome it fica entre put e off.'),
  L('She came up with a great idea.','Ela teve uma ótima ideia.','Come up with é ter, criar uma ideia ou solução.')],
  quiz:Q('O que significa “I ran into my teacher at the mall”?','Encontrei meu professor por acaso no shopping.',['Corri até meu professor no shopping.','Bati no meu professor no shopping.','Fugi do meu professor no shopping.'],'Run into someone = topar com alguém por acaso.')},
 'capstone-u50':{intro:'Em atendimento e trabalho: hold on, put you through, look into it, get back to you.',lines:[
  L('Hold on a sec, please.','Só um segundo, por favor.','Hold on a sec pede para esperar um pouco ao telefone. Sec é second encurtado.'),
  L('I’ll put you through to the manager.','Vou transferir você para o gerente.','Put someone through é transferir uma ligação: I’ll put you through to the manager.','neutro'),
  L('We’ll look into it.','Vamos verificar isso.','Look into something é investigar, verificar: we’ll look into it.','neutro'),
  L('I’ll get back to you by Friday.','Te dou um retorno até sexta.','Get back to someone é dar um retorno depois. By Friday = até sexta, no máximo.','neutro')],
  quiz:Q('No trabalho, como prometer uma resposta até amanhã?','I’ll get back to you by tomorrow.',['I’ll come back you until tomorrow.','I’ll return you for tomorrow.','I’ll answer back you tomorrow by.'],'Get back to someone = dar retorno. By = até (prazo).')},
 'u51-base':{intro:'Ao resolver problemas, nativos suavizam: I was wondering if…, Would it be possible to…?, No worries if not.',lines:[
  L('I was wondering if you could help me.','Eu queria saber se você poderia me ajudar.','I was wondering if you could… é um dos pedidos mais educados: o passado contínuo suaviza.','neutro'),
  L('Would it be possible to change the date?','Seria possível mudar a data?','Would it be possible to…? é um pedido educado, muito usado em atendimento.','neutro'),
  L('No worries if not!','Sem problemas se não der!','No worries if not! tira a pressão de um pedido: sem problema se não der.'),
  L('What seems to be the problem?','Qual parece ser o problema?','What seems to be the problem? é a pergunta educada de quem atende uma reclamação.','neutro')],
  quiz:Q('Como fazer um pedido bem educado: “queria saber se você poderia…”?','I was wondering if you could…',['I was asking me if you can…','I’m wonder if you could…','I wondered you could…'],'I was wondering if… é a forma educada mais comum.')},
 'capstone-u51':{intro:'Em equipe: Here’s the thing, How about we…?, Let’s figure it out together, That works for me.',lines:[
  L('Here’s the thing: we’re short on time.','A questão é a seguinte: estamos sem tempo.','Here’s the thing: anuncia o problema principal. Be short on time = estar com pouco tempo.'),
  L('How about we split the work?','Que tal a gente dividir o trabalho?','How about we + verbo? propõe uma solução: how about we split the work?'),
  L('That works for me.','Por mim, tudo bem.','That works for me aceita uma proposta: por mim, tudo bem.','neutro'),
  L('Let’s touch base tomorrow.','Vamos nos falar amanhã.','Touch base é conversar rapidamente para alinhar, linguagem de escritório.','neutro')],
  quiz:Q('Como propor “que tal a gente dividir a conta?”','How about we split the bill?',['How about if splitting the bill?','What about we to split the bill?','What do you think to split the bill?'],'How about we + verbo base? propõe uma solução.')},
 'u52-base':{intro:'Ao opinar com argumento na fala: The way I see it…, For example…, That said…',lines:[
  L('The way I see it, it’s worth the money.','Do meu ponto de vista, vale o dinheiro.','The way I see it (do meu ponto de vista) dá a opinião. Worth the money = vale o preço.'),
  L('Take my sister, for example.','Veja minha irmã, por exemplo.','Take X, for example introduz um exemplo: veja X, por exemplo.'),
  L('That said, it’s not for everyone.','Dito isso, não é para todo mundo.','That said (dito isso) mantém o elogio e faz uma ressalva.','neutro'),
  L('It’s worth it.','Vale a pena.','Worth it vem no fim da frase: it’s worth it. Worth soa “uârth”, com th.')],
  quiz:Q('Como dizer “vale a pena” em inglês?','It’s worth it.',['It’s worth the pain.','It values the pain.','It’s worthy pain.'],'It’s worth it = vale a pena. Com verbo: it’s worth seeing (vale a pena ver).')},
 'mastery-u52':{intro:'Para contra-argumentar: Sure, but…, I get that, but…, Even so…, Not necessarily.',lines:[
  L('Sure, but it’s still expensive.','Tá, mas continua caro.','Sure, but… concede e contrapõe. Still aqui é “ainda assim”.'),
  L('I get that, but think about the long run.','Entendo, mas pensa a longo prazo.','I get that concede o ponto; in the long run é a longo prazo. Think about = pensar em.'),
  L('Not necessarily.','Não necessariamente.','Not necessarily discorda de leve: não necessariamente.','neutro'),
  L('Even so, I’d give it a try.','Mesmo assim, eu tentaria.','Even so (mesmo assim) mantém a posição; give it a try é dar uma chance, tentar.')],
  quiz:Q('Alguém diz que caro é sempre melhor. Como discordar de forma curta e educada?','Not necessarily.',['No necessary.','Not obligatory.','Necessarily no.'],'Not necessarily discorda de leve: não necessariamente. Bom para responder a generalizações.')},
 'u65-avancado':{intro:'Em entrevistas e podcasts, ouça marcadores de opinião e de fonte: In my experience…, From what I’ve seen…, Studies show…',lines:[
  L('In my experience, it really depends.','Pela minha experiência, depende muito.','In my experience marca a opinião como pessoal. It really depends = depende muito.','neutro'),
  L('From what I’ve seen, people love it.','Pelo que vi, as pessoas adoram.','From what I’ve seen generaliza a partir da própria experiência: pelo que vi.'),
  L('That’s a great question.','Ótima pergunta.','Comum em entrevistas, às vezes para ganhar tempo.','neutro'),
  L('I mean, it’s complicated.','Quer dizer, é complicado.','I mean introduz esclarecimento ou hesitação.')],
  quiz:Q('Num podcast, o convidado diz “From what I’ve seen…”. O que isso indica?','Que ele vai falar a partir da própria experiência.',['Que ele vai citar uma pesquisa científica.','Que ele vai mostrar um vídeo.','Que ele não sabe nada do assunto.'],'From what I’ve seen = pelo que eu vi. Opinião baseada em experiência.')},
 'depth-u65':{intro:'Para avaliar uma entrevista, separe certeza de suspeita: We found… x We think… x It might be…',lines:[
  L('We’re pretty sure it’s the battery.','Temos quase certeza de que é a bateria.','Pretty sure é “bastante certeza”, mas não total. Pretty aqui é “bem, bastante”.'),
  L('It might be a coincidence.','Pode ser coincidência.','Might indica uma possibilidade fraca: it might be a coincidence = pode ser coincidência.','neutro'),
  L('There’s no evidence for that yet.','Ainda não há evidência disso.','Evidence é incontável: não tem plural nem a. Diga some evidence ou a piece of evidence.','neutro'),
  L('I wouldn’t jump to conclusions.','Eu não tiraria conclusões precipitadas.','Jump to conclusions é tirar conclusões precipitadas. I wouldn’t… suaviza o conselho.')],
  quiz:Q('O que significa “Don’t jump to conclusions”?','Não tire conclusões precipitadas.',['Não pule as conclusões do texto.','Não chegue ao fim.','Não pule de alegria.'],'Jump to conclusions = concluir rápido demais, sem provas.')},
 'u66-avancado':{intro:'Discordar com respeito: I see where you’re coming from, but…, I’m not sure I agree, Let me play devil’s advocate.',lines:[
  L('I see where you’re coming from, but…','Entendo seu ponto de vista, mas…','I see where you’re coming from reconhece a lógica do outro antes do but.','neutro'),
  L('I’m not sure I agree with that.','Não sei se concordo com isso.','I’m not sure I agree with that discorda sem confronto: não sei se concordo.','neutro'),
  L('Let me play devil’s advocate here.','Deixa eu bancar o advogado do diabo.','Defender o lado oposto para testar a ideia.'),
  L('Fair point.','Bom argumento.','Fair point reconhece um bom argumento do outro: é verdade.')],
  quiz:Q('Como reconhecer a lógica de alguém antes de discordar?','I see where you’re coming from, but…',['I see from where you come, but…','I know where you came, but…','I look your coming, but…'],'I see where you’re coming from = entendo o seu ponto de vista.')},
 'lab-u66':{intro:'Para não interromper e ainda entrar na conversa: Can I just jump in?, Sorry, go ahead, Just to add to that…',lines:[
  L('Can I just jump in here?','Posso só dar um pitaco?','Jump in é entrar na conversa: can I just jump in here? Just suaviza a interrupção.'),
  L('Sorry, go ahead.','Desculpa, pode falar.','Go ahead é “pode falar, vá em frente”. Sorry abre o gesto com educação.','neutro'),
  L('Just to add to that…','Só para complementar…','Just to add to that… acrescenta algo ao ponto anterior sem tomar a palavra de vez.','neutro'),
  L('Could you clarify what you mean?','Pode esclarecer o que você quer dizer?','Clarify é esclarecer. Could you…? deixa o pedido formal e educado.','neutro')],
  quiz:Q('Você e outra pessoa começam a falar ao mesmo tempo. O que diz?','Sorry, go ahead.',['Sorry, go front.','Sorry, you first talk.','Sorry, follow.'],'Sorry, go ahead cede a vez quando duas pessoas falam juntas: pode falar.')},
 'u67-avancado':{intro:'E-mails com argumento: I’m reaching out because…, I’d appreciate it if…, Would you be open to…?',lines:[
  L('I’m reaching out about the invoice.','Estou entrando em contato sobre a fatura.','Reach out about é entrar em contato a respeito de algo, comum em e-mails de trabalho.','neutro'),
  L('I’d appreciate it if you could check.','Eu agradeceria se você pudesse verificar.','I’d appreciate it if you could… faz um pedido formal. O it é obrigatório.','neutro'),
  L('Would you be open to a quick call?','Você toparia uma ligação rápida?','Be open to é estar disposto a: would you be open to a quick call?','neutro'),
  L('Thanks in advance!','Desde já, obrigado!','Thanks in advance agradece antes da ajuda: desde já, obrigado.','neutro')],
  quiz:Q('Como começar um e-mail dizendo “estou entrando em contato sobre…”?','I’m reaching out about…',['I’m reaching you out for…','I’m entering in contact about…','I contact out about…'],'Reach out = entrar em contato. Muito usado em e-mails de trabalho.')},
 'capstone-u67':{intro:'Para insistir educadamente: Just following up on…, As mentioned…, I understand, however…',lines:[
  L('Just following up on my last email.','Só retomando meu último e-mail.','Just following up on… cobra uma resposta com educação: só dando seguimento ao meu último e-mail.','neutro'),
  L('As I mentioned, the deadline is Friday.','Como mencionei, o prazo é sexta.','As I mentioned retoma algo já dito, sem repetir tudo: como mencionei.','neutro'),
  L('I understand the delay; however, we need an answer.','Entendo o atraso; no entanto, precisamos de uma resposta.','However é formal e vem depois de ponto e vírgula ou ponto, seguido de vírgula: …; however, we need…','neutro'),
  L('Let me know if you have any questions.','Qualquer dúvida, me avise.','Let me know if you have any questions fecha e-mails: qualquer dúvida, me avise.','neutro')],
  quiz:Q('Como cobrar uma resposta educadamente num e-mail?','Just following up on my last email.',['Why you didn’t answer my email?','I am waiting your answer since days.','Answer my last email, please now.'],'Just following up… é a cobrança educada padrão.')},
 'u68-avancado':{intro:'Notícias usam reportedly, allegedly, sources say. Na conversa, as pessoas dizem I read that… ou Apparently…',lines:[
  L('Apparently, the store’s closing down.','Parece que a loja vai fechar.','Apparently é “pelo que dizem”: marca que a informação não é sua. Close down = fechar de vez.'),
  L('I read somewhere that it’s not true.','Li em algum lugar que não é verdade.','Somewhere é “em algum lugar”; read somewhere que algo… cita uma fonte vaga.'),
  L('The suspect allegedly fled the scene.','O suspeito teria fugido do local.','Allegedly (supostamente) marca o que ainda não foi provado. Fled é o passado de flee.','neutro'),
  L('Take it with a grain of salt.','Não leve isso tão a sério.','With a grain of salt = com desconfiança.')],
  quiz:Q('O que significa “take it with a grain of salt”?','Desconfiar um pouco, não acreditar totalmente.',['Temperar a comida.','Aceitar como verdade absoluta.','Fazer algo devagar.'],'Take something with a grain of salt é não acreditar totalmente: receber com ceticismo.')},
 'lab-u68':{intro:'Para checar uma notícia na conversa: Where did you hear that?, Is that confirmed?, That headline’s misleading.',lines:[
  L('Where did you hear that?','Onde você ouviu isso?','Where did you hear that? pergunta pela fonte. Hear no passado: heard, mas depois de did fica hear.','neutro'),
  L('Is that actually confirmed?','Isso é confirmado mesmo?','Actually é “de fato, mesmo”, não “atualmente” (que é currently).'),
  L('The headline’s kind of misleading.','A manchete é meio enganosa.','Misleading é enganoso; kind of suaviza a crítica. Headline’s = headline is.'),
  L('Let’s fact-check it.','Vamos checar os fatos.','Fact-check é verificar se uma informação é verdadeira, comum no jornalismo.')],
  quiz:Q('Como perguntar a fonte de uma notícia que um amigo contou?','Where did you hear that?',['Where you heard that from it?','From where did you listen that?','Who told you that from?'],'Where did you hear that? pergunta de onde veio a informação.')},
 'u69-avancado':{intro:'Revisão B1 na fala: relatar, justificar, supor e propor, tudo com marcadores naturais como The main thing is…',lines:[
  L('The main thing is we stay on budget.','O principal é a gente não estourar o orçamento.','The main thing is = o mais importante é.'),
  L('It probably happened because nobody checked.','Provavelmente aconteceu porque ninguém conferiu.','Probably marca uma inferência moderada: provavelmente aconteceu porque ninguém conferiu.','neutro'),
  L('Long story short, it worked out.','Resumindo, deu certo.','Long story short resume a história; work out é dar certo.'),
  L('Why don’t we try it next month?','Por que não testamos no mês que vem?','Why don’t we…? propõe algo com gentileza: por que não…?')],
  quiz:Q('Como dizer “no fim, deu certo”?','In the end, it worked out.',['In the end, it worked outside.','In the final, it gave right.','At the end, it worked.'],'Work out é dar certo, resolver-se: in the end, it worked out.')},
 'depth-u69':{intro:'Para defender uma proposta: One option would be…, The downside is…, I think it’s worth a shot.',lines:[
  L('One option would be to start small.','Uma opção seria começar pequeno.','Would suaviza a proposta: one option would be to start small, em vez de we must start small.','neutro'),
  L('The downside is it takes longer.','A desvantagem é que demora mais.','The downside is… apresenta o ponto negativo. O contrário: the upside.'),
  L('It’s worth a shot.','Vale a tentativa.','Worth a shot é “vale tentar”. A shot aqui é uma tentativa.'),
  L('What’s the worst that could happen?','O que de pior pode acontecer?','What’s the worst that could happen? anima alguém a tentar: o que de pior pode acontecer?')],
  quiz:Q('Como dizer “a desvantagem é o preço”?','The downside is the price.',['The down part is the price.','The disadvantage of is the price.','The underside is the price.'],'Downside = desvantagem. Upside = vantagem.')}
};
// Mais duas falas por lição, só para ler e ouvir (natural-en-b1-more.js).
for(const [id,more] of Object.entries(NATURAL_EN_B1_MORE))if(NATURAL_EN_B1[id])NATURAL_EN_B1[id].more=more;
