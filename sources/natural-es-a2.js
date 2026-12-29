// Espanhol A2 (Espanha): fala natural nas lições de gramática do A2. As duas de ortografia
// (acentuação e b/v) ficam de fora, porque tratam de escrita.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const G='fl-es-es-grammar-';
export const NATURAL_ES_A2={
 [G+'preterito-indefinido-regular-e43d0fa1997f']:{intro:'O indefinido conta o que aconteceu num momento fechado: Ayer cené con Lucía, El verano pasado viajé a Lisboa.',lines:[
  L('Ayer cené con unos amigos.','Ontem jantei com uns amigos.','Com ayer, use o pretérito indefinido: ayer cené. Cenar = jantar.'),
  L('¿Viste el partido anoche?','Você viu o jogo ontem à noite?','Anoche é ontem à noite e pede o indefinido: ¿viste el partido?'),
  L('Me encantó la peli.','Adorei o filme.','Peli é a forma curta de película; me encantó = adorei, no indefinido.','gíria'),
  L('Llegamos tardísimo.','A gente chegou tardíssimo.','Tardísimo é tarde + -ísimo, um exagero comum: chegamos tardíssimo.')],
  quiz:Q('Como dizer “adorei o filme” na fala espanhola?','Me encantó la peli.',['Me encanté la peli.','Encanté la peli.','Me encantaba la peli ayer.'],'Encantar funciona como gustar: me encantó.')},
 [G+'marcadores-temporales-5c61dd8ff1c8']:{intro:'Marcadores na fala: anoche, anteayer (anteontem), el otro día, hace un rato (agora há pouco).',lines:[
  L('Te llamé hace un rato.','Te liguei agora há pouco.','Hace un rato é “agora há pouco”; hace + tempo marca quando foi.'),
  L('Anteayer fuimos al cine.','Anteontem fomos ao cinema.','Anteayer é anteontem; fuimos é o passado de ir (igual ao de ser).','neutro'),
  L('El otro día me encontré a Pablo.','Outro dia encontrei o Pablo.','El otro día é “um dia desses”; encontrarse a alguien = topar com alguém.'),
  L('Hace siglos que no te veo.','Faz séculos que não te vejo.','Hace siglos que no… exagera: faz séculos que não te vejo.')],
  quiz:Q('Como dizer “te mandei mensagem agora há pouco”?','Te escribí hace un rato.',['Te escribí en un rato.','Te escribí hace poco rato antes.','Te escribí un rato hace.'],'Hace un rato é há pouco tempo: te escribí hace un rato.')},
 [G+'preterito-irregular-bee862ee9fc4']:{intro:'Os irregulares mais usados na fala: fui, hice, tuve, estuve, dije, pude. Fui serve para ir e ser.',lines:[
  L('¿Qué hiciste el finde?','O que você fez no fim de semana?','Hiciste é o indefinido irregular de hacer: hice, hiciste, hizo.'),
  L('Estuve en casa de mis padres.','Estive na casa dos meus pais.','Estuve é o indefinido irregular de estar: estuve, estuviste, estuvo.'),
  L('No pude ir, lo siento.','Não pude ir, desculpa.','Pude é o indefinido de poder; lo siento pede desculpa.'),
  L('Me dijo que vendría.','Ele me disse que viria.','Dijo é o passado de decir; vendría, o condicional de venir, no relato.')],
  quiz:Q('Como perguntar “o que você fez ontem?”','¿Qué hiciste ayer?',['¿Qué haciste ayer?','¿Qué hacías ayer tú?','¿Qué hiciste tú ayer pasado?'],'Hacer no indefinido: hice, hiciste, hizo…')},
 [G+'preterito-perfecto-182055ce8093']:{intro:'Na Espanha, o pretérito perfecto é o passado de hoje e de experiências: Hoy he comido mucho, ¿Has estado en Roma?',lines:[
  L('Hoy he dormido fatal.','Hoje dormi muito mal.','Na Espanha, com hoy, use o pretérito perfecto: he dormido. Fatal = muito mal.','gíria'),
  L('¿Has estado alguna vez en Roma?','Você já esteve em Roma?','Alguna vez com pretérito perfecto pergunta por experiência: você já esteve?'),
  L('Todavía no he terminado.','Ainda não terminei.','Todavía no é “ainda não”: todavía no he terminado.'),
  L('¿Qué te ha pasado?','O que aconteceu com você?','¿Qué te ha pasado? pergunta o que acaba de acontecer com a pessoa.')],
  quiz:Q('Na Espanha, como dizer “hoje acordei cedo”?','Hoy me he levantado pronto.',['Hoy me levanté temprano ayer.','Hoy me levanto pronto.','Hoy he me levantado pronto.'],'Com hoy, na Espanha, use o pretérito perfecto: me he levantado.')},
 [G+'imperfecto-d64b7ae67ffa']:{intro:'O imperfeito descreve como as coisas eram: De pequeño vivía en el campo, Hacía un frío que pelaba.',lines:[
  L('De pequeño vivía en un pueblo.','Quando eu era pequeno, morava numa cidadezinha.','De pequeño é “quando eu era pequeno”; o imperfeito vivía descreve a época.'),
  L('Hacía un frío que pelaba.','Estava um frio de rachar.','Hacía un frío que pelaba é um frio de rachar, no imperfeito para descrever.','gíria'),
  L('Antes había un bar aquí.','Antes tinha um bar aqui.','Había é o imperfeito de hay, para o que existia antes.','neutro'),
  L('Estaba hecho polvo.','Eu estava acabado.','O imperfeito estaba descreve um estado no passado: eu estava acabado.')],
  quiz:Q('Como dizer “quando eu era criança, jogava bola na rua”?','De pequeño jugaba al fútbol en la calle.',['De pequeño jugué al fútbol en la calle siempre.','De pequeño juego al fútbol en la calle.','De pequeño jugaría al fútbol en la calle.'],'Hábitos da infância: imperfeito (jugaba).')},
 [G+'preterito-vs-imperfecto-bf6e1d02934d']:{intro:'O imperfeito monta a cena; o indefinido traz o que aconteceu: Estaba en la ducha cuando sonó el timbre.',lines:[
  L('Estaba en la ducha cuando sonó el timbre.','Eu estava no banho quando tocou a campainha.','Imperfeito para a cena (estaba), indefinido para o fato que interrompe (sonó).'),
  L('Iba a llamarte, pero se me olvidó.','Eu ia te ligar, mas esqueci.','Iba a + infinitivo é “eu ia”; se me olvidó = esqueci sem querer.'),
  L('Llovía tanto que nos quedamos en casa.','Chovia tanto que ficamos em casa.','Tanto que liga a causa ao resultado: llovía tanto que…'),
  L('No sabía que estabas aquí.','Eu não sabia que você estava aqui.','Saber e estados mentais no passado vão no imperfeito: no sabía.')],
  quiz:Q('Como dizer “eu ia te ligar, mas esqueci”?','Iba a llamarte, pero se me olvidó.',['Fui a llamarte, pero me olvidaba.','Iba a llamarte, pero olvidé me.','Voy a llamarte, pero se me olvidó.'],'Iba a = eu ia (plano no passado). Se me olvidó = esqueci.')},
 [G+'solia-b517e4e06978']:{intro:'Soler + infinitivo = costumar: Suelo ir en bici, De niño solía pasar el verano en la playa.',lines:[
  L('Suelo cenar tarde.','Costumo jantar tarde.','Soler + infinitivo é “costumar”: suelo cenar tarde.'),
  L('Solíamos quedar en el parque.','A gente costumava se encontrar no parque.','Solíamos é soler no imperfeito: costumávamos.'),
  L('¿Sueles venir por aquí?','Você costuma vir aqui?','¿Sueles venir por aquí? é a pergunta clássica para puxar papo num bar.'),
  L('No suelo beber café por la tarde.','Não costumo tomar café à tarde.','No suelo + infinitivo é “não costumo”: no suelo beber café.','neutro')],
  quiz:Q('Como perguntar “você costuma vir aqui?”','¿Sueles venir por aquí?',['¿Soles venir por aquí?','¿Costumbras venir aquí?','¿Sueles a venir aquí?'],'Soler é irregular: suelo, sueles, suele. Sem a antes do infinitivo.')},
 [G+'pronombres-objeto-directo-c10da0bfc9f0']:{intro:'Pronomes lo, la, los, las na fala: ¿Lo tienes?, No lo sé, La vi ayer. Lo sé é uma resposta muito comum.',lines:[
  L('No lo sé.','Não sei.','Lo retoma a informação que você não sabe: no lo sé.'),
  L('¿El móvil? Lo tengo yo.','O celular? Está comigo.','O objeto vem primeiro para dar ênfase e lo o retoma: lo tengo yo.'),
  L('La vi ayer en el metro.','Eu a vi ontem no metrô.','La é “a ela” como objeto direto: la vi (eu a vi).'),
  L('¡Lo sabía!','Eu sabia!','¡Lo sabía! reage quando você acerta uma suspeita: eu sabia!')],
  quiz:Q('Alguém pergunta “¿Dónde están las llaves?” e elas estão com você. O que responde?','Las tengo yo.',['Los tengo yo.','Tengo las yo.','Las yo tengo.'],'Llaves é feminino plural: las. O pronome vem antes do verbo.')},
 [G+'pronombres-objeto-indirecto-9be4500e5c4a']:{intro:'Le e les aparecem até redobrados na fala: Le dije a Ana que…, ¿Les has escrito a tus padres?',lines:[
  L('Le dije a Marta que viniera.','Eu disse à Marta para vir.','É comum repetir o objeto: le dije a Marta. Viniera é o subjuntivo do pedido.'),
  L('¿Te importa?','Você se importa?','Importar funciona como gustar: ¿te importa? (você se importa?).'),
  L('Les he mandado un mensaje.','Mandei uma mensagem para eles.','Les é “a eles, a elas” como objeto indireto: les he mandado.'),
  L('Me da igual.','Tanto faz para mim.','Me da igual é “tanto faz para mim”, muito usado.')],
  quiz:Q('Como dizer “tanto faz” em espanhol?','Me da igual.',['Me hace igual.','Es igual a mí.','Me da lo mismo de igual.'],'Me da igual = tanto faz. Também se diz me da lo mismo.')},
 [G+'doble-objeto-12a38ad65944']:{intro:'Com dois pronomes, le vira se: ¿Se lo has dicho?, Te lo dejo, Me lo pensaré.',lines:[
  L('¿Se lo has dicho?','Você contou para ele?','Le + lo vira se lo: ¿se lo has dicho? (você contou para ele?).'),
  L('Te lo dejo, no te preocupes.','Te empresto, não se preocupe.','Dejar é emprestar: te lo dejo. Te vem antes de lo.'),
  L('Me lo pensaré.','Vou pensar.','Resposta vaga, às vezes um “não” educado.'),
  L('¿Me lo pasas?','Me passa isso?','¿Me lo pasas? pede algo rápido: me passa isso? Me vem antes de lo.')],
  quiz:Q('Seu amigo quer saber se você contou a novidade para a Laura. O que ele pergunta?','¿Se lo has dicho a Laura?',['¿Le lo has dicho a Laura?','¿Lo le has dicho a Laura?','¿Se la has dicho lo?'],'Quando le e lo se juntam, le vira se: se lo has dicho.')},
 [G+'comparativos-b9b94b6a20e0']:{intro:'Comparar na fala: mucho más barato, mejor que nada, peor imposible, igual de…',lines:[
  L('Es mucho más barato.','É muito mais barato.','Mucho antes de más reforça o comparativo: mucho más barato.'),
  L('Mejor que nada.','Melhor que nada.','Mejor que nada é “melhor que nada”: aceita algo que não é ideal.'),
  L('¡Peor imposible!','Pior impossível!','¡Peor imposible! exagera: não tem como ser pior.'),
  L('Es igual de caro que el otro.','É tão caro quanto o outro.','Igual de + adjetivo + que compara igualdade: igual de caro que.')],
  quiz:Q('Como dizer “é bem mais rápido”?','Es mucho más rápido.',['Es muy más rápido.','Es más mucho rápido.','Es mucho rapidísimo más.'],'Com comparativos, reforce com mucho, não muy.')},
 [G+'superlativos-b5f61fe6de2c']:{intro:'Superlativos na fala usam -ísimo e exageros: carísimo, buenísimo, lo mejor del mundo.',lines:[
  L('¡Está riquísimo!','Está uma delícia!','Rico, para comida, é gostoso; riquísimo intensifica (o c vira qu).'),
  L('Es carísimo.','É caríssimo.','Caro + -ísimo vira carísimo, com um r só: é caríssimo.'),
  L('Es lo mejor que me ha pasado.','É a melhor coisa que me aconteceu.','Lo mejor é “a melhor coisa”: lo mejor que me ha pasado.'),
  L('Es el más majo del grupo.','É o mais gente boa do grupo.','El más + adjetivo + del forma o superlativo: el más majo del grupo.','gíria')],
  quiz:Q('Como elogiar uma comida: “está deliciosa!”?','¡Está buenísima!',['¡Es muy buenísima!','¡Está más buena!','¡Está la buenísima!'],'-ísimo já é o máximo: não use muy junto.')},
 [G+'tan-como-37db4802b4d1']:{intro:'Tan… como e tanto… como na fala: No es para tanto (não é para tanto), Tanto tú como yo.',lines:[
  L('No es para tanto.','Não é para tanto.','No es para tanto acalma alguém: não é para tanto.'),
  L('No es tan difícil como parece.','Não é tão difícil quanto parece.','Tan + adjetivo + como compara igualdade: tan difícil como.','neutro'),
  L('Tengo tanto trabajo como tú.','Tenho tanto trabalho quanto você.','Tanto + substantivo concorda: tanto trabajo, tanta gente.','neutro'),
  L('¡Te quiero tanto!','Te amo tanto!','Tanto sozinho, depois do verbo, reforça: te quiero tanto.')],
  quiz:Q('Seu amigo exagera num problema pequeno. O que você diz?','No es para tanto.',['No es tan tanto.','No es para tan.','No es tanto como.'],'No es para tanto acalma quem exagera: não é para tanto.')},
 [G+'imperativo-afirmativo-c7af50383f12']:{intro:'Imperativo na fala é suavizado: Oye, Mira, Venga, Dime, Pasa, pasa (entra).',lines:[
  L('Oye, ¿tienes un momento?','Ei, você tem um minuto?','Oye é “ei, escuta”, para chamar a atenção de alguém com tú.'),
  L('Mira, te lo explico.','Olha, eu te explico.','Mira abre uma explicação: olha. Te lo explico = eu te explico.'),
  L('Pasa, pasa, estás en tu casa.','Entra, entra, a casa é sua.','Repetir pasa é sinal de hospitalidade; estás en tu casa = fique à vontade.'),
  L('¡Venga, vamos!','Vamos lá!','Venga é “vamos, anda”, muito usado na Espanha para animar.','gíria')],
  quiz:Q('Para chamar a atenção de um amigo, o que você diz?','Oye, ¿tienes un momento?',['Oyes, ¿tienes un momento?','Escucha tú, ¿momento?','Oíd, ¿tienes un momento?'],'Oye é o imperativo de oír com tú: ei, escuta.')},
 [G+'imperativo-negativo-f71321420958']:{intro:'O imperativo negativo usa o subjuntivo: No te preocupes, No me digas, No te pases.',lines:[
  L('¡No me digas!','Não acredito! / Sério?','¡No me digas! reage com surpresa: não acredito!'),
  L('No te preocupes.','Não se preocupe.','No te preocupes, com subjuntivo, é o imperativo negativo: não se preocupe.'),
  L('No te pases.','Não exagera.','Pasarse é passar dos limites: no te pases (não exagera).','gíria'),
  L('No hagas ruido, que duerme el bebé.','Não faz barulho, que o bebê está dormindo.','No hagas é o imperativo negativo de hacer; que aqui é “porque”.')],
  quiz:Q('Alguém conta uma notícia surpreendente. Qual reação é natural?','¡No me digas!',['¡No me dices!','¡No dime!','¡No dígame!'],'¡No me digas! reage a uma surpresa: sério? não acredito!')},
 [G+'imperativo-irregular-b6ddbbf006b7']:{intro:'Imperativos irregulares curtos são muito usados: Ven, Ten, Pon, Sal, Haz, Di, Ve.',lines:[
  L('¡Ven aquí!','Vem aqui!','Ven é o imperativo irregular de venir com tú: ¡ven aquí!'),
  L('Ten cuidado.','Toma cuidado.','Ten é o imperativo irregular de tener: ten cuidado (toma cuidado).'),
  L('Ponte cómodo.','Fica à vontade.','Ponte é o imperativo de ponerse: ponte cómodo (fica à vontade).'),
  L('Haz lo que quieras.','Faz o que você quiser.','Haz é o imperativo de hacer; lo que quieras = o que você quiser.')],
  quiz:Q('Como dizer “fica à vontade” para uma visita?','Ponte cómodo.',['Pónete cómodo.','Pon cómodo te.','Pones cómodo.'],'Ponte é o imperativo de ponerse com tú: ponte cómodo.')},
 [G+'futuro-simple-8b9c7c70ae68']:{intro:'O futuro simples também expressa suposição: Serán las diez (devem ser umas dez), Estará en casa.',lines:[
  L('¿Qué hora es? – Serán las diez.','Que horas são? – Devem ser umas dez.','O futuro pode indicar suposição: serán las diez (devem ser dez).'),
  L('Estará en el trabajo.','Ele deve estar no trabalho.','Estará é suposição sobre o presente: ele deve estar no trabalho.'),
  L('Ya veremos.','A gente vê.','Ya veremos é resposta vaga: a gente vê, sem prometer nada.'),
  L('Te llamaré mañana.','Te ligo amanhã.','O futuro simples soa como promessa: te llamaré mañana.','neutro')],
  quiz:Q('Você não sabe onde Ana está, mas imagina. O que diz?','Estará en casa.',['Está en casa seguro.','Estaría en casa ayer.','Estuvo en casa.'],'O futuro simples também serve para supor: estará = deve estar.')},
 [G+'condicional-simple-7bbbe1dc0d8d']:{intro:'O condicional é o tempo da cortesia: ¿Podrías…?, Me gustaría…, Yo que tú…',lines:[
  L('¿Podrías ayudarme?','Você poderia me ajudar?','Podrías é o condicional de poder: pede com mais educação.','neutro'),
  L('Me gustaría probarlo.','Eu gostaria de experimentar.','Me gustaría + infinitivo é “eu gostaria de”: me gustaría probarlo.','neutro'),
  L('Yo que tú, no iría.','Se eu fosse você, não iria.','Yo que tú é “se eu fosse você”, seguido de condicional: no iría.'),
  L('¿Te importaría cerrar la puerta?','Você se importaria de fechar a porta?','¿Te importaría + infinitivo? é um pedido muito educado.','neutro')],
  quiz:Q('Como dar o conselho “se eu fosse você, ligaria”?','Yo que tú, llamaría.',['Yo como tú, llamaría.','Si yo fuera tú, llamaré.','Yo que tú, llamo.'],'Yo que tú + condicional = se eu fosse você.')},
 [G+'si-presente-futuro-b5855470812f']:{intro:'Si + presente na fala: Si quieres, te llevo; Si llueve, nos quedamos. O resultado vem muitas vezes no presente.',lines:[
  L('Si quieres, te llevo.','Se quiser, te levo.','Si + presente, presente no resultado: si quieres, te llevo.'),
  L('Si llueve, nos quedamos en casa.','Se chover, a gente fica em casa.','Depois de si, nunca use futuro: si llueve (se chover).'),
  L('Si te portas bien, te invito.','Se você se comportar, eu pago.','Invitar aqui é pagar a conta para alguém: te invito.'),
  L('Si no te das prisa, perderás el tren.','Se não se apressar, vai perder o trem.','Darse prisa é apressar-se; si + presente, futuro no resultado.','neutro')],
  quiz:Q('Na Espanha, “Te invito a un café” quer dizer:','Eu pago um café para você.',['Te convido para tomar café na sua casa.','Você paga meu café.','Vamos dividir o café.'],'Invitar a alguien a algo é pagar para a pessoa: te invito a un café.')},
 [G+'por-para-9a9a6a919de4']:{intro:'Por e para em fórmulas comuns: por fin, por cierto (aliás), para nada (de jeito nenhum), por si acaso.',lines:[
  L('¡Por fin!','Finalmente!','¡Por fin! expressa alívio depois de uma espera: finalmente!'),
  L('Por cierto, ¿vienes mañana?','Aliás, você vem amanhã?','Por cierto é “aliás”, para puxar outro assunto.'),
  L('¿Te molesta? – Para nada.','Te incomoda? – De jeito nenhum.','Para nada responde que não incomoda: de jeito nenhum.'),
  L('Llévate un paraguas, por si acaso.','Leva um guarda-chuva, por via das dúvidas.','Por si acaso é “por via das dúvidas”; llévate = leva com você.')],
  quiz:Q('Como dizer “aliás” para mudar de assunto?','Por cierto…',['Para cierto…','Por certo que…','A propósito de por…'],'Por cierto = aliás. Também se diz a propósito.')},
 [G+'conectores-narrativos-1a87f187c6b1']:{intro:'Histórias faladas usam: pues, entonces, total que (resumindo), de repente, al final.',lines:[
  L('Total que no fuimos.','Resumindo, a gente não foi.','Total que… resume a história: resumindo, não fomos.'),
  L('Y de repente, ¡se fue la luz!','E de repente, a luz acabou!','Irse la luz é acabar a luz; de repente marca a virada da história.'),
  L('Pues nada, al final nos quedamos.','Pois é, no fim ficamos.','Pues nada encerra a história: pois é, enfim.'),
  L('Entonces me di cuenta de que…','Aí eu percebi que…','Darse cuenta de é perceber: me di cuenta de que…')],
  quiz:Q('Qual expressão resume o fim de uma história na fala espanhola?','Total que…',['Todo que…','En total que…','Al total…'],'Total que = resumindo, no fim das contas.')},
 [G+'secuencia-temporal-118fa9301225']:{intro:'Sequência no tempo: primero, luego, después, al rato (pouco depois), al final.',lines:[
  L('Primero desayunamos y luego salimos.','Primeiro tomamos café e depois saímos.','Primero… y luego… ordena as ações: primeiro… depois…'),
  L('Al rato llegó Pedro.','Pouco depois chegou o Pedro.','Al rato é “pouco depois”, para avançar a história.'),
  L('Después de comer, echamos la siesta.','Depois de almoçar, tiramos uma soneca.','Después de + infinitivo é “depois de”: después de comer.','neutro'),
  L('Al final todo salió bien.','No fim deu tudo certo.','Salir bien é dar certo; al final = no fim.')],
  quiz:Q('Como dizer “no fim deu tudo certo”?','Al final todo salió bien.',['Al final todo salió bueno.','En el final todo fue bien salido.','Al fin todo salía bien.'],'Salir bien é dar certo: al final todo salió bien.')},
 [G+'estilo-indirecto-32e12b9d171f']:{intro:'Para contar o que alguém disse: Me dijo que…, Dice que…, e na fala jovem: Y va y me dice…',lines:[
  L('Dice que llega tarde.','Ele diz que vai chegar tarde.','Com o verbo de relato no presente, o tempo não muda: dice que llega.'),
  L('Me dijo que estaba cansada.','Ela me disse que estava cansada.','Com dijo, o presente vira imperfeito: estoy → estaba.','neutro'),
  L('Y va y me dice: «¡Que no!»','E aí ele vira e me diz: “Não!”','Y va y me dice conta com emoção: e aí ele vira e me diz.','gíria'),
  L('Me preguntó si quería ir.','Ele me perguntou se eu queria ir.','Preguntar si é perguntar se; o presente vira imperfeito: quería.','neutro')],
  quiz:Q('Seu amigo diz “Estoy cansado”. Como você relata depois?','Me dijo que estaba cansado.',['Me dijo que estoy cansado.','Me dijo que estuvo cansando.','Me dice que estaba cansé.'],'No relato com dijo, o presente vira imperfeito.')},
 [G+'conectores-argumentativos-8e032f610a28']:{intro:'Argumentar na fala: o sea (ou seja), es que, encima (ainda por cima), aun así.',lines:[
  L('O sea, que no vienes.','Ou seja, você não vem.','O sea é “ou seja”, para tirar uma conclusão.'),
  L('Y encima llueve.','E ainda por cima está chovendo.','Encima, numa queixa, é “ainda por cima”: y encima llueve.'),
  L('Aun así, merece la pena.','Mesmo assim, vale a pena.','Aun así é “mesmo assim”; merecer la pena = valer a pena.'),
  L('Es que no me apetece.','É que não estou a fim.','Es que introduz uma justificativa: é que não estou a fim.')],
  quiz:Q('Como dizer “mesmo assim, vale a pena”?','Aun así, merece la pena.',['Aun así, vale la pena de.','Mismo así, merece la pena.','Aunque así, merece pena.'],'Aun así = mesmo assim. Merecer la pena = valer a pena (Espanha).')},
 [G+'cambios-temporales-beae7320fe1e']:{intro:'No relato, os marcadores de tempo mudam: hoy → ese día, mañana → al día siguiente, aquí → allí.',lines:[
  L('Dijo que volvería al día siguiente.','Disse que voltaria no dia seguinte.','No relato, mañana vira al día siguiente e volveré vira volvería.','neutro'),
  L('Me contó que ese día estaba agotado.','Me contou que naquele dia estava exausto.','No relato, hoy vira ese día; estoy vira estaba.','neutro'),
  L('Dijo que lo haría la semana siguiente.','Disse que faria na semana seguinte.','La semana que viene vira la semana siguiente.','neutro'),
  L('Me dijo que allí no había nadie.','Me disse que lá não havia ninguém.','No relato, aquí vira allí e hay vira había.','neutro')],
  quiz:Q('Pedro disse ontem: “Vengo mañana”. Como você relata hoje, mantendo a referência dele?','Dijo que vendría al día siguiente.',['Dijo que vendría mañana ayer.','Dijo que viene al día siguiente mañana.','Dijo que vino el mañana.'],'No relato, mañana vira al día siguiente.')}
};
