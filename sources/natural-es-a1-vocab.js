// Espanhol A1 (Espanha): fala natural nas 27 lições de vocabulário do A1.
// Frases curtas, do jeito que se ouvem na rua, para quem está começando.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const V='fl-es-es-vocabulary-';
export const NATURAL_ES_A1_VOCAB={
 [V+'alfabeto-a1-part-1-ede76649226e']:{intro:'Soletrar acontece no telefone e no balcão: ¿Cómo se escribe?, con be o con uve?',lines:[
  L('¿Cómo se escribe tu apellido?','Como se escreve o seu sobrenome?','Pergunta comum em cadastros.','neutro'),
  L('¿Con be o con uve?','Com b ou com v?','Em espanhol, b e v soam igual.'),
  L('Con hache al principio.','Com h no começo.','O h não se pronuncia.'),
  L('¿Me lo deletreas?','Você soletra para mim?','Deletrear = soletrar.')],
  quiz:Q('Como pedir para alguém soletrar o nome?','¿Me lo deletreas?',['¿Me lo soletreas?','¿Me lo letras?','¿Me lo escribes en voz?'],'Deletrear = soletrar.')},
 [V+'alfabeto-a1-part-2-188b4bc89ed8']:{intro:'O ñ é a letra mais famosa do espanhol: España, año, mañana. Soa como o nh do português.',lines:[
  L('Se escribe con eñe.','Escreve-se com ñ.','Eñe = ñ.'),
  L('Feliz año nuevo.','Feliz ano novo.','Año, com ñ.','neutro'),
  L('Hasta mañana.','Até amanhã.','Mañana, com ñ.'),
  L('Soy de España.','Sou da Espanha.','España, com ñ.','neutro')],
  quiz:Q('O ñ espanhol soa como:','o nh do português.',['o n comum.','o gn do inglês.','o ny sem som.'],'Año soa como “anho”.')},
 [V+'alfabeto-a1-part-3-e90b78de53f7']:{intro:'No fim do alfabeto: x (taxi), y (yo), z (zapato). Na Espanha, z soa como o th do inglês.',lines:[
  L('Mi nombre lleva zeta.','Meu nome tem z.','Zeta = z.'),
  L('Con i griega.','Com y.','I griega (ou ye) = y.'),
  L('Pide un taxi.','Chama um táxi.','Taxi: x como ks.'),
  L('Zapatos, con zeta.','Zapatos, com z.','Na Espanha, z soa como th em inglês.')],
  quiz:Q('Como se chama a letra y em espanhol?','i griega (ou ye)',['ípsilon','ye griega solo','i latina'],'A RAE recomenda ye, mas i griega é muito usada.')},
 [V+'numeros-a1-part-1-462ec75bf31b']:{intro:'Números no dia a dia: ¿Cuánto es?, son tres euros, tengo dos hermanos.',lines:[
  L('¿Cuántos sois?','Quantos vocês são?','Vosotros: pergunta comum do garçom.'),
  L('Son tres euros.','São três euros.','Preço.','neutro'),
  L('Somos cuatro.','Somos quatro.','No restaurante.'),
  L('Uno, dos y… ¡ya!','Um, dois e… já!','Para começar algo.')],
  quiz:Q('Como perguntar o preço no caixa?','¿Cuánto es?',['¿Cuánto vale es?','¿Qué cuesta es?','¿Cuántos son ellos?'],'¿Cuánto es? é o mais comum ao pagar.')},
 [V+'numeros-a1-part-2-83fdd428badb']:{intro:'De 16 a 19, uma palavra só: dieciséis, diecisiete. Útil para idade e endereço.',lines:[
  L('Tengo dieciocho años.','Tenho dezoito anos.','Idade com tener.'),
  L('Vivo en el número quince.','Moro no número quinze.','Endereço.','neutro'),
  L('El autobús doce.','O ônibus doze.','Linha de ônibus.'),
  L('Mesa para catorce, por favor.','Mesa para catorze, por favor.','Reserva.','neutro')],
  quiz:Q('Como dizer “tenho dezessete anos”?','Tengo diecisiete años.',['Soy diecisiete años.','Tengo diez y siete año.','Estoy diecisiete años.'],'Idade com tener; 17 = diecisiete.')},
 [V+'objetos-clase-a1-d0abd2037e52']:{intro:'Em sala de aula: ¿Me dejas un boli?, ¿En qué página estamos?',lines:[
  L('¿Me dejas un boli?','Você me empresta uma caneta?','Boli = bolígrafo.','gíria'),
  L('¿En qué página estamos?','Em que página estamos?','Pergunta comum em aula.'),
  L('Abrid el libro, por favor.','Abram o livro, por favor.','Vosotros na Espanha.','neutro'),
  L('Se me ha olvidado el cuaderno.','Esqueci o caderno.','Esquecer sem querer.')],
  quiz:Q('Como pedir uma caneta emprestada a um colega?','¿Me dejas un boli?',['¿Me prestas un bolo?','¿Me das un lápiz siempre?','¿Me dejas el bolígrafo tuyo de ti?'],'Dejar = emprestar; boli = caneta.')},
 [V+'saludos-a1-ed2cbe8b265c']:{intro:'Cumprimentos de verdade: ¿Qué tal?, ¡Buenas!, ¡Hasta luego! (mesmo que não vá ver a pessoa).',lines:[
  L('¡Buenas tardes a todos!','Boa tarde a todos!','Buenas tardes vale da hora do almoço até escurecer.'),
  L('¿Qué tal?','Tudo bem?','O cumprimento mais comum.'),
  L('¡Adiós, buen finde!','Tchau, bom fim de semana!','Finde = fin de semana.'),
  L('Muy bien, ¿y tú?','Muito bem, e você?','Resposta padrão.')],
  quiz:Q('Qual cumprimento espanhol serve a qualquer hora do dia?','¡Buenas!',['¡Buenos días!','¡Buenas noches!','¡Buen tarde!'],'¡Buenas! é curto e funciona sempre.')},
 [V+'presentaciones-a1-4b41a559975c']:{intro:'Para se apresentar: me llamo, soy, encantado o encantada, ¿y tú?',lines:[
  L('Me llamo Lucía, ¿y tú?','Eu me chamo Lucía, e você?','Me llamo + nome.'),
  L('Encantado.','Muito prazer.','Homem diz encantado; mulher, encantada.'),
  L('Soy Pablo, el hermano de Ana.','Sou o Pablo, irmão da Ana.','Apresentação com contexto.'),
  L('¿Cómo te llamas?','Como você se chama?','Pergunta básica.','neutro')],
  quiz:Q('Uma mulher, ao ser apresentada, diz:','Encantada.',['Encantado.','Encantadas.','Encanta.'],'Encantada concorda com quem fala.')},
 [V+'nacionalidades-a1-0133a396b429']:{intro:'Nacionalidade na conversa: ¿De dónde eres?, soy brasileño, soy de São Paulo.',lines:[
  L('¿Eres de por aquí?','Você é daqui?','De por aquí = desta região.'),
  L('Soy portugués, de Oporto.','Sou português, do Porto.','Nacionalidade + cidade.'),
  L('Mi novia es argentina.','Minha namorada é argentina.','Feminino em -a.','neutro'),
  L('¡Ah, de Brasil! ¡Qué guay!','Ah, do Brasil! Que legal!','Reação comum.','gíria')],
  quiz:Q('Como uma brasileira diz sua nacionalidade?','Soy brasileña.',['Soy brasileira.','Soy brasileño.','Estoy brasileña.'],'Feminino: brasileña. Nacionalidade com ser.')},
 [V+'profesiones-a1-d6e835639e92']:{intro:'Profissão: ¿A qué te dedicas?, soy médico, trabajo en un hospital. Sem artigo: soy médico, não soy un médico.',lines:[
  L('¿A qué te dedicas?','O que você faz da vida?','Pergunta natural sobre trabalho.'),
  L('Soy enfermera.','Sou enfermeira.','Sem artigo.','neutro'),
  L('Estudio Medicina.','Faço Medicina.','Estudiar + curso.'),
  L('Trabajo en un hospital.','Trabalho num hospital.','Lugar de trabalho.','neutro')],
  quiz:Q('Como perguntar a profissão de alguém de forma natural?','¿A qué te dedicas?',['¿Qué es tu profesión de trabajo?','¿Cuál trabajo haces tú?','¿De qué eres?'],'¿A qué te dedicas? é a pergunta mais comum.')},
 [V+'familia-a1-c5305f7cd35c']:{intro:'Família na fala: mis padres (pai e mãe), mi hermano mayor, mi peque (meu filho pequeno).',lines:[
  L('Vivo con mis padres.','Moro com meus pais.','Padres = pai e mãe.'),
  L('Mi hermano mayor vive en Madrid.','Meu irmão mais velho mora em Madri.','Mayor = mais velho.','neutro'),
  L('¿Tienes hermanos?','Você tem irmãos?','Pergunta comum.'),
  L('Mi peque tiene tres años.','Meu pequeno tem três anos.','Peque = criança pequena.','gíria')],
  quiz:Q('“Mis padres” quer dizer:','meus pais (pai e mãe).',['meus padres.','meus avós.','meus padrinhos.'],'Padres = pai e mãe.')},
 [V+'descripciones-a1-1ebaf36d19b0']:{intro:'Descrever sem ofender: es bajito (em vez de bajo), está delgado, es moreno.',lines:[
  L('Es alto y moreno.','Ele é alto e moreno.','Moreno = cabelo ou pele escura.'),
  L('Es bajita.','Ela é baixinha.','Diminutivo suaviza.'),
  L('Tiene el pelo rizado.','Ela tem cabelo cacheado.','Rizado = cacheado.','neutro'),
  L('Es muy guapo.','Ele é muito bonito.','Guapo = bonito.')],
  quiz:Q('Como dizer “ela é muito bonita”?','Es muy guapa.',['Es muy bonita de cara guapo.','Está muy guapo.','Es mucho guapa.'],'Guapa = bonita.')},
 [V+'colores-a1-aa6395530dbf']:{intro:'Cores no dia a dia: ¿lo tienes en azul?, rojo, verde. E na rua: ponerse rojo (ficar vermelho de vergonha).',lines:[
  L('¿Lo tienes en azul?','Você tem em azul?','Na loja.'),
  L('Me he puesto rojo.','Fiquei vermelho.','Ponerse rojo = corar.'),
  L('El semáforo está en verde.','O semáforo está verde.','Estar en verde.','neutro'),
  L('Me encanta el amarillo.','Adoro amarelo.','Cor com artigo.')],
  quiz:Q('Na loja, como perguntar se tem em preto?','¿Lo tienes en negro?',['¿Lo tienes de negro color?','¿Tienes lo en negro?','¿Hay en negra?'],'¿Lo tienes en + cor?')},
 [V+'cuerpo-a1-26333965f7d0']:{intro:'Corpo na farmácia ou no médico: me duele la cabeza, me duelen los pies.',lines:[
  L('Me duele la cabeza.','Estou com dor de cabeça.','Doler funciona como gustar.'),
  L('Me duelen los pies.','Meus pés estão doendo.','Plural: duelen.'),
  L('Tengo la nariz tapada.','Estou com o nariz entupido.','Tapado = entupido.'),
  L('Me he dado un golpe en la rodilla.','Bati o joelho.','Darse un golpe = bater.')],
  quiz:Q('Como dizer “estou com dor de garganta”?','Me duele la garganta.',['Tengo dolor la garganta.','Me duelo la garganta.','Estoy dolor de garganta.'],'Me duele + parte do corpo.')},
 [V+'ropa-a1-2cd4e961217f']:{intro:'Roupa na loja: ¿Me lo puedo probar?, me queda grande, ¿tienes una talla más?',lines:[
  L('¿Me lo puedo probar?','Posso experimentar?','Probarse = experimentar.'),
  L('Me queda un poco grande.','Ficou um pouco grande.','Quedar = servir (roupa).'),
  L('¿Tienes una talla menos?','Tem um número menor?','Talla = tamanho.'),
  L('¿Dónde están los probadores?','Onde ficam os provadores?','Probador = provador.','neutro')],
  quiz:Q('Como dizer “ficou apertado”?','Me queda pequeño.',['Me está chico.','Me queda apretando.','Soy pequeño.'],'Quedar + tamanho: me queda pequeño.')},
 [V+'rutina-a1-bf23b4a008dc']:{intro:'Rotina contada de verdade: me levanto a las siete, desayuno algo rápido, me ducho por la noche.',lines:[
  L('Me levanto a las siete.','Eu me levanto às sete.','Levantarse.'),
  L('Desayuno algo rápido.','Tomo um café da manhã rápido.','Desayunar = tomar café da manhã.'),
  L('Salgo de casa a las ocho.','Saio de casa às oito.','Salir de casa = sair de casa.'),
  L('Los domingos no madrugo.','Aos domingos não acordo cedo.','Madrugar = acordar cedo.')],
  quiz:Q('Como dizer “tomo banho de manhã”?','Me ducho por la mañana.',['Tomo baño por la mañana yo.','Me duchas por la mañana.','Ducho por la mañana.'],'Ducharse é pronominal: me ducho.')},
 [V+'horas-a1-054b54bed46a']:{intro:'Horas na conversa: ¿Qué hora es?, son las tres y media, a eso de las ocho.',lines:[
  L('¿Qué hora es?','Que horas são?','Pergunta básica.'),
  L('Son casi las cinco.','São quase cinco.','Casi = quase.'),
  L('Quedamos a eso de las ocho.','A gente se encontra lá pelas oito.','A eso de = por volta de.'),
  L('Es la una y cuarto.','É uma e quinze.','La una, no singular.','neutro')],
  quiz:Q('Como dizer “é uma e meia”?','Es la una y media.',['Son la una y media.','Es una y media hora.','Son las una y media.'],'Com uma hora, singular: es la una.')},
 [V+'comida-a1-bf9aa3e77d81']:{intro:'No bar espanhol: ¿Qué te pongo?, una caña, para picar, la cuenta, por favor.',lines:[
  L('¿Qué te pongo?','O que vai querer?','Pergunta do garçom.'),
  L('Una caña, por favor.','Um chope, por favor.','Caña = chope pequeno.','gíria'),
  L('Algo para picar.','Algo para beliscar.','Picar = petiscar.'),
  L('La cuenta, por favor.','A conta, por favor.','Pedir a conta.','neutro')],
  quiz:Q('No bar, o que é “una caña”?','Um copo pequeno de chope.',['Uma cana de açúcar.','Uma cachaça.','Um canudo.'],'Caña = cerveja de pressão em copo pequeno.')},
 [V+'actividades-a1-370a6dfd2a2c']:{intro:'Fazer planos: ¿Te apetece ir al cine?, ¿quedamos?, vamos a la playa.',lines:[
  L('¿Te apetece ir al cine?','Você está a fim de ir ao cinema?','Apetecer = estar a fim.'),
  L('¿Quedamos el sábado?','Vamos nos ver no sábado?','Quedar = marcar encontro.'),
  L('Me encanta ir a la playa.','Adoro ir à praia.','Encantar.'),
  L('Hoy no me apetece salir.','Hoje não estou a fim de sair.','No me apetece.')],
  quiz:Q('Como perguntar “você está a fim de sair?”','¿Te apetece salir?',['¿Te apeteces salir?','¿Apetece tú salir?','¿Estás a fin de salir?'],'Apetecer funciona como gustar: te apetece.')},
 [V+'lugares-a1-ab1debee9018']:{intro:'Perguntar por lugares: ¿Hay una farmacia por aquí?, ¿dónde está la estación?',lines:[
  L('¿Hay una farmacia por aquí?','Tem uma farmácia por aqui?','Hay = tem, existe.'),
  L('¿Dónde está la estación?','Onde fica a estação?','Está para localização.'),
  L('El súper está al lado.','O mercado fica do lado.','Súper = supermercado.','gíria'),
  L('Voy al banco un momento.','Vou rapidinho ao banco.','Un momento = rapidinho.')],
  quiz:Q('Como perguntar se há um caixa eletrônico por perto?','¿Hay un cajero por aquí?',['¿Está un cajero por aquí?','¿Hay el cajero aquí cerca de?','¿Es un cajero por aquí?'],'Hay + un/una para perguntar se existe.')},
 [V+'direcciones-a1-314675a13a37']:{intro:'Direções na rua: todo recto, la primera a la derecha, está a cinco minutos.',lines:[
  L('Tira por esa calle.','Vai por aquela rua.','Tirar por = seguir por, na fala.'),
  L('La primera a la derecha.','A primeira à direita.','Ordinal + derecha.'),
  L('Está a un paso.','Fica pertinho.','A un paso = muito perto.'),
  L('Al final de la calle, a la izquierda.','No fim da rua, à esquerda.','Al final de = no fim de.')],
  quiz:Q('Como dizer “segue reto”?','Sigue todo recto.',['Sigue todo directo derecho.','Sigue recto todo derecha.','Sigue a la recta.'],'Todo recto = em frente.')},
 [V+'casa-a1-a7a630161a74']:{intro:'Casa na Espanha: piso (apartamento), compartir piso, el baño, la habitación.',lines:[
  L('Comparto piso con dos amigos.','Divido apartamento com dois amigos.','Piso = apartamento.'),
  L('¿Dónde está el baño?','Onde fica o banheiro?','Baño = banheiro.'),
  L('Mi habitación es pequeña.','Meu quarto é pequeno.','Habitación = quarto.','neutro'),
  L('Estoy en casa.','Estou em casa.','Sem artigo.')],
  quiz:Q('Na Espanha, “un piso” é:','um apartamento.',['um piso de chão apenas.','um andar de prédio só.','uma casa de campo.'],'Piso = apartamento (e também andar).')},
 [V+'transporte-a1-fa17501fb1bd']:{intro:'Transporte na Espanha: coger el metro, ir en bus, ir andando.',lines:[
  L('Cojo el metro todos los días.','Pego o metrô todo dia.','Coger = pegar (na Espanha).'),
  L('Voy en bus.','Vou de ônibus.','Ir en + transporte.'),
  L('Mejor vamos andando.','Melhor a gente ir a pé.','Ir andando = a pé.'),
  L('¿Dónde se coge el tren?','Onde se pega o trem?','Coger el tren.','neutro')],
  quiz:Q('Como dizer “vou de trem”?','Voy en tren.',['Voy de tren.','Voy por tren.','Voy con el tren yo.'],'Ir en + meio de transporte (mas a pie).')},
 [V+'clima-a1-0521ec54f5b9']:{intro:'Falar do tempo: hace calor, hace un día buenísimo, está lloviendo, ¡qué frío!',lines:[
  L('Hace un día buenísimo.','Está um dia lindo.','Hace + clima.'),
  L('Está lloviendo.','Está chovendo.','Estar + gerúndio.'),
  L('¡Qué frío hace!','Que frio!','Exclamação.'),
  L('Hace mucho calor hoy.','Está muito calor hoje.','Hace calor.','neutro')],
  quiz:Q('Como dizer “está calor”?','Hace calor.',['Está calor.','Es calor.','Tiene calor el día.'],'Clima com hacer: hace calor, hace frío.')},
 [V+'fechas-a1-part-1-89e4417c2f14']:{intro:'Dias da semana sem artigo estranho: el lunes (na segunda), los lunes (às segundas).',lines:[
  L('Nos vemos el lunes.','A gente se vê na segunda.','El lunes = nesta segunda.'),
  L('Los viernes salgo con amigos.','Às sextas saio com amigos.','Los viernes = toda sexta.'),
  L('¿Qué día es hoy?','Que dia é hoje?','Pergunta básica.','neutro'),
  L('Hoy es miércoles.','Hoje é quarta.','Sem artigo depois de es.')],
  quiz:Q('Como dizer “às sextas eu jogo bola”?','Los viernes juego al fútbol.',['En viernes juego al fútbol.','A los viernes juego al fútbol.','Viernes juego fútbol los.'],'Hábito: los + dia da semana.')},
 [V+'fechas-a1-part-2-5ec0e028e2c3']:{intro:'Datas: ¿Cuándo es tu cumple?, el 22 de junio, en agosto.',lines:[
  L('¿Cuándo es tu cumple?','Quando é o seu aniversário?','Cumple = cumpleaños.','gíria'),
  L('Es el veintidós de junio.','É dia vinte e dois de junho.','El + número + de + mês.'),
  L('En agosto me voy de vacaciones.','Em agosto saio de férias.','En + mês.'),
  L('¡Feliz cumple!','Feliz aniversário!','Versão curta.','gíria')],
  quiz:Q('Como dizer “meu aniversário é dia 2 de maio”?','Mi cumple es el dos de mayo.',['Mi cumple es en dos de mayo.','Mi cumple es día dos mayo.','Mi cumple está el dos de mayo.'],'Data: el + número + de + mês.')},
 [V+'repaso-a1-ca2c79b69220']:{intro:'Frases de sobrevivência para o A1: no entiendo, ¿puedes repetir?, ¿cómo se dice…?',lines:[
  L('Perdona, no entiendo.','Desculpa, não entendi.','Perdona = desculpa.'),
  L('¿Cómo se escribe eso?','Como se escreve isso?','Pergunta útil para anotar.'),
  L('¿Cómo se dice “saudade” en español?','Como se diz “saudade” em espanhol?','Pergunta útil.','neutro'),
  L('Estoy aprendiendo español.','Estou aprendendo espanhol.','Para pedir paciência.')],
  quiz:Q('Como pedir para alguém falar mais devagar?','¿Puedes hablar más despacio?',['¿Puedes hablar más lento de voz?','¿Puedes hablar menos rápido mucho?','¿Hablas despacito más?'],'Despacio = devagar.')},
};
