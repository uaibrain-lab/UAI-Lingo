// Espanhol A1 (variante da Espanha, a mesma do curso): como o ponto de cada lição aparece na fala real,
// com o registro marcado. Cobre as 9 lições autorais iniciais e as 23 lições de gramática do A1.
// As lições de vocabulário e de expressões já são listas de uso e ficam como estão.
import {NATURAL_ES_A1_MORE} from './natural-es-a1-more.js';
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const G='fl-es-es-grammar-';
export const NATURAL_ES_A1={
 'es-saludos':{intro:'Na Espanha, o cumprimento mais comum é ¡Hola! ou ¿Qué tal?, e muita gente junta tudo: ¡Hola, buenas! Para se despedir, ¡Hasta luego! vale até para quem você nunca mais vai ver.',lines:[
  L('¡Hola, buenas!','Oi, bom dia/boa tarde!','Buenas sozinho serve a qualquer hora.'),
  L('¿Qué tal? – Bien, ¿y tú?','Tudo bem? – Tudo, e você?','¿Qué tal? é o “tudo bem?” espanhol.'),
  L('¡Hasta luego!','Tchau! / Até mais!','Despedida padrão, até em lojas.','neutro'),
  L('¡Venga, nos vemos!','Bom, a gente se vê!','Venga = vamos lá, bom. Muito usado na Espanha.','gíria')],
  quiz:Q('Na Espanha, qual cumprimento serve a qualquer hora do dia, em tom simpático?','¡Hola, buenas!',['¡Buenas noches, hola!','¡Adiós, hola!','¡Buen día a todos!'],'¡Buenas! é um cumprimento curto que vale de manhã, à tarde ou à noite.')},
 'es-presentacion':{intro:'Entre jovens, apresentações são curtas: Soy Ana, ¿y tú? E dois beijos no rosto (dos besos) é o cumprimento comum na Espanha.',lines:[
  L('Soy Marta, ¿y tú?','Sou a Marta, e você?','Soy + nome é bem natural.'),
  L('¡Encantado!','Prazer!','Uma mulher diz encantada.','neutro'),
  L('¿Cómo te llamas, perdona?','Desculpa, como você se chama?','Perdona = desculpa (tú).'),
  L('Me llaman Pepe.','Me chamam de Pepe.','Para apelidos.')],
  quiz:Q('Você conhece alguém numa festa. Como responder “Encantado” de volta, se você é mulher?','¡Encantada!',['¡Encantado de mí!','¡Encanta!','¡Gusto!'],'Encantado/encantada concorda com quem fala.')},
 'es-origen':{intro:'Na conversa: ¿De dónde eres?, Soy de Brasil, pero vivo en…, e a reação ¡Qué guay! (que legal!).',lines:[
  L('Soy brasileño, de Belo Horizonte.','Sou brasileiro, de Belo Horizonte.','Nacionalidade + cidade.','neutro'),
  L('¡Qué guay!','Que legal!','Guay = legal, na Espanha.','gíria'),
  L('Vivo aquí desde hace un año.','Moro aqui há um ano.','Desde hace = há (tempo).','neutro'),
  L('Hablo un poco de español.','Falo um pouco de espanhol.','Un poco de = um pouco de.','neutro')],
  quiz:Q('Um espanhol diz “¡Qué guay!”. O que ele quis dizer?','Que legal!',['Que estranho!','Que pena!','Que frio!'],'Guay = legal, bacana. Muito usado na Espanha.')},
 'es-precios':{intro:'Nas compras: ¿Cuánto es?, ¿Me cobras?, Es un poco caro, e o vendedor pergunta ¿Algo más?',lines:[
  L('¿Cuánto es?','Quanto é?','Pergunta direta no caixa.'),
  L('¿Me cobras, por favor?','Pode cobrar, por favor?','Cobrar = cobrar, receber o pagamento.'),
  L('¿Algo más? – No, nada más, gracias.','Mais alguma coisa? – Não, só isso, obrigado.','Diálogo clássico.','neutro'),
  L('¡Qué caro!','Que caro!','Reação espontânea.')],
  quiz:Q('No bar, você quer pagar. O que diz ao garçom?','¿Me cobras, por favor?',['¿Me pagas, por favor?','¿Cuánto me debes?','¿Me cuentas, por favor?'],'¿Me cobras? = pode cobrar? Pagar seria a pessoa pagar a você.')},
 'es-cafe':{intro:'No bar espanhol: Ponme un café, ¿Me pones…?, un café con leche, una caña (chope pequeno). O tú com o garçom é normal.',lines:[
  L('¿Me pones un café con leche?','Me vê um café com leite?','Poner = servir, no bar.'),
  L('Ponme una caña, porfa.','Me vê um chope, por favor.','Caña = chope pequeno. Porfa = por favor.','gíria'),
  L('Para llevar, por favor.','Para levar, por favor.','Para llevar = para viagem.','neutro'),
  L('¡Está buenísimo!','Está uma delícia!','Buenísimo = muito bom.')],
  quiz:Q('Como pedir um café no balcão de um bar na Espanha, do jeito que se fala?','¿Me pones un café?',['¿Me das un café a mí?','Quiero que me das un café.','¿Me tomas un café?'],'¿Me pones…? é a forma mais comum de pedir no bar.')},
 'es-horas':{intro:'Horas na fala: ¿Qué hora es?, Son las dos y media, Quedamos a las ocho (marcamos às oito), y cuarto, menos cuarto.',lines:[
  L('¿Quedamos a las ocho?','Combinamos às oito?','Quedar = combinar de se encontrar.'),
  L('Son las tres y media.','São três e meia.','Y media = e meia.','neutro'),
  L('Llego en cinco minutos.','Chego em cinco minutos.','En + tempo = daqui a.'),
  L('¡Llego tarde!','Tô atrasado!','Llegar tarde = chegar atrasado.')],
  quiz:Q('Como propor “combinamos às sete?”','¿Quedamos a las siete?',['¿Quedamos en las siete?','¿Nos quedamos siete?','¿Combinamos de las siete?'],'Quedar a las + hora = marcar encontro.')},
 'es-direcciones':{intro:'Para pedir direção: Perdona, ¿sabes dónde está…?, Todo recto, La segunda a la derecha, Está a cinco minutos andando.',lines:[
  L('Perdona, ¿sabes dónde está el metro?','Desculpa, sabe onde fica o metrô?','Perdona para abordar alguém (tú).'),
  L('Sigue todo recto.','Segue reto.','Todo recto = sempre em frente.','neutro'),
  L('Está a cinco minutos andando.','Fica a cinco minutos andando.','Andando = a pé.'),
  L('Coge la segunda a la izquierda.','Pega a segunda à esquerda.','Coger = pegar, na Espanha.')],
  quiz:Q('O que significa “Sigue todo recto”?','Siga sempre em frente.',['Siga todo certo.','Vire à direita.','Pare aqui.'],'Todo recto = reto, em frente.')},
 'es-rutina':{intro:'Rotina na Espanha tem horários próprios: comer às duas, cenar às nove. Na fala: Me levanto a las siete, Echo una siesta.',lines:[
  L('Normalmente como a las dos.','Normalmente almoço às duas.','Comer = almoçar, na Espanha.'),
  L('Ceno sobre las nueve y media.','Janto lá pelas nove e meia.','Sobre las = por volta das.'),
  L('Los domingos echo la siesta.','Aos domingos tiro uma soneca.','Echar la siesta = tirar soneca.'),
  L('Voy al curro en bici.','Vou para o trampo de bicicleta.','Curro = trabalho, gíria.','gíria')],
  quiz:Q('Na Espanha, “comer a las dos” significa:','Almoçar às duas.',['Comer duas vezes.','Lanchar às duas da manhã.','Jantar às duas.'],'Na Espanha, comer = almoçar; cenar = jantar.')},
 'es-ayuda':{intro:'Para pedir ajuda: ¿Me echas una mano?, ¿Puedes repetir?, No te entiendo, e respostas como ¡Claro! ou ¡Sin problema!',lines:[
  L('¿Me echas una mano?','Me dá uma mão?','Echar una mano = ajudar.'),
  L('Perdona, no te he entendido.','Desculpa, não te entendi.','Na Espanha, o pretérito perfecto é comum para o recente.'),
  L('¿Puedes hablar más despacio?','Pode falar mais devagar?','Despacio = devagar.','neutro'),
  L('¡Claro, sin problema!','Claro, sem problema!','Resposta comum.')],
  quiz:Q('Como pedir “me dá uma mão?” do jeito espanhol?','¿Me echas una mano?',['¿Me das tu mano?','¿Me tiras una mano?','¿Me pones una mano?'],'Echar una mano = ajudar.')},
 [G+'ser-2828a47e9106']:{intro:'Ser aparece contraído em reações curtas: Es que…, ¡Es genial!, ¿Es tuyo?, e o famoso Es que… para se justificar.',lines:[
  L('Es que no tengo tiempo.','É que eu não tenho tempo.','Es que… introduz desculpa.'),
  L('¡Es genial!','É incrível!','Reação positiva.'),
  L('¿Eres de aquí?','Você é daqui?','Pergunta comum.','neutro'),
  L('Somos amigos desde el cole.','Somos amigos desde a escola.','Cole = colegio.','gíria')],
  quiz:Q('Como começar uma desculpa: “é que eu estou cansado…”?','Es que estoy cansado…',['Es que soy cansado…','Está que estoy cansado…','Es porque cansado…'],'Es que… é a fórmula para se justificar. Cansado com estar.')},
 [G+'tener-908f6455a469']:{intro:'Tener está em expressões do dia a dia: tengo hambre, tengo prisa, tengo ganas de…, ¡ten cuidado!',lines:[
  L('Tengo un hambre…','Tô com uma fome…','Exagero comum.'),
  L('Tengo prisa, perdona.','Tô com pressa, desculpa.','Tener prisa = ter pressa.'),
  L('Tengo ganas de verte.','Tô com vontade de te ver.','Tener ganas de = ter vontade de.'),
  L('¡Ten cuidado!','Toma cuidado!','Imperativo de tener.')],
  quiz:Q('Como dizer “estou com vontade de ir à praia”?','Tengo ganas de ir a la playa.',['Tengo vontad de ir a la playa.','Estoy ganas de ir a la playa.','Tengo ganas ir la playa.'],'Tener ganas de + infinitivo = ter vontade de.')},
 [G+'pronombres-sujeto-93489990bdcc']:{intro:'Em espanhol, o pronome costuma sumir: Soy de Brasil, não Yo soy de Brasil. Ele aparece para contrastar ou enfatizar: Yo no, ¿y tú?',lines:[
  L('Yo no, ¿y tú?','Eu não, e você?','Pronome para contraste.'),
  L('Vosotros sois muy majos.','Vocês são muito gente boa.','Vosotros = vocês (Espanha). Majo = simpático.','gíria'),
  L('¿Usted es el señor García?','O senhor é o senhor García?','Usted = tratamento formal.','neutro'),
  L('Vale, voy yo.','Tá bom, eu vou.','Pronome no fim dá ênfase.')],
  quiz:Q('Na Espanha, como dizer “vocês são muito simpáticos” para um grupo de amigos?','Vosotros sois muy majos.',['Ustedes son muy majo.','Vosotros son muy majos.','Vos sois muy majos.'],'Na Espanha, para amigos: vosotros sois. Ustedes é formal.')},
 [G+'articulos-definidos-8ffe000592e9']:{intro:'O artigo aparece onde o português às vezes o omite: Me gusta el fútbol, Los lunes tengo clase, A las ocho.',lines:[
  L('Los lunes tengo clase.','Às segundas tenho aula.','Los + dia = toda segunda.'),
  L('Me encanta el chocolate.','Adoro chocolate.','Gostos com artigo definido.','neutro'),
  L('El agua está fría.','A água está fria.','El agua: el antes de a tônico.','neutro'),
  L('Nos vemos el sábado.','A gente se vê no sábado.','El + dia = nesse dia.')],
  quiz:Q('Como dizer “a gente se vê no sábado”?','Nos vemos el sábado.',['Nos vemos en sábado.','Nos vemos en el sábado.','Nos vemos sábado en.'],'Com dias da semana, use el, sem preposição.')},
 [G+'signos-interrogacion-exclamacio-cda8f6ec254d']:{intro:'Na escrita, ¿ e ¡ abrem a frase. Nas mensagens informais, muita gente omite o sinal de abertura: Que guay!',lines:[
  L('¿Vienes o no?','Você vem ou não?','Pergunta com entonação.'),
  L('¡Qué fuerte!','Que absurdo! / Nossa!','Qué fuerte = reação a algo chocante.','gíria'),
  L('¿En serio?','Sério?','Reação de surpresa.'),
  L('¡Qué rollo!','Que chato!','Rollo = chatice.','gíria')],
  quiz:Q('Um amigo conta uma fofoca chocante. Qual reação é bem espanhola?','¡Qué fuerte!',['¡Qué duro está!','¡Qué forte!','¡Muy fuerte es!'],'¡Qué fuerte! = nossa, que absurdo!')},
 [G+'ser-nacionalidad-31870b7f6cd6']:{intro:'Origem e nacionalidade com ser: Soy brasileña, Es de Madrid. Na fala: ¿Y tú de dónde eres?',lines:[
  L('¿Y tú de dónde eres?','E você é de onde?','O pronome tú dá ênfase.'),
  L('Mi novia es mexicana.','Minha namorada é mexicana.','Novio/novia = namorado(a).','neutro'),
  L('Somos de un pueblo pequeño.','Somos de uma cidadezinha.','Pueblo = cidade pequena.'),
  L('Es madrileño de toda la vida.','Ele é madrilenho de raiz.','De toda la vida = desde sempre.')],
  quiz:Q('O que significa “mi novio” na Espanha?','Meu namorado.',['Meu noivo da igreja.','Meu novo amigo.','Meu vizinho.'],'Novio/novia = namorado(a); também noivo(a) no casamento.')},
 [G+'genero-sustantivos-d260c44cfc1c']:{intro:'Algumas palavras mudam de gênero em relação ao português: el viaje, la leche, el color, la sal. Na fala, o erro chama atenção.',lines:[
  L('La leche está en la nevera.','O leite está na geladeira.','Leche é feminino em espanhol.','neutro'),
  L('El viaje fue increíble.','A viagem foi incrível.','Viaje é masculino.','neutro'),
  L('Me encanta el color azul.','Adoro a cor azul.','Color é masculino.','neutro'),
  L('Pásame la sal, porfa.','Me passa o sal, por favor.','Sal é feminino. Porfa = por favor.')],
  quiz:Q('Qual frase está correta em espanhol?','La leche está fría.',['El leche está frío.','La leche está frío.','El leche está fría.'],'Leche é feminino: la leche, fría.')},
 [G+'articulos-indefinidos-472992f4707e']:{intro:'Un, una, unos, unas na fala: unos días (uns dias), unas cañas (umas cervejas), un montón de (um monte de).',lines:[
  L('Tengo un montón de cosas que hacer.','Tenho um monte de coisa para fazer.','Un montón de = um monte de.'),
  L('¿Nos tomamos unas cañas?','Bora tomar umas cervejas?','Unas cañas = algumas cervejas.','gíria'),
  L('Estuve allí unos días.','Fiquei lá uns dias.','Unos = alguns, aproximadamente.','neutro'),
  L('Es un tío majísimo.','É um cara muito gente boa.','Tío = cara (gíria espanhola).','gíria')],
  quiz:Q('Na Espanha, o que significa “un tío” numa conversa informal?','Um cara.',['Um tio da família.','Um tipo de comida.','Um professor.'],'Na gíria espanhola, tío/tía = cara, mina.')},
 [G+'adjetivos-posesivos-6ea7b08bd063']:{intro:'Possessivos na fala: mi casa, tus padres, nuestro piso. E o possessivo enfático: Es mío, ¡Ni de coña es tuyo! (gíria).',lines:[
  L('¿Es tuyo este móvil?','Esse celular é seu?','Móvil = celular.'),
  L('Mi piso es pequeño pero muy cuco.','Meu apê é pequeno mas muito fofo.','Piso = apartamento. Cuco = fofo.','gíria'),
  L('Nuestros padres se conocen.','Nossos pais se conhecem.','Nuestros concorda com padres.','neutro'),
  L('Vuestra casa es preciosa.','A casa de vocês é linda.','Vuestro = de vocês (Espanha).','neutro')],
  quiz:Q('Como perguntar “esse celular é seu?” na Espanha?','¿Es tuyo este móvil?',['¿Es tu este celular?','¿Este móvil es de tú?','¿Es su móvil este de ti?'],'Possessivo depois do verbo: tuyo. Celular na Espanha é móvil.')},
 [G+'adjetivos-descriptivos-7e5165443c76']:{intro:'Adjetivos na fala vêm com reforços: muy, súper, -ísimo (guapísima), e gírias como majo (simpático) e pesado (chato).',lines:[
  L('Es guapísima.','Ela é lindíssima.','-ísimo intensifica.'),
  L('Mi jefe es muy majo.','Meu chefe é muito gente boa.','Majo = simpático (Espanha).','gíria'),
  L('No seas pesado.','Não seja chato.','Pesado = chato, insistente.'),
  L('Es súper simpático.','Ele é super simpático.','Súper como reforço.')],
  quiz:Q('Na Espanha, se alguém diz “No seas pesado”, o que quer dizer?','Não seja chato.',['Não seja gordo.','Não seja preguiçoso.','Não seja triste.'],'Pesado = chato, inconveniente.')},
 [G+'demostrativos-43e47162329c']:{intro:'Demonstrativos na fala: este/ese para apontar e eso para ideias: Eso es, ¿Qué es eso?, Ese tío…',lines:[
  L('¡Eso es!','Isso aí!','Concorda com entusiasmo.'),
  L('¿Qué es eso?','O que é isso aí?','Eso = isso (algo perto do outro).'),
  L('Este finde no salgo.','Neste fim de semana não vou sair.','Finde = fin de semana.','gíria'),
  L('Aquella época fue la mejor.','Aquela época foi a melhor.','Aquel = aquele (distante).','neutro')],
  quiz:Q('O que significa “este finde”?','Este fim de semana.',['Este final de filme.','Este fim do mês.','Esta sexta.'],'Finde = fin de semana, bem informal.')},
 [G+'presente-regular-b18a56e6a750']:{intro:'O presente na fala também serve para o futuro próximo: Mañana te llamo, Luego hablamos.',lines:[
  L('Luego hablamos.','Depois a gente conversa.','Presente com sentido de futuro.'),
  L('Mañana te llamo.','Amanhã te ligo.','Presente para planos próximos.'),
  L('¿Cenamos juntos?','Vamos jantar juntos?','Presente para propor.'),
  L('Trabajo en un hospital.','Trabalho num hospital.','Presente para rotina.','neutro')],
  quiz:Q('Como dizer “depois a gente conversa” na fala?','Luego hablamos.',['Luego hablaremos nosotros después.','Después habla.','Luego vamos a hablamos.'],'Luego hablamos = depois a gente fala. Presente com valor de futuro.')},
 [G+'verbos-reflexivos-5e2fcf5290ae']:{intro:'Reflexivos na fala: me ducho, me voy (vou embora), me acuerdo (lembro), ¡no te preocupes!',lines:[
  L('Bueno, me voy.','Bom, vou nessa.','Irse = ir embora.'),
  L('No me acuerdo.','Não me lembro.','Acordarse = lembrar-se.'),
  L('¡No te preocupes!','Não se preocupe!','Muito usado.'),
  L('Me ducho por la noche.','Tomo banho à noite.','Ducharse = tomar banho.','neutro')],
  quiz:Q('Como dizer “não me lembro”?','No me acuerdo.',['No me recuerdo.','No acuerdo.','No me acordo.'],'Acordarse de = lembrar-se. Na Espanha, no me acuerdo é o mais comum.')},
 [G+'horas-4e964d3714b9']:{intro:'Na fala: ¿A qué hora quedamos?, A eso de las cinco (lá pelas cinco), En punto, Es tardísimo.',lines:[
  L('¿A qué hora quedamos?','Que horas a gente se encontra?','Quedar = combinar.'),
  L('A eso de las cinco.','Lá pelas cinco.','A eso de = por volta de.'),
  L('A las ocho en punto.','Às oito em ponto.','En punto = em ponto.','neutro'),
  L('¡Es tardísimo!','Está tardíssimo!','Exagero comum.')],
  quiz:Q('Como dizer “lá pelas seis”?','A eso de las seis.',['A eso las seis.','Por las seis de eso.','A esa de las seis.'],'A eso de las + hora = por volta de.')},
 [G+'gustar-75bf2cc60414']:{intro:'Gustar é o verbo dos gostos, com reforços: Me encanta, Me flipa (gíria), No me gusta nada, ¿Te apetece…?',lines:[
  L('¡Me encanta!','Adoro!','Encantar funciona como gustar.'),
  L('Me flipa esta canción.','Amo demais essa música.','Flipar = adorar, gíria.','gíria'),
  L('No me gusta nada.','Não gosto nem um pouco.','Nada reforça a negativa.'),
  L('¿Te apetece un café?','Está a fim de um café?','Apetecer = dar vontade.')],
  quiz:Q('Como perguntar “está a fim de um sorvete?” na Espanha?','¿Te apetece un helado?',['¿Te apeteces un helado?','¿Tú apetece un helado?','¿Apeteces tú un helado?'],'Apetecer funciona como gustar: te apetece.')},
 [G+'tambien-tampoco-81a10f2e4b0c']:{intro:'Para concordar: Yo también / Yo tampoco. Com gustar: A mí también, A mí tampoco, A mí sí.',lines:[
  L('A mí también.','Eu também.','Com gustar, use a mí.'),
  L('Yo tampoco.','Eu também não.','Tampoco para concordar com negativa.'),
  L('A mí no, la verdad.','Eu não, pra falar a verdade.','La verdad = na verdade.'),
  L('Pues a mí sí.','Pois eu sim.','Pues = pois, então.')],
  quiz:Q('Alguém diz “No me gusta el café”. Você também não gosta. O que responde?','A mí tampoco.',['A mí también no.','Yo también no.','A mí no también.'],'Para concordar com negativa: tampoco. Com gustar: a mí tampoco.')},
 [G+'muy-mucho-65187ee338d0']:{intro:'Muy com adjetivo, mucho com substantivo ou verbo. Na fala, aparecem reforços: un montón, muchísimo, súper.',lines:[
  L('Te quiero muchísimo.','Te amo muito.','Muchísimo = muitíssimo.'),
  L('Está muy rico.','Está muito gostoso.','Rico = gostoso (comida).'),
  L('Me gusta un montón.','Gosto muito.','Un montón = muito, bem informal.'),
  L('Hace mucho calor.','Está muito calor.','Mucho com substantivo.','neutro')],
  quiz:Q('Qual frase está correta?','Hace mucho calor.',['Hace muy calor.','Está muy calor.','Hace mucha calor.'],'Calor é substantivo: mucho calor.')},
 [G+'estar-a3ac07c62b33']:{intro:'Estar na fala: ¿Cómo estás?, Estoy hecho polvo (tô acabado), Está buenísimo, ¿Dónde estás?',lines:[
  L('Estoy hecho polvo.','Tô acabado.','Hecho polvo = exausto.','gíria'),
  L('¿Dónde estás? Te estoy esperando.','Cadê você? Tô te esperando.','Estar + gerúndio.'),
  L('Estoy de vacaciones.','Estou de férias.','Estar de vacaciones.','neutro'),
  L('¡Está de muerte!','Está divino! (comida)','De muerte = sensacional.','gíria')],
  quiz:Q('Como dizer “tô acabado, exausto” na gíria espanhola?','Estoy hecho polvo.',['Soy hecho polvo.','Estoy en polvo.','Estoy hacido polvo.'],'Estar hecho polvo = estar exausto.')},
 [G+'hay-d70c2efaf498']:{intro:'Hay na fala: ¿Hay alguien?, No hay nadie, ¿Qué hay?, Hay que… (tem que).',lines:[
  L('¿Hay alguien en casa?','Tem alguém em casa?','Hay = tem, existe.'),
  L('Hay que reservar antes.','Tem que reservar antes.','Hay que + infinitivo = é preciso.'),
  L('No hay prisa.','Não tem pressa.','Frase comum para tranquilizar.'),
  L('¿Qué hay de nuevo?','O que há de novo?','Cumprimento informal.')],
  quiz:Q('Como dizer “é preciso chegar cedo”?','Hay que llegar pronto.',['Hay de llegar pronto.','Tiene que llegar pronto hay.','Es hay llegar pronto.'],'Hay que + infinitivo = é preciso. Pronto = cedo, na Espanha.')},
 [G+'preposiciones-lugar-8892a24c39cb']:{intro:'Lugar na fala: al lado de, enfrente de, aquí al lado (aqui pertinho), en la esquina.',lines:[
  L('Está aquí al lado.','Fica aqui pertinho.','Aquí al lado = muito perto.'),
  L('Te espero en la esquina.','Te espero na esquina.','Esquina = esquina.','neutro'),
  L('Enfrente del bar hay una farmacia.','Em frente ao bar tem uma farmácia.','Enfrente de = em frente a.','neutro'),
  L('Las llaves están encima de la mesa.','As chaves estão em cima da mesa.','Encima de = em cima de.','neutro')],
  quiz:Q('Como dizer “fica aqui pertinho”?','Está aquí al lado.',['Está aquí cerquita del lado.','Es aquí al lado.','Está al lado aquí de.'],'Aquí al lado = bem perto. Localização usa estar.')},
 [G+'ir-a-futuro-31f85eb7aca1']:{intro:'Ir a + infinitivo é o futuro da conversa: Voy a salir, ¿Vas a venir?, Vamos a ver.',lines:[
  L('Vamos a ver.','Vamos ver.','Resposta vaga e comum.'),
  L('¿Vas a venir esta noche?','Você vai vir hoje à noite?','Ir a + infinitivo.'),
  L('Voy a pedir una pizza.','Vou pedir uma pizza.','Plano imediato.'),
  L('No va a pasar nada.','Não vai acontecer nada.','Para tranquilizar.')],
  quiz:Q('Como tranquilizar alguém: “não vai acontecer nada”?','No va a pasar nada.',['No va pasar nada.','No pasará a nada.','No va a pasa nada.'],'Ir a + infinitivo: va a pasar.')},
 [G+'querer-poder-89e0c88280cf']:{intro:'Querer e poder na fala: ¿Quieres…? para oferecer, ¿Puedes…? para pedir, No puedo más (não aguento mais).',lines:[
  L('¿Quieres algo de beber?','Quer algo para beber?','Oferta comum.'),
  L('¿Puedes cerrar la ventana?','Pode fechar a janela?','Pedido com poder.'),
  L('No puedo más.','Não aguento mais.','Exaustão ou fartura.'),
  L('Si quieres, te acompaño.','Se quiser, te acompanho.','Oferta gentil.')],
  quiz:Q('Depois de um dia cansativo, como dizer “não aguento mais”?','No puedo más.',['No puedo más nada.','No quiero más poder.','Ya no puedo de más.'],'No puedo más = não aguento mais.')},
 [G+'dias-semana-297f912c55e3']:{intro:'Na fala: el finde, entre semana, el lunes que viene, pasado mañana (depois de amanhã).',lines:[
  L('Entre semana no salgo.','Durante a semana eu não saio.','Entre semana = dias úteis.'),
  L('El lunes que viene empiezo.','Segunda que vem eu começo.','Que viene = que vem.'),
  L('Pasado mañana es fiesta.','Depois de amanhã é feriado.','Fiesta = feriado ou festa.'),
  L('¿Qué haces el finde?','O que você vai fazer no fim de semana?','Finde = fin de semana.','gíria')],
  quiz:Q('Como dizer “depois de amanhã”?','pasado mañana',['después mañana','mañana después','mañana pasada'],'Pasado mañana = depois de amanhã.')}
};
// As lições autorais do início recebem aqui as duas falas extras, como no pacote do curso.
for(const id of Object.keys(NATURAL_ES_A1))if(id.startsWith('es-')&&NATURAL_ES_A1_MORE[id])NATURAL_ES_A1[id].more=NATURAL_ES_A1_MORE[id];
