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
  L('See you later! – See ya!','Até mais! – Até!','See ya = see you, bem informal.','gíria')],
  quiz:Q('Um amigo diz “What’s up?”. Qual resposta é a mais natural?','Not much, you?',['I am up.','The sky.','Yes, I am fine, thank you very much.'],'What’s up? é um “e aí?”. Responda curto: Not much / Nothing much.')},
 name:{intro:'Para se apresentar, nativos dizem I’m Ana muito mais do que My name is Ana. E respondem Nice to meet you.',lines:[
  L('Hi, I’m Leo.','Oi, eu sou o Leo.','I’m + nome é a apresentação mais comum.'),
  L('Nice to meet you! – You too!','Prazer! – Igualmente!','You too responde Nice to meet you.','neutro'),
  L('Sorry, what’s your name again?','Desculpa, qual é seu nome mesmo?','Again no fim = mesmo, de novo.'),
  L('Everyone calls me Gabi.','Todo mundo me chama de Gabi.','Para dizer um apelido.')],
  quiz:Q('Alguém diz “Nice to meet you!”. O que responder?','You too!',['Me too meet!','Nice to meet me!','Yes, nice.'],'You too = igualmente. Também vale Nice to meet you too.')},
 polite:{intro:'Educação em inglês é muito marcada: please e thank you aparecem o tempo todo, e Sorry serve para pedir desculpa e para pedir licença.',lines:[
  L('Thanks a lot!','Valeu! / Muito obrigado!','Thanks é mais comum que Thank you entre amigos.'),
  L('No problem! / No worries!','Imagina! / De nada!','Respostas comuns a Thanks; You’re welcome é mais formal.'),
  L('Sorry, can I get past?','Com licença, posso passar?','Sorry também serve para pedir passagem.'),
  L('Excuse me, is this seat taken?','Com licença, esse lugar está ocupado?','Excuse me para chamar a atenção de alguém.','neutro')],
  quiz:Q('Seu amigo diz “Thanks!”. Qual resposta soa mais natural entre amigos?','No worries!',['You are welcome very much.','Not thanks.','Of nothing!'],'No worries e No problem são as respostas mais comuns no dia a dia.')},
 pronouns:{intro:'Na fala, os pronomes quase sempre vêm contraídos com o verbo: I’m, you’re, we’re, they’re, it’s.',lines:[
  L('We’re from Brazil.','A gente é do Brasil.','We’re = we are.'),
  L('They’re my friends from college.','Eles são meus amigos da faculdade.','College = faculdade, nos EUA.'),
  L('It’s me!','Sou eu!','Ao bater na porta ou atender o interfone.'),
  L('You guys are awesome.','Vocês são demais.','You guys = vocês, muito usado nos EUA.','gíria')],
  quiz:Q('Como os americanos costumam dizer “vocês” ao falar com um grupo de amigos?','you guys',['you all people','yous','your'],'You guys é muito comum, para qualquer gênero. No sul dos EUA também se ouve y’all.')},
 tobe:{intro:'O verbo be aparece contraído e em respostas curtas: I’m good, It’s fine, Are you okay? – Yeah, I am.',lines:[
  L('I’m good, thanks.','Tô bem, obrigado.','I’m good é a resposta mais comum a How are you?'),
  L('Are you okay? – Yeah, I’m fine.','Você tá bem? – Tô, sim.','Okay e fine são bem usados.'),
  L('It’s not a big deal.','Não é nada demais.','Big deal = coisa importante.'),
  L('She’s really nice.','Ela é muito legal.','Nice = legal, simpático.')],
  quiz:Q('Alguém pergunta “How are you?”. Qual resposta é a mais comum na fala?','I’m good, thanks. You?',['I am being good.','I have good.','I’m well very.'],'I’m good, thanks é a resposta natural. You? devolve a pergunta.')},
 family:{intro:'Para família, nativos usam mom, dad, my folks (meus pais) e my brother/sister. Também é comum perguntar Do you have any siblings?',lines:[
  L('My mom’s a teacher.','Minha mãe é professora.','Mom é americano; mum é britânico.'),
  L('Do you have any brothers or sisters?','Você tem irmãos?','Em perguntas e negativas, use any: Do you have any brothers? Em afirmativas, some: I have some friends.','neutro'),
  L('I’m visiting my folks this weekend.','Vou visitar meus pais neste fim de semana.','Folks = pais, família.','gíria'),
  L('She’s my cousin, but we’re like sisters.','Ela é minha prima, mas somos como irmãs.','Like = como.')],
  quiz:Q('O que significa “my folks” numa conversa?','Meus pais.',['Meus garfos.','Meus amigos do trabalho.','Meus vizinhos.'],'Folks = pais ou família, bem informal.')},
 routines:{intro:'Para rotina, o presente simples vem com expressões do dia a dia: get up, grab breakfast, head to work, hit the gym.',lines:[
  L('I usually get up at seven.','Normalmente acordo às sete.','Get up = levantar da cama.','neutro'),
  L('I grab a coffee on the way to work.','Pego um café no caminho do trabalho.','Grab = pegar rápido.'),
  L('I hit the gym after work.','Vou para a academia depois do trabalho.','Hit the gym = ir à academia.','gíria'),
  L('On weekends I just chill.','Nos fins de semana eu só relaxo.','Chill = relaxar, ficar de boa.','gíria')],
  quiz:Q('O que significa “I hit the gym every morning”?','Vou à academia toda manhã.',['Bato na academia toda manhã.','Passo pela academia toda manhã.','Odeio a academia toda manhã.'],'Hit the gym = ir treinar. É uma expressão fixa.')},
 likes:{intro:'Nativos falam de gostos com reforços: I love…, I’m really into…, I’m not a big fan of…',lines:[
  L('I’m really into music.','Curto muito música.','Be into = gostar muito de, curtir.'),
  L('I’m not a big fan of spicy food.','Não sou muito fã de comida apimentada.','Jeito suave de dizer que não gosta.','neutro'),
  L('I love it!','Amei!','Love é muito usado para coisas também.'),
  L('It’s okay, I guess.','É ok, acho.','I guess no fim mostra pouco entusiasmo.')],
  quiz:Q('Como dizer, de forma educada, que você não gosta muito de café?','I’m not a big fan of coffee.',['I no like coffee.','I don’t fan coffee.','Coffee is not my fan.'],'Not a big fan of = não sou muito fã de. Soa mais gentil que I don’t like.')},
 questions:{intro:'Perguntas do dia a dia são curtas e contraídas: What do you do?, Where are you from?, Do you wanna…?',lines:[
  L('So, what do you do?','E aí, você trabalha com o quê?','What do you do? pergunta a profissão.'),
  L('Where are you from?','De onde você é?','Em inglês, a preposição fica no fim da pergunta: Where are you from? (não From where are you?).','neutro'),
  L('Do you wanna come?','Quer vir?','Wanna = want to.','gíria'),
  L('How come?','Como assim? / Por quê?','How come? = why?, bem informal.')],
  quiz:Q('Numa festa, alguém pergunta “What do you do?”. O que ela quer saber?','Com o que você trabalha.',['O que você está fazendo agora.','O que você faz no fim de semana.','O que você quer beber.'],'What do you do? = qual é a sua profissão.')},
 food:{intro:'No café ou restaurante, os nativos pedem com Can I get…?, I’ll have…, e respondem For here or to go?',lines:[
  L('Can I get a latte, please?','Pode me ver um latte, por favor?','Can I get… é o pedido mais comum no balcão.'),
  L('For here or to go? – To go, please.','Para comer aqui ou levar? – Para levar, por favor.','To go = para viagem.','neutro'),
  L('Could we get the check, please?','Pode trazer a conta, por favor?','Check = conta (EUA); bill (Reino Unido).','neutro'),
  L('I’m starving!','Tô morrendo de fome!','Starving = faminto, exagero comum.')],
  quiz:Q('O atendente pergunta “For here or to go?”. Você vai levar. O que responde?','To go, please.',['For go, please.','To take, please.','Here go, please.'],'To go = para levar. For here = para consumir no local.')},
 shopping:{intro:'Nas compras: How much is it?, I’m just looking, Can I pay by card?, e o vendedor pergunta Do you need a bag?',lines:[
  L('How much is this?','Quanto custa isso?','Pergunta mais curta e comum que How much does it cost?','neutro'),
  L('I’m just looking, thanks.','Só estou olhando, obrigado.','Resposta padrão ao vendedor.','neutro'),
  L('Do you take cards?','Vocês aceitam cartão?','Take = aceitar, nesse contexto.'),
  L('That’s a rip-off!','Isso é um roubo!','Rip-off = preço abusivo.','gíria')],
  quiz:Q('Você quer saber se a loja aceita cartão. O que pergunta?','Do you take cards?',['Do you catch cards?','You have card?','Is card possible to pay?'],'Do you take cards? é a pergunta natural. Take = aceitar.')},
 directions:{intro:'Para pedir caminho: How do I get to…?, Is it far?, e as respostas: It’s two blocks down, You can’t miss it.',lines:[
  L('Excuse me, how do I get to the station?','Com licença, como chego à estação?','How do I get to…? é a pergunta padrão.','neutro'),
  L('It’s two blocks down on the right.','Fica a duas quadras, à direita.','Block = quarteirão, quadra.'),
  L('Is it far from here?','É longe daqui?','Far = longe.','neutro'),
  L('You can’t miss it.','Não tem erro.','Frase que encerra a explicação.')],
  quiz:Q('Como perguntar o caminho até um museu?','How do I get to the museum?',['How I go the museum?','Where is the way of the museum?','How arrive museum?'],'How do I get to…? = como eu chego a…?')},
 weather:{intro:'O tempo é assunto clássico: It’s freezing, It’s so hot today, Looks like rain.',lines:[
  L('It’s freezing out there!','Tá um gelo lá fora!','Freezing = muito frio.'),
  L('It’s so hot today.','Tá muito calor hoje.','So reforça o adjetivo: it’s so hot today. Very também serve, mas so é mais comum na fala.'),
  L('Looks like it’s gonna rain.','Parece que vai chover.','Looks like = parece que.'),
  L('What’s the weather like tomorrow?','Como vai estar o tempo amanhã?','What’s… like? pede descrição.','neutro')],
  quiz:Q('Como dizer que está muito frio lá fora, do jeito que se fala?','It’s freezing out there!',['It’s very cold of outside.','It makes cold outside.','It’s ice there.'],'Freezing = congelando, muito frio.')},
 plans:{intro:'Convites e planos usam Wanna…?, Are you free…?, Let’s… e respostas como Sounds good! ou I can’t, sorry.',lines:[
  L('Are you free on Friday?','Você está livre na sexta?','Free = disponível.','neutro'),
  L('Wanna grab lunch?','Bora almoçar?','Grab lunch = almoçar rapidinho.','gíria'),
  L('Sounds good!','Fechado! / Boa!','Aceita o convite.'),
  L('I can’t this time, maybe next week?','Desta vez não dá, quem sabe semana que vem?','Recusa educada.')],
  quiz:Q('Um amigo convida para um café e você aceita. O que diz?','Sounds good!',['It sounds good to me very.','Good sound!','Yes, I accept your invitation.'],'Sounds good! = beleza, fechado. A última opção soa formal demais.')},
 help:{intro:'Para pedir ajuda ou entender melhor: Can you help me?, Sorry, I don’t get it, Could you speak more slowly?',lines:[
  L('Could you help me with this?','Você pode me ajudar com isso?','Could you + verbo base é a forma educada de pedir: Could you help me with this? Mais direto: Can you…?','neutro'),
  L('Sorry, I don’t get it.','Desculpa, não entendi.','Get it = entender.'),
  L('Could you speak a little slower?','Pode falar um pouco mais devagar?','Pedido útil para quem aprende.','neutro'),
  L('What does that mean?','O que isso quer dizer?','Mean = significar.','neutro')],
  quiz:Q('Você não entendeu uma piada. O que diz?','Sorry, I don’t get it.',['Sorry, I don’t take it.','Sorry, I no understand.','Sorry, it doesn’t enter.'],'Get it = entender. Muito usado na fala.')},
 time:{intro:'Nas horas, os americanos dizem muito os números direto: It’s seven thirty, It’s ten fifteen. E perguntam What time is it? ou Do you have the time?',lines:[
  L('What time is it?','Que horas são?','A pergunta mais comum.','neutro'),
  L('It’s seven thirty.','São sete e meia.','Na fala, é comum dizer a hora e os minutos direto: It’s seven thirty = São sete e meia.','neutro'),
  L('I’ll be there around eight.','Chego lá por volta das oito.','Around = por volta de.'),
  L('We’re running late!','A gente tá atrasado!','Run late = estar atrasado.')],
  quiz:Q('Como dizer “chego por volta das nove”?','I’ll be there around nine.',['I arrive there around of nine.','I’ll be there about the nine hours.','I go there nine around.'],'Around nine = por volta das nove. Não se diz “nine hours” para horas do relógio.')},
 days:{intro:'Dias e meses vêm com on (on Monday), in (in May) e expressões como this weekend, next week, the day after tomorrow.',lines:[
  L('See you on Monday!','Até segunda!','Dias da semana usam on: on Monday, on Friday. See you on Monday! = Até segunda!'),
  L('What are you doing this weekend?','O que você vai fazer neste fim de semana?','This weekend = este fim de semana.'),
  L('My birthday’s in May.','Meu aniversário é em maio.','In + mês.','neutro'),
  L('TGIF!','Graças a Deus é sexta!','Thank God it’s Friday, gíria de mensagem.','gíria')],
  quiz:Q('Como dizer “até segunda!” ao se despedir?','See you on Monday!',['See you in Monday!','See you at Monday!','Until Monday see!'],'Com dias da semana, use on: on Monday.')},
 numbers:{intro:'Números na vida real: telefones dígito a dígito (com oh no lugar de zero), preços como five ninety-nine e idades como I’m twenty-five.',lines:[
  L('My number’s five-five-five, oh-one-two-three.','Meu número é 555-0123.','Zero vira oh nos telefones.'),
  L('It’s five ninety-nine.','Custa 5,99.','Preços: dólares e centavos sem dizer dollars e cents.'),
  L('I’m twenty-five.','Tenho 25 anos.','Sem years old na fala.'),
  L('It’s like a hundred bucks.','É tipo uns cem dólares.','Bucks = dólares.','gíria')],
  quiz:Q('Como os americanos costumam falar o preço US$ 3,49?','three forty-nine',['three dollars and forty-nine of cents','three point forty-nine','thirty-four nine'],'Preços se dizem em dois blocos: three forty-nine.')},
 articles:{intro:'Na fala, a vira um “uh” bem curto e the vira “thuh”. O erro mais comum de brasileiros é esquecer o a: She’s a doctor.',lines:[
  L('She’s a nurse.','Ela é enfermeira.','Com profissões, use a/an.','neutro'),
  L('I need an hour.','Preciso de uma hora.','An antes de som de vogal: an hour.','neutro'),
  L('Can you pass me the salt?','Pode me passar o sal?','The para algo que os dois sabem qual é.'),
  L('It’s a long story.','É uma longa história.','Frase comum para não explicar tudo.')],
  quiz:Q('Como dizer “ele é médico” em inglês?','He’s a doctor.',['He’s doctor.','He’s a medic.','He’s one doctor.'],'Profissões levam a/an: he’s a doctor. Medic é socorrista ou médico militar, não o médico comum.')},
 colors:{intro:'Adjetivos vêm antes do substantivo (a red car) e na fala aparecem reforçados: super cute, really nice, kind of dark.',lines:[
  L('I love your blue jacket!','Amei sua jaqueta azul!','Adjetivo antes do substantivo.'),
  L('It’s kind of dark in here.','Tá meio escuro aqui.','Kind of = meio.'),
  L('That’s so cute!','Que fofo!','Cute = fofo.'),
  L('The black one or the white one?','O preto ou o branco?','One evita repetir o substantivo.')],
  quiz:Q('Numa loja, como perguntar “o vermelho ou o azul?” sem repetir o nome do produto?','The red one or the blue one?',['The red or the blue one one?','The one red or the one blue?','Red it or blue it?'],'One substitui o substantivo já mencionado: the red one.')},
 thisthat:{intro:'This e that aparecem muito para apontar e para reagir: This is great!, That’s awesome!, That’s it!',lines:[
  L('That’s awesome!','Que demais!','Reação de empolgação.'),
  L('This one, please.','Este aqui, por favor.','Apontando para algo perto.'),
  L('Is that yours?','Aquilo é seu?','That para algo mais longe.','neutro'),
  L('That’s it for today.','É isso por hoje.','Encerra uma atividade.')],
  quiz:Q('Seu amigo conta que passou na prova. Qual reação é natural?','That’s awesome!',['This is awesome me!','That awesome is!','It’s awesome that one!'],'That’s awesome! = que demais!')},
 rooms:{intro:'Cômodos na fala: the bathroom, the kitchen, the living room, my room. Para visitas: Make yourself at home.',lines:[
  L('Where’s the bathroom?','Onde fica o banheiro?','Bathroom = banheiro (EUA).','neutro'),
  L('Make yourself at home.','Fique à vontade.','Frase de quem recebe visita.','neutro'),
  L('I’m in my room.','Tô no meu quarto.','Room = quarto, cômodo.'),
  L('The kitchen’s a mess.','A cozinha tá uma bagunça.','Mess = bagunça.')],
  quiz:Q('Você recebe um amigo em casa. Como dizer “fique à vontade”?','Make yourself at home.',['Make your house.','Stay comfortable of home.','Be in your home.'],'Make yourself at home = sinta-se em casa.')},
 thereis:{intro:'Na fala, there is vira there’s, até com plural às vezes. Is there…? é a pergunta para procurar algo.',lines:[
  L('There’s a great café nearby.','Tem um café ótimo aqui perto.','There’s é there is: há, tem. Use para dizer que algo existe num lugar: There’s a great café nearby.'),
  L('Is there a pharmacy around here?','Tem uma farmácia aqui por perto?','Around here = por aqui.','neutro'),
  L('There aren’t any seats left.','Não sobrou nenhum lugar.','Any em negativas.','neutro'),
  L('There’s nothing to do here.','Não tem nada para fazer aqui.','Nothing = nada.')],
  quiz:Q('Como perguntar se tem um mercado por perto?','Is there a supermarket around here?',['Have a supermarket here?','There is supermarket near?','Has there a supermarket?'],'Para perguntar se existe algo: Is there…? Have não se usa assim.')},
 positions:{intro:'Para dizer onde algo está: on the table, next to, under, right there. Na fala, right reforça: right here, right behind you.',lines:[
  L('It’s right there, on the table.','Tá bem ali, em cima da mesa.','Right there = bem ali.'),
  L('Your keys are next to the TV.','Suas chaves estão do lado da TV.','Next to = ao lado de.','neutro'),
  L('Look behind you!','Olha atrás de você!','Behind = atrás.'),
  L('I left it in the car.','Deixei no carro.','In the car = dentro do carro.')],
  quiz:Q('Como dizer “está bem ali”?','It’s right there.',['It’s correct there.','It’s there right ok.','It’s just place there.'],'Right aqui reforça: right there = bem ali.')},
 does:{intro:'Na pergunta, does you some na fala: “Does she…” soa “Duz she…”. E respostas curtas: Yeah, she does / No, he doesn’t.',lines:[
  L('Does she work here? – Yeah, she does.','Ela trabalha aqui? – Trabalha.','Resposta curta repete does.'),
  L('He doesn’t eat meat.','Ele não come carne.','Com he, she e it, a negação usa doesn’t, e o verbo perde o -s: he doesn’t eat (não doesn’t eats).','neutro'),
  L('Does it matter?','Isso importa?','Matter = importar.'),
  L('It doesn’t matter.','Tanto faz. / Não importa.','Frase muito usada.')],
  quiz:Q('Alguém pergunta qual filme ver e você não tem preferência. O que diz?','It doesn’t matter.',['It don’t matter.','It doesn’t matters.','No matter it.'],'It doesn’t matter = tanto faz. Doesn’t + verbo base: matter.')},
 frequency:{intro:'Frequência na fala: usually, all the time, every now and then, hardly ever. Never vem antes do verbo.',lines:[
  L('I do that all the time.','Faço isso o tempo todo.','All the time = sempre, o tempo todo.'),
  L('We go there every now and then.','A gente vai lá de vez em quando.','Every now and then = de vez em quando.'),
  L('I hardly ever watch TV.','Quase nunca vejo TV.','Hardly ever = quase nunca.','neutro'),
  L('I never drink coffee at night.','Nunca tomo café à noite.','Never antes do verbo principal.','neutro')],
  quiz:Q('Como dizer “de vez em quando” de forma natural?','every now and then',['each now and after','sometimes and times','one time in a time'],'Every now and then (ou once in a while) = de vez em quando.')},
 workstudy:{intro:'Para trabalho e estudo: I work at…, I’m in med school, I’m a student, I’m studying for a test.',lines:[
  L('I’m in med school.','Faço faculdade de medicina.','Med school = medical school.'),
  L('I work at a hospital.','Trabalho num hospital.','Para o lugar de trabalho, use at ou in: I work at a hospital. Para a empresa, for: I work for Google.','neutro'),
  L('I’ve got a test tomorrow.','Tenho prova amanhã.','I’ve got = I have, na fala.'),
  L('I’m so busy this week.','Tô muito ocupado essa semana.','Busy = ocupado.')],
  quiz:Q('Como dizer “faço faculdade de medicina” do jeito que se fala nos EUA?','I’m in med school.',['I do medicine faculty.','I make medical school.','I’m in the faculty of medicine.'],'Med school = faculdade de medicina. Faculty em inglês é o corpo docente.')},
 ingform:{intro:'O present continuous é o que se usa no celular e na conversa para o que está acontecendo: I’m on my way, I’m coming!',lines:[
  L('I’m coming!','Já vou!','Resposta a quem chama.'),
  L('I’m on my way.','Tô a caminho.','On my way = a caminho.'),
  L('What are you up to?','O que você tá fazendo?','Up to = fazendo, aprontando.','gíria'),
  L('I’m just chilling at home.','Só tô de boa em casa.','Chilling = relaxando.','gíria')],
  quiz:Q('Um amigo manda “What are you up to?”. O que ele pergunta?','O que você está fazendo.',['Para onde você está subindo.','Quanto você mede.','Você está acordado?'],'What are you up to? = o que você está fazendo / aprontando.')},
 actions:{intro:'Para descrever uma cena, nativos usam o -ing com expressões como hanging out, waiting for, looking at.',lines:[
  L('They’re waiting for the bus.','Eles estão esperando o ônibus.','Wait pede for antes de quem ou do que se espera: wait for the bus. Sem for, só wait: I’m waiting.','neutro'),
  L('The kids are playing outside.','As crianças estão brincando lá fora.','Kids = crianças.'),
  L('She’s looking at her phone.','Ela está olhando o celular.','Look at = olhar para.','neutro'),
  L('Everyone’s just hanging out.','Todo mundo tá só de bobeira.','Hang out = passar o tempo junto.')],
  quiz:Q('Como dizer “eles estão esperando o ônibus”?','They’re waiting for the bus.',['They’re waiting the bus.','They are expecting the bus.','They’re hoping the bus.'],'Wait for + coisa/pessoa: o for é obrigatório. Expect é esperar que algo aconteça, e hope é ter esperança.')},
 nowhabit:{intro:'Diferença na prática: I work from home (sempre) e I’m working from home today (só hoje).',lines:[
  L('I usually drive, but today I’m taking the bus.','Normalmente vou de carro, mas hoje vou de ônibus.','Rotina no simples; exceção no continuous.'),
  L('I’m working from home today.','Hoje tô trabalhando de casa.','O present continuous indica algo temporário: I’m working from home today. Para hábito, I work from home.'),
  L('She lives in Rio, but she’s staying with us this week.','Ela mora no Rio, mas está ficando com a gente esta semana.','Stay = ficar hospedado.','neutro'),
  L('I don’t usually do this!','Eu não costumo fazer isso!','Usually com o presente simples.')],
  quiz:Q('Você sempre vai a pé, mas hoje pegou um táxi. Como conta?','I usually walk, but today I’m taking a cab.',['I’m usually walking, but today I take a cab.','I walk usually, but today I taking a cab.','I usually am walk, but today I take cab.'],'Hábito: presente simples. O que é só hoje: present continuous.')},
 can:{intro:'Can quase não tem força na fala: I can swim soa “I kn swim”. Já can’t é forte: “I CAN’T swim”.',lines:[
  L('Can you give me a hand?','Pode me dar uma mão?','Give a hand = ajudar.'),
  L('I can’t make it tonight.','Não vou conseguir ir hoje à noite.','Make it = conseguir ir.'),
  L('Can I ask you something?','Posso te perguntar uma coisa?','Pedido de permissão.','neutro'),
  L('Sure, go ahead.','Claro, pode falar.','Go ahead = vá em frente.')],
  quiz:Q('Você precisa de ajuda para carregar uma caixa. O que pede?','Can you give me a hand?',['Can you give me your hand?','Can you help me with hand?','Can you hand me?'],'Give me a hand = me dá uma mão, me ajuda.')},
 havehas:{intro:'Na fala, have got aparece muito (I’ve got, she’s got) e have também serve para comer e beber: I’ll have a coffee.',lines:[
  L('I’ve got two brothers.','Tenho dois irmãos.','I’ve got = I have.'),
  L('She’s got a cold.','Ela está resfriada.','Have a cold = estar resfriado.'),
  L('Do you have a minute?','Você tem um minuto?','Para pedir um tempo de alguém.','neutro'),
  L('Let’s have lunch.','Vamos almoçar.','Have lunch = almoçar.')],
  quiz:Q('Como dizer “vamos almoçar” do jeito natural?','Let’s have lunch.',['Let’s take lunch.','Let’s do lunch it.','Let’s eat the lunch now.'],'Have lunch / have dinner / have breakfast são as formas comuns.')},
 possessives:{intro:'Na fala, os possessivos aparecem com mine/yours para não repetir: Is this yours? – Yeah, it’s mine.',lines:[
  L('Is this yours? – Yeah, it’s mine.','Isso é seu? – É, é meu.','Mine e yours sem substantivo.'),
  L('That’s my bad.','Foi mal, a culpa é minha.','My bad = foi mal.','gíria'),
  L('Whose phone is this?','De quem é esse celular?','Whose = de quem.','neutro'),
  L('It’s their house, not ours.','A casa é deles, não nossa.','Ours = nosso.','neutro')],
  quiz:Q('Você esbarrou em alguém sem querer e quer dizer “foi mal”. O que diz?','My bad!',['Mine bad!','Bad me!','My wrong!'],'My bad = foi mal, erro meu. Bem informal.')},
 body:{intro:'Partes do corpo aparecem em expressões: My feet are killing me, I hurt my back, I’ve got a headache.',lines:[
  L('My feet are killing me.','Meus pés estão me matando.','Exagero para dor.'),
  L('I’ve got a headache.','Tô com dor de cabeça.','Headache = dor de cabeça.'),
  L('I hurt my back at the gym.','Machuquei as costas na academia.','Hurt = machucar; passado igual.','neutro'),
  L('Wash your hands, dinner’s ready!','Lava as mãos, o jantar tá pronto!','Imperativo comum em casa.')],
  quiz:Q('O que quer dizer “My back is killing me”?','Estou com muita dor nas costas.',['Alguém está me atacando pelas costas.','Minhas costas estão bem.','Estou de costas para você.'],'Killing me = está me matando de dor. Exagero comum.')},
 feelings:{intro:'Sentimentos na fala: I’m so tired, I’m stressed out, I’m excited, I’m bored. E as reações: Aw, that sucks!',lines:[
  L('I’m stressed out.','Tô estressado.','Stressed out = muito estressado.'),
  L('I’m so excited for the trip!','Tô muito animado com a viagem!','Excited = animado, não “excitado”.'),
  L('I’m bored.','Tô entediado.','Bored = entediado; boring = chato.','neutro'),
  L('Aw, that sucks.','Poxa, que droga.','Reação a uma notícia ruim.','gíria')],
  quiz:Q('Como dizer que você está animado para a festa?','I’m so excited for the party!',['I’m so exciting for the party!','I’m animated for the party!','I’m so excite the party!'],'Excited = animado (a pessoa). Exciting = empolgante (a coisa).')},
 doctor:{intro:'No médico: I don’t feel well, I’ve been coughing, It hurts here, e o médico pergunta How long have you had this?',lines:[
  L('I don’t feel well.','Não estou me sentindo bem.','Frase para começar a consulta.','neutro'),
  L('It hurts right here.','Dói bem aqui.','Hurt = doer.','neutro'),
  L('I’ve had a fever since yesterday.','Estou com febre desde ontem.','Have a fever = ter febre.','neutro'),
  L('I need to call in sick.','Preciso avisar que estou doente.','Call in sick = faltar ao trabalho por doença.')],
  quiz:Q('Você vai faltar ao trabalho porque está doente. Como diz?','I need to call in sick.',['I need to call sick.','I need to telephone my sickness.','I need to say I’m ill to call.'],'Call in sick = ligar avisando que está doente.')},
 'u19-fundamentos':{intro:'Para descrever pessoas na conversa: She’s tall, He’s got curly hair, She’s kind of shy.',lines:[
  L('He’s tall and kind of quiet.','Ele é alto e meio quieto.','Kind of suaviza o adjetivo.'),
  L('She’s got long curly hair.','Ela tem cabelo comprido e cacheado.','She’s got = she has, comum no inglês britânico. Para cabelo: she’s got long curly hair.'),
  L('He looks just like his dad.','Ele é a cara do pai.','Look like = parecer com.'),
  L('She’s really outgoing.','Ela é muito extrovertida.','Outgoing = extrovertido.','neutro')],
  quiz:Q('Como dizer “ele é a cara do pai”?','He looks just like his dad.',['He has the face of his dad.','He looks his dad face.','He is the dad face.'],'Look like = parecer com. Just like reforça.')},
 'applied-u19':{intro:'Descrever sem julgar: fale do que se vê (wears glasses, has a beard) e suavize com a bit, pretty, kind of.',lines:[
  L('She’s the one with the glasses.','É aquela de óculos.','The one with… identifica alguém.'),
  L('He’s wearing a gray hoodie.','Ele está com um moletom cinza.','Hoodie = moletom com capuz.'),
  L('She’s pretty tall.','Ela é bem alta.','Pretty aqui = bem, bastante.'),
  L('He’s got a beard now.','Ele está de barba agora.','Have got a beard = ter barba.')],
  quiz:Q('Como apontar alguém numa festa: “é aquele de camisa vermelha”?','He’s the one in the red shirt.',['He’s the who red shirt.','He’s the one with the shirt red.','He’s the one of red shirt.'],'The one in/with… identifica alguém por um detalhe.')},
 'u20-fundamentos':{intro:'Transporte na fala: take the bus, catch a train, get a ride, walk there.',lines:[
  L('I usually take the subway.','Normalmente pego o metrô.','Subway = metrô (EUA).'),
  L('Can you give me a ride?','Você me dá uma carona?','Ride = carona.'),
  L('It’s a ten-minute walk.','É uma caminhada de dez minutos.','Ten-minute sem s.','neutro'),
  L('I need to catch the last train.','Preciso pegar o último trem.','Catch = pegar a tempo.')],
  quiz:Q('Como pedir carona a um amigo?','Can you give me a ride?',['Can you give me a race?','Can you carry me?','Can you drive myself?'],'Ride = carona. Give someone a ride = dar carona.')},
 'lab-u20':{intro:'Para confirmar um trajeto, nativos repetem e perguntam right?: So I get off at the third stop, right?',lines:[
  L('Does this bus go downtown?','Esse ônibus vai para o centro?','Downtown = centro da cidade.','neutro'),
  L('So I get off at the third stop, right?','Então eu desço na terceira parada, certo?','Get off = descer do ônibus.'),
  L('Is this the right platform?','Essa é a plataforma certa?','Platform = plataforma de trem.','neutro'),
  L('You’re gonna wanna transfer at Central.','Você vai querer fazer baldeação na Central.','Transfer = trocar de linha.','gíria')],
  quiz:Q('Como perguntar se o ônibus vai para o centro?','Does this bus go downtown?',['This bus goes to center?','Is this bus going the downtown center?','Does this bus go to the down city?'],'Downtown = centro. Does this bus go…? é a pergunta padrão.')},
 'u21-fundamentos':{intro:'Em serviços e atendimento: Can I get…?, I’d like to…, How long will it take?',lines:[
  L('I’d like to make an appointment.','Gostaria de marcar um horário.','Make an appointment = marcar consulta ou horário.','neutro'),
  L('How long will it take?','Quanto tempo vai levar?','Take = levar tempo.','neutro'),
  L('Can I get a receipt?','Pode me dar um recibo?','Receipt = recibo, nota.'),
  L('Do I need to book ahead?','Preciso reservar antes?','Book ahead = reservar com antecedência.','neutro')],
  quiz:Q('Como pedir um recibo depois de pagar?','Can I get a receipt?',['Can I get a recipe?','Can I have a receive?','Give me a note of fiscal?'],'Receipt = recibo. Recipe é receita culinária.')},
 'applied-u21':{intro:'Para esclarecer um pedido: Just to confirm…, Sorry, I meant…, Is that right?',lines:[
  L('Just to confirm, that’s for Tuesday?','Só para confirmar, é para terça?','Just to confirm abre a checagem.','neutro'),
  L('Sorry, I meant the large one.','Desculpa, eu quis dizer o grande.','I meant = eu quis dizer.'),
  L('I think there’s a mistake on the bill.','Acho que tem um erro na conta.','Reclamação educada.','neutro'),
  L('No rush.','Sem pressa.','Para tranquilizar o atendente.')],
  quiz:Q('Você pediu o tamanho errado e quer corrigir. O que diz?','Sorry, I meant the small one.',['Sorry, I wanted say the small.','Sorry, I mean was the small.','Sorry, the small was my meaning.'],'I meant = eu quis dizer. One substitui o produto.')},
 'u22-fundamentos':{intro:'Revisão do A1 na fala: perguntas curtas, presente simples, There’s… e pedidos com Can I…?',lines:[
  L('Is there a bank around here?','Tem um banco aqui por perto?','Is there…? para procurar algo.','neutro'),
  L('What time do you close?','Que horas vocês fecham?','Pergunta comum em lojas.','neutro'),
  L('Can I pay by card?','Posso pagar com cartão?','Pay by card = pagar com cartão.','neutro'),
  L('Cool, thanks!','Beleza, valeu!','Fecho informal.')],
  quiz:Q('Como perguntar o horário em que uma loja fecha?','What time do you close?',['What hour you close?','When is the close of you?','What time are you closing it?'],'What time do you close? é a forma natural.')},
 'mastery-u22':{intro:'Para resolver situações: uma pergunta por vez, confirmar e agradecer. Frases curtas e educadas funcionam melhor.',lines:[
  L('Sorry to bother you, quick question.','Desculpa incomodar, uma pergunta rápida.','Abertura educada.','neutro'),
  L('So it’s on the second floor?','Então fica no segundo andar?','Confirmação com entonação de pergunta.'),
  L('Got it, thanks so much!','Entendi, muito obrigado!','Got it = entendi.'),
  L('Have a good one!','Tenha um bom dia!','Despedida comum nos EUA.')],
  quiz:Q('O atendente explicou o caminho e você entendeu. O que diz?','Got it, thanks so much!',['I got, thanks so much!','Understood it, thanks very!','I have it, thanks much!'],'Got it = entendi. Muito usado na fala.')}
};
// Mais duas falas por lição, só para ler e ouvir (natural-en-a1-more.js).
for(const [id,more] of Object.entries(NATURAL_EN_A1_MORE))if(NATURAL_EN_A1[id])NATURAL_EN_A1[id].more=more;
