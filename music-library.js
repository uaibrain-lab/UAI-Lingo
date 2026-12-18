// Acervo curado de gravações OFICIAIS. Perguntas originais com base em fontes
// públicas verificadas; não inclui áudios, transcrições nem letras de músicas.
// O leitor acessa letra, se desejar, no site oficial do detentor dos direitos.
// Todos os links do YouTube são carregados no player oficial sob demanda.
export const curatedSongs = Object.freeze([
  {
    id:'song-a1-world',language:'en', videoId:'CaCSuzR4DwM',level:'A1', title:'What a Wonderful World',artist:'Louis Armstrong',topic:'Natureza e sentimentos',
    objective:'Identificar descrições concretas da natureza e o sentimento predominante na canção.',
    lyricsUrl:'https://www.youtube.com/watch?v=CaCSuzR4DwM',sourceUrl:'https://www.youtube.com/watch?v=CaCSuzR4DwM',
    prompts:['Descreva em inglês duas coisas bonitas ao seu redor.','O sentimento da música é positivo, negativo ou ambíguo? Justifique.'],
    quiz:[
      {prompt:'Quais elementos do mundo natural aparecem como exemplos?',choices:['Árvores, flores e céu','Desertos, vulcões e tempestades','Somente montanhas e oceanos','Apenas neve e gelo'],answer:0,explanation:'A canção enumera árvores, flores, céu e outros aspectos cotidianos da natureza.'},
      {prompt:'Que tipo de relação humana também é mencionado?',choices:['Amigos cumprimentando uns aos outros','Rivais disputando uma competição','Passageiros discutindo no metrô','Estranhos ignorando uma festa'],answer:0,explanation:'Há uma referência a pessoas se cumprimentando amistosamente.'},
      {prompt:'Qual atitude o eu lírico expressa principalmente?',choices:['Admiração pela vida cotidiana','Indiferença diante das pessoas','Raiva dos acontecimentos','Medo de visitar lugares novos'],answer:0,explanation:'A repetição da avaliação positiva do mundo expressa encantamento com o cotidiano.'}
    ]
  },
  {
    id:'song-a2-sun',language:'en',videoId:'GKdl-GCsNJ0',level:'A2',title:'Here Comes the Sun',artist:'The Beatles',topic:'Estações e esperança',
    objective:'Reconhecer mudança de estação e a metáfora de recuperação após um período difícil.',
    lyricsUrl:'https://www.thebeatles.com/here-comes-sun',sourceUrl:'https://www.thebeatles.com/here-comes-sun',
    prompts:['Descreva a mudança do clima usando duas frases no presente.','Por que a chegada do sol pode representar uma mudança emocional?'],
    quiz:[
      {prompt:'Qual condição climática está ficando para trás?',choices:['Um inverno longo e frio','Um verão muito quente','Uma tempestade de areia','Uma semana de ventos fortes'],answer:0,explanation:'A letra descreve um inverno frio que dá lugar ao sol e ao degelo.'},
      {prompt:'Qual mudança emocional acompanha o novo tempo?',choices:['O retorno da esperança e dos sorrisos','O surgimento da desconfiança','O desejo de abandonar os amigos','O aumento da solidão'],answer:0,explanation:'A imagem do sol e a volta dos sorrisos marcam uma visão mais esperançosa.'},
      {prompt:'Que ideia o sol pode simbolizar na canção?',choices:['Renovação depois de dificuldades','Perda permanente de oportunidades','Desinteresse pela natureza','Uma previsão meteorológica exata'],answer:0,explanation:'O cenário climático funciona também como imagem de renovação e alívio.'}
    ]
  },
  {
    id:'song-b1-lean',language:'en',videoId:'QRwzFzSryG0',level:'B1',title:'Lean on Me',artist:'Bill Withers',topic:'Amizade e solidariedade',
    objective:'Compreender o convite ao apoio mútuo e inferir o sentido figurado do título.',
    lyricsUrl:'https://www.youtube.com/watch?v=QRwzFzSryG0',sourceUrl:'https://nmaahc.si.edu/about/news/statement-passing-soul-legend-and-songwriter-bill-withers',
    prompts:['Conte uma situação em que você ajudou ou recebeu ajuda.','Explique a diferença entre apoio emocional e uma solução prática.'],
    quiz:[
      {prompt:'Qual é o tema central da canção?',choices:['Oferecer apoio e pedir ajuda nos momentos difíceis','Viajar para conhecer uma cidade','Celebrar uma vitória esportiva','Relembrar uma experiência de trabalho'],answer:0,explanation:'O Smithsonian descreve a canção como uma celebração da comunidade e da amizade.'},
      {prompt:'Em sentido figurado, lean on someone significa...',choices:['Contar com o apoio de alguém','Ignorar uma pessoa próxima','Criticar um amigo em público','Observar alguém à distância'],answer:0,explanation:'A expressão indica apoiar-se emocionalmente ou contar com outra pessoa.'},
      {prompt:'Qual princípio de convivência a mensagem valoriza?',choices:['Reciprocidade e solidariedade','Competição constante','Isolamento para evitar problemas','Independência sem qualquer ajuda'],answer:0,explanation:'O convite ao apoio mútuo reconhece que todos podemos precisar de outras pessoas.'}
    ]
  },
  {
    id:'song-b2-imagine',language:'en',videoId:'iqLvgC11-Ls',level:'B2',title:'Imagine',artist:'John Lennon',topic:'Utopia e convivência',
    objective:'Analisar propostas hipotéticas, imagens de coletividade e o propósito persuasivo do texto.',
    lyricsUrl:'https://www.johnlennon.com/news/imagine-all-the-people-living-life-in-peace/',sourceUrl:'https://www.johnlennon.com/news/imagine-all-the-people-living-life-in-peace/',
    prompts:['Escreva um parágrafo em inglês sobre a diferença entre um ideal e uma política concreta.','Identifique uma hipótese que o compositor pede que o ouvinte considere.'],
    quiz:[
      {prompt:'Qual futuro coletivo o eu lírico convida a imaginar?',choices:['Uma convivência menos dividida e mais pacífica','Uma sociedade sem qualquer comunicação','Um mundo dividido em novos territórios','A concentração de riqueza como objetivo universal'],answer:0,explanation:'A letra imagina um mundo sem certas divisões e enfatiza a possibilidade de paz.'},
      {prompt:'Que estratégia retórica domina a canção?',choices:['Convidar o ouvinte a imaginar cenários hipotéticos','Apresentar estatísticas de uma pesquisa','Narrar uma cronologia militar detalhada','Dar instruções técnicas para uma máquina'],answer:0,explanation:'O texto se organiza em convites à imaginação de uma realidade alternativa.'},
      {prompt:'A relação entre esperança e realidade é apresentada como...',choices:['Um ideal ao qual outras pessoas podem aderir','Um dado científico já comprovado','Um evento histórico concluído','Uma ordem emitida por um governo'],answer:0,explanation:'O eu lírico reconhece a natureza idealista da visão e procura adesão do público.'}
    ]
  },
  {
    id:'song-c1-fair',language:'en',videoId:'-Jj4s9I-53g',level:'C1',title:'Scarborough Fair/Canticle',artist:'Simon & Garfunkel',topic:'Intertextualidade e protesto',
    objective:'Interpretar a justaposição de uma balada tradicional e imagens de conflito armado.',
    lyricsUrl:'https://simonandgarfunkel.com/track/scarborough-fair-canticle/',sourceUrl:'https://simonandgarfunkel.com/music/parsley-sage-rosemary-and-thyme/',
    prompts:['Explique como duas vozes ou narrativas podem modificar a interpretação de uma canção.','Compare imagens de amor distante e de guerra em um texto curto.'],
    quiz:[
      {prompt:'Quais duas tradições temáticas são combinadas na gravação?',choices:['Balada amorosa tradicional e protesto contra a guerra','Relato de ficção científica e comédia','Canção de trabalho e anúncio publicitário','Hino esportivo e diário de viagem'],answer:0,explanation:'O site oficial caracteriza a gravação como entrelaçamento de uma música tradicional com protesto antiguerra.'},
      {prompt:'Qual efeito pode surgir da sobreposição das vozes?',choices:['Contraste entre experiência íntima e violência coletiva','Eliminação de toda tensão narrativa','Transformação da música em um discurso informativo','Redução da canção a uma lista de instruções'],answer:0,explanation:'A sobreposição justapõe a memória de um amor e referências a sofrimento e guerra.'},
      {prompt:'Por que os pedidos da balada podem parecer impossíveis?',choices:['Exigem tarefas paradoxais e extraordinárias','São apenas convites para jantar','Tratam de rotinas fáceis e imediatas','Pedem uma viagem sem destino'],answer:0,explanation:'A balada estabelece provas improváveis como condição para reencontro com um amor do passado.'}
    ]
  },
  {
    id:'song-c2-silence',language:'en',videoId:'4fWyzwo1xg0',level:'C2',title:'The Sound of Silence',artist:'Simon & Garfunkel',topic:'Metáfora e crítica social',
    objective:'Analisar paradoxos, imagens urbanas e crítica à comunicação superficial.',
    lyricsUrl:'https://simonandgarfunkel.com/track/the-sound-of-silence-9/',sourceUrl:'https://simonandgarfunkel.com/track/the-sound-of-silence-9/',
    prompts:['Defenda duas interpretações possíveis para a palavra silence nesse contexto.','Escreva uma análise curta sobre como comunicação não é sinônimo de compreensão.'],
    quiz:[
      {prompt:'Que paradoxo está no centro da canção?',choices:['A coexistência de fala e ausência de comunicação verdadeira','A impossibilidade física de ouvir o som','O triunfo da conversa clara e sem conflitos','A exclusão de qualquer referência à vida urbana'],answer:0,explanation:'A letra retrata multidões que falam e ouvem, mas não se comunicam plenamente.'},
      {prompt:'Qual leitura é coerente com as imagens de sinais e luz urbana?',choices:['Crítica a uma atenção coletiva desviada de relações humanas','Descrição técnica de iluminação doméstica','Manual de engenharia sobre eletricidade','Uma celebração inequívoca de publicidade'],answer:0,explanation:'Os símbolos urbanos permitem ler a canção como crítica à devoção a sinais em lugar de escuta genuína.'},
      {prompt:'Qual cuidado é necessário numa análise C2?',choices:['Distinguir texto, inferência e possíveis interpretações','Declarar a intenção exclusiva do autor sem provas','Ignorar todas as ambiguidades','Tomar cada metáfora como descrição literal'],answer:0,explanation:'Uma leitura avançada identifica evidências textuais e evita apresentar interpretação como certeza única.'}
    ]
  }
,
  {
    id:'song-es-despacito',videoId:'kJQP7kiw5Fk',language:'es',level:'A2',title:'Despacito',artist:'Luis Fonsi ft. Daddy Yankee',topic:'Música pop latina e colaboração',
    objective:'Reconhecer a articulação de dois artistas porto-riquenhos em um videoclipe oficial e observar ritmo, repetição e registro coloquial sem depender de uma transcrição.',
    lyricsUrl:'https://www.youtube.com/watch?v=kJQP7kiw5Fk',sourceUrl:'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
    prompts:['Identifique os dois intérpretes e descreva a colaboração em espanhol.','Anote palavras que você reconhece sem copiar a letra.'],
    quiz:[
      {prompt:'Quais artistas aparecem creditados no título oficial?',choices:['Luis Fonsi e Daddy Yankee','Luis Fonsi e Ricky Martin','Daddy Yankee e Shakira','Enrique Iglesias e Maluma'],answer:0,explanation:'O título oficial do vídeo credita Luis Fonsi com participação de Daddy Yankee.'},
      {prompt:'Qual variedade linguística é especialmente relevante para contextualizar os intérpretes?',choices:['Espanhol porto-riquenho','Espanhol rioplatense','Espanhol castelhano peninsular','Espanhol andino'],answer:0,explanation:'Luis Fonsi e Daddy Yankee são artistas de Porto Rico; a atividade não presume que toda a gravação represente uma única variedade.'},
      {prompt:'Qual é a melhor estratégia para estudar a gravação sem reproduzir material protegido?',choices:['Ouvir, registrar vocabulário próprio e consultar fontes autorizadas','Copiar a letra integral para o aplicativo','Baixar e redistribuir o videoclipe','Publicar uma transcrição completa'],answer:0,explanation:'O catálogo mantém apenas referência e atividades originais, sem copiar letra ou áudio.'}
    ]
  },
  {
    id:'song-ja-lemon',videoId:'SX_ViT4Ra7k',language:'ja',level:'B1',title:'Lemon',artist:'Kenshi Yonezu',topic:'J-pop e trilha audiovisual',
    objective:'Explorar uma gravação oficial de J-pop, observar a relação entre música e drama televisivo e praticar escuta seletiva em japonês.',
    lyricsUrl:'https://www.youtube.com/watch?v=SX_ViT4Ra7k',sourceUrl:'https://www.youtube.com/watch?v=SX_ViT4Ra7k',
    prompts:['Registre três palavras ou expressões japonesas que conseguir reconhecer.','Descreva em japonês a atmosfera transmitida pelo arranjo, sem transcrever a letra.'],
    quiz:[
      {prompt:'Quem é o artista identificado no canal oficial?',choices:['Kenshi Yonezu','Gen Hoshino','Masaki Suda','米津玄師と菅田将暉'],answer:0,explanation:'O canal oficial de Kenshi Yonezu publicou o videoclipe de Lemon.'},
      {prompt:'A descrição oficial associa a canção a qual produção?',choices:['A série televisiva Unnatural','Um filme de animação chamado Your Name','Uma campanha olímpica','Uma série histórica sobre Edo'],answer:0,explanation:'A descrição do vídeo identifica Lemon como tema do drama televisivo Unnatural.'},
      {prompt:'Qual prática evita confundir interpretação pessoal com informação confirmada?',choices:['Separar impressões sobre a música dos créditos e dados da fonte','Atribuir ao artista qualquer interpretação possível','Tratar o videoclipe como documento histórico literal','Presumir que toda palavra desconhecida é um nome próprio'],answer:0,explanation:'A atividade distingue resposta estética pessoal de metadados verificáveis da publicação.'}
    ]
  },
  {
    id:'song-ro-dragostea',videoId:'jRx5PrAlUdY',language:'ro',level:'A2',title:'Dragostea Din Tei',artist:'O-Zone',topic:'Pop moldavo e romeno',
    objective:'Ouvir uma gravação pop de grande circulação associada ao repertório romeno e observar a presença de artistas moldavos na música em língua romena.',
    lyricsUrl:'https://www.youtube.com/watch?v=jRx5PrAlUdY',sourceUrl:'https://www.youtube.com/watch?v=jRx5PrAlUdY',
    prompts:['Identifique o nome do grupo e a língua predominante da gravação.','Descreva em romeno a energia e o ritmo percebidos, sem copiar a letra.'],
    quiz:[
      {prompt:'Qual grupo interpreta a gravação?',choices:['O-Zone','Akcent','Morandi','Fly Project'],answer:0,explanation:'A publicação oficial da Ultra Records identifica O-Zone como intérprete.'},
      {prompt:'Qual gravadora publicou o videoclipe oficial localizado?',choices:['Ultra Records','BBC Music','Deutsche Grammophon','Naxos'],answer:0,explanation:'O vídeo está publicado no canal verificado da Ultra Records.'},
      {prompt:'Que cuidado cultural é importante ao classificar esta gravação?',choices:['Reconhecer a ligação do grupo com a Moldávia e a língua romena','Afirmar que a canção representa todos os sotaques da Romênia','Classificar a língua como italiano','Inferir a origem de cada ouvinte pelo videoclipe'],answer:0,explanation:'O-Zone é um grupo moldavo; a música em romeno não deve ser tratada como representação única de toda a diversidade regional.'}
    ]
  }
  ,{
    id:'song-fi-cha-cha-cha',language:'fi',videoId:'znWi3zN8Ucg',level:'A2',title:'Cha Cha Cha',artist:'Käärijä',topic:'Rap, metal e pop finlandês',
    objective:'Observar a mistura de estilos apresentada pela candidatura finlandesa ao Eurovision 2023 e reconhecer a presença do finlandês em uma produção pop contemporânea.',
    lyricsUrl:'https://www.youtube.com/watch?v=znWi3zN8Ucg',sourceUrl:'https://yle.fi/aihe/a/20-10004837',
    prompts:['Descreva em finlandês a mistura de estilos musicais que você percebe.','Anote palavras reconhecidas por conta própria, sem transcrever a letra.'],
    quiz:[
      {prompt:'Quem interpreta Cha Cha Cha?',choices:['Käärijä','The Rasmus','Lordi','Darude'],answer:0,explanation:'A página de imprensa da emissora finlandesa Yle identifica Käärijä como intérprete.'},
      {prompt:'Em qual evento a canção representou a Finlândia?',choices:['Eurovision Song Contest 2023','Eurovision Song Contest 2019','Festival de Sanremo 2023','Melodifestivalen 2024'],answer:0,explanation:'A Yle identifica Käärijä como representante finlandês no Eurovision 2023.'},
      {prompt:'Que combinação estilística é associada à música na apresentação da Yle?',choices:['Rap, metal e elementos eletrônicos','Somente música clássica','Jazz tradicional e bossa nova','Country e bluegrass'],answer:0,explanation:'A biografia da Yle descreve a música do artista como aberta a rap, metal e música eletrônica.'}
    ]
  }
  ,{
    id:'song-nl-de-diepte',language:'nl',videoId:'v2m-MGSys0k',level:'B1',title:'De Diepte',artist:'S10',topic:'Pop neerlandês e expressão pessoal',
    objective:'Escutar uma gravação em neerlandês apresentada no Eurovision 2022 e observar como a artista escolhe narrar histórias pessoais em sua própria língua.',
    lyricsUrl:'https://www.youtube.com/watch?v=v2m-MGSys0k',sourceUrl:'https://www.youtube.com/watch?v=v2m-MGSys0k',
    prompts:['Descreva em neerlandês a atmosfera que percebe na gravação.','Registre duas expressões que você reconheceu sem copiar versos.'],
    quiz:[
      {prompt:'Quem interpreta De Diepte?',choices:['S10','Duncan Laurence','Davina Michelle','Anouk'],answer:0,explanation:'O vídeo oficial do Eurovision identifica S10 como intérprete.'},
      {prompt:'Em qual idioma S10 canta a música?',choices:['Neerlandês','Inglês','Alemão','Frísio'],answer:0,explanation:'A descrição oficial do Eurovision destaca que S10 canta em sua própria língua, o neerlandês.'},
      {prompt:'Em qual edição do Eurovision a canção representou os Países Baixos?',choices:['2022','2018','2020','2024'],answer:0,explanation:'A publicação oficial identifica a participação dos Países Baixos no Eurovision 2022.'}
    ]
  }
  ,{
    id:'song-pl-cicho',language:'pl',videoId:'IvsqIr0_cCQ',level:'A2',title:'Cicho',artist:'Ewa Farna',topic:'Pop polonês e identidade intercultural',
    objective:'Conhecer uma gravação do repertório em polonês de uma artista polonesa-tcheca e distinguir idioma da canção de identidade cultural da intérprete.',
    lyricsUrl:'https://www.youtube.com/watch?v=IvsqIr0_cCQ',sourceUrl:'https://ewafarna.com/pl/',
    prompts:['Descreva em polonês a atmosfera do videoclipe.','Pesquise no site oficial como a trajetória da artista conecta contextos polonês e tcheco.'],
    quiz:[
      {prompt:'Quem interpreta Cicho?',choices:['Ewa Farna','S10','Doda','Margaret'],answer:0,explanation:'O canal oficial de Ewa Farna identifica a artista como intérprete da gravação.'},
      {prompt:'Qual gravadora é creditada na publicação oficial?',choices:['Magic Records','Universal Classics','Deutsche Grammophon','Sub Pop'],answer:0,explanation:'A descrição do vídeo oficial credita Magic Records.'},
      {prompt:'Como o site oficial descreve a trajetória cultural de Ewa Farna?',choices:['Artista polonesa e tcheca','Artista exclusivamente sueca','Cantora moldava radicada na Itália','Artista dinamarquesa e islandesa'],answer:0,explanation:'A biografia oficial descreve Ewa Farna como cantora polonesa-tcheca.'}
    ]
  },
  {
    id:'song-cs-big-mac',language:'cs',videoId:'2I7W-1FeXqk',level:'B1',title:'BIG MAC',artist:'Ewa Farna',topic:'Pop tcheco contemporâneo e identidade intercultural',
    objective:'Praticar escuta seletiva em uma gravação oficial da artista polonesa-tcheca, observando vocabulário cotidiano e registro coloquial em tcheco.',
    lyricsUrl:'https://www.youtube.com/watch?v=2I7W-1FeXqk',sourceUrl:'https://www.youtube.com/watch?v=2I7W-1FeXqk',
    prompts:['Identifique palavras tchecas que você reconhece sem transcrever versos.','Descreva em tcheco a atitude da intérprete no videoclipe.'],
    quiz:[
      {prompt:'Quem interpreta BIG MAC?',choices:['Ewa Farna','Doris Dragović','S10','Noija'],answer:0,explanation:'O canal oficial EWA FARNA publicou o videoclipe e identifica a artista como intérprete.'},
      {prompt:'Qual aspecto da trajetória da artista ajuda a contextualizar esta gravação?',choices:['Sua atuação musical nos contextos polonês e tcheco','Uma carreira exclusivamente islandesa','Sua origem dinamarquesa','Uma trajetória apenas em língua inglesa'],answer:0,explanation:'A biografia oficial apresenta Ewa Farna como artista polonesa-tcheca.'},
      {prompt:'Qual estratégia de escuta é adequada sem reproduzir material protegido?',choices:['Anotar vocabulário próprio e resumir a impressão geral','Copiar a letra integral para o aplicativo','Redistribuir o videoclipe','Publicar uma transcrição completa'],answer:0,explanation:'O exercício pede observações autorais e não redistribui letra ou gravação.'}
    ]
  },
  {
    id:'song-hr-nek-se-prica',language:'hr',videoId:'QNDnw8HCYBQ',level:'B1',title:'Nek se priča nastavi',artist:'Doris Dragović',topic:'Pop croata contemporâneo',
    objective:'Acompanhar uma produção pop croata recente e reconhecer expressões de continuidade narrativa e relações pessoais.',
    lyricsUrl:'https://www.youtube.com/watch?v=QNDnw8HCYBQ',sourceUrl:'https://www.youtube.com/watch?v=QNDnw8HCYBQ',
    prompts:['Resuma em croata a situação emocional sugerida pelo título.','Registre duas palavras reconhecidas durante a escuta, sem copiar versos.'],
    quiz:[
      {prompt:'Quem interpreta a gravação?',choices:['Doris Dragović','Ewa Farna','Veronica Maggio','Marino'],answer:0,explanation:'A publicação oficial da Tonika Records identifica Doris Dragović como intérprete.'},
      {prompt:'Qual selo publicou o vídeo oficial?',choices:['Tonika Records','Magic Records','Ultra Records','Yle'],answer:0,explanation:'O videoclipe foi publicado no canal oficial Tonika Records.'},
      {prompt:'Qual tema é apropriado para uma atividade de escuta desta canção?',choices:['Continuidade de uma conversa e relações pessoais','Instruções de navegação marítima','Vocabulário de astronomia técnica','Uma reportagem sobre transporte público'],answer:0,explanation:'O título e o enquadramento editorial permitem trabalhar a ideia de uma história ou conversa que continua.'}
    ]
  },
  {
    id:'song-sv-5-minuter',language:'sv',videoId:'tjBQ0HmiP_w',level:'B1',title:'5 minuter',artist:'Noija',topic:'Pop alternativo sueco e versão musical',
    objective:'Praticar compreensão auditiva em sueco com uma versão alternativa de uma canção originalmente interpretada por Veronica Maggio.',
    lyricsUrl:'https://www.youtube.com/watch?v=tjBQ0HmiP_w',sourceUrl:'https://www.youtube.com/watch?v=tjBQ0HmiP_w',
    prompts:['Identifique o tema geral sugerido pela repetição do título, sem transcrever a letra.','Compare a atmosfera da gravação com outra música sueca que você conheça.'],
    quiz:[
      {prompt:'Quem publicou esta versão oficial de 5 minuter?',choices:['Noija','Veronica Maggio','Doris Dragović','Ewa Farna'],answer:0,explanation:'O canal oficial de Noija apresenta a gravação como versão alternativa.'},
      {prompt:'Qual artista interpretou originalmente a canção?',choices:['Veronica Maggio','Robyn','Lykke Li','Agnes'],answer:0,explanation:'A descrição do vídeo identifica explicitamente a gravação original de Veronica Maggio.'},
      {prompt:'Qual idioma é usado na gravação apresentada?',choices:['Sueco','Dinamarquês','Norueguês','Islandês'],answer:0,explanation:'A descrição e a gravação identificam o repertório em sueco.'}
    ]
  }

  ,{
    id:'song-it-danimarca',language:'it',videoId:'KCsQjg7Glbk',level:'A2',title:'Danimarca',artist:'Nayt',topic:'Hip-hop italiano contemporâneo e narrativa urbana',
    objective:'Praticar escuta seletiva em uma faixa de hip-hop italiano publicada pelo canal oficial do artista; observar como um topônimo funciona como eixo de uma narrativa musical.',
    lyricsUrl:'https://www.youtube.com/watch?v=KCsQjg7Glbk',sourceUrl:'https://www.youtube.com/watch?v=KCsQjg7Glbk',
    prompts:['Descriva em italiano a atmosfera da faixa sem transcrever versos.','Identifique o título e explique, com suas palavras, o que um nome de país pode evocar numa narrativa.'],
    quiz:[
      {prompt:'Qual artista publicou a faixa identificada no canal oficial?',choices:['Nayt','Marracash','Fabri Fibra','Ghali'],answer:0,explanation:'A página do vídeo identifica Nayt como artista e o canal é o Official Artist Channel do músico.'},
      {prompt:'Qual é o título da faixa?',choices:['Danimarca','Portogallo','Svezia','Finlandia'],answer:0,explanation:'O título oficial publicado é “Danimarca”.'},
      {prompt:'Qual prática de escuta é adequada para esta atividade?',choices:['Resumir a impressão e registrar vocabulário próprio','Copiar a letra integral para o aplicativo','Baixar e redistribuir o videoclipe','Publicar uma transcrição completa'],answer:0,explanation:'A atividade usa apenas referência e perguntas autorais, sem reproduzir letra ou gravação.'}
    ]
  },
  {
    id:'song-pt-portugal-acustico',language:'pt',videoId:'oGolZH2789s',level:'A2',title:'Portugal (Acústico)',artist:'Ananda',topic:'Pop brasileiro acústico e referências geográficas',
    objective:'Praticar compreensão auditiva em português brasileiro por meio de um videoclipe acústico publicado no canal oficial da artista; distinguir o país citado no título da variedade linguística da gravação.',
    lyricsUrl:'https://www.youtube.com/watch?v=oGolZH2789s',sourceUrl:'https://www.youtube.com/watch?v=oGolZH2789s',
    prompts:['Descreva em português brasileiro a instrumentação e a atmosfera da versão acústica.','Explique por que o título menciona Portugal sem presumir que a gravação seja em português europeu.'],
    quiz:[
      {prompt:'Quem interpreta a versão acústica publicada no canal oficial?',choices:['Ananda','Marília Mendonça','Ludmilla','IZA'],answer:0,explanation:'A publicação é identificada como “Ananda - Portugal - Acústico” no canal oficial da artista.'},
      {prompt:'Qual formato é indicado no título oficial do vídeo?',choices:['Acústico','Ao vivo em estádio','Remix eletrônico','Entrevista'],answer:0,explanation:'O título da publicação identifica explicitamente a versão como acústica.'},
      {prompt:'Qual variedade de português é mais adequada para contextualizar a artista?',choices:['Português brasileiro','Português europeu, apenas por causa do título','Português angolano','Português moçambicano'],answer:0,explanation:'Ananda é uma artista brasileira; “Portugal” é uma referência no título, não evidência de que a gravação seja em português europeu.'}
    ]
  },
  {
    id:'song-a2-ruoska',language:'fi',videoId:'tYIO3Z2Dyhs',level:'B1',title:'Ruoska',artist:'Käärijä x Erika Vikman',topic:'Expressão figurada e cultura pop finlandesa',
    objective:'Identificar o tom performático de um dueto pop finlandês e discutir como imagens figuradas constroem o tema da música.',
    lyricsUrl:'https://www.youtube.com/watch?v=tYIO3Z2Dyhs',sourceUrl:'https://www.youtube.com/watch?v=tYIO3Z2Dyhs',
    prompts:['Descreva em português como a colaboração entre dois artistas pode influenciar a interpretação de uma música.','Identifique, sem transcrever a letra, uma imagem ou recurso visual que ajude a compreender o videoclipe.'],
    quiz:[
      {prompt:'Quem interpreta a gravação?',choices:['Käärijä e Erika Vikman','Käärijä e Joost','Erika Vikman e S10','Käärijä sozinho'],answer:0,explanation:'A publicação oficial da Warner Music Finland credita a gravação a Käärijä x Erika Vikman.'},
      {prompt:'Qual é a fonte mais adequada para assistir à obra indexada?',choices:['O vídeo publicado pela Warner Music Finland no YouTube','Uma cópia reupada sem créditos','Um arquivo de áudio hospedado pelo aplicativo','Uma transcrição integral reproduzida no curso'],answer:0,explanation:'A entrada aponta para o videoclipe publicado no canal verificado da Warner Music Finland.'},
      {prompt:'Qual atividade de escuta respeita os direitos autorais?',choices:['Anotar vocabulário com palavras próprias sem copiar a letra','Reproduzir a letra integral no material do curso','Baixar e redistribuir a gravação','Substituir o link oficial por uma cópia local'],answer:0,explanation:'O estudante pode registrar observações e vocabulário original sem redistribuir a letra ou a gravação.'}
    ]
  },
  {
    id:'song-da-den-danske-sang',language:'da',videoId:'i1n80Y0dOI8',level:'A2',title:'Den Danske Sang',artist:'Anne Dorte Michelsen',topic:'Identidade cultural e canção dinamarquesa',
    objective:'Praticar compreensão auditiva em dinamarquês com um videoclipe oficial lançado pela Warner Music Denmark; identificar referências culturais sem transcrever a letra.',
    lyricsUrl:'https://www.youtube.com/watch?v=i1n80Y0dOI8',sourceUrl:'https://www.youtube.com/watch?v=i1n80Y0dOI8',
    prompts:['Descreva em dinamarquês, com palavras próprias, a atmosfera da gravação.','Que elementos de identidade cultural podem ser discutidos a partir do título?'],
    quiz:[
      {prompt:'Qual gravadora publicou o videoclipe oficial?',choices:['Warner Music Denmark','Tonika Records','Magic Records','Yle'],answer:0,explanation:'A publicação oficial identifica Warner Music Denmark como canal publicador.'},
      {prompt:'Qual é o título da gravação?',choices:['Den Danske Sang','De Diepte','Ruoska','Danimarca'],answer:0,explanation:'O título apresentado pela publicação oficial é “Den Danske Sang”.'},
      {prompt:'Qual estratégia respeita os direitos autorais durante a atividade?',choices:['Registrar impressões e vocabulário próprio sem copiar a letra','Copiar a letra integral para o curso','Baixar e redistribuir o videoclipe','Substituir a fonte oficial por uma cópia reupada'],answer:0,explanation:'A atividade utiliza o link oficial e perguntas autorais, sem reproduzir a letra nem a gravação.'}
    ]
  }

  ,{
    id:'song-pl-malomiasteczkowy',language:'pl',videoId:'X2XWBcd5jn0',level:'B1',title:'Małomiasteczkowy',artist:'Dawid Podsiadło',topic:'Vida urbana e identidade local',
    objective:'Compreender referências à vida em uma pequena cidade e contrastes entre centro urbano e periferia.',
    lyricsUrl:'https://www.youtube.com/watch?v=X2XWBcd5jn0',sourceUrl:'https://www.youtube.com/watch?v=X2XWBcd5jn0',
    prompts:['Compare, em polonês, a vida em uma cidade pequena e em uma metrópole.','Identifique elementos visuais do videoclipe que ajudam a contextualizar o título, sem transcrever a letra.'],
    quiz:[
      {prompt:'Quem interpreta a gravação?',choices:['Dawid Podsiadło','Tobias Rahim','Käärijä','Ewa Farna'],answer:0,explanation:'O canal oficial do artista publica o videoclipe “Dawid Podsiadlo - Małomiasteczkowy”.'},
      {prompt:'Qual tema é adequado para orientar a escuta?',choices:['Contrastes entre cidade pequena e espaço urbano','Vocabulário de culinária marítima','Instruções de transporte aéreo','Terminologia de astronomia'],answer:0,explanation:'O título e a descrição oficial do vídeo contextualizam a narrativa em torno de uma pequena localidade e do plantio de uma árvore no centro da cidade.'},
      {prompt:'Qual fonte deve ser usada para assistir?',choices:['O vídeo publicado pelo canal oficial de Dawid Podsiadło','Uma cópia sem créditos','Um arquivo redistribuído pelo curso','Uma transcrição integral'],answer:0,explanation:'A entrada aponta para a publicação do Official Artist Channel do artista.'}
    ]
  },
  {
    id:'song-da-stor-mand',language:'da',videoId:'HfmWPfqyYyY',level:'B1',title:'STOR MAND',artist:'Tobias Rahim & Andreas Odbjerg',topic:'Linguagem coloquial e cultura urbana dinamarquesa',
    objective:'Reconhecer contrações e formas coloquiais do dinamarquês contemporâneo em uma colaboração pop.',
    lyricsUrl:'https://www.youtube.com/watch?v=HfmWPfqyYyY',sourceUrl:'https://www.youtube.com/watch?v=HfmWPfqyYyY',
    prompts:['Anote formas coloquiais que conseguir reconhecer, sem reproduzir versos.','Descreva como o videoclipe e as referências a Aarhus situam culturalmente a canção.'],
    quiz:[
      {prompt:'Quais artistas são creditados na publicação?',choices:['Tobias Rahim e Andreas Odbjerg','Dawid Podsiadło e Ewa Farna','Käärijä e Erika Vikman','Anne Dorte Michelsen e S10'],answer:0,explanation:'O título e a descrição do canal oficial de Tobias Rahim creditam a colaboração com Andreas Odbjerg.'},
      {prompt:'Qual cidade dinamarquesa é mencionada na descrição da canção?',choices:['Aarhus','Oslo','Helsinque','Varsóvia'],answer:0,explanation:'A descrição oficial inclui referência explícita a Aarhus.'},
      {prompt:'Qual aspecto linguístico é especialmente útil para estudantes B1?',choices:['Contrações e formas coloquiais da fala','Apenas terminologia jurídica formal','Vocabulário técnico de laboratório','Somente formas arcaicas literárias'],answer:0,explanation:'A gravação oferece contato com formas reduzidas e coloquiais do dinamarquês atual.'}
    ]
  }
  ,{
    id:'song-hr-zivot-nije-siv',videoId:'mnYjIKOJPD4',language:'hr',level:'A2',title:'Život nije siv',artist:'Mia Dimšić',topic:'Otimismo, identidade e cotidiano croata',
    objective:'Praticar compreensão auditiva em croata com uma canção pop de Mia Dimšić e discutir perspectivas positivas sobre o cotidiano.',
    lyricsUrl:'https://www.youtube.com/watch?v=mnYjIKOJPD4',sourceUrl:'https://www.youtube.com/watch?v=mnYjIKOJPD4',
    prompts:['Descreva em croata a mensagem geral que você percebeu, sem transcrever versos.','Observe os créditos do videoclipe e identifique quem compôs a música e quem realizou o arranjo.'],
    quiz:[
      {prompt:'Quem interpreta e assina a composição da canção?',choices:['Mia Dimšić','Baby Lasagna','Severina','Doris Dragović'],answer:0,explanation:'A publicação do canal oficial de Mia Dimšić credita a música e a letra à própria artista.'},
      {prompt:'Qual gravadora é creditada no videoclipe?',choices:['Croatia Records','Universal Music AB','Sony Music Denmark','Warner Music Finland'],answer:0,explanation:'A descrição oficial informa © 2016 Croatia Records.'},
      {prompt:'Qual tema central é apropriado para uma atividade A2?',choices:['Otimismo e modo de encarar a vida cotidiana','Terminologia jurídica avançada','História da navegação medieval','Debate técnico sobre engenharia de áudio'],answer:0,explanation:'A canção oferece uma mensagem acessível sobre perspectiva, saúde e vida cotidiana.'}
    ]
  },
  {
    id:'song-sv-jag-kommer',videoId:'VjZwz3yxS9I',language:'sv',level:'B1',title:'Jag kommer',artist:'Veronica Maggio',topic:'Pop sueco e expressão de movimento',
    objective:'Praticar escuta seletiva em sueco por meio de uma gravação pop oficial e observar imagens de deslocamento e expectativa.',
    lyricsUrl:'https://www.youtube.com/watch?v=VjZwz3yxS9I',sourceUrl:'https://www.youtube.com/watch?v=VjZwz3yxS9I',
    prompts:["Registre palavras suecas que reconhece relacionadas a movimento ou localização, sem copiar versos.","Explique como o videoclipe representa deslocamento e expectativa."],
    quiz:[
      {prompt:"Quem interpreta a gravação?",choices:["Veronica Maggio","S10","Ewa Farna","Doris Dragović"],answer:0,explanation:"A publicação é do Official Artist Channel de Veronica Maggio."},
      {prompt:"Qual gravadora é creditada na descrição do videoclipe?",choices:["Universal Music AB","Sony Music Denmark","Polydor Croatia","Warner Music Finland"],answer:0,explanation:"A descrição oficial informa os direitos de Universal Music AB."},
      {prompt:"Qual estratégia de escuta é apropriada para B1?",choices:["Identificar palavras-chave e inferir o contexto sem exigir compreensão de cada palavra","Traduzir e publicar a letra inteira","Ignorar o áudio e avaliar apenas a capa","Presumir que toda expressão tem tradução literal"],answer:0,explanation:"A compreensão global e o uso de pistas contextuais são estratégias úteis nesse nível."}
    ]
  },
  {
    id:'song-cs-zkraceno-v-prekladu',videoId:'6zW46gDKUPI',language:'cs',level:'B1',title:'Zkraceno v překladu',artist:'Ewa Farna',topic:'Mídia digital, pressa e cultura pop tcheca',
    objective:'Compreender uma crítica bem-humorada ao consumo acelerado de manchetes, hashtags e clickbait no cotidiano.',
    lyricsUrl:'https://www.youtube.com/watch?v=6zW46gDKUPI',sourceUrl:'https://www.youtube.com/watch?v=6zW46gDKUPI',
    prompts:["Explique em tcheco, com suas palavras, como a pressa pode afetar a compreensão de notícias.","Identifique elementos visuais que reforçam o tom leve e irônico do videoclipe."],
    quiz:[
      {prompt:"Qual artista apresenta o videoclipe oficial?",choices:["Ewa Farna","S10","Veronica Maggio","Baby Lasagna"],answer:0,explanation:"O canal oficial de Ewa Farna publicou o videoclipe."},
      {prompt:"Qual fenômeno contemporâneo é abordado pela canção?",choices:["Consumo apressado de manchetes, hashtags e clickbait","A navegação marítima medieval","A agricultura industrial do século XIX","A exploração espacial"],answer:0,explanation:"A artista descreve a influência de manchetes e clickbait e a falta de tempo para aprofundar assuntos."},
      {prompt:"Qual abordagem linguística ajuda a estudar a gravação?",choices:["Observar o registro coloquial e discutir o tema sem transcrever a letra","Copiar a letra integral para o catálogo","Substituir o áudio por uma tradução automática completa","Memorizar apenas os créditos técnicos"],answer:0,explanation:"A proposta é trabalhar compreensão e interpretação com produção própria do estudante."}
    ]
  },
  {
    id:'song-b1-dalmaciju-srce-ljubi',language:'hr',videoId:'xJoeGJc75e4',level:'B1',title:'Dalmaciju srce ljubi',artist:'Duško Lokin i Grupa La Vita',topic:'Dalmatia e identidade regional',
    objective:'Reconhecer referências regionais e discutir como música popular expressa pertencimento cultural.',
    lyricsUrl:'https://www.youtube.com/watch?v=xJoeGJc75e4',sourceUrl:'https://www.youtube.com/watch?v=xJoeGJc75e4',
    prompts:['Que elementos de uma região podem aparecer numa canção?','Compare identidade regional e identidade nacional usando exemplos próprios.'],
    quiz:[
      {prompt:'Qual região é explicitamente evocada pelo título?',choices:['Dalmácia','Ístria','Eslavônia','Međimurje'],answer:0,explanation:'Dalmaciju é a forma acusativa de Dalmacija, a Dalmácia.'},
      {prompt:'Qual tema combina melhor com a proposta desta atividade?',choices:['Pertencimento regional e cultura local','Tecnologia espacial','Rotina de escritório','Regras de trânsito'],answer:0,explanation:'A atividade explora a referência geográfica e a expressão de identidade regional.'},
      {prompt:'Qual é a fonte indicada para a gravação?',choices:['Canal oficial da Croatia Records','Arquivo de áudio hospedado pelo curso','Transcrição integral independente','Gravação criada pelo UAI-Lingo'],answer:0,explanation:'O vídeo foi publicado no canal verificado da gravadora Croatia Records.'}
    ]
  },
  {
    id:'song-b1-tisina-croatian',language:'hr',videoId:'OHIIsvd9Fio',level:'B1',title:'Tišina',artist:'Dean Dvornik, Lidija Bačić Lille, Zoki i Jadran',topic:'Silêncio e relações humanas',
    objective:'Praticar inferência de sentido a partir do título e discutir como o silêncio funciona na comunicação.',
    lyricsUrl:'https://www.youtube.com/watch?v=OHIIsvd9Fio',sourceUrl:'https://www.youtube.com/watch?v=OHIIsvd9Fio',
    prompts:['Em que situações o silêncio comunica alguma coisa?','Crie duas frases em croata usando vocabulário relacionado a sentimentos e comunicação.'],
    quiz:[
      {prompt:'O que significa “Tišina” em português?',choices:['Silêncio','Alegria','Viagem','Promessa'],answer:0,explanation:'Tišina significa silêncio em croata.'},
      {prompt:'Qual aspecto linguístico pode ser explorado pelo título?',choices:['Substantivo abstrato relacionado à comunicação','Vocabulário de alimentação','Termos de navegação marítima','Números ordinais'],answer:0,explanation:'O título permite trabalhar um substantivo abstrato e seu campo semântico.'},
      {prompt:'Quem publicou o videoclipe identificado nesta entrada?',choices:['Croatia Records','UAI-Lingo','Uma biblioteca de domínio público','Um canal de notícias estrangeiro'],answer:0,explanation:'A descrição da publicação identifica Croatia Records como canal responsável.'}
    ]
  },
  {
    id:'song-da-fugle',language:'da',videoId:'_xAjt64AoD0',level:'B1',title:'Fugle',artist:'Djämes Braun',topic:'Pop dinamarquês, cotidiano e linguagem coloquial',
    objective:'Praticar escuta seletiva em dinamarquês com um videoclipe oficial e observar vocabulário cotidiano e expressões coloquiais.',
    lyricsUrl:'https://www.youtube.com/watch?v=_xAjt64AoD0',sourceUrl:'https://www.youtube.com/watch?v=_xAjt64AoD0',
    prompts:['Anote palavras dinamarquesas que conseguir reconhecer sem transcrever versos.','Descreva, em dinamarquês, uma cena do videoclipe usando frases próprias.'],
    quiz:[
      {prompt:'Quem publica o videoclipe oficial de “Fugle”?',choices:['Djämes Braun','Eurovision Song Contest','Croatia Records','Yle'],answer:0,explanation:'A gravação foi publicada no Official Artist Channel de Djämes Braun.'},
      {prompt:'Qual idioma é indicado pela publicação e pelo contexto da gravação?',choices:['Dinamarquês','Croata','Finlandês','Neerlandês'],answer:0,explanation:'O título, a descrição e a publicação do artista identificam a faixa como parte do repertório dinamarquês.'},
      {prompt:'Qual estratégia é adequada para uma atividade B1?',choices:['Identificar palavras-chave e inferir o contexto sem exigir compreensão de cada palavra','Copiar a letra integral para o aplicativo','Traduzir automaticamente cada verso e republicá-lo','Avaliar somente a qualidade da imagem'],answer:0,explanation:'A escuta global e a inferência contextual são estratégias apropriadas para este nível.'}
    ]
  }

  ,{
    id:'song-ro-padure',language:'ro',videoId:'ULIpk2hHG3s',level:'B1',title:'Pădure',artist:'Irina Rimes',topic:'Natureza, identidade e imaginário cultural romeno',
    objective:'Praticar compreensão auditiva em romeno com uma gravação oficial contemporânea e observar imagens da natureza e referências culturais sem transcrever a letra.',
    lyricsUrl:'https://www.youtube.com/watch?v=ULIpk2hHG3s',sourceUrl:'https://www.youtube.com/watch?v=ULIpk2hHG3s',
    prompts:['Descreva em romeno a atmosfera criada pelas imagens da natureza.','Registre palavras que você reconheceu por conta própria, sem copiar versos.'],
    quiz:[
      {prompt:'Quem interpreta “Pădure”?',choices:['Irina Rimes','O-Zone','Mia Dimšić','S10'],answer:0,explanation:'A publicação está no Official Artist Channel de Irina Rimes.'},
      {prompt:'Qual é o significado aproximado do título em português?',choices:['Floresta','Silêncio','Pequena cidade','Esperança'],answer:0,explanation:'“Pădure” significa floresta em romeno.'},
      {prompt:'Qual gravadora é creditada na publicação oficial?',choices:['Global Records','Croatia Records','Warner Music Finland','Magic Records'],answer:0,explanation:'A descrição do videoclipe informa © e ℗ 2024 Global Records.'}
    ]
  }

]);
export function validateSongs(songs){
 if(!Array.isArray(songs)||!songs.length)throw Error('Catálogo vazio');
 const ids=new Set(),videoIds=new Set(),titles=new Set();for(const song of songs){
  if(ids.has(song.id)||!/^song-[a-z0-9-]{1,65}$/.test(song.id))throw Error('ID duplicado/inválido');ids.add(song.id);
  if(!/^[A-Za-z0-9_-]{11}$/.test(song.videoId))throw Error('ID de vídeo inválido');
  if(videoIds.has(song.videoId))throw Error('Vídeo duplicado');videoIds.add(song.videoId);
  if(!/^[a-z]{2,3}$/.test(song.language||''))throw Error('Idioma ausente/inválido');
  const norm=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const titleKey=song.language+':'+norm(song.title)+':'+norm(song.artist);if(titles.has(titleKey))throw Error('Título/artista duplicado');titles.add(titleKey);
  if(!['A1','A2','B1','B2','C1','C2'].includes(song.level)||!song.objective||!song.sourceUrl||!Array.isArray(song.quiz)||song.quiz.length<3)throw Error('Canção sem metadados/avaliação');
  for(const q of song.quiz)if(typeof q.prompt!=='string'||q.choices.length!==4||q.answer<0||q.answer>3||!q.explanation)throw Error('Pergunta de música incompleta');
 }return true;
}
export function gradeMediaQuiz(media,answers){
 if(!media?.quiz||!Array.isArray(answers)||media.quiz.length!==answers.length||!answers.every(a=>Number.isInteger(a)&&a>=0&&a<=3))return null;
 const details=media.quiz.map((q,i)=>({correct:q.answer===answers[i],answer:q.answer,selected:answers[i],explanation:q.explanation}));
 const correct=details.filter(x=>x.correct).length;
 return {correct,total:details.length,percent:Math.round(100*correct/details.length),details};
}
