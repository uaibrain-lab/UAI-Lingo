// Espanhol C2 (Espanha): fala natural nas 17 lições de vocabulário do C2. Mostra onde a
// palavra erudita aparece de verdade e como o nativo diz a mesma coisa na conversa.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const V='fl-es-es-vocabulary-';
export const NATURAL_ES_C2_VOCAB={
 [V+'excelencia-c2-bc5c25cf7285']:{intro:'Elogiar um trabalho impecável: de diez, bordado, magistral, sin una pega.',lines:[
  L('Te ha quedado bordado.','Ficou perfeito.','Quedar bordado = ficar impecável.','gíria'),
  L('Un trabajo de diez.','Um trabalho nota dez.','De diez = perfeito.'),
  L('Fue una interpretación magistral.','Foi uma interpretação magistral.','Magistral = de mestre.','neutro'),
  L('No le encuentro ni una pega.','Não acho um defeito sequer.','Pega = defeito.')],
  quiz:Q('Como dizer “ficou perfeito” sobre um trabalho, bem à espanhola?','Te ha quedado bordado.',['Te ha quedado cosido.','Te ha salido bordando.','Te has quedado bordado.'],'Quedar bordado = sair impecável.')},
 [V+'literatura-c2-30552cc77d94']:{intro:'Figuras com nome difícil e uso diário: pleonasmo (subir arriba), sinécdoque (no tengo techo), prosopopeia (el reloj me odia).',lines:[
  L('Sube arriba y baja la ropa.','Sobe lá em cima e traz a roupa.','Subir arriba: pleonasmo comum na fala.'),
  L('Se ha quedado sin techo.','Ele ficou sem teto.','Sinécdoque: techo = casa.','neutro'),
  L('El despertador me odia.','O despertador me odeia.','Prosopopeia com humor.'),
  L('Lo vi con mis propios ojos.','Vi com meus próprios olhos.','Pleonasmo de ênfase.','neutro')],
  quiz:Q('“Subir arriba” é um exemplo de:','pleonasmo',['sinécdoque','hipérbato','prosopopeia'],'Pleonasmo = redundância (subir já é para cima).')},
 [V+'estilo-c2-cd9be0b94602']:{intro:'Erros que o ouvido nativo nota: haber pluralizado (habían muchos), dequeísmo (pienso de que), laísmo de Madri (la dije).',lines:[
  L('Había muchas personas.','Havia muitas pessoas.','Correto: haber impessoal no singular.','neutro'),
  L('Pienso que tienes razón.','Acho que você tem razão.','Sem de: evitar o dequeísmo.','neutro'),
  L('Le dije que viniera.','Eu disse para ela vir.','Le como objeto indireto, também para mulher.','neutro'),
  L('En Madrid oirás “la dije que viniera”.','Em Madri você vai ouvir “la dije que viniera”.','Laísmo: frequente na fala madrilena, evitado na escrita.')],
  quiz:Q('Qual frase segue a norma?','Hubo muchos problemas.',['Hubieron muchos problemas.','Habían muchos problemas ayer hubo.','Hubo de que muchos problemas.'],'Haber impessoal fica no singular: hubo.')},
 [V+'traducci-n-c2-e9627267ec1a']:{intro:'Na tradução, o calco soa estrangeiro: “aplicar para un trabajo” (do inglês) em vez de solicitar un puesto.',lines:[
  L('He solicitado el puesto.','Me candidatei à vaga.','Forma natural.','neutro'),
  L('He echado el currículum en varias empresas.','Mandei currículo para várias empresas.','Echar el currículum = candidatar-se.'),
  L('Eso no tiene traducción.','Isso não tem tradução.','Intraducible.'),
  L('Suena a traducción.','Soa como tradução.','Crítica a calcos.')],
  quiz:Q('Qual destas é um calco do inglês a evitar?','Aplicar para un trabajo.',['Solicitar un empleo.','Optar a un puesto.','Presentarse a una oferta.'],'Apply for vira calco; em espanhol, solicitar ou optar a.')},
 [V+'mediaci-n-c2-1d85749b27cc']:{intro:'Mediar conflitos: poner paz, ceder un poco, llegar a un término medio, terciar.',lines:[
  L('Vamos a intentar llegar a un término medio.','Vamos tentar chegar a um meio-termo.','Término medio = meio-termo.','neutro'),
  L('Cada uno tiene que ceder un poco.','Cada um tem que ceder um pouco.','Ceder = transigir, na fala.'),
  L('Tuve que poner paz entre los dos.','Tive que apaziguar os dois.','Poner paz = acalmar a briga.'),
  L('Si me permitís terciar…','Se vocês me permitem intervir…','Terciar = intervir numa discussão.','neutro')],
  quiz:Q('Como dizer “vamos chegar a um meio-termo”?','Lleguemos a un término medio.',['Lleguemos a un medio término.','Lleguemos al punto medio término.','Lleguemos a una mitad.'],'Término medio = meio-termo.')},
 [V+'historia-c2-71ae79e8f6ca']:{intro:'Etimologia em conversa: ¿sabías que “trabajo” viene de un instrumento de tortura?, viene del latín vulgar…',lines:[
  L('¿Sabías que “trabajo” viene de “tripalium”?','Você sabia que “trabajo” vem de “tripalium”?','Tripalium = instrumento de tortura.'),
  L('Viene del latín vulgar, no del clásico.','Vem do latim vulgar, não do clássico.','Latim vulgar = o falado.','neutro'),
  L('“Ojalá” tiene origen árabe.','“Ojalá” tem origem árabe.','Etimologia curiosa.','neutro'),
  L('Antes se decía “vuestra merced”, de ahí “usted”.','Antes se dizia “vuestra merced”, daí “usted”.','Mesma história de “você”.')],
  quiz:Q('“Usted” vem de qual expressão antiga?','vuestra merced',['vuestra señoría','usía','vos mismo'],'Como “você” veio de “vossa mercê”.')},
 [V+'cultura-c2-5bcdd4784141']:{intro:'Cultura hispânica em conversa: ser muy castizo, lo cañí, el mestizaje, la Generación del 98.',lines:[
  L('Es un madrileño castizo.','É um madrilenho da gema.','Castizo = autêntico, tradicional.'),
  L('Eso es muy cañí.','Isso é bem tipicão espanhol.','Cañí = espanhol tradicional, às vezes irônico.','gíria'),
  L('México es fruto del mestizaje.','O México é fruto da mestiçagem.','Mestizaje = mistura de povos.','neutro'),
  L('Unamuno era de la Generación del 98.','Unamuno era da Geração de 98.','Grupo literário espanhol.','neutro')],
  quiz:Q('O que quer dizer “un madrileño castizo”?','Um madrilenho autêntico, da gema.',['Um madrilenho castigado.','Um madrilenho de castelo.','Um madrilenho recém-chegado.'],'Castizo = puro, típico do lugar.')},
 [V+'creaci-n-c2-548e91a13ddd']:{intro:'Criar e montar ideias: pergeñar (rascunhar às pressas), hilvanar (alinhavar), acuñar un término.',lines:[
  L('He pergeñado algo en cinco minutos.','Rabisquei alguma coisa em cinco minutos.','Pergeñar = fazer às pressas.'),
  L('No sabe hilvanar dos frases seguidas.','Ele não consegue juntar duas frases seguidas.','Hilvanar = alinhavar, encadear.'),
  L('Fue él quien acuñó el término.','Foi ele quem cunhou o termo.','Acuñar = cunhar.','neutro'),
  L('Se me ha ocurrido una idea.','Tive uma ideia.','Ocurrírsele algo = ter uma ideia.')],
  quiz:Q('Como dizer “rascunhei um texto às pressas”?','He pergeñado un texto.',['He acuñado un texto.','He hilado un texto rápido.','He empergado un texto.'],'Pergeñar = esboçar algo com pressa.')},
 [V+'publicaci-n-c2-aefc36a8572f']:{intro:'O mundo editorial: mandar a imprenta, la primera edición, autopublicarse, estar agotado.',lines:[
  L('El libro está agotado.','O livro está esgotado.','Agotado = sem estoque.','neutro'),
  L('Mañana lo mandamos a imprenta.','Amanhã mandamos para a gráfica.','Imprenta = gráfica.'),
  L('Tengo una primera edición.','Tenho uma primeira edição.','Edición = edição.','neutro'),
  L('Se autopublicó en internet.','Ela se autopublicou na internet.','Autopublicarse.')],
  quiz:Q('Se um livro “está agotado”, ele:','está esgotado nas lojas.',['está muito cansativo.','está mal impresso.','está proibido.'],'Agotado = esgotado (e também exausto, para pessoas).')},
 [V+'sociedad-contempor-nea-c2-pa-0ecf5fcd6440']:{intro:'Temas de hoje em conversa: el barrio se ha gentrificado, contratos basura, los pisos turísticos.',lines:[
  L('El barrio se ha gentrificado mucho.','O bairro gentrificou muito.','Gentrificarse.','neutro'),
  L('Está todo lleno de pisos turísticos.','Está tudo cheio de apartamento de temporada.','Piso turístico = aluguel para turista.'),
  L('Encadena contratos basura.','Ele emenda um contrato precário atrás do outro.','Contrato basura = emprego precário.','gíria'),
  L('La precariedad laboral es brutal.','A precarização do trabalho é brutal.','Brutal = enorme, na fala.')],
  quiz:Q('O que é “un contrato basura”?','um emprego precário, com contrato ruim.',['um contrato de coleta de lixo.','um contrato cancelado.','um contrato falso.'],'Basura qualifica algo de péssima qualidade.')},
 [V+'sociedad-contempor-nea-c2-pa-eaeb018508e0']:{intro:'Verbos de ativismo: visibilizar, empoderar, fomentar, dar voz.',lines:[
  L('Hay que dar voz a quien no la tiene.','É preciso dar voz a quem não tem.','Dar voz.','neutro'),
  L('Queremos visibilizar el problema.','Queremos dar visibilidade ao problema.','Visibilizar.','neutro'),
  L('El taller fomenta la lectura.','A oficina incentiva a leitura.','Fomentar = incentivar (não é passar fome!).'),
  L('Se siente más empoderada.','Ela se sente mais empoderada.','Empoderar.')],
  quiz:Q('“Fomentar la lectura” quer dizer:','incentivar a leitura.',['proibir a leitura.','passar fome lendo.','resumir a leitura.'],'Fomentar = estimular, promover.')},
 [V+'maestr-a-c2-b0925ccb8096']:{intro:'O auge na fala: en su mejor momento, en lo más alto, la cima. Culmen e cenit são de texto.',lines:[
  L('Está en su mejor momento.','Ele está no seu melhor momento.','Versão falada de “en su cenit”.'),
  L('Llegó a lo más alto.','Chegou ao topo.','Lo más alto = auge.'),
  L('Esa obra es el culmen de su carrera.','Essa obra é o auge da carreira dela.','Culmen = ápice.','neutro'),
  L('Es un caso de libro.','É um caso clássico, de manual.','De libro = paradigmático.')],
  quiz:Q('Como dizer “é um exemplo clássico, de manual” de forma coloquial?','Es un caso de libro.',['Es un caso del libro.','Es un libro de casos.','Es un caso paradigmatizado.'],'De libro = típico, exemplar.')},
 [V+'ciencia-investigaci-n-c2-par-ab6ab29159a4']:{intro:'Ciência na conversa: está demostrado empíricamente, eso no tiene base científica, un enfoque heurístico.',lines:[
  L('Eso no tiene ninguna base científica.','Isso não tem nenhuma base científica.','Crítica comum.'),
  L('Está demostrado empíricamente.','Está comprovado empiricamente.','Empírico = baseado em dados.','neutro'),
  L('Es un método un poco a ojo.','É um método meio no olhômetro.','A ojo = sem medir.','gíria'),
  L('Es más bien una regla práctica.','É mais uma regra prática.','Regla práctica = heurística, na fala.')],
  quiz:Q('Como dizer “fiz no olhômetro”?','Lo hice a ojo.',['Lo hice de ojos.','Lo hice al ojímetro.','Lo hice con el ojo puesto.'],'A ojo = sem medir com precisão.')},
 [V+'ciencia-investigaci-n-c2-par-3fe6b644bb67']:{intro:'Consenso e escrutínio: hay consenso en que, no resiste un análisis, suena verosímil.',lines:[
  L('Hay bastante consenso en eso.','Tem bastante consenso nisso.','Consenso.','neutro'),
  L('No resiste el menor análisis.','Não resiste à menor análise.','Crítica forte.','neutro'),
  L('Suena verosímil, pero hay que comprobarlo.','Parece plausível, mas tem que conferir.','Verosímil = plausível.'),
  L('Defiende su tesis el mes que viene.','Ele defende a tese mês que vem.','Defender la tesis.')],
  quiz:Q('“Verosímil” quer dizer:','plausível, que parece verdade.',['verdadeiro comprovado.','muito semelhante a alguém.','falso com certeza.'],'Verosímil = que tem aparência de verdade.')},
 [V+'hispanidad-es-c2-8b6db6b1e6f3']:{intro:'Falando da comunidade hispânica: los hispanohablantes, el español es de todos, cada país tiene su academia.',lines:[
  L('El español es de todos los que lo hablan.','O espanhol é de todos que o falam.','Visão policêntrica.','neutro'),
  L('Somos más de quinientos millones de hispanohablantes.','Somos mais de quinhentos milhões de falantes de espanhol.','Hispanohablante.','neutro'),
  L('Cada país tiene su propia academia.','Cada país tem sua própria academia.','ASALE reúne as academias.','neutro'),
  L('Aquí cada uno habla a su manera.','Aqui cada um fala do seu jeito.','Variação natural.')],
  quiz:Q('Uma norma “policéntrica” significa que:','há vários centros de prestígio, não só a Espanha.',['só Madri dita a norma.','o espanhol tem muitos policiais.','cada cidade tem um idioma.'],'O espanhol tem vários centros de referência.')},
 [V+'digital-es-c2-3a9f14843474']:{intro:'Vida digital: estar enganchado al móvil, la infoxicación, hacerse viral, el algoritmo.',lines:[
  L('Estoy enganchadísimo al móvil.','Estou viciadíssimo no celular.','Engancharse = viciar.','gíria'),
  L('Se ha hecho viral.','Viralizou.','Hacerse viral.'),
  L('Hay tanta información que te infoxicas.','Tem tanta informação que você fica intoxicado.','Infoxicación = excesso de informação.'),
  L('El algoritmo me enseña siempre lo mismo.','O algoritmo me mostra sempre a mesma coisa.','Enseñar = mostrar, na Espanha.')],
  quiz:Q('Como dizer “o vídeo viralizou”?','El vídeo se ha hecho viral.',['El vídeo ha viralizado se.','El vídeo se ha puesto virus.','El vídeo se hizo virus.'],'Hacerse viral = viralizar.')},
 [V+'revision-es-c2-a4bbfbb07ed5']:{intro:'Falar do próprio domínio do idioma: lo domino, no se me escapa ni una, me sale solo, pienso en español.',lines:[
  L('Ya me sale solo.','Já sai naturalmente.','Salir solo = sem esforço.'),
  L('Ya sueño en español.','Já sonho em espanhol.','Sinal clássico de fluência.'),
  L('No se me escapa ni una.','Não me escapa nada.','Ni una = nada.'),
  L('Domino el idioma, pero me falta acento.','Domino o idioma, mas falta o sotaque.','Dominar = ter domínio.','neutro')],
  quiz:Q('Como dizer “já sai naturalmente”?','Ya me sale solo.',['Ya me sale sola.','Ya sale a mí solo.','Ya me salgo solo.'],'Salir solo = acontecer sem esforço.')},
};
