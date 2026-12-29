// Espanhol C2 (Espanha): fala natural nas lições de gramática do C2. Edição de textos e
// norma editorial ficam de fora, porque tratam de escrita.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const G='fl-es-es-grammar-';
export const NATURAL_ES_C2={
 [G+'repaso-subjuntivo-20b7d0687ce1']:{intro:'Fórmulas fixas com subjuntivo que o nativo usa sem pensar: sea como sea, que yo sepa, como quieras, venga lo que venga.',lines:[
  L('Que yo sepa, no ha llamado nadie.','Que eu saiba, ninguém ligou.','Que yo sepa, com subjuntivo, limita a afirmação: pelo que sei.'),
  L('Sea como sea, hay que decidir hoy.','Seja como for, temos que decidir hoje.','Sea como sea; no formal, sea como fuere.'),
  L('Como quieras, a mí me da igual.','Como você quiser, para mim tanto faz.','Como quieras deixa a escolha com o outro; me da igual = tanto faz.'),
  L('Que yo recuerde, nunca dije eso.','Que eu me lembre, nunca disse isso.','Que yo recuerde é “que eu me lembre”: resguarda o que se afirma.','neutro')],
  quiz:Q('Como dizer “que eu saiba, a loja abre às dez”?','Que yo sepa, la tienda abre a las diez.',['Que yo sé, la tienda abre a las diez.','Que sepa yo de que la tienda abre a las diez.','Lo que yo sepa, la tienda abre a las diez.'],'Que yo sepa: fórmula fixa com subjuntivo.')},
 [G+'repaso-condicional-984b214e640d']:{intro:'Condicionais além do si: de + infinitivo, como + subjuntivo (ameaça), con que + subjuntivo (basta que).',lines:[
  L('Como no te des prisa, pierdes el tren.','Se você não se apressar, vai perder o trem.','Como + subjuntivo no começo é uma advertência: se você não…'),
  L('Con que me avises, vale.','É só me avisar que está tudo bem.','Con que + subjuntivo é “basta que”: con que me avises.'),
  L('De haberlo sabido, no venía.','Se eu soubesse, não tinha vindo.','De + infinitivo composto; imperfeito na fala.'),
  L('Como vuelvas a hacerlo, me enfado.','Se você fizer isso de novo, eu fico bravo.','Como + subjuntivo também ameaça de leve: se fizer de novo…')],
  quiz:Q('Como dizer “se você chegar tarde, a gente vai sem você” em tom de aviso?','Como llegues tarde, nos vamos sin ti.',['Como llegas tarde, nos vamos sin ti.','Como llegarás tarde, nos vamos sin ti.','Como si llegues tarde, nos vamos sin ti.'],'Como + subjuntivo funciona como si, com tom de advertência.')},
 [G+'concordancia-de-tiempos-0794dd0d5bd8']:{intro:'Recontar uma conversa longa exige encadear tempos: Me dijo que le habían contado que…',lines:[
  L('Me dijo que le habían dicho que lo iban a ascender.','Ele me disse que tinham falado para ele que iam promovê-lo.','O relato dentro do relato recua os tempos: habían dicho, iban a ascender.'),
  L('Me prometió que, cuando volviera, lo hablaríamos.','Ele me prometeu que, quando voltasse, a gente conversaria.','Cuando + imperfeito do subjuntivo + condicional.','neutro'),
  L('Pensaba que ya lo habrías hecho.','Achei que você já teria feito.','Condicional composto como futuro do passado.'),
  L('Me pidió que, si podía, le llamara.','Ela me pediu que, se eu pudesse, ligasse para ela.','No relato de um pedido, si podía e llamara seguem o passado de pidió.')],
  quiz:Q('Como recontar “ele disse: quando eu chegar, te ligo”?','Dijo que cuando llegara me llamaría.',['Dijo que cuando llegue me llamará.','Dijo que cuando llegaba me llamaba.','Dijo que cuando llegaría me llamara.'],'Llegue vira llegara; llamaré vira llamaría.')},
 [G+'estilo-literario-8242f5fb4c28']:{intro:'O estilo literário inverte a ordem e usa vocabulário raro; na fala, aparece citado ou com ironia.',lines:[
  L('Érase una vez un pueblo perdido.','Era uma vez uma cidadezinha perdida.','Érase una vez é a abertura tradicional dos contos: era uma vez.','neutro'),
  L('En un lugar de la Mancha…','Num lugar da Mancha…','Abertura do Quixote, citada em conversa.','neutro'),
  L('Y colorín colorado, este cuento se ha acabado.','E entrou por uma porta, saiu pela outra.','Colorín colorado é o fecho tradicional dos contos infantis.'),
  L('Hablas como un libro abierto.','Você fala como um livro.','Hablar como un libro é falar de modo culto, como um livro; abierto reforça.')],
  quiz:Q('Como os contos infantis espanhóis terminam?','Y colorín colorado, este cuento se ha acabado.',['Y fueron felices para siempre jamás amén.','Y se acabó lo que se daba en el cuento.','Fin del cuento colorado.'],'Y colorín colorado, este cuento se ha acabado é o fecho clássico dos contos.')},
 [G+'voz-narrativa-7d30c7e4ba1b']:{intro:'Na fala, a segunda pessoa genérica narra experiências: llegas, te sientas y nadie te atiende.',lines:[
  L('Llegas, te sientas y nadie te atiende.','Você chega, senta e ninguém te atende.','O tú genérico fala de qualquer pessoa, como o “você” do português.'),
  L('Te pasas el día trabajando y para qué.','A gente passa o dia trabalhando e para quê.','Tú genérico num desabafo: a gente passa o dia trabalhando.'),
  L('Uno se acostumbra a todo.','A gente se acostuma com tudo.','Uno é um sujeito genérico mais distante que tú: a gente.','neutro'),
  L('Y yo, pues nada, aguantando.','E eu, fazer o quê, aguentando.','Pues nada + gerúndio narra a si mesmo de modo bem oral: aguentando.')],
  quiz:Q('Em “llegas a casa y no hay nadie”, o tú se refere a:','qualquer pessoa, de forma genérica.',['ao ouvinte, obrigatoriamente.','a um personagem chamado Tú.','a quem fala, de forma formal.'],'O tú genérico é muito usado para contar experiências.')},
 [G+'recursos-estilisticos-6db23b6fb5e0']:{intro:'Recursos de estilo vivos na fala: ritmo de três (vine, vi y me fui), paralelismos, frases curtas para impacto.',lines:[
  L('Vine, vi y me fui.','Vim, vi e fui embora.','Paródia de llegué, vi, vencí, a frase atribuída a Júlio César.'),
  L('Ni come ni deja comer.','Nem come nem deixa comer.','Ni… ni… cria um paralelismo de ditado: nem come nem deixa comer.'),
  L('Mucho ruido y pocas nueces.','Muito barulho por nada.','Mucho ruido y pocas nueces é uma antítese fixa: muito barulho por nada.'),
  L('Dicho y hecho.','Dito e feito.','Dicho y hecho é “dito e feito”: a ação veio logo depois da fala.','neutro')],
  quiz:Q('Qual expressão equivale a “muito barulho por nada”?','Mucho ruido y pocas nueces.',['Mucho grito y pocas palabras.','Mucho ruido para nada hecho.','Poco ruido y muchas nueces.'],'Mucho ruido y pocas nueces equivale a “muito barulho por nada”.')},
 [G+'equivalencia-385e3ca1ec2a']:{intro:'Traduzir é trocar a estrutura: tengo sueño (estou com sono), me da igual (tanto faz), echar de menos (sentir falta).',lines:[
  L('Me pongo nervioso.','Fico nervoso.','Ponerse = ficar, para emoção passageira.'),
  L('Me da lo mismo.','Tanto faz.','Me da lo mismo é variante de me da igual: tanto faz.'),
  L('Tengo prisa.','Estou com pressa.','Tener prisa é ter pressa; prisa é falso amigo de “prisão”.'),
  L('Me hace falta un descanso.','Estou precisando de um descanso.','Hacer falta funciona como gustar: me hace falta (preciso de).')],
  quiz:Q('Como dizer “estou com saudade da minha família”?','Echo de menos a mi familia.',['Tengo saudade de mi familia.','Extraño de menos a mi familia.','Echo menos a mi familia de.'],'Na Espanha, echar de menos; na América, extrañar.')},
 [G+'matices-traduccion-84eb09dd6e33']:{intro:'Palavras sem tradução exata: sobremesa, estrenar, madrugar, el finde. O tradutor explica em vez de copiar.',lines:[
  L('Hoy estreno zapatos.','Hoje vou usar sapato novo pela primeira vez.','Estrenar é usar algo pela primeira vez; também é estrear.'),
  L('Odio madrugar.','Odeio acordar cedo.','Madrugar é acordar cedo; a madrugada é la madrugada.'),
  L('¿Qué haces este finde?','O que você vai fazer neste fim de semana?','O presente pergunta planos; finde é fin de semana.','gíria'),
  L('Me da mucha pereza salir.','Estou com muita preguiça de sair.','Dar pereza é dar preguiça e funciona como gustar.')],
  quiz:Q('O que quer dizer “estrenar un coche”?','Usar um carro novo pela primeira vez.',['Estrear um carro num filme.','Bater o carro.','Vender um carro.'],'Estrenar é usar algo pela primeira vez: estrenar un coche.')},
 [G+'falsos-amigos-b68bf3db0580']:{intro:'Falsos amigos que pegam brasileiros: embarazada (grávida), exquisito (delicioso), polvo (pó), oficina (escritório).',lines:[
  L('Está embarazada de tres meses.','Ela está grávida de três meses.','Embarazada é grávida, falso amigo clássico de “embaraçada”.'),
  L('La paella está exquisita.','A paella está deliciosa.','Exquisito é delicioso, falso amigo de “esquisito”.'),
  L('Voy a la oficina.','Vou para o escritório.','Oficina é escritório, falso amigo; a oficina mecânica é el taller.'),
  L('Estoy constipado.','Estou resfriado.','Constipado = resfriado, não com prisão de ventre.')],
  quiz:Q('Se um espanhol diz “la comida está exquisita”, ele quer dizer que:','A comida está deliciosa.',['A comida está esquisita.','A comida está estragada.','A comida está fria.'],'Exquisito = delicioso. Esquisito em espanhol é raro.')},
 [G+'lexicon-historico-455c52c1d23b']:{intro:'O espanhol guarda pares de palavras da mesma origem latina: lleno e pleno, llamar e clamar. Uma é popular, a outra culta.',lines:[
  L('El bar estaba lleno.','O bar estava cheio.','Lleno é a forma popular, que evoluiu do latim plenus.'),
  L('Estoy en plena forma.','Estou em plena forma.','Pleno é a forma culta, que veio direto do latim plenus.','neutro'),
  L('Te llamo luego.','Te ligo depois.','Llamar é a forma popular, que evoluiu do latim clamare.'),
  L('El pueblo clama justicia.','O povo clama por justiça.','Clamar é a forma culta de clamare, ao lado da popular llamar.','neutro')],
  quiz:Q('Qual palavra é a forma popular (e mais usada na fala) do latim plenus?','lleno',['pleno','plenario','plenitud'],'Lleno é a forma popular de plenus; pleno é a forma culta.')},
 [G+'arabismos-eef3184be17c']:{intro:'Mais de quatro mil palavras do espanhol vêm do árabe, muitas também do português: aceite, almohada, ojalá, azúcar.',lines:[
  L('¿Me pasas el aceite?','Você me passa o azeite?','Aceite é azeite, do árabe az-zait; aceituna é a azeitona.'),
  L('Esta almohada es durísima.','Esse travesseiro é duríssimo.','Almohada, do árabe, é o travesseiro, não a almofada.'),
  L('Ojalá salga bien.','Tomara que dê certo.','Ojalá vem do árabe e significava algo como “se Deus quiser”.'),
  L('Sin azúcar, por favor.','Sem açúcar, por favor.','Azúcar é arabismo comum ao português e pode ser masculino ou feminino.','neutro')],
  quiz:Q('“Almohada”, palavra de origem árabe, significa:','travesseiro',['almofada de sofá','almoço','armário'],'Almohada = travesseiro; cojín = almofada.')},
 [G+'indigenismos-5a4179c2f08c']:{intro:'Palavras indígenas que viraram globais: chocolate, tomate, aguacate (náuatle), patata, huracán (taíno).',lines:[
  L('¿Le pongo aguacate?','Coloco abacate?','Aguacate, o abacate, vem do náuatle, a língua dos astecas.'),
  L('Un chocolate con churros, por favor.','Um chocolate com churros, por favor.','Chocolate vem do náuatle; na Espanha, toma-se com churros.','neutro'),
  L('Se acerca un huracán.','Está chegando um furacão.','Huracán vem do taíno, língua indígena do Caribe.','neutro'),
  L('¿Tienes chicle?','Você tem chiclete?','Chicle vem do náuatle e é o chiclete, a goma de mascar.')],
  quiz:Q('Qual destas palavras vem do náuatle, a língua dos astecas?','aguacate',['almohada','aceite','azúcar'],'Aguacate, tomate e chocolate vêm do náuatle.')},
 [G+'generos-textuales-3c3092550c22']:{intro:'O mesmo fato muda de forma: num estudo, “se observa”; num WhatsApp, “tío, ¿has visto?”.',lines:[
  L('Se observa una tendencia al alza.','Observa-se uma tendência de alta.','Se observa… e al alza dão o tom de artigo ou relatório.','neutro'),
  L('Tío, ¿has visto cómo ha subido todo?','Cara, você viu como subiu tudo?','Tío e has visto dão o tom de mensagem entre amigos.','gíria'),
  L('Estimado señor García:','Prezado senhor García:','Em carta formal, a saudação termina com dois-pontos, não vírgula.','neutro'),
  L('¡Hola, Pablo! ¿Qué tal todo?','Oi, Pablo! Tudo certo?','Em e-mail informal, ¡Hola, Pablo! leva vírgula antes do nome.')],
  quiz:Q('Como começar uma carta formal em espanhol?','Estimado señor García:',['Querido señor García,','Hola señor García,','Muy señor García mío,'],'A carta formal abre com Estimado + nome e termina com dois-pontos.')},
 [G+'creatividad-linguistica-a14d87f2387b']:{intro:'O espanhol cria verbos novos o tempo todo: wasapear, googlear, hacer un selfi, stalkear.',lines:[
  L('Te wasapeo cuando llegue.','Te mando mensagem quando chegar.','Wasapear é mandar mensagem pelo WhatsApp; cuando llegue = quando eu chegar.','gíria'),
  L('Lo he googleado y no sale nada.','Pesquisei no Google e não aparece nada.','Googlear é pesquisar no Google; no sale nada = não aparece nada.','gíria'),
  L('Deja de stalkearle.','Para de stalkear ele.','Stalkear é espionar alguém nas redes; dejar de = parar de.','gíria'),
  L('Nos hicimos un selfi.','A gente tirou uma selfie.','Selfi, com i, é a forma que a RAE recomenda.')],
  quiz:Q('Como dizer “te mando um zap mais tarde”?','Te wasapeo luego.',['Te zapeo luego.','Te mando un wasapear luego.','Te whatsappé luego.'],'Wasapear é mandar mensagem pelo WhatsApp, verbo usado na Espanha.')},
 [G+'expresion-matizada-36687c58eec1']:{intro:'Nuance na fala: igual sí, igual no; no es que no quiera, es que…; no digo que no.',lines:[
  L('No es que no quiera, es que no puedo.','Não é que eu não queira, é que não posso.','No es que + subjuntivo nega a razão suposta; es que + indicativo dá a real.'),
  L('No digo que no, pero…','Não estou dizendo que não, mas…','No digo que no, pero… concede em parte antes de objetar.'),
  L('Igual sí, igual no.','Pode ser que sim, pode ser que não.','Igual sí, igual no expressa incerteza total: pode ser que sim, pode ser que não.','gíria'),
  L('Cabe la posibilidad de que se retrase.','Existe a possibilidade de que atrase.','Cabe la posibilidad de que + subjuntivo é formal: existe a possibilidade.','neutro')],
  quiz:Q('Como dizer “não é que eu esteja bravo, é que estou cansado”?','No es que esté enfadado, es que estoy cansado.',['No es que estoy enfadado, es que estoy cansado.','No es que estaría enfadado, es que estoy cansado.','No es de que esté enfadado, estoy cansado.'],'No es que + subjuntivo nega a razão suposta.')},
 [G+'integracion-gramatical-0ea32e0441b9']:{intro:'No C2, várias estruturas cabem numa frase só, como na fala real: Ya que estás, ¿me traes…?',lines:[
  L('Ya que estás, ¿me traes un vaso?','Já que você está aí, me traz um copo?','Ya que estás é “já que você está aí”, para pedir de carona.'),
  L('Si llego a saber que venías, te espero.','Se eu soubesse que você vinha, teria esperado.','Si llego a saber… te espero é uma hipótese no passado, bem coloquial.'),
  L('Por mucho que lo intente, no me sale.','Por mais que eu tente, não sai.','Salirle algo a alguien é dar certo: no me sale (não consigo).'),
  L('Lo que más me fastidia es que no avise.','O que mais me irrita é que ele não avisa.','Lo que me fastidia es que + subjuntivo: o que me irrita é que…')],
  quiz:Q('Como dizer “já que você vai, compra pão”?','Ya que vas, compra pan.',['Ya que vayas, compra pan.','Ya que irás, compras pan.','Ya que ir, compra pan.'],'Ya que + indicativo, pois o fato é real.')},
 [G+'fluidez-nativa-c15abe28dd5d']:{intro:'A fluência nativa tem marcadores: pues nada, ya ves, en fin, nada, que…, ¿sabes?',lines:[
  L('Pues nada, otro día será.','Bom, fica para outro dia.','Pues nada encerra com resignação: bom, fica para outro dia.'),
  L('Ya ves, cosas que pasan.','Pois é, acontece.','Ya ves é “pois é”; cosas que pasan = acontece.'),
  L('En fin, ¿qué le vamos a hacer?','Enfim, fazer o quê?','¿Qué le vamos a hacer? expressa resignação: fazer o quê?'),
  L('Es que no sé, ¿sabes?','É que eu não sei, sabe?','¿Sabes? no fim é uma muleta da fala: sabe?')],
  quiz:Q('Qual expressão encerra um assunto com resignação (“bom, deixa pra lá”)?','Pues nada.',['Pues todo.','Pues ya nada no.','Nada pues sí.'],'Pues nada encerra com resignação: bom, deixa pra lá.')},
 [G+'hispanidad-contemporanea-ebb808d09feb']:{intro:'O espanhol tem mais de 500 milhões de falantes nativos e muitos centros: Madri, Cidade do México, Buenos Aires, Bogotá.',lines:[
  L('En México se dice así.','No México se fala assim.','Cada país tem suas formas, e todas são aceitas no espanhol.','neutro'),
  L('Las dos formas son correctas.','As duas formas estão corretas.','A visão pan-hispânica aceita variantes de vários países.','neutro'),
  L('Allí lo llaman de otra manera.','Lá chamam de outro jeito.','Llamar de otra manera é chamar de outro jeito: variação de nomes.'),
  L('Todos nos entendemos.','Todo mundo se entende.','Apesar das variações, os falantes de espanhol se entendem.')],
  quiz:Q('Segundo a visão pan-hispânica, “carro” (América) e “coche” (Espanha) são:','duas formas corretas.',['carro é erro.','coche é erro.','palavras de idiomas diferentes.'],'A norma é policêntrica: várias formas válidas.')},
 [G+'politica-linguistica-es-fd25c51ecd79']:{intro:'O espanhol convive com outras línguas: catalão, galego, basco na Espanha; guarani no Paraguai; quéchua nos Andes.',lines:[
  L('En Barcelona se habla catalán y castellano.','Em Barcelona se fala catalão e castelhano.','Na Catalunha, catalão e castelhano são línguas oficiais.','neutro'),
  L('En Paraguay casi todo el mundo habla guaraní.','No Paraguai quase todo mundo fala guarani.','No Paraguai, o guarani é cooficial e muito falado.','neutro'),
  L('Mi abuela solo hablaba gallego.','Minha avó só falava galego.','O galego, da Galícia, é muito próximo do português.'),
  L('Agur, ¡hasta luego!','Tchau, até logo!','Agur = tchau em basco, ouvido no País Basco.')],
  quiz:Q('Qual língua da Espanha é mais próxima do português?','galego',['basco','catalão','aranês'],'O galego e o português nasceram da mesma língua medieval.')},
 [G+'evolucion-digital-es-f23604547738']:{intro:'Na internet, o espanhol abrevia: q (que), xq (porque), tb (también), jajaja. E absorve anglicismos: hacer match, el link.',lines:[
  L('xq no me contestas?','pq você não me responde?','Xq é a abreviação de por qué ou porque em mensagens.','gíria'),
  L('Jajaja, qué bueno.','Kkkk, muito bom.','Jajaja é a risada escrita em espanhol: o j soa como o r forte.','gíria'),
  L('Te paso el enlace.','Te passo o link.','Enlace é a forma recomendada; link também se usa.'),
  L('Hicimos match en la app.','A gente deu match no app.','Hacer match é anglicismo de aplicativos de encontro: deu match.','gíria')],
  quiz:Q('Como se escreve a risada em mensagens em espanhol?','jajaja',['kkkk','hahaha só','rsrsrs'],'O j espanhol soa como o h aspirado: jajaja.')},
};
