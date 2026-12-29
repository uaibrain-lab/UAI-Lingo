// Espanhol A2 (Espanha): fala natural nas 19 lições de vocabulário do A2.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const V='fl-es-es-vocabulary-';
export const NATURAL_ES_A2_VOCAB={
 [V+'viajes-a2-e143b2950eaf']:{intro:'Antes e durante a viagem: tengo la maleta hecha, ¿me facturas esto?, he perdido el pasaporte.',lines:[
  L('Ya tengo la maleta hecha.','Já estou com a mala pronta.','Tener la maleta hecha é estar com a mala pronta; ya = já.'),
  L('¿Tengo que facturar esta maleta?','Tenho que despachar esta mala?','Facturar é despachar a bagagem no aeroporto; equipaje de mano = de mão.'),
  L('Tengo una reserva a nombre de Silva.','Tenho uma reserva em nome de Silva.','A nombre de é “em nome de”, a frase do check-in no hotel.','neutro'),
  L('¡Buen viaje!','Boa viagem!','¡Buen viaje! deseja boa viagem; buen perde o o antes de nome masculino.')],
  quiz:Q('No aeroporto, “facturar la maleta” quer dizer:','despachar a mala.',['pagar a mala.','perder a mala.','emitir nota fiscal da mala.'],'Facturar, no aeroporto, é despachar a bagagem, não faturar.')},
 [V+'experiencias-a2-7a2491afae3a']:{intro:'Contar experiências: ¿Alguna vez has…?, nunca he…, fue una aventura.',lines:[
  L('¿Alguna vez has estado en México?','Você já foi ao México?','Alguna vez com pretérito perfecto pergunta por experiência: você já esteve?'),
  L('Nunca he comido pulpo.','Nunca comi polvo.','Pulpo é o polvo (o animal); polvo em espanhol é poeira.'),
  L('Fue toda una aventura.','Foi uma aventura e tanto.','Toda una + nome é “um… e tanto”: fue toda una aventura.'),
  L('Tengo muy buen recuerdo de ese viaje.','Tenho ótimas lembranças dessa viagem.','Un recuerdo é uma lembrança; também é a lembrancinha comprada na viagem.','neutro')],
  quiz:Q('Como perguntar “você já andou de avião?”','¿Alguna vez has montado en avión?',['¿Alguna vez montaste avión ya?','¿Ya has montado avión una vez?','¿Algún vez has montado en avión?'],'Experiência: alguna vez + pretérito perfecto.')},
 [V+'infancia-a2-4e8bd906a83a']:{intro:'Lembrar a infância: de pequeño, cuando era niño, me encantaba jugar a…',lines:[
  L('De pequeño jugaba en la calle.','Quando eu era pequeno, brincava na rua.','De pequeño + imperfeito descreve a infância: jugaba (brincava).'),
  L('Me encantaban los dibujos animados.','Eu adorava desenho animado.','Los dibujos animados são os desenhos; encantaban no plural concorda com eles.'),
  L('Mi juguete favorito era una pelota.','Meu brinquedo favorito era uma bola.','Un juguete é um brinquedo; una pelota, uma bola.','neutro'),
  L('¡Cómo has crecido!','Como você cresceu!','¡Cómo has crecido! é a frase clássica de quem reencontra uma criança.')],
  quiz:Q('Como dizer “quando eu era criança, eu adorava desenho”?','De pequeño me encantaban los dibujos.',['De pequeño me encanté los dibujos.','Cuando fui niño me encantan los dibujos.','De pequeño me encantaba los dibujos.'],'No imperfeito, encantar concorda com o plural: me encantaban los dibujos.')},
 [V+'descripciones-a2-9ceeca6afec3']:{intro:'Opinar sobre coisas: es precioso, es un poco feo, es enorme, es chiquitito.',lines:[
  L('¡Qué bonito!','Que bonito!','¡Qué + adjetivo! é uma exclamação rápida: ¡qué bonito! (que bonito!).'),
  L('Es precioso.','É lindo.','Precioso é lindo, não “precioso” de valor: es precioso.'),
  L('Es un poco feo, la verdad.','Para ser sincero, é meio feio.','La verdad no fim suaviza a crítica: para ser sincero.'),
  L('El piso es chiquitito.','O apartamento é pequenininho.','O diminutivo duplo -itito reforça: chiquitito (pequenininho).')],
  quiz:Q('O que quer dizer “es precioso”?','É lindo.',['É caro.','É precioso como joia apenas.','É pesado.'],'Precioso é lindo, muito bonito, não só “valioso”.')},
 [V+'compras-a2-d3de6f045626']:{intro:'Comprar: ¿Está rebajado?, ¿puedo pagar con tarjeta?, solo estoy mirando.',lines:[
  L('Solo estoy mirando, gracias.','Só estou olhando, obrigado.','Solo estoy mirando responde ao vendedor: só estou olhando.'),
  L('¿Está rebajado?','Está em promoção?','Rebajado é com desconto; las rebajas são a liquidação.'),
  L('¿Puedo pagar con tarjeta?','Posso pagar com cartão?','Una tarjeta é o cartão; en efectivo é em dinheiro.','neutro'),
  L('Me lo llevo.','Vou levar.','Me lo llevo decide a compra: vou levar. Lo retoma o produto.')],
  quiz:Q('Como dizer “vou levar” na loja?','Me lo llevo.',['Lo llevo me.','Me llevo a él.','Voy a llevar ello.'],'Me lo llevo é “vou levar”, quando você decide comprar.')},
 [V+'regalos-a2-81a1a5e0889b']:{intro:'Presentes: ¿Es para regalo?, no hacía falta, ¡qué detalle!',lines:[
  L('¿Es para regalo?','É para presente?','¿Es para regalo? é a pergunta do vendedor antes de embrulhar.'),
  L('¡Qué detalle, gracias!','Que gentileza, obrigado!','Un detalle é uma gentileza: ¡qué detalle! (que gentileza!).'),
  L('No hacía falta.','Não precisava.','No hacía falta é a resposta educada ao receber algo: não precisava.'),
  L('Te he traído una cosita.','Te trouxe uma lembrancinha.','Una cosita é uma lembrancinha, com diminutivo carinhoso.')],
  quiz:Q('Ao receber um presente, como dizer “não precisava”?','No hacía falta.',['No necesitaba falta.','No era preciso falta.','No hacía necesidad.'],'No hacía falta, no imperfeito, é “não precisava” ao ganhar um presente.')},
 [V+'dinero-precios-a2-aeba2fd94640']:{intro:'Dinheiro: está carísimo, está tirado (baratíssimo), ¿me cobras?, invito yo.',lines:[
  L('Está carísimo.','Está caríssimo.','Carísimo é o superlativo de caro, com um r só: está caríssimo.'),
  L('Está tirado de precio.','Está baratíssimo.','Estar tirado (de precio) é estar baratíssimo, quase de graça.','gíria'),
  L('¿Cuánto te debo?','Quanto te devo?','¿Cuánto te debo? pergunta quanto pagar, num lugar de confiança.'),
  L('Invito yo.','Eu pago.','Invitar é pagar a conta para alguém: invito yo (eu pago).')],
  quiz:Q('Na Espanha, “invito yo” quer dizer:','Eu pago.',['Eu convido você para casa.','Eu escolho o lugar.','Eu vou embora.'],'Invitar, no bar, é pagar a conta de alguém: invito yo.')},
 [V+'ciudades-a2-1a7bf9002aa0']:{intro:'Falar da cidade: mi barrio es muy tranquilo, vivo en un pueblo, hay mucho ambiente.',lines:[
  L('Mi barrio es muy tranquilo.','Meu bairro é muito tranquilo.','Un barrio é um bairro; tranquilo descreve o lugar.'),
  L('Soy de un pueblo de Galicia.','Sou de uma cidadezinha da Galícia.','Un pueblo é uma cidade pequena ou vila, não só “povo”.'),
  L('Hay mucho ambiente por la noche.','Tem muito movimento à noite.','Ambiente, num lugar, é agito, movimento de gente.'),
  L('Madrid es enorme.','Madri é enorme.','Ser + adjetivo descreve uma característica fixa: Madrid es enorme.','neutro')],
  quiz:Q('O que quer dizer “hay mucho ambiente”?','Tem muito movimento e agito.',['Tem muita natureza.','Tem muita poluição.','Tem muito barulho de obra.'],'Hay ambiente é ter clima animado, gente e movimento na rua.')},
 [V+'cultura-a2-e22de8585f92']:{intro:'Cultura: ¿Sabes bailar flamenco?, me encanta esta canción, es una tradición muy bonita.',lines:[
  L('¿Sabes bailar salsa?','Você sabe dançar salsa?','Saber + infinitivo é saber fazer algo: ¿sabes bailar?'),
  L('Me encanta esta canción.','Adoro essa música.','Una canción é uma música cantada; música é a arte em geral.'),
  L('Es una tradición muy bonita.','É uma tradição muito bonita.','Tradición termina em -ción e é feminino, como as palavras em -ção.','neutro'),
  L('¿Vamos a un concierto?','Vamos num show?','Un concierto é um show, não só de música clássica.')],
  quiz:Q('Como dizer “vamos num show”?','¿Vamos a un concierto?',['¿Vamos a un show de concierto?','¿Vamos en un concierto?','¿Vamos al espectáculo música?'],'Concierto é qualquer show de música, não só música clássica.')},
 [V+'animales-naturaleza-a2-6012c0b3e9ac']:{intro:'Bichos e natureza: ¿tienes mascota?, mi perro, ir al campo, ir de excursión.',lines:[
  L('¿Tienes mascota?','Você tem bicho de estimação?','Una mascota é um bicho de estimação, um pet: ¿tienes mascota?'),
  L('Mi perro se llama Toby.','Meu cachorro se chama Toby.','Perro é cachorro; llamarse serve também para bichos: se llama Toby.'),
  L('El fin de semana nos vamos al campo.','No fim de semana vamos para o interior.','El campo é a zona rural, o interior; irse al campo = ir para o mato.'),
  L('Me dan miedo las arañas.','Tenho medo de aranha.','Dar miedo funciona como gustar: me dan miedo las arañas.')],
  quiz:Q('Em espanhol, “mascota” é:','um bicho de estimação.',['uma máscara.','um mascote de time apenas.','um tipo de pássaro.'],'Mascota é o bicho de estimação; mascote de time também.')},
 [V+'salud-a2-b2551023d2a9']:{intro:'Saúde no dia a dia: estoy malo, tengo fiebre, me he resfriado, ¡que te mejores!',lines:[
  L('Estoy malo, no voy a ir.','Estou doente, não vou.','Estar malo é estar doente; ser malo é ser mau.'),
  L('Creo que tengo fiebre.','Acho que estou com febre.','Tener fiebre é estar com febre; creo que = acho que.'),
  L('Me he resfriado.','Peguei um resfriado.','Resfriarse é pegar um resfriado: me he resfriado.'),
  L('Pide cita con el médico.','Marca uma consulta com o médico.','Pedir cita é marcar uma consulta: pide cita con el médico.','neutro')],
  quiz:Q('Na Espanha, “estoy malo” geralmente quer dizer:','Estou doente.',['Sou uma pessoa má.','Estou de mau humor só.','Estou mal vestido.'],'Estar malo = estar doente. Ser malo = ser mau.')},
 [V+'consejos-a2-578a212f37ce']:{intro:'Dar conselhos simples: deberías descansar, ¿por qué no…?, tienes que probarlo.',lines:[
  L('Deberías descansar un poco.','Você deveria descansar um pouco.','Deberías, no condicional, dá um conselho suave: você deveria.'),
  L('¿Por qué no se lo dices?','Por que você não fala para ele?','¿Por qué no…? sugere algo: por que você não…? Se lo = a ele, isso.'),
  L('Tienes que probar esto.','Você tem que provar isso.','Tener que + infinitivo também recomenda com força: você tem que provar.'),
  L('Yo de ti, iría.','Se eu fosse você, iria.','Yo de ti é “se eu fosse você”, com o condicional: iría.')],
  quiz:Q('Como sugerir “por que você não liga para ela?”','¿Por qué no la llamas?',['¿Por qué no llamas la?','¿Por qué no la llames?','¿Porque no la llamas?'],'¿Por qué no + presente? faz uma sugestão: por que você não liga?')},
 [V+'trabajo-a2-04d91b7cb324']:{intro:'Trabalho no A2: mi jefe, mis compañeros, trabajo desde casa, salgo a las seis.',lines:[
  L('Mi jefa es muy maja.','Minha chefe é muito gente boa.','Maja é simpática, gente boa, bem típico da Espanha.','gíria'),
  L('Hoy trabajo desde casa.','Hoje trabalho de casa.','Trabajar desde casa é trabalhar de casa, em teletrabajo.'),
  L('Salgo del trabajo a las seis.','Saio do trabalho às seis.','Salir del trabajo é sair do trabalho; del = de + el.'),
  L('Me llevo bien con mis compañeros.','Me dou bem com meus colegas.','Llevarse bien con é dar-se bem com alguém.')],
  quiz:Q('Como dizer “me dou bem com meu chefe”?','Me llevo bien con mi jefe.',['Me doy bien con mi jefe.','Llevo bien con mi jefe.','Me llevo bueno con mi jefe.'],'Llevarse bien con alguien é se dar bem com a pessoa.')},
 [V+'planes-a2-1221a4b08ffa']:{intro:'Marcar planos: ¿Quedamos?, ¿a qué hora quedamos?, ¿te viene bien?, ¿hacemos algo?',lines:[
  L('¿Quedamos mañana?','Vamos nos ver amanhã?','Quedar é marcar um encontro: ¿quedamos mañana?'),
  L('¿Dónde quedamos?','Onde a gente se encontra?','¿Dónde quedamos? pergunta o ponto de encontro.'),
  L('¿Hacemos algo este finde?','Vamos fazer algo neste fim de semana?','O presente numa pergunta propõe algo: ¿hacemos algo?','gíria'),
  L('Vale, te llamo y lo organizamos.','Beleza, te ligo e a gente organiza.','Vale é “ok” na Espanha; lo organizamos = a gente organiza isso.')],
  quiz:Q('Como perguntar “onde a gente se encontra?”','¿Dónde quedamos?',['¿Dónde nos quedamos encontrar?','¿Dónde encontramos quedar?','¿Adónde quedamos a?'],'Quedar é combinar de se encontrar: ¿dónde quedamos?')},
 [V+'conectores-a2-part-1-d986a3018a23']:{intro:'Para contar em ordem, como se fala: primero, luego, después, al final.',lines:[
  L('Primero fuimos al museo.','Primeiro fomos ao museu.','Primero abre a sequência da história: primeiro fomos ao museu.'),
  L('Luego comimos algo.','Depois comemos alguma coisa.','Luego é “depois”, muito usado na fala para avançar a história.'),
  L('Después nos fuimos a casa.','Depois fomos para casa.','Después também é “depois”; irse a casa = ir para casa.'),
  L('Al final no compramos nada.','No fim, não compramos nada.','Al final fecha a história: no fim. Nada reforça a negativa.')],
  quiz:Q('Na Espanha, “luego” em “luego te llamo” quer dizer:','mais tarde.',['logo, imediatamente.','nunca.','antes.'],'Luego = depois, mais tarde (não é “logo”).')},
 [V+'conectores-a2-part-2-4ea652ff3d70']:{intro:'Conectores do dia a dia: por ejemplo, en cambio, mientras, cuando.',lines:[
  L('A mí me gusta el té; a mi hermana, en cambio, el café.','Eu gosto de chá; minha irmã, por outro lado, de café.','En cambio é “por outro lado”, para contrastar duas pessoas.'),
  L('Mientras cocinas, pongo la mesa.','Enquanto você cozinha, eu ponho a mesa.','Mientras é “enquanto”; poner la mesa = pôr a mesa.'),
  L('Cuando llegues, llámame.','Quando você chegar, me liga.','Cuando + futuro pede subjuntivo: cuando llegues (quando você chegar).'),
  L('Me gustan las frutas, por ejemplo, el mango.','Gosto de frutas, por exemplo, manga.','Por ejemplo dá um exemplo; las frutas pede gustan no plural.','neutro')],
  quiz:Q('Como dizer “enquanto você lava, eu seco”?','Mientras tú lavas, yo seco.',['Cuando tú lavas mientras, yo seco.','Mientras que lavar, yo seco.','En cambio tú lavas, yo seco.'],'Mientras é enquanto e liga duas ações ao mesmo tempo.')},
 [V+'historias-a2-f511246c1987']:{intro:'Contar uma história: ¿Te cuento una cosa?, resulta que…, al principio, al final.',lines:[
  L('¿Te cuento una cosa?','Posso te contar uma coisa?','¿Te cuento una cosa? abre uma novidade ou fofoca.'),
  L('Resulta que se perdió.','Acontece que ele se perdeu.','Resulta que… introduz a virada da história: acontece que…'),
  L('Al principio no me gustaba.','No começo eu não gostava.','Al principio é “no começo”, com imperfeito para descrever.'),
  L('¿Y qué pasó al final?','E o que aconteceu no fim?','¿Y qué pasó al final? pede o desfecho de uma história.')],
  quiz:Q('Como começar uma história com “acontece que…”?','Resulta que…',['Pasa que es…','Sucede que de…','Ocurre a que…'],'Resulta que… é a abertura clássica de uma história: acontece que…')},
 [V+'an-cdotas-a2-743face18356']:{intro:'Reagir a anedotas: ¡qué gracia!, ¡no me digas!, ¡qué fuerte!, me partí de risa.',lines:[
  L('¡Anda ya!','Ah, para com isso!','¡Anda ya! reage com descrença: ah, para com isso!'),
  L('¡Qué pasada de historia!','Que história incrível!','¡Qué pasada de + nome! exclama algo incrível.','gíria'),
  L('Me partí de risa.','Morri de rir.','Partirse de risa é morrer de rir: me partí de risa.','gíria'),
  L('¡Qué gracioso!','Que engraçado!','Gracioso é engraçado, não “gracioso” de elegante.')],
  quiz:Q('Como dizer “morri de rir”?','Me partí de risa.',['Me morí de reír.','Me rompí la risa.','Me partí riendo de risa.'],'Partirse de risa é rachar de rir, morrer de rir.')},
 [V+'repaso-a2-ba463ac87a79']:{intro:'Para estudar com nativos: ¿Me corriges si me equivoco?, ¿se dice así?, ¿qué significa…?',lines:[
  L('¿Me corriges si me equivoco?','Você me corrige se eu errar?','Equivocarse é errar: ¿me corriges si me equivoco?'),
  L('¿Se dice así?','É assim que se fala?','¿Se dice así? confirma se a forma está certa: é assim que se fala?'),
  L('¿Qué significa “currar”?','O que significa “currar”?','¿Qué significa…? pergunta o sentido; currar é trabalhar, gíria.','neutro'),
  L('Me equivoqué de palabra.','Errei a palavra.','Equivocarse de + nome é errar algo: me equivoqué de palabra.')],
  quiz:Q('Como pedir “me corrige se eu errar”?','¿Me corriges si me equivoco?',['¿Me corriges si me erro?','¿Me corriges si equivoco?','¿Me corrijas si me equivoco?'],'Equivocarse é errar, enganar-se: si me equivoco.')},
};
