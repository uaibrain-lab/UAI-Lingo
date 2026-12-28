// Espanhol A2 (Espanha): fala natural nas 19 lições de vocabulário do A2.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const V='fl-es-es-vocabulary-';
export const NATURAL_ES_A2_VOCAB={
 [V+'viajes-a2-e143b2950eaf']:{intro:'Antes e durante a viagem: tengo la maleta hecha, ¿me facturas esto?, he perdido el pasaporte.',lines:[
  L('Ya tengo la maleta hecha.','Já estou com a mala pronta.','Maleta hecha = mala feita.'),
  L('¿Tengo que facturar esta maleta?','Tenho que despachar esta mala?','Facturar = despachar no aeroporto.'),
  L('Tengo una reserva a nombre de Silva.','Tenho uma reserva em nome de Silva.','No hotel.','neutro'),
  L('¡Buen viaje!','Boa viagem!','Despedida.')],
  quiz:Q('No aeroporto, “facturar la maleta” quer dizer:','despachar a mala.',['pagar a mala.','perder a mala.','emitir nota fiscal da mala.'],'Facturar = despachar bagagem.')},
 [V+'experiencias-a2-7a2491afae3a']:{intro:'Contar experiências: ¿Alguna vez has…?, nunca he…, fue una aventura.',lines:[
  L('¿Alguna vez has estado en México?','Você já foi ao México?','Alguna vez + perfecto.'),
  L('Nunca he comido pulpo.','Nunca comi polvo.','Pulpo = polvo (o molusco).'),
  L('Fue toda una aventura.','Foi uma aventura e tanto.','Toda una = e tanto.'),
  L('Tengo muy buen recuerdo de ese viaje.','Tenho ótimas lembranças dessa viagem.','Recuerdo = lembrança.','neutro')],
  quiz:Q('Como perguntar “você já andou de avião?”','¿Alguna vez has montado en avión?',['¿Alguna vez montaste avión ya?','¿Ya has montado avión una vez?','¿Algún vez has montado en avión?'],'Experiência: alguna vez + pretérito perfecto.')},
 [V+'infancia-a2-4e8bd906a83a']:{intro:'Lembrar a infância: de pequeño, cuando era niño, me encantaba jugar a…',lines:[
  L('De pequeño jugaba en la calle.','Quando eu era pequeno, brincava na rua.','De pequeño = na infância.'),
  L('Me encantaban los dibujos animados.','Eu adorava desenho animado.','Dibujos animados = desenho.'),
  L('Mi juguete favorito era una pelota.','Meu brinquedo favorito era uma bola.','Juguete = brinquedo.','neutro'),
  L('¡Cómo has crecido!','Como você cresceu!','Frase clássica de tia.')],
  quiz:Q('Como dizer “quando eu era criança, eu adorava desenho”?','De pequeño me encantaban los dibujos.',['De pequeño me encanté los dibujos.','Cuando fui niño me encantan los dibujos.','De pequeño me encantaba los dibujos.'],'Imperfeito, plural: me encantaban.')},
 [V+'descripciones-a2-9ceeca6afec3']:{intro:'Opinar sobre coisas: es precioso, es un poco feo, es enorme, es chiquitito.',lines:[
  L('¡Qué bonito!','Que bonito!','Exclamação.'),
  L('Es precioso.','É lindo.','Precioso = lindo.'),
  L('Es un poco feo, la verdad.','Para ser sincero, é meio feio.','La verdad suaviza.'),
  L('El piso es chiquitito.','O apartamento é pequenininho.','Diminutivo.')],
  quiz:Q('O que quer dizer “es precioso”?','É lindo.',['É caro.','É precioso como joia apenas.','É pesado.'],'Precioso = muito bonito.')},
 [V+'compras-a2-d3de6f045626']:{intro:'Comprar: ¿Está rebajado?, ¿puedo pagar con tarjeta?, solo estoy mirando.',lines:[
  L('Solo estoy mirando, gracias.','Só estou olhando, obrigado.','Para o vendedor.'),
  L('¿Está rebajado?','Está em promoção?','Rebajas = liquidação.'),
  L('¿Puedo pagar con tarjeta?','Posso pagar com cartão?','Tarjeta = cartão.','neutro'),
  L('Me lo llevo.','Vou levar.','Decisão de compra.')],
  quiz:Q('Como dizer “vou levar” na loja?','Me lo llevo.',['Lo llevo me.','Me llevo a él.','Voy a llevar ello.'],'Me lo llevo = vou levar.')},
 [V+'regalos-a2-81a1a5e0889b']:{intro:'Presentes: ¿Es para regalo?, no hacía falta, ¡qué detalle!',lines:[
  L('¿Es para regalo?','É para presente?','O vendedor embrulha.'),
  L('¡Qué detalle, gracias!','Que gentileza, obrigado!','Detalle = gentileza.'),
  L('No hacía falta.','Não precisava.','Resposta educada.'),
  L('Te he traído una cosita.','Te trouxe uma lembrancinha.','Cosita = presentinho.')],
  quiz:Q('Ao receber um presente, como dizer “não precisava”?','No hacía falta.',['No necesitaba falta.','No era preciso falta.','No hacía necesidad.'],'No hacía falta = não precisava.')},
 [V+'dinero-precios-a2-aeba2fd94640']:{intro:'Dinheiro: está carísimo, está tirado (baratíssimo), ¿me cobras?, invito yo.',lines:[
  L('Está carísimo.','Está caríssimo.','Superlativo.'),
  L('Está tirado de precio.','Está baratíssimo.','Tirado = muito barato.','gíria'),
  L('¿Cuánto te debo?','Quanto te devo?','Para pagar num lugar de confiança.'),
  L('Invito yo.','Eu pago.','Invitar = pagar a conta para alguém.')],
  quiz:Q('Na Espanha, “invito yo” quer dizer:','Eu pago.',['Eu convido você para casa.','Eu escolho o lugar.','Eu vou embora.'],'Invitar, no bar, é pagar para alguém.')},
 [V+'ciudades-a2-1a7bf9002aa0']:{intro:'Falar da cidade: mi barrio es muy tranquilo, vivo en un pueblo, hay mucho ambiente.',lines:[
  L('Mi barrio es muy tranquilo.','Meu bairro é muito tranquilo.','Barrio = bairro.'),
  L('Soy de un pueblo de Galicia.','Sou de uma cidadezinha da Galícia.','Pueblo = cidade pequena.'),
  L('Hay mucho ambiente por la noche.','Tem muito movimento à noite.','Ambiente = agito.'),
  L('Madrid es enorme.','Madri é enorme.','Descrição simples.','neutro')],
  quiz:Q('O que quer dizer “hay mucho ambiente”?','Tem muito movimento e agito.',['Tem muita natureza.','Tem muita poluição.','Tem muito barulho de obra.'],'Ambiente = clima animado, gente na rua.')},
 [V+'cultura-a2-e22de8585f92']:{intro:'Cultura: ¿Sabes bailar flamenco?, me encanta esta canción, es una tradición muy bonita.',lines:[
  L('¿Sabes bailar salsa?','Você sabe dançar salsa?','Saber + infinitivo = saber fazer.'),
  L('Me encanta esta canción.','Adoro essa música.','Canción = música (com letra).'),
  L('Es una tradición muy bonita.','É uma tradição muito bonita.','Tradición.','neutro'),
  L('¿Vamos a un concierto?','Vamos num show?','Concierto = show.')],
  quiz:Q('Como dizer “vamos num show”?','¿Vamos a un concierto?',['¿Vamos a un show de concierto?','¿Vamos en un concierto?','¿Vamos al espectáculo música?'],'Concierto = show de música.')},
 [V+'animales-naturaleza-a2-6012c0b3e9ac']:{intro:'Bichos e natureza: ¿tienes mascota?, mi perro, ir al campo, ir de excursión.',lines:[
  L('¿Tienes mascota?','Você tem bicho de estimação?','Mascota = pet.'),
  L('Mi perro se llama Toby.','Meu cachorro se chama Toby.','Perro = cachorro.'),
  L('El fin de semana nos vamos al campo.','No fim de semana vamos para o interior.','Campo = zona rural.'),
  L('Me dan miedo las arañas.','Tenho medo de aranha.','Dar miedo.')],
  quiz:Q('Em espanhol, “mascota” é:','um bicho de estimação.',['uma máscara.','um mascote de time apenas.','um tipo de pássaro.'],'Mascota = pet.')},
 [V+'salud-a2-b2551023d2a9']:{intro:'Saúde no dia a dia: estoy malo, tengo fiebre, me he resfriado, ¡que te mejores!',lines:[
  L('Estoy malo, no voy a ir.','Estou doente, não vou.','Estar malo = estar doente.'),
  L('Creo que tengo fiebre.','Acho que estou com febre.','Tener fiebre.'),
  L('Me he resfriado.','Peguei um resfriado.','Resfriarse.'),
  L('Pide cita con el médico.','Marca uma consulta com o médico.','Pedir cita = marcar consulta.','neutro')],
  quiz:Q('Na Espanha, “estoy malo” geralmente quer dizer:','Estou doente.',['Sou uma pessoa má.','Estou de mau humor só.','Estou mal vestido.'],'Estar malo = estar doente. Ser malo = ser mau.')},
 [V+'consejos-a2-578a212f37ce']:{intro:'Dar conselhos simples: deberías descansar, ¿por qué no…?, tienes que probarlo.',lines:[
  L('Deberías descansar un poco.','Você deveria descansar um pouco.','Deberías = conselho.'),
  L('¿Por qué no se lo dices?','Por que você não fala para ele?','¿Por qué no…? sugere.'),
  L('Tienes que probar esto.','Você tem que provar isso.','Recomendação forte.'),
  L('Yo de ti, iría.','Se eu fosse você, iria.','Yo de ti = se eu fosse você.')],
  quiz:Q('Como sugerir “por que você não liga para ela?”','¿Por qué no la llamas?',['¿Por qué no llamas la?','¿Por qué no la llames?','¿Porque no la llamas?'],'¿Por qué no + presente? é uma sugestão.')},
 [V+'trabajo-a2-04d91b7cb324']:{intro:'Trabalho no A2: mi jefe, mis compañeros, trabajo desde casa, salgo a las seis.',lines:[
  L('Mi jefa es muy maja.','Minha chefe é muito gente boa.','Majo = simpático.','gíria'),
  L('Hoy trabajo desde casa.','Hoje trabalho de casa.','Teletrabajo.'),
  L('Salgo del trabajo a las seis.','Saio do trabalho às seis.','Salir del trabajo.'),
  L('Me llevo bien con mis compañeros.','Me dou bem com meus colegas.','Llevarse bien.')],
  quiz:Q('Como dizer “me dou bem com meu chefe”?','Me llevo bien con mi jefe.',['Me doy bien con mi jefe.','Llevo bien con mi jefe.','Me llevo bueno con mi jefe.'],'Llevarse bien con = se dar bem com.')},
 [V+'planes-a2-1221a4b08ffa']:{intro:'Marcar planos: ¿Quedamos?, ¿a qué hora quedamos?, ¿te viene bien?, ¿hacemos algo?',lines:[
  L('¿Quedamos mañana?','Vamos nos ver amanhã?','Quedar = marcar.'),
  L('¿Dónde quedamos?','Onde a gente se encontra?','Quedar = combinar um encontro.'),
  L('¿Hacemos algo este finde?','Vamos fazer algo neste fim de semana?','Finde = fim de semana.','gíria'),
  L('Vale, te llamo y lo organizamos.','Beleza, te ligo e a gente organiza.','Vale = ok.')],
  quiz:Q('Como perguntar “onde a gente se encontra?”','¿Dónde quedamos?',['¿Dónde nos quedamos encontrar?','¿Dónde encontramos quedar?','¿Adónde quedamos a?'],'Quedar = combinar de se encontrar.')},
 [V+'conectores-a2-part-1-d986a3018a23']:{intro:'Para contar em ordem, como se fala: primero, luego, después, al final.',lines:[
  L('Primero fuimos al museo.','Primeiro fomos ao museu.','Primero.'),
  L('Luego comimos algo.','Depois comemos alguma coisa.','Luego = depois, muito usado.'),
  L('Después nos fuimos a casa.','Depois fomos para casa.','Después.'),
  L('Al final no compramos nada.','No fim, não compramos nada.','Al final.')],
  quiz:Q('Na Espanha, “luego” em “luego te llamo” quer dizer:','mais tarde.',['logo, imediatamente.','nunca.','antes.'],'Luego = depois, mais tarde (não é “logo”).')},
 [V+'conectores-a2-part-2-4ea652ff3d70']:{intro:'Conectores do dia a dia: por ejemplo, en cambio, mientras, cuando.',lines:[
  L('A mí me gusta el té; a mi hermana, en cambio, el café.','Eu gosto de chá; minha irmã, por outro lado, de café.','En cambio = por outro lado.'),
  L('Mientras cocinas, pongo la mesa.','Enquanto você cozinha, eu ponho a mesa.','Mientras = enquanto.'),
  L('Cuando llegues, llámame.','Quando você chegar, me liga.','Cuando + subjuntivo.'),
  L('Me gustan las frutas, por ejemplo, el mango.','Gosto de frutas, por exemplo, manga.','Por ejemplo.','neutro')],
  quiz:Q('Como dizer “enquanto você lava, eu seco”?','Mientras tú lavas, yo seco.',['Cuando tú lavas mientras, yo seco.','Mientras que lavar, yo seco.','En cambio tú lavas, yo seco.'],'Mientras = enquanto.')},
 [V+'historias-a2-f511246c1987']:{intro:'Contar uma história: ¿Te cuento una cosa?, resulta que…, al principio, al final.',lines:[
  L('¿Te cuento una cosa?','Posso te contar uma coisa?','Abertura de fofoca.'),
  L('Resulta que se perdió.','Acontece que ele se perdeu.','Resulta que.'),
  L('Al principio no me gustaba.','No começo eu não gostava.','Al principio.'),
  L('¿Y qué pasó al final?','E o que aconteceu no fim?','Pergunta de quem ouve.')],
  quiz:Q('Como começar uma história com “acontece que…”?','Resulta que…',['Pasa que es…','Sucede que de…','Ocurre a que…'],'Resulta que… é a abertura clássica.')},
 [V+'an-cdotas-a2-743face18356']:{intro:'Reagir a anedotas: ¡qué gracia!, ¡no me digas!, ¡qué fuerte!, me partí de risa.',lines:[
  L('¡Anda ya!','Ah, para com isso!','Anda ya = não acredito.'),
  L('¡Qué pasada de historia!','Que história incrível!','Qué pasada = que incrível.','gíria'),
  L('Me partí de risa.','Morri de rir.','Partirse de risa.','gíria'),
  L('¡Qué gracioso!','Que engraçado!','Gracioso = engraçado.')],
  quiz:Q('Como dizer “morri de rir”?','Me partí de risa.',['Me morí de reír.','Me rompí la risa.','Me partí riendo de risa.'],'Partirse de risa = rir muito.')},
 [V+'repaso-a2-ba463ac87a79']:{intro:'Para estudar com nativos: ¿Me corriges si me equivoco?, ¿se dice así?, ¿qué significa…?',lines:[
  L('¿Me corriges si me equivoco?','Você me corrige se eu errar?','Equivocarse = errar.'),
  L('¿Se dice así?','É assim que se fala?','Checar a forma.'),
  L('¿Qué significa “currar”?','O que significa “currar”?','Perguntar significado.','neutro'),
  L('Me equivoqué de palabra.','Errei a palavra.','Equivocarse de.')],
  quiz:Q('Como pedir “me corrige se eu errar”?','¿Me corriges si me equivoco?',['¿Me corriges si me erro?','¿Me corriges si equivoco?','¿Me corrijas si me equivoco?'],'Equivocarse = errar.')},
};
