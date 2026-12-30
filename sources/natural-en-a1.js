// Inglês A1: como o ponto de cada lição aparece na fala real (inglês americano), com registro marcado.
// Mesmo formato de natural-en-a2.js; aplicado por natural-speech.js no build.
import {NATURAL_EN_A1_MORE} from './natural-en-a1-more.js';
const L=(en,pt,note,reg='informal')=>({source:en,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
export const NATURAL_EN_A1={
 hello:{intro:'No dia a dia, Hello soa formal. Entre conhecidos se diz Hi, Hey ou What’s up?, e a resposta é curta.',lines:[
  L('Hey! How are you doing?','Oi! Tudo bem com você?','How are you doing? é o “tudo bem?” mais comum.'),
  L('What’s up? – Not much, you?','E aí? – Nada de mais, e você?','What’s up? não pede resposta longa: Not much basta.','gíria'),
  L('Good morning! Did you sleep well?','Bom dia! Dormiu bem?','Good morning é bem usado em casa e no trabalho.','neutro'),
  L('See you later! – See ya!','Até mais! – Até!','See ya é see you dito rápido, bem informal. Os dois servem para tchau.','gíria')],
  quiz:Q('Um amigo diz “What’s up?”. Qual resposta é a mais natural?','Not much, you?',['I am up.','The sky.','Yes, I am fine, thank you very much.'],'What’s up? é um “e aí?”. Responda curto: Not much / Nothing much.')},
 name:{intro:'Para se apresentar, nativos dizem I’m Ana muito mais do que My name is Ana. E respondem Nice to meet you.',lines:[
  L('Hi, I’m Leo.','Oi, eu sou o Leo.','Hi, I’m + nome é a apresentação mais comum na fala. I’m é a contração de I am.'),
  L('Nice to meet you! – You too!','Prazer! – Igualmente!','You too! responde a nice to meet you: “igualmente!”. Também se diz nice to meet you too.','neutro'),
  L('Sorry, what’s your name again?','Desculpa, qual é seu nome mesmo?','Again no fim é “mesmo”: pede de novo algo esquecido. What’s = what is.'),
  L('Everyone calls me Gabi.','Todo mundo me chama de Gabi.','Call someone + nome dá um apelido: everyone calls me Gabi. Everyone pede verbo com s.')],
  quiz:Q('Alguém diz “Nice to meet you!”. O que responder?','You too!',['Me too meet!','Nice to meet me!','Yes, nice.'],'You too = igualmente. Também vale Nice to meet you too.')},
 polite:{intro:'Educação em inglês é muito marcada: please e thank you aparecem o tempo todo, e Sorry serve para pedir desculpa e para pedir licença.',lines:[
  L('Thanks a lot!','Valeu! / Muito obrigado!','Thanks é mais comum que Thank you entre amigos.'),
  L('No worries!','Imagina! / De nada!','Resposta comum a Thanks, como No problem!; You’re welcome é mais formal.'),
  L('Sorry, can I get past?','Com licença, posso passar?','Sorry também pede passagem, como “com licença”. Get past = passar por alguém.'),
  L('Excuse me, is this seat taken?','Com licença, esse lugar está ocupado?','Excuse me para chamar a atenção de alguém.','neutro')],
  quiz:Q('Seu amigo diz “Thanks!”. Qual resposta soa mais natural entre amigos?','No worries!',['You are welcome very much.','Not thanks.','Of nothing!'],'No worries e No problem são as respostas mais comuns no dia a dia.')},
 pronouns:{intro:'Na fala, os pronomes quase sempre vêm contraídos com o verbo: I’m, you’re, we’re, they’re, it’s.',lines:[
  L('We’re from Brazil.','A gente é do Brasil.','We’re from + país diz de onde vocês são: we’re from Brazil. País sempre com maiúscula.'),
  L('They’re my friends from college.','Eles são meus amigos da faculdade.','They’re é they are. College, nos EUA, é a faculdade, não o colégio.'),
  L('It’s me!','Sou eu!','Ao bater na porta ou atender o interfone.'),
  L('You guys are awesome.','Vocês são demais.','You guys é “vocês”, muito usado nos EUA, também para grupos mistos.','gíria')],
  quiz:Q('Como os americanos costumam dizer “vocês” ao falar com um grupo de amigos?','you guys',['you all people','yous','your'],'You guys é muito comum, para qualquer gênero. No sul dos EUA também se ouve y’all.')},
 tobe:{intro:'O verbo be aparece contraído e em respostas curtas: I’m good, It’s fine, Are you okay? – Yeah, I am.',lines:[
  L('I’m good, thanks.','Tô bem, obrigado.','I’m good é a resposta mais comum a How are you?'),
  L('Are you okay? – Yeah, I’m fine.','Você tá bem? – Tô, sim.','Are you okay? pergunta se a pessoa está bem. Yeah, I’m fine responde com o be: I’m.'),
  L('It’s not a big deal.','Não é nada demais.','Big deal é “coisa importante”. It’s not a big deal acalma: não é nada demais.'),
  L('She’s really nice.','Ela é muito legal.','Nice é legal, simpático, e serve para pessoas e coisas. Really reforça.')],
  quiz:Q('Alguém pergunta “How are you?”. Qual resposta é a mais comum na fala?','I’m good, thanks. You?',['I am being good.','I have good.','I’m well very.'],'I’m good, thanks é a resposta natural. You? devolve a pergunta.')},
 family:{intro:'Para família, nativos usam mom, dad, my folks (meus pais) e my brother/sister. Também é comum perguntar Do you have any siblings?',lines:[
  L('My mom’s a teacher.','Minha mãe é professora.','Mom é mãe nos EUA; mum, no Reino Unido. My mom’s = my mom is.'),
  L('Do you have any brothers or sisters?','Você tem irmãos?','Em perguntas e negativas, use any: Do you have any brothers? Em afirmativas, some: I have some friends.','neutro'),
  L('I’m visiting my folks this weekend.','Vou visitar meus pais neste fim de semana.','Folks é pais ou família, informal. O present continuous marca o plano combinado.','gíria'),
  L('She’s my cousin, but we’re like sisters.','Ela é minha prima, mas somos como irmãs.','Like aqui é “como”: we’re like sisters (somos como irmãs). Cousin serve para primo e prima.')],
  quiz:Q('O que significa “my folks” numa conversa?','Meus pais.',['Meus garfos.','Meus amigos do trabalho.','Meus vizinhos.'],'My folks, na fala informal, é “meus pais” ou “minha família”.')},
 routines:{intro:'Para rotina, o presente simples vem com expressões do dia a dia: get up, grab breakfast, head to work, hit the gym.',lines:[
  L('I usually get up at seven.','Normalmente acordo às sete.','Get up é levantar da cama. Usually (geralmente) fica antes do verbo: I usually get up.','neutro'),
  L('I grab a coffee on the way to work.','Pego um café no caminho do trabalho.','Grab, na fala, é pegar algo rápido: grab a coffee. On the way to work = no caminho do trabalho.'),
  L('I hit the gym after work.','Vou para a academia depois do trabalho.','Hit the gym é ir à academia, informal. After work = depois do trabalho.','gíria'),
  L('On weekends I just chill.','Nos fins de semana eu só relaxo.','Chill é relaxar, ficar de boa. On weekends = nos fins de semana.','gíria')],
  quiz:Q('O que significa “I hit the gym every morning”?','Vou à academia toda manhã.',['Bato na academia toda manhã.','Passo pela academia toda manhã.','Odeio a academia toda manhã.'],'Hit the gym = ir treinar. É uma expressão fixa.')},
 likes:{intro:'Nativos falam de gostos com reforços: I love…, I’m really into…, I’m not a big fan of…',lines:[
  L('I’m really into music.','Curto muito música.','Be into something é curtir muito: I’m really into music.'),
  L('I’m not a big fan of spicy food.','Não sou muito fã de comida apimentada.','I’m not a big fan of… é um jeito suave de dizer que não gosta. Spicy = apimentado.','neutro'),
  L('I love it!','Amei!','Love serve também para coisas: I love it! (amei!). Like é só gostar.'),
  L('It’s okay, I guess.','É ok, acho.','I guess no fim mostra pouco entusiasmo: é ok, acho.')],
  quiz:Q('Como dizer, de forma educada, que você não gosta muito de café?','I’m not a big fan of coffee.',['I no like coffee.','I don’t fan coffee.','Coffee is not my fan.'],'Not a big fan of = não sou muito fã de. Soa mais gentil que I don’t like.')},
 questions:{intro:'Perguntas do dia a dia são curtas e contraídas: What do you do?, Where are you from?, Do you wanna…?',lines:[
  L('So, what do you do?','E aí, você trabalha com o quê?','What do you do? pergunta a profissão, não o que a pessoa está fazendo agora.'),
  L('Where are you from?','De onde você é?','Em inglês, a preposição fica no fim da pergunta: Where are you from? (não From where are you?).','neutro'),
  L('Do you wanna come?','Quer vir?','Wanna é want to na fala rápida. Do you wanna…? convida com leveza.','gíria'),
  L('How come?','Como assim? / Por quê?','How come? é “como assim?, por quê?”, informal. Depois dele, a frase não inverte: how come you’re late?')],
  quiz:Q('Numa festa, alguém pergunta “What do you do?”. O que ela quer saber?','Com o que você trabalha.',['O que você está fazendo agora.','O que você faz no fim de semana.','O que você quer beber.'],'What do you do? = qual é a sua profissão.')},
 food:{intro:'No café ou restaurante, os nativos pedem com Can I get…?, I’ll have…, e respondem For here or to go?',lines:[
  L('Can I get a latte, please?','Pode me ver um latte, por favor?','Can I get… é o pedido mais comum no balcão.'),
  L('For here or to go? – To go, please.','Para comer aqui ou levar? – Para levar, por favor.','For here or to go? é a pergunta do balcão: comer aqui ou levar. To go = para viagem.','neutro'),
  L('Could we get the check, please?','Pode trazer a conta, por favor?','Check = conta (EUA); bill (Reino Unido).','neutro'),
  L('I’m starving!','Tô morrendo de fome!','Starving é “morrendo de fome”, um exagero comum. Hungry é só com fome.')],
  quiz:Q('O atendente pergunta “For here or to go?”. Você vai levar. O que responde?','To go, please.',['For go, please.','To take, please.','Here go, please.'],'To go = para levar. For here = para consumir no local.')},
 shopping:{intro:'Nas compras: How much is it?, I’m just looking, Can I pay by card?, e o vendedor pergunta Do you need a bag?',lines:[
  L('How much is this?','Quanto custa isso?','Pergunta mais curta e comum que How much does it cost?','neutro'),
  L('I’m just looking, thanks.','Só estou olhando, obrigado.','I’m just looking, thanks responde ao vendedor que oferece ajuda: “só olhando”.','neutro'),
  L('Do you take cards?','Vocês aceitam cartão?','Take, aqui, é aceitar uma forma de pagamento: do you take cards?'),
  L('That’s a rip-off!','Isso é um roubo!','A rip-off é um preço abusivo: isso é um roubo!','gíria')],
  quiz:Q('Você quer saber se a loja aceita cartão. O que pergunta?','Do you take cards?',['Do you catch cards?','You have card?','Is card possible to pay?'],'Do you take cards? é a pergunta natural. Take = aceitar.')},
 directions:{intro:'Para pedir caminho: How do I get to…?, Is it far?, e as respostas: It’s two blocks down, You can’t miss it.',lines:[
  L('Excuse me, how do I get to the station?','Com licença, como chego à estação?','Excuse me abre o pedido a um desconhecido. How do I get to the station? = como chego à estação?','neutro'),
  L('It’s two blocks down on the right.','Fica a duas quadras, à direita.','Block é quarteirão: two blocks down. On the right = à direita.'),
  L('Is it far from here?','É longe daqui?','Far é longe; near, perto. Is it far from here? pergunta a distância.','neutro'),
  L('You can’t miss it.','Não tem erro.','You can’t miss it fecha uma explicação de caminho: não tem erro.')],
  quiz:Q('Como perguntar o caminho até um museu?','How do I get to the museum?',['How I go the museum?','Where is the way of the museum?','How arrive museum?'],'How do I get to…? é a pergunta padrão para pedir o caminho: how do I get to the museum?')},
 weather:{intro:'O tempo é assunto clássico: It’s freezing, It’s so hot today, Looks like rain.',lines:[
  L('It’s freezing out there!','Tá um gelo lá fora!','It’s freezing out there! exagera o frio. Freezing vem de freeze, congelar.'),
  L('It’s so hot today.','Tá muito calor hoje.','So reforça o adjetivo: it’s so hot today. Very também serve, mas so é mais comum na fala.'),
  L('Looks like it’s gonna rain.','Parece que vai chover.','Looks like + frase é “parece que”. Gonna = going to.'),
  L('What’s the weather like tomorrow?','Como vai estar o tempo amanhã?','What’s… like? pede uma descrição: what’s the weather like? (como está o tempo?).','neutro')],
  quiz:Q('Como dizer que está muito frio lá fora, do jeito que se fala?','It’s freezing out there!',['It’s very cold of outside.','It makes cold outside.','It’s ice there.'],'Freezing é “congelando”, muito frio. Out there = lá fora.')},
 plans:{intro:'Convites e planos usam Wanna…?, Are you free…?, Let’s… e respostas como Sounds good! ou I can’t, sorry.',lines:[
  L('Are you free on Friday?','Você está livre na sexta?','Free aqui é “livre, disponível”, não “grátis”. Com dias da semana, on: on Friday.','neutro'),
  L('Wanna grab lunch?','Bora almoçar?','Wanna é want to dito rápido. Grab lunch = almoçar rapidinho. Wanna grab lunch? = bora almoçar?','gíria'),
  L('Sounds good!','Fechado! / Boa!','Sounds good! aceita um convite ou plano: fechado, boa!'),
  L('I can’t this time, maybe next week?','Desta vez não dá, quem sabe semana que vem?','I can’t this time recusa com educação, e maybe next week? já propõe outra data.')],
  quiz:Q('Um amigo convida para um café e você aceita. O que diz?','Sounds good!',['It sounds good to me very.','Good sound!','Yes, I accept your invitation.'],'Sounds good! = beleza, fechado. A última opção soa formal demais.')},
 help:{intro:'Para pedir ajuda ou entender melhor: Can you help me?, Sorry, I don’t get it, Could you speak more slowly?',lines:[
  L('Could you help me with this?','Você pode me ajudar com isso?','Could you + verbo base é a forma educada de pedir: Could you help me with this? Mais direto: Can you…?','neutro'),
  L('Sorry, I don’t get it.','Desculpa, não entendi.','I don’t get it é “não entendi”, muito usado com piadas e explicações.'),
  L('Could you speak a little slower?','Pode falar um pouco mais devagar?','Could you…? faz um pedido educado. A little slower = um pouco mais devagar.','neutro'),
  L('What does that mean?','O que isso quer dizer?','Mean é significar: what does that mean? Depois de does, mean fica sem s.','neutro')],
  quiz:Q('Você não entendeu uma piada. O que diz?','Sorry, I don’t get it.',['Sorry, I don’t take it.','Sorry, I no understand.','Sorry, it doesn’t enter.'],'Get it, na fala, é entender: sorry, I don’t get it (não entendi).')},
 time:{intro:'Nas horas, os americanos dizem muito os números direto: It’s seven thirty, It’s ten fifteen. E perguntam What time is it? ou Do you have the time?',lines:[
  L('What time is it?','Que horas são?','What time is it? pergunta a hora. Resposta: it’s three o’clock.','neutro'),
  L('It’s seven thirty.','São sete e meia.','Na fala, é comum dizer a hora e os minutos direto: It’s seven thirty = São sete e meia.','neutro'),
  L('I’ll be there around eight.','Chego lá por volta das oito.','Around + hora é “por volta de”: around eight. I’ll be there = estarei lá.'),
  L('We’re running late!','A gente tá atrasado!','Run late é estar atrasado, ainda a caminho: we’re running late!')],
  quiz:Q('Como dizer “chego por volta das nove”?','I’ll be there around nine.',['I arrive there around of nine.','I’ll be there about the nine hours.','I go there nine around.'],'Around nine = por volta das nove. Não se diz “nine hours” para horas do relógio.')},
 days:{intro:'Dias e meses vêm com on (on Monday), in (in May) e expressões como this weekend, next week, the day after tomorrow.',lines:[
  L('See you on Monday!','Até segunda!','Dias da semana usam on: on Monday, on Friday. See you on Monday! = Até segunda!'),
  L('What are you doing this weekend?','O que você vai fazer neste fim de semana?','Present continuous + this weekend pergunta planos: what are you doing this weekend?'),
  L('My birthday’s in May.','Meu aniversário é em maio.','Meses vão com in: in May. Dias vão com on: on May 3rd.','neutro'),
  L('TGIF!','Graças a Deus é sexta!','Thank God it’s Friday, gíria de mensagem.','gíria')],
  quiz:Q('Como dizer “até segunda!” ao se despedir?','See you on Monday!',['See you in Monday!','See you at Monday!','Until Monday see!'],'Com dias da semana, use on: see you on Monday! Na fala, muitas vezes o on cai: see you Monday!')},
 numbers:{intro:'Números na vida real: telefones dígito a dígito (com oh no lugar de zero), preços como five ninety-nine e idades como I’m twenty-five.',lines:[
  L('My number’s five-five-five, oh-one-two-three.','Meu número é 555-0123.','Nos telefones, o zero costuma virar oh, como a letra O, e os números vão um a um.'),
  L('It’s five ninety-nine.','Custa 5,99.','Preços: dólares e centavos sem dizer dollars e cents.'),
  L('I’m twenty-five.','Tenho 25 anos.','Na fala, basta I’m + número para a idade: I’m twenty-five. Years old é opcional.'),
  L('It’s like a hundred bucks.','É tipo uns cem dólares.','Bucks é dólares, informal. Like antes do número é “tipo, uns”.','gíria')],
  quiz:Q('Como os americanos costumam falar o preço US$ 3,49?','three forty-nine',['three dollars and forty-nine of cents','three point forty-nine','thirty-four nine'],'Preços se dizem em dois blocos: three forty-nine.')},
 articles:{intro:'Na fala, a vira um “uh” bem curto e the vira “thuh”. O erro mais comum de brasileiros é esquecer o a: She’s a doctor.',lines:[
  L('She’s a nurse.','Ela é enfermeira.','Com profissões, o inglês usa a ou an: she’s a nurse, he’s an engineer.','neutro'),
  L('I need an hour.','Preciso de uma hora.','Use an antes de som de vogal, mesmo com h escrito: an hour (o h não soa).','neutro'),
  L('Can you pass me the salt?','Pode me passar o sal?','The aponta algo que os dois sabem qual é: the salt (o sal da mesa).'),
  L('It’s a long story.','É uma longa história.','It’s a long story evita explicar tudo: é uma longa história.')],
  quiz:Q('Como dizer “ele é médico” em inglês?','He’s a doctor.',['He’s doctor.','He’s a medic.','He’s one doctor.'],'Profissões levam a/an: he’s a doctor. Medic é socorrista ou médico militar, não o médico comum.')},
 colors:{intro:'Adjetivos vêm antes do substantivo (a red car) e na fala aparecem reforçados: super cute, really nice, kind of dark.',lines:[
  L('I love your blue jacket!','Amei sua jaqueta azul!','O adjetivo vem antes do substantivo e não varia: a blue jacket, blue jackets.'),
  L('It’s kind of dark in here.','Tá meio escuro aqui.','Kind of é “meio, um pouco”: kind of dark. In here = aqui dentro.'),
  L('That’s so cute!','Que fofo!','Cute é fofo, para bebês, animais e coisas. So reforça.'),
  L('The black one or the white one?','O preto ou o branco?','One evita repetir o substantivo: the black one (o preto).')],
  quiz:Q('Numa loja, como perguntar “o vermelho ou o azul?” sem repetir o nome do produto?','The red one or the blue one?',['The red or the blue?','The one red or the one blue?','Red it or blue it?'],'One substitui o substantivo já mencionado: the red one.')},
 thisthat:{intro:'This e that aparecem muito para apontar e para reagir: This is great!, That’s awesome!, That’s it!',lines:[
  L('That’s awesome!','Que demais!','That’s awesome! comemora uma notícia boa. Awesome soa “ósam”.'),
  L('This one, please.','Este aqui, por favor.','This one aponta algo perto, sem repetir o nome; that one, algo mais longe.'),
  L('Is that yours?','Aquilo é seu?','That aponta algo mais longe; this, algo perto. Yours = seu, sem substantivo.','neutro'),
  L('That’s it for today.','É isso por hoje.','That’s it for today encerra uma aula ou reunião: é isso por hoje.')],
  quiz:Q('Seu amigo conta que passou na prova. Qual reação é natural?','That’s awesome!',['This is awesome me!','That awesome is!','It’s awesome that one!'],'That’s awesome! reage a uma boa notícia: “que demais!”. That retoma o que a pessoa contou.')},
 rooms:{intro:'Cômodos na fala: the bathroom, the kitchen, the living room, my room. Para visitas: Make yourself at home.',lines:[
  L('Where’s the bathroom?','Onde fica o banheiro?','Bathroom é banheiro nos EUA; em lugares públicos também se diz restroom.','neutro'),
  L('Make yourself at home.','Fique à vontade.','Make yourself at home é o que o anfitrião diz: fique à vontade, sinta-se em casa.','neutro'),
  L('I’m in my room.','Tô no meu quarto.','Room é quarto ou cômodo. Bedroom é especificamente o quarto de dormir.'),
  L('The kitchen’s a mess.','A cozinha tá uma bagunça.','A mess é uma bagunça. Kitchen’s = kitchen is.')],
  quiz:Q('Você recebe um amigo em casa. Como dizer “fique à vontade”?','Make yourself at home.',['Make your house.','Stay comfortable of home.','Be in your home.'],'Make yourself at home = sinta-se em casa.')},
 thereis:{intro:'Na fala, there is vira there’s, até com plural às vezes. Is there…? é a pergunta para procurar algo.',lines:[
  L('There’s a great café nearby.','Tem um café ótimo aqui perto.','There’s é there is: há, tem. Use para dizer que algo existe num lugar: There’s a great café nearby.'),
  L('Is there a pharmacy around here?','Tem uma farmácia aqui por perto?','Is there… ? pergunta se existe algo: is there a pharmacy around here? Around here = por aqui.','neutro'),
  L('There aren’t any seats left.','Não sobrou nenhum lugar.','Any aparece em negativas e perguntas: there aren’t any seats left.','neutro'),
  L('There’s nothing to do here.','Não tem nada para fazer aqui.','Nothing já é negativo: there’s nothing to do. Nunca there isn’t nothing.')],
  quiz:Q('Como perguntar se tem um mercado por perto?','Is there a supermarket around here?',['Have a supermarket here?','There is supermarket near?','Has there a supermarket?'],'Para perguntar se existe algo: Is there…? Have não se usa assim.')},
 positions:{intro:'Para dizer onde algo está: on the table, next to, under, right there. Na fala, right reforça: right here, right behind you.',lines:[
  L('It’s right there, on the table.','Tá bem ali, em cima da mesa.','Right there é “bem ali”. Right reforça o lugar, não é “direita” aqui.'),
  L('Your keys are next to the TV.','Suas chaves estão do lado da TV.','Next to é “ao lado de”: next to the TV. Keys no plural pede are.','neutro'),
  L('Look behind you!','Olha atrás de você!','Behind é atrás: look behind you! Na frente é in front of.'),
  L('I left it in the car.','Deixei no carro.','Left é o passado de leave: deixar. In the car = dentro do carro.')],
  quiz:Q('Como dizer “está bem ali”?','It’s right there.',['It’s correct there.','It’s there right ok.','It’s just place there.'],'Right aqui reforça: right there = bem ali.')},
 does:{intro:'Na pergunta, does you some na fala: “Does she…” soa “Duz she…”. E respostas curtas: Yeah, she does / No, he doesn’t.',lines:[
  L('Does she work here? – Yeah, she does.','Ela trabalha aqui? – Trabalha.','A resposta curta repete o auxiliar: does she…? – Yeah, she does.'),
  L('He doesn’t eat meat.','Ele não come carne.','Com he, she e it, a negação usa doesn’t, e o verbo perde o -s: he doesn’t eat (não doesn’t eats).','neutro'),
  L('Does it matter?','Isso importa?','Matter é importar: does it matter? Depois de does, o verbo fica sem s.'),
  L('It doesn’t matter.','Tanto faz. / Não importa.','It doesn’t matter é “tanto faz, não importa”, muito usado.')],
  quiz:Q('Alguém pergunta qual filme ver e você não tem preferência. O que diz?','It doesn’t matter.',['It don’t matter.','It doesn’t matters.','No matter it.'],'It doesn’t matter = tanto faz. Doesn’t + verbo base: matter.')},
 frequency:{intro:'Frequência na fala: usually, all the time, every now and then, hardly ever. Never vem antes do verbo.',lines:[
  L('I do that all the time.','Faço isso o tempo todo.','All the time é “o tempo todo, sempre”, mais falado que always.'),
  L('We go there every now and then.','A gente vai lá de vez em quando.','Every now and then é “de vez em quando”. Vai no fim da frase.'),
  L('I hardly ever watch TV.','Quase nunca vejo TV.','Hardly ever é “quase nunca” e vem antes do verbo: I hardly ever watch TV.','neutro'),
  L('I never drink coffee at night.','Nunca tomo café à noite.','Never vem antes do verbo principal: I never drink. Never já é negativo.','neutro')],
  quiz:Q('Como dizer “de vez em quando” de forma natural?','every now and then',['each now and after','sometimes and times','one time in a time'],'Every now and then (ou once in a while) = de vez em quando.')},
 workstudy:{intro:'Para trabalho e estudo: I work at…, I’m in med school, I’m a student, I’m studying for a test.',lines:[
  L('I’m in med school.','Faço faculdade de medicina.','Med school é a faculdade de medicina. Be in school, nos EUA, é estar estudando.'),
  L('I work at a hospital.','Trabalho num hospital.','Para o lugar de trabalho, use at ou in: I work at a hospital. Para a empresa, for: I work for Google.','neutro'),
  L('I’ve got a test tomorrow.','Tenho prova amanhã.','I’ve got = I have, muito comum na fala. A test = uma prova.'),
  L('I’m so busy this week.','Tô muito ocupado essa semana.','Busy é ocupado. This week, sem preposição, é “nesta semana”.')],
  quiz:Q('Como dizer “faço faculdade de medicina” do jeito que se fala nos EUA?','I’m in med school.',['I do medicine faculty.','I make medical school.','I’m in the faculty of medicine.'],'Med school = faculdade de medicina. Faculty em inglês é o corpo docente.')},
 ingform:{intro:'O present continuous é o que se usa no celular e na conversa para o que está acontecendo: I’m on my way, I’m coming!',lines:[
  L('I’m coming!','Já vou!','I’m coming! responde a quem chama: “já vou!”. É presente contínuo com sentido de agora.'),
  L('I’m on my way.','Tô a caminho.','On my way é “a caminho”: I’m on my way. Em mensagem, omw.'),
  L('What are you up to?','O que você tá fazendo?','What are you up to? é “o que você tá fazendo?”, ou “quais os planos?”.','gíria'),
  L('I’m just chilling at home.','Só tô de boa em casa.','Chilling é relaxar, ficar de boa. Just suaviza: só isso.','gíria')],
  quiz:Q('Um amigo manda “What are you up to?”. O que ele pergunta?','O que você está fazendo.',['Para onde você está subindo.','Quanto você mede.','Você está acordado?'],'What are you up to? = o que você está fazendo / aprontando.')},
 actions:{intro:'Para descrever uma cena, nativos usam o -ing com expressões como hanging out, waiting for, looking at.',lines:[
  L('They’re waiting for the bus.','Eles estão esperando o ônibus.','Wait pede for antes de quem ou do que se espera: wait for the bus. Sem for, só wait: I’m waiting.','neutro'),
  L('The kids are playing outside.','As crianças estão brincando lá fora.','Kids é a forma comum de children na fala. Play outside = brincar lá fora.'),
  L('She’s looking at her phone.','Ela está olhando o celular.','Look at é olhar para algo: she’s looking at her phone. O at não pode faltar.','neutro'),
  L('Everyone’s just hanging out.','Todo mundo tá só de bobeira.','Hang out é passar o tempo juntos, de bobeira. Everyone’s = everyone is.')],
  quiz:Q('Como dizer “eles estão esperando o ônibus”?','They’re waiting for the bus.',['They’re waiting the bus.','They are expecting the bus.','They’re hoping the bus.'],'Wait for + coisa/pessoa: o for é obrigatório. Expect é esperar que algo aconteça, e hope é ter esperança.')},
 nowhabit:{intro:'Diferença na prática: I work from home (sempre) e I’m working from home today (só hoje).',lines:[
  L('I usually drive, but today I’m taking the bus.','Normalmente vou de carro, mas hoje vou de ônibus.','Rotina no simples; exceção no continuous.'),
  L('I’m working from home today.','Hoje tô trabalhando de casa.','O present continuous indica algo temporário: I’m working from home today. Para hábito, I work from home.'),
  L('She lives in Rio, but she’s staying with us this week.','Ela mora no Rio, mas está ficando com a gente esta semana.','O presente simples dá o permanente (lives); o contínuo, o temporário (is staying).','neutro'),
  L('I don’t usually do this!','Eu não costumo fazer isso!','Usually vem com o presente simples para hábitos: I don’t usually do this.')],
  quiz:Q('Você sempre vai a pé, mas hoje pegou um táxi. Como conta?','I usually walk, but today I’m taking a cab.',['I’m usually walking, but today I take a cab.','I walk usually, but today I taking a cab.','I usually am walk, but today I take cab.'],'Hábito: presente simples. O que é só hoje: present continuous.')},
 can:{intro:'Can quase não tem força na fala: I can swim soa “I kn swim”. Já can’t é forte: “I CAN’T swim”.',lines:[
  L('Can you give me a hand?','Pode me dar uma mão?','Give someone a hand é dar uma mão, ajudar: can you give me a hand?'),
  L('I can’t make it tonight.','Não vou conseguir ir hoje à noite.','Make it é conseguir ir a um evento: I can’t make it tonight (não vou conseguir ir).'),
  L('Can I ask you something?','Posso te perguntar uma coisa?','Can I…? pede permissão: can I ask you something? Something = uma coisa.','neutro'),
  L('Sure, go ahead.','Claro, pode falar.','Go ahead é “pode falar, vá em frente”. Sure = claro.')],
  quiz:Q('Você precisa de ajuda para carregar uma caixa. O que pede?','Can you give me a hand?',['Can you give me your hand?','Can you help me with hand?','Can you hand me?'],'Give me a hand = me dá uma mão, me ajuda.')},
 havehas:{intro:'Na fala, have got aparece muito (I’ve got, she’s got) e have também serve para comer e beber: I’ll have a coffee.',lines:[
  L('I’ve got two brothers.','Tenho dois irmãos.','I’ve got = I have, muito usado na fala, sobretudo no inglês britânico.'),
  L('She’s got a cold.','Ela está resfriada.','She’s got = she has: she’s got a cold (ela está resfriada). ’s aqui é has, não is.'),
  L('Do you have a minute?','Você tem um minuto?','Do you have a minute? pede um tempo de alguém antes de um assunto.','neutro'),
  L('Let’s have lunch.','Vamos almoçar.','Have lunch é almoçar: have serve para refeições. Let’s = vamos.')],
  quiz:Q('Como dizer “vamos almoçar” do jeito natural?','Let’s have lunch.',['Let’s take lunch.','Let’s do lunch it.','Let’s eat the lunch now.'],'Have lunch / have dinner / have breakfast são as formas comuns.')},
 possessives:{intro:'Na fala, os possessivos aparecem com mine/yours para não repetir: Is this yours? – Yeah, it’s mine.',lines:[
  L('Is this yours? – Yeah, it’s mine.','Isso é seu? – É, é meu.','Mine (meu), yours (seu), his, hers vêm sem substantivo: it’s mine.'),
  L('That’s my bad.','Foi mal, a culpa é minha.','My bad é “foi mal, a culpa é minha”, bem informal.','gíria'),
  L('Whose phone is this?','De quem é esse celular?','Whose é “de quem”: whose phone is this? Não confunda com who’s (who is).','neutro'),
  L('It’s their house, not ours.','A casa é deles, não nossa.','Their vem antes do nome; ours fica sozinho: their house, not ours.','neutro')],
  quiz:Q('Você esbarrou em alguém sem querer e quer dizer “foi mal”. O que diz?','My bad!',['Mine bad!','Bad me!','My wrong!'],'My bad = foi mal, erro meu. Bem informal.')},
 body:{intro:'Partes do corpo aparecem em expressões: My feet are killing me, I hurt my back, I’ve got a headache.',lines:[
  L('My feet are killing me.','Meus pés estão me matando.','My feet are killing me é exagero: “meus pés estão me matando”. Feet é o plural de foot.'),
  L('I’ve got a headache.','Tô com dor de cabeça.','Headache é dor de cabeça, com have ou have got: I’ve got a headache.'),
  L('I hurt my back at the gym.','Machuquei as costas na academia.','Hurt é machucar, e o passado é igual: hurt. My back = minhas costas.','neutro'),
  L('Wash your hands, dinner’s ready!','Lava as mãos, o jantar tá pronto!','O imperativo é o verbo puro: wash your hands. Dinner’s = dinner is.')],
  quiz:Q('O que quer dizer “My back is killing me”?','Estou com muita dor nas costas.',['Alguém está me atacando pelas costas.','Minhas costas estão bem.','Estou de costas para você.'],'Killing me = está me matando de dor. Exagero comum.')},
 feelings:{intro:'Sentimentos na fala: I’m so tired, I’m stressed out, I’m excited, I’m bored. E as reações: Aw, that sucks!',lines:[
  L('I’m stressed out.','Tô estressado.','Stressed out é muito estressado. Out reforça o adjetivo.'),
  L('I’m so excited for the trip!','Tô muito animado com a viagem!','Excited é animado, ansioso para algo bom. Não é “excitado” no sentido do português.'),
  L('I’m bored.','Tô entediado.','Bored é como você se sente (entediado); boring é o que causa isso (chato).','neutro'),
  L('Aw, that sucks.','Poxa, que droga.','That sucks é “que droga”, informal, para reagir a uma notícia ruim.','gíria')],
  quiz:Q('Como dizer que você está animado para a festa?','I’m so excited for the party!',['I’m so exciting for the party!','I’m animated for the party!','I’m so excite the party!'],'Excited = animado (a pessoa). Exciting = empolgante (a coisa).')},
 doctor:{intro:'No médico: I don’t feel well, I’ve been coughing, It hurts here, e o médico pergunta How long have you had this?',lines:[
  L('I don’t feel well.','Não estou me sentindo bem.','I don’t feel well (não estou me sentindo bem) começa a consulta. Well aqui é “bem”.','neutro'),
  L('It hurts right here.','Dói bem aqui.','Hurt é doer: it hurts right here (dói bem aqui). Com it, ganha s.','neutro'),
  L('I’ve had a fever since yesterday.','Estou com febre desde ontem.','O present perfect + since mostra que a febre continua: since yesterday.','neutro'),
  L('I need to call in sick.','Preciso avisar que estou doente.','Call in sick = faltar ao trabalho por doença.')],
  quiz:Q('Você vai faltar ao trabalho porque está doente. Como diz?','I need to call in sick.',['I need to call sick.','I need to telephone my sickness.','I need to say I’m ill to call.'],'Call in sick = ligar avisando que está doente.')},
 'u19-fundamentos':{intro:'Para descrever pessoas na conversa: She’s tall, He’s got curly hair, She’s kind of shy.',lines:[
  L('He’s tall and kind of quiet.','Ele é alto e meio quieto.','Kind of suaviza o adjetivo: kind of quiet (meio quieto). Tall é alto, para pessoas.'),
  L('She’s got long curly hair.','Ela tem cabelo comprido e cacheado.','She’s got = she has, comum no inglês britânico. Para cabelo: she’s got long curly hair.'),
  L('He looks just like his dad.','Ele é a cara do pai.','Look like é parecer com; just like reforça: ele é a cara do pai.'),
  L('She’s really outgoing.','Ela é muito extrovertida.','Outgoing é extrovertido. O contrário: shy (tímido).','neutro')],
  quiz:Q('Como dizer “ele é a cara do pai”?','He looks just like his dad.',['He has the face of his dad.','He looks his dad face.','He is the dad face.'],'Look like = parecer com. Just like reforça.')},
 'applied-u19':{intro:'Descrever sem julgar: fale do que se vê (wears glasses, has a beard) e suavize com a bit, pretty, kind of.',lines:[
  L('She’s the one with the glasses.','É aquela de óculos.','The one with… identifica alguém pelo detalhe: the one with the glasses (a de óculos).'),
  L('He’s wearing a gray hoodie.','Ele está com um moletom cinza.','Wear é vestir, usar roupa: he’s wearing a gray hoodie. Hoodie = moletom com capuz.'),
  L('She’s pretty tall.','Ela é bem alta.','Pretty antes de adjetivo é “bem, bastante”: pretty tall. Não é “bonita” aqui.'),
  L('He’s got a beard now.','Ele está de barba agora.','He’s got = he has: he’s got a beard. ’s aqui é has, não is.')],
  quiz:Q('Como apontar alguém numa festa: “é aquele de camisa vermelha”?','He’s the one in the red shirt.',['He’s the who red shirt.','He’s the one with the shirt red.','He’s the one of red shirt.'],'The one in/with… identifica alguém por um detalhe.')},
 'u20-fundamentos':{intro:'Transporte na fala: take the bus, catch a train, get a ride, walk there.',lines:[
  L('I usually take the subway.','Normalmente pego o metrô.','Subway é metrô nos EUA; underground ou tube em Londres. Take the subway = pegar o metrô.'),
  L('Can you give me a ride?','Você me dá uma carona?','Give someone a ride é dar uma carona. No Reino Unido: a lift.'),
  L('It’s a ten-minute walk.','É uma caminhada de dez minutos.','Antes de um nome, a medida fica sem s e com hífen: a ten-minute walk.','neutro'),
  L('I need to catch the last train.','Preciso pegar o último trem.','Catch é pegar um transporte a tempo: catch the last train.')],
  quiz:Q('Como pedir carona a um amigo?','Can you give me a ride?',['Can you give me a race?','Can you carry me?','Can you drive myself?'],'Ride = carona. Give someone a ride = dar carona.')},
 'lab-u20':{intro:'Para confirmar um trajeto, nativos repetem e perguntam right?: So I get off at the third stop, right?',lines:[
  L('Does this bus go downtown?','Esse ônibus vai para o centro?','Downtown é o centro da cidade nos EUA: does this bus go downtown?','neutro'),
  L('So I get off at the third stop, right?','Então eu desço na terceira parada, certo?','Get off é descer do ônibus ou trem; get on, subir. Right? no fim confirma.'),
  L('Is this the right platform?','Essa é a plataforma certa?','Platform é a plataforma do trem. Is this the right…? confere se está no lugar certo.','neutro'),
  L('You’re gonna wanna transfer at Central.','Você vai querer fazer baldeação na Central.','Gonna wanna = going to want to, bem falado. Transfer é trocar de linha.','gíria')],
  quiz:Q('Como perguntar se o ônibus vai para o centro?','Does this bus go downtown?',['This bus goes to center?','Is this bus going the downtown center?','Does this bus go to the down city?'],'Downtown = centro. Does this bus go…? é a pergunta padrão.')},
 'u21-fundamentos':{intro:'Em serviços e atendimento: Can I get…?, I’d like to…, How long will it take?',lines:[
  L('I’d like to make an appointment.','Gostaria de marcar um horário.','Make an appointment = marcar consulta ou horário.','neutro'),
  L('How long will it take?','Quanto tempo vai levar?','Take, com tempo, é “levar”: how long will it take? (quanto tempo vai levar?)','neutro'),
  L('Can I get a receipt?','Pode me dar um recibo?','A receipt é o recibo. O p de receipt não soa: “rissít”.'),
  L('Do I need to book ahead?','Preciso reservar antes?','Book ahead é reservar com antecedência. Need to = precisar.','neutro')],
  quiz:Q('Como pedir um recibo depois de pagar?','Can I get a receipt?',['Can I get a recipe?','Can I have a receive?','Give me a note of fiscal?'],'Receipt = recibo. Recipe é receita culinária.')},
 'applied-u21':{intro:'Para esclarecer um pedido: Just to confirm…, Sorry, I meant…, Is that right?',lines:[
  L('Just to confirm, that’s for Tuesday?','Só para confirmar, é para terça?','Just to confirm abre uma checagem educada: só para confirmar, é para terça?','neutro'),
  L('Sorry, I meant the large one.','Desculpa, eu quis dizer o grande.','I meant (eu quis dizer) corrige um mal-entendido. The large one = o grande.'),
  L('I think there’s a mistake on the bill.','Acho que tem um erro na conta.','I think there’s a mistake on the bill reclama sem acusar. Bill é a conta.','neutro'),
  L('No rush.','Sem pressa.','No rush (sem pressa) tranquiliza quem está atendendo você.')],
  quiz:Q('Você pediu o tamanho errado e quer corrigir. O que diz?','Sorry, I meant the small one.',['Sorry, I wanted say the small.','Sorry, I mean was the small.','Sorry, the small was my meaning.'],'I meant = eu quis dizer. One substitui o produto.')},
 'u22-fundamentos':{intro:'Revisão do A1 na fala: perguntas curtas, presente simples, There’s… e pedidos com Can I…?',lines:[
  L('Is there a bank around here?','Tem um banco aqui por perto?','Is there… around here? procura algo perto: is there a bank around here?','neutro'),
  L('What time do you close?','Que horas vocês fecham?','What time do you close? pergunta o horário de fechar. Com loja, you = vocês.','neutro'),
  L('Can I pay by card?','Posso pagar com cartão?','Pay by card é pagar com cartão; in cash, em dinheiro.','neutro'),
  L('Cool, thanks!','Beleza, valeu!','Cool, thanks! encerra uma conversa informal: beleza, valeu!')],
  quiz:Q('Como perguntar o horário em que uma loja fecha?','What time do you close?',['What hour you close?','When is the close of you?','What time are you closing it?'],'What time do you close? é a forma natural.')},
 'mastery-u22':{intro:'Para resolver situações: uma pergunta por vez, confirmar e agradecer. Frases curtas e educadas funcionam melhor.',lines:[
  L('Sorry to bother you, quick question.','Desculpa incomodar, uma pergunta rápida.','Sorry to bother you abre um pedido a um desconhecido: desculpe incomodar.','neutro'),
  L('So it’s on the second floor?','Então fica no segundo andar?','Uma frase afirmativa com entonação subindo vira pergunta de confirmação: so it’s on the second floor?'),
  L('Got it, thanks so much!','Entendi, muito obrigado!','Got it é a forma curta de I’ve got it: entendi. Thanks so much = muito obrigado.'),
  L('Have a good one!','Tenha um bom dia!','Have a good one! é uma despedida comum nos EUA: tenha um bom dia.')],
  quiz:Q('O atendente explicou o caminho e você entendeu. O que diz?','Got it, thanks so much!',['I got, thanks so much!','Understood it, thanks very!','I have it, thanks much!'],'Got it é “entendi”, curto e muito falado. Thanks so much reforça o agradecimento.')}
};
// Mais duas falas por lição, só para ler e ouvir (natural-en-a1-more.js).
for(const [id,more] of Object.entries(NATURAL_EN_A1_MORE))if(NATURAL_EN_A1[id])NATURAL_EN_A1[id].more=more;
