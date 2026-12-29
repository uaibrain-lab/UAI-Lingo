// Espanhol C1 (Espanha): fala natural nas 17 lições de vocabulário do C1. No C1, o foco é
// mostrar quando a palavra culta cabe e qual palavra comum o falante usa no lugar dela.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const V='fl-es-es-vocabulary-';
export const NATURAL_ES_C1_VOCAB={
 [V+'matices-c1-8896d55b267d']:{intro:'Palavras de nuance: conllevar, soslayar, atisbar. Na fala, dizemos implica, esquivar, ver un poco.',lines:[
  L('Eso conlleva muchos riesgos.','Isso envolve muitos riscos.','Conllevar é acarretar, envolver; é formal, e na fala se diz tiene.','neutro'),
  L('Eso tiene sus riesgos, ¿eh?','Isso tem seus riscos, viu?','Tener sus riesgos é a versão falada de conllevar riesgos.'),
  L('Se ve un atisbo de mejora.','Dá para ver um sinal de melhora.','Un atisbo é um indício, um sinal pequeno de algo.','neutro'),
  L('Siempre esquiva el tema.','Ele sempre foge do assunto.','Esquivar é fugir de algo; no texto formal, se diz soslayar.')],
  quiz:Q('Qual verbo comum substitui “soslayar un problema” na conversa?','esquivar',['conllevar','atisbar','acarrear'],'Soslayar é formal; na conversa se diz esquivar (evitar).')},
 [V+'formalidad-c1-e9c48161905b']:{intro:'Cortesia na prática: le ruego que, tenga la bondad, disculpe las molestias. E o oposto: perdona el rollo.',lines:[
  L('Disculpen las molestias.','Desculpem o transtorno.','Disculpen las molestias é a placa clássica de obra: desculpem o transtorno.','neutro'),
  L('Le ruego que me disculpe.','Peço que me desculpe.','Rogar que + subjuntivo é um pedido muito formal: le ruego que me disculpe.','neutro'),
  L('Perdona el rollo que te he soltado.','Desculpa o sermão que eu te dei.','Soltar el rollo é falar demais, dar um sermão.','gíria'),
  L('Fue un acto muy solemne.','Foi uma cerimônia muito solene.','Un acto é uma cerimônia oficial; solemne = solene.','neutro')],
  quiz:Q('Que frase aparece em placas de obra na Espanha?','Disculpen las molestias.',['Perdonen el rollo.','Sentimos el lío.','Disculpe usted la obra.'],'Disculpen las molestias = desculpem o transtorno.')},
 [V+'acad-mico-c1-6733d576dee5']:{intro:'Vocabulário acadêmico em conversa de corredor: cambio de paradigma, partir de la base de que, darlo por hecho.',lines:[
  L('Es un cambio de paradigma total.','É uma mudança total de paradigma.','Cambio de paradigma é expressão comum em palestras e textos de opinião.','neutro'),
  L('Partimos de la base de que funciona.','Partimos do princípio de que funciona.','Partir de la base de que é partir do princípio de que.'),
  L('Eso no es un axioma, es tu opinión.','Isso não é um axioma, é a sua opinião.','Un axioma é algo aceito sem prova; aqui é usado com ironia.'),
  L('Lo das por hecho y no lo es.','Você dá isso como certo e não é.','Dar por hecho é dar como certo, presumir sem confirmar.')],
  quiz:Q('Como dizer “partimos do princípio de que…”?','Partimos de la base de que…',['Partimos del principio que de…','Salimos de la base de…','Partimos de base a que…'],'Partir de la base de que é partir do princípio de que.')},
 [V+'investigaci-n-c1-99cc4c83e790']:{intro:'Na pesquisa: indagar, contrastar fuentes. Na fala: investigar a fondo, echar un ojo a los datos, no cuadra.',lines:[
  L('Los datos no cuadran.','Os dados não batem.','Cuadrar é bater, fechar: los datos no cuadran (os dados não batem).'),
  L('Hay que indagar más a fondo.','É preciso investigar mais a fundo.','Indagar é investigar; a fondo = a fundo.','neutro'),
  L('Échale un ojo a estas cifras.','Dá uma olhada nesses números.','Echar un ojo é dar uma olhada; las cifras = os números.','gíria'),
  L('Lo he contrastado con otras fuentes.','Conferi com outras fontes.','Contrastar con otras fuentes é conferir a informação em outro lugar.','neutro')],
  quiz:Q('Como dizer “os números não batem”?','Las cifras no cuadran.',['Las cifras no cuadrán.','Las cifras no baten.','Las cifras no encajan los números.'],'Cuadrar é bater, fazer sentido: las cifras no cuadran.')},
 [V+'registro-ling-stico-c1-part-4537b2f58b97']:{intro:'O mesmo conteúdo em registros diferentes: estoy cansado / estoy hecho polvo / me encuentro fatigado.',lines:[
  L('Estoy reventado.','Estou acabado.','Estar reventado é estar acabado, exausto, bem coloquial.','gíria'),
  L('Me encuentro algo fatigado.','Encontro-me um tanto fatigado.','Encontrarse fatigado é formal, quase literário, para cansado.','neutro'),
  L('Esto es una chapuza.','Isso é um trabalho porco.','Una chapuza é um serviço malfeito, um trabalho porco.','gíria'),
  L('El trabajo presenta deficiencias.','O trabalho apresenta deficiências.','Presentar deficiencias é a versão formal de ser una chapuza.','neutro')],
  quiz:Q('Qual é a versão coloquial de “el trabajo presenta deficiencias”?','Esto es una chapuza.',['Esto es una deficiencia presentada.','Esto presenta chapuzas formales.','Esto es un polvo hecho.'],'Una chapuza é um trabalho malfeito, a versão coloquial de deficiencias.')},
 [V+'registro-ling-stico-c1-part-643ac61187d6']:{intro:'Falar demais ou de menos: enrollarse, ir al grano, ser escueto, tener verborrea.',lines:[
  L('Ve al grano, por favor.','Vai direto ao ponto, por favor.','Ir al grano é ir direto ao ponto; ve é o imperativo de ir.'),
  L('Me enrollo como una persiana.','Eu falo pelos cotovelos.','Enrollarse como una persiana: expressão espanhola.','gíria'),
  L('Fue muy escueto en su respuesta.','Ele foi bem lacônico na resposta.','Escueto é breve, lacônico, sem detalhes.','neutro'),
  L('No me queda claro lo que quieres decir.','Não está claro para mim o que você quer dizer.','No me queda claro aponta uma ambiguidade com educação.')],
  quiz:Q('O que quer dizer “se enrolla como una persiana”?','Fala demais, não para de falar.',['Enrola as cortinas.','Fica tímido.','Some sem avisar.'],'Enrollarse como una persiana é falar demais, não parar de falar.')},
 [V+'profesional-c1-a05d181065ee']:{intro:'No escritório espanhol: con la mayor diligencia, quedo a la espera, un saludo. E entre colegas: te paso el marrón.',lines:[
  L('Quedo a la espera de su respuesta.','Fico no aguardo de sua resposta.','Quedo a la espera de… é o fecho formal de e-mail: fico no aguardo.','neutro'),
  L('Saludos cordiales.','Cordiais saudações.','Saludos cordiales é a despedida padrão de e-mail profissional.','neutro'),
  L('Me han pasado el marrón.','Me passaram a bomba.','El marrón é um problema chato; pasar el marrón = passar a bomba.','gíria'),
  L('Lo gestionaremos con la mayor diligencia.','Vamos tratar disso com toda a diligência.','Diligencia é cuidado e rapidez; con la mayor diligencia é bem formal.','neutro')],
  quiz:Q('No trabalho, o que é “un marrón”?','Um problema chato que ninguém quer.',['Um café com leite.','Um aumento de salário.','Uma reunião rápida.'],'Comerse el marrón = ficar com o problema.')},
 [V+'t-cnico-c1-7004805e1c4b']:{intro:'Tecnologia na fala espanhola: se ha colgado, reiniciar, sincronizar, actualizar. Muito anglicismo convive.',lines:[
  L('Se me ha colgado el ordenador.','Meu computador travou.','Colgarse, para computador, é travar: se me ha colgado.'),
  L('Prueba a reiniciarlo.','Tenta reiniciar.','Probar a + infinitivo é tentar fazer algo: prueba a reiniciarlo.'),
  L('No me sincroniza el calendario.','Minha agenda não sincroniza.','Sincronizar é sincronizar; no me sincroniza = não sincroniza para mim.','neutro'),
  L('Hay que optimizar el proceso.','Precisa otimizar o processo.','Optimizar se escreve com p em espanhol: optimizar (otimizar).','neutro')],
  quiz:Q('Como dizer “o celular travou”?','Se me ha colgado el móvil.',['Se me ha trabado el móvil.','El móvil ha colgado mí.','Se me ha pendido el móvil.'],'Colgarse = travar (computador, celular).')},
 [V+'humor-c1-2d96d15a0c4a']:{intro:'Humor na Espanha: tener gracia, hacer gracia, ser un cachondo, vacilar a alguien.',lines:[
  L('No tiene ninguna gracia.','Isso não tem graça nenhuma.','Tener gracia é ser engraçado; no tiene ninguna gracia critica a piada.'),
  L('Tu primo es un cachondo.','Seu primo é muito divertido.','Cachondo, na Espanha, é brincalhão, divertido; cuidado, em outros países é vulgar.','gíria'),
  L('¿Me estás vacilando?','Você está me zoando?','Vacilar, na Espanha, é zoar alguém: ¿me estás vacilando?','gíria'),
  L('Tiene un humor muy mordaz.','Ele tem um humor muito ácido.','Mordaz é ácido, afiado: un humor mordaz.','neutro')],
  quiz:Q('Na Espanha, “me estás vacilando” quer dizer:','Você está me zoando.',['Você está hesitando.','Você está me esperando.','Você está me ajudando.'],'Vacilar = tirar sarro de alguém, na gíria espanhola.')},
 [V+'cultura-c1-a6ced30cafa2']:{intro:'Cultura em conversa: es muy de aquí, forma parte de nuestra idiosincrasia, lo castizo.',lines:[
  L('Eso es muy de aquí.','Isso é bem típico daqui.','Ser muy de + lugar é ser típico de lá: muy de aquí.'),
  L('Forma parte de nuestra idiosincrasia.','Faz parte do nosso jeito de ser.','La idiosincrasia é o jeito próprio de um povo ou pessoa.','neutro'),
  L('Es un barrio muy castizo.','É um bairro bem tradicional.','Castizo é tradicional, autêntico, típico do lugar.'),
  L('Estaba a la vanguardia de su época.','Estava à frente do seu tempo.','Estar a la vanguardia é estar à frente do seu tempo.','neutro')],
  quiz:Q('O que quer dizer “eso es muy de Madrid”?','Isso é bem típico de Madri.',['Isso fica muito longe de Madri.','Isso veio de Madri.','Isso é caro em Madri.'],'Ser muy de + lugar é ser típico de lá: muy de Madrid.')},
 [V+'oratoria-c1-56eb87de7a8f']:{intro:'Falar em público: soltar un discurso, echar una arenga, pedir la palabra, quedarse en blanco.',lines:[
  L('Me quedé en blanco.','Deu branco.','Quedarse en blanco é dar branco, esquecer tudo na hora.'),
  L('Nos soltó una perorata de una hora.','Ele soltou um discurso de uma hora.','Una perorata é um discurso longo e chato.','gíria'),
  L('Pido la palabra.','Peço a palavra.','Pedir la palabra é pedir para falar numa reunião formal.','neutro'),
  L('El entrenador les echó una arenga.','O técnico fez um discurso motivacional.','Una arenga é um discurso para animar o grupo.')],
  quiz:Q('Como dizer “deu branco na apresentação”?','Me quedé en blanco en la presentación.',['Me di blanco en la presentación.','Me puse blanco de mente.','Quedé el blanco en la presentación.'],'Quedarse en blanco = esquecer tudo de repente.')},
 [V+'presentaciones-c1-1c071a71b904']:{intro:'Apresentações de trabalho: paso a la siguiente diapo, como veis aquí, para ir terminando.',lines:[
  L('Paso a la siguiente diapo.','Vou para o próximo slide.','Diapo é forma curta de diapositiva, o slide.','gíria'),
  L('Como veis en esta gráfica…','Como vocês podem ver neste gráfico…','Na Espanha, la gráfica é o gráfico; como veis (vosotros) fala ao público.'),
  L('Para ir terminando, un par de ideas.','Para ir encerrando, duas ideias.','Para ir terminando anuncia o fim: para ir encerrando.'),
  L('¿Alguna pregunta?','Alguma pergunta?','¿Alguna pregunta? é o fecho clássico de uma apresentação.','neutro')],
  quiz:Q('Como dizer “vamos ao próximo slide”?','Pasamos a la siguiente diapositiva.',['Pasamos al siguiente slide de la diapo.','Vamos a la próxima lámina siguiente.','Pasamos a la diapositiva que sigue después.'],'La diapositiva, ou diapo, é o slide da apresentação.')},
 [V+'variedades-c1-ffc91a3f52d0']:{intro:'Variedades de pronúncia: ceceo e seseo, o s aspirado do sul, o yeísmo rioplatense (yo soa como “sho”).',lines:[
  L('En Andalucía muchos sesean.','Na Andaluzia, muita gente pronuncia o z como s.','Sesear é pronunciar z e c (antes de e, i) como s, comum na Andaluzia e na América.','neutro'),
  L('En Buenos Aires dicen “sho” por “yo”.','Em Buenos Aires falam “sho” no lugar de “yo”.','Em Buenos Aires, y e ll soam como “sh”: é o yeísmo rehilado.'),
  L('¿Cómo eztá uzté?','Como vai o senhor?','A grafia imita o ceceo, em que o s soa como o z espanhol (th).'),
  L('Lo’ niño’ ‘tán en la calle.','As crianças estão na rua.','No sul da Espanha e no Caribe, o s final é aspirado ou cai.')],
  quiz:Q('O que é o seseo?','Pronunciar z e c (antes de e, i) como s.',['Pronunciar s como z.','Não pronunciar o s final.','Falar vos no lugar de tú.'],'Com seseo, casa e caza soam iguais, as duas com s.')},
 [V+'dialectos-c1-a35d4e33e1e0']:{intro:'Castellano ou español? Os dois nomes valem. Cada região tem expressões: guay (Espanha), chido (México), bacán (Chile).',lines:[
  L('¡Qué chido!','Que legal! (México)','¡Qué chido! é “que legal!” no México, bem informal.','gíria'),
  L('¡Qué bacán!','Que legal! (Chile e Peru)','¡Qué bacán! é “que legal!” no Chile, no Peru e na Colômbia.','gíria'),
  L('¡Qué chulo!','Que legal!','¡Qué chulo! é “que legal!” na Espanha; chulo também pode ser convencido.','gíria'),
  L('Aquí decimos castellano, no español.','Aqui a gente fala castellano, não español.','Castellano e español são os dois nomes corretos da língua.','neutro')],
  quiz:Q('“¡Qué chido!” é típico de qual país?','México',['Espanha','Argentina','Chile'],'Chido é legal no México; na Espanha se diz guay, no Chile bacán.')},
 [V+'an-lisis-c1-50ce7c6dcf1b']:{intro:'Analisar na fala: darle vueltas, desmenuzar, ver los pros y los contras, sopesar.',lines:[
  L('Le estoy dando vueltas al tema.','Estou pensando muito nesse assunto.','Darle vueltas a algo é pensar muito, ruminar.'),
  L('Vamos a desmenuzar el problema.','Vamos destrinchar o problema.','Desmenuzar é esmiuçar, destrinchar em partes.','neutro'),
  L('Hay que sopesar los pros y los contras.','Tem que pesar os prós e os contras.','Sopesar é ponderar, pesar os prós e os contras.','neutro'),
  L('No le des más vueltas.','Não pensa mais nisso.','No le des más vueltas encerra a ruminação: não pensa mais nisso.')],
  quiz:Q('Como dizer “não fica pensando tanto nisso”?','No le des tantas vueltas.',['No le gires tanto.','No des vueltas a ti.','No le vueltes tanto.'],'Darle vueltas a algo é ficar pensando demais: no le des tantas vueltas.')},
 [V+'s-ntesis-c1-fe43b9cbf2bb']:{intro:'Resumir e esboçar: en pocas palabras, a grandes rasgos, hacer un esbozo, en dos palabras.',lines:[
  L('A grandes rasgos, es esto.','Em linhas gerais, é isso.','A grandes rasgos é “em linhas gerais”, sem detalhes.','neutro'),
  L('En pocas palabras: no hay dinero.','Em poucas palavras: não tem dinheiro.','En pocas palabras, com dois-pontos, resume rápido.'),
  L('Te hago un esbozo del plan.','Te faço um esboço do plano.','Un esbozo é um esboço, um rascunho de ideia.','neutro'),
  L('Te lo cuento en dos patadas.','Te conto rapidinho.','En dos patadas é rapidinho, num instante.','gíria')],
  quiz:Q('Como dizer “em linhas gerais”?','a grandes rasgos',['a grandes líneas generales','en rasgos grandes','por líneas grandes'],'A grandes rasgos é em linhas gerais, sem entrar nos detalhes.')},
 [V+'repaso-c1-cee73716ac48']:{intro:'Elogiar conhecimento: es una eminencia, sabe un montón de, está muy puesto en, es un crack.',lines:[
  L('Es una eminencia en su campo.','É uma sumidade na área dele.','Una eminencia é uma sumidade, alguém muito reconhecido.','neutro'),
  L('Está muy puesta en historia.','Ela manja muito de história.','Estar puesto en algo é entender muito de um assunto.'),
  L('Es un crack del ajedrez.','Ele é fera no xadrez.','Un crack é um fera, alguém excelente em algo.','gíria'),
  L('Es un escritor muy prolífico.','É um escritor muito prolífico.','Prolífico é quem produz muito: un escritor prolífico.','neutro')],
  quiz:Q('Como dizer “ele manja muito de vinho”?','Está muy puesto en vinos.',['Está muy puesto de vinos.','Está muy colocado en vinos.','Es muy puesto a los vinos.'],'Estar puesto en algo = saber muito de algo.')},
};
