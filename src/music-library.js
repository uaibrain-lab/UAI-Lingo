// Acervo curado de gravações OFICIAIS. Perguntas originais com base em fontes
// públicas verificadas; não inclui áudios, transcrições nem letras de músicas.
// O leitor acessa letra, se desejar, no site oficial do detentor dos direitos.
// Todos os links do YouTube são carregados no player oficial sob demanda.
export const curatedSongs = Object.freeze([
  {
    id:'song-a1-world', videoId:'CaCSuzR4DwM',level:'A1', title:'What a Wonderful World',artist:'Louis Armstrong',topic:'Natureza e sentimentos',
    objective:'Identificar descrições concretas da natureza e o sentimento predominante na canção.',
    lyricsUrl:'https://www.youtube.com/watch?v=CaCSuzR4DwM',sourceUrl:'https://www.youtube.com/watch?v=CaCSuzR4DwM',
    prompts:['Descreva em inglês duas coisas bonitas ao seu redor.','O sentimento da música é positivo, negativo ou ambíguo? Justifique.'],
    quiz:[
      {prompt:'Quais elementos do mundo natural aparecem como exemplos?',choices:['Árvores, flores e céu','Desertos, vulcões e tempestades','Somente montanhas e oceanos','Apenas neve e gelo'],answer:0,explanation:'A canção enumera árvores, flores, céu e outros aspectos cotidianos da natureza.'},
      {prompt:'Que tipo de relação humana também é mencionado?',choices:['Amigos cumprimentando uns aos outros','Rivais disputando uma competição','Passageiros discutindo no metrô','Vizinhos discutindo em frente de casa'],answer:0,explanation:'Há uma referência a pessoas se cumprimentando amistosamente.'},
      {prompt:'Qual atitude o eu lírico expressa principalmente?',choices:['Admiração pela vida cotidiana','Indiferença diante das pessoas','Raiva dos acontecimentos','Medo de visitar lugares novos'],answer:0,explanation:'A repetição da avaliação positiva do mundo expressa encantamento com o cotidiano.'}
    ]
  },
  {
    id:'song-a2-sun',videoId:'GKdl-GCsNJ0',level:'A2',title:'Here Comes the Sun',artist:'The Beatles',topic:'Estações e esperança',
    objective:'Reconhecer mudança de estação e a metáfora de recuperação após um período difícil.',
    lyricsUrl:'https://www.thebeatles.com/here-comes-sun',sourceUrl:'https://www.thebeatles.com/here-comes-sun',
    prompts:['Descreva a mudança do clima usando duas frases no presente.','Por que a chegada do sol pode representar uma mudança emocional?'],
    quiz:[
      {prompt:'Qual condição climática está ficando para trás?',choices:['Um inverno longo e frio','Um verão muito quente','Uma tempestade de areia','Uma semana de ventos fortes'],answer:0,explanation:'A letra descreve um inverno frio que dá lugar ao sol e ao degelo.'},
      {prompt:'Qual mudança emocional acompanha o novo tempo?',choices:['O retorno da esperança e dos sorrisos','O surgimento da desconfiança','O desejo de ficar sozinho em casa, longe dos amigos','O medo de que o inverno volte logo'],answer:0,explanation:'A imagem do sol e a volta dos sorrisos marcam uma visão mais esperançosa.'},
      {prompt:'Que ideia o sol pode simbolizar na canção?',choices:['Renovação depois de dificuldades','Perda permanente de oportunidades','Desinteresse pela natureza','Uma previsão meteorológica exata'],answer:0,explanation:'O cenário climático funciona também como imagem de renovação e alívio.'}
    ]
  },
  {
    id:'song-b1-lean',videoId:'QRwzFzSryG0',level:'B1',title:'Lean on Me',artist:'Bill Withers',topic:'Amizade e solidariedade',
    objective:'Compreender o convite ao apoio mútuo e inferir o sentido figurado do título.',
    lyricsUrl:'https://www.youtube.com/watch?v=QRwzFzSryG0',sourceUrl:'https://nmaahc.si.edu/about/news/statement-passing-soul-legend-and-songwriter-bill-withers',
    prompts:['Conte uma situação em que você ajudou ou recebeu ajuda.','Explique a diferença entre apoio emocional e uma solução prática.'],
    quiz:[
      {prompt:'Qual é o tema central da canção?',choices:['Oferecer apoio e pedir ajuda nos momentos difíceis','Viajar para conhecer uma cidade','Celebrar uma amizade antiga que terminou mal','Relembrar uma experiência de trabalho'],answer:0,explanation:'O Smithsonian descreve a canção como uma celebração da comunidade e da amizade.'},
      {prompt:'Em sentido figurado, lean on someone significa...',choices:['Contar com o apoio de alguém','Ignorar uma pessoa próxima','Criticar um amigo em público','Observar alguém à distância'],answer:0,explanation:'A expressão indica apoiar-se emocionalmente ou contar com outra pessoa.'},
      {prompt:'Qual princípio de convivência a mensagem valoriza?',choices:['Reciprocidade e solidariedade','Competição constante','Isolamento para evitar problemas','Independência sem qualquer ajuda'],answer:0,explanation:'O convite ao apoio mútuo reconhece que todos podemos precisar de outras pessoas.'}
    ]
  },
  {
    id:'song-b2-imagine',videoId:'iqLvgC11-Ls',level:'B2',title:'Imagine',artist:'John Lennon',topic:'Utopia e convivência',
    objective:'Analisar propostas hipotéticas, imagens de coletividade e o propósito persuasivo do texto.',
    lyricsUrl:'https://www.johnlennon.com/news/imagine-all-the-people-living-life-in-peace/',sourceUrl:'https://www.johnlennon.com/news/imagine-all-the-people-living-life-in-peace/',
    prompts:['Escreva um parágrafo em inglês sobre a diferença entre um ideal e uma política concreta.','Identifique uma hipótese que o compositor pede que o ouvinte considere.'],
    quiz:[
      {prompt:'Qual futuro coletivo o eu lírico convida a imaginar?',choices:['Uma convivência menos dividida e mais pacífica','Uma sociedade sem qualquer comunicação','Um mundo dividido em novos territórios','A concentração de riqueza como objetivo universal'],answer:0,explanation:'A letra imagina um mundo sem certas divisões e enfatiza a possibilidade de paz.'},
      {prompt:'Que estratégia retórica domina a canção?',choices:['Convidar o ouvinte a imaginar cenários hipotéticos','Contar a história de uma pessoa que mudou o mundo','Narrar uma cronologia militar detalhada','Dar instruções técnicas para uma máquina'],answer:0,explanation:'O texto se organiza em convites à imaginação de uma realidade alternativa.'},
      {prompt:'A relação entre esperança e realidade é apresentada como...',choices:['Um ideal ao qual outras pessoas podem aderir','Um dado científico já comprovado','Um fato já realizado pela sociedade','Uma ordem emitida por um governo'],answer:0,explanation:'O eu lírico reconhece a natureza idealista da visão e procura adesão do público.'}
    ]
  },
  {
    id:'song-c1-fair',videoId:'-Jj4s9I-53g',level:'C1',title:'Scarborough Fair/Canticle',artist:'Simon & Garfunkel',topic:'Intertextualidade e protesto',
    objective:'Interpretar a justaposição de uma balada tradicional e imagens de conflito armado.',
    lyricsUrl:'https://simonandgarfunkel.com/track/scarborough-fair-canticle/',sourceUrl:'https://simonandgarfunkel.com/music/parsley-sage-rosemary-and-thyme/',
    prompts:['Explique como duas vozes ou narrativas podem modificar a interpretação de uma canção.','Compare imagens de amor distante e de guerra em um texto curto.'],
    quiz:[
      {prompt:'Quais duas tradições temáticas são combinadas na gravação?',choices:['Balada amorosa tradicional e protesto contra a guerra','Relato de ficção científica e comédia','Canção de trabalho do campo e anúncio publicitário de rádio','Canção de ninar e homenagem a uma cidade inglesa'],answer:0,explanation:'O site oficial caracteriza a gravação como entrelaçamento de uma música tradicional com protesto antiguerra.'},
      {prompt:'Qual efeito pode surgir da sobreposição das vozes?',choices:['Contraste entre experiência íntima e violência coletiva','Eliminação de toda tensão narrativa','Transformação da música em um discurso informativo','Harmonia perfeita entre o amor e a vida coletiva'],answer:0,explanation:'A sobreposição justapõe a memória de um amor e referências a sofrimento e guerra.'},
      {prompt:'Por que os pedidos da balada podem parecer impossíveis?',choices:['Exigem tarefas paradoxais e extraordinárias','São apenas convites para jantar','Tratam de rotinas fáceis e imediatas','São promessas de amor feitas a uma pessoa da feira'],answer:0,explanation:'A balada estabelece provas improváveis como condição para reencontro com um amor do passado.'}
    ]
  },
  {
    id:'song-c2-silence',videoId:'4fWyzwo1xg0',level:'C2',title:'The Sound of Silence',artist:'Simon & Garfunkel',topic:'Metáfora e crítica social',
    objective:'Analisar paradoxos, imagens urbanas e crítica à comunicação superficial.',
    lyricsUrl:'https://simonandgarfunkel.com/track/the-sound-of-silence-9/',sourceUrl:'https://simonandgarfunkel.com/track/the-sound-of-silence-9/',
    prompts:['Defenda duas interpretações possíveis para a palavra silence nesse contexto.','Escreva uma análise curta sobre como comunicação não é sinônimo de compreensão.'],
    quiz:[
      {prompt:'Que paradoxo está no centro da canção?',choices:['A coexistência de fala e ausência de comunicação verdadeira','A impossibilidade física de ouvir o som','O triunfo da conversa clara e sem conflitos','A beleza do silêncio da cidade durante a noite, longe das pessoas'],answer:0,explanation:'A letra retrata multidões que falam e ouvem, mas não se comunicam plenamente.'},
      {prompt:'Qual leitura é coerente com as imagens de sinais e luz urbana?',choices:['Crítica a uma atenção coletiva desviada de relações humanas','Descrição técnica de iluminação doméstica','Uma celebração inequívoca da publicidade e das luzes da cidade','Uma celebração inequívoca de publicidade'],answer:0,explanation:'Os símbolos urbanos permitem ler a canção como crítica à devoção a sinais em lugar de escuta genuína.'},
      {prompt:'Qual cuidado é necessário numa análise C2?',choices:['Distinguir texto, inferência e possíveis interpretações','Declarar a intenção exclusiva do autor sem provas','Declarar a intenção do autor como única leitura possível','Tomar cada metáfora como descrição literal'],answer:0,explanation:'Uma leitura avançada identifica evidências textuais e evita apresentar interpretação como certeza única.'}
    ]
  }
]);
export function validateSongs(songs){
 if(!Array.isArray(songs)||!songs.length)throw Error('Catálogo vazio');
 const ids=new Set();for(const song of songs){
  if(ids.has(song.id)||!/^song-[a-z0-9-]{1,65}$/.test(song.id))throw Error('ID duplicado/inválido');ids.add(song.id);
  if(!/^[A-Za-z0-9_-]{11}$/.test(song.videoId))throw Error('ID de vídeo inválido');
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
