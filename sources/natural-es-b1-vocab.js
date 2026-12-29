// Espanhol B1 (Espanha): fala natural nas 15 lições de vocabulário do B1.
// Cada tema mostra como as palavras da lição aparecem na conversa de verdade.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const V='fl-es-es-vocabulary-';
export const NATURAL_ES_B1_VOCAB={
 [V+'emociones-b1-4593996ec846']:{intro:'Na fala, as emoções vêm mais em expressões do que em substantivos: me da rabia, estoy de bajón, qué ilusión.',lines:[
  L('¡Qué ilusión me hace verte!','Que alegria te ver!','Ilusión = alegria, empolgação (não é ilusão).'),
  L('Me da mucha rabia que mientan.','Me dá muita raiva que mintam.','Dar rabia funciona como gustar e pede subjuntivo: me da rabia que mientan.'),
  L('Estoy un poco de bajón.','Estou meio pra baixo.','Estar de bajón é estar pra baixo, desanimado.','gíria'),
  L('Me muero de miedo con esas pelis.','Morro de medo com esses filmes.','Morirse de miedo exagera o medo; pelis = filmes.')],
  quiz:Q('O que significa “me hace mucha ilusión” na Espanha?','Estou muito empolgado com isso.',['Isso é uma grande ilusão.','Isso me engana muito.','Estou muito confuso com isso.'],'Ilusión é falso amigo: na Espanha, quer dizer empolgação.')},
 [V+'deseos-b1-31975e8562cf']:{intro:'Desejos no dia a dia: tengo ganas de, me muero por, mi sueño es… Anhelar é bem mais formal.',lines:[
  L('Tengo muchas ganas de verte.','Estou com muita vontade de te ver.','Tener ganas de + infinitivo é estar com vontade de: tengo ganas de verte.'),
  L('Me muero por un café.','Estou morrendo por um café.','Morirse por algo exagera a vontade: me muero por un café.'),
  L('Mi sueño es vivir en la playa.','Meu sonho é morar na praia.','Un sueño é um sonho e também o sono: tengo sueño = estou com sono.','neutro'),
  L('Estoy deseando que llegue el viernes.','Não vejo a hora de chegar sexta.','Estar deseando que + subjuntivo é “não vejo a hora de”.')],
  quiz:Q('Como dizer “não vejo a hora das férias”?','Estoy deseando que lleguen las vacaciones.',['Estoy anhelando las vacaciones llegar.','Deseo que llegan las vacaciones.','No veo la hora de las vacaciones.'],'Estar deseando que + subjuntivo é o jeito espanhol.')},
 [V+'trabajo-b1-bbb11129cd79']:{intro:'No trabalho real: el curro, currar, el jefe, estar a tope, echar horas.',lines:[
  L('Mañana tengo una reunión a primera hora.','Amanhã tenho uma reunião logo cedo.','A primera hora é logo cedo, no começo do expediente.','neutro'),
  L('Estoy a tope de curro.','Estou cheio de trabalho.','A tope é no limite; curro é trabalho: estou cheio de trabalho.','gíria'),
  L('Echo muchas horas en la oficina.','Passo muitas horas no escritório.','Echar horas é trabalhar muitas horas: echo muchas horas.'),
  L('Tengo jornada intensiva en verano.','No verão eu faço expediente corrido.','Jornada intensiva = turno sem pausa, até cedo.')],
  quiz:Q('O que quer dizer “estoy a tope de curro”?','Estou cheio de trabalho.',['Estou no topo da empresa.','Estou sem trabalho.','Estou cansado do curso.'],'A tope é no máximo e curro é trabalho: estoy a tope de curro.')},
 [V+'estudios-b1-2705d7521790']:{intro:'Na faculdade espanhola: hacer la carrera, aprobar, suspender, la asignatura, estar de exámenes.',lines:[
  L('Estoy en tercero de carrera.','Estou no terceiro ano da faculdade.','La carrera é o curso superior; en tercero = no terceiro ano.'),
  L('He suspendido Estadística.','Reprovei em Estatística.','Suspender é reprovar numa matéria; aprobar é passar.'),
  L('Estoy de exámenes, no puedo quedar.','Estou em época de provas, não posso sair.','Estar de exámenes é estar em época de provas; quedar = sair com alguém.'),
  L('Me han dado la beca.','Consegui a bolsa.','Una beca é uma bolsa de estudos: me han dado la beca.','neutro')],
  quiz:Q('Na Espanha, “he suspendido el examen” quer dizer:','Fui reprovado na prova.',['A prova foi adiada.','Eu cancelei a prova.','Passei raspando na prova.'],'Suspender, numa prova, é reprovar; aprobar é passar.')},
 [V+'experiencias-b1-4fea17903fd4']:{intro:'Para contar experiências: me pasó una cosa, fue una pasada, nunca lo olvidaré.',lines:[
  L('Fue una pasada.','Foi incrível.','Una pasada é algo espetacular: fue una pasada (foi incrível).','gíria'),
  L('Te voy a contar una anécdota.','Vou te contar uma história.','Una anécdota é um caso curioso que aconteceu de verdade.','neutro'),
  L('Es un recuerdo que tengo grabado.','É uma lembrança que ficou gravada.','Tener algo grabado é lembrar com nitidez: tengo grabado.'),
  L('Fue una etapa muy bonita.','Foi uma fase muito bonita.','Una etapa é uma fase da vida: fue una etapa muy bonita.')],
  quiz:Q('Se um espanhol diz “el concierto fue una pasada”, ele quer dizer que:','O show foi incrível.',['O show já passou.','O show foi cancelado.','O show foi chato.'],'Ser una pasada é ser algo fantástico, incrível.')},
 [V+'logros-b1-c5705cdf6a86']:{intro:'Para comemorar conquistas: lo he conseguido, ha merecido la pena, ¡enhorabuena!',lines:[
  L('¡Lo he conseguido!','Consegui!','Conseguir é alcançar algo com esforço: ¡lo he conseguido! (consegui!).'),
  L('Ha merecido la pena el esfuerzo.','O esforço valeu a pena.','Merecer la pena é valer a pena: ha merecido la pena.','neutro'),
  L('¡Enhorabuena, te lo has currado!','Parabéns, você batalhou por isso!','Currárselo é se esforçar muito por algo; enhorabuena = parabéns.','gíria'),
  L('Está triunfando con su grupo.','Ele está fazendo sucesso com a banda.','Triunfar é fazer sucesso; un grupo, aqui, é uma banda.')],
  quiz:Q('Como dar parabéns por uma conquista na Espanha?','¡Enhorabuena!',['¡Felicidades por cumpleaños!','¡Buena suerte!','¡Que aproveche!'],'Enhorabuena é para conquistas; felicidades, para aniversário e datas.')},
 [V+'noticias-b1-d6bf922c5fa8']:{intro:'Falando de notícias: ¿has visto lo de…?, sale en las noticias, es noticia.',lines:[
  L('¿Has visto lo de las elecciones?','Você viu aquela história das eleições?','Lo de + nome é “aquele assunto de”: lo de las elecciones.'),
  L('Ha salido en todos los periódicos.','Saiu em todos os jornais.','Salir en é aparecer em: ha salido en todos los periódicos.'),
  L('Solo leo los titulares.','Só leio as manchetes.','Los titulares são as manchetes de um jornal.','neutro'),
  L('Eso es un bulo.','Isso é fake news.','Un bulo é um boato, uma notícia falsa espalhada.','gíria')],
  quiz:Q('O que é un bulo?','Uma notícia falsa.',['Um jornal diário.','Uma entrevista longa.','Uma manchete de capa.'],'Un bulo é um boato, uma notícia falsa (fake news).')},
 [V+'sociedad-b1-0cb43ae33d70']:{intro:'Temas sociais na conversa: tener derecho a, la convivencia, los vecinos, protestar.',lines:[
  L('Tienes derecho a reclamar.','Você tem direito de reclamar.','Tener derecho a + infinitivo é ter direito de: tienes derecho a reclamar.','neutro'),
  L('La convivencia con los vecinos es complicada.','A convivência com os vizinhos é complicada.','La convivencia é a convivência, o dia a dia com outras pessoas.'),
  L('Hay una mani el sábado.','Tem uma manifestação no sábado.','Mani é a forma curta de manifestación, um protesto na rua.','gíria'),
  L('Es nuestro deber votar.','É nosso dever votar.','El deber é o dever; deber + infinitivo também é “dever fazer”.','neutro')],
  quiz:Q('O que é “una mani”?','Uma manifestação.',['Uma manicure.','Um trabalho manual.','Um mercado de rua.'],'Mani é a forma curta e informal de manifestación, o protesto.')},
 [V+'descripciones-b1-0128e03f01b5']:{intro:'Para descrever pessoas como se fala: tiene pinta de, se parece a, es clavado a.',lines:[
  L('Tiene pinta de ser simpático.','Ele tem cara de ser simpático.','Tener pinta de é parecer, ter cara de: tiene pinta de ser simpático.'),
  L('Eres clavado a tu padre.','Você é a cara do seu pai.','Ser clavado a alguien é ser idêntico a alguém: a cara do pai.','gíria'),
  L('Es de complexión delgada.','Tem porte magro.','La complexión é o porte físico: de complexión delgada (magro).','neutro'),
  L('Tiene un aire a tu prima.','Lembra um pouco a sua prima.','Tener un aire a alguien é lembrar alguém fisicamente.')],
  quiz:Q('Como dizer “você é a cara da sua mãe”?','Eres clavada a tu madre.',['Eres la cara de tu madre.','Tienes cara a tu madre.','Eres pintada de tu madre.'],'Ser clavado ou clavada a alguien é ser idêntico: eres clavada a tu madre.')},
 [V+'gente-b1-d3708f948055']:{intro:'As pessoas ao redor: el colega, mi pareja, un conocido, el vecino del quinto. Tío e tía viram “cara” na gíria.',lines:[
  L('Es un conocido del trabajo.','É um conhecido do trabalho.','Conocido = alguém que você conhece pouco.','neutro'),
  L('Mi pareja es de Valencia.','Meu namorado é de Valência.','Pareja serve para namorado, namorada ou cônjuge.'),
  L('Tío, ¿qué haces aquí?','Cara, o que você está fazendo aqui?','Tío, tía é “cara, mano” na gíria da Espanha, entre amigos.','gíria'),
  L('Me llevo genial con mis compañeros de piso.','Me dou superbem com quem divide o apê comigo.','Llevarse genial con é se dar superbem com alguém.')],
  quiz:Q('Na gíria espanhola, “tía, ¡qué fuerte!” começa chamando a pessoa de:','amiga, mulher (como “mina” ou “miga”).',['tia, irmã da mãe.','chefe.','vizinha.'],'Tío e tía são vocativos informais muito comuns na Espanha.')},
 [V+'viajes-b1-fd0294785e57']:{intro:'Viagem na prática: hacer la maleta, el alojamiento, perder el vuelo, ir de mochilero.',lines:[
  L('Todavía no he hecho la maleta.','Ainda não fiz a mala.','Hacer la maleta é arrumar a mala; todavía no = ainda não.'),
  L('¿Ya tienes alojamiento?','Você já tem onde ficar?','El alojamiento é a hospedagem, onde você vai ficar.','neutro'),
  L('Casi pierdo el vuelo.','Quase perdi o voo.','Presente para contar algo passado, bem comum.'),
  L('Nos fuimos de mochileros por Portugal.','Fomos de mochilão por Portugal.','Ir de mochilero é viajar de mochilão, gastando pouco.')],
  quiz:Q('Como dizer “tenho que arrumar a mala”?','Tengo que hacer la maleta.',['Tengo que arreglar la valija.','Tengo que poner la maleta.','Tengo que armar el equipaje mío.'],'Arrumar a mala, na Espanha, é hacer la maleta.')},
 [V+'situaciones-b1-e9137d7fccf1']:{intro:'Situações do dia a dia: qué casualidad, me viene fatal, ¿estás disponible?, lo próximo.',lines:[
  L('¡Qué casualidad verte aquí!','Que coincidência te ver aqui!','Una casualidad é uma coincidência, não um acaso de “casual”.'),
  L('El martes me viene fatal.','Terça não dá nada certo para mim.','Venir bien/mal = ser conveniente ou não.'),
  L('¿Te viene bien a las cinco?','Às cinco fica bom para você?','¿Te viene bien…? pergunta se o horário convém: fica bom para você?','neutro'),
  L('El DNI es imprescindible.','O documento é indispensável.','El DNI é a carteira de identidade espanhola; imprescindible = indispensável.','neutro')],
  quiz:Q('Como perguntar se um horário é bom para alguém?','¿Te viene bien el jueves?',['¿Te vienes bien el jueves?','¿Te queda bueno el jueves?','¿Te está bien el jueves?'],'Venirle bien a alguien é ser conveniente: ¿te viene bien el jueves?')},
 [V+'opiniones-b1-ef6bef852138']:{intro:'Para opinar sem soar livro: a mí me parece que, yo lo veo así, para mí que…',lines:[
  L('A mí me parece que exageras.','Eu acho que você está exagerando.','A mí me parece que… dá uma opinião: eu acho que…'),
  L('Yo lo veo de otra manera.','Eu vejo de outro jeito.','Yo lo veo de otra manera discorda com educação: eu vejo diferente.','neutro'),
  L('Para mí que no viene.','Pra mim, ele não vem.','Para mí que… é “aposto que, eu acho que”, bem coloquial.','gíria'),
  L('Desde mi punto de vista, es injusto.','Do meu ponto de vista, é injusto.','Desde mi punto de vista é uma forma mais formal de dar opinião.','neutro')],
  quiz:Q('Qual destas é a forma mais coloquial de opinar?','Para mí que va a llover.',['En mi opinión personal propia, lloverá.','Considero que lloverá próximamente.','Desde mi criterio, llueve.'],'Para mí que… é o jeito coloquial de opinar: pra mim, vai chover.')},
 [V+'debates-b1-df6df07ff859']:{intro:'Num debate: vale, pero…, ahí te doy la razón, eso no tiene nada que ver, déjame terminar.',lines:[
  L('Vale, pero eso no tiene nada que ver.','Tá, mas isso não tem nada a ver.','No tener nada que ver é não ter nada a ver; vale = tá.'),
  L('Ahí te doy la razón.','Nisso eu concordo com você.','Dar la razón a alguien é concordar com a pessoa num ponto.'),
  L('Déjame terminar, porfa.','Me deixa terminar, por favor.','Déjame + infinitivo pede espaço: me deixa terminar. Porfa = por favor.','gíria'),
  L('¿En qué te basas?','Você está se baseando em quê?','Basarse en é basear-se em: ¿en qué te basas? pede argumentos.','neutro')],
  quiz:Q('Como dizer “nisso você tem razão”?','En eso te doy la razón.',['En eso tienes la razón mía.','En eso te tengo razón.','En eso me das razón tú.'],'Dar la razón a alguien é concordar: en eso te doy la razón.')},
 [V+'repaso-b1-e6f1e3926d87']:{intro:'Para falar do próprio espanhol: me defiendo, me cuesta, lo pillo, ¿me lo repites?',lines:[
  L('Me defiendo en español.','Eu me viro em espanhol.','Defenderse en un idioma é se virar nele, sem fluência total.'),
  L('Me cuesta entender a los andaluces.','Tenho dificuldade de entender os andaluzes.','Costarle a alguien é ser difícil: me cuesta entender.'),
  L('Ahora lo pillo.','Agora entendi.','Pillar é entender, sacar: ahora lo pillo (agora entendi).','gíria'),
  L('¿Me lo repites más despacio?','Pode repetir mais devagar?','¿Me lo repites más despacio? é o pedido mais útil de quem aprende.','neutro')],
  quiz:Q('Como dizer “eu me viro no espanhol”?','Me defiendo en español.',['Me viro en español.','Me giro en español.','Me volteo con el español.'],'Defenderse en un idioma é se virar bem nele: me defiendo.')},
};
