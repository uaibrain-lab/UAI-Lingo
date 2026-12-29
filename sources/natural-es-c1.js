// Espanhol C1 (Espanha): fala natural nas lições de gramática do C1. Ortotipografia
// acadêmica fica de fora, porque trata de escrita.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const G='fl-es-es-grammar-';
export const NATURAL_ES_C1={
 [G+'subjuntivo-concesivo-903e58ddbcd7']:{intro:'Concessão na fala: por mucho que, aunque + subjuntivo, digas lo que digas, pase lo que pase.',lines:[
  L('Digas lo que digas, voy a ir.','Diga o que disser, eu vou.','Verbo + lo que + mesmo verbo no subjuntivo: digas lo que digas (diga o que disser).'),
  L('Pase lo que pase, te llamo.','Aconteça o que acontecer, te ligo.','Pase lo que pase é fórmula fixa: aconteça o que acontecer.','neutro'),
  L('Por mucho que insistas, no pienso cambiar.','Por mais que você insista, não vou mudar.','Por mucho que + subjuntivo é “por mais que”; no pienso = não pretendo.'),
  L('Aunque me lo jures, no me lo creo.','Mesmo que você jure, não acredito.','Aunque + subjuntivo é “mesmo que”, para algo hipotético: aunque me lo jures.')],
  quiz:Q('Como dizer “custe o que custar, eu termino”?','Cueste lo que cueste, lo termino.',['Cuesta lo que cuesta, lo termino.','Costará lo que cueste, lo termino.','Cueste lo que costó, lo termino.'],'Reduplicação: verbo no subjuntivo + lo que + o mesmo verbo.')},
 [G+'subjuntivo-final-467abafa2cce']:{intro:'Finalidade na fala: para que, a ver si, no vaya a ser que (por via das dúvidas).',lines:[
  L('Llévate un paraguas, no vaya a ser que llueva.','Leva um guarda-chuva, vai que chove.','No vaya a ser que = por via das dúvidas.'),
  L('Te lo mando para que le eches un ojo.','Te mando para você dar uma olhada.','Echar un ojo é dar uma olhada; para que pede subjuntivo: eches.','gíria'),
  L('Habla más alto, que no te oímos.','Fala mais alto, que a gente não está ouvindo.','Que, depois de um pedido, explica o motivo: que no te oímos.'),
  L('Lo dejo aquí para que no se me olvide.','Vou deixar aqui para não esquecer.','Para que + subjuntivo dá a finalidade; se me olvide = esquecer sem querer.','neutro')],
  quiz:Q('Como dizer “leva casaco, vai que esfria”?','Llévate abrigo, no vaya a ser que refresque.',['Llévate abrigo, no va a ser que refresca.','Llévate abrigo, por si refrescará.','Llévate abrigo, que no vaya refrescar.'],'No vaya a ser que + subjuntivo = por precaução.')},
 [G+'subjuntivo-relativo-aeacc6ba2643']:{intro:'Com relativo, subjuntivo quando a coisa é hipotética: Busco un piso que tenga terraza, El que llegue primero, que pida.',lines:[
  L('Busco un piso que tenga terraza.','Procuro um apê que tenha terraço.','Algo que ainda não sei se existe pede subjuntivo: un piso que tenga.'),
  L('El que llegue primero, que coja sitio.','Quem chegar primeiro guarda lugar.','El que + subjuntivo é “quem”; coger sitio é guardar lugar.'),
  L('No conozco a nadie que haga eso.','Não conheço ninguém que faça isso.','Nadie que pede subjuntivo: no conozco a nadie que haga eso.','neutro'),
  L('Pide lo que te apetezca.','Pede o que você estiver com vontade.','Lo que + subjuntivo deixa a escolha aberta: o que você quiser.')],
  quiz:Q('Como dizer “pede o que você quiser”?','Pide lo que quieras.',['Pide lo que quieres tú.','Pide lo que querrás.','Pide lo cual quieras.'],'Para algo indefinido, lo que + subjuntivo: pide lo que quieras.')},
 [G+'pasiva-refleja-c53c89992861']:{intro:'A passiva com se aparece também na fala sobre trabalho: se ha decidido, se han tomado medidas, se comenta que…',lines:[
  L('Se ha decidido aplazar la reunión.','Decidiram adiar a reunião.','Se ha decidido é impessoal formal: decidiu-se, sem dizer quem.','neutro'),
  L('Se comenta que va a dimitir.','Dizem por aí que ele vai pedir demissão.','Se comenta que… é “corre o boato que”; dimitir é pedir demissão de um cargo.'),
  L('Se han vendido todas las entradas.','Venderam todos os ingressos.','Com se passivo, o verbo concorda com a coisa: se han vendido las entradas.'),
  L('Aquí no se hace caso a nadie.','Aqui ninguém dá bola para ninguém.','Hacer caso a alguien é dar atenção, dar ouvidos.')],
  quiz:Q('Como dizer “dizem por aí que vão fechar a loja”?','Se comenta que van a cerrar la tienda.',['Se comentan que van a cerrar la tienda.','Comentan se que van a cerrar la tienda.','Es comentado que se cierran la tienda.'],'Se comenta que… é “dizem por aí que”, sem dizer quem.')},
 [G+'nominalizacion-bd68a122098e']:{intro:'A nominalização é típica do texto formal. Na fala, volta-se ao verbo: la subida de precios vira han subido los precios.',lines:[
  L('La subida de los precios preocupa a todos.','O aumento dos preços preocupa todo mundo.','A nominalização (la subida) dá tom de jornal; na fala: han subido los precios.','neutro'),
  L('Han subido muchísimo los precios.','Os preços subiram muito.','Na fala, prefere-se o verbo: han subido los precios.'),
  L('Tras la llegada del tren, se abrieron las puertas.','Após a chegada do trem, as portas se abriram.','Tras + substantivo é formal, de texto escrito: após a chegada.','neutro'),
  L('Cuando llegó el tren, abrieron las puertas.','Quando o trem chegou, abriram as portas.','Na fala, cuando + verbo substitui tras + substantivo.')],
  quiz:Q('Qual é a versão falada de “la cancelación del vuelo nos sorprendió”?','Nos sorprendió que cancelaran el vuelo.',['La cancelación del vuelo fue sorpresiva para nos.','Nos cancelación sorprendió el vuelo.','Se sorprendió la cancelación del vuelo.'],'Na conversa, troca-se o substantivo pelo verbo.')},
 [G+'impersonalidad-49c3e3571922']:{intro:'No formal: se ha demostrado, cabe señalar. Na fala: dicen que, la gente, uno.',lines:[
  L('Se ha demostrado que dormir poco engorda.','Foi comprovado que dormir pouco engorda.','Se ha demostrado que… é impessoal formal, típico de notícias de ciência.','neutro'),
  L('Dicen que dormir poco engorda.','Dizem que dormir pouco engorda.','Dicen que… é o impessoal da fala: dizem que.'),
  L('Uno ya no sabe qué creer.','A gente já não sabe no que acreditar.','Uno, como sujeito, é “a gente, a pessoa” em geral.'),
  L('Cabe señalar que no hay datos.','Vale ressaltar que não há dados.','Cabe señalar que é “vale ressaltar”, fórmula de texto formal.','neutro')],
  quiz:Q('Na fala, como dizer “a gente nunca sabe”?','Uno nunca sabe.',['Se nunca sabe uno.','Nosotros nunca se sabe.','Cabe nunca saber.'],'Uno é o sujeito genérico, “a gente”: uno nunca sabe.')},
 [G+'campos-semanticos-d247f8b79058']:{intro:'Na fala, a precisão vem de intensificar: hace un frío que pela, está helado, estoy muerto de sueño.',lines:[
  L('Hace un frío glacial.','Está um frio glacial.','Glacial = muito intenso, registro neutro.','neutro'),
  L('El agua está helada.','A água está gelada.','Helado é gelado, muito frio; el agua leva el, mas é feminino: helada.','neutro'),
  L('Estoy muerto de sueño.','Estou morrendo de sono.','Estar muerto de + nome intensifica: muerto de sueño (morrendo de sono).'),
  L('Hace un calor que te mueres.','Está um calor de matar.','Que te mueres intensifica: hace un calor que te mueres.')],
  quiz:Q('Como dizer “está um calor insuportável” de forma coloquial?','Hace un calor que te mueres.',['Hace un calor que mueres tú.','Está un calor de morir.','Hace calor muy mucho.'],'Que te mueres intensifica: um calor de matar.')},
 [G+'derivacion-2e2a96d45064']:{intro:'Sufixos que a fala adora: -azo (golpe ou exagero), -ito (carinho), -ón (grande), -ucho (feio).',lines:[
  L('Me di un golpazo con la puerta.','Dei uma pancada daquelas na porta.','O sufixo -azo indica um golpe forte: golpazo, portazo.'),
  L('Espera un momentito.','Espera um minutinho.','O sufixo -ito suaviza o pedido: un momentito.'),
  L('Es un cochazo.','É um carrão.','O sufixo -azo também elogia pelo tamanho: un cochazo (um carrão).','gíria'),
  L('Vivía en un pisucho horrible.','Morava num apartamentinho horrível.','O sufixo -ucho é pejorativo: un pisucho (um apartamento ruim).')],
  quiz:Q('O que quer dizer “¡qué cochazo!”?','Que carrão!',['Que carro velho!','Que carrinho!','Que batida de carro!'],'O sufixo -azo aumenta e pode elogiar: cochazo (carrão).')},
 [G+'precision-lexica-2cead97dfa7d']:{intro:'Verbos genéricos como hacer e poner soam pobres na escrita; na fala, são normais. O C1 sabe trocar quando precisa.',lines:[
  L('Han puesto nuevas medidas.','Puseram novas medidas.','Na fala, poner serve para quase tudo; no texto, prefira um verbo preciso.'),
  L('Han implantado nuevas medidas.','Implantaram novas medidas.','Implantar é o verbo preciso para medidas; poner seria coloquial.','neutro'),
  L('Voy a hacer la cena.','Vou fazer o jantar.','Na fala, hacer serve para preparar comida: hacer la cena.'),
  L('Esto no soluciona nada.','Isso não resolve nada.','Solucionar é resolver; nada depois do verbo reforça a negativa.','neutro')],
  quiz:Q('Qual verbo deixa “hacer un informe” mais preciso num texto formal?','elaborar un informe',['poner un informe','dar un informe','echar un informe'],'Elaborar, redactar: mais precisos que hacer.')},
 [G+'ironia-1bb000480542']:{intro:'Ironia espanhola: qué bien, lo que faltaba, genial, pues muy bien. O tom diz o contrário das palavras.',lines:[
  L('¡Lo que faltaba!','Só faltava essa!','¡Lo que faltaba! reage com ironia a mais um problema: só faltava essa.'),
  L('Genial, otra vez sin luz.','Ótimo, sem luz de novo.','Genial, com tom irônico, quer dizer o contrário: que maravilha.'),
  L('Pues sí que empezamos bien.','Começamos bem, hein.','Pues sí que empezamos bien é ironia: começou mal.'),
  L('Muy bonito, sí señor.','Muito bonito, hein.','Muy bonito, sí señor é uma bronca irônica: que bonito, hein.')],
  quiz:Q('Se alguém perde o trem e diz “¡lo que faltaba!”, quer dizer:','Só faltava essa.',['Era o que eu precisava.','Ainda falta o trem.','Que sorte a minha.'],'Lo que faltaba = mais um problema, ironicamente.')},
 [G+'sarcasmo-61e1daef9290']:{intro:'Sarcasmo na fala: no, si…, tú sí que sabes, venga ya, sí, claro.',lines:[
  L('Sí, claro, y yo soy el Papa.','Sei, e eu sou o Papa.','Y yo soy el Papa é sarcasmo para dizer que não acredita.','gíria'),
  L('Venga ya, no me lo creo.','Ah, para, não acredito.','Venga ya é “ah, para, qual é”: mostra descrença.'),
  L('Tú sí que sabes, ¿eh?','Você é muito esperto, né?','Tú sí que sabes, com tom irônico, é um elogio sarcástico.'),
  L('No, si encima tendré yo la culpa.','Ah, claro, e ainda por cima a culpa é minha.','No, si… abre uma queixa sarcástica: e ainda a culpa é minha.')],
  quiz:Q('Como dizer “sei, e eu nasci ontem” com sarcasmo?','Sí, claro, y yo me chupo el dedo.',['Sí, claro, y nací ayer por la tarde.','No, si yo nací ayer.','Claro que sí, nací ayer.'],'Chuparse el dedo = ser ingênuo: “e eu sou bobo”.')},
 [G+'doble-sentido-5379c82b5d31']:{intro:'Duplo sentido do dia a dia: como siempre (nunca), qué puntual (atrasado), menudo… (que baita).',lines:[
  L('Como siempre, llegando a su hora.','Como sempre, chegando no horário (só que não).','Como siempre + gerúndio, com ironia, critica quem sempre se atrasa.'),
  L('¡Menudo día llevo!','Que dia, viu!','Menudo + nome é “que baita”, bom ou ruim: ¡menudo día!'),
  L('Menuda fiesta, ¿eh?','Que festa, hein?','Menuda fiesta pode ser elogio ou crítica: o tom decide.'),
  L('Qué puntual eres.','Como você é pontual.','Qué puntual eres pode ser elogio ou crítica, conforme o tom e a hora.')],
  quiz:Q('“¡Menudo lío!” quer dizer:','Que baita confusão!',['Que confusão pequena!','Que pouca coisa!','Que embrulho miúdo!'],'Menudo, em exclamação, intensifica: que baita.')},
 [G+'recursos-retoricos-8e5f98135891']:{intro:'Perguntas retóricas e repetição também vivem na fala: ¿Pero tú qué te has creído?, ¿Cuántas veces te lo tengo que decir?',lines:[
  L('¿Cuántas veces te lo tengo que decir?','Quantas vezes eu tenho que te falar?','A pergunta retórica dá bronca: não espera resposta.'),
  L('¿Pero tú qué te has creído?','Mas quem você pensa que é?','¿Qué te has creído? é retórica de indignação: quem você pensa que é?'),
  L('Trabaja, trabaja y trabaja.','Trabalha, trabalha e trabalha.','Repetir o verbo insiste na ideia: só trabalha.','neutro'),
  L('¿A quién se le ocurre?','A quem passa pela cabeça uma coisa dessas?','Ocurrírsele algo a alguien é ter a ideia: a quem passa pela cabeça?')],
  quiz:Q('Como dizer “quem teve essa ideia genial?” com ironia retórica?','¿A quién se le ha ocurrido esto?',['¿Quién ha ocurrido esto?','¿A quién ocurrió se esto?','¿Quién se le ocurre esto a?'],'Ocurrírsele algo a alguien = ter uma ideia.')},
 [G+'persuasion-3dbabcf4f50f']:{intro:'Para convencer alguém no dia a dia: hazme caso, te lo digo yo, ¿a que sí?, piénsalo.',lines:[
  L('Hazme caso, que sé de lo que hablo.','Me ouve, que eu sei do que estou falando.','Hacer caso é ouvir um conselho; que explica: eu sei do que falo.'),
  L('Te lo digo yo.','Pode confiar no que estou dizendo.','Te lo digo yo, com yo no fim, dá ênfase: pode confiar em mim.'),
  L('Está buenísimo, ¿a que sí?','Está uma delícia, não está?','¿A que sí? no fim busca a concordância do outro: não está?'),
  L('Piénsalo con calma y me dices.','Pensa com calma e me fala.','Piénsalo con calma tira a pressão; me dices = me fala depois.','neutro')],
  quiz:Q('Qual expressão busca que o outro concorde (“não é?”)?','¿a que sí?',['¿a que no sí?','¿verdad que sí no?','¿sí que a?'],'¿A que sí? / ¿a que no? pede confirmação.')},
 [G+'figuras-literarias-c6b69d4a54a9']:{intro:'Figuras de linguagem que a fala usa sem perceber: hipérbole (te lo he dicho mil veces), metáfora (es un sol), personificação.',lines:[
  L('Te lo he dicho mil veces.','Já te falei mil vezes.','Mil veces é hipérbole: já te falei mil vezes.'),
  L('Tu abuela es un sol.','Sua avó é um amor.','Ser un sol é ser um amor de pessoa, uma metáfora carinhosa.'),
  L('El ordenador ha decidido morirse.','O computador resolveu morrer.','Personificar o computador dá humor: ha decidido morirse.'),
  L('Tengo un hambre que me comería un caballo.','Estou com uma fome de comer um boi.','Em espanhol, a fome come um cavalo; em português, um boi.')],
  quiz:Q('Como dizer “estou com uma fome de leão” em espanhol?','Tengo un hambre que me comería un caballo.',['Tengo un hambre de león me comería.','Tengo hambre de comer un buey entero.','Tengo un hambre que comía una vaca.'],'Em espanhol, a hipérbole clássica é comer un caballo.')},
 [G+'espanol-latinoamerica-3d16d58f289a']:{intro:'Na América Latina: ustedes no lugar de vosotros, carro, celular, computadora. É o mesmo idioma com outras escolhas.',lines:[
  L('¿Ustedes ya comieron?','Vocês já comeram? (América Latina)','Ustedes para todos; indefinido no lugar do perfecto.'),
  L('Se me quedó el celular en el carro.','Esqueci o celular no carro.','Celular e carro são da América Latina; na Espanha, móvil e coche.'),
  L('¿Vosotros ya habéis comido?','Vocês já comeram? (Espanha)','Vosotros é o plural informal da Espanha; na América Latina, ustedes.'),
  L('Ahorita lo hago.','Já já eu faço.','Ahorita, no México, pode ser agora ou mais tarde.','gíria')],
  quiz:Q('Na Cidade do México, “ahorita” pode querer dizer:','já já, daqui a pouco (ou bem mais tarde).',['ontem.','nunca mais.','há muito tempo.'],'No México, ahorita é elástico: pode ser já já ou bem mais tarde.')},
 [G+'diferencias-regionales-5035408a1ca6']:{intro:'Diferenças que causam confusão: coger (Espanha: pegar; em parte da América, palavrão), ordenador e computadora, zumo e jugo.',lines:[
  L('Voy a coger el metro.','Vou pegar o metrô. (Espanha)','Na Espanha, coger é neutro (pegar); em vários países da América é vulgar.'),
  L('Voy a tomar el subte.','Vou pegar o metrô. (Argentina)','Na Argentina, o metrô é el subte, e se diz tomar, não coger.'),
  L('¿Me pones un zumo de naranja?','Me vê um suco de laranja?','Zumo é o suco na Espanha; na América Latina se diz jugo.'),
  L('Se me ha estropeado el ordenador.','Meu computador quebrou.','Ordenador na Espanha; computadora na América.','neutro')],
  quiz:Q('Na Argentina, como dizer “vou pegar o ônibus”, evitando “coger”?','Voy a tomar el colectivo.',['Voy a coger el colectivo.','Voy a agarrar el bus fuerte.','Voy a montar el ómnibus.'],'Na Argentina, use tomar; colectivo = ônibus.')},
 [G+'voseo-92a448d4d0c4']:{intro:'O voseo da Argentina e do Uruguai: vos sos, vos tenés, vení, mirá. O vos substitui o tú.',lines:[
  L('¿Vos sos de acá?','Você é daqui?','No voseo argentino, vos sos substitui tú eres; acá = aqui.'),
  L('Mirá, no sé qué decirte.','Olha, não sei o que te dizer.','No voseo, o imperativo é mirá, com acento no a: olha.'),
  L('Vení que te muestro.','Vem que eu te mostro.','Vení é o imperativo do voseo para ven: vem.'),
  L('Che, ¿querés un mate?','Ei, quer um mate?','Che é “ei” na Argentina; querés é o voseo de quieres.','gíria')],
  quiz:Q('Em Buenos Aires, como dizer “você tem razão”?','Vos tenés razón.',['Vos tienes razón.','Vos tenéis razón.','Tú tenés razón.'],'No voseo argentino, vos tenés leva acento no fim; em tú seria tienes.')},
 [G+'sintesis-textual-68028b768952']:{intro:'Para resumir falando: en resumen, total, vamos, a lo que voy, que…',lines:[
  L('A lo que voy es que no compensa.','O que eu quero dizer é que não compensa.','A lo que voy es que… é “meu ponto é que”: volta ao principal.'),
  L('Vamos, que no te apetece.','Ou seja, você não está a fim.','Vamos, que… resume e conclui: ou seja, você não está a fim.'),
  L('Resumiendo: llegamos tarde.','Resumindo: chegamos atrasados.','Resumiendo, com dois-pontos, anuncia o resumo da história.','neutro'),
  L('Total, que nos quedamos sin cenar.','Resultado: ficamos sem jantar.','Total, que… dá o resultado: resultado, ficamos sem jantar.')],
  quiz:Q('Como dizer “resumindo, você não quer ir”?','Vamos, que no quieres ir.',['Vamos que no quieras ir.','Vamos, no quieres que ir.','Vámonos, que no quieres ir.'],'Vamos, que… resume o que o outro quis dizer.')},
 [G+'critica-constructiva-e013e60b00c4']:{intro:'Para criticar sem ferir: me encanta, pero…, yo quizá cambiaría…, ¿y si probamos…?',lines:[
  L('Me encanta, pero yo quizá cambiaría el final.','Adorei, mas eu talvez mudaria o final.','Elogio + condicional suave: yo quizá cambiaría (eu talvez mudaria).'),
  L('¿Y si probamos otra cosa?','E se a gente tentasse outra coisa?','¿Y si + presente? sugere sem impor: e se a gente tentasse?'),
  L('Está muy bien, solo le daría una vuelta al título.','Está ótimo, só repensaria o título.','Darle una vuelta a algo é repensar, rever: le daría una vuelta.'),
  L('No está mal, pero se puede mejorar.','Não está ruim, mas dá para melhorar.','No está mal, pero… critica com suavidade.','neutro')],
  quiz:Q('Como dizer “eu repensaria essa parte”?','Yo le daría una vuelta a esta parte.',['Yo le daría una vez a esta parte.','Yo vueltaría esta parte.','Yo giraría esta parte otra.'],'Darle una vuelta a algo = repensar, revisar.')},
 [G+'reformulacion-2b71eb5a0753']:{intro:'Para reformular na hora: o sea, mejor dicho, quiero decir, bueno, que…',lines:[
  L('Mañana, o sea, el lunes.','Amanhã, quer dizer, na segunda.','O sea corrige ou precisa o que foi dito: quer dizer.'),
  L('Es caro, bueno, carísimo.','É caro, bom, caríssimo.','Bueno no meio da frase corrige para mais: bom, caríssimo.'),
  L('Somos cinco, mejor dicho, seis.','Somos cinco, ou melhor, seis.','Mejor dicho é “ou melhor”, para corrigir na hora.','neutro'),
  L('No es eso, quiero decir que me da igual.','Não é isso, quero dizer que tanto faz.','Quiero decir que… explica de novo: quero dizer que.')],
  quiz:Q('Como corrigir-se: “somos três, ou melhor, quatro”?','Somos tres, mejor dicho, cuatro.',['Somos tres, mejor decir, cuatro.','Somos tres, o mejor, cuatro dicho.','Somos tres, dicho mejor cuatro.'],'Mejor dicho corrige o que acabou de dizer: ou melhor.')},
};
