// Léxico, comunicação e cultura do espanhol: leituras autorais e ficcionais, duas por nível, no mesmo
// formato das oficinas de francês (o campo do glossário se chama fr por herança e guarda o espanhol).
// Cobre Espanha e América Latina; um caso narrado não descreve uma população inteira.
const entry=(id,lessonId,level,kind,title,goal,guide,passage,glossary,questions,production,reviewPoints)=>({
 id,lessonId,level,kind,title,goal,guide,passage,
 glossary:glossary.map(([fr,pt])=>({fr,pt})),
 questions:questions.map(([prompt,choices,answer,why])=>({prompt,choices,answer,why})),
 production,reviewPoints
});
export const spanishCultureModules=Object.freeze([
 entry('tapas-granada','es-cafe','A1','cotidiano','Tapas num bar de Granada',
 'Entender um pedido simples num bar espanhol e o costume da tapa grátis.',
 'Em Granada e em algumas cidades da Espanha, cada bebida vem com uma tapa grátis. Repare em como Marta pede (“ponme”, “una caña”) e em como pede a conta (“¿me cobras?”). O tú com o garçom é comum na Espanha.',
 'Marta entra en un bar de Granada con su amigo Lucas. Hay mucha gente y mucho ruido. El camarero pregunta: “¿Qué os pongo?”. Marta dice: “Ponme una caña, por favor, y para él un tinto de verano”. Con las bebidas llegan dos tapas gratis: patatas bravas y un poco de jamón. Al final, Marta pregunta: “¿Me cobras?”. Son cinco euros.',
 [['una caña','um chope pequeno'],['¿Qué os pongo?','O que vocês vão querer?'],['¿Me cobras?','Pode me cobrar? (a conta)']],
 [['O que Marta pede para ela?',['Un tinto de verano.','Una caña.','Un café.','Agua.'],1,'Ela diz “Ponme una caña”, ou seja, pede um chope pequeno.'],['O que chega junto com as bebidas?',['La cuenta.','Dos tapas gratis.','Un menú.','Nada.'],1,'Com as bebidas chegam duas tapas grátis, costume de Granada.'],['Como Marta pede a conta?',['¿Cuánto es la tapa?','¿Me cobras?','¿Dónde está el baño?','¿Qué os pongo?'],1,'“¿Me cobras?” é a forma informal de pedir para pagar.']],
 'Escreva em espanhol um pequeno diálogo num bar: você pede duas bebidas, pergunta o que tem para comer e pede a conta.',
 ['Usei ponme ou me pones para pedir no bar.','Incluí uma pergunta sobre a comida.','Pedi a conta com uma forma natural.']),
 entry('horarios-espana','es-horas','A1','cultura','A que horas se come na Espanha?',
 'Entender horários de refeições e de comércio na Espanha.',
 'Na Espanha, o almoço (la comida) costuma ser entre duas e três da tarde, e o jantar (la cena) depois das nove. Atenção: “la comida” é o almoço, e o café da manhã é “el desayuno”. Um caso narrado não descreve todos os espanhóis.',
 'Lucas llega a Madrid y tiene hambre a las doce. Busca un restaurante, pero la cocina abre a la una y media. Su compañera de piso, Elena, le explica: “Aquí comemos a las dos o a las tres, y cenamos a las nueve y media o a las diez”. Por la noche, a las ocho, Lucas quiere cenar, pero el restaurante está vacío. A las diez, está lleno de familias.',
 [['la comida','o almoço'],['la cena','o jantar'],['lleno','cheio']],
 [['Por que Lucas não consegue almoçar ao meio-dia?',['El restaurante está cerrado para siempre.','La cocina abre a la una y media.','No tiene dinero.','Elena no quiere ir.'],1,'O texto diz que a cozinha só abre à uma e meia.'],['A que horas Elena janta?',['A las seis.','A las ocho.','A las nueve y media o a las diez.','A medianoche siempre.'],2,'Elena diz “cenamos a las nueve y media o a las diez”.'],['Como está o restaurante às dez da noite?',['Vacío.','Cerrado.','Lleno de familias.','En silencio.'],2,'Às dez, o restaurante está cheio de famílias.']],
 'Compare em cinco frases os horários de refeição da sua casa com os da Espanha, usando comer, cenar, desayunar e as horas.',
 ['Usei la comida e la cena com o sentido espanhol.','Escrevi as horas corretamente em espanhol.','Fiz uma comparação clara entre os dois países.']),
 entry('mate-buenos-aires','fl-es-es-vocabulary-experiencias-a2-7a2491afae3a','A2','cultura','A roda de mate em Buenos Aires',
 'Entender as regras de compartilhar o mate e o voseo do dia a dia.',
 'Na Argentina e no Uruguai, o mate é compartilhado numa roda. Quem prepara é o cebador, e dizer “gracias” significa que você não quer mais. Repare no voseo: “¿Querés?” em vez de “¿Quieres?”.',
 'En su primer día en Buenos Aires, Ana va a la casa de unos compañeros de la facultad. Martín prepara el mate y le pasa la calabaza: “¿Querés uno?”. Ana lo toma todo y dice “gracias”. Martín sonríe y ya no le ofrece más. Más tarde, Sofía le explica: “Si decís gracias, significa que no querés más. Y no hay que mover la bombilla, ¿eh?”. Ana se ríe y pide otro.',
 [['la bombilla','o canudo de metal do mate'],['el cebador','quem prepara e serve o mate'],['¿Querés?','Você quer? (voseo)']],
 [['Por que Martín não oferece mais mate a Ana?',['Se terminó el agua.','Ana dijo “gracias”.','Ana no le gusta.','Era muy tarde.'],1,'Na roda de mate, dizer “gracias” significa que você não quer mais.'],['O que não se deve fazer, segundo Sofía?',['Tomar todo el mate.','Mover la bombilla.','Decir hola.','Pedir otro.'],1,'Sofía avisa que “no hay que mover la bombilla”.'],['Qual forma de “quieres” aparece no texto?',['Queréis.','Querés.','Quieren.','Quiera.'],1,'“¿Querés?” é a forma do voseo rioplatense para quieres.']],
 'Escreva cinco frases explicando a um estrangeiro um costume brasileiro de compartilhar algo (café, chimarrão, churrasco), com uma regra de etiqueta.',
 ['Expliquei o costume sem generalizar para todo o país.','Incluí uma regra de etiqueta clara.','Usei o presente para descrever o hábito.']),
 entry('whatsapp-mexico','fl-es-es-vocabulary-viajes-a2-e143b2950eaf','A2','pragmatica','Mensagens entre amigos no México',
 'Entender expressões informais mexicanas em mensagens.',
 'No México, “ahorita” pode significar agora ou daqui a pouco, dependendo do tom. “¿Qué onda?” é um cumprimento informal, e “chido” quer dizer legal. Leia as mensagens prestando atenção ao contexto.',
 'Diego: ¿Qué onda, Vale? ¿Vamos al cine hoy? Vale: ¡Va! ¿A qué hora? Diego: La peli empieza a las siete. ¿Paso por ti? Vale: Sí, porfa. Ahorita me baño y me arreglo. Diego: Órale, llego a las seis y media. Vale: Oye, ¿invitas las palomitas? Diego: Jaja, ok, pero tú pagas los refrescos. Vale: ¡Trato hecho! Qué chido.',
 [['¿Qué onda?','E aí? (cumprimento informal)'],['¿Paso por ti?','Eu te busco?'],['las palomitas','a pipoca']],
 [['A que horas começa o filme?',['A las seis y media.','A las siete.','A las ocho.','Ahorita.'],1,'Diego escreve “La peli empieza a las siete”: às sete horas.'],['O que significa “¿Paso por ti?”',['Você passa por mim?','Eu te busco?','Vou passar mal.','Você me espera?'],1,'Diego oferece buscar Vale de carro antes do cinema.'],['O que Vale vai pagar?',['Las palomitas.','Los refrescos.','Las entradas.','Nada.'],1,'Diego paga a pipoca e Vale, os refrigerantes.']],
 'Escreva em espanhol uma troca de seis mensagens combinando um programa, usando duas expressões informais do texto.',
 ['Usei pelo menos duas expressões informais no lugar certo.','A troca combina horário e transporte.','O tom ficou natural entre amigos.']),
 entry('piso-madrid','fl-es-es-vocabulary-emociones-b1-4593996ec846','B1','cotidiano','Alugando um quarto em Madri',
 'Entender um anúncio de aluguel e as condições de um piso compartido.',
 'Na Espanha, “piso” é apartamento e “compartir piso” é dividir apartamento. Anúncios falam de fianza (caução), gastos (contas) e mínimo de meses. Leia o anúncio procurando o que está incluído e o que não está.',
 'Se alquila habitación luminosa en piso compartido, barrio de Lavapiés, a cinco minutos del metro. El piso tiene tres habitaciones, dos baños y una cocina equipada. Precio: 450 euros al mes, gastos de agua y wifi incluidos; la luz se paga aparte. Se pide una fianza de un mes y una estancia mínima de seis meses. Buscamos a alguien ordenado y tranquilo. No se admiten mascotas.',
 [['la fianza','a caução'],['los gastos','as contas da casa'],['se paga aparte','é paga à parte']],
 [['O que está incluído no preço?',['La luz y el agua.','El agua y el wifi.','Todo.','Solo el wifi.'],1,'O anúncio diz “gastos de agua y wifi incluidos”.'],['Quanto tempo, no mínimo, é preciso ficar?',['Un mes.','Tres meses.','Seis meses.','Un año.'],2,'O anúncio pede “una estancia mínima de seis meses”.'],['Quem não seria aceito?',['Una estudiante tranquila.','Una persona con un perro.','Alguien ordenado.','Un trabajador.'],1,'O anúncio diz “No se admiten mascotas”: animais não são aceitos.']],
 'Escreva um anúncio de seis frases oferecendo um quarto, com preço, o que está incluído, uma condição e o perfil desejado.',
 ['Usei se alquila e se pide de forma natural.','Indiquei claramente o que está incluído.','Descrevi o perfil desejado com respeito.']),
 entry('resena-lima','fl-es-es-vocabulary-deseos-b1-31975e8562cf','B1','lexico','Uma avaliação de cevicheria em Lima',
 'Entender adjetivos de avaliação e a crítica equilibrada.',
 'Avaliações em espanhol combinam elogios e críticas com conectores como “eso sí”, “en cambio” e “aunque”. No Peru, o ceviche é prato emblemático e costuma ser comido no almoço.',
 'Cuatro estrellas. Fuimos a una cevichería pequeña en Miraflores y el ceviche estaba buenísimo: el pescado, fresquísimo, y la leche de tigre, con el punto justo de picante. La atención fue amable, aunque un poco lenta, porque había solo dos camareros para todo el local. Eso sí, conviene ir temprano: a la una y media ya no quedaban mesas. Volveremos sin duda.',
 [['fresquísimo','fresquíssimo'],['la leche de tigre','o caldo cítrico do ceviche'],['eso sí','mas atenção, só que']],
 [['O que o autor elogia?',['La rapidez.','El ceviche y la leche de tigre.','Los precios bajos.','La música.'],1,'Ele elogia o peixe fresco e a leche de tigre com picante na medida.'],['Por que o atendimento foi lento?',['Los camareros eran antipáticos.','Había solo dos camareros.','Estaba cerrado.','No había pescado.'],1,'Havia só dois garçons para atender todo o salão.'],['Qual é o conselho final?',['Ir de noche.','Ir temprano.','No ir.','Reservar con un mes.'],1,'“Conviene ir temprano”, porque à uma e meia já não havia mesas.']],
 'Escreva uma avaliação de cinco frases sobre um restaurante que você conhece, com um elogio, uma crítica com aunque e um conselho com eso sí.',
 ['Usei superlativos como buenísimo ou fresquísimo.','Equilibrei elogio e crítica.','Terminei com um conselho prático.']),
 entry('tu-o-usted','fl-es-es-vocabulary-sentimientos-b2-60c7a4a8c9f3','B2','pragmatica','Tú, usted e su merced na Colômbia',
 'Perceber como o tratamento muda entre regiões e situações.',
 'O tratamento varia muito no mundo hispânico. Na Espanha, o tú é comum até com desconhecidos jovens. Em partes da Colômbia, usa-se usted até entre amigos e família, e em Bogotá ainda se ouve “su merced”. Nenhuma forma é mais correta; o importante é observar o contexto.',
 'Cuando Clara, una madrileña, empezó a trabajar en Bogotá, tuteaba a todo el mundo, como en España. Su jefe le respondía con un educado “usted”, y ella pensó que estaba molesto. Una compañera le explicó que en muchas familias colombianas incluso los padres tratan de usted a sus hijos, y que eso no indica distancia, sino respeto o cariño. Desde entonces, Clara escucha primero y luego se adapta.',
 [['tutear','tratar por tú'],['su merced','forma respeitosa e afetuosa de tratamento em Bogotá'],['adaptarse','adaptar-se, ajustar-se']],
 [['Por que Clara achou que o chefe estava irritado?',['Él le gritó.','Él le respondía con usted.','Él no le hablaba.','Él la tuteaba.'],1,'O chefe respondia com usted, e Clara interpretou isso como distância.'],['O que a colega explica?',['Usted siempre indica enfado.','En muchas familias colombianas se usa usted con cariño.','En Colombia nadie usa usted.','Tutear es obligatorio.'],1,'Ela explica que usted pode indicar respeito ou carinho.'],['Qual é a estratégia final de Clara?',['Tutear siempre.','Usar solo usted.','Escuchar primero y adaptarse.','Hablar en inglés.'],2,'Clara passa a escutar primeiro e depois se adaptar.']],
 'Escreva um parágrafo comparando o uso de tu, você e o senhor no Brasil com o tú e o usted no espanhol, com um exemplo de mal-entendido.',
 ['Descrevi a variação sem hierarquizar as formas.','Dei um exemplo concreto de situação.','Usei conectores para comparar.']),
 entry('mito-siesta','fl-es-es-vocabulary-noticias-b2-8eaa33b99dca','B2','profissional','O mito da siesta',
 'Distinguir estereótipo e dado numa notícia.',
 'Textos jornalísticos em espanhol usam “según”, “de acuerdo con” e “cabe señalar” para atribuir informações. Leia separando o estereótipo, o dado e a explicação.',
 'Fuera de España, muchos creen que los españoles duermen la siesta todos los días. Sin embargo, según una encuesta reciente, menos de uno de cada cinco la duerme con regularidad, sobre todo los fines de semana y en verano. Los expertos explican que la jornada partida, con una pausa larga para comer, ha ido desapareciendo en las grandes ciudades. Cabe señalar que en algunos pueblos del sur la costumbre sigue más viva.',
 [['la jornada partida','o expediente dividido, com pausa longa'],['con regularidad','com regularidade'],['cabe señalar','vale destacar']],
 [['Qual é o estereótipo citado?',['Los españoles trabajan de noche.','Los españoles duermen la siesta todos los días.','Los españoles no comen al mediodía.','Los españoles no tienen vacaciones.'],1,'O texto abre com a crença de que todos dormem a siesta diariamente.'],['O que diz a pesquisa?',['Todos duermen la siesta.','Menos de uno de cada cinco la duerme con regularidad.','Nadie la duerme.','La mitad la duerme.'],1,'Segundo a pesquisa, menos de um em cada cinco a dorme regularmente.'],['Onde o costume continua mais forte?',['En las grandes ciudades.','En algunos pueblos del sur.','En las oficinas.','En el extranjero.'],1,'“En algunos pueblos del sur la costumbre sigue más viva.”']],
 'Escreva uma notícia curta de cinco frases desmentindo um estereótipo sobre o Brasil, com um dado e uma fonte atribuída com según.',
 ['Separei estereótipo de dado.','Atribuí a informação com según ou de acuerdo con.','Mantive o registro jornalístico neutro.']),
 entry('rechazo-cortes','fl-es-es-vocabulary-formalidad-c1-e9c48161905b','C1','profissional','Recusar com diplomacia',
 'Perceber recusas indiretas e a cortesia num e-mail formal.',
 'E-mails formais em espanhol atenuam recusas com o condicional e o imperfecto de subjuntivo (“nos gustaría”, “quisiéramos”) e com fórmulas como “lamentamos comunicarle”. Procure a decisão real por trás da cortesia.',
 'Estimada señora Ruiz: Le agradecemos sinceramente el interés mostrado en colaborar con nuestra fundación. Hemos valorado su propuesta con detenimiento y, aunque nos parece sumamente original, lamentamos comunicarle que en este momento no podemos asumir nuevos proyectos. No obstante, quisiéramos conservar su candidatura para futuras convocatorias, si usted no tiene inconveniente. Reciba un cordial saludo.',
 [['con detenimiento','com atenção, detalhadamente'],['lamentamos comunicarle','lamentamos informar'],['una convocatoria','um edital, uma chamada']],
 [['Qual é a decisão da fundação?',['Aceptar la propuesta.','Rechazar la propuesta por ahora.','Pedir más dinero.','Cancelar la fundación.'],1,'“No podemos asumir nuevos proyectos” é a recusa, suavizada pela cortesia.'],['Qual frase suaviza a recusa?',['Lamentamos comunicarle que no podemos.','Quisiéramos conservar su candidatura.','Reciba un cordial saludo.','Todas ayudan a suavizarla.'],3,'Elogio, lamento, oferta futura e despedida cordial suavizam juntos a recusa.'],['Por que se usa “quisiéramos”?',['Para dar una orden.','Para atenuar la petición.','Porque es pasado.','Porque es informal.'],1,'O imperfecto de subjuntivo deixa o pedido mais cortês.']],
 'Escreva um e-mail formal de cinco frases recusando um convite profissional sem dizer “no” diretamente e mantendo a porta aberta.',
 ['A recusa ficou clara, apesar de indireta.','Usei condicional ou quisiera para atenuar.','Mantive a porta aberta para o futuro.']),
 entry('columna-spanglish','fl-es-es-vocabulary-matices-c1-8896d55b267d','C1','cultura','Uma coluna sobre o spanglish',
 'Identificar tese, concessão e argumento numa coluna de opinião.',
 'Colunas de opinião em espanhol usam “si bien”, “ahora bien” e “lejos de” para conceder e contra-argumentar. Procure a tese da autora, o que ela admite e como responde.',
 'Cada vez que alguien en Miami dice “voy a parquear el carro”, algún purista anuncia la muerte del español. Si bien es cierto que el contacto con el inglés deja huellas en el vocabulario, conviene recordar que todas las lenguas se han formado así: el castellano está lleno de palabras árabes. Ahora bien, defender el spanglish no significa renunciar a la norma en un examen o en un contrato. Lejos de empobrecer el idioma, estas mezclas muestran que está vivo.',
 [['un purista','um purista da língua'],['si bien','embora, se bem que'],['dejar huellas','deixar marcas']],
 [['Qual é a tese da autora?',['El spanglish destruye el español.','Las mezclas muestran que el idioma está vivo.','Hay que prohibir el inglés.','El árabe es más importante.'],1,'A última frase resume a tese: as misturas mostram um idioma vivo.'],['Que concessão ela faz?',['El contacto con el inglés deja huellas.','El spanglish es la norma.','Los puristas tienen razón en todo.','No existe el español.'],0,'Com “si bien”, ela admite que o inglês deixa marcas no vocabulário.'],['Em que contexto ela defende a norma?',['En la calle.','En un examen o en un contrato.','En las redes sociales.','En casa.'],1,'Ela diz que defender o spanglish não significa abandonar a norma em exames e contratos.']],
 'Escreva um parágrafo de opinião sobre os anglicismos no português do Brasil, com tese, uma concessão com si bien e um contra-argumento.',
 ['Formulei uma tese clara.','Fiz uma concessão real com si bien.','Distingui uso informal de contextos formais.']),
 entry('narrador-impaciente','fl-es-es-vocabulary-literatura-c2-30552cc77d94','C2','literatura','Um narrador que se acha paciente',
 'Ler além da versão de um narrador pouco confiável.',
 'O narrador pouco confiável conta os fatos de um jeito que desperta desconfiança. Compare o que ele diz de si mesmo com as reações das outras personagens.',
 'Siempre he sido un hombre de una paciencia admirable. El martes, sin ir más lejos, cuando la cajera tardó un minuto entero en encontrar el cambio, me limité a suspirar, con cierta energía, y a recordarle que algunos tenemos cosas importantes que hacer. Ella, en lugar de agradecer mi franqueza, se echó a llorar, lo cual me pareció un poco teatral. El encargado me pidió entonces que no volviera por la tienda. Supongo que temía que los demás clientes se sintieran inferiores.',
 [['sin ir más lejos','por exemplo, aliás'],['echarse a llorar','cair no choro'],['el encargado','o gerente da loja']],
 [['Como o narrador se descreve?',['Como impaciente.','Como un hombre de paciencia admirable.','Como tímido.','Como cajero.'],1,'Logo na primeira frase, ele afirma ter “una paciencia admirable”.'],['O que a reação da caixa sugere?',['Que estaba contenta.','Que el narrador fue grosero.','Que no tenía cambio.','Que era actriz.'],1,'Ela chora depois do suspiro e da cobrança: ele foi grosseiro.'],['Por que o gerente o proíbe de voltar?',['Por su paciencia.','Por su comportamiento con la cajera.','Porque no pagó.','Porque la tienda cerró.'],1,'O leitor entende que é pelo comportamento, não pela explicação absurda do narrador.']],
 'Reescreva a cena do ponto de vista da caixa em cinco frases, mostrando o que o narrador não percebe.',
 ['Mostrei fatos que contradizem o narrador.','Mantive a coerência dos acontecimentos.','O tom combina com a nova narradora.']),
 entry('lengua-pluricentrica','fl-es-es-grammar-estilo-literario-8242f5fb4c28','C2','cultura','Um idioma, muitas normas',
 'Analisar a ideia de língua pluricêntrica e a diversidade do espanhol.',
 'O espanhol tem mais de quatrocentos e oitenta milhões de falantes nativos e várias normas cultas. A RAE trabalha com as academias da ASALE para descrever essa diversidade. Observe os argumentos e a concessão do texto.',
 'Durante siglos se dio por sentado que el buen español era el de Madrid o, a lo sumo, el de Valladolid. Hoy, la mayoría de los hispanohablantes vive en América, y las academias de la lengua describen varias normas cultas, todas igualmente prestigiosas. Es verdad que un estándar compartido facilita la comunicación escrita y la enseñanza. Sin embargo, confundir estándar con superioridad equivale a decir que un mexicano culto habla peor que un madrileño por usar ustedes en lugar de vosotros.',
 [['dar por sentado','considerar óbvio'],['a lo sumo','no máximo'],['la norma culta','a norma culta']],
 [['Qual é a tese do texto?',['Solo el español de Madrid es correcto.','El español tiene varias normas cultas igualmente prestigiosas.','El vosotros debe desaparecer.','La enseñanza no necesita estándar.'],1,'O texto defende várias normas cultas com o mesmo prestígio.'],['Que concessão o texto faz?',['Un estándar compartido facilita la comunicación escrita.','El español de América es mejor.','Las academias se equivocan.','Nadie habla bien.'],0,'Admite que um padrão comum facilita a escrita e o ensino.'],['Por que o exemplo de ustedes e vosotros é usado?',['Para mostrar un error mexicano.','Para mostrar que una diferencia de norma no es inferioridad.','Para hablar de gramática antigua.','Para criticar Madrid.'],1,'O exemplo mostra que diferença de norma não significa falar pior.']],
 'Escreva um parágrafo argumentativo sobre a ideia de que existe um português “mais correto”, com tese, concessão e exemplo.',
 ['Formulei uma tese matizada.','Fiz uma concessão real ao outro lado.','Usei um exemplo concreto de variação.'])
]);
// Mesmo nome que o app usa para as oficinas do francês.
export const frenchCultureModules=spanishCultureModules;
export const cultureKey=(id,part)=>`esculture1:${id}:${part}`;
export const cultureById=id=>spanishCultureModules.find(m=>m.id===id)||null;
export const cultureForLesson=lessonId=>spanishCultureModules.find(m=>m.lessonId===lessonId)||null;
export const CULTURE_LEVELS=Object.freeze(['A1','A2','B1','B2','C1','C2']);
export const CULTURE_KINDS=Object.freeze(['cotidiano','profissional','lexico','pragmatica','cultura','literatura']);
export function gradeCulture(item,answers){if(!item||!Array.isArray(answers)||answers.length!==item.questions.length||answers.some(a=>!Number.isInteger(a)||a<0||a>3))throw Error('Respostas inválidas.');return {correct:item.questions.reduce((n,q,i)=>n+(q.answer===answers[i]?1:0),0),total:item.questions.length,feedback:item.questions.map((q,i)=>({correct:q.answer===answers[i],expected:q.choices[q.answer],why:q.why}))};}
export function cultureAttempt(item,writing){try{const v=JSON.parse(writing?.[cultureKey(item.id,'attempt')]||'null');if(v?.version!==1||!Array.isArray(v.answers)||v.answers.length!==3)return null;gradeCulture(item,v.answers);return v;}catch{return null;}}
export function validateCulture(lessonIndex){
 const ids=new Set(),links=new Set();
 for(const m of spanishCultureModules){
  if(ids.has(m.id)||links.has(m.lessonId)||!CULTURE_LEVELS.includes(m.level)||!CULTURE_KINDS.includes(m.kind)||!m.title||m.guide.length<120||m.passage.length<175||m.questions.length!==3||m.glossary.length!==3||m.production.length<80||m.reviewPoints.length!==3)throw Error('Oficina cultural inválida: '+m.id);
  if(lessonIndex){const lesson=lessonIndex.find(l=>l.id===m.lessonId);if(!lesson||lesson.level!==m.level)throw Error('Ligação incompatível: '+m.lessonId);}
  for(const q of m.questions){if(q.choices.length!==4||new Set(q.choices).size!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>=4||q.why.length<45)throw Error('Questão inválida: '+m.id);}
  ids.add(m.id);links.add(m.lessonId);
 }
 return true;
}
