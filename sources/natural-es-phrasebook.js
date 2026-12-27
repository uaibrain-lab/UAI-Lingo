// Espanhol (Espanha): fala natural nas lições de frases prontas (phrasebook) e de ortografia.
// As lições já ensinam a forma padrão; aqui entra o jeito que se ouve na rua, no bar e no WhatsApp.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const P='fl-es-es-';
export const NATURAL_ES_PHRASEBOOK={
 // A1
 [P+'phrasebook-greetings-part-1-14985ece4c62']:{intro:'Entre amigos, ninguém diz “¿Cómo está usted?”. Na Espanha, o cumprimento rápido é ¿Qué tal?, ¿Qué pasa? ou só ¡Buenas!',lines:[
  L('¿Qué tal? – Bien, ¿y tú?','Tudo bem? – Tudo, e você?','A resposta é curta; ninguém conta a vida.'),
  L('¡Buenas!','Opa! / Oi!','Serve para qualquer hora do dia, ao entrar numa loja ou num bar.','neutro'),
  L('¿Qué pasa, tío?','E aí, cara?','Muito comum entre jovens na Espanha.','gíria'),
  L('Tirando.','Vou levando.','Resposta para quando não está ótimo nem péssimo.')],
  quiz:Q('Você entra num bar à tarde. Qual cumprimento soa natural e serve para qualquer hora?','¡Buenas!',['¡Buenas noches, señor!','¡Hola, cómo está usted hoy!','¡Muy buenos días tenga!'],'¡Buenas! é o cumprimento curto mais usado na Espanha.')},
 [P+'phrasebook-greetings-part-2-d5b983496ab0']:{intro:'Na despedida, o espanhol usa muito ¡Hasta luego! mesmo sem planos de se ver logo, e ¡Venga! para encerrar uma conversa.',lines:[
  L('Venga, hasta luego.','Bom, até mais.','Venga marca que a conversa terminou.'),
  L('¡Nos vemos!','A gente se vê!','Despedida leve entre conhecidos.'),
  L('Un placer.','Foi um prazer.','Ao se despedir de alguém que acabou de conhecer.','neutro'),
  L('Dale recuerdos a tu madre.','Manda um abraço para sua mãe.','Dar recuerdos = mandar lembranças.')],
  quiz:Q('Como encerrar uma conversa de forma natural na Espanha?','Venga, hasta luego.',['Bueno, adiós para siempre.','Ya está, me voy de ti.','Termino, chao, gracias.'],'Venga + hasta luego é o fecho mais comum.')},
 [P+'phrasebook-greetings-part-3-0927df390458']:{intro:'Para perguntar o nome numa festa, ninguém usa “¿Cuál es su nombre?”. O natural é ¿Cómo te llamas? e responder só com o nome.',lines:[
  L('¿Cómo te llamas? – Lucas, ¿y tú?','Como você se chama? – Lucas, e você?','Basta o nome na resposta.'),
  L('Encantada, yo soy Marta.','Prazer, eu sou a Marta.','Encantada quando quem fala é mulher.','neutro'),
  L('Perdona, no he pillado tu nombre.','Desculpa, não peguei seu nome.','Pillar = pegar, entender (coloquial).'),
  L('¿De dónde eres? – De Brasil, de Belo Horizonte.','De onde você é? – Do Brasil, de Belo Horizonte.','Responda com o país e a cidade, sem verbo.')],
  quiz:Q('Você não entendeu o nome de alguém. O que diz?','Perdona, no he pillado tu nombre.',['Perdona, no he cogido tu cara.','Repite tu nombre ahora.','No me gusta tu nombre.'],'Pillar é muito usado na fala para “entender”.')},
 [P+'phrasebook-basic-requests-part-1-3537fd92717a']:{intro:'Para pedir que repitam, o espanhol usa muito ¿Perdona? ou ¿Cómo? com entonação de pergunta. ¿Qué? sozinho pode soar seco.',lines:[
  L('¿Perdona? No te he oído.','Oi? Não te ouvi.','¿Perdona? = “como?” educado.'),
  L('¿Cómo dices?','Como é que é?','Pedido de repetição comum.'),
  L('Más despacito, porfa.','Mais devagar, por favor.','Porfa = por favor, bem informal.'),
  L('¿Me echas una mano?','Você me dá uma mão?','Echar una mano = ajudar.')],
  quiz:Q('Como pedir ajuda de modo informal e natural?','¿Me echas una mano?',['¿Me tiras una mano?','¿Me das la mano?','¿Me pones una mano?'],'Echar una mano = dar uma mão, ajudar.')},
 [P+'phrasebook-basic-requests-part-2-51cd5041e718']:{intro:'No dia a dia, “gracias” vem muitas vezes reforçado: mil gracias, gracias, majo. E para responder, além de de nada, ouve-se nada, hombre.',lines:[
  L('Mil gracias, de verdad.','Muito obrigado, de verdade.','Mil gracias reforça o agradecimento.'),
  L('Nada, hombre, no hay de qué.','Imagina, não há de quê.','Hombre aqui não é só para homens: é um reforço.'),
  L('Gracias, majo.','Obrigado, querido.','Majo/maja = simpático; carinhoso.'),
  L('¿Me dejas pasar?','Dá licença?','Para pedir passagem num corredor ou no metrô.','neutro')],
  quiz:Q('Alguém te agradece. Qual resposta soa natural na Espanha?','Nada, hombre.',['Nada a ti.','Por nada de nada.','Gracias igual.'],'Nada, hombre é muito comum como “imagina”.')},
 [P+'phrasebook-numbers-time-a1-part-1-22530086d5b6']:{intro:'Na fala, horas e preços encurtam: ¿Qué hora tienes?, a las cinco y pico, son diez pavos (gíria para euros).',lines:[
  L('¿Qué hora tienes?','Que horas você tem?','Forma muito comum de perguntar as horas.'),
  L('Son las cinco y pico.','São cinco e pouco.','Y pico = e pouco.'),
  L('Quedamos a las ocho en punto.','Combinamos às oito em ponto.','En punto = em ponto.','neutro'),
  L('Me ha costado diez pavos.','Me custou dez paus.','Pavos = euros, gíria.','gíria')],
  quiz:Q('Como dizer “são sete e pouco”?','Son las siete y pico.',['Son las siete y poco.','Son las siete y algo poco.','Son siete horas y pico.'],'Y pico indica alguns minutos depois da hora.')},
 [P+'phrasebook-numbers-time-a1-part-2-1b31b62b612f']:{intro:'Ao pagar, o diálogo é curto: ¿Con tarjeta?, ¿Me cobras?, Quédate con el cambio. Na Espanha, o garçom espera que você peça a conta.',lines:[
  L('¿Me cobras, por favor?','Pode me cobrar, por favor?','Forma comum de pedir para pagar.'),
  L('¿Efectivo o tarjeta?','Dinheiro ou cartão?','Pergunta do caixa.','neutro'),
  L('Quédate con el cambio.','Fica com o troco.','Gorjeta pequena e informal.'),
  L('¿Se puede pagar con el móvil?','Dá para pagar com o celular?','Móvil = celular.','neutro')],
  quiz:Q('Como pedir a conta de modo natural num bar?','¿Me cobras, por favor?',['¿Me pagas, por favor?','¿Me cuentas, por favor?','¿Me cobro, por favor?'],'Cobrar = cobrar; quem paga é você, quem cobra é o garçom.')},
 [P+'phrasebook-shopping-basic-a1-part-1-22d5cfb4b963']:{intro:'Nas lojas da Espanha, o vendedor pergunta ¿Te puedo ayudar? e a resposta natural é Solo estoy mirando. Para pedir, o condicional vira quería.',lines:[
  L('Nada, solo estoy echando un vistazo.','Nada, só estou dando uma olhada.','Echar un vistazo = dar uma olhada.'),
  L('¿Lo tenéis en una talla más?','Vocês têm um número maior?','Tenéis = vocês têm, na Espanha.'),
  L('Me lo quedo.','Vou levar.','Quedarse algo = ficar com, comprar.'),
  L('Está de oferta, ¿no?','Está em promoção, né?','De oferta = em promoção.','neutro')],
  quiz:Q('Você decidiu comprar uma camisa. O que diz?','Me la quedo.',['Me quedo a ella.','La quedo.','Quedo con ella.'],'Quedarse + pronome: me la quedo.')},
 [P+'phrasebook-shopping-basic-a1-part-2-0689badb0d83']:{intro:'Para trocar ou devolver, as palavras são cambiar e devolver, e o comprovante é el tique ou el ticket.',lines:[
  L('¿Me das el tique, por favor?','Me dá a notinha, por favor?','Tique = comprovante de compra.'),
  L('¿Lo puedo cambiar si no me queda bien?','Posso trocar se não ficar bom?','Pergunta comum antes de comprar roupa.','neutro'),
  L('Quería devolver esto.','Queria devolver isto.','Devolver = devolver; o dinheiro volta.','neutro'),
  L('¿Hay otro color?','Tem outra cor?','Pergunta curta e natural.')],
  quiz:Q('Como pedir o comprovante da compra?','¿Me das el tique?',['¿Me das la nota fiscal?','¿Me das la factura de vida?','¿Me das el cupón?'],'Na Espanha, o comprovante do caixa é el tique.')},
 [P+'phrasebook-asking-directions-a1-part-1-48bfa2d8dbb6']:{intro:'Ao pedir direção, começa-se com Perdona e quem responde costuma usar seguir, coger e la primera a la derecha.',lines:[
  L('Perdona, ¿sabes dónde hay una farmacia?','Desculpa, sabe onde tem uma farmácia?','Hay para algo que existe por perto.'),
  L('Sigue recto y coge la segunda a la izquierda.','Segue reto e pega a segunda à esquerda.','Na Espanha, coger = pegar, sem duplo sentido.'),
  L('Está aquí mismo, a la vuelta de la esquina.','É aqui pertinho, virando a esquina.','A la vuelta de la esquina = virando a esquina.'),
  L('Ni idea, no soy de aquí.','Não faço ideia, não sou daqui.','Resposta comum de turista.')],
  quiz:Q('Como dizer “pega a primeira à direita” na Espanha?','Coge la primera a la derecha.',['Agarra la primera derecha a.','Toma derecha primera la.','Cogemos la primera de derecha.'],'Coger é o verbo usual na Espanha.')},
 [P+'phrasebook-asking-directions-a1-part-2-55b1151de6b5']:{intro:'Distâncias se dizem em minutos: está a diez minutos andando. Quem conhece o bairro também usa referências: al lado del bar, donde el semáforo.',lines:[
  L('Está a diez minutos andando.','Fica a dez minutos a pé.','Andando = a pé.'),
  L('Justo donde el semáforo.','Bem ali onde fica o semáforo.','Donde + lugar = onde fica.'),
  L('No tiene pérdida.','Não tem erro.','Diz-se quando o caminho é fácil.'),
  L('Mejor coge el metro, que está lejos.','Melhor pegar o metrô, que é longe.','Que aqui explica a razão.')],
  quiz:Q('Como dizer “não tem erro” ao explicar um caminho fácil?','No tiene pérdida.',['No tiene error ninguno.','No pierde nada.','Es sin perder.'],'No tiene pérdida é a expressão fixa.')},
 // A2
 [P+'grammar-acentuacion-general-b619e3f4a112']:{intro:'No WhatsApp, muita gente esquece os acentos, mas eles mudam o sentido: hablo (falo) e habló (falou), esta (esta) e está (está).',lines:[
  L('Ya llegó, está en la puerta.','Já chegou, está na porta.','Llegó com acento é passado; está com acento é verbo.','neutro'),
  L('¿Tú vienes o qué?','Você vem ou não?','Tú com acento é pronome; tu sem acento é possessivo.'),
  L('Mándame un mensaje cuando llegues.','Me manda mensagem quando chegar.','Mándame leva acento por ser proparoxítona.'),
  L('Sí, sí, ya lo sé.','Sim, sim, eu já sei.','Sí com acento é afirmação; si sem acento é condição.')],
  quiz:Q('Em qual frase o acento muda o sentido para passado?','Ayer habló con su jefe.',['Ayer hablo con su jefe.','Ayer hablá con su jefe.','Ayer háblo con su jefe.'],'Habló (3ª pessoa do passado) é aguda e leva acento.')},
 [P+'grammar-b-v-basico-c9f2b5dd4e96']:{intro:'Na fala, b e v soam igual, por isso os espanhóis perguntam ¿con be o con uve? ao soletrar. Na escrita, a diferença conta.',lines:[
  L('¿Vienes o no?','Você vem ou não?','Venir com v.'),
  L('Iba a llamarte, pero se me olvidó.','Eu ia te ligar, mas esqueci.','Iba (de ir) com b.'),
  L('¿Con be o con uve?','Com b ou com v?','Pergunta típica ao soletrar.'),
  L('Te lo escribo luego.','Te escrevo depois.','Escribir com b.')],
  quiz:Q('Como os espanhóis perguntam se uma palavra tem b ou v?','¿Con be o con uve?',['¿Con be o con ve?','¿Con be alta o baja?','¿Con b o con v corta?'],'Na Espanha, v se chama uve.')},
 [P+'phrasebook-restaurant-a2-part-1-79c0477e9a87']:{intro:'No bar, o pedido é direto e não soa rude: ¿Me pones una caña?, ponme un café. O garçom pergunta ¿Qué os pongo?',lines:[
  L('¿Me pones una caña, por favor?','Me vê um chope, por favor?','Caña = chope pequeno.'),
  L('¿Qué os pongo?','O que vai ser para vocês?','Pergunta do garçom a um grupo.'),
  L('Para picar, unas bravas.','Para beliscar, umas batatas bravas.','Picar = beliscar.'),
  L('¿Nos traes la carta?','Traz o cardápio para a gente?','La carta = o cardápio.','neutro')],
  quiz:Q('Como pedir um chope num bar espanhol?','¿Me pones una caña?',['¿Me haces una cerveza?','¿Me echas un chop?','¿Me vendes una caña?'],'Poner é o verbo natural para pedir no bar.')},
 [P+'phrasebook-restaurant-a2-part-2-830d6640c7b4']:{intro:'No fim da refeição, ouvem-se frases como ¿Algo más?, ¿Os ha gustado? e Estaba todo buenísimo. Gorjeta na Espanha é opcional.',lines:[
  L('Estaba todo buenísimo.','Estava tudo ótimo.','Elogio comum ao garçom.'),
  L('¿Os ha gustado?','Vocês gostaram?','Pergunta do garçom.'),
  L('¿Me pones un cortado?','Me vê um café pingado?','Cortado = café com um pouco de leite.'),
  L('Invito yo, que me toca.','Eu pago, que é minha vez.','Invitar = pagar para os outros.')],
  quiz:Q('Como dizer “eu pago” para o grupo?','Invito yo.',['Pago a vosotros.','Te pago yo a ti.','Yo convido.'],'Invitar = pagar a conta dos outros.')},
 [P+'phrasebook-transport-booking-a2-part-1-774d4c79ec51']:{intro:'Nas estações, ouvem-se avisos curtos e muita gente pergunta ¿Este para en…? ou ¿Me bajo aquí? Na Espanha, o ônibus é el autobús ou el bus.',lines:[
  L('¿Este autobús para en la plaza?','Este ônibus para na praça?','Parar en = parar em.','neutro'),
  L('Me bajo en la próxima.','Desço na próxima.','Bajarse = descer.'),
  L('Se me ha escapado el tren.','Perdi o trem.','Escaparse = sair antes de você chegar.'),
  L('¿Me dejas pasar? Me bajo aquí.','Dá licença? Vou descer aqui.','No ônibus ou metrô cheio.')],
  quiz:Q('Como dizer “desço na próxima”?','Me bajo en la próxima.',['Bajo yo la próxima.','Me desciendo próxima.','Salgo próxima parada yo.'],'Bajarse (de) = descer do transporte.')},
 [P+'phrasebook-transport-booking-a2-part-2-79437bba12b0']:{intro:'No hotel, as perguntas práticas são curtas: ¿A qué hora hay que dejar la habitación?, ¿Hay wifi?, ¿Me guardáis la maleta?',lines:[
  L('¿A qué hora hay que dejar la habitación?','A que horas tem que deixar o quarto?','Check-out em linguagem do dia a dia.','neutro'),
  L('¿Me guardáis la maleta hasta la tarde?','Vocês guardam minha mala até a tarde?','Muito útil no último dia.'),
  L('¿Cuál es la clave del wifi?','Qual é a senha do wi-fi?','Clave = senha.'),
  L('La ducha no va.','O chuveiro não funciona.','No va = não funciona.')],
  quiz:Q('Como dizer que algo não funciona, do jeito coloquial?','No va.',['No anda bien funcionar.','No va de funcionar.','No camina.'],'Ir também significa funcionar: la tele no va.')},
 [P+'phrasebook-weather-talk-a2-part-1-a354e70d5b71']:{intro:'Falar do tempo é conversa de elevador também na Espanha: ¡Qué calor!, hace un frío que pela, está el día raro.',lines:[
  L('¡Qué calor hace hoy!','Que calor hoje!','Comentário de elevador.'),
  L('Hace un frío que pela.','Está um frio de rachar.','Expressão fixa.'),
  L('Parece que va a llover.','Parece que vai chover.','Para comentar o céu.','neutro'),
  L('Está el día un poco raro.','O dia está meio estranho.','Nem sol nem chuva.')],
  quiz:Q('Como dizer “está um frio de rachar”?','Hace un frío que pela.',['Está un frío de romper.','Hace frío que corta piel.','Hay un frío partido.'],'Hace un frío que pela é a expressão espanhola.')},
 [P+'phrasebook-weather-talk-a2-part-2-2d3075da348d']:{intro:'A previsão aparece em frases como dicen que mañana va a llover, han dado lluvia e estamos a treinta grados.',lines:[
  L('Han dado lluvia para el fin de semana.','A previsão é de chuva no fim de semana.','Dar = prever, na fala.'),
  L('Estamos a treinta grados.','Está fazendo trinta graus.','Estar a + temperatura.'),
  L('Coge un paraguas, por si acaso.','Leva um guarda-chuva, por via das dúvidas.','Por si acaso = por via das dúvidas.'),
  L('Mañana se supone que sale el sol.','Amanhã, em tese, vai sair o sol.','Se supone que = em teoria.')],
  quiz:Q('Como dizer “a previsão é de chuva amanhã” na fala?','Han dado lluvia para mañana.',['Han hecho lluvia mañana.','Dan agua mañana.','Va a dar llover mañana.'],'Dar lluvia = prever chuva.')},
 [P+'phrasebook-making-plans-a2-part-1-c53621146cc3']:{intro:'Combinar programa usa quedar: ¿Quedamos?, ¿Te apetece?, me viene fatal. Na Espanha, ¿te hace? também aparece entre jovens.',lines:[
  L('¿Te apetece tomar algo luego?','Tá a fim de tomar alguma coisa mais tarde?','Apetecer = estar a fim.'),
  L('Hoy me viene fatal, ¿mañana?','Hoje fica péssimo para mim, amanhã?','Venir fatal = não dar de jeito nenhum.'),
  L('¿Te hace un cine el sábado?','Topa um cinema no sábado?','¿Te hace? = topa? (jovens).','gíria'),
  L('Vale, pues quedamos a las siete.','Beleza, então a gente se encontra às sete.','Vale = beleza, combinado.')],
  quiz:Q('Como dizer “hoje não dá de jeito nenhum”?','Hoy me viene fatal.',['Hoy me viene muy mal de día.','Hoy no viene nada para mí.','Hoy voy fatal de venir.'],'Venir fatal/mal = não ser conveniente.')},
 [P+'phrasebook-making-plans-a2-part-2-43a6f4df5014']:{intro:'Quando um plano muda, ouvem-se frases como al final no puedo, ¿lo dejamos para otro día? e me ha surgido algo.',lines:[
  L('Al final no puedo, me ha surgido algo.','No fim, não posso, surgiu um imprevisto.','Me ha surgido algo = surgiu um imprevisto.'),
  L('¿Lo dejamos para otro día?','Deixamos para outro dia?','Proposta de adiar.'),
  L('Llego un poco tarde, id pidiendo.','Vou chegar um pouco atrasado, vão pedindo.','Id = imperativo de vosotros.'),
  L('¡Avísame cuando estés!','Me avisa quando chegar!','Cuando + subjuntivo.')],
  quiz:Q('Como avisar que surgiu um imprevisto?','Me ha surgido algo.',['Me ha salido una cosa nueva de mí.','Tengo un surgimiento.','Me ha pasado algo cosa.'],'Surgir algo = aparecer um compromisso.')},
 [P+'phrasebook-feelings-a2-part-1-c92c0b211980']:{intro:'Para falar de como se sente, o espanhol da Espanha usa muito estar hecho polvo, estar de bajón e ¡Qué guay!',lines:[
  L('Estoy hecho polvo.','Estou morto de cansaço.','Hecho polvo = exausto.'),
  L('¡Qué guay!','Que legal!','Guay = legal, na Espanha.','gíria'),
  L('Estoy de bajón.','Estou meio pra baixo.','De bajón = desanimado.'),
  L('Me da igual, elige tú.','Tanto faz, você escolhe.','Me da igual = tanto faz.')],
  quiz:Q('Como dizer “estou morto de cansaço” na Espanha?','Estoy hecho polvo.',['Estoy muerto de polvo.','Estoy hecho cansado.','Soy polvo cansado.'],'Hecho polvo é a expressão para exausto.')},
 [P+'phrasebook-feelings-a2-part-2-acc1757a5bff']:{intro:'Emoções fortes também têm fórmulas: ¡Qué rabia!, me hace mucha ilusión, estoy de los nervios.',lines:[
  L('Me hace mucha ilusión.','Estou muito animado com isso.','Hacer ilusión = deixar animado.'),
  L('¡Qué rabia me da!','Que raiva isso me dá!','Rabia = raiva.'),
  L('Estoy de los nervios.','Estou uma pilha de nervos.','Estar de los nervios = muito nervoso.'),
  L('¡Qué vergüenza, tía!','Que vergonha, amiga!','Tía/tío = amiga/amigo, informal.','gíria')],
  quiz:Q('Como dizer “estou muito animado com a viagem”?','Me hace mucha ilusión el viaje.',['Tengo mucha ilusión de viaje hecho.','El viaje me ilusiona de mí.','Estoy ilusión con el viaje.'],'Hacer ilusión expressa entusiasmo.')},
};
