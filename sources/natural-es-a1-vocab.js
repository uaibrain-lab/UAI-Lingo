// Espanhol A1 (Espanha): fala natural nas 27 lições de vocabulário do A1.
// Frases curtas, do jeito que se ouvem na rua, para quem está começando.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const V='fl-es-es-vocabulary-';
export const NATURAL_ES_A1_VOCAB={
 [V+'alfabeto-a1-part-1-ede76649226e']:{intro:'Soletrar acontece no telefone e no balcão: ¿Cómo se escribe?, con be o con uve?',lines:[
  L('¿Cómo se escribe tu apellido?','Como se escreve o seu sobrenome?','¿Cómo se escribe…? pede a grafia; apellido é o sobrenome, comum em cadastros.','neutro'),
  L('¿Con be o con uve?','Com b ou com v?','Em espanhol, b e v soam igual, por isso se pergunta: ¿con be o con uve?'),
  L('Con hache al principio.','Com h no começo.','O h é mudo em espanhol: hola soa “ola”. Hache é o nome da letra.'),
  L('¿Me lo deletreas?','Você soletra para mim?','Deletrear é soletrar; lo retoma a palavra: ¿me lo deletreas?')],
  quiz:Q('Como pedir para alguém soletrar o nome?','¿Me lo deletreas?',['¿Me lo soletreas?','¿Me lo letras?','¿Me lo escribes en voz?'],'Deletrear é soletrar; ¿me lo deletreas? pede com intimidade.')},
 [V+'alfabeto-a1-part-2-188b4bc89ed8']:{intro:'O ñ é a letra mais famosa do espanhol: España, año, mañana. Soa como o nh do português.',lines:[
  L('Se escribe con eñe.','Escreve-se com ñ.','A eñe (ñ) soa como o nh do português: España, año, mañana.'),
  L('Feliz año nuevo.','Feliz ano novo.','Año, com ñ, soa “anho”; sem o til, ano tem outro sentido, bem constrangedor.','neutro'),
  L('Hasta mañana.','Até amanhã.','Mañana é amanhã e também “manhã”: hasta mañana (até amanhã).'),
  L('Soy de España.','Sou da Espanha.','España se escreve com ñ e soa “Espanha”. Ser de para origem.','neutro')],
  quiz:Q('O ñ espanhol soa como:','o nh do português.',['o n comum.','o gn do inglês.','o ny sem som.'],'O ñ soa como o nh do português: año soa como “anho”.')},
 [V+'alfabeto-a1-part-3-e90b78de53f7']:{intro:'No fim do alfabeto: x (taxi), y (yo), z (zapato). Na Espanha, z soa como o th do inglês.',lines:[
  L('Mi nombre lleva zeta.','Meu nome tem z.','Zeta é o nome do z; llevar aqui é ter: mi nombre lleva zeta.'),
  L('Con i griega.','Com y.','O y se chama i griega ou, cada vez mais, ye: con i griega.'),
  L('Pide un taxi.','Chama um táxi.','O x de taxi soa como ks; pide é o imperativo de pedir com tú.'),
  L('Zapatos, con zeta.','Zapatos, com z.','Na maior parte da Espanha, o z soa como o th de think: zapatos.')],
  quiz:Q('Como se chama a letra y em espanhol?','i griega (ou ye)',['ípsilon','ye griega solo','i latina'],'A RAE recomenda ye, mas i griega é muito usada.')},
 [V+'numeros-a1-part-1-462ec75bf31b']:{intro:'Números no dia a dia: ¿Cuánto es?, son tres euros, tengo dos hermanos.',lines:[
  L('¿Cuántos sois?','Quantos vocês são?','¿Cuántos sois? (vosotros) é a pergunta do garçom ao receber um grupo.'),
  L('Son tres euros.','São três euros.','Para preço, son + número: son tres euros. Um euro: es un euro.','neutro'),
  L('Somos cuatro.','Somos quatro.','Somos + número diz quantas pessoas são, no restaurante: somos cuatro.'),
  L('Uno, dos y… ¡ya!','Um, dois e… já!','Uno, dos y… ¡ya! é a contagem para começar algo: um, dois e… já!')],
  quiz:Q('Como perguntar o preço no caixa?','¿Cuánto es?',['¿Cuánto vale es?','¿Qué cuesta es?','¿Cuántos son ellos?'],'¿Cuánto es? é o mais comum ao pagar; ¿cuánto cuesta? pergunta o preço de um item.')},
 [V+'numeros-a1-part-2-83fdd428badb']:{intro:'De 16 a 19, uma palavra só: dieciséis, diecisiete. Útil para idade e endereço.',lines:[
  L('Tengo dieciocho años.','Tenho dezoito anos.','A idade usa tener, como em português: tengo dieciocho años.'),
  L('Vivo en el número quince.','Moro no número quinze.','En el número + número dá o endereço: vivo en el número quince.','neutro'),
  L('El autobús doce.','O ônibus doze.','Para linhas, o número vem depois: el autobús doce, la línea tres.'),
  L('Mesa para catorce, por favor.','Mesa para catorze, por favor.','Mesa para + número reserva ou pede uma mesa: mesa para catorce.','neutro')],
  quiz:Q('Como dizer “tenho dezessete anos”?','Tengo diecisiete años.',['Soy diecisiete años.','Tengo diez y siete año.','Estoy diecisiete años.'],'Idade se diz com tener, não ser: tengo diecisiete años.')},
 [V+'objetos-clase-a1-d0abd2037e52']:{intro:'Em sala de aula: ¿Me dejas un boli?, ¿En qué página estamos?',lines:[
  L('¿Me dejas un boli?','Você me empresta uma caneta?','Boli é bolígrafo, a caneta; dejar aqui é emprestar: ¿me dejas…?','gíria'),
  L('¿En qué página estamos?','Em que página estamos?','¿En qué página estamos? é a pergunta de quem se perdeu na aula.'),
  L('Abrid el libro, por favor.','Abram o livro, por favor.','Abrid é o imperativo de vosotros, comum na sala de aula na Espanha.','neutro'),
  L('Se me ha olvidado el cuaderno.','Esqueci o caderno.','Se me ha olvidado é esquecer sem querer, como se a coisa escapasse.')],
  quiz:Q('Como pedir uma caneta emprestada a um colega?','¿Me dejas un boli?',['¿Me prestas un bolo?','¿Me das un lápiz siempre?','¿Me dejas el bolígrafo tuyo de ti?'],'Dejar é emprestar e boli é a caneta: ¿me dejas un boli?')},
 [V+'saludos-a1-ed2cbe8b265c']:{intro:'Cumprimentos de verdade: ¿Qué tal?, ¡Buenas!, ¡Hasta luego! (mesmo que não vá ver a pessoa).',lines:[
  L('¡Buenas tardes a todos!','Boa tarde a todos!','Buenas tardes vale da hora do almoço até escurecer.'),
  L('¿Qué tal?','Tudo bem?','¿Qué tal? é o cumprimento mais comum: tudo bem? Responda bien, ¿y tú?'),
  L('¡Adiós, buen finde!','Tchau, bom fim de semana!','Buen finde deseja bom fim de semana; finde = fin de semana.'),
  L('Muy bien, ¿y tú?','Muito bem, e você?','Muy bien, ¿y tú? responde e devolve a pergunta, a resposta padrão.')],
  quiz:Q('Qual cumprimento espanhol serve a qualquer hora do dia?','¡Buenas!',['¡Buenos días!','¡Buenas noches!','¡Buen tarde!'],'¡Buenas! é curto e serve de manhã, de tarde ou de noite.')},
 [V+'presentaciones-a1-4b41a559975c']:{intro:'Para se apresentar: me llamo, soy, encantado o encantada, ¿y tú?',lines:[
  L('Me llamo Lucía, ¿y tú?','Eu me chamo Lucía, e você?','Me llamo + nome usa llamarse: me llamo Lucía. ¿Y tú? devolve a pergunta.'),
  L('Encantado.','Muito prazer.','Encantado concorda com quem fala: homem diz encantado; mulher, encantada.'),
  L('Soy Pablo, el hermano de Ana.','Sou o Pablo, irmão da Ana.','Dar um contexto ajuda: soy Pablo, el hermano de Ana.'),
  L('¿Cómo te llamas?','Como você se chama?','¿Cómo te llamas? é a pergunta básica com tú; com usted, ¿cómo se llama?','neutro')],
  quiz:Q('Uma mulher, ao ser apresentada, diz:','Encantada.',['Encantado.','Encantadas.','Encanta.'],'Encantada concorda com quem fala: uma mulher diz encantada, um homem encantado.')},
 [V+'nacionalidades-a1-0133a396b429']:{intro:'Nacionalidade na conversa: ¿De dónde eres?, soy brasileño, soy de São Paulo.',lines:[
  L('¿Eres de por aquí?','Você é daqui?','De por aquí é “daqui, desta região”: ¿eres de por aquí?'),
  L('Soy portugués, de Oporto.','Sou português, do Porto.','Oporto é o nome espanhol do Porto. Portugués perde o acento no feminino: portuguesa.'),
  L('Mi novia es argentina.','Minha namorada é argentina.','Muitas nacionalidades fazem o feminino em -a: argentino, argentina.','neutro'),
  L('¡Ah, de Brasil! ¡Qué guay!','Ah, do Brasil! Que legal!','¡Qué guay! reage com simpatia: que legal! Brasil vai sem artigo.','gíria')],
  quiz:Q('Como uma brasileira diz sua nacionalidade?','Soy brasileña.',['Soy brasileira.','Soy brasileño.','Estoy brasileña.'],'Feminino: brasileña. Nacionalidade com ser.')},
 [V+'profesiones-a1-d6e835639e92']:{intro:'Profissão: ¿A qué te dedicas?, soy médico, trabajo en un hospital. Sem artigo: soy médico, não soy un médico.',lines:[
  L('¿A qué te dedicas?','O que você faz da vida?','¿A qué te dedicas? é o jeito natural de perguntar a profissão.'),
  L('Soy enfermera.','Sou enfermeira.','Profissão depois de ser vai sem artigo: soy enfermera.','neutro'),
  L('Estudio Medicina.','Faço Medicina.','Estudiar + curso diz o que você estuda: estudio Medicina.'),
  L('Trabajo en un hospital.','Trabalho num hospital.','Trabajar en + lugar diz onde você trabalha: en un hospital.','neutro')],
  quiz:Q('Como perguntar a profissão de alguém de forma natural?','¿A qué te dedicas?',['¿Qué es tu profesión de trabajo?','¿Cuál trabajo haces tú?','¿De qué eres?'],'¿A qué te dedicas? é a pergunta mais comum.')},
 [V+'familia-a1-c5305f7cd35c']:{intro:'Família na fala: mis padres (pai e mãe), mi hermano mayor, mi peque (meu filho pequeno).',lines:[
  L('Vivo con mis padres.','Moro com meus pais.','Padres pode ser pai e mãe juntos: vivo con mis padres.'),
  L('Mi hermano mayor vive en Madrid.','Meu irmão mais velho mora em Madri.','Mayor, para irmãos, é o mais velho; menor, o mais novo.','neutro'),
  L('¿Tienes hermanos?','Você tem irmãos?','Hermanos pode incluir irmãos e irmãs: ¿tienes hermanos?'),
  L('Mi peque tiene tres años.','Meu pequeno tem três anos.','Peque é o pequeno, a criança da casa, forma carinhosa.','gíria')],
  quiz:Q('“Mis padres” quer dizer:','meus pais (pai e mãe).',['meus padres.','meus avós.','meus padrinhos.'],'Padres é pai e mãe juntos; padre sozinho é pai (ou padre da igreja).')},
 [V+'descripciones-a1-1ebaf36d19b0']:{intro:'Descrever sem ofender: es bajito (em vez de bajo), está delgado, es moreno.',lines:[
  L('Es alto y moreno.','Ele é alto e moreno.','Moreno é de cabelo ou pele escura; rubio, loiro.'),
  L('Es bajita.','Ela é baixinha.','O diminutivo -ita suaviza a descrição: es bajita (é baixinha).'),
  L('Tiene el pelo rizado.','Ela tem cabelo cacheado.','Rizado é cacheado; liso, liso. Tener el pelo + adjetivo descreve o cabelo.','neutro'),
  L('Es muy guapo.','Ele é muito bonito.','Guapo é bonito, para pessoas; uma mulher é guapa.')],
  quiz:Q('Como dizer “ela é muito bonita”?','Es muy guapa.',['Es muy bonita de cara guapo.','Está muy guapo.','Es mucho guapa.'],'Guapo ou guapa é bonito, muito usado na Espanha: es muy guapa.')},
 [V+'colores-a1-aa6395530dbf']:{intro:'Cores no dia a dia: ¿lo tienes en azul?, rojo, verde. E na rua: ponerse rojo (ficar vermelho de vergonha).',lines:[
  L('¿Lo tienes en azul?','Você tem em azul?','¿Lo tienes en + cor? pergunta outra cor na loja: ¿lo tienes en azul?'),
  L('Me he puesto rojo.','Fiquei vermelho.','Ponerse rojo é ficar vermelho, corar de vergonha.'),
  L('El semáforo está en verde.','O semáforo está verde.','Estar en verde é o sinal aberto; en rojo, fechado.','neutro'),
  L('Me encanta el amarillo.','Adoro amarelo.','Como substantivo, a cor leva artigo: me encanta el amarillo.')],
  quiz:Q('Na loja, como perguntar se tem em preto?','¿Lo tienes en negro?',['¿Lo tienes de negro color?','¿Tienes lo en negro?','¿Hay en negra?'],'¿Lo tienes en + cor? pergunta se há o produto em outra cor.')},
 [V+'cuerpo-a1-26333965f7d0']:{intro:'Corpo na farmácia ou no médico: me duele la cabeza, me duelen los pies.',lines:[
  L('Me duele la cabeza.','Estou com dor de cabeça.','Doler funciona como gustar: me duele la cabeza (estou com dor de cabeça).'),
  L('Me duelen los pies.','Meus pés estão doendo.','Com parte do corpo no plural, doler vai para o plural: me duelen los pies.'),
  L('Tengo la nariz tapada.','Estou com o nariz entupido.','Tener la nariz tapada é estar com o nariz entupido.'),
  L('Me he dado un golpe en la rodilla.','Bati o joelho.','Darse un golpe en é bater uma parte do corpo: en la rodilla.')],
  quiz:Q('Como dizer “estou com dor de garganta”?','Me duele la garganta.',['Tengo dolor la garganta.','Me duelo la garganta.','Estoy dolor de garganta.'],'Me duele + parte do corpo, com artigo: me duele la garganta.')},
 [V+'ropa-a1-2cd4e961217f']:{intro:'Roupa na loja: ¿Me lo puedo probar?, me queda grande, ¿tienes una talla más?',lines:[
  L('¿Me lo puedo probar?','Posso experimentar?','Probarse é experimentar roupa: ¿me lo puedo probar?'),
  L('Me queda un poco grande.','Ficou um pouco grande.','Quedar, para roupa, é servir, ficar: me queda grande.'),
  L('¿Tienes una talla menos?','Tem um número menor?','La talla é o tamanho da roupa; para sapato se diz el número.'),
  L('¿Dónde están los probadores?','Onde ficam os provadores?','Los probadores são os provadores da loja.','neutro')],
  quiz:Q('Como dizer “ficou apertado”?','Me queda pequeño.',['Me está chico.','Me queda apretando.','Soy pequeño.'],'Quedar + tamanho fala do caimento: me queda pequeño (ficou apertado).')},
 [V+'rutina-a1-bf23b4a008dc']:{intro:'Rotina contada de verdade: me levanto a las siete, desayuno algo rápido, me ducho por la noche.',lines:[
  L('Me levanto a las siete.','Eu me levanto às sete.','Levantarse é levantar-se da cama; me levanto a las siete.'),
  L('Desayuno algo rápido.','Tomo um café da manhã rápido.','Desayunar é tomar café da manhã; algo rápido mostra a pressa da manhã.'),
  L('Salgo de casa a las ocho.','Saio de casa às oito.','Salir é irregular na 1ª pessoa: salgo. Salir de casa = sair de casa.'),
  L('Los domingos no madrugo.','Aos domingos não acordo cedo.','Madrugar é acordar muito cedo; los domingos = aos domingos.')],
  quiz:Q('Como dizer “tomo banho de manhã”?','Me ducho por la mañana.',['Tomo baño por la mañana yo.','Me duchas por la mañana.','Ducho por la mañana.'],'Ducharse é pronominal: me ducho, te duchas, se ducha.')},
 [V+'horas-a1-054b54bed46a']:{intro:'Horas na conversa: ¿Qué hora es?, son las tres y media, a eso de las ocho.',lines:[
  L('¿Qué hora es?','Que horas são?','¿Qué hora es? pede a hora certa, sempre no singular.'),
  L('Son casi las cinco.','São quase cinco.','Casi é quase; son casi las cinco = são quase cinco horas.'),
  L('Quedamos a eso de las ocho.','A gente se encontra lá pelas oito.','A eso de + hora é “lá pelas”: quedamos a eso de las ocho.'),
  L('Es la una y cuarto.','É uma e quinze.','Com uma hora, use es la una, no singular; y cuarto = e quinze.','neutro')],
  quiz:Q('Como dizer “é uma e meia”?','Es la una y media.',['Son la una y media.','Es una y media hora.','Son las una y media.'],'Com uma hora o verbo fica no singular: es la una; depois, son las dos.')},
 [V+'comida-a1-bf9aa3e77d81']:{intro:'No bar espanhol: ¿Qué te pongo?, una caña, para picar, la cuenta, por favor.',lines:[
  L('¿Qué te pongo?','O que vai querer?','¿Qué te pongo? é a pergunta do garçom no bar: o que vai ser?'),
  L('Una caña, por favor.','Um chope, por favor.','Una caña é um chope pequeno, o pedido mais comum nos bares da Espanha.','gíria'),
  L('Algo para picar.','Algo para beliscar.','Picar é beliscar, petiscar: algo para picar.'),
  L('La cuenta, por favor.','A conta, por favor.','La cuenta, por favor pede a conta no bar ou restaurante.','neutro')],
  quiz:Q('No bar, o que é “una caña”?','Um copo pequeno de chope.',['Uma cana de açúcar.','Uma cachaça.','Um canudo.'],'Caña = cerveja de pressão em copo pequeno.')},
 [V+'actividades-a1-370a6dfd2a2c']:{intro:'Fazer planos: ¿Te apetece ir al cine?, ¿quedamos?, vamos a la playa.',lines:[
  L('¿Te apetece ir al cine?','Você está a fim de ir ao cinema?','Apetecer funciona como gustar: ¿te apetece ir? (está a fim de ir?).'),
  L('¿Quedamos el sábado?','Vamos nos ver no sábado?','Quedar é combinar um encontro: ¿quedamos el sábado?'),
  L('Me encanta ir a la playa.','Adoro ir à praia.','Encantar + infinitivo: me encanta ir a la playa (adoro ir à praia).'),
  L('Hoy no me apetece salir.','Hoje não estou a fim de sair.','No me apetece recusa com suavidade: não estou a fim.')],
  quiz:Q('Como perguntar “você está a fim de sair?”','¿Te apetece salir?',['¿Te apeteces salir?','¿Apetece tú salir?','¿Estás a fin de salir?'],'Apetecer funciona como gustar: te apetece.')},
 [V+'lugares-a1-ab1debee9018']:{intro:'Perguntar por lugares: ¿Hay una farmacia por aquí?, ¿dónde está la estación?',lines:[
  L('¿Hay una farmacia por aquí?','Tem uma farmácia por aqui?','Hay apresenta algo que talvez exista: ¿hay una farmacia por aquí?'),
  L('¿Dónde está la estación?','Onde fica a estação?','Para localizar algo conhecido, use estar: ¿dónde está la estación?'),
  L('El súper está al lado.','O mercado fica do lado.','El súper é o supermercado; al lado = do lado.','gíria'),
  L('Voy al banco un momento.','Vou rapidinho ao banco.','Un momento no fim é “rapidinho”: voy al banco un momento.')],
  quiz:Q('Como perguntar se há um caixa eletrônico por perto?','¿Hay un cajero por aquí?',['¿Está un cajero por aquí?','¿Hay el cajero aquí cerca de?','¿Es un cajero por aquí?'],'Hay + un/una pergunta se existe algo por perto: ¿hay un cajero?')},
 [V+'direcciones-a1-314675a13a37']:{intro:'Direções na rua: todo recto, la primera a la derecha, está a cinco minutos.',lines:[
  L('Tira por esa calle.','Vai por aquela rua.','Tirar por, na fala, é seguir por: tira por esa calle.'),
  L('La primera a la derecha.','A primeira à direita.','La primera a la derecha dá a direção: a primeira rua à direita.'),
  L('Está a un paso.','Fica pertinho.','Estar a un paso é ficar a um passo, muito perto.'),
  L('Al final de la calle, a la izquierda.','No fim da rua, à esquerda.','Al final de é no fim de; a la izquierda = à esquerda.')],
  quiz:Q('Como dizer “segue reto”?','Sigue todo recto.',['Sigue todo directo derecho.','Sigue recto todo derecha.','Sigue a la recta.'],'Todo recto é sempre em frente; sigue é o imperativo de seguir.')},
 [V+'casa-a1-a7a630161a74']:{intro:'Casa na Espanha: piso (apartamento), compartir piso, el baño, la habitación.',lines:[
  L('Comparto piso con dos amigos.','Divido apartamento com dois amigos.','Compartir piso é dividir apartamento, muito comum entre estudantes.'),
  L('¿Dónde está el baño?','Onde fica o banheiro?','El baño é o banheiro; en un bar também se diz los servicios.'),
  L('Mi habitación es pequeña.','Meu quarto é pequeno.','La habitación é o quarto; también se diz el cuarto.','neutro'),
  L('Estoy en casa.','Estou em casa.','En casa vai sem artigo, como em português: estoy en casa.')],
  quiz:Q('Na Espanha, “un piso” é:','um apartamento.',['um piso de chão apenas.','um andar de prédio só.','uma casa de campo.'],'Na Espanha, piso é apartamento e também andar do prédio.')},
 [V+'transporte-a1-fa17501fb1bd']:{intro:'Transporte na Espanha: coger el metro, ir en bus, ir andando.',lines:[
  L('Cojo el metro todos los días.','Pego o metrô todo dia.','Coger é pegar na Espanha; na América Latina, use tomar.'),
  L('Voy en bus.','Vou de ônibus.','Ir en + transporte diz como você vai: en bus, en metro, en tren.'),
  L('Mejor vamos andando.','Melhor a gente ir a pé.','Ir andando é ir a pé; mejor no começo sugere: melhor a gente…'),
  L('¿Dónde se coge el tren?','Onde se pega o trem?','¿Dónde se coge…? pergunta onde pegar o transporte.','neutro')],
  quiz:Q('Como dizer “vou de trem”?','Voy en tren.',['Voy de tren.','Voy por tren.','Voy con el tren yo.'],'Ir en + meio de transporte: en tren, en coche; mas a pé é a pie.')},
 [V+'clima-a1-0521ec54f5b9']:{intro:'Falar do tempo: hace calor, hace un día buenísimo, está lloviendo, ¡qué frío!',lines:[
  L('Hace un día buenísimo.','Está um dia lindo.','Hace + nome descreve o tempo: hace un día buenísimo.'),
  L('Está lloviendo.','Está chovendo.','Estar + gerúndio descreve o que acontece agora: está lloviendo.'),
  L('¡Qué frío hace!','Que frio!','¡Qué + nome + hace! exclama sobre o tempo: ¡qué frío hace!'),
  L('Hace mucho calor hoy.','Está muito calor hoje.','O calor usa hacer: hace calor. Com mucho: hace mucho calor.','neutro')],
  quiz:Q('Como dizer “está calor”?','Hace calor.',['Está calor.','Es calor.','Tiene calor el día.'],'O clima usa hacer: hace calor, hace frío, hace sol.')},
 [V+'fechas-a1-part-1-89e4417c2f14']:{intro:'Dias da semana sem artigo estranho: el lunes (na segunda), los lunes (às segundas).',lines:[
  L('Nos vemos el lunes.','A gente se vê na segunda.','El lunes é na segunda (uma específica); los lunes, toda segunda.'),
  L('Los viernes salgo con amigos.','Às sextas saio com amigos.','Los viernes é toda sexta, um hábito; el viernes, uma sexta só.'),
  L('¿Qué día es hoy?','Que dia é hoje?','¿Qué día es hoy? pergunta o dia da semana ou a data.','neutro'),
  L('Hoy es miércoles.','Hoje é quarta.','Depois de hoy es, o dia vai sem artigo: hoy es miércoles.')],
  quiz:Q('Como dizer “às sextas eu jogo bola”?','Los viernes juego al fútbol.',['En viernes juego al fútbol.','A los viernes juego al fútbol.','Viernes juego fútbol los.'],'Para hábito, use los + dia no plural: los viernes (às sextas).')},
 [V+'fechas-a1-part-2-5ec0e028e2c3']:{intro:'Datas: ¿Cuándo es tu cumple?, el 22 de junio, en agosto.',lines:[
  L('¿Cuándo es tu cumple?','Quando é o seu aniversário?','Cumple é a forma curta de cumpleaños, o aniversário.','gíria'),
  L('Es el veintidós de junio.','É dia vinte e dois de junho.','A data segue el + número + de + mês: el veintidós de junio.'),
  L('En agosto me voy de vacaciones.','Em agosto saio de férias.','En + mês: en agosto. Irse de vacaciones = sair de férias.'),
  L('¡Feliz cumple!','Feliz aniversário!','¡Feliz cumple! é a versão curta e informal de feliz cumpleaños.','gíria')],
  quiz:Q('Como dizer “meu aniversário é dia 2 de maio”?','Mi cumple es el dos de mayo.',['Mi cumple es en dos de mayo.','Mi cumple es día dos mayo.','Mi cumple está el dos de mayo.'],'Data: el + número + de + mês, em minúscula: el dos de mayo.')},
 [V+'repaso-a1-ca2c79b69220']:{intro:'Frases de sobrevivência para o A1: no entiendo, ¿puedes repetir?, ¿cómo se dice…?',lines:[
  L('Perdona, no entiendo.','Desculpa, não entendi.','Perdona é “desculpa” com tú; no entiendo = não entendi.'),
  L('¿Cómo se escribe eso?','Como se escreve isso?','¿Cómo se escribe eso? pede a grafia de algo que você ouviu.'),
  L('¿Cómo se dice “saudade” en español?','Como se diz “saudade” em espanhol?','¿Cómo se dice… en español? é a pergunta mais útil de quem aprende.','neutro'),
  L('Estoy aprendiendo español.','Estou aprendendo espanhol.','Estoy aprendiendo español pede paciência ao outro: estou aprendendo.')],
  quiz:Q('Como pedir para alguém falar mais devagar?','¿Puedes hablar más despacio?',['¿Puedes hablar más lento de voz?','¿Puedes hablar menos rápido mucho?','¿Hablas despacito más?'],'Despacio é devagar; más despacio pede para reduzir a velocidade.')},
};
