// Espanhol C1 (Espanha): fala natural nas lições de gramática do C1. Ortotipografia
// acadêmica fica de fora, porque trata de escrita.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const G='fl-es-es-grammar-';
export const NATURAL_ES_C1={
 [G+'subjuntivo-concesivo-903e58ddbcd7']:{intro:'Concessão na fala: por mucho que, aunque + subjuntivo, digas lo que digas, pase lo que pase.',lines:[
  L('Digas lo que digas, voy a ir.','Diga o que disser, eu vou.','Reduplicação com subjuntivo.'),
  L('Pase lo que pase, te llamo.','Aconteça o que acontecer, te ligo.','Fórmula fixa.','neutro'),
  L('Por mucho que insistas, no pienso cambiar.','Por mais que você insista, não vou mudar.','Por mucho que + subjuntivo.'),
  L('Aunque me lo jures, no me lo creo.','Mesmo que você jure, não acredito.','Aunque + subjuntivo = mesmo que.')],
  quiz:Q('Como dizer “custe o que custar, eu termino”?','Cueste lo que cueste, lo termino.',['Cuesta lo que cuesta, lo termino.','Costará lo que cueste, lo termino.','Cueste lo que costó, lo termino.'],'Reduplicação: verbo no subjuntivo + lo que + o mesmo verbo.')},
 [G+'subjuntivo-final-467abafa2cce']:{intro:'Finalidade na fala: para que, a ver si, no vaya a ser que (por via das dúvidas).',lines:[
  L('Llévate un paraguas, no vaya a ser que llueva.','Leva um guarda-chuva, vai que chove.','No vaya a ser que = por via das dúvidas.'),
  L('Te lo mando para que le eches un ojo.','Te mando para você dar uma olhada.','Echar un ojo = dar uma olhada.','gíria'),
  L('Habla más alto, que no te oímos.','Fala mais alto, que a gente não está ouvindo.','Que = porque, na fala.'),
  L('Lo dejo aquí para que no se me olvide.','Vou deixar aqui para não esquecer.','Para que + subjuntivo.','neutro')],
  quiz:Q('Como dizer “leva casaco, vai que esfria”?','Llévate abrigo, no vaya a ser que refresque.',['Llévate abrigo, no va a ser que refresca.','Llévate abrigo, por si refrescará.','Llévate abrigo, que no vaya refrescar.'],'No vaya a ser que + subjuntivo = por precaução.')},
 [G+'subjuntivo-relativo-aeacc6ba2643']:{intro:'Com relativo, subjuntivo quando a coisa é hipotética: Busco un piso que tenga terraza, El que llegue primero, que pida.',lines:[
  L('Busco un piso que tenga terraza.','Procuro um apê que tenha terraço.','Ainda não sei se existe: subjuntivo.'),
  L('El que llegue primero, que coja sitio.','Quem chegar primeiro guarda lugar.','Coger sitio = guardar lugar.'),
  L('No conozco a nadie que haga eso.','Não conheço ninguém que faça isso.','Nadie que + subjuntivo.','neutro'),
  L('Pide lo que te apetezca.','Pede o que você estiver com vontade.','Apetecer = dar vontade.')],
  quiz:Q('Como dizer “pede o que você quiser”?','Pide lo que quieras.',['Pide lo que quieres tú.','Pide lo que querrás.','Pide lo cual quieras.'],'Algo indefinido: lo que + subjuntivo.')},
 [G+'pasiva-refleja-c53c89992861']:{intro:'A passiva com se aparece também na fala sobre trabalho: se ha decidido, se han tomado medidas, se comenta que…',lines:[
  L('Se ha decidido aplazar la reunión.','Decidiram adiar a reunião.','Se ha decidido = foi decidido.','neutro'),
  L('Se comenta que va a dimitir.','Dizem por aí que ele vai pedir demissão.','Se comenta = corre o boato.'),
  L('Se han vendido todas las entradas.','Venderam todos os ingressos.','Concorda com entradas.'),
  L('Aquí no se hace caso a nadie.','Aqui ninguém dá bola para ninguém.','Hacer caso = dar atenção.')],
  quiz:Q('Como dizer “dizem por aí que vão fechar a loja”?','Se comenta que van a cerrar la tienda.',['Se comentan que van a cerrar la tienda.','Comentan se que van a cerrar la tienda.','Es comentado que se cierran la tienda.'],'Se comenta que… = corre o boato de que.')},
 [G+'nominalizacion-bd68a122098e']:{intro:'A nominalização é típica do texto formal. Na fala, volta-se ao verbo: la subida de precios vira han subido los precios.',lines:[
  L('La subida de los precios preocupa a todos.','O aumento dos preços preocupa todo mundo.','Nominalização: tom de jornal.','neutro'),
  L('Han subido muchísimo los precios.','Os preços subiram muito.','Versão falada com verbo.'),
  L('Tras la llegada del tren, se abrieron las puertas.','Após a chegada do trem, as portas se abriram.','Tras + substantivo: formal.','neutro'),
  L('Cuando llegó el tren, abrieron las puertas.','Quando o trem chegou, abriram as portas.','Versão falada.')],
  quiz:Q('Qual é a versão falada de “la cancelación del vuelo nos sorprendió”?','Nos sorprendió que cancelaran el vuelo.',['La cancelación del vuelo fue sorpresiva para nos.','Nos cancelación sorprendió el vuelo.','Se sorprendió la cancelación del vuelo.'],'Na conversa, troca-se o substantivo pelo verbo.')},
 [G+'impersonalidad-49c3e3571922']:{intro:'No formal: se ha demostrado, cabe señalar. Na fala: dicen que, la gente, uno.',lines:[
  L('Se ha demostrado que dormir poco engorda.','Foi comprovado que dormir pouco engorda.','Impessoal formal.','neutro'),
  L('Dicen que dormir poco engorda.','Dizem que dormir pouco engorda.','Impessoal falado.'),
  L('Uno ya no sabe qué creer.','A gente já não sabe no que acreditar.','Uno = a gente, a pessoa.'),
  L('Cabe señalar que no hay datos.','Vale ressaltar que não há dados.','Cabe señalar = vale ressaltar.','neutro')],
  quiz:Q('Na fala, como dizer “a gente nunca sabe”?','Uno nunca sabe.',['Se nunca sabe uno.','Nosotros nunca se sabe.','Cabe nunca saber.'],'Uno = sujeito genérico, “a gente”.')},
 [G+'campos-semanticos-d247f8b79058']:{intro:'Na fala, a precisão vem de intensificar: hace un frío que pela, está helado, estoy muerto de sueño.',lines:[
  L('Hace un frío glacial.','Está um frio glacial.','Glacial = muito intenso, registro neutro.','neutro'),
  L('El agua está helada.','A água está gelada.','Helado = muito frio.','neutro'),
  L('Estoy muerto de sueño.','Estou morrendo de sono.','Muerto de = intensifica.'),
  L('Hace un calor que te mueres.','Está um calor de matar.','Que te mueres = intensíssimo.')],
  quiz:Q('Como dizer “está um calor insuportável” de forma coloquial?','Hace un calor que te mueres.',['Hace un calor que mueres tú.','Está un calor de morir.','Hace calor muy mucho.'],'Que te mueres intensifica: um calor de matar.')},
 [G+'derivacion-2e2a96d45064']:{intro:'Sufixos que a fala adora: -azo (golpe ou exagero), -ito (carinho), -ón (grande), -ucho (feio).',lines:[
  L('Me di un golpazo con la puerta.','Dei uma pancada daquelas na porta.','-azo = golpe forte.'),
  L('Espera un momentito.','Espera um minutinho.','-ito suaviza.'),
  L('Es un cochazo.','É um carrão.','-azo também elogia.','gíria'),
  L('Vivía en un pisucho horrible.','Morava num apartamentinho horrível.','-ucho = pejorativo.')],
  quiz:Q('O que quer dizer “¡qué cochazo!”?','Que carrão!',['Que carro velho!','Que carrinho!','Que batida de carro!'],'-azo pode aumentar e elogiar.')},
 [G+'precision-lexica-2cead97dfa7d']:{intro:'Verbos genéricos como hacer e poner soam pobres na escrita; na fala, são normais. O C1 sabe trocar quando precisa.',lines:[
  L('Han puesto nuevas medidas.','Puseram novas medidas.','Na fala, poner serve para quase tudo.'),
  L('Han implantado nuevas medidas.','Implantaram novas medidas.','Versão precisa.','neutro'),
  L('Voy a hacer la cena.','Vou fazer o jantar.','Hacer na fala.'),
  L('Esto no soluciona nada.','Isso não resolve nada.','Solucionar = resolver.','neutro')],
  quiz:Q('Qual verbo deixa “hacer un informe” mais preciso num texto formal?','elaborar un informe',['poner un informe','dar un informe','echar un informe'],'Elaborar, redactar: mais precisos que hacer.')},
 [G+'ironia-1bb000480542']:{intro:'Ironia espanhola: qué bien, lo que faltaba, genial, pues muy bien. O tom diz o contrário das palavras.',lines:[
  L('¡Lo que faltaba!','Só faltava essa!','Ironia diante de mais um problema.'),
  L('Genial, otra vez sin luz.','Ótimo, sem luz de novo.','Genial dito com tom irônico.'),
  L('Pues sí que empezamos bien.','Começamos bem, hein.','Ironia: começou mal.'),
  L('Muy bonito, sí señor.','Muito bonito, hein.','Bronca irônica.')],
  quiz:Q('Se alguém perde o trem e diz “¡lo que faltaba!”, quer dizer:','Só faltava essa.',['Era o que eu precisava.','Ainda falta o trem.','Que sorte a minha.'],'Lo que faltaba = mais um problema, ironicamente.')},
 [G+'sarcasmo-61e1daef9290']:{intro:'Sarcasmo na fala: no, si…, tú sí que sabes, venga ya, sí, claro.',lines:[
  L('Sí, claro, y yo soy el Papa.','Sei, e eu sou o Papa.','Sarcasmo para não acreditar.','gíria'),
  L('Venga ya, no me lo creo.','Ah, para, não acredito.','Venga ya = qual é.'),
  L('Tú sí que sabes, ¿eh?','Você é muito esperto, né?','Elogio sarcástico.'),
  L('No, si encima tendré yo la culpa.','Ah, claro, e ainda por cima a culpa é minha.','No, si… = sarcasmo de queixa.')],
  quiz:Q('Como dizer “sei, e eu nasci ontem” com sarcasmo?','Sí, claro, y yo me chupo el dedo.',['Sí, claro, y nací ayer por la tarde.','No, si yo nací ayer.','Claro que sí, nací ayer.'],'Chuparse el dedo = ser ingênuo: “e eu sou bobo”.')},
 [G+'doble-sentido-5379c82b5d31']:{intro:'Duplo sentido do dia a dia: como siempre (nunca), qué puntual (atrasado), menudo… (que baita).',lines:[
  L('Como siempre, llegando a su hora.','Como sempre, chegando no horário (só que não).','Ironia com quem atrasa.'),
  L('¡Menudo día llevo!','Que dia, viu!','Menudo = que baita (bom ou ruim).'),
  L('Menuda fiesta, ¿eh?','Que festa, hein?','Pode ser elogio ou crítica.'),
  L('Qué puntual eres.','Como você é pontual.','Pelo tom, pode ser crítica.')],
  quiz:Q('“¡Menudo lío!” quer dizer:','Que baita confusão!',['Que confusão pequena!','Que pouca coisa!','Que embrulho miúdo!'],'Menudo, em exclamação, intensifica: que baita.')},
 [G+'recursos-retoricos-8e5f98135891']:{intro:'Perguntas retóricas e repetição também vivem na fala: ¿Pero tú qué te has creído?, ¿Cuántas veces te lo tengo que decir?',lines:[
  L('¿Cuántas veces te lo tengo que decir?','Quantas vezes eu tenho que te falar?','Pergunta retórica de bronca.'),
  L('¿Pero tú qué te has creído?','Mas quem você pensa que é?','Retórica de indignação.'),
  L('Trabaja, trabaja y trabaja.','Trabalha, trabalha e trabalha.','Repetição para insistir.','neutro'),
  L('¿A quién se le ocurre?','A quem passa pela cabeça uma coisa dessas?','Crítica retórica.')],
  quiz:Q('Como dizer “quem teve essa ideia genial?” com ironia retórica?','¿A quién se le ha ocurrido esto?',['¿Quién ha ocurrido esto?','¿A quién ocurrió se esto?','¿Quién se le ocurre esto a?'],'Ocurrírsele algo a alguien = ter uma ideia.')},
 [G+'persuasion-3dbabcf4f50f']:{intro:'Para convencer alguém no dia a dia: hazme caso, te lo digo yo, ¿a que sí?, piénsalo.',lines:[
  L('Hazme caso, que sé de lo que hablo.','Me ouve, que eu sei do que estou falando.','Hacer caso = ouvir o conselho.'),
  L('Te lo digo yo.','Pode confiar no que estou dizendo.','Ênfase pessoal.'),
  L('Está buenísimo, ¿a que sí?','Está uma delícia, não está?','¿A que sí? busca concordância.'),
  L('Piénsalo con calma y me dices.','Pensa com calma e me fala.','Sem pressão.','neutro')],
  quiz:Q('Qual expressão busca que o outro concorde (“não é?”)?','¿a que sí?',['¿a que no sí?','¿verdad que sí no?','¿sí que a?'],'¿A que sí? / ¿a que no? pede confirmação.')},
 [G+'figuras-literarias-c6b69d4a54a9']:{intro:'Figuras de linguagem que a fala usa sem perceber: hipérbole (te lo he dicho mil veces), metáfora (es un sol), personificação.',lines:[
  L('Te lo he dicho mil veces.','Já te falei mil vezes.','Hipérbole.'),
  L('Tu abuela es un sol.','Sua avó é um amor.','Metáfora carinhosa.'),
  L('El ordenador ha decidido morirse.','O computador resolveu morrer.','Personificação com humor.'),
  L('Tengo un hambre que me comería un caballo.','Estou com uma fome de comer um boi.','Hipérbole: em espanhol, um cavalo.')],
  quiz:Q('Como dizer “estou com uma fome de leão” em espanhol?','Tengo un hambre que me comería un caballo.',['Tengo un hambre de león me comería.','Tengo hambre de comer un buey entero.','Tengo un hambre que comía una vaca.'],'Em espanhol, a hipérbole clássica é comer un caballo.')},
 [G+'espanol-latinoamerica-3d16d58f289a']:{intro:'Na América Latina: ustedes no lugar de vosotros, carro, celular, computadora. É o mesmo idioma com outras escolhas.',lines:[
  L('¿Ustedes ya comieron?','Vocês já comeram? (América Latina)','Ustedes para todos; indefinido no lugar do perfecto.'),
  L('Se me quedó el celular en el carro.','Esqueci o celular no carro.','Celular e carro: América Latina.'),
  L('¿Vosotros ya habéis comido?','Vocês já comeram? (Espanha)','Versão da Espanha.'),
  L('Ahorita lo hago.','Já já eu faço.','Ahorita, no México, pode ser agora ou mais tarde.','gíria')],
  quiz:Q('Na Cidade do México, “ahorita” pode querer dizer:','já já, daqui a pouco (ou bem mais tarde).',['ontem.','nunca mais.','há muito tempo.'],'Ahorita é elástico: depende do tom.')},
 [G+'diferencias-regionales-5035408a1ca6']:{intro:'Diferenças que causam confusão: coger (Espanha: pegar; em parte da América, palavrão), ordenador e computadora, zumo e jugo.',lines:[
  L('Voy a coger el metro.','Vou pegar o metrô. (Espanha)','Na Espanha, coger é neutro.'),
  L('Voy a tomar el subte.','Vou pegar o metrô. (Argentina)','Na Argentina: tomar e subte.'),
  L('¿Me pones un zumo de naranja?','Me vê um suco de laranja?','Zumo na Espanha; jugo na América.'),
  L('Se me ha estropeado el ordenador.','Meu computador quebrou.','Ordenador na Espanha; computadora na América.','neutro')],
  quiz:Q('Na Argentina, como dizer “vou pegar o ônibus”, evitando “coger”?','Voy a tomar el colectivo.',['Voy a coger el colectivo.','Voy a agarrar el bus fuerte.','Voy a montar el ómnibus.'],'Na Argentina, use tomar; colectivo = ônibus.')},
 [G+'voseo-92a448d4d0c4']:{intro:'O voseo da Argentina e do Uruguai: vos sos, vos tenés, vení, mirá. O vos substitui o tú.',lines:[
  L('¿Vos sos de acá?','Você é daqui?','Sos = eres.'),
  L('Mirá, no sé qué decirte.','Olha, não sei o que te dizer.','Mirá = mira.'),
  L('Vení que te muestro.','Vem que eu te mostro.','Vení = ven.'),
  L('Che, ¿querés un mate?','Ei, quer um mate?','Che = ei; querés = quieres.','gíria')],
  quiz:Q('Em Buenos Aires, como dizer “você tem razão”?','Vos tenés razón.',['Vos tienes razón.','Vos tenéis razón.','Tú tenés razón.'],'Voseo: vos + tenés (acento no fim).')},
 [G+'sintesis-textual-68028b768952']:{intro:'Para resumir falando: en resumen, total, vamos, a lo que voy, que…',lines:[
  L('A lo que voy es que no compensa.','O que eu quero dizer é que não compensa.','A lo que voy = meu ponto é.'),
  L('Vamos, que no te apetece.','Ou seja, você não está a fim.','Vamos, que = em resumo.'),
  L('Resumiendo: llegamos tarde.','Resumindo: chegamos atrasados.','Resumiendo = resumindo.','neutro'),
  L('Total, que nos quedamos sin cenar.','Resultado: ficamos sem jantar.','Total, que = resultado.')],
  quiz:Q('Como dizer “resumindo, você não quer ir”?','Vamos, que no quieres ir.',['Vamos que no quieras ir.','Vamos, no quieres que ir.','Vámonos, que no quieres ir.'],'Vamos, que… resume o que o outro quis dizer.')},
 [G+'critica-constructiva-e013e60b00c4']:{intro:'Para criticar sem ferir: me encanta, pero…, yo quizá cambiaría…, ¿y si probamos…?',lines:[
  L('Me encanta, pero yo quizá cambiaría el final.','Adorei, mas eu talvez mudaria o final.','Elogio + sugestão.'),
  L('¿Y si probamos otra cosa?','E se a gente tentasse outra coisa?','¿Y si…? sugere sem impor.'),
  L('Está muy bien, solo le daría una vuelta al título.','Está ótimo, só repensaria o título.','Darle una vuelta = repensar.'),
  L('No está mal, pero se puede mejorar.','Não está ruim, mas dá para melhorar.','Crítica suave.','neutro')],
  quiz:Q('Como dizer “eu repensaria essa parte”?','Yo le daría una vuelta a esta parte.',['Yo le daría una vez a esta parte.','Yo vueltaría esta parte.','Yo giraría esta parte otra.'],'Darle una vuelta a algo = repensar, revisar.')},
 [G+'reformulacion-2b71eb5a0753']:{intro:'Para reformular na hora: o sea, mejor dicho, quiero decir, bueno, que…',lines:[
  L('Mañana, o sea, el lunes.','Amanhã, quer dizer, na segunda.','O sea = quer dizer.'),
  L('Es caro, bueno, carísimo.','É caro, bom, caríssimo.','Bueno corrige para mais.'),
  L('Somos cinco, mejor dicho, seis.','Somos cinco, ou melhor, seis.','Mejor dicho = ou melhor.','neutro'),
  L('No es eso, quiero decir que me da igual.','Não é isso, quero dizer que tanto faz.','Quiero decir = quero dizer.')],
  quiz:Q('Como corrigir-se: “somos três, ou melhor, quatro”?','Somos tres, mejor dicho, cuatro.',['Somos tres, mejor decir, cuatro.','Somos tres, o mejor, cuatro dicho.','Somos tres, dicho mejor cuatro.'],'Mejor dicho = ou melhor.')},
};
