// Espanhol B2 (Espanha): fala natural nas 17 lições de vocabulário do B2.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const V='fl-es-es-vocabulary-';
export const NATURAL_ES_B2_VOCAB={
 [V+'sentimientos-b2-60c7a4a8c9f3']:{intro:'Sentimentos fortes na fala: me da mucha angustia, se me pone la piel de gallina, me indigna.',lines:[
  L('Me da mucha angustia pensarlo.','Me dá muita aflição pensar nisso.','Dar angustia = afligir.'),
  L('Se me pone la piel de gallina.','Fico arrepiado.','Piel de gallina = arrepio.'),
  L('Me indigna que nadie haga nada.','Me revolta que ninguém faça nada.','Indignar + que + subjuntivo.','neutro'),
  L('Me emocioné un montón en la boda.','Me emocionei muito no casamento.','Un montón = muito.','gíria')],
  quiz:Q('Como dizer “fiquei arrepiado com a música”?','Se me puso la piel de gallina con la canción.',['Me puse piel de pollo con la canción.','Me estremecí la piel con la canción.','Tuve la gallina en la piel con la canción.'],'Ponerse la piel de gallina = arrepiar.')},
 [V+'hip-tesis-b2-ff601e422192']:{intro:'Para supor sem certeza: me da que, me huele que, por lo visto, todo apunta a que.',lines:[
  L('Me da que no va a venir.','Tenho a impressão de que ele não vem.','Me da que = desconfio que.','gíria'),
  L('Me huele que hay algo raro.','Estou achando que tem algo estranho.','Oler = desconfiar.'),
  L('Por lo visto, se han separado.','Pelo jeito, eles se separaram.','Por lo visto = pelo que se sabe.'),
  L('Todo apunta a que subirán los precios.','Tudo indica que os preços vão subir.','Apuntar a = indicar.','neutro')],
  quiz:Q('O que quer dizer “me da que va a llover”?','Tenho a impressão de que vai chover.',['Me deram chuva.','Vou dar a chuva.','Choveu em mim.'],'Me da que = desconfio, acho que.')},
 [V+'h-bitos-b2-4b025db97130']:{intro:'Hábitos na conversa: tengo la costumbre de, suelo, me he enganchado a, he cogido el hábito.',lines:[
  L('Suelo correr por las mañanas.','Costumo correr de manhã.','Soler + infinitivo = costumar.'),
  L('Me he enganchado a esta serie.','Viciei nessa série.','Engancharse = viciar.','gíria'),
  L('Tengo la manía de dejarlo todo para el final.','Tenho mania de deixar tudo para o final.','Manía = mania.'),
  L('Es una costumbre muy arraigada aquí.','É um costume muito enraizado aqui.','Arraigado = enraizado.','neutro')],
  quiz:Q('Como dizer “eu costumo jantar tarde”?','Suelo cenar tarde.',['Acostumbro cenar tarde siempre yo.','Costumbro cenar tarde.','Soy de cenar tardemente.'],'Soler + infinitivo é o jeito mais natural.')},
 [V+'cambios-b2-4f91aa431369']:{intro:'Mudanças: ha cambiado un montón, me he adaptado, ya no es lo que era, dar un giro.',lines:[
  L('El barrio ha cambiado un montón.','O bairro mudou muito.','Un montón = muito.'),
  L('Ya no es lo que era.','Não é mais o que era.','Nostalgia típica.'),
  L('Mi vida ha dado un giro de 180 grados.','Minha vida deu uma volta de 180 graus.','Dar un giro = mudar de rumo.','neutro'),
  L('Me ha costado adaptarme.','Foi difícil me adaptar.','Costar + infinitivo = ser difícil.')],
  quiz:Q('Como dizer “foi difícil me acostumar”?','Me ha costado acostumbrarme.',['Me ha cobrado acostumbrarme.','He costado acostumbrarme.','Me costó de acostumbrarme a.'],'Costar = ser difícil para alguém: me ha costado.')},
 [V+'ensayos-b2-739ffce72391']:{intro:'Falando sobre escrever trabalhos: tengo que entregar, me queda la conclusión, hacer un borrador.',lines:[
  L('Tengo que entregar el trabajo el lunes.','Tenho que entregar o trabalho na segunda.','Trabajo = trabalho acadêmico.'),
  L('Solo me queda la conclusión.','Só falta a conclusão.','Quedar = faltar.'),
  L('Primero hago un borrador.','Primeiro faço um rascunho.','Borrador = rascunho.','neutro'),
  L('Me he enrollado demasiado en la introducción.','Me alonguei demais na introdução.','Enrollarse = falar ou escrever demais.','gíria')],
  quiz:Q('Como dizer “só falta revisar”?','Solo me queda revisarlo.',['Solo me falta de revisarlo.','Solo me resta que revisarlo.','Solo quedo revisarlo.'],'Quedar = faltar: me queda…')},
 [V+'acad-mico-b2-b7e0401f36dc']:{intro:'Na universidade: el TFG (trabalho de conclusão), citar fuentes, el tutor, la bibliografía.',lines:[
  L('Estoy liado con el TFG.','Estou enrolado com o TCC.','TFG = Trabajo de Fin de Grado; liado = ocupado.','gíria'),
  L('Mi tutora me ha pedido más fuentes.','Minha orientadora pediu mais fontes.','Tutor = orientador.'),
  L('Hay que citar bien la bibliografía.','Tem que citar direito a bibliografia.','Hay que = é preciso.','neutro'),
  L('La metodología todavía no está clara.','A metodologia ainda não está clara.','Todavía = ainda.','neutro')],
  quiz:Q('O que é o TFG na Espanha?','O trabalho de conclusão de curso.',['A prova de admissão.','A bolsa de estudos.','O diploma do ensino médio.'],'TFG = Trabajo de Fin de Grado, como o TCC.')},
 [V+'modismos-b2-11d4d332be79']:{intro:'Modismos que dizem muito sobre pessoas: ponerse las pilas, no tener pelos en la lengua, estar en las nubes.',lines:[
  L('Ponte las pilas, que el examen es mañana.','Se liga, que a prova é amanhã.','Ponerse las pilas = acordar para a vida.','gíria'),
  L('Mi abuela no tiene pelos en la lengua.','Minha avó não tem papas na língua.','Fala tudo o que pensa.'),
  L('Perdona, estaba en las nubes.','Desculpa, eu estava no mundo da lua.','Estar en las nubes = distraído.'),
  L('Las entradas cuestan un ojo de la cara.','Os ingressos custam os olhos da cara.','Igual ao português.')],
  quiz:Q('Como dizer “se liga, você precisa estudar”?','Ponte las pilas, tienes que estudiar.',['Ponte las baterías, tienes que estudiar.','Lígate, tienes que estudiar.','Pon las pilas a ti, tienes que estudiar.'],'Ponerse las pilas = tomar jeito.')},
 [V+'cultura-b2-4f53ed01ab72']:{intro:'Cultura do dia a dia na Espanha: ir de tapas, las fiestas del pueblo, la sobremesa, el puente.',lines:[
  L('¿Vamos de tapas esta noche?','Vamos sair para petiscar hoje à noite?','Ir de tapas = rodar bares petiscando.'),
  L('En agosto son las fiestas del pueblo.','Em agosto tem a festa da cidadezinha.','Fiestas del pueblo = festa local.'),
  L('Nos quedamos de sobremesa hasta las seis.','Ficamos conversando à mesa até as seis.','Sobremesa = conversa depois da refeição (não é doce!).'),
  L('Este puente me voy a la playa.','Neste feriadão vou para a praia.','Puente = feriado emendado.')],
  quiz:Q('Na Espanha, “la sobremesa” é:','a conversa à mesa depois da refeição.',['a sobremesa doce.','a toalha de mesa.','a mesa do restaurante.'],'Falso amigo: o doce é el postre.')},
 [V+'modismos-expresiones-b2-part-fa6226891a06']:{intro:'Mais modismos: tomar el pelo, dar en el clavo, no pegar ojo, ser la leche.',lines:[
  L('¿Me estás tomando el pelo?','Você está tirando uma com a minha cara?','Tomar el pelo = zoar.','gíria'),
  L('Has dado en el clavo.','Você acertou em cheio.','Dar en el clavo = acertar.'),
  L('No he pegado ojo en toda la noche.','Não preguei o olho a noite toda.','Igual ao português.'),
  L('Este sitio es la leche.','Esse lugar é demais.','Ser la leche = incrível (ou terrível, pelo tom).','gíria')],
  quiz:Q('O que quer dizer “me estás tomando el pelo”?','Você está tirando uma com a minha cara.',['Você está cortando meu cabelo.','Você está me ajudando.','Você está me roubando.'],'Tomar el pelo = brincar com alguém, enganar de brincadeira.')},
 [V+'modismos-expresiones-b2-part-e8561f060953']:{intro:'Expressões de trabalho e conversa: irse por las ramas, dar por sentado, tener en cuenta, llevar a cabo.',lines:[
  L('No te vayas por las ramas.','Não enrola, vai direto ao ponto.','Irse por las ramas = enrolar.'),
  L('Lo di por sentado.','Eu dei como certo.','Dar por sentado = presumir.'),
  L('Tenlo en cuenta para la próxima.','Leva isso em conta da próxima vez.','Tener en cuenta = considerar.'),
  L('El proyecto se llevó a cabo en un año.','O projeto foi realizado em um ano.','Llevar a cabo = realizar.','neutro')],
  quiz:Q('Como dizer “não enrola, vai direto ao ponto”?','No te vayas por las ramas.',['No te enrolles por los árboles.','No vayas a las ramas.','No te pongas las ramas.'],'Irse por las ramas = fugir do assunto.')},
 [V+'debates-b2-603bec7dd2e0']:{intro:'Debate de verdade: eso es un argumento muy flojo, me parece sesgado, no me convence.',lines:[
  L('Ese argumento es muy flojo.','Esse argumento é muito fraco.','Flojo = fraco.'),
  L('El estudio está bastante sesgado.','O estudo é bem enviesado.','Sesgado = enviesado.','neutro'),
  L('No me convence nada.','Não me convence nem um pouco.','Nada intensifica a negação.'),
  L('¿Y eso de dónde lo sacas?','E de onde você tirou isso?','Pedir a fonte, em tom informal.')],
  quiz:Q('Como dizer “esse argumento é fraco”?','Ese argumento es muy flojo.',['Ese argumento es muy débil de fuerza.','Ese argumento está muy cansado.','Ese argumento es muy suelto.'],'Flojo = fraco, sem força.')},
 [V+'temas-sociales-b2-c15b2cb26be1']:{intro:'Temas sociais na conversa: la brecha, llegar a fin de mes, concienciar, el alquiler por las nubes.',lines:[
  L('Mucha gente no llega a fin de mes.','Muita gente não consegue chegar ao fim do mês.','Llegar a fin de mes = o dinheiro durar até o fim do mês.'),
  L('Los alquileres están por las nubes.','Os aluguéis estão caríssimos.','Por las nubes = altíssimo.','gíria'),
  L('Hay que concienciar a los jóvenes.','É preciso conscientizar os jovens.','Concienciar = conscientizar.','neutro'),
  L('La brecha digital sigue ahí.','A exclusão digital continua aí.','Brecha = lacuna, desigualdade.','neutro')],
  quiz:Q('O que quer dizer “no llego a fin de mes”?','O dinheiro não dura até o fim do mês.',['Não chego no fim do mês de férias.','O mês está longo demais.','Não consigo esperar o próximo mês.'],'Llegar a fin de mes = conseguir pagar as contas do mês.')},
 [V+'literatura-b2-3aefc234875b']:{intro:'Para comentar um livro: me lo he leído de un tirón, el final me ha dejado loco, no me enganchó.',lines:[
  L('Me lo leí de un tirón.','Li de uma vez só.','De un tirón = sem parar.'),
  L('El final me dejó loco.','O final me deixou de queixo caído.','Dejar loco = surpreender muito.','gíria'),
  L('No me enganchó la historia.','A história não me prendeu.','Enganchar = prender a atenção.'),
  L('El protagonista me cae fatal.','Não suporto o protagonista.','Caer fatal = antipatizar.','gíria')],
  quiz:Q('Como dizer “li o livro de uma vez só”?','Me leí el libro de un tirón.',['Me leí el libro de un golpe solo.','Leí el libro en una vez.','Me leí el libro de una tirada sola.'],'De un tirón = de uma vez, sem parar.')},
 [V+'lectura-b2-3661648cfd5d']:{intro:'Ler e entender: leer entre líneas, pillar la indirecta, echar un vistazo, hacer una reseña.',lines:[
  L('Hay que leer entre líneas.','Tem que ler nas entrelinhas.','Igual ao português.','neutro'),
  L('¿No has pillado la indirecta?','Você não pegou a indireta?','Pillar = entender.','gíria'),
  L('Échale un vistazo y me dices.','Dá uma olhada e me fala.','Echar un vistazo = dar uma olhada.'),
  L('He escrito una reseña del libro.','Escrevi uma resenha do livro.','Reseña = resenha.','neutro')],
  quiz:Q('Como dizer “dá uma olhada nisso”?','Échale un vistazo a esto.',['Dale una mirada a esto tuya.','Echa un visto a esto.','Mira un vistazo de esto.'],'Echar un vistazo = dar uma olhada.')},
 [V+'noticias-b2-8eaa33b99dca']:{intro:'O mundo da imprensa: dar la primicia, salir en la tele, el corresponsal, contrastar la información.',lines:[
  L('Ese periódico dio la primicia.','Esse jornal deu o furo.','Primicia = furo jornalístico.','neutro'),
  L('Hay que contrastar la información.','É preciso checar a informação.','Contrastar = confrontar fontes.','neutro'),
  L('Salió en la tele anoche.','Saiu na TV ontem à noite.','La tele = a televisão.'),
  L('Es una noticia de pega.','É uma notícia falsa.','De pega = falso, de mentira.','gíria')],
  quiz:Q('O que é “una primicia”?','Um furo jornalístico.',['Uma prima jornalista.','A primeira página.','Um primeiro rascunho.'],'Primicia = notícia dada em primeira mão.')},
 [V+'actualidad-b2-bb404474a52e']:{intro:'Comentando a atualidade: está de moda, está en auge, hay mucha polémica, es tendencia.',lines:[
  L('Ahora está muy de moda.','Agora está muito na moda.','Estar de moda.'),
  L('Hay mucha polémica con eso.','Tem muita polêmica com isso.','Polémica = polêmica.'),
  L('El turismo rural está en auge.','O turismo rural está em alta.','En auge = em alta.','neutro'),
  L('Es trending en todas las redes.','Está bombando em todas as redes.','Anglicismo comum.','gíria')],
  quiz:Q('Como dizer “isso está em alta”?','Eso está en auge.',['Eso está en alto.','Eso está de alta.','Eso está en altura.'],'Estar en auge = crescer, estar em alta.')},
 [V+'repaso-b2-549f22f73d0a']:{intro:'Para falar do próprio nível: me expreso con soltura, se me escapan los matices, ya me apaño.',lines:[
  L('Ya me apaño bastante bien.','Já me viro bastante bem.','Apañarse = se virar.','gíria'),
  L('Todavía se me escapan algunos matices.','Ainda me escapam alguns detalhes.','Matiz = nuance.'),
  L('Hablo con bastante soltura.','Falo com bastante desenvoltura.','Soltura = fluência.','neutro'),
  L('Me falta vocabulario técnico.','Me falta vocabulário técnico.','Faltar = faltar.','neutro')],
  quiz:Q('Como dizer “já me viro bem em espanhol”?','Ya me apaño bien en español.',['Ya me apaño bueno en español.','Ya me viro bien en español.','Ya apaño bien al español.'],'Apañarse = se virar.')},
};
