// Inglês A2: como o ponto de cada lição aparece na fala real (contrações, reduções, respostas curtas,
// expressões do dia a dia). Inglês americano, registro marcado em cada linha. Só o build e os testes Node
// importam este módulo; no navegador o conteúdo chega pronto nos pacotes content/*.json.
// Cada lição ganha uma seção "Como se fala de verdade" e três exercícios novos com IDs próprios (-nat1..3),
// sem mudar título, ordem ou exercícios antigos.
import {NATURAL_EN_A2_MORE} from './natural-en-a2-more.js';
const L=(en,pt,note,reg='informal')=>({source:en,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
export const NATURAL_EN_A2={
 waswere:{intro:'Na fala, was e were quase nunca aparecem sozinhos e com força: viram “wuz” e “wer”, e as negativas são sempre contraídas (wasn’t, weren’t).',lines:[
  L('I was so tired last night.','Eu tava muito cansado ontem à noite.','So reforça o adjetivo; é bem mais comum na fala do que very.'),
  L('Were you at Jake’s party? – Yeah, I was.','Você foi na festa do Jake? – Fui, sim.','A resposta curta repete só o auxiliar: Yeah, I was / Nah, I wasn’t.'),
  L('It wasn’t that bad, honestly.','Sinceramente, não foi tão ruim.','That bad = tão ruim assim. Honestly no fim suaviza.'),
  L('The traffic was crazy this morning.','O trânsito tava uma loucura hoje de manhã.','Crazy é muito usado para exagerar: algo caótico.')],
  quiz:Q('Um amigo pergunta “Were you at the game?”. Qual resposta curta soa natural?','Yeah, I was.',['Yes, I were.','Yes, I was at the game yesterday in the stadium.','Yes, was.'],'Resposta curta: Yeah/Yes + sujeito + auxiliar. Com I, o auxiliar é was.')},
 regularpast:{intro:'O -ed tem três sons (/t/, /d/, /ɪd/) e quase some na fala rápida: “I worked late” soa como “I workt late”.',lines:[
  L('I just stayed in and watched Netflix.','Só fiquei em casa e vi Netflix.','Stay in = ficar em casa. Watched soa “watcht”.'),
  L('She texted me like ten times.','Ela me mandou mensagem tipo umas dez vezes.','Text virou verbo: texted = mandou mensagem. Like = tipo, bem coloquial.','gíria'),
  L('We talked for hours.','A gente conversou por horas.','Talked soa “tawkt”: o -ed vira só um /t/.'),
  L('I totally forgot – I mean, I planned to call you.','Esqueci completamente, quer dizer, eu planejava te ligar.','Totally e I mean são marcas típicas de conversa.')],
  quiz:Q('Qual destas palavras termina com som de /ɪd/ (uma sílaba a mais)?','wanted',['watched','played','stayed'],'O -ed vira sílaba extra (/ɪd/) só depois de t ou d: wanted, needed, visited.')},
 irregularpast:{intro:'Os irregulares mais usados (got, went, came, said, told) aparecem o tempo todo em histórias. Got é o verbo coringa da fala.',lines:[
  L('I got home really late.','Cheguei em casa bem tarde.','Get home = chegar em casa. Got é o passado.'),
  L('So I went to the store and it was closed.','Aí eu fui no mercado e tava fechado.','So no começo é como o nosso “aí”: abre a história.'),
  L('He told me he was fine, but…','Ele me disse que tava bem, mas…','Tell + pessoa: he told me. Say não leva a pessoa direto: he said that…'),
  L('I bought it on sale, it was like twenty bucks.','Comprei na promoção, foi tipo vinte dólares.','Bucks = dólares, informal. On sale = em promoção.','gíria')],
  quiz:Q('Qual frase conta uma história do jeito que se fala?','So I got there and nobody was home.',['Then I arrived there and nobody were at home.','I getted there and nobody was home.','I have got there yesterday and nobody was home.'],'Got there = cheguei lá. Nobody pede verbo no singular: nobody was.')},
 did:{intro:'Na fala, did you vira “didja” e what did you vira “whaddya”. A pergunta mais comum do dia a dia é What did you do…?',lines:[
  L('What did you do last weekend?','O que você fez no fim de semana passado?','Soa “whaddya do”. É a pergunta clássica da segunda-feira.'),
  L('Did you get my message?','Você recebeu minha mensagem?','Get, na fala, é “receber”: did you get my message? Did you, rápido, soa “didja”.'),
  L('How was your trip? Did you have fun?','Como foi a viagem? Se divertiu?','Have fun = se divertir. How was…? é mais natural que How did the trip go?'),
  L('Wait, did you just say Tuesday?','Peraí, você falou terça?','Wait no começo = peraí. Just = agora há pouco.')],
  quiz:Q('Na segunda-feira, um colega quer saber do seu fim de semana. O que ele pergunta?','What did you get up to this weekend?',['What you did this weekend?','What do you did this weekend?','What did you made this weekend?'],'Get up to = aprontar, fazer (informal). A pergunta usa did + verbo na forma base.')},
 didnot:{intro:'Ninguém fala did not na conversa: é didn’t, e muitas vezes vem com nem ou with an excuse.',lines:[
  L('I didn’t sleep at all.','Não dormi nada.','At all reforça a negativa: nada, nem um pouco.'),
  L('Sorry, I didn’t catch your name.','Desculpa, não peguei seu nome.','Catch = entender/ouvir. Jeito educado de pedir o nome de novo.','neutro'),
  L('I didn’t even notice.','Eu nem percebi.','Even = nem, até. Vem antes do verbo principal.'),
  L('Nah, I didn’t go in the end.','Não, no fim eu não fui.','Nah = não, bem informal. In the end = no fim das contas.')],
  quiz:Q('Você esqueceu o nome de alguém que acabou de conhecer. O que diz?','Sorry, I didn’t catch your name.',['Sorry, I not catch your name.','Sorry, I didn’t caught your name.','Sorry, your name I didn’t.'],'Didn’t + verbo base: didn’t catch. Catch aqui é ouvir ou entender.')},
 paststory:{intro:'Histórias faladas têm conectores próprios: so, and then, anyway, and guess what. E muitas vezes usam o presente para dar emoção.',lines:[
  L('So, long story short, we missed the flight.','Resumindo, perdemos o voo.','Long story short = resumindo a história.'),
  L('And then, out of nowhere, it started pouring.','E aí, do nada, começou a cair um temporal.','Out of nowhere = do nada. Pour = chover forte.'),
  L('Anyway, we ended up staying at a friend’s place.','Enfim, a gente acabou ficando na casa de um amigo.','Anyway retoma a história. End up + -ing = acabar fazendo.'),
  L('And guess what? The flight was cancelled anyway.','E adivinha? O voo foi cancelado de qualquer jeito.','Guess what? cria suspense antes da surpresa.')],
  quiz:Q('Você quer resumir uma história comprida. Como começa a frase?','Long story short, …',['Resuming, …','In short of the story, …','To make a story small, …'],'Long story short é a expressão fixa para resumir. Resuming é falso cognato: quer dizer retomar.')},
 comparatives:{intro:'Na fala, a comparação vem com reforços: way, a lot, a bit, kind of. E o than quase some: “than” soa “thn”.',lines:[
  L('This one’s way cheaper.','Esse aqui é bem mais barato.','Way + comparativo = muito mais. Bem informal e muito comum.'),
  L('It’s a bit bigger than I thought.','É um pouco maior do que eu pensei.','A bit = um pouco. Than I thought é muito usado.','neutro'),
  L('Honestly, the old one was better.','Sinceramente, o antigo era melhor.','Better é o comparativo irregular de good.'),
  L('The more I practice, the easier it gets.','Quanto mais eu pratico, mais fácil fica.','The more…, the…: estrutura de proporção bem usada.','neutro')],
  quiz:Q('Como dizer “é muito mais rápido” do jeito que se fala?','It’s way faster.',['It’s more faster.','It’s very faster.','It’s much more fast.'],'Way ou much ou a lot reforçam o comparativo. Very não combina com comparativo.')},
 superlatives:{intro:'O superlativo é a ferramenta do exagero na conversa: the best… ever, the worst, by far.',lines:[
  L('That was the best pizza ever.','Foi a melhor pizza da vida.','The best… ever = a melhor de todas. Exagero muito comum.'),
  L('Monday’s the worst.','Segunda-feira é o pior dia.','The worst sozinho já diz tudo. Monday’s = Monday is.'),
  L('She’s by far the funniest person I know.','Ela é de longe a pessoa mais engraçada que eu conheço.','By far reforça o superlativo: by far the funniest (de longe a mais engraçada).'),
  L('It’s the least I can do.','É o mínimo que posso fazer.','The least = o mínimo. Resposta educada a um agradecimento.','neutro')],
  quiz:Q('Alguém agradece sua ajuda. Qual resposta natural usa um superlativo?','It’s the least I can do.',['It’s the less I can do.','It’s the most little I can do.','It’s the minimum what I can do.'],'The least é o superlativo de little: o mínimo.')},
 countables:{intro:'Na fala, a lot of e lots of substituem much e many em frases afirmativas. Much fica para perguntas e negativas.',lines:[
  L('There’s a lot of stuff to do.','Tem um monte de coisa pra fazer.','Stuff = coisas, bem coloquial e incontável.'),
  L('We don’t have much time.','Não temos muito tempo.','Much com incontável em negativa: soa natural.','neutro'),
  L('How many people are coming?','Quantas pessoas vêm?','People é plural e contável: how many people, e o verbo vai no plural: are coming.','neutro'),
  L('Just a little bit of sugar, thanks.','Só um pouquinho de açúcar, obrigado.','A little bit of é “um pouquinho de”, com incontáveis: a little bit of sugar.')],
  quiz:Q('Qual frase soa mais natural numa conversa?','We’ve got lots of time.',['We have many time.','We have much times.','We’ve got a lot time.'],'Time é incontável. Em afirmativas, lots of / a lot of soam mais naturais que much.')},
 will:{intro:'Will quase sempre vira ’ll (I’ll, you’ll, it’ll), e won’t é a negativa. É a forma das decisões na hora e das promessas.',lines:[
  L('I’ll get it!','Deixa que eu atendo!','I’ll get it! decide na hora atender o telefone ou a porta. Decisão do momento pede will.'),
  L('Don’t worry, I won’t tell anyone.','Relaxa, não vou contar pra ninguém.','Won’t (will not) promete não fazer algo. Na negação, anyone substitui someone: I won’t tell anyone.'),
  L('It’ll be fine.','Vai dar tudo certo.','It’ll be fine (vai dar tudo certo) consola alguém. It’ll = it will.'),
  L('I’ll have the burger, please.','Vou querer o hambúrguer, por favor.','No restaurante, I’ll have… é o jeito natural de pedir: vou querer…','neutro')],
  quiz:Q('No restaurante, o garçom pergunta o que você quer. O que você diz?','I’ll have the chicken, please.',['I will to have the chicken.','I’m having chicken now please.','I want that chicken.'],'I’ll have… é a fórmula educada e natural para pedir.')},
 presentfuture:{intro:'Para compromissos já marcados, o nativo usa o present continuous: I’m meeting…, We’re having… O will soaria estranho aqui.',lines:[
  L('What are you doing tonight?','O que você vai fazer hoje à noite?','A pergunta sobre planos usa present continuous.'),
  L('I’m seeing my mom on Sunday.','Vou ver minha mãe no domingo.','O presente contínuo marca um plano já combinado: I’m seeing my mom. See someone aqui é encontrar, visitar.'),
  L('We’re having people over Saturday.','Vamos receber uns amigos em casa no sábado.','Have people over é receber visitas em casa. O present continuous mostra que está combinado.'),
  L('My flight leaves at six, so I gotta go.','Meu voo sai às seis, então tenho que ir.','Horário oficial no presente simples. Gotta = got to.','gíria')],
  quiz:Q('Você já combinou de jantar com a Ana na sexta. Como conta isso?','I’m having dinner with Ana on Friday.',['I will have dinner with Ana on Friday maybe.','I have dinner with Ana Friday every.','I having dinner with Ana on Friday.'],'Plano combinado = present continuous com expressão de tempo.')},
 mustshould:{intro:'Na conversa, must soa forte e formal. Para obrigação se usa have to / gotta, e para conselho should ou you might want to.',lines:[
  L('I’ve gotta go, I’m late.','Tenho que ir, tô atrasado.','Gotta = have got to. Bem comum e informal.','gíria'),
  L('You should totally try it.','Você tem que experimentar.','Should + totally = recomendação empolgada.'),
  L('You don’t have to come if you don’t want to.','Você não precisa vir se não quiser.','Don’t have to = não é obrigado. Não é proibição.','neutro'),
  L('You might want to bring a jacket.','Talvez seja bom levar uma jaqueta.','You might want to + verbo dá um conselho suave: talvez seja bom…','neutro')],
  quiz:Q('Seu amigo pode escolher se vem ou não. O que você diz?','You don’t have to come.',['You mustn’t come.','You must not to come.','You haven’t to come.'],'Don’t have to = não precisa. Mustn’t seria proibir.')},
 evernever:{intro:'Have you ever…? é a pergunta das experiências. Na resposta, o nativo costuma dar um detalhe, não só yes ou no.',lines:[
  L('Have you ever been to New York?','Você já foi para Nova York?','Been to = já esteve em. Gone to significaria que foi e ainda está lá.','neutro'),
  L('Nope, never. I’d love to, though.','Não, nunca. Mas adoraria.','Nope = não, informal. Though no fim = mas.'),
  L('I’ve never seen anything like it.','Nunca vi nada parecido.','Never + present perfect. Anything like it = nada igual.'),
  L('You’ve never had sushi? Seriously?','Você nunca comeu sushi? Sério?','Have = comer/beber em conversa. Seriously? mostra surpresa.')],
  quiz:Q('Como perguntar se alguém já esteve no Japão?','Have you ever been to Japan?',['Did you ever went to Japan?','Have you ever gone in Japan?','Are you ever been to Japan?'],'Have you ever been to…? é a forma fixa para experiências de viagem.')},
 justalready:{intro:'Just, already e yet aparecem muito no dia a dia: o que acabou de acontecer, o que já foi feito, o que ainda não.',lines:[
  L('I’ve just woken up.','Acabei de acordar.','Just + present perfect é “acabei de”: I’ve just woken up. Woken é o particípio de wake.'),
  L('Have you eaten yet? – Not yet.','Já comeu? – Ainda não.','Yet em pergunta = já; em negativa = ainda.'),
  L('I’ve already told you, like, three times.','Já te falei, tipo, três vezes.','Already = já. Like, no meio da frase, é enchimento da fala, como o nosso “tipo”.'),
  L('She just left.','Ela acabou de sair.','Em inglês americano, just com o passado simples é muito comum.')],
  quiz:Q('Alguém pergunta “Have you finished?” e você não terminou. Qual resposta curta?','Not yet.',['Not already.','No yet.','Still no.'],'Not yet = ainda não. É a resposta curta padrão.')},
 forandsince:{intro:'For mede o tempo (for two years) e since marca o ponto de partida (since 2020). Na pergunta, o nativo diz How long have you…?',lines:[
  L('How long have you been here?','Há quanto tempo você está aqui?','How long have you…? pergunta a duração até agora.','neutro'),
  L('I’ve known her since high school.','Conheço ela desde o ensino médio.','Since + ponto de início (since 2020, since high school); for + duração (for three years). O verbo vai no present perfect: I’ve known her since…'),
  L('We’ve been waiting for ages!','Estamos esperando há séculos!','For ages é “há séculos”, um exagero. O present perfect continuous mostra que a espera continua.'),
  L('It’s been a while!','Quanto tempo!','Cumprimento de quem não se vê faz tempo.')],
  quiz:Q('Você reencontra um amigo depois de muito tempo. O que diz?','Hey, it’s been a while!',['Hey, it was a long time!','Hey, how much time!','Hey, since long time!'],'It’s been a while = faz tempo. Quanto tempo! em português.')},
 conditionals:{intro:'Na conversa, o if quase sempre vem com contrações (I’ll, won’t) e com expressões como just in case e if you want.',lines:[
  L('If you need anything, just let me know.','Se precisar de alguma coisa, é só me avisar.','Let me know = me avisa. Frase muito usada.','neutro'),
  L('I’ll text you if I’m running late.','Te mando mensagem se eu atrasar.','Run late é estar atrasado. Depois de if, o presente; na outra parte, will: I’ll text you.'),
  L('If it’s cool with you, I’ll bring a friend.','Se tiver tudo bem por você, levo um amigo.','Cool with you é “de boa para você”. If + presente, will na outra parte.','gíria'),
  L('Take an umbrella, just in case.','Leva um guarda-chuva, por via das dúvidas.','Just in case é “por via das dúvidas”, e vai no fim da frase.')],
  quiz:Q('Você quer oferecer ajuda caso a pessoa precise. O que diz?','If you need anything, just let me know.',['If you will need anything, let me know.','If you needed anything, you let me knew.','When you need anything, I am letting you know.'],'Na oração com if, presente simples (you need). Let me know = me avisa.')},
 opinions:{intro:'Nativos raramente dizem “I agree with you” seco. Usam reações curtas: Totally, Exactly, Fair enough, I’m not so sure.',lines:[
  L('Yeah, totally.','É, com certeza.','Yeah, totally concorda com força numa conversa informal: “com certeza, total”.'),
  L('Fair enough.','Faz sentido. / Justo.','Aceita o argumento do outro, mesmo sem concordar cem por cento.','neutro'),
  L('I don’t know, I’m not so sure about that.','Sei lá, não tenho tanta certeza disso.','I’m not so sure about that discorda de leve, sem confrontar.'),
  L('I see what you mean, but…','Entendo o que você quer dizer, mas…','I see what you mean reconhece o ponto do outro antes do but.','neutro')],
  quiz:Q('O amigo dá um bom argumento e você aceita, mesmo sem concordar totalmente. O que diz?','Fair enough.',['Fair is enough.','You are fair.','It is enough fair.'],'Fair enough é a expressão fixa para “justo, faz sentido”.')},
 messages:{intro:'Mensagens de texto têm abreviações próprias: btw, lmk, omw, np. Em e-mails de trabalho, não se usam.',lines:[
  L('omw, be there in 5','tô a caminho, chego em 5','omw é on my way (estou a caminho); be there in 5 corta o I’ll: chego em 5 minutos.','gíria'),
  L('lmk if you’re free tomorrow','me avisa se você estiver livre amanhã','lmk é let me know (me avisa), comum em mensagens. Depois de if, o presente: if you’re free.','gíria'),
  L('np! see you then','de nada! até lá','np é no problem, em mensagens. See you then = até lá, no horário combinado.','gíria'),
  L('btw, the meeting moved to 3','aliás, a reunião mudou para as 3','btw é by the way (aliás), comum em mensagens para trazer uma novidade.','gíria')],
  quiz:Q('O que significa “omw” numa mensagem?','Estou a caminho.',['Oh, meu Deus.','Me avisa.','Sem problema.'],'omw é on my way: estou a caminho. Não confunda com omg (oh my God).')},
 'u23-fundamentos':{intro:'Perguntas no passado na fala costumam vir encurtadas: “You go out last night?” sem o did é comum entre amigos, mas o padrão é com did.',lines:[
  L('Did you go out last night?','Você saiu ontem à noite?','Go out é sair para se divertir. Na pergunta com did, go fica na forma básica.'),
  L('Where’d you go?','Aonde você foi?','Where’d é where did dito rápido. Depois de did, o verbo volta à forma básica: go, não went.'),
  L('Who’d you go with?','Com quem você foi?','Who’d = who did. A preposição fica no fim.'),
  L('You go out last night?','Saiu ontem?','Entre amigos, a fala rápida às vezes corta o did: you go out last night? Na escrita: did you go out?','gíria')],
  quiz:Q('Como se ouve “Where did you go?” na fala rápida?','Where’d you go?',['Where you goed?','Where did you went?','Where’d you went?'],'Where’d = where did. O verbo continua na forma base: go.')},
 'applied-u23':{intro:'Para puxar assunto sobre o passado, os nativos usam perguntas abertas e reações de interesse: No way!, Oh really?, How’d it go?',lines:[
  L('How’d it go?','Como foi?','How’d = how did. Pergunta sobre prova, entrevista, encontro.'),
  L('Oh really? What happened?','Sério? O que aconteceu?','What happened? não leva did: what é o sujeito.','neutro'),
  L('No way! When did that happen?','Não acredito! Quando foi isso?','No way! é “não acredito!”, “sério?!”. Na pergunta, did + happen na forma básica.'),
  L('Were you okay?','Você ficou bem?','Com be, a pergunta usa was/were, sem did.','neutro')],
  quiz:Q('Seu amigo conta que bateu o carro. Qual pergunta está correta?','What happened?',['What did happen?','What did happened?','What happen?'],'Quando what é o sujeito, não se usa did: What happened?')},
 'u24-fundamentos':{intro:'Ao contar histórias, o nativo usa so, and then, after that e, no fim, so yeah para fechar.',lines:[
  L('So first we grabbed some food…','Então primeiro a gente comeu alguma coisa…','Grab some food é comer algo rápido. So first abre a história: então, primeiro…'),
  L('…and then we headed to the beach.','…e aí fomos pra praia.','Head to é ir em direção a: we headed to the beach. And then encadeia os fatos da história.'),
  L('After that, we kind of just hung out.','Depois disso, a gente meio que só ficou de boa.','Hang out = passar o tempo junto. Passado: hung out.'),
  L('So yeah, that was my weekend.','Então é isso, foi meu fim de semana.','So yeah fecha uma história contada: então é isso.')],
  quiz:Q('Como fechar uma história de forma natural?','So yeah, that was it.',['So, it is finish.','Then end.','So yes, was that.'],'So yeah… fecha a narrativa, como “então é isso”.')},
 'applied-u24':{intro:'Em histórias, because e so ligam causa e consequência, e a fala usa reações como “It turns out…” para a surpresa.',lines:[
  L('We were late because the bus never showed up.','Atrasamos porque o ônibus nunca apareceu.','Show up é aparecer, chegar. Never, no passado, reforça: o ônibus não apareceu de jeito nenhum.'),
  L('It turns out the road was closed.','No fim, a estrada estava fechada.','It turns out (that) mostra uma descoberta: no fim, a estrada estava fechada.','neutro'),
  L('So we just walked.','Aí a gente foi andando mesmo.','Just aqui é “simplesmente”: so we just walked (então a gente simplesmente foi a pé).'),
  L('It was a total mess.','Foi uma bagunça total.','A mess é uma bagunça ou confusão. Total reforça: a total mess.')],
  quiz:Q('Você descobriu depois que a loja já tinha fechado. Como conta?','It turns out the store was already closed.',['It turned that the store closed already is.','It discovers the store was closed.','Turns the store closed out.'],'It turns out (that)… = acabou que, descobriu-se que.')},
 'u25-fundamentos':{intro:'Going to vira gonna na fala quase sempre. E want to vira wanna.',lines:[
  L('I’m gonna grab a coffee. Want one?','Vou pegar um café. Quer um?','Gonna é going to na fala. Want one? corta o do you no inglês falado.','gíria'),
  L('It’s gonna rain, look at those clouds.','Vai chover, olha essas nuvens.','Gonna (going to) faz previsão com base no que se vê: olha as nuvens. Só se escreve gonna em texto informal.'),
  L('We’re not gonna make it.','Não vamos conseguir chegar a tempo.','Make it = conseguir chegar ou conseguir fazer.'),
  L('What are you gonna do about it?','O que você vai fazer a respeito?','Gonna (going to) também aparece em perguntas: what are you gonna do?')],
  quiz:Q('Como se fala “I am going to call her” no dia a dia?','I’m gonna call her.',['I gonna call her.','I’m gonna to call her.','I going call her.'],'Gonna substitui going to, mas o be continua: I’m gonna.')},
 'mastery-u25':{intro:'A diferença na prática: gonna para o que já estava planejado, I’ll para o que você decide na hora.',lines:[
  L('I’m gonna study after lunch.','Vou estudar depois do almoço.','Going to (gonna na fala) indica um plano já decidido: I’m gonna study after lunch.'),
  L('The phone’s ringing – I’ll get it.','O telefone tá tocando, deixa que eu atendo.','Will (I’ll) é para uma decisão tomada na hora: The phone’s ringing, I’ll get it. Plano já feito usa going to.'),
  L('I think I’ll just stay home.','Acho que vou ficar em casa mesmo.','I think I’ll… = decisão na hora, um pouco hesitante.'),
  L('We were gonna go, but it got cancelled.','A gente ia, mas foi cancelado.','Were gonna = íamos (plano que não aconteceu).')],
  quiz:Q('Alguém bate na porta. Você decide atender agora. O que diz?','I’ll get it.',['I’m going to get it since yesterday.','I get it tomorrow.','I’m gonna to get it.'],'Decisão tomada no momento pede will: I’ll get it (deixa que eu atendo).')},
 'u26-fundamentos':{intro:'Combinar compromissos tem fórmulas próprias: Are we still on for…?, Does four work for you?, See you then!',lines:[
  L('Are we still on for Friday?','Ainda está de pé sexta?','Be on é estar de pé, combinado: are we still on for Friday? (sexta ainda está de pé?).'),
  L('Does four work for you?','Quatro horas fica bom para você?','Work for someone é “ficar bom para alguém”: does four work for you? (às quatro fica bom?).','neutro'),
  L('I’m meeting Sam at six.','Vou encontrar o Sam às seis.','O present continuous marca o que já está combinado: I’m meeting Sam at six.','neutro'),
  L('Cool, see you then!','Beleza, até lá!','Cool é “beleza”; see you then = até lá, no horário combinado.')],
  quiz:Q('Você quer confirmar que o plano de sábado continua. O que pergunta?','Are we still on for Saturday?',['Is still Saturday on?','Are we still in Saturday?','Do we still on Saturday?'],'Are we still on for…? é a pergunta fixa para confirmar um plano.')},
 'context-u26':{intro:'Para remarcar, o nativo suaviza: Something came up, Can we push it to…?, Would Thursday work instead?',lines:[
  L('Something came up, can we reschedule?','Surgiu um imprevisto, podemos remarcar?','Something came up = surgiu algo. Desculpa educada e vaga.','neutro'),
  L('Can we push it to next week?','Dá para passar para a semana que vem?','Push something to é adiar para: push it to next week. Também se diz push it back.'),
  L('Would Thursday work instead?','Quinta ficaria bom, no lugar?','Instead (no lugar) no fim propõe uma troca: e quinta, funciona no lugar?','neutro'),
  L('No worries, just let me know.','Tranquilo, só me avisa.','No worries é “tranquilo, sem problema”. Let me know = me avisa.')],
  quiz:Q('Você precisa desmarcar sem dar detalhes. Qual frase é natural e educada?','Something came up. Can we reschedule?',['Something did come. We change?','A thing happened up, reschedule?','I have a problem, cancel it.'],'Something came up é a desculpa padrão, vaga e educada.')},
 'u27-fundamentos':{intro:'Placas usam must not e no + -ing; na conversa se diz you can’t, you’re not supposed to, you don’t need to.',lines:[
  L('You can’t park here.','Você não pode estacionar aqui.','Na fala, can’t é o jeito mais comum de proibir: you can’t park here. Must not soa formal, de placa.'),
  L('You’re not supposed to eat in here.','Não é pra comer aqui dentro.','Be supposed to = deveria, segundo a regra.'),
  L('You don’t need to book, just show up.','Não precisa reservar, é só aparecer.','Don’t need to é “não precisa”. Show up = aparecer, chegar.'),
  L('No smoking.','Proibido fumar.','Em placas, No + -ing proíbe: no smoking, no parking.','neutro')],
  quiz:Q('Como um nativo diria “é proibido estacionar aqui” numa conversa?','You can’t park here.',['You don’t have to park here.','You mustn’t to park here.','You aren’t park here.'],'You can’t… é a proibição falada. Don’t have to significa que não é necessário.')},
 'context-u27':{intro:'Conselhos naturais: You should…, If I were you…, You’d better… (este é um aviso forte).',lines:[
  L('If I were you, I’d call them.','Se eu fosse você, ligaria para eles.','If I were you (se eu fosse você) dá conselho; were vale para todas as pessoas. I’d = I would.','neutro'),
  L('You’d better hurry.','É melhor você se apressar.','You’d better = aviso forte, quase ameaça.'),
  L('You really should check it out.','Você precisa muito conhecer.','Check out é conferir, conhecer: you should check it out. Really reforça a recomendação.'),
  L('Do I have to wear a helmet? – Yeah, it’s the law.','Tenho que usar capacete? – Tem, é lei.','Have to é uma obrigação que vem de fora, como uma lei: do I have to…?','neutro')],
  quiz:Q('Qual frase dá um aviso forte, do tipo “é melhor você…”?','You’d better leave now.',['You’d better to leave now.','You better leaving now.','You had best leaving now.'],'You’d better + verbo básico, sem to: you’d better leave now. ’d aqui é had.')},
 'u28-fundamentos':{intro:'Condições do dia a dia: If…, I’ll…; e o nativo usa muito o unless (a menos que) e as long as (desde que).',lines:[
  L('If the train’s late, I’ll call you.','Se o trem atrasar, eu te ligo.','Na fala, is se junta ao substantivo: the train’s late. Depois de if, use o presente: if the train’s late, I’ll call you.'),
  L('We’ll miss it unless we hurry.','Vamos perder a menos que a gente se apresse.','Unless = a menos que, se não. O verbo depois dele fica no presente: unless we hurry.','neutro'),
  L('You can borrow it as long as you bring it back.','Pode pegar emprestado, desde que devolva.','As long as (desde que) + presente. Bring back = devolver.','neutro'),
  L('If you’re hungry, there’s pizza in the fridge.','Se estiver com fome, tem pizza na geladeira.','Aqui a condição leva a um fato, então não há will: there’s pizza in the fridge.')],
  quiz:Q('Como dizer “pode usar, desde que devolva”?','You can use it as long as you return it.',['You can use it as long you will return.','You can use it if long as return.','You can use it as far you return.'],'As long as (desde que) + presente: as long as you return it.')},
 'mastery-u28':{intro:'Ofertas e avisos usam muito o first conditional, com contrações e entonação de conversa.',lines:[
  L('If you want, I can pick you up.','Se quiser, posso te buscar.','Pick someone up é buscar alguém: I can pick you up. O pronome fica entre pick e up.'),
  L('If you don’t hurry, you’ll miss the bus.','Se não se apressar, vai perder o ônibus.','If + presente, will na outra parte: if you don’t hurry, you’ll miss the bus. É a forma comum de um aviso.','neutro'),
  L('Text me when you get there.','Me manda mensagem quando chegar.','When para algo que vai acontecer com certeza.'),
  L('If I have time, I’ll swing by.','Se der tempo, passo aí.','Swing by é dar uma passada rápida. If + presente, will na outra parte.','gíria')],
  quiz:Q('O que significa “I’ll swing by later”?','Vou dar uma passada aí mais tarde.',['Vou balançar mais tarde.','Vou ligar mais tarde.','Vou dançar mais tarde.'],'Swing by = passar rapidamente em algum lugar.')},
 'u29-fundamentos':{intro:'Para opinar, nativos usam I think, I feel like, To be honest e, para contrastar, but (muito mais que however na fala).',lines:[
  L('I feel like the mountains would be better.','Acho que as montanhas seriam melhores.','I feel like = acho que, bem comum na fala.'),
  L('To be honest, it’s kind of expensive.','Pra ser sincero, é meio caro.','Kind of é “meio, um pouco” e suaviza a crítica. To be honest prepara uma opinião sincera.'),
  L('It’s nice, but it takes forever to get there.','É legal, mas demora uma eternidade para chegar.','Take forever é demorar muito: it takes forever to get there.'),
  L('I’d rather go to the beach.','Eu preferiria ir à praia.','I’d rather + verbo básico, sem to: I’d rather go. ’d aqui é would.','neutro')],
  quiz:Q('Como dizer “eu prefiro ficar em casa” do jeito que se fala?','I’d rather stay home.',['I’d rather to stay home.','I rather staying home.','I prefer stay home.'],'I’d rather + verbo básico, sem to: I’d rather stay home. ’d aqui é would.')},
 'context-u29':{intro:'Defender uma opinião com razão e contraste: The thing is…, On the other hand…, That’s why…',lines:[
  L('The thing is, it’s way faster.','O negócio é que é bem mais rápido.','The thing is… explica o ponto principal: a questão é que… Way, na fala, reforça: muito mais rápido.'),
  L('On the other hand, it costs more.','Por outro lado, custa mais.','On the other hand (por outro lado) apresenta o ponto contrário. Costs leva s com it.','neutro'),
  L('That’s why I prefer the bus.','É por isso que prefiro o ônibus.','That’s why (é por isso que) liga o motivo à escolha. Depois dele vem a frase normal: I prefer.'),
  L('I get your point, though.','Mas entendo seu ponto.','Though no fim da frase é “mas, porém”: I get your point, though.')],
  quiz:Q('Você quer introduzir o argumento principal: “O negócio é que…”.','The thing is, …',['The business is, …','The thing it is that, …','The point of thing, …'],'The thing is… introduz o ponto principal na fala.')},
 'u30-fundamentos':{intro:'E-mail de trabalho em inglês é direto e cordial: Hi + nome, o pedido logo no começo, Thanks! ou Best no fim.',lines:[
  L('Hi Tom, quick question about Tuesday.','Oi, Tom, uma pergunta rápida sobre terça.','Quick question about… abre um e-mail ou mensagem de trabalho de forma direta e simpática.','neutro'),
  L('Could you confirm the time?','Você poderia confirmar o horário?','Could you + verbo básico faz um pedido educado. Confirm the time = confirmar o horário.','neutro'),
  L('Just checking in about the meeting.','Só passando para saber da reunião.','Just checking in about… é um lembrete educado por mensagem ou e-mail.','neutro'),
  L('Thanks! Best, Ana','Obrigada! Abraço, Ana','Best = cordialmente. Fecho curto e comum.','neutro')],
  quiz:Q('Você quer lembrar alguém de responder, de forma educada. Como começa o e-mail?','Just checking in about…',['I am writing to complain that you didn’t answer…','Answer me about…','Why you no reply about…'],'Just checking in… é o lembrete educado padrão em e-mails de trabalho.')},
 'lab-u30':{intro:'Remarcar por e-mail: desculpa curta, proposta clara e abertura para a outra pessoa escolher.',lines:[
  L('Sorry for the short notice, but I can’t make it on Friday.','Desculpa avisar em cima da hora, mas não vou conseguir na sexta.','Short notice = em cima da hora. Can’t make it = não vou conseguir ir.','neutro'),
  L('Would Monday morning work for you?','Segunda de manhã funciona para você?','Would… work for you? propõe uma data com cortesia: segunda de manhã fica bom para você?','neutro'),
  L('Happy to work around your schedule.','Posso me adaptar à sua agenda.','Work around someone’s schedule é se adaptar à agenda da pessoa. Happy to = com prazer.','neutro'),
  L('Looking forward to it!','Até lá! / Fico no aguardo!','Looking forward to it! fecha um e-mail com simpatia: fico no aguardo!','neutro')],
  quiz:Q('Como dizer “desculpe avisar em cima da hora” num e-mail?','Sorry for the short notice.',['Sorry for the little warning.','Sorry for the top of the hour.','Sorry for advising late time.'],'Short notice = aviso com pouca antecedência.')},
 'u31-fundamentos':{intro:'Revisão do A2 na fala: present perfect para novidades, passado para o que aconteceu e should para conselho, tudo com contrações.',lines:[
  L('I’ve already booked the room.','Já reservei o quarto.','I’ve é I have no present perfect: I’ve already booked. Already fica entre have e o particípio.'),
  L('Have you bought the tickets yet?','Já comprou os ingressos?','Em perguntas, yet quer dizer “já” e fica no fim: Have you bought the tickets yet?'),
  L('The early train’s cheaper, so let’s get that one.','O trem cedo é mais barato, então vamos pegar esse.','Let’s get that one = vamos pegar esse. That one evita repetir train.'),
  L('You should totally come with us.','Você devia muito vir com a gente.','Totally reforça o convite na fala informal: você tem que vir com a gente.')],
  quiz:Q('Você quer saber se o amigo já comprou os ingressos. O que pergunta?','Have you bought the tickets yet?',['Did you bought the tickets already?','Have you buy the tickets yet?','You have bought yet the tickets?'],'Have + particípio (bought), com yet no fim da pergunta.')},
 'context-u31':{intro:'Resolver um problema em conversa: contar o que aconteceu, dizer o plano e dar um conselho.',lines:[
  L('We missed the bus, so we’re gonna leave earlier tomorrow.','Perdemos o ônibus, então amanhã vamos sair mais cedo.','Miss the bus é perder o ônibus. Depois de so, gonna traz o plano decidido para amanhã.'),
  L('You should check the new timetable.','Você devia dar uma olhada no horário novo.','Should + verbo base dá um conselho: you should check the new timetable. Na negativa, shouldn’t.','neutro'),
  L('No big deal, it happens.','Nada demais, acontece.','No big deal (não é nada demais) acalma alguém. It happens = acontece.'),
  L('Let’s just play it by ear.','Vamos decidindo na hora.','Play it by ear = improvisar conforme a situação.','gíria')],
  quiz:Q('O que significa “Let’s play it by ear”?','Vamos decidindo conforme as coisas acontecerem.',['Vamos tocar de ouvido uma música.','Vamos ouvir com atenção.','Vamos ligar depois.'],'Play it by ear = não planejar tudo e decidir na hora.')}
};
// Mais duas falas por lição, só para ler e ouvir (natural-en-a2-more.js).
for(const [id,more] of Object.entries(NATURAL_EN_A2_MORE))if(NATURAL_EN_A2[id])NATURAL_EN_A2[id].more=more;
