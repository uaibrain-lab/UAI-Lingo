// Espanhol B2 (Espanha): fala natural nas 17 lições de vocabulário do B2.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const V='fl-es-es-vocabulary-';
export const NATURAL_ES_B2_VOCAB={
 [V+'sentimientos-b2-60c7a4a8c9f3']:{intro:'Sentimentos fortes na fala: me da mucha angustia, se me pone la piel de gallina, me indigna.',lines:[
  L('Me da mucha angustia pensarlo.','Me dá muita aflição pensar nisso.','Dar angustia funciona como gustar: me da angustia (me aflige).'),
  L('Se me pone la piel de gallina.','Fico arrepiado.','Ponerse la piel de gallina é ficar arrepiado de emoção ou medo.'),
  L('Me indigna que nadie haga nada.','Me revolta que ninguém faça nada.','Indignar que pede subjuntivo: me indigna que nadie haga nada.','neutro'),
  L('Me emocioné un montón en la boda.','Me emocionei muito no casamento.','Emocionarse é se emocionar; la boda = o casamento.','gíria')],
  quiz:Q('Como dizer “fiquei arrepiado com a música”?','Se me puso la piel de gallina con la canción.',['Me puse piel de pollo con la canción.','Me estremecí la piel con la canción.','Tuve la gallina en la piel con la canción.'],'Ponérsele a uno la piel de gallina é ficar arrepiado: se me puso.')},
 [V+'hip-tesis-b2-ff601e422192']:{intro:'Para supor sem certeza: me da que, me huele que, por lo visto, todo apunta a que.',lines:[
  L('Me da que no va a venir.','Tenho a impressão de que ele não vem.','Me da que… é “desconfio que, tenho a impressão”, bem coloquial.','gíria'),
  L('Me huele que hay algo raro.','Estou achando que tem algo estranho.','Oler, com me, é desconfiar: me huele que hay algo raro.'),
  L('Por lo visto, se han separado.','Pelo jeito, eles se separaram.','Por lo visto é “pelo jeito, pelo que se sabe”: não confirma.'),
  L('Todo apunta a que subirán los precios.','Tudo indica que os preços vão subir.','Todo apunta a que… é “tudo indica que”, com indicativo.','neutro')],
  quiz:Q('O que quer dizer “me da que va a llover”?','Tenho a impressão de que vai chover.',['Me deram chuva.','Vou dar a chuva.','Choveu em mim.'],'Me da que + indicativo é “tenho a impressão de que”, bem coloquial.')},
 [V+'h-bitos-b2-4b025db97130']:{intro:'Hábitos na conversa: tengo la costumbre de, suelo, me he enganchado a, he cogido el hábito.',lines:[
  L('Suelo correr por las mañanas.','Costumo correr de manhã.','Soler + infinitivo é costumar; por las mañanas = de manhã.'),
  L('Me he enganchado a esta serie.','Viciei nessa série.','Engancharse a é viciar em algo: me he enganchado a esta serie.','gíria'),
  L('Tengo la manía de dejarlo todo para el final.','Tenho mania de deixar tudo para o final.','Tener la manía de é ter a mania de fazer algo.'),
  L('Es una costumbre muy arraigada aquí.','É um costume muito enraizado aqui.','Arraigado é enraizado: una costumbre arraigada.','neutro')],
  quiz:Q('Como dizer “eu costumo jantar tarde”?','Suelo cenar tarde.',['Acostumbro cenar tarde siempre yo.','Costumbro cenar tarde.','Soy de cenar tardemente.'],'Soler + infinitivo é o jeito mais natural.')},
 [V+'cambios-b2-4f91aa431369']:{intro:'Mudanças: ha cambiado un montón, me he adaptado, ya no es lo que era, dar un giro.',lines:[
  L('El barrio ha cambiado un montón.','O bairro mudou muito.','Un montón no fim é “muito”, bem informal.'),
  L('Ya no es lo que era.','Não é mais o que era.','Ya no es lo que era expressa nostalgia: não é mais o que era.'),
  L('Mi vida ha dado un giro de 180 grados.','Minha vida deu uma volta de 180 graus.','Dar un giro de 180 grados é mudar completamente de rumo.','neutro'),
  L('Me ha costado adaptarme.','Foi difícil me adaptar.','Costarle a alguien + infinitivo é ser difícil: me ha costado adaptarme.')],
  quiz:Q('Como dizer “foi difícil me acostumar”?','Me ha costado acostumbrarme.',['Me ha cobrado acostumbrarme.','He costado acostumbrarme.','Me costó de acostumbrarme a.'],'Costar = ser difícil para alguém: me ha costado.')},
 [V+'ensayos-b2-739ffce72391']:{intro:'Falando sobre escrever trabalhos: tengo que entregar, me queda la conclusión, hacer un borrador.',lines:[
  L('Tengo que entregar el trabajo el lunes.','Tenho que entregar o trabalho na segunda.','Un trabajo, na universidade, é um trabalho acadêmico para entregar.'),
  L('Solo me queda la conclusión.','Só falta a conclusão.','Quedarle algo a alguien é faltar: solo me queda la conclusión.'),
  L('Primero hago un borrador.','Primeiro faço um rascunho.','Un borrador é um rascunho; también é o apagador do quadro.','neutro'),
  L('Me he enrollado demasiado en la introducción.','Me alonguei demais na introdução.','Enrollarse é se alongar demais, falando ou escrevendo.','gíria')],
  quiz:Q('Como dizer “só falta revisar”?','Solo me queda revisarlo.',['Solo me falta de revisarlo.','Solo me resta que revisarlo.','Solo quedo revisarlo.'],'Quedarle algo a alguien é faltar: solo me queda revisarlo.')},
 [V+'acad-mico-b2-b7e0401f36dc']:{intro:'Na universidade: el TFG (trabalho de conclusão), citar fuentes, el tutor, la bibliografía.',lines:[
  L('Estoy liado con el TFG.','Estou enrolado com o TCC.','TFG = Trabajo de Fin de Grado; liado = ocupado.','gíria'),
  L('Mi tutora me ha pedido más fuentes.','Minha orientadora pediu mais fontes.','Tutor, tutora é o orientador de um trabalho acadêmico.'),
  L('Hay que citar bien la bibliografía.','Tem que citar direito a bibliografia.','Citar la bibliografía é referenciar as fontes do trabalho.','neutro'),
  L('La metodología todavía no está clara.','A metodologia ainda não está clara.','Todavía no é “ainda não”: todavía no está clara.','neutro')],
  quiz:Q('O que é o TFG na Espanha?','O trabalho de conclusão de curso.',['A prova de admissão.','A bolsa de estudos.','O diploma do ensino médio.'],'TFG = Trabajo de Fin de Grado, como o TCC.')},
 [V+'modismos-b2-11d4d332be79']:{intro:'Modismos que dizem muito sobre pessoas: ponerse las pilas, no tener pelos en la lengua, estar en las nubes.',lines:[
  L('Ponte las pilas, que el examen es mañana.','Se liga, que a prova é amanhã.','Ponerse las pilas = acordar para a vida.','gíria'),
  L('Mi abuela no tiene pelos en la lengua.','Minha avó não tem papas na língua.','No tener pelos en la lengua é não ter papas na língua.'),
  L('Perdona, estaba en las nubes.','Desculpa, eu estava no mundo da lua.','Estar en las nubes é estar no mundo da lua, distraído.'),
  L('Las entradas cuestan un ojo de la cara.','Os ingressos custam os olhos da cara.','Costar un ojo de la cara é custar os olhos da cara.')],
  quiz:Q('Como dizer “se liga, você precisa estudar”?','Ponte las pilas, tienes que estudiar.',['Ponte las baterías, tienes que estudiar.','Lígate, tienes que estudiar.','Pon las pilas a ti, tienes que estudiar.'],'Ponerse las pilas é se ligar, tomar jeito: ponte las pilas.')},
 [V+'cultura-b2-4f53ed01ab72']:{intro:'Cultura do dia a dia na Espanha: ir de tapas, las fiestas del pueblo, la sobremesa, el puente.',lines:[
  L('¿Vamos de tapas esta noche?','Vamos sair para petiscar hoje à noite?','Ir de tapas é rodar bares comendo petiscos, um costume espanhol.'),
  L('En agosto son las fiestas del pueblo.','Em agosto tem a festa da cidadezinha.','Las fiestas del pueblo são a festa anual de cada cidade, quase sempre no verão.'),
  L('Nos quedamos de sobremesa hasta las seis.','Ficamos conversando à mesa até as seis.','Sobremesa = conversa depois da refeição (não é doce!).'),
  L('Este puente me voy a la playa.','Neste feriadão vou para a praia.','Un puente é um feriado emendado com o fim de semana.')],
  quiz:Q('Na Espanha, “la sobremesa” é:','a conversa à mesa depois da refeição.',['a sobremesa doce.','a toalha de mesa.','a mesa do restaurante.'],'La sobremesa é a conversa depois da refeição; a sobremesa doce é el postre.')},
 [V+'modismos-expresiones-b2-part-fa6226891a06']:{intro:'Mais modismos: tomar el pelo, dar en el clavo, no pegar ojo, ser la leche.',lines:[
  L('¿Me estás tomando el pelo?','Você está tirando uma com a minha cara?','Tomar el pelo é tirar uma com a cara de alguém, zoar.','gíria'),
  L('Has dado en el clavo.','Você acertou em cheio.','Dar en el clavo é acertar em cheio, achar a resposta certa.'),
  L('No he pegado ojo en toda la noche.','Não preguei o olho a noite toda.','No pegar ojo é não pregar o olho, igual ao português.'),
  L('Este sitio es la leche.','Esse lugar é demais.','Ser la leche = incrível (ou terrível, pelo tom).','gíria')],
  quiz:Q('O que quer dizer “me estás tomando el pelo”?','Você está tirando uma com a minha cara.',['Você está cortando meu cabelo.','Você está me ajudando.','Você está me roubando.'],'Tomar el pelo = brincar com alguém, enganar de brincadeira.')},
 [V+'modismos-expresiones-b2-part-e8561f060953']:{intro:'Expressões de trabalho e conversa: irse por las ramas, dar por sentado, tener en cuenta, llevar a cabo.',lines:[
  L('No te vayas por las ramas.','Não enrola, vai direto ao ponto.','Irse por las ramas é enrolar, fugir do assunto.'),
  L('Lo di por sentado.','Eu dei como certo.','Dar por sentado é dar como certo, presumir sem confirmar.'),
  L('Tenlo en cuenta para la próxima.','Leva isso em conta da próxima vez.','Tener en cuenta é levar em conta; tenlo = tem isso.'),
  L('El proyecto se llevó a cabo en un año.','O projeto foi realizado em um ano.','Llevar a cabo é realizar, executar um projeto.','neutro')],
  quiz:Q('Como dizer “não enrola, vai direto ao ponto”?','No te vayas por las ramas.',['No te enrolles por los árboles.','No vayas a las ramas.','No te pongas las ramas.'],'Irse por las ramas é enrolar, fugir do assunto: no te vayas por las ramas.')},
 [V+'debates-b2-603bec7dd2e0']:{intro:'Debate de verdade: eso es un argumento muy flojo, me parece sesgado, no me convence.',lines:[
  L('Ese argumento es muy flojo.','Esse argumento é muito fraco.','Flojo é fraco, sem força: un argumento flojo.'),
  L('El estudio está bastante sesgado.','O estudo é bem enviesado.','Sesgado é enviesado, com viés: un estudio sesgado.','neutro'),
  L('No me convence nada.','Não me convence nem um pouco.','Nada depois do verbo intensifica: no me convence nada.'),
  L('¿Y eso de dónde lo sacas?','E de onde você tirou isso?','Sacar algo de é tirar de algum lugar: pede a fonte com informalidade.')],
  quiz:Q('Como dizer “esse argumento é fraco”?','Ese argumento es muy flojo.',['Ese argumento es muy débil de fuerza.','Ese argumento está muy cansado.','Ese argumento es muy suelto.'],'Flojo é fraco, sem força: un argumento flojo.')},
 [V+'temas-sociales-b2-c15b2cb26be1']:{intro:'Temas sociais na conversa: la brecha, llegar a fin de mes, concienciar, el alquiler por las nubes.',lines:[
  L('Mucha gente no llega a fin de mes.','Muita gente não consegue chegar ao fim do mês.','Llegar a fin de mes = o dinheiro durar até o fim do mês.'),
  L('Los alquileres están por las nubes.','Os aluguéis estão caríssimos.','Estar por las nubes é estar nas alturas, caríssimo.','gíria'),
  L('Hay que concienciar a los jóvenes.','É preciso conscientizar os jovens.','Concienciar é conscientizar; na América Latina se diz concientizar.','neutro'),
  L('La brecha digital sigue ahí.','A exclusão digital continua aí.','La brecha digital é a desigualdade no acesso à tecnologia.','neutro')],
  quiz:Q('O que quer dizer “no llego a fin de mes”?','O dinheiro não dura até o fim do mês.',['Não chego no fim do mês de férias.','O mês está longo demais.','Não consigo esperar o próximo mês.'],'Llegar a fin de mes = conseguir pagar as contas do mês.')},
 [V+'literatura-b2-3aefc234875b']:{intro:'Para comentar um livro: me lo he leído de un tirón, el final me ha dejado loco, no me enganchó.',lines:[
  L('Me lo leí de un tirón.','Li de uma vez só.','De un tirón é de uma vez só, sem parar: me lo leí de un tirón.'),
  L('El final me dejó loco.','O final me deixou de queixo caído.','Dejar loco a alguien é surpreender muito, deixar de queixo caído.','gíria'),
  L('No me enganchó la historia.','A história não me prendeu.','Enganchar é prender a atenção: no me enganchó.'),
  L('El protagonista me cae fatal.','Não suporto o protagonista.','Caerle fatal a alguien é ser muito antipático para a pessoa.','gíria')],
  quiz:Q('Como dizer “li o livro de uma vez só”?','Me leí el libro de un tirón.',['Me leí el libro de un golpe solo.','Leí el libro en una vez.','Me leí el libro de una tirada sola.'],'De un tirón é de uma vez, sem parar: me leí el libro de un tirón.')},
 [V+'lectura-b2-3661648cfd5d']:{intro:'Ler e entender: leer entre líneas, pillar la indirecta, echar un vistazo, hacer una reseña.',lines:[
  L('Hay que leer entre líneas.','Tem que ler nas entrelinhas.','Leer entre líneas é ler nas entrelinhas, igual ao português.','neutro'),
  L('¿No has pillado la indirecta?','Você não pegou a indireta?','Pillar la indirecta é pegar a indireta, entender a insinuação.','gíria'),
  L('Échale un vistazo y me dices.','Dá uma olhada e me fala.','Echar un vistazo é dar uma olhada; me dices = me fala.'),
  L('He escrito una reseña del libro.','Escrevi uma resenha do livro.','Una reseña é uma resenha, uma crítica curta de um livro.','neutro')],
  quiz:Q('Como dizer “dá uma olhada nisso”?','Échale un vistazo a esto.',['Dale una mirada a esto tuya.','Echa un visto a esto.','Mira un vistazo de esto.'],'Echar un vistazo é dar uma olhada; échale é o imperativo com le.')},
 [V+'noticias-b2-8eaa33b99dca']:{intro:'O mundo da imprensa: dar la primicia, salir en la tele, el corresponsal, contrastar la información.',lines:[
  L('Ese periódico dio la primicia.','Esse jornal deu o furo.','La primicia é o furo jornalístico, a notícia dada primeiro.','neutro'),
  L('Hay que contrastar la información.','É preciso checar a informação.','Contrastar la información é conferir em outras fontes.','neutro'),
  L('Salió en la tele anoche.','Saiu na TV ontem à noite.','Salir en la tele é aparecer na TV; la tele = a televisão.'),
  L('Es una noticia de pega.','É uma notícia falsa.','De pega é falso, de mentira: una noticia de pega.','gíria')],
  quiz:Q('O que é “una primicia”?','Um furo jornalístico.',['Uma prima jornalista.','A primeira página.','Um primeiro rascunho.'],'Primicia = notícia dada em primeira mão.')},
 [V+'actualidad-b2-bb404474a52e']:{intro:'Comentando a atualidade: está de moda, está en auge, hay mucha polémica, es tendencia.',lines:[
  L('Ahora está muy de moda.','Agora está muito na moda.','Estar de moda é estar na moda; pasado de moda = fora de moda.'),
  L('Hay mucha polémica con eso.','Tem muita polêmica com isso.','Polémica, na Espanha, leva acento no e: polémica.'),
  L('El turismo rural está en auge.','O turismo rural está em alta.','Estar en auge é estar em alta, crescendo.','neutro'),
  L('Es trending en todas las redes.','Está bombando em todas as redes.','Trending é anglicismo comum para algo em alta nas redes.','gíria')],
  quiz:Q('Como dizer “isso está em alta”?','Eso está en auge.',['Eso está en alto.','Eso está de alta.','Eso está en altura.'],'Estar en auge é estar em alta, em pleno crescimento.')},
 [V+'repaso-b2-549f22f73d0a']:{intro:'Para falar do próprio nível: me expreso con soltura, se me escapan los matices, ya me apaño.',lines:[
  L('Ya me apaño bastante bien.','Já me viro bastante bem.','Apañarse é se virar: ya me apaño bastante bien.','gíria'),
  L('Todavía se me escapan algunos matices.','Ainda me escapam alguns detalhes.','Un matiz é uma nuance; escaparse, com se me, é escapar a alguém.'),
  L('Hablo con bastante soltura.','Falo com bastante desenvoltura.','La soltura é a desenvoltura, a facilidade para falar.','neutro'),
  L('Me falta vocabulario técnico.','Me falta vocabulário técnico.','Faltar funciona como gustar: me falta vocabulario (me falta vocabulário).','neutro')],
  quiz:Q('Como dizer “já me viro bem em espanhol”?','Ya me apaño bien en español.',['Ya me apaño bueno en español.','Ya me viro bien en español.','Ya apaño bien al español.'],'Apañarse é se virar, dar conta: ya me apaño bien en español.')},
};
