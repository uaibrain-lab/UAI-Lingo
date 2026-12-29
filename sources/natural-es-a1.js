// Espanhol A1 (variante da Espanha, a mesma do curso): como o ponto de cada lição aparece na fala real,
// com o registro marcado. Cobre as 9 lições autorais iniciais e as 23 lições de gramática do A1.
// As lições de vocabulário e de expressões já são listas de uso e ficam como estão.
import {NATURAL_ES_A1_MORE} from './natural-es-a1-more.js';
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const G='fl-es-es-grammar-';
export const NATURAL_ES_A1={
 'es-saludos':{intro:'Na Espanha, o cumprimento mais comum é ¡Hola! ou ¿Qué tal?, e muita gente junta tudo: ¡Hola, buenas! Para se despedir, ¡Hasta luego! vale até para quem você nunca mais vai ver.',lines:[
  L('¡Hola, buenas!','Oi, bom dia/boa tarde!','¡Hola, buenas! junta dois cumprimentos; buenas sozinho serve a qualquer hora.'),
  L('¿Qué tal? – Bien, ¿y tú?','Tudo bem? – Tudo, e você?','¿Qué tal? é o “tudo bem?” espanhol; responda bien e devolva com ¿y tú?'),
  L('¡Hasta luego!','Tchau! / Até mais!','¡Hasta luego! é a despedida padrão, até em lojas, mesmo sem previsão de voltar.','neutro'),
  L('¡Venga, nos vemos!','Bom, a gente se vê!','Venga = vamos lá, bom. Muito usado na Espanha.','gíria')],
  quiz:Q('Na Espanha, qual cumprimento serve a qualquer hora do dia, em tom simpático?','¡Hola, buenas!',['¡Buenas noches, hola!','¡Adiós, hola!','¡Buen día a todos!'],'¡Buenas! é um cumprimento curto que vale de manhã, à tarde ou à noite.')},
 'es-presentacion':{intro:'Entre jovens, apresentações são curtas: Soy Ana, ¿y tú? E dois beijos no rosto (dos besos) é o cumprimento comum na Espanha.',lines:[
  L('Soy Marta, ¿y tú?','Sou a Marta, e você?','Soy + nome é o jeito mais natural de se apresentar; ¿y tú? devolve a pergunta.'),
  L('¡Encantado!','Prazer!','Encantado concorda com quem fala: um homem diz encantado, uma mulher, encantada.','neutro'),
  L('¿Cómo te llamas, perdona?','Desculpa, como você se chama?','Perdona é “desculpa” com tú; com usted, diga perdone. Llamarse = chamar-se.'),
  L('Me llaman Pepe.','Me chamam de Pepe.','Me llaman + apelido diz como as pessoas te chamam: me llaman Pepe.')],
  quiz:Q('Você conhece alguém numa festa. Como responder “Encantado” de volta, se você é mulher?','¡Encantada!',['¡Encantado de mí!','¡Encanta!','¡Gusto!'],'Encantado/encantada concorda com quem fala.')},
 'es-origen':{intro:'Na conversa: ¿De dónde eres?, Soy de Brasil, pero vivo en…, e a reação ¡Qué guay! (que legal!).',lines:[
  L('Soy brasileño, de Recife.','Sou brasileiro, de Recife.','Soy + nacionalidade, de + cidade: soy brasileño, de Recife. Nacionalidade vai em minúscula.','neutro'),
  L('¡Qué guay!','Que legal!','Guay é “legal”, bem típico da Espanha; na América Latina se ouve chévere ou padre.','gíria'),
  L('Vivo aquí desde hace un año.','Moro aqui há um ano.','Desde hace + tempo é “há”, para algo que continua: vivo aquí desde hace un año.','neutro'),
  L('Hablo un poco de español.','Falo um pouco de espanhol.','Un poco de + nome é “um pouco de”: hablo un poco de español.','neutro')],
  quiz:Q('Um espanhol diz “¡Qué guay!”. O que ele quis dizer?','Que legal!',['Que estranho!','Que pena!','Que frio!'],'Guay = legal, bacana. Muito usado na Espanha.')},
 'es-precios':{intro:'Nas compras: ¿Cuánto es?, ¿Me cobras?, Es un poco caro, e o vendedor pergunta ¿Algo más?',lines:[
  L('¿Cuánto es?','Quanto é?','¿Cuánto es? pergunta o total no caixa; ¿cuánto cuesta? pergunta o preço de um item.'),
  L('¿Me cobras, por favor?','Pode cobrar, por favor?','¿Me cobras? pede a conta no bar: cobrar é receber o pagamento.'),
  L('¿Algo más? – No, nada más, gracias.','Mais alguma coisa? – Não, só isso, obrigado.','¿Algo más? é a pergunta do balcão; nada más, gracias encerra o pedido.','neutro'),
  L('¡Qué caro!','Que caro!','¡Qué + adjetivo! é uma exclamação espontânea: ¡qué caro! (que caro!).')],
  quiz:Q('No bar, você quer pagar. O que diz ao garçom?','¿Me cobras, por favor?',['¿Me pagas, por favor?','¿Cuánto me debes?','¿Me cuentas, por favor?'],'¿Me cobras? = pode cobrar? Pagar seria a pessoa pagar a você.')},
 'es-cafe':{intro:'No bar espanhol: Ponme un café, ¿Me pones…?, un café con leche, una caña (chope pequeno). O tú com o garçom é normal.',lines:[
  L('¿Me pones un café con leche?','Me vê um café com leite?','¿Me pones…? é o jeito espanhol de pedir no bar: poner = servir.'),
  L('Ponme una caña, porfa.','Me vê um chope, por favor.','Caña = chope pequeno. Porfa = por favor.','gíria'),
  L('Para llevar, por favor.','Para levar, por favor.','Para llevar é “para viagem”; para tomar aquí é para consumir no local.','neutro'),
  L('¡Está buenísimo!','Está uma delícia!','Buenísimo é bueno + -ísimo: muito bom. Está, porque é a impressão do momento.')],
  quiz:Q('Como pedir um café no balcão de um bar na Espanha, do jeito que se fala?','¿Me pones un café?',['¿Me das un café a mí?','Quiero que me das un café.','¿Me tomas un café?'],'¿Me pones…? é a forma mais comum de pedir no bar.')},
 'es-horas':{intro:'Horas na fala: ¿Qué hora es?, Son las dos y media, Quedamos a las ocho (marcamos às oito), y cuarto, menos cuarto.',lines:[
  L('¿Quedamos a las ocho?','Combinamos às oito?','Quedar é combinar de se encontrar: ¿quedamos a las ocho? (a gente se vê às oito?).'),
  L('Son las tres y media.','São três e meia.','Para horas, use son las + número; y media é “e meia”. Uma hora: es la una.','neutro'),
  L('Llego en cinco minutos.','Chego em cinco minutos.','En + tempo é “daqui a”: llego en cinco minutos (chego em cinco minutos).'),
  L('¡Llego tarde!','Tô atrasado!','Llegar tarde é chegar atrasado; o presente dá urgência: ¡llego tarde!')],
  quiz:Q('Como propor “combinamos às sete?”','¿Quedamos a las siete?',['¿Quedamos en las siete?','¿Nos quedamos siete?','¿Combinamos de las siete?'],'Quedar a las + hora é marcar um encontro: ¿quedamos a las siete?')},
 'es-direcciones':{intro:'Para pedir direção: Perdona, ¿sabes dónde está…?, Todo recto, La segunda a la derecha, Está a cinco minutos andando.',lines:[
  L('Perdona, ¿sabes dónde está el metro?','Desculpa, sabe onde fica o metrô?','Perdona aborda alguém com tú; ¿sabes dónde está…? pergunta onde fica algo.'),
  L('Sigue todo recto.','Segue reto.','Todo recto é sempre em frente; sigue é o imperativo de seguir com tú.','neutro'),
  L('Está a cinco minutos andando.','Fica a cinco minutos andando.','Estar a + distância diz onde algo fica; andando é a pé.'),
  L('Coge la segunda a la izquierda.','Pega a segunda à esquerda.','Coger é pegar na Espanha; na América Latina, evite e use tomar.')],
  quiz:Q('O que significa “Sigue todo recto”?','Siga sempre em frente.',['Siga todo certo.','Vire à direita.','Pare aqui.'],'Todo recto é reto, sempre em frente; sigue vem de seguir.')},
 'es-rutina':{intro:'Rotina na Espanha tem horários próprios: comer às duas, cenar às nove. Na fala: Me levanto a las siete, Echo una siesta.',lines:[
  L('Normalmente como a las dos.','Normalmente almoço às duas.','Na Espanha, comer é almoçar, e o almoço costuma ser entre duas e três.'),
  L('Ceno sobre las nueve y media.','Janto lá pelas nove e meia.','Sobre las + hora é “por volta das”. Cenar = jantar, e os espanhóis jantam tarde.'),
  L('Los domingos echo la siesta.','Aos domingos tiro uma soneca.','Echar la siesta é tirar um cochilo depois do almoço. Los domingos = aos domingos.'),
  L('Voy al curro en bici.','Vou para o trampo de bicicleta.','Curro é trabalho em gíria espanhola; en bici é de bicicleta.','gíria')],
  quiz:Q('Na Espanha, “comer a las dos” significa:','Almoçar às duas.',['Comer duas vezes.','Lanchar às duas da manhã.','Jantar às duas.'],'Na Espanha, comer = almoçar; cenar = jantar.')},
 'es-ayuda':{intro:'Para pedir ajuda: ¿Me echas una mano?, ¿Puedes repetir?, No te entiendo, e respostas como ¡Claro! ou ¡Sin problema!',lines:[
  L('¿Me echas una mano?','Me dá uma mão?','Echar una mano é dar uma mão, ajudar: ¿me echas una mano?'),
  L('Perdona, no te he entendido.','Desculpa, não te entendi.','Na Espanha, o pretérito perfecto é comum para o recente.'),
  L('¿Puedes hablar más despacio?','Pode falar mais devagar?','Despacio é devagar; ¿puedes hablar más despacio? salva qualquer conversa.','neutro'),
  L('¡Claro, sin problema!','Claro, sem problema!','¡Claro, sin problema! aceita um pedido de boa vontade: claro, sem problema.')],
  quiz:Q('Como pedir “me dá uma mão?” do jeito espanhol?','¿Me echas una mano?',['¿Me das tu mano?','¿Me tiras una mano?','¿Me pones una mano?'],'Echar una mano é dar uma mão, ajudar: ¿me echas una mano?')},
 [G+'ser-2828a47e9106']:{intro:'Ser aparece contraído em reações curtas: Es que…, ¡Es genial!, ¿Es tuyo?, e o famoso Es que… para se justificar.',lines:[
  L('Es que no tengo tiempo.','É que eu não tenho tempo.','Es que… introduz uma justificativa ou desculpa: é que…'),
  L('¡Es genial!','É incrível!','Genial é ótimo, incrível; ¡es genial! reage a uma boa notícia.'),
  L('¿Eres de aquí?','Você é daqui?','¿Eres de aquí? puxa conversa perguntando se a pessoa é da cidade. Ser para origem.','neutro'),
  L('Somos amigos desde el cole.','Somos amigos desde a escola.','El cole é forma curta de el colegio, a escola. Desde = desde.','gíria')],
  quiz:Q('Como começar uma desculpa: “é que eu estou cansado…”?','Es que estoy cansado…',['Es que soy cansado…','Está que estoy cansado…','Es porque cansado…'],'Es que… é a fórmula para se justificar. Cansado com estar.')},
 [G+'tener-908f6455a469']:{intro:'Tener está em expressões do dia a dia: tengo hambre, tengo prisa, tengo ganas de…, ¡ten cuidado!',lines:[
  L('Tengo un hambre…','Tô com uma fome…','Tengo un hambre… com reticências exagera: tô com uma fome! Hambre é feminino, mas leva un.'),
  L('Tengo prisa, perdona.','Tô com pressa, desculpa.','Tener prisa é ter pressa; perdona no fim pede desculpa por sair correndo.'),
  L('Tengo ganas de verte.','Tô com vontade de te ver.','Tener ganas de + infinitivo é ter vontade de: tengo ganas de verte.'),
  L('¡Ten cuidado!','Toma cuidado!','Ten é o imperativo irregular de tener com tú: ¡ten cuidado! (toma cuidado!).')],
  quiz:Q('Como dizer “estou com vontade de ir à praia”?','Tengo ganas de ir a la playa.',['Tengo vontad de ir a la playa.','Estoy ganas de ir a la playa.','Tengo ganas ir la playa.'],'Tener ganas de + infinitivo = ter vontade de.')},
 [G+'pronombres-sujeto-93489990bdcc']:{intro:'Em espanhol, o pronome costuma sumir: Soy de Brasil, não Yo soy de Brasil. Ele aparece para contrastar ou enfatizar: Yo no, ¿y tú?',lines:[
  L('Yo no, ¿y tú?','Eu não, e você?','O pronome sujeito aparece para contrastar: yo no, ¿y tú?'),
  L('Vosotros sois muy majos.','Vocês são muito gente boa.','Vosotros = vocês (Espanha). Majo = simpático.','gíria'),
  L('¿Usted es el señor García?','O senhor é o senhor García?','Usted é o tratamento formal e usa o verbo na 3ª pessoa: usted es.','neutro'),
  L('Vale, voy yo.','Tá bom, eu vou.','Vale é “tá bom” na Espanha. O pronome no fim dá ênfase: voy yo (eu é que vou).')],
  quiz:Q('Na Espanha, como dizer “vocês são muito simpáticos” para um grupo de amigos?','Vosotros sois muy majos.',['Ustedes son muy majo.','Vosotros son muy majos.','Vos sois muy majos.'],'Na Espanha, para amigos: vosotros sois. Ustedes é formal.')},
 [G+'articulos-definidos-8ffe000592e9']:{intro:'O artigo aparece onde o português às vezes o omite: Me gusta el fútbol, Los lunes tengo clase, A las ocho.',lines:[
  L('Los lunes tengo clase.','Às segundas tenho aula.','Los + dia da semana é um hábito: los lunes (às segundas).'),
  L('Me encanta el chocolate.','Adoro chocolate.','Com gustar e encantar, o gosto leva artigo definido: me encanta el chocolate.','neutro'),
  L('El agua está fría.','A água está fria.','Agua é feminino, mas leva el por começar com a tônico: el agua fría.','neutro'),
  L('Nos vemos el sábado.','A gente se vê no sábado.','El + dia indica um dia específico: el sábado (no sábado). Nos vemos = a gente se vê.')],
  quiz:Q('Como dizer “a gente se vê no sábado”?','Nos vemos el sábado.',['Nos vemos en sábado.','Nos vemos en el sábado.','Nos vemos sábado en.'],'Com dias da semana, use el, sem preposição.')},
 [G+'signos-interrogacion-exclamacio-cda8f6ec254d']:{intro:'Na escrita, ¿ e ¡ abrem a frase. Nas mensagens informais, muita gente omite o sinal de abertura: Que guay!',lines:[
  L('¿Vienes o no?','Você vem ou não?','Sem inversão, a pergunta se faz só pela entonação: ¿vienes o no?'),
  L('¡Qué fuerte!','Que absurdo! / Nossa!','¡Qué fuerte! reage a algo chocante ou absurdo: nossa, que absurdo!','gíria'),
  L('¿En serio?','Sério?','¿En serio? reage com surpresa ou dúvida: sério?'),
  L('¡Qué rollo!','Que chato!','Rollo é chatice na Espanha: ¡qué rollo! (que chato!).','gíria')],
  quiz:Q('Um amigo conta uma fofoca chocante. Qual reação é bem espanhola?','¡Qué fuerte!',['¡Qué duro está!','¡Qué forte!','¡Muy fuerte es!'],'¡Qué fuerte! reage a algo chocante: nossa, que absurdo!')},
 [G+'ser-nacionalidad-31870b7f6cd6']:{intro:'Origem e nacionalidade com ser: Soy brasileña, Es de Madrid. Na fala: ¿Y tú de dónde eres?',lines:[
  L('¿Y tú de dónde eres?','E você é de onde?','O pronome tú dá ênfase na pergunta: ¿y tú de dónde eres? Ser de para origem.'),
  L('Mi novia es mexicana.','Minha namorada é mexicana.','Novio e novia são namorado e namorada (e também noivo, noiva).','neutro'),
  L('Somos de un pueblo pequeño.','Somos de uma cidadezinha.','Un pueblo é uma cidade pequena ou vila, não só “povo”.'),
  L('Es madrileño de toda la vida.','Ele é madrilenho de raiz.','De toda la vida é “desde sempre, de raiz”: madrileño de toda la vida.')],
  quiz:Q('O que significa “mi novio” na Espanha?','Meu namorado.',['Meu noivo da igreja.','Meu novo amigo.','Meu vizinho.'],'Novio/novia = namorado(a); também noivo(a) no casamento.')},
 [G+'genero-sustantivos-d260c44cfc1c']:{intro:'Algumas palavras mudam de gênero em relação ao português: el viaje, la leche, el color, la sal. Na fala, o erro chama atenção.',lines:[
  L('La leche está en la nevera.','O leite está na geladeira.','Leche é feminino em espanhol: la leche. La nevera = a geladeira.','neutro'),
  L('El viaje fue increíble.','A viagem foi incrível.','Viaje é masculino, como as palavras em -aje: el viaje, el garaje.','neutro'),
  L('Me encanta el color azul.','Adoro a cor azul.','Color é masculino em espanhol: el color azul.','neutro'),
  L('Pásame la sal, porfa.','Me passa o sal, por favor.','Sal é feminino: la sal. Porfa é por favor, bem informal.')],
  quiz:Q('Qual frase está correta em espanhol?','La leche está fría.',['El leche está frío.','La leche está frío.','El leche está fría.'],'Leche é feminino em espanhol: la leche, fría (o leite, frio).')},
 [G+'articulos-indefinidos-472992f4707e']:{intro:'Un, una, unos, unas na fala: unos días (uns dias), unas cañas (umas cervejas), un montón de (um monte de).',lines:[
  L('Tengo un montón de cosas que hacer.','Tenho um monte de coisa para fazer.','Un montón de é “um monte de”: un montón de cosas que hacer.'),
  L('¿Nos tomamos unas cañas?','Bora tomar umas cervejas?','Una caña é um copo de chope; unas cañas é o convite clássico para beber.','gíria'),
  L('Estuve allí unos días.','Fiquei lá uns dias.','Unos, antes de número ou tempo, é “alguns, uns”: unos días.','neutro'),
  L('Es un tío majísimo.','É um cara muito gente boa.','Tío, na gíria espanhola, é “cara”; majísimo = muito gente boa.','gíria')],
  quiz:Q('Na Espanha, o que significa “un tío” numa conversa informal?','Um cara.',['Um tio da família.','Um tipo de comida.','Um professor.'],'Na gíria espanhola, tío/tía = cara, mina.')},
 [G+'adjetivos-posesivos-6ea7b08bd063']:{intro:'Possessivos na fala: mi casa, tus padres, nuestro piso. E o possessivo enfático: Es mío, ¡Ni de coña es tuyo! (gíria).',lines:[
  L('¿Es tuyo este móvil?','Esse celular é seu?','Móvil é o celular na Espanha. Tuyo depois do verbo: ¿es tuyo?'),
  L('Mi piso es pequeño pero muy cuco.','Meu apê é pequeno mas muito fofo.','Piso é apartamento na Espanha; cuco é fofo, bonitinho.','gíria'),
  L('Nuestros padres se conocen.','Nossos pais se conhecem.','O possessivo concorda com a coisa possuída: nuestros padres.','neutro'),
  L('Vuestra casa es preciosa.','A casa de vocês é linda.','Vuestro, vuestra é “de vocês” na Espanha, com vosotros.','neutro')],
  quiz:Q('Como perguntar “esse celular é seu?” na Espanha?','¿Es tuyo este móvil?',['¿Es tu este celular?','¿Este móvil es de tú?','¿Es su móvil este de ti?'],'Possessivo depois do verbo: tuyo. Celular na Espanha é móvil.')},
 [G+'adjetivos-descriptivos-7e5165443c76']:{intro:'Adjetivos na fala vêm com reforços: muy, súper, -ísimo (guapísima), e gírias como majo (simpático) e pesado (chato).',lines:[
  L('Es guapísima.','Ela é lindíssima.','O sufixo -ísimo intensifica: guapa → guapísima (lindíssima).'),
  L('Mi jefe es muy majo.','Meu chefe é muito gente boa.','Majo é simpático, gente boa, bem típico da Espanha.','gíria'),
  L('No seas pesado.','Não seja chato.','Pesado é chato, insistente; no seas é o imperativo negativo de ser.'),
  L('Es súper simpático.','Ele é super simpático.','Súper antes do adjetivo reforça, na fala informal: súper simpático.')],
  quiz:Q('Na Espanha, se alguém diz “No seas pesado”, o que quer dizer?','Não seja chato.',['Não seja gordo.','Não seja preguiçoso.','Não seja triste.'],'Pesado, para pessoa, é chato, inconveniente: no seas pesado.')},
 [G+'demostrativos-43e47162329c']:{intro:'Demonstrativos na fala: este/ese para apontar e eso para ideias: Eso es, ¿Qué es eso?, Ese tío…',lines:[
  L('¡Eso es!','Isso aí!','¡Eso es! concorda com entusiasmo: isso aí, exatamente!'),
  L('¿Qué es eso?','O que é isso aí?','Eso aponta algo perto de quem ouve; esto, algo perto de quem fala.'),
  L('Este finde no salgo.','Neste fim de semana não vou sair.','Finde é forma curta de fin de semana, bem informal.','gíria'),
  L('Aquella época fue la mejor.','Aquela época foi a melhor.','Aquel, aquella aponta algo distante no espaço ou no tempo.','neutro')],
  quiz:Q('O que significa “este finde”?','Este fim de semana.',['Este final de filme.','Este fim do mês.','Esta sexta.'],'Finde é a forma curta e informal de fin de semana.')},
 [G+'presente-regular-b18a56e6a750']:{intro:'O presente na fala também serve para o futuro próximo: Mañana te llamo, Luego hablamos.',lines:[
  L('Luego hablamos.','Depois a gente conversa.','O presente pode ter valor de futuro próximo: luego hablamos.'),
  L('Mañana te llamo.','Amanhã te ligo.','Para planos próximos, o presente basta: mañana te llamo.'),
  L('¿Cenamos juntos?','Vamos jantar juntos?','O presente numa pergunta propõe algo: ¿cenamos juntos? (vamos jantar?).'),
  L('Estudio por las tardes.','Estudo à tarde.','O presente descreve rotina; por las tardes é “à tarde, nas tardes”.','neutro')],
  quiz:Q('Como dizer “depois a gente conversa” na fala?','Luego hablamos.',['Luego hablaremos nosotros después.','Después habla.','Luego vamos a hablamos.'],'Luego hablamos = depois a gente fala. Presente com valor de futuro.')},
 [G+'verbos-reflexivos-5e2fcf5290ae']:{intro:'Reflexivos na fala: me ducho, me voy (vou embora), me acuerdo (lembro), ¡no te preocupes!',lines:[
  L('Bueno, me voy.','Bom, vou nessa.','Irse é ir embora; me voy avisa que você está saindo.'),
  L('No me acuerdo.','Não me lembro.','Acordarse (de) é lembrar-se: no me acuerdo. Não confunda com despertar.'),
  L('¡No te preocupes!','Não se preocupe!','No te preocupes usa o subjuntivo no imperativo negativo: não se preocupe.'),
  L('Me ducho por la noche.','Tomo banho à noite.','Ducharse é tomar banho de chuveiro; o me indica que é em você mesmo.','neutro')],
  quiz:Q('Como dizer “não me lembro”?','No me acuerdo.',['No me recuerdo.','No acuerdo.','No me acordo.'],'Acordarse de = lembrar-se. Na Espanha, no me acuerdo é o mais comum.')},
 [G+'horas-4e964d3714b9']:{intro:'Na fala: ¿A qué hora quedamos?, A eso de las cinco (lá pelas cinco), En punto, Es tardísimo.',lines:[
  L('¿A qué hora quedamos?','Que horas a gente se encontra?','Quedar é combinar um encontro: ¿a qué hora quedamos?'),
  L('A eso de las cinco.','Lá pelas cinco.','A eso de + hora é “lá pelas”: a eso de las cinco.'),
  L('A las ocho en punto.','Às oito em ponto.','En punto é “em ponto”: a las ocho en punto.','neutro'),
  L('¡Es tardísimo!','Está tardíssimo!','Tardísimo é tarde + -ísimo: exagero comum quando já passou da hora.')],
  quiz:Q('Como dizer “lá pelas seis”?','A eso de las seis.',['A eso las seis.','Por las seis de eso.','A esa de las seis.'],'A eso de las + hora é “lá pelas”, por volta de.')},
 [G+'gustar-75bf2cc60414']:{intro:'Gustar é o verbo dos gostos, com reforços: Me encanta, Me flipa (gíria), No me gusta nada, ¿Te apetece…?',lines:[
  L('¡Me encanta!','Adoro!','Encantar funciona como gustar, mas mais forte: me encanta (adoro).'),
  L('Me flipa esta canción.','Amo demais essa música.','Flipar é adorar, gíria da Espanha; funciona como gustar: me flipa.','gíria'),
  L('No me gusta nada.','Não gosto nem um pouco.','Nada depois do verbo reforça a negativa: no me gusta nada (nem um pouco).'),
  L('¿Te apetece un café?','Está a fim de um café?','Apetecer é dar vontade, como gustar: ¿te apetece un café?')],
  quiz:Q('Como perguntar “está a fim de um sorvete?” na Espanha?','¿Te apetece un helado?',['¿Te apeteces un helado?','¿Tú apetece un helado?','¿Apeteces tú un helado?'],'Apetecer funciona como gustar: te apetece.')},
 [G+'tambien-tampoco-81a10f2e4b0c']:{intro:'Para concordar: Yo también / Yo tampoco. Com gustar: A mí también, A mí tampoco, A mí sí.',lines:[
  L('A mí también.','Eu também.','Com gustar, concorde com a mí también, não yo también.'),
  L('Yo tampoco.','Eu também não.','Tampoco é “também não”: concorda com uma frase negativa.'),
  L('A mí no, la verdad.','Eu não, pra falar a verdade.','La verdad no fim suaviza: pra falar a verdade. A mí no discorda com gustar.'),
  L('Pues a mí sí.','Pois eu sim.','Pues é “pois, então”; a mí sí discorda de uma negativa com gustar.')],
  quiz:Q('Alguém diz “No me gusta el café”. Você também não gosta. O que responde?','A mí tampoco.',['A mí también no.','Yo también no.','A mí no también.'],'Para concordar com negativa: tampoco. Com gustar: a mí tampoco.')},
 [G+'muy-mucho-65187ee338d0']:{intro:'Muy com adjetivo, mucho com substantivo ou verbo. Na fala, aparecem reforços: un montón, muchísimo, súper.',lines:[
  L('Te quiero muchísimo.','Te amo muito.','Te quiero é “te amo” no dia a dia; muchísimo intensifica.'),
  L('Está muy rico.','Está muito gostoso.','Rico, para comida, é gostoso: está muy rico.'),
  L('Me gusta un montón.','Gosto muito.','Un montón, no fim, é “muito”, bem informal: me gusta un montón.'),
  L('Hace mucho calor.','Está muito calor.','O tempo usa hacer: hace calor. Com nome, mucho: hace mucho calor.','neutro')],
  quiz:Q('Qual frase está correta?','Hace mucho calor.',['Hace muy calor.','Está muy calor.','Hace mucha calor.'],'Calor é substantivo, então leva mucho: hace mucho calor.')},
 [G+'estar-a3ac07c62b33']:{intro:'Estar na fala: ¿Cómo estás?, Estoy hecho polvo (tô acabado), Está buenísimo, ¿Dónde estás?',lines:[
  L('Estoy hecho polvo.','Tô acabado.','Estar hecho polvo é estar acabado, exausto; uma mulher diz hecha polvo.','gíria'),
  L('¿Dónde estás? Te estoy esperando.','Cadê você? Tô te esperando.','Estar + gerúndio é a ação em andamento: te estoy esperando.'),
  L('Estoy de vacaciones.','Estou de férias.','Estar de + nome indica uma situação temporária: estar de vacaciones.','neutro'),
  L('¡Está de muerte!','Está divino! (comida)','De muerte elogia com exagero: está de muerte (está divino).','gíria')],
  quiz:Q('Como dizer “tô acabado, exausto” na gíria espanhola?','Estoy hecho polvo.',['Soy hecho polvo.','Estoy en polvo.','Estoy hacido polvo.'],'Estar hecho polvo é estar exausto, acabado, bem coloquial.')},
 [G+'hay-d70c2efaf498']:{intro:'Hay na fala: ¿Hay alguien?, No hay nadie, ¿Qué hay?, Hay que… (tem que).',lines:[
  L('¿Hay alguien en casa?','Tem alguém em casa?','Hay é “tem, existe”, invariável: ¿hay alguien en casa?'),
  L('Hay que reservar antes.','Tem que reservar antes.','Hay que + infinitivo é “é preciso”, sem sujeito: hay que reservar.'),
  L('No hay prisa.','Não tem pressa.','No hay prisa tranquiliza alguém: não tem pressa.'),
  L('¿Qué hay de nuevo?','O que há de novo?','¿Qué hay de nuevo? é um cumprimento informal: o que há de novo?')],
  quiz:Q('Como dizer “é preciso chegar cedo”?','Hay que llegar pronto.',['Hay de llegar pronto.','Tiene que llegar pronto hay.','Es hay llegar pronto.'],'Hay que + infinitivo = é preciso. Pronto = cedo, na Espanha.')},
 [G+'preposiciones-lugar-8892a24c39cb']:{intro:'Lugar na fala: al lado de, enfrente de, aquí al lado (aqui pertinho), en la esquina.',lines:[
  L('Está aquí al lado.','Fica aqui pertinho.','Aquí al lado é “aqui pertinho, ao lado”. Estar para localização.'),
  L('Te espero en la esquina.','Te espero na esquina.','La esquina é a esquina, onde duas ruas se cruzam.','neutro'),
  L('Enfrente del bar hay una farmacia.','Em frente ao bar tem uma farmácia.','Enfrente de é “em frente a”; de + el vira del: enfrente del bar.','neutro'),
  L('Las llaves están encima de la mesa.','As chaves estão em cima da mesa.','Encima de é “em cima de”; debajo de, “embaixo de”.','neutro')],
  quiz:Q('Como dizer “fica aqui pertinho”?','Está aquí al lado.',['Está aquí cerquita del lado.','Es aquí al lado.','Está al lado aquí de.'],'Aquí al lado = bem perto. Localização usa estar.')},
 [G+'ir-a-futuro-31f85eb7aca1']:{intro:'Ir a + infinitivo é o futuro da conversa: Voy a salir, ¿Vas a venir?, Vamos a ver.',lines:[
  L('Vamos a ver.','Vamos ver.','Vamos a ver é resposta vaga, para ganhar tempo: vamos ver.'),
  L('¿Vas a venir esta noche?','Você vai vir hoje à noite?','Ir a + infinitivo fala do futuro próximo: ¿vas a venir?'),
  L('Voy a pedir una pizza.','Vou pedir uma pizza.','Ir a + infinitivo anuncia um plano imediato: voy a pedir.'),
  L('No va a pasar nada.','Não vai acontecer nada.','No va a pasar nada tranquiliza: não vai acontecer nada.')],
  quiz:Q('Como tranquilizar alguém: “não vai acontecer nada”?','No va a pasar nada.',['No va pasar nada.','No pasará a nada.','No va a pasa nada.'],'Ir a + infinitivo fala do futuro próximo: no va a pasar nada.')},
 [G+'querer-poder-89e0c88280cf']:{intro:'Querer e poder na fala: ¿Quieres…? para oferecer, ¿Puedes…? para pedir, No puedo más (não aguento mais).',lines:[
  L('¿Quieres algo de beber?','Quer algo para beber?','Algo de beber é “algo para beber”: oferta comum ao receber alguém.'),
  L('¿Puedes cerrar la ventana?','Pode fechar a janela?','¿Puedes + infinitivo? faz um pedido simples: pode fechar?'),
  L('No puedo más.','Não aguento mais.','No puedo más é “não aguento mais”, de cansaço ou de comida.'),
  L('Si quieres, te acompaño.','Se quiser, te acompanho.','Si quieres, … oferece ajuda com gentileza: se quiser, te acompanho.')],
  quiz:Q('Depois de um dia cansativo, como dizer “não aguento mais”?','No puedo más.',['No puedo más nada.','No quiero más poder.','Ya no puedo de más.'],'No puedo más é “não aguento mais”, sem verbo depois.')},
 [G+'dias-semana-297f912c55e3']:{intro:'Na fala: el finde, entre semana, el lunes que viene, pasado mañana (depois de amanhã).',lines:[
  L('Entre semana no salgo.','Durante a semana eu não saio.','Entre semana é durante a semana, nos dias úteis.'),
  L('El lunes que viene empiezo.','Segunda que vem eu começo.','Que viene é “que vem, próximo”: el lunes que viene.'),
  L('Pasado mañana es fiesta.','Depois de amanhã é feriado.','Pasado mañana é depois de amanhã; fiesta aqui é feriado.'),
  L('¿Qué haces el finde?','O que você vai fazer no fim de semana?','O presente pergunta planos: ¿qué haces el finde? Finde = fim de semana.','gíria')],
  quiz:Q('Como dizer “depois de amanhã”?','pasado mañana',['después mañana','mañana después','mañana pasada'],'Pasado mañana é depois de amanhã; anteayer é anteontem.')}
};
// As lições autorais do início recebem aqui as duas falas extras, como no pacote do curso.
for(const id of Object.keys(NATURAL_ES_A1))if(id.startsWith('es-')&&NATURAL_ES_A1_MORE[id])NATURAL_ES_A1[id].more=NATURAL_ES_A1_MORE[id];
