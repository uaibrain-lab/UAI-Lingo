// Espanhol B2 (Espanha): fala natural nas lições de gramática do B2. Ortografia (c, s, z)
// e pontuação ficam de fora, porque tratam de escrita.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const G='fl-es-es-grammar-';
export const NATURAL_ES_B2={
 [G+'subjuntivo-imperfecto-d9ddd197876e']:{intro:'O imperfeito do subjuntivo aparece em pedidos e hipóteses do passado: Me dijo que fuera, Como si nada. Na Espanha, -ra e -se convivem.',lines:[
  L('Me dijo que me pasara por su casa.','Ele me disse para passar na casa dele.','Pasarse por é dar uma passada; um pedido relatado no passado pede pasara.'),
  L('Hace como si no me conociera.','Ele faz de conta que não me conhece.','Como si sempre pede imperfeito do subjuntivo: como si no me conociera.'),
  L('Quién pudiera tener tu energía.','Quem me dera ter a sua energia.','Quién + imperfeito do subjuntivo é “quem me dera”: quién pudiera.','neutro'),
  L('Me pidió que no se lo contase a nadie.','Ela me pediu para não contar a ninguém.','Contase é a forma em -se de contara, muito ouvida na Espanha.')],
  quiz:Q('Como dizer “ele fala como se soubesse tudo”?','Habla como si lo supiera todo.',['Habla como si lo sabe todo.','Habla como si lo sabría todo.','Habla como si lo sepa todo.'],'Como si pede imperfeito do subjuntivo: supiera.')},
 [G+'subjuntivo-pluscuamperfecto-532496d6890e']:{intro:'Para lamentar o que não aconteceu: Si lo hubiera sabido…, Ojalá me lo hubieras dicho. Na fala, muitos dizem hubiera venido no lugar de habría venido.',lines:[
  L('Si lo llego a saber, no vengo.','Se eu soubesse, não teria vindo.','Si lo llego a saber: versão bem coloquial.','gíria'),
  L('Ojalá me lo hubieras dicho antes.','Queria que você tivesse me falado antes.','Ojalá + mais-que-perfeito do subjuntivo.'),
  L('Si hubiéramos salido antes, no habríamos pillado atasco.','Se tivéssemos saído antes, não teríamos pegado trânsito.','Si + pluscuamperfecto do subjuntivo, condicional composto: hipótese sobre o passado.'),
  L('Yo que tú no lo hubiera hecho.','No seu lugar, eu não teria feito isso.','Hubiera no lugar de habría: comum na fala.')],
  quiz:Q('Qual frase é a forma bem coloquial de “se eu soubesse, não teria vindo”?','Si lo llego a saber, no vengo.',['Si lo supe, no vine.','Si lo sabría, no vendría.','Si lo sé antes, no vendré.'],'Si lo llego a saber + presente: hipótese no passado, em tom de conversa.')},
 [G+'concordancia-temporal-62ec55085720']:{intro:'O tempo do subjuntivo acompanha o verbo principal: Quiero que vengas, mas Quería que vinieras.',lines:[
  L('Te dije que me llamaras.','Eu te disse para me ligar.','Com dije no passado, o pedido vai no imperfeito do subjuntivo: llamaras.'),
  L('Le pedí que bajara la música.','Pedi para ele abaixar a música.','Pedir que no passado pede imperfeito do subjuntivo: que bajara.'),
  L('Te digo que me llames.','Estou te dizendo para me ligar.','Com digo no presente, o pedido vai no presente do subjuntivo: llames.','neutro'),
  L('No pensaba que fuera tan tarde.','Não achei que fosse tão tarde.','No pensaba que + imperfeito do subjuntivo.')],
  quiz:Q('Complete: “Mi madre quería que yo ___ medicina.”','estudiara',['estudie','estudiaba','estudiaré'],'Quería (passado) pede imperfeito do subjuntivo: estudiara.')},
 [G+'perifrasis-aspectuales-553fdf8143d0']:{intro:'Perífrases do dia a dia: acabo de, me pongo a, llevo dos horas esperando, vuelvo a.',lines:[
  L('Llevo media hora esperándote.','Estou te esperando há meia hora.','Llevar + tempo + gerúndio = há tanto tempo.'),
  L('Me he puesto a ordenar el armario.','Comecei a arrumar o armário.','Ponerse a + infinitivo é começar a: me he puesto a ordenar.'),
  L('Acabo de salir de casa.','Acabei de sair de casa.','Acabar de + infinitivo é “acabar de”, ação recém-terminada.','neutro'),
  L('Ha vuelto a llamar.','Ele ligou de novo.','Volver a + infinitivo é fazer de novo: ha vuelto a llamar.')],
  quiz:Q('Como dizer “moro em Madri há três anos”?','Llevo tres años viviendo en Madrid.',['Hago tres años viviendo en Madrid.','Estoy tres años viviendo en Madrid.','Llevo tres años a vivir en Madrid.'],'Llevar + tempo + gerúndio é a forma mais natural.')},
 [G+'perifrasis-modales-0a6821412714']:{intro:'Obrigação e suposição: tengo que, hay que, debe de estar… Deber de é suposição, deber sem de é dever.',lines:[
  L('Tienes que probar las croquetas.','Você tem que provar as croquetes.','Tener que + infinitivo também recomenda com força: você tem que provar.'),
  L('Hay que reservar con antelación.','Tem que reservar com antecedência.','Hay que é obrigação geral; con antelación = com antecedência.','neutro'),
  L('Debe de estar en el gimnasio.','Ele deve estar na academia.','Deber de + infinitivo supõe: debe de estar (deve estar).'),
  L('Vas a tener que esperar un poco.','Você vai ter que esperar um pouco.','Ir a tener que é “vai ter que”: obrigação no futuro próximo.')],
  quiz:Q('Qual frase expressa suposição (“deve ser”)?','Debe de ser su hermano.',['Tiene que ser su hermano obligado.','Hay que ser su hermano.','Debe ser su hermano por ley.'],'Deber de + infinitivo indica suposição: debe de ser (deve ser).')},
 [G+'dejar-de-seguir-9f7ab0850357']:{intro:'Para falar de parar e continuar: he dejado de, sigo + gerúndio, ya no, todavía.',lines:[
  L('He dejado de tomar azúcar.','Parei de comer açúcar.','Dejar de + infinitivo é parar de: he dejado de tomar azúcar.'),
  L('¿Sigues viviendo en el centro?','Você continua morando no centro?','Seguir + gerúndio é continuar fazendo: ¿sigues viviendo…?'),
  L('No dejes de ir a ese sitio.','Não deixe de ir nesse lugar.','No dejes de + infinitivo recomenda: não deixe de ir.','neutro'),
  L('Sigo sin entenderlo.','Continuo sem entender.','Seguir sin + infinitivo é continuar sem: sigo sin entenderlo.')],
  quiz:Q('Como perguntar “você ainda trabalha naquele banco?”','¿Sigues trabajando en ese banco?',['¿Sigues a trabajar en ese banco?','¿Sigues trabajar en ese banco?','¿Dejas trabajando en ese banco?'],'Seguir + gerúndio é “continuar fazendo”: ¿sigues trabajando…?')},
 [G+'conectores-avanzados-c4e34ecd9562']:{intro:'Na fala, os conectores são mais curtos: o sea, pues, aun así, total que, encima.',lines:[
  L('Total, que al final no fuimos.','Resumindo, no fim a gente não foi.','Total, que… resume a história: resumindo, não fomos.'),
  L('Encima de llegar tarde, se queja.','Além de chegar atrasado, ainda reclama.','Encima de + infinitivo é “além de”, numa crítica: encima de llegar tarde.'),
  L('Llovía, pero aun así salimos.','Chovia, mas mesmo assim saímos.','Aun así é “mesmo assim”: concede e mantém a decisão.','neutro'),
  L('Es decir, que lo dejamos para mañana.','Ou seja, a gente deixa para amanhã.','Es decir reformula ou conclui o que veio antes: ou seja.')],
  quiz:Q('Qual conector coloquial equivale a “ainda por cima”?','encima',['sin embargo','no obstante','por consiguiente'],'Encima é o jeito falado de somar uma queixa.')},
 [G+'cohesion-textual-4ae5ed048b7f']:{intro:'Na conversa, a coesão vem de retomar com pronomes e com eso, lo de, el tema.',lines:[
  L('Lo de ayer fue muy raro.','Aquilo de ontem foi muito estranho.','Lo de + tempo ou nome é “aquilo de”: lo de ayer.'),
  L('Eso que dices no es verdad.','Isso que você está dizendo não é verdade.','Eso que dices retoma a fala do outro: isso que você diz.'),
  L('El tema es que no tengo coche.','A questão é que não tenho carro.','El tema es que… é “a questão é que”, bem comum na Espanha.','gíria'),
  L('Compré las entradas y se las di a Marta.','Comprei os ingressos e dei para a Marta.','Le vira se antes de las: se las di (dei a ela).','neutro')],
  quiz:Q('Como dizer “a questão é que não tenho tempo” na fala da Espanha?','El tema es que no tengo tiempo.',['El tópico es que no tengo tiempo.','La cuestión es de que no tengo tiempo.','El tema está en no tengo tiempo.'],'El tema es que… é muito usado na fala espanhola.')},
 [G+'registro-formal-974809b0ab22']:{intro:'Mesmo pedido em dois registros: ¿Me pasas la sal? com amigos; ¿Sería tan amable de…? com desconhecidos ou chefes.',lines:[
  L('¿Me ayudas un momento?','Me ajuda um momento?','Com tú, o presente numa pergunta faz um pedido simples: ¿me ayudas?'),
  L('¿Podría ayudarme, por favor?','O senhor poderia me ajudar, por favor?','Usted + condicional é a forma educada de pedir: ¿podría ayudarme?','neutro'),
  L('Oye, ¿tienes un segundo?','Ei, você tem um segundinho?','Oye chama a atenção com tú; un segundo = um segundinho.'),
  L('Disculpe, ¿sería tan amable de repetirlo?','Desculpe, o senhor poderia repetir?','¿Sería tan amable de…? é um pedido muito formal: o senhor poderia…?','neutro')],
  quiz:Q('Qual pedido soa natural entre amigos?','¿Me echas una mano con esto?',['¿Sería usted tan amable de ayudarme?','¿Podría usted echarme una mano?','Le ruego que me ayude.'],'Entre amigos, use tú com echar una mano: ¿me echas una mano?')},
 [G+'modismos-comunes-30d79271cf70']:{intro:'Modismos que espanhóis usam toda hora: meter la pata, estar hasta las narices, ser pan comido.',lines:[
  L('He metido la pata.','Dei um fora.','Meter la pata é dar um fora, fazer besteira.'),
  L('Estoy hasta las narices.','Estou de saco cheio.','Estar hasta las narices é estar de saco cheio, no limite.','gíria'),
  L('El examen fue pan comido.','A prova foi moleza.','Ser pan comido é ser moleza, muito fácil.'),
  L('Me has dejado de piedra.','Você me deixou de queixo caído.','Dejar de piedra é deixar alguém de queixo caído, pasmo.')],
  quiz:Q('O que significa “es pan comido”?','É moleza.',['É comida velha.','É caro demais.','Já acabou a comida.'],'Ser pan comido é ser moleza, coisa muito fácil.')},
 [G+'expresiones-coloquiales-301648440c05']:{intro:'Na Espanha: qué guay, mola, flipar, vale, venga. Chévere e padre são de outros países.',lines:[
  L('¡Esto mola mucho!','Isso é muito legal!','Molar é ser legal, gíria da Espanha: ¡esto mola!','gíria'),
  L('Flipo con lo que me cuentas.','Estou pasmo com o que você está me contando.','Flipar con é ficar pasmo com algo, gíria da Espanha.','gíria'),
  L('Venga, nos vemos luego.','Beleza, a gente se vê depois.','Venga, numa despedida, é “beleza, combinado”.'),
  L('Vale, te espero abajo.','Tá, te espero lá embaixo.','Vale é “tá, ok” na Espanha; abajo = lá embaixo.')],
  quiz:Q('Qual expressão é típica da Espanha (e não do México)?','¡Qué guay!',['¡Qué padre!','¡Qué chévere!','¡Qué bacán!'],'Guay é espanhol; padre é mexicano; chévere, caribenho; bacán, chileno.')},
 [G+'refranes-eaf0218c5c30']:{intro:'Ditados que aparecem em conversa, muitas vezes pela metade: Dime con quién andas…, A lo hecho, pecho.',lines:[
  L('A lo hecho, pecho.','O que está feito, está feito.','A lo hecho, pecho: assuma as consequências do que já fez.'),
  L('No hay mal que por bien no venga.','Há males que vêm para bem.','No hay mal que por bien no venga equivale a “há males que vêm para bem”.','neutro'),
  L('Dime con quién andas…','Diga-me com quem andas…','Muitas vezes só se diz a primeira metade.'),
  L('En casa del herrero, cuchillo de palo.','Casa de ferreiro, espeto de pau.','Equivale a “casa de ferreiro, espeto de pau”: quem sabe fazer não faz para si.','neutro')],
  quiz:Q('Qual ditado equivale a “há males que vêm para bem”?','No hay mal que por bien no venga.',['A lo hecho, pecho.','Más vale tarde que nunca.','Quien calla, otorga.'],'No hay mal que por bien no venga é o ditado “há males que vêm para bem”.')},
 [G+'estructura-argumentativa-be9541bea4c7']:{intro:'Para defender uma ideia falando: para empezar, además, y lo más importante, en resumen.',lines:[
  L('Para empezar, es carísimo.','Para começar, é caríssimo.','Para empezar abre a lista de argumentos: para começar.'),
  L('Y lo más importante: nadie lo usa.','E o mais importante: ninguém usa.','Lo más importante destaca o argumento mais forte.'),
  L('Además, pilla lejísimos.','Além disso, fica longíssimo.','Pillar lejos é ficar longe; lejísimos = longíssimo.','gíria'),
  L('En resumen, no compensa.','Resumindo, não compensa.','Compensar é valer a pena: no compensa. En resumen fecha o argumento.','neutro')],
  quiz:Q('Como dizer “não compensa” sobre um plano?','No compensa.',['No recompensa.','No es compensado.','No vale la compensa.'],'Compensar é valer a pena: no compensa (não vale a pena).')},
 [G+'contraargumentacion-f02091c7e830']:{intro:'Para discordar com jeito: ya, pero…, vale, aunque…, sí, pero no.',lines:[
  L('Ya, pero hay un problema.','Tá, mas tem um problema.','Ya, pero… concorda em parte antes de objetar: tá, mas…'),
  L('Vale, aunque también tiene sus pegas.','Ok, mas também tem seus problemas.','Las pegas são os defeitos, os poréns de algo.','gíria'),
  L('Sí, pero no.','Sim e não.','Sí, pero no é uma resposta ambígua bem espanhola: sim e não.'),
  L('Puede ser, pero yo no lo veo claro.','Pode ser, mas não estou convencido.','No verlo claro é ter dúvidas: yo no lo veo claro.')],
  quiz:Q('O que quer dizer “tiene sus pegas”?','Tem seus defeitos.',['Tem suas vantagens.','Tem seus adesivos.','Tem suas piadas.'],'Una pega é um inconveniente, um defeito: tiene sus pegas.')},
 [G+'matizadores-4004a8f30fda']:{intro:'Para suavizar: un poco, en plan, más o menos, igual, a lo mejor.',lines:[
  L('A lo mejor nos pasamos luego.','Talvez a gente passe aí depois.','A lo mejor é “talvez”, com indicativo; pasarse = dar uma passada.'),
  L('Es un poco caro, ¿no?','É meio caro, né?','Un poco + ¿no? no fim suaviza a crítica e pede concordância.'),
  L('Estaba en plan raro.','Ele estava meio estranho.','En plan, na fala jovem, é “tipo, meio”: estaba en plan raro.','gíria'),
  L('Igual llego un pelín tarde.','Talvez eu chegue um pouquinho atrasado.','Un pelín é um pouquinho; igual = talvez, na Espanha.','gíria')],
  quiz:Q('Qual destas formas suaviza “vou chegar atrasado”?','Igual llego un pelín tarde.',['Llegaré tarde, punto.','Llego tarde seguro.','Es obligatorio que llegue tarde.'],'Igual (talvez) e un pelín (um pouquinho) suavizam o aviso de atraso.')},
 [G+'tiempos-narrativos-9b1782719615']:{intro:'Para contar uma história falando: imperfeito para a cena, indefinido para os fatos, e o famoso “y va y…”.',lines:[
  L('Estábamos tan tranquilos y, de repente, se fue la luz.','A gente estava sossegado e, de repente, a luz acabou.','Imperfeito para a cena (estábamos), indefinido para o evento (se fue).'),
  L('Y va y aparece su ex.','E aí aparece o ex dele.','Y va y + presente dá ritmo e surpresa à história: e aí aparece…','gíria'),
  L('Resulta que no tenía las llaves.','Acontece que ele não tinha as chaves.','Resulta que… introduz a virada da história: acontece que…'),
  L('Al final, como siempre, llegamos tarde.','No fim, como sempre, chegamos atrasados.','Al final fecha a história; como siempre dá o tom de ironia.','neutro')],
  quiz:Q('Como começar uma história com “acontece que…”?','Resulta que…',['Pasa a que…','Sucede de que…','Ocurre en que…'],'Resulta que… é o começo clássico de uma história: acontece que…')},
 [G+'descripcion-literaria-7a685d9e24f1']:{intro:'A descrição literária usa gerúndio e imagens; na fala, a gente descreve com comparações: era como…, tenía una luz…',lines:[
  L('El pueblo era precioso, como de postal.','A cidadezinha era linda, parecia cartão-postal.','Como de postal é “parecia cartão-postal”, para uma paisagem linda.'),
  L('Tenía una luz increíble al atardecer.','Tinha uma luz incrível no fim da tarde.','Al atardecer é ao entardecer, no fim da tarde.','neutro'),
  L('Las calles estaban desiertas.','As ruas estavam desertas.','Desierto, para lugares, é vazio, deserto: calles desiertas.','neutro'),
  L('Olía a pan recién hecho.','Tinha cheiro de pão fresquinho.','Oler a é ter cheiro de; recién hecho = recém-feito.')],
  quiz:Q('Como dizer “tinha cheiro de café”?','Olía a café.',['Olía de café.','Olía café.','Tenía olor de café a.'],'Oler a + coisa diz o cheiro: olía a café (tinha cheiro de café).')},
 [G+'metaforas-efa8f95efcb2']:{intro:'Comparações do dia a dia: está que echa chispas, más listo que el hambre, como pez en el agua.',lines:[
  L('Mi jefe está que echa chispas.','Meu chefe está soltando fogo pelas ventas.','Estar que echa chispas é estar furioso, soltando faíscas.','gíria'),
  L('Se siente como pez en el agua.','Ele se sente como peixe na água.','Como pez en el agua é igual ao português: à vontade.','neutro'),
  L('Es más listo que el hambre.','Ele é muito esperto.','Más listo que el hambre é espertíssimo, uma expressão popular.'),
  L('Estoy como una moto.','Estou elétrico.','Estar como una moto é estar elétrico, agitado, cheio de energia.','gíria')],
  quiz:Q('Se alguém “está como una moto”, ele está:','muito agitado ou elétrico.',['muito rápido no trânsito.','muito cansado.','muito barulhento por causa do carro.'],'Estar como una moto = cheio de energia, agitado.')},
 [G+'lenguaje-periodistico-60af1f61ce4c']:{intro:'A imprensa tira artigos e verbos; na conversa, contamos a mesma notícia com frases completas.',lines:[
  L('Aprobada la reforma laboral.','Aprovada a reforma trabalhista.','Manchetes cortam o verbo e usam o particípio: aprobada la reforma.','neutro'),
  L('¿Te has enterado? Han aprobado la reforma.','Você ficou sabendo? Aprovaram a reforma.','Enterarse é ficar sabendo; na fala, a notícia vira ativa: han aprobado.'),
  L('Según fuentes oficiales, no hay heridos.','Segundo fontes oficiais, não há feridos.','Según fuentes oficiales é fórmula de notícia: segundo fontes oficiais.','neutro'),
  L('Dicen que no ha habido heridos.','Dizem que não houve feridos.','Dicen que… é a versão falada de uma notícia: dizem que…')],
  quiz:Q('Como contar uma notícia a um amigo, de forma natural?','¿Te has enterado de que han subido los precios?',['Subidos los precios, según fuentes.','Precios: subida confirmada.','Se informa de la subida de precios.'],'¿Te has enterado de que…? é o jeito natural de contar uma novidade.')},
 [G+'titulares-413696f74b30']:{intro:'Manchetes usam particípio e presente; ao comentar, usamos o perfecto: ¿Has visto que han rescatado…?',lines:[
  L('Rescatado un excursionista en Gredos.','Resgatado um trilheiro na serra de Gredos.','Manchete com particípio no começo: rescatado un excursionista.','neutro'),
  L('Han rescatado a un chico en la montaña.','Resgataram um rapaz na montanha.','Na fala, a ativa com sujeito vago conta a notícia: han rescatado.'),
  L('Sube el precio de la luz.','Sobe o preço da energia.','Manchetes usam o presente para o que acabou de acontecer: sube el precio.','neutro'),
  L('La luz está por las nubes.','A conta de luz está nas alturas.','Estar por las nubes é estar nas alturas, caríssimo.','gíria')],
  quiz:Q('O que quer dizer “la luz está por las nubes”?','A conta de luz está caríssima.',['Está faltando luz.','O céu está nublado.','A luz está muito forte.'],'Estar por las nubes é estar caríssimo, nas alturas.')},
 [G+'discurso-reportado-6057b0697b25']:{intro:'A imprensa usa aseguró, afirmó, señaló. Na fala, quase sempre: dijo que, dice que, comenta que.',lines:[
  L('El ministro aseguró que bajarán los impuestos.','O ministro garantiu que os impostos vão baixar.','Asegurar que é garantir; o futuro bajarán mantém a promessa.','neutro'),
  L('Dice que va a bajar los impuestos, ya veremos.','Diz que vai baixar os impostos, vamos ver.','Ya veremos no fim mostra desconfiança: vamos ver.'),
  L('Me ha comentado que se muda.','Ele me contou que vai se mudar.','Comentar é mencionar, contar de passagem: me ha comentado.'),
  L('Según ella, todo fue un malentendido.','Segundo ela, foi tudo um mal-entendido.','Según + pessoa atribui a versão: segundo ela.','neutro')],
  quiz:Q('Como recontar, falando, “a prefeita afirmou que haverá mais ônibus”?','La alcaldesa dijo que iba a haber más autobuses.',['La alcaldesa señaló haberá más autobuses.','La alcaldesa afirmó que hay habrá más autobuses.','La alcaldesa dijo que habrían más autobuses.'],'Na fala: dijo que + iba a haber. Haber impessoal fica no singular.')},
};
