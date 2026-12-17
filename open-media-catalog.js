// Catálogo de fontes abertas de escuta/leitura por idioma.
// Regras (validadas por validateMediaCatalog e por tools/open-media-catalog-smoke.mjs):
//  - só metadados e link: nenhum texto de terceiros é copiado para o repositório (AGPL-3.0);
//  - cada entrada declara a licença/condição observada e a data em que a página foi aberta;
//  - "licenseClass" = 'public-domain' | 'open-license' | 'link-only'. Sem declaração de reuso => 'link-only';
//  - prompts são autorais, escritos para o aprendiz produzir com as próprias palavras.
// Adicionar uma fonte exige abrir a página, registrar verifiedAt e a licença realmente declarada.

export const MEDIA_LANGS=['en','fr','es','it','de','cs','da','fi','hr','ja','ko','nl','pl','pt','ro','ru','sv','zh'];
export const MEDIA_KINDS=['news','audiobook','library','video','audio','course','music','podcast'];
export const MEDIA_LICENSE_CLASSES=['public-domain','open-license','link-only'];
const LEVEL=/^(A1|A2|B1|B2|C1|C2)$/;

const GENERIC_PROMPTS=[
 'Antes de abrir: escreva três palavras ou ideias que você espera ouvir ou ler.',
 'Depois: resuma em duas ou três frases, no idioma estudado, o que entendeu. Não copie trechos.',
 'Anote cinco palavras novas e escreva uma frase sua com cada uma.'
];

const librivox=(lang,title)=>({id:`librivox-${lang}`,lang,kind:'audiobook',levels:['B1','B2','C1','C2'],title,source:'LibriVox',
 url:'https://librivox.org/search/language',license:'Gravações declaradas em domínio público pelo projeto; verifique a obra no seu país.',licenseClass:'public-domain',
 verifiedAt:'2026-12-16',note:'Na página, use o filtro de idioma e escolha uma obra curta. Comece pelo capítulo 1 e acompanhe com o texto da própria obra, quando houver.',prompts:GENERIC_PROMPTS});

// Rodada editorial 2026-12-16: mídias reais, páginas e metadados conferidos; não foi testada a reprodução regional.
const newMedia20261216=[
  {
    "id": "ko-sejong-greetings",
    "lang": "ko",
    "kind": "video",
    "levels": [
      "A1"
    ],
    "title": "인사 · Greetings (episódio 1, parte 1)",
    "source": "King Sejong Institute Foundation",
    "url": "https://www.youtube.com/watch?v=-N14HsuAx7w",
    "playback": {"provider": "youtube", "videoId": "-N14HsuAx7w"},
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Diálogo orientado a cumprimentos; observe a situação e o grau de formalidade.",
    "prompts": [
      "Identifique em que momento os personagens se cumprimentam.",
      "Compare o tratamento usado com o que você aprendeu em uma apresentação formal.",
      "Grave uma apresentação própria de duas frases em coreano."
    ]
  },
  {
    "id": "ko-sejong-restaurant",
    "lang": "ko",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "식당에서 주문하기 · Ordering at Restaurants",
    "source": "King Sejong Institute Foundation",
    "url": "https://www.youtube.com/watch?v=MHFnJcjy1C0",
    "playback": {"provider": "youtube", "videoId": "MHFnJcjy1C0"},
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Cena didática de pedido num restaurante coreano.",
    "prompts": [
      "Identifique o pedido e palavras que sinalizam cortesia.",
      "Observe como começa e termina o turno de fala de quem pede.",
      "Crie seu próprio diálogo de quatro falas pedindo uma refeição."
    ]
  },
  {
    "id": "ko-iu-through-night",
    "lang": "ko",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "IU — 밤편지 (Through the Night)",
    "source": "1theK (원더케이)",
    "url": "https://www.youtube.com/watch?v=BzYnNdJhZQw",
    "playback": {"provider": "youtube", "videoId": "BzYnNdJhZQw"},
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe oficial de balada coreana; use as legendas opcionais na fonte após a primeira escuta.",
    "prompts": [
      "Identifique o sentimento predominante pelo ritmo e pela interpretação.",
      "Reconheça palavras familiares e observe as terminações dos versos sem copiá-los.",
      "Escreva duas frases próprias descrevendo a atmosfera do clipe."
    ]
  },
  {
    "id": "ko-akmu-heartbreak",
    "lang": "ko",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "AKMU — 어떻게 이별까지 사랑하겠어, 널 사랑하는 거지",
    "source": "AKMU",
    "url": "https://www.youtube.com/watch?v=m3DZsBw5bnE",
    "playback": {"provider": "youtube", "videoId": "m3DZsBw5bnE"},
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada em coreano no canal oficial do artista; contraste entre amor e separação.",
    "prompts": [
      "Reconheça como as duas vozes se alternam e descreva seu efeito.",
      "Procure padrões interrogativos e de contraste; formule exemplos próprios.",
      "Expresse a ideia central em coreano com palavras suas."
    ]
  },
  {
    "id": "ko-ttmik-podcast",
    "lang": "ko",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1",
      "B2",
      "C1"
    ],
    "title": "Talk To Me In Korean Podcast",
    "source": "Talk To Me In Korean",
    "url": "https://courses.talktomeinkorean.com/podcasts",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Podcast por temas; escolha o segmento avançado para ouvir apenas coreano e o intermediário para explicações bilíngues. O site aponta plataformas de escuta; cursos antigos podem ser pagos.",
    "prompts": [
      "Escolha um tema e escute um segmento de três minutos.",
      "Resuma a explicação e cite duas palavras novas em frases próprias.",
      "Compare sua compreensão nos segmentos bilíngue e em coreano."
    ]
  },
  {
    "id": "cs-radio-peckova",
    "lang": "cs",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Františka Pecková: čeština pro cizince",
    "source": "Radio Prague International",
    "url": "https://cesky.radio.cz/pro-studenty-tvorim-i-podcasty-o-ceskych-dejinach-rika-frantiska-peckova-8828345",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista de 6min44 sobre ensino de tcheco a estrangeiros e história; áudio e artigo na fonte.",
    "prompts": [
      "Identifique a profissão e uma dificuldade mencionada pelos estudantes.",
      "Diferencie a opinião da entrevistada de sua experiência profissional.",
      "Resuma uma estratégia de aprendizagem e relacione à sua rotina."
    ]
  },
  {
    "id": "da-danskiorerne-103",
    "lang": "da",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Dansk i ørerne #103 — Det danske sprog",
    "source": "Dansk i ørerne",
    "url": "https://danskioererne.dk/podcast/103-det-danske-sprog/",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de 18min33 sobre origem e evolução do dinamarquês, falado para estudantes; texto na fonte, materiais extras opcionais.",
    "prompts": [
      "Escute a introdução e identifique qual pergunta será respondida.",
      "Registre dois marcadores temporais que organizam a evolução histórica.",
      "Explique em dinamarquês uma dificuldade sua com a pronúncia."
    ]
  },
  {
    "id": "da-danskiorerne-104",
    "lang": "da",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1",
      "B2"
    ],
    "title": "Dansk i ørerne #104 — Dansk arbejdskultur",
    "source": "Dansk i ørerne",
    "url": "https://danskioererne.dk/podcast/104-dansk-arbejdskultur/",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de 17min05 sobre cultura profissional dinamarquesa, com texto na página original.",
    "prompts": [
      "Identifique dois termos relacionados ao ambiente de trabalho.",
      "Compare um costume descrito com o do seu país, sem generalizar.",
      "Formule três perguntas que faria a um colega de trabalho dinamarquês."
    ]
  },
  {
    "id": "fi-helppoa-80",
    "lang": "fi",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1",
      "B2"
    ],
    "title": "Helppoa suomea 80 — Miksi vain suomalaiset...?",
    "source": "Helppoa suomea (Apple Podcasts)",
    "url": "https://podcasts.apple.com/fi/podcast/jakso-80-miksi-vain-suomalaiset-why-do-only-finns/id1811107069?i=1000803426069",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Áudio de 18 minutos sobre hábitos comuns na Finlândia; link de episódio público, com transcrição indicada na descrição.",
    "prompts": [
      "Selecione um costume discutido e registre o vocabulário de contexto.",
      "Diferencie uma preferência do autor de uma descrição cultural.",
      "Descreva em finlandês um costume do Brasil que você gostaria de apresentar."
    ]
  },
  {
    "id": "hr-hrt-kulturni",
    "lang": "hr",
    "kind": "podcast",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Kulturni kolokvij · entrevistas culturais",
    "source": "Hrvatski radio (HRT)",
    "url": "https://radio.hrt.hr/slusaonica/kulturni-kolokvij",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Programa de entrevistas individuais com artistas e participantes da cena cultural croata; selecione um episódio da página.",
    "prompts": [
      "Identifique o convidado e sua área de atuação pela introdução.",
      "Resuma uma pergunta e a resposta correspondente sem traduzir literalmente.",
      "Compare a opinião do convidado com a sua e justifique em croata."
    ]
  },
  {
    "id": "nl-npo-cultuur-497",
    "lang": "nl",
    "kind": "podcast",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Een uur cultuur #497 — Timo Tembuyser",
    "source": "NPO Radio 1 / VPRO",
    "url": "https://www.nporadio1.nl/podcasts/een-uur-cultuur/149405/497-timo-tembuyser-s04",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista com cantor, compositor e criador teatral; dicas culturais e referências na página.",
    "prompts": [
      "Identifique duas recomendações e quem as apresenta.",
      "Observe como o convidado expressa preferência e opinião.",
      "Recomende uma obra cultural em neerlandês, com razões."
    ]
  },
  {
    "id": "pl-radio-schroniska",
    "lang": "pl",
    "kind": "podcast",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Goście Dwójki — Co kryją wnętrza polskich schronisk górskich?",
    "source": "Polskie Radio",
    "url": "https://www.polskieradio.pl/podcasty/goscie-dwojki/co-kryja-wnetrza-polskich-schronisk-gorskich",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista cultural sobre abrigos de montanha na Polônia, com áudio na página do episódio.",
    "prompts": [
      "Identifique quem apresenta o assunto e a finalidade da entrevista.",
      "Anote termos relacionados a lugares, interiores ou paisagens.",
      "Descreva um lugar semelhante que conhece, em polonês."
    ]
  },
  {
    "id": "pt-rtp-cultura-ana",
    "lang": "pt",
    "kind": "podcast",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "A Cultura — Ana Telles (episódio 9)",
    "source": "RTP Play",
    "url": "https://www.rtp.pt/play/p15509/e894720/a-cultura",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista em português europeu com pianista e responsável universitária de cultura, publicada em 6/12/2025.",
    "prompts": [
      "Identifique a função da entrevistada e o tema abordado.",
      "Registre dois traços de vocabulário ou pronúncia do português europeu.",
      "Escreva um resumo crítico distinguindo falas da entrevistada e interpretação."
    ]
  },
  {
    "id": "ru-max-brasil-378",
    "lang": "ru",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Russian With Max #378 — Наша главная проблема в Бразилии",
    "source": "Russian With Max",
    "url": "https://www.russianwithmax.com/378-our-biggest-problem-in-brazil/",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Relato cotidiano em russo sobre Florianópolis; áudio e amostra da transcrição na página, transcrição completa e extras por assinatura.",
    "prompts": [
      "Identifique onde a família está e qual tipo de problema será narrado.",
      "Organize acontecimentos cronologicamente e ouça novamente os conectores.",
      "Compare uma experiência cotidiana sua usando frases próprias em russo."
    ]
  },
  {
    "id": "ru-max-questions-385",
    "lang": "ru",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2",
      "C1"
    ],
    "title": "Russian With Max #385 — Почему русские кажутся холодными",
    "source": "Russian With Max",
    "url": "https://www.russianwithmax.com/385-why-russians-seem-cold-answering-your-questions/",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Perguntas e respostas sobre comunicação intercultural; áudio público, material complementar pode exigir assinatura.",
    "prompts": [
      "Identifique duas perguntas e como são introduzidas.",
      "Diferencie as experiências pessoais do apresentador de generalizações culturais.",
      "Formule uma comparação respeitosa entre modos de cumprimentar."
    ]
  },
  {
    "id": "sv-veronica-jag-kommer",
    "lang": "sv",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Veronica Maggio — Jag kommer",
    "source": "Veronica Maggio",
    "url": "https://www.youtube.com/watch?v=VjZwz3yxS9I",
    "playback": {"provider": "youtube", "videoId": "VjZwz3yxS9I"},
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe oficial de pop sueco; acompanhe vocabulário cotidiano e ritmo.",
    "prompts": [
      "Observe as palavras que se repetem e como o ritmo afeta a compreensão.",
      "Descreva em sueco a atmosfera das imagens com duas frases próprias.",
      "Compare a interpretação que fez antes e depois da segunda escuta."
    ]
  },
  {
    "id": "sv-yle-vegatoppen",
    "lang": "sv",
    "kind": "audio",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Vegatoppen · rádio musical em sueco da Finlândia",
    "source": "Svenska Yle",
    "url": "https://svenska.yle.fi/vegatoppen",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Programa de rádio dedicado à cena musical finlandesa de expressão sueca; selecione uma entrevista ou comentário na fonte.",
    "prompts": [
      "Identifique o artista e o título apresentados pelo locutor.",
      "Observe vocabulário sobre música, lugares e identidade.",
      "Resuma a apresentação em sueco sem reproduzir a fala."
    ]
  },
  {
    "id": "ja-yonezu-lemon",
    "lang": "ja",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "米津玄師 Kenshi Yonezu — Lemon",
    "source": "Kenshi Yonezu",
    "url": "https://www.youtube.com/watch?v=SX_ViT4Ra7k",
    "playback": {"provider": "youtube", "videoId": "SX_ViT4Ra7k"},
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe oficial em japonês; exploração de vocabulário emocional e imagens poéticas.",
    "prompts": [
      "Escute o refrão e reconheça palavras familiares sem transcrevê-lo.",
      "Descreva uma imagem do videoclipe em japonês.",
      "Produza frases suas explicando a emoção que associou ao som."
    ]
  },
  {
    "id": "zh-jay-rice-field",
    "lang": "zh",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "周杰倫 Jay Chou — 稻香 (Rice Field)",
    "source": "Jay Chou / JVR Music",
    "url": "https://www.youtube.com/watch?v=sHD_z90ZKV0",
    "playback": {"provider": "youtube", "videoId": "sHD_z90ZKV0"},
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe oficial em mandarim de Taiwan; o título emprega caracteres tradicionais. O canto modifica a realização dos tons.",
    "prompts": [
      "Identifique cenas de ambiente rural e formule frases originais em mandarim.",
      "Anote palavras reconhecidas e confirme sua pronúncia falada num dicionário.",
      "Explique o contraste entre imagens e música em duas frases suas."
    ]
  },
  {
    "id": "zh-mandarin-corner-market",
    "lang": "zh",
    "kind": "video",
    "levels": [
      "A2",
      "B1",
      "B2"
    ],
    "title": "A Walk in a Chinese Wet Market",
    "source": "Mandarin Corner",
    "url": "https://mandarincorner.org/a-walk-in-a-chinese-wet-market-with-english-subtitles-3/",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Vídeo de conversação em mandarim num mercado, com legendas; materiais para download e transcrições podem exigir apoio pago.",
    "prompts": [
      "Identifique pelo contexto três produtos à venda.",
      "Observe como se faz uma pergunta ou se responde sobre preços.",
      "Crie um breve diálogo de compra e venda em mandarim."
    ]
  },
  {
    "id": "it-annalisa-mon-amour",
    "lang": "it",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Annalisa — Mon Amour",
    "source": "Annalisa",
    "url": "https://www.youtube.com/watch?v=RzyD08-w-tk",
    "playback": {"provider": "youtube", "videoId": "RzyD08-w-tk"},
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe oficial de pop em italiano; título francês, canto predominantemente em italiano.",
    "prompts": [
      "Tente reconhecer as transições entre trechos e expressões repetidas.",
      "Observe como a performance visual muda a interpretação do som.",
      "Explique em italiano o clima do clipe usando vocabulário próprio."
    ]
  },
  {
    "id": "it-easy-251",
    "lang": "it",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2",
      "C1"
    ],
    "title": "Easy Italian #251 — Quattro domande per metterci in difficoltà",
    "source": "Easy Italian",
    "url": "https://www.easyitalian.fm/251",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa de 30min23 sobre cultura, viagens, livros e gastronomia; áudio público e notas, recursos interativos extras pagos.",
    "prompts": [
      "Escolha uma das perguntas discutidas e reconstrua o assunto.",
      "Anote duas expressões de opinião e formule exemplos próprios.",
      "Responda à mesma pergunta em um áudio curto em italiano."
    ]
  },
  {
    "id": "es-lafourcade-raiz",
    "lang": "es",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Natalia Lafourcade — Hasta la Raíz",
    "source": "Natalia Lafourcade",
    "url": "https://www.youtube.com/watch?v=IKmPci5VXz0",
    "playback": {"provider": "youtube", "videoId": "IKmPci5VXz0"},
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe oficial de pop mexicano em espanhol; linguagem figurada e interpretação musical.",
    "prompts": [
      "Identifique palavras relacionadas a memória e imagens naturais.",
      "Explique com suas palavras uma interpretação possível do título.",
      "Descreva o vídeo em espanhol sem copiar a letra."
    ]
  },
  {
    "id": "es-easy-131r",
    "lang": "es",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1",
      "B2"
    ],
    "title": "Easy Spanish #131r — Miedo a hablar español",
    "source": "Easy Spanish",
    "url": "https://www.easyspanish.fm/131r",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa de 27min57 sobre o receio de falar espanhol, com áudio e notas na página.",
    "prompts": [
      "Identifique uma dificuldade e uma estratégia discutidas.",
      "Observe marcadores de conselho e escreva um exemplo original.",
      "Conte uma situação de aprendizagem que gostaria de enfrentar em espanhol."
    ]
  },
  {
    "id": "de-easy-717",
    "lang": "de",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2",
      "C1"
    ],
    "title": "Easy German #717 — Musikalisches Alter 69",
    "source": "Easy German",
    "url": "https://www.easygerman.org/podcast/episodes/717",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa sobre preferências musicais e tradições de Natal; áudio e notas públicas, transcrição interativa por assinatura.",
    "prompts": [
      "Identifique preferências distintas dos anfitriões.",
      "Anote expressões de comparação e utilize duas em frases originais.",
      "Descreva suas próprias escolhas musicais e uma tradição em alemão."
    ]
  },
  {
    "id": "ro-dimulescu-037",
    "lang": "ro",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Podcastul de limba română #037 — O carte gratuită",
    "source": "Florin Dimulescu (Apple Podcasts)",
    "url": "https://podcasts.apple.com/ro/podcast/037-o-carte-gratuita/id1594389551?i=1000650967176&l=ro",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de sete minutos sobre leitura e a Semana do Livro; o autor indica onde encontrar transcrição.",
    "prompts": [
      "Identifique o assunto e a finalidade do evento mencionado.",
      "Reconheça palavras relacionadas a livros e hábitos de leitura.",
      "Descreva em romeno um livro que recomendaria."
    ]
  },
  {
    "id": "ro-nico-lesson25",
    "lang": "ro",
    "kind": "audio",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Lesson 25 — Diálogos, palavras e frases",
    "source": "Learn Romanian with Nico",
    "url": "https://learnromanianwithnico.com/index.php/lesson-25/",
    "license": "Página pública do criador, emissora ou distribuidor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Página didática com três gravações de diálogos e dois conjuntos de palavras e frases em romeno.",
    "prompts": [
      "Escute o primeiro diálogo e identifique quem fala e sua intenção.",
      "Compare palavras reconhecidas com as gravações de vocabulário.",
      "Crie duas falas originais usando vocabulário ouvido."
    ]
  }
];

// Rodada editorial 2 (2026-12-16): páginas oficiais, catálogos e players nas fontes; disponibilidade regional não testada.
const newMedia20261216Round2=[
  {
    "id": "cs-ct-abrakadabra",
    "lang": "cs",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Abrakadabra — Jitka Molavcová",
    "source": "ČT edu / Česká televize",
    "url": "https://edu.ceskatelevize.cz/video/15274-pisen-abrakadabra",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção tcheca em interpretação vocal e piano, de Josef Kainar e Jiří Pazour. Use o player da televisão pública.",
    "prompts": [
      "Identifique três palavras rimadas ou sons repetidos.",
      "Descreva o clima da canção em duas frases em tcheco."
    ]
  },
  {
    "id": "cs-ct-toulavi-zpevaci",
    "lang": "cs",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Toulaví zpěváci — Jitka Molavcová",
    "source": "ČT edu / Česká televize",
    "url": "https://edu.ceskatelevize.cz/video/15297-pisen-toulavi-zpevaci",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Interpretação da canção de Jiří Suchý e Jiří Šlitr, com Jan Maxián ao piano.",
    "prompts": [
      "Anote palavras que indiquem pessoas, lugares ou movimento.",
      "Conte, com palavras suas, o tema que percebeu."
    ]
  },
  {
    "id": "cs-ct-praha",
    "lang": "cs",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Život v ČR: Hlavní město Praha",
    "source": "ČT edu / Česká televize",
    "url": "https://edu.ceskatelevize.cz/video/13964-zivot-v-cr-hlavni-mesto-praha",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Vídeo de 2:56 preparado para estudantes de tcheco como segunda língua, sobre Praga e mobilidade urbana.",
    "prompts": [
      "Liste três lugares ou meios de transporte que reconhecer.",
      "Explique como chegaria ao centro da sua cidade."
    ]
  },
  {
    "id": "da-grundlovssang-2024",
    "lang": "da",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Der hvor du har hjemme — Grundlovssang 2024",
    "source": "Højskolesangbogen / Højskolerne",
    "url": "https://hojskolesangbogen.dk/nyheder/2024/maj/kvindelig-sangskriverduo-vinder-konkurrence-om-ny-grundlovssang-",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção de Dy Plambeck e Marianne Søgaard sobre democracia e pertencimento. A página oficial inclui a seção de escuta.",
    "prompts": [
      "Separe vocabulário de participação cívica e de vida cotidiana.",
      "Explique o que significa pertencer a um lugar em dinamarquês."
    ]
  },
  {
    "id": "fi-yle-cha-cha-cha",
    "lang": "fi",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Käärijä — Cha Cha Cha (UMK23)",
    "source": "Yle Areena",
    "url": "https://areena.yle.fi/1-64860166",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe finlandês de 3 minutos publicado pela Yle; mistura rap e energia de pista. Disponibilidade pode variar por região.",
    "prompts": [
      "Identifique a mudança de ritmo e expressões coloquiais.",
      "Descreva em finlandês como muda a atmosfera da música."
    ]
  },
  {
    "id": "fi-yle-supisuomea-1",
    "lang": "fi",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Supisuomea 1: Tervetuloa Suomeen",
    "source": "Yle Areena",
    "url": "https://areena.yle.fi/1-1016",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Primeiro episódio de 29 minutos da série para adultos que aprendem finlandês; cumprimentos e conversa em café.",
    "prompts": [
      "Anote duas formas de cumprimentar alguém.",
      "Simule um pedido curto em um café em finlandês."
    ]
  },
  {
    "id": "hr-hrt-notica-truba",
    "lang": "hr",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Notica: Truba",
    "source": "Školski HRT",
    "url": "https://skolski.hrt.hr/emisije/587/truba",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Programa educativo em croata de 15:14 dedicado ao trompete, com explicações e exemplos musicais.",
    "prompts": [
      "Anote termos para instrumentos e suas partes.",
      "Descreva com suas palavras o som do trompete em croata."
    ]
  },
  {
    "id": "hr-hrt-notica-renesansa",
    "lang": "hr",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Notica: Renesansa 2",
    "source": "Školski HRT",
    "url": "https://skolski.hrt.hr/emisije/893/renesansa-2",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de 15 minutos sobre música no Renascimento no programa educativo da televisão croata.",
    "prompts": [
      "Liste palavras referentes a períodos históricos e estilos.",
      "Compare a música apresentada com um gênero atual em croata."
    ]
  },
  {
    "id": "ja-erin-greetings",
    "lang": "ja",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Erin’s Challenge 1: First-meeting Greetings",
    "source": "The Japan Foundation",
    "url": "https://www.erin.jpf.go.jp/en/lesson/01/basic/",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Diálogo filmado de apresentação em sala de aula; vídeo e opções de legenda na página oficial.",
    "prompts": [
      "Apresente-se em japonês em três frases sem copiar o diálogo.",
      "Reconheça o padrão usado para dizer de onde uma pessoa vem."
    ]
  },
  {
    "id": "ja-erin-ordering",
    "lang": "ja",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Erin’s Challenge 8: Ordering — Fast-Food",
    "source": "The Japan Foundation",
    "url": "https://www.erin.jpf.go.jp/en/lesson/08/basic/",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Cena curta em uma loja de donuts; escolha suas próprias palavras para praticar pedidos em japonês.",
    "prompts": [
      "Identifique como a cliente solicita o alimento.",
      "Crie um pedido de dois itens e uma bebida em japonês."
    ]
  },
  {
    "id": "nl-ntr-winkel-sinkel",
    "lang": "nl",
    "kind": "music",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "De winkel van Sinkel",
    "source": "NTR / Schooltv",
    "url": "https://schooltv.nl/video-item/de-winkel-van-sinkel-liedje-uit-koekeloere",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção educativa neerlandesa sobre um comerciante; fonte informa disponibilidade até 31/12/2032 e opção Embed.",
    "prompts": [
      "Anote duas expressões de atendimento ou saudação.",
      "Imagine um diálogo curto entre vendedor e cliente em neerlandês."
    ]
  },
  {
    "id": "nl-ntr-fiets",
    "lang": "nl",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Hoe wordt een fiets gemaakt?",
    "source": "NTR / Schooltv · Het Klokhuis",
    "url": "https://schooltv.nl/video-item/hoe-wordt-een-fiets-gemaakt-van-300-onderdelen",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Vídeo sobre fabricação de bicicletas; fonte informa disponibilidade até 31/12/2032 e opção Embed.",
    "prompts": [
      "Liste três partes da bicicleta e um verbo de fabricação.",
      "Conte em três passos como uma bicicleta é montada."
    ]
  },
  {
    "id": "pl-pr-ale-pieknie",
    "lang": "pl",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Ale pięknie! — kolędy z RCKL i Muzyką Zakorzenioną",
    "source": "Polskie Radio · Dwójka",
    "url": "https://www.polskieradio.pl/8/478/Artykul/3625533,ale-pieknie-koleduj-z-rckl-i-muzyka-zakorzeniona-wideo",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Retransmissão de concerto de canções natalinas tradicionais de seis regiões da Polônia; vídeo na publicação da emissora.",
    "prompts": [
      "Compare a pronúncia e o ritmo de dois grupos do concerto.",
      "Escreva uma breve descrição de uma tradição musical polonesa."
    ]
  },
  {
    "id": "pl-zpe-utwory-stanu-wojennego",
    "lang": "pl",
    "kind": "video",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Utwory stanu wojennego",
    "source": "Zintegrowana Platforma Edukacyjna / Englishsquare.pl",
    "url": "https://zpe.gov.pl/a/film-edukacyjny/Dru5IeGiZ",
    "license": "O vídeo da parte 1 declara CC BY-SA 3.0 e autoria Englishsquare.pl; o catálogo só indexa o link.",
    "licenseClass": "open-license",
    "verifiedAt": "2026-12-16",
    "note": "Vídeo da parte 1 sobre literatura polonesa produzida durante a lei marcial; vocabulário literário e histórico avançado.",
    "prompts": [
      "Anote três conceitos históricos explicados pelo professor.",
      "Resuma em polonês como o contexto histórico aparece nas obras."
    ]
  },
  {
    "id": "pt-rtp-jorge-palma",
    "lang": "pt",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Viva a Música: Jorge Palma",
    "source": "RTP Play · Antena 1",
    "url": "https://www.rtp.pt/play/p274/e511531/viva-a-musica",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Registro de concerto de 39 minutos em português europeu, publicado em 10/12/2020.",
    "prompts": [
      "Anote expressões reconhecidas nas músicas sem copiar letras.",
      "Descreva a interpretação vocal e o instrumental em português."
    ]
  },
  {
    "id": "pt-rtp-helder-moutinho",
    "lang": "pt",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Viva a Música: Hélder Moutinho",
    "source": "RTP Play · Antena 1",
    "url": "https://www.rtp.pt/play/p274/e512868/viva-a-musica",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Concerto de 48 minutos do fadista português, no acervo da Antena 1 de 17/12/2020.",
    "prompts": [
      "Identifique palavras que expressem sentimento ou memória.",
      "Compare a interpretação de uma faixa com outra usando vocabulário próprio."
    ]
  },
  {
    "id": "pt-ebc-rafa-laranja",
    "lang": "pt",
    "kind": "audio",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Nacional no Samba: Rafa Laranja",
    "source": "EBC Rádios · Rádio Nacional",
    "url": "https://radios.ebc.com.br/nacional-no-samba/2022/06/nacional-no-samba-recebe-cantora-rafa-laranja",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista brasileira com a cantora e compositora de Santos e apresentações do seu repertório, de 18/06/2022.",
    "prompts": [
      "Identifique momentos em que a entrevistada fala da trajetória musical.",
      "Faça uma pequena apresentação da artista usando suas próprias palavras."
    ]
  },
  {
    "id": "ro-smiley-acasa",
    "lang": "ro",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Smiley — Acasă",
    "source": "Smiley · canal oficial de artista",
    "url": "https://www.youtube.com/watch?v=3uoXY8HKBlM",
    "playback": {"provider": "youtube", "videoId": "3uoXY8HKBlM"},
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe oficial de pop romeno; título e autoria conferidos no canal do artista. Link externo, sem garantia de incorporação.",
    "prompts": [
      "Identifique vocabulário relacionado a casa e sentimentos.",
      "Explique em romeno o que faz um lugar parecer seu lar."
    ]
  },
  {
    "id": "ro-rrm-jipa-doniga",
    "lang": "ro",
    "kind": "audio",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Interviu cu Diana Jipa și Ștefan Doniga",
    "source": "Radio România Muzical",
    "url": "https://www.romania-muzical.ro/arhiva-articol/titlu/3961241/15/2/2026",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista sobre repertório, gravações e novos projetos dos músicos, em romeno. A publicação contém áudio e texto de apoio.",
    "prompts": [
      "Anote expressões de opinião e referências a projetos musicais.",
      "Resuma em romeno o evento que os entrevistados comentam."
    ]
  },
  {
    "id": "ru-arzamas-gitara",
    "lang": "ru",
    "kind": "video",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Русская семиструнная гитара: лекция-концерт",
    "source": "Arzamas",
    "url": "https://arzamas.academy/materials/1992",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Ivan Juk apresenta a guitarra russa de sete cordas com música, canto e explicação em russo.",
    "prompts": [
      "Liste palavras ligadas às cordas, à execução e à música.",
      "Descreva em russo uma diferença entre a guitarra apresentada e outra que conheça."
    ]
  },
  {
    "id": "sv-ur-lagar-traditioner",
    "lang": "sv",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Nyfiken på Sverige: Lagar och traditioner",
    "source": "UR Play",
    "url": "https://urplay.se/program/206230-nyfiken-pa-sverige-lagar-och-traditioner",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de 8 minutos falado e legendado em sueco, voltado a recém-chegados. Oferta indicada até 31/12/2027.",
    "prompts": [
      "Separe palavras ligadas a costumes de palavras ligadas a leis.",
      "Explique uma tradição do seu país em sueco."
    ]
  },
  {
    "id": "sv-ur-sveriges-historia",
    "lang": "sv",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Nyfiken på Sverige: Sveriges historia",
    "source": "UR Play",
    "url": "https://urplay.se/program/206223-nyfiken-pa-sverige-sveriges-historia",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "História da Suécia em sueco com legendas em sueco; oferta indicada até 31/12/2027.",
    "prompts": [
      "Reconheça três palavras ou marcadores de tempo.",
      "Faça um resumo cronológico breve em sueco."
    ]
  },
  {
    "id": "de-dw-doener",
    "lang": "de",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Deutschlands beliebtestes Streetfood ist: der Döner!",
    "source": "Deutsche Welle · Euromaxx",
    "url": "https://amp.dw.com/de/deutschlands-beliebtestes-streetfood-ist-der-d%C3%B6ner/video-76738362",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de 26 minutos sobre comida de rua, vida e cultura na Europa.",
    "prompts": [
      "Anote vocabulário de comida e ingredientes no segmento sobre o döner.",
      "Explique em alemão por que um prato de rua é popular no seu país."
    ]
  },
  {
    "id": "it-rai-in-cucina",
    "lang": "it",
    "kind": "video",
    "levels": [
      "A2"
    ],
    "title": "Per usare l’italiano: in cucina!",
    "source": "Rai Scuola",
    "url": "https://www.raiscuola.rai.it/italianoperstranieri/articoli/2021/06/Per-usare-litaliano-bf90d582-6ced-4334-a08e-027a8957c2f1.html",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Vídeo da unidade A2 do curso de italiano para estrangeiros, com tema de cozinha.",
    "prompts": [
      "Anote verbos e nomes de utensílios que entendeu.",
      "Explique como preparar uma receita simples em italiano."
    ]
  },
  {
    "id": "zh-au-survive-thrive",
    "lang": "zh",
    "kind": "video",
    "levels": [
      "A1",
      "A2",
      "B1"
    ],
    "title": "真理華語 Survive & Thrive — 生活華語影片",
    "source": "真理大學華語文中心 · Aletheia University",
    "url": "https://clc.au.edu.tw/p/16-1086-118156.php?Lang=zh-tw",
    "license": "Página oficial de acesso público; sem licença de reuso identificada. Apenas link externo.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Série gratuita de vídeos de mandarim de Taiwan, indicada pela universidade, com situações de transporte, compras e vida no campus. A página liga ao canal.",
    "prompts": [
      "Escolha um vídeo com situação de interesse e reconheça cinco palavras em mandarim.",
      "Crie um diálogo curto no contexto apresentado, usando palavras próprias."
    ]
  }
];

// Rodada 3: oEmbed oficial confirmou ID, título, canal e iframe; Commons forneceu os arquivos e licenças.
// Reproduzidos somente na fonte, nunca armazenados pelo app. Níveis são sugestões editoriais.
const newMedia20261216Round3=[
  {
    "id": "cs-chinaski-tabacek",
    "lang": "cs",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Chinaski - Tabacek",
    "source": "ChinaskiVEVO",
    "url": "https://www.youtube.com/watch?v=_nKNpSgEyMM",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock tcheco; escute a pronúncia em ritmo musical.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "_nKNpSgEyMM"
    }
  },
  {
    "id": "cs-krystof-cesta",
    "lang": "cs",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Kryštof - Cesta ft. Tomáš Klus",
    "source": "KrystofVEVO",
    "url": "https://www.youtube.com/watch?v=_spfCq_FAFE",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Dueto pop-rock; compare as vozes e identifique expressões recorrentes.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "_spfCq_FAFE"
    }
  },
  {
    "id": "da-rasmus-natteravn",
    "lang": "da",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Rasmus Seebach - Natteravn",
    "source": "RasmusSeebachVEVO",
    "url": "https://www.youtube.com/watch?v=EoJVi5J4qJc",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop dinamarquês; compare a pronúncia cantada com a falada.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "EoJVi5J4qJc"
    }
  },
  {
    "id": "fi-haloo-maailman",
    "lang": "fi",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Haloo Helsinki! - Maailman Toisella Puolen",
    "source": "HalooHelsinkiVEVO",
    "url": "https://www.youtube.com/watch?v=sS6Ta6SrTHs",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock finlandês; observe palavras que se repetem.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "sS6Ta6SrTHs"
    }
  },
  {
    "id": "hr-parni-valjak-mirise",
    "lang": "hr",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Parni valjak - Sve jos miriše na nju",
    "source": "Croatia Records",
    "url": "https://www.youtube.com/watch?v=coEMbzlkzV4",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada rock croata; observe como a interpretação transmite emoção.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "coEMbzlkzV4"
    }
  },
  {
    "id": "nl-suzan-freek-avon",
    "lang": "nl",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Suzan & Freek - Als Het Avond Is (Officiële Video)",
    "source": "SuzanenFreekVEVO",
    "url": "https://www.youtube.com/watch?v=nBmhCIW7KCA",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Dueto pop neerlandês; compare as duas vozes.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "nBmhCIW7KCA"
    }
  },
  {
    "id": "pl-dawid-malomiast",
    "lang": "pl",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Dawid Podsiadlo - Małomiasteczkowy",
    "source": "DawidPodsiadloVEVO",
    "url": "https://www.youtube.com/watch?v=X2XWBcd5jn0",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop polonês; identifique a atmosfera e vocabulário familiar.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "X2XWBcd5jn0"
    }
  },
  {
    "id": "pt-marisa-ainda-bem",
    "lang": "pt",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "\"Ainda Bem\"  Marisa Monte - Clipe Oficial",
    "source": "MARISAMONTE",
    "url": "https://www.youtube.com/watch?v=t7M89YJAPhM",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "MPB brasileira; escute o ritmo e a articulação dos sons.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "t7M89YJAPhM"
    }
  },
  {
    "id": "pt-deolinda-parva",
    "lang": "pt",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "\"Parva que Sou\" - Deolinda no Coliseu dos Recreios 2011",
    "source": "Deolinda Lisboa",
    "url": "https://www.youtube.com/watch?v=kGS7vAliIjI",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção ao vivo de Portugal; reflita sobre o tema geracional e o público.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "kGS7vAliIjI"
    }
  },
  {
    "id": "ru-mumiy-vladivostok",
    "lang": "ru",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Мумий Тролль - Владивосток 2000",
    "source": "Мумий Тролль (Mumiy Troll)",
    "url": "https://www.youtube.com/watch?v=nj5nuYYrZvg",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rock russo; observe a dicção e as referências a lugares.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "nj5nuYYrZvg"
    }
  },
  {
    "id": "de-lea-leiser",
    "lang": "de",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "LEA - Leiser (Pseudo Video)",
    "source": "LeaVEVO",
    "url": "https://www.youtube.com/watch?v=rnzIN9H_G10",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop alemão; identifique os sons e as palavras reconhecíveis.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "rnzIN9H_G10"
    }
  },
  {
    "id": "de-easy-german-berlin",
    "lang": "de",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "When Does Berlin Feel Like Home ? | Easy German 652",
    "source": "Easy German",
    "url": "https://www.youtube.com/watch?v=b0C_BOXmKt4",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas de rua: o que faz Berlim parecer um lar?",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "b0C_BOXmKt4"
    }
  },
  {
    "id": "hr-easy-basic-phrases",
    "lang": "hr",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Easy Croatian 1 - Basic Phrases",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=0wqS5RelbtA",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Frases comuns em croata; pratique apresentações e cumprimentos.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "0wqS5RelbtA"
    }
  },
  {
    "id": "hr-easy-happiness",
    "lang": "hr",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Easy Croatian 19 - What makes you happy?",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=tFjol6P_SYQ",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas: o que faz as pessoas felizes?",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "tFjol6P_SYQ"
    }
  },
  {
    "id": "ru-easy-introduction",
    "lang": "ru",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Introduce Yourself in Russian | Super Easy Russian 28",
    "source": "Easy Russian",
    "url": "https://www.youtube.com/watch?v=3rcBCMlVxSc",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Apresentação pessoal em russo; pratique respostas curtas.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "3rcBCMlVxSc"
    }
  },
  {
    "id": "ro-easy-favourite-place",
    "lang": "ro",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Your favourite place in Romania | Easy Romanian 1",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=yhFsqUx2T-g",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre lugares preferidos da Romênia.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "yhFsqUx2T-g"
    }
  },
  {
    "id": "pl-easy-living-poland",
    "lang": "pl",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Can You Live In Poland without Polish? | Easy Polish 233",
    "source": "Easy Polish",
    "url": "https://www.youtube.com/watch?v=elqpH1oVvzo",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre viver na Polônia sem dominar o idioma.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "elqpH1oVvzo"
    }
  },
  {
    "id": "pt-easy-questions",
    "lang": "pt",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "50+ Everyday Portuguese Questions (and How Brazilians Answer Them)",
    "source": "Easy Portuguese",
    "url": "https://www.youtube.com/watch?v=kdexvG5Pne0",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Perguntas do cotidiano e respostas de brasileiros.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "kdexvG5Pne0"
    }
  },
  {
    "id": "ja-shun-interviews",
    "lang": "ja",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "【N5-N3】Easy Japanese street interview / Easy Japanese immersion",
    "source": "Japanese with Shun",
    "url": "https://www.youtube.com/watch?v=JTausXr-hMg",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista em japonês para prática de imersão e escuta.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "JTausXr-hMg"
    }
  },
  {
    "id": "fi-first-day",
    "lang": "fi",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "First Day in Finland – Easy Finnish Conversation & Listening Practice for Beginners (A2 - subtitles)",
    "source": "Daily Finnish",
    "url": "https://www.youtube.com/watch?v=3DvxBATpolI",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Diálogo didático sobre o primeiro dia na Finlândia.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "3DvxBATpolI"
    }
  },
  {
    "id": "da-easy-typical",
    "lang": "da",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What's typical Danish? | Easy Danish 1",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=3gSX30XOHmQ",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre características da cultura dinamarquesa.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "3gSX30XOHmQ"
    }
  },
  {
    "id": "cs-prague-walk",
    "lang": "cs",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Walking through Prague Center (in Slow Czech) | Super Easy Czech 59",
    "source": "Easy Czech",
    "url": "https://www.youtube.com/watch?v=9-4SJ_1Ypv0",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Passeio pelo centro de Praga em tcheco mais lento.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "9-4SJ_1Ypv0"
    }
  },
  {
    "id": "nl-easy-visitor",
    "lang": "nl",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Useful Questions To Know When Visiting the Netherlands | Super Easy Dutch 15",
    "source": "Easy Dutch",
    "url": "https://www.youtube.com/watch?v=bnz00l3r2Hw",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Perguntas úteis para visitar os Países Baixos.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "bnz00l3r2Hw"
    }
  },
  {
    "id": "it-easy-slow-conversation",
    "lang": "it",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "10 Minute Conversation in Slow Italian | Super Easy Italian 52",
    "source": "Easy Italian",
    "url": "https://www.youtube.com/watch?v=-TMHzkcCjSw",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa lenta em italiano, para escuta intensiva.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "-TMHzkcCjSw"
    }
  },
  {
    "id": "zh-mandarin-hq-jobs",
    "lang": "zh",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Chinese Street Interviews: \"What's your job?\" I Easy Mandarin I Learn Mandarin from the streets",
    "source": "Chinese with Mandarin HQ",
    "url": "https://www.youtube.com/watch?v=FBI_AcFxn2g",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas em mandarim sobre profissões.",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "FBI_AcFxn2g"
    }
  },
  {
    "id": "ru-kino-zvezda",
    "lang": "ru",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Звезда по имени Солнце",
    "source": "Kino - Topic",
    "url": "https://www.youtube.com/watch?v=Z4jQ4hZfk00",
    "license": "Link ao player publicado pelo canal; incorporação indicada pelo oEmbed. Sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rock de Kino, gravação publicada no canal do artista distribuído pelo YouTube.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "Z4jQ4hZfk00"
    }
  },
  {
    "id": "da-commons-danmark",
    "lang": "da",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "I Danmark er jeg født",
    "source": "Erik Damskier / Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:I_Danmark_er_jeg_f%C3%B8dt_1.ogg",
    "license": "CC BY-SA 3.0",
    "licenseClass": "open-license",
    "verifiedAt": "2026-12-16",
    "note": "Canção dinamarquesa interpretada por Erik Damskier (1 min).",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/de/I_Danmark_er_jeg_f%C3%B8dt_1.ogg",
      "format": "audio"
    }
  },
  {
    "id": "da-commons-rose",
    "lang": "da",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "En rose så jeg skyde",
    "source": "Erik Damskier / Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:En_rose_s%C3%A5_jeg_skyde.ogg",
    "license": "CC BY-SA 3.0",
    "licenseClass": "open-license",
    "verifiedAt": "2026-12-16",
    "note": "Canção tradicional interpretada por Erik Damskier (41 s).",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b3/En_rose_s%C3%A5_jeg_skyde.ogg",
      "format": "audio"
    }
  },
  {
    "id": "fi-commons-jaakar",
    "lang": "fi",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Sikermä laulunäytelmästä Jääkärin morsian",
    "source": "Ture Ara, coro e orquestra / Raita, Biblioteca Nacional da Finlândia",
    "url": "https://commons.wikimedia.org/wiki/File:HMVX3127_01.mp3.ogg",
    "license": "Domínio público indicado pelo acervo Raita; observe a legislação local.",
    "licenseClass": "public-domain",
    "verifiedAt": "2026-12-16",
    "note": "Gravação finlandesa de 1929; repertório de teatro musical, de Sam Sihvo.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e5/HMVX3127_01.mp3.ogg",
      "format": "audio"
    }
  },
  {
    "id": "fi-commons-suomen",
    "lang": "fi",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Suomen laulu",
    "source": "Suomen Laulu, regência de Heikki Klemetti / Raita",
    "url": "https://commons.wikimedia.org/wiki/File:RAI-OdeonA228021_02.ogg",
    "license": "Domínio público indicado pelo acervo Raita; observe a legislação local.",
    "licenseClass": "public-domain",
    "verifiedAt": "2026-12-16",
    "note": "Gravação coral finlandesa de 1929.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/b/b3/RAI-OdeonA228021_02.ogg",
      "format": "audio"
    }
  },
  {
    "id": "nl-commons-wilhelmus",
    "lang": "nl",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Wilhelmus — ensaio coral",
    "source": "Wikimedia Commons / Wilhelmus~commonswiki",
    "url": "https://commons.wikimedia.org/wiki/File:Wilhelmus_koor.oga",
    "license": "Domínio público declarado na página do arquivo; observe a legislação local.",
    "licenseClass": "public-domain",
    "verifiedAt": "2026-12-16",
    "note": "Ensaio coral do hino neerlandês; vocabulário histórico (2 min).",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Wilhelmus_koor.oga",
      "format": "audio"
    }
  },
  {
    "id": "ru-commons-nochevala",
    "lang": "ru",
    "kind": "music",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Ночевала тучка золотая",
    "source": "M. G. Tsybushchenko, N. A. Rostovsky, V. R. Petrov / Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Nochevala_tuchka_zolotaya.ogg",
    "license": "Domínio público indicado na página do arquivo; observe a legislação local.",
    "licenseClass": "public-domain",
    "verifiedAt": "2026-12-16",
    "note": "Romance vocal histórico (antes de 1912), poema de Lermontov e música de Dargomyzhsky.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando apenas o título.",
      "Durante a escuta, reconheça palavras familiares e identifique a emoção expressa.",
      "Descreva o tema e a interpretação em duas frases suas, sem copiar a letra."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Nochevala_tuchka_zolotaya.ogg",
      "format": "audio"
    }
  },
  {
    "id": "pl-commons-dok",
    "lang": "pl",
    "kind": "audio",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Dok pływający — Wikipédia falada",
    "source": "Equadus / Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Spoken_Wikipedia_-_Polish_-_Dok_p%C5%82ywaj%C4%85cy.ogg",
    "license": "CC BY-SA 3.0",
    "licenseClass": "open-license",
    "verifiedAt": "2026-12-16",
    "note": "Leitura em polonês sobre doca flutuante; pratique vocabulário técnico (1 min 24 s).",
    "prompts": [
      "Antes de ouvir, leia o título e imagine três palavras relacionadas ao assunto.",
      "Ouça uma vez para reconhecer o tema e depois anote palavras que entendeu.",
      "Explique o que ouviu em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Spoken_Wikipedia_-_Polish_-_Dok_p%C5%82ywaj%C4%85cy.ogg",
      "format": "audio"
    }
  },
  {
    "id": "de-commons-gereon",
    "lang": "de",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Wikitongues — Gereon falando alemão",
    "source": "Bogreudell / Wikitongues",
    "url": "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Gereon_speaking_German.webm",
    "license": "CC BY-SA 4.0",
    "licenseClass": "open-license",
    "verifiedAt": "2026-12-16",
    "note": "Documentação linguística, fala espontânea em alemão (2 min 10 s).",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/2/20/WIKITONGUES-_Gereon_speaking_German.webm",
      "format": "video"
    }
  },
  {
    "id": "nl-commons-john",
    "lang": "nl",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Wikitongues — John falando neerlandês",
    "source": "Wikitongues Inc.",
    "url": "https://commons.wikimedia.org/wiki/File:John_speaking_Dutch.webm",
    "license": "CC BY-SA 4.0",
    "licenseClass": "open-license",
    "verifiedAt": "2026-12-16",
    "note": "Amostra breve de fala em neerlandês (23 s).",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/4/4b/John_speaking_Dutch.webm",
      "format": "video"
    }
  },
  {
    "id": "pl-commons-marta",
    "lang": "pl",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Wikitongues — Marta falando polonês",
    "source": "Wikitongues / Marta Sawicka",
    "url": "https://commons.wikimedia.org/wiki/File:WIKITONGUES-_Marta_speaking_Polish.webm",
    "license": "CC BY-SA 4.0",
    "licenseClass": "open-license",
    "verifiedAt": "2026-12-16",
    "note": "Amostra de fala em polonês (2 min 7 s).",
    "prompts": [
      "Antes de assistir, prepare três perguntas relacionadas ao assunto.",
      "Na primeira escuta, identifique os participantes e o tema central.",
      "Reconte uma ideia no idioma-alvo e formule uma pergunta complementar."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/1/1b/WIKITONGUES-_Marta_speaking_Polish.webm",
      "format": "video"
    }
  },
  {
    "id": "zh-commons-wu",
    "lang": "zh",
    "kind": "audio",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "吳宗憲 — Wikipédia falada",
    "source": "Edctw / Wikimedia Commons",
    "url": "https://commons.wikimedia.org/wiki/File:Zh-%E5%90%B3%E5%AE%97%E6%86%B2.ogg",
    "license": "CC BY-SA 3.0",
    "licenseClass": "open-license",
    "verifiedAt": "2026-12-16",
    "note": "Leitura em mandarim sobre apresentador taiwanês, registro de 2006.",
    "prompts": [
      "Antes de ouvir, leia o título e imagine três palavras relacionadas ao assunto.",
      "Ouça uma vez para reconhecer o tema e depois anote palavras que entendeu.",
      "Explique o que ouviu em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "wikimedia",
      "url": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Zh-%E5%90%B3%E5%AE%97%E6%86%B2.ogg",
      "format": "audio"
    }
  }
];

// Rodada 4: oEmbed confirma os metadados de vídeos e podcasts no YouTube.
// Players Fireside e Podbean foram encontrados nas páginas dos episódios e retornaram HTTP 200.
// As gravações permanecem nos provedores; os níveis são estimativas pedagógicas.
const newMedia20261216Round4=[
  {
    "id": "es-mon-laferte-querer",
    "lang": "es",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Mon Laferte - Tu Falta De Querer",
    "source": "MonLaferteVEVO",
    "url": "https://www.youtube.com/watch?v=WT-VE9OyAJk",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada pop-rock de artista chilena; observe a articulação e a interpretação emocional.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "WT-VE9OyAJk"
    }
  },
  {
    "id": "es-shakira-antologia",
    "lang": "es",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Shakira - Antología (Official Live Video)",
    "source": "shakiraVEVO",
    "url": "https://www.youtube.com/watch?v=pWgVRK_Ggww",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Apresentação ao vivo de balada da cantora colombiana; acompanhe a voz e o ritmo.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "pWgVRK_Ggww"
    }
  },
  {
    "id": "es-juanes-pido",
    "lang": "es",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Juanes - A Dios Le Pido",
    "source": "JuanesVEVO",
    "url": "https://www.youtube.com/watch?v=kMIaYXxLnUA",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock colombiano; observe expressões de desejo e a repetição.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "kMIaYXxLnUA"
    }
  },
  {
    "id": "es-drexler-transforma",
    "lang": "es",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Jorge Drexler - Todo se transforma (video clip)",
    "source": "Jorge Drexler",
    "url": "https://www.youtube.com/watch?v=QfhEKpFiepM",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção do artista uruguaio; observe a relação entre as ideias expressas.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "QfhEKpFiepM"
    }
  },
  {
    "id": "es-easy-barcelona-leisure",
    "lang": "es",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "How Do Barcelona Locals Spend their Free Time? | Easy Spanish 375",
    "source": "Easy Spanish",
    "url": "https://www.youtube.com/watch?v=2WGnDrVPG8A",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas em Barcelona sobre atividades de lazer; compare as respostas.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "2WGnDrVPG8A"
    }
  },
  {
    "id": "es-easy-mexican-breakfast",
    "lang": "es",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What Do Mexicans Have for Breakfast? | Easy Spanish 383",
    "source": "Easy Spanish",
    "url": "https://www.youtube.com/watch?v=LyjV6FSRcgQ",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas em espanhol do México sobre café da manhã e hábitos alimentares.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "LyjV6FSRcgQ"
    }
  },
  {
    "id": "it-pausini-solitudine",
    "lang": "it",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Laura Pausini - La Solitudine (Official Video)",
    "source": "laurapausinitv",
    "url": "https://www.youtube.com/watch?v=FpOEN93LX-E",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada pop italiana; identifique as emoções e palavras familiares.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "FpOEN93LX-E"
    }
  },
  {
    "id": "it-eros-bella-cosa",
    "lang": "it",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Eros Ramazzotti - Più Bella Cosa (Official Video)",
    "source": "ErosRamazzottiVEVO",
    "url": "https://www.youtube.com/watch?v=eTOKcxIujgE",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop italiano; compare a dicção nos trechos mais lentos e mais rápidos.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "eTOKcxIujgE"
    }
  },
  {
    "id": "it-elisa-luce",
    "lang": "it",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Elisa - Luce (Tramonti a Nord Est)",
    "source": "ElisaVEVO",
    "url": "https://www.youtube.com/watch?v=tPwqOWK6EFw",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção pop italiana; observe imagens sugeridas pela voz e pelo videoclipe.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "tPwqOWK6EFw"
    }
  },
  {
    "id": "it-easy-how-to-eat",
    "lang": "it",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "How to Eat Like an Italian in Italy | Easy Italian 260",
    "source": "Easy Italian",
    "url": "https://www.youtube.com/watch?v=GMESW_LNHTI",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre costumes à mesa e alimentação na Itália.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "GMESW_LNHTI"
    }
  },
  {
    "id": "it-easy-slow-everyday",
    "lang": "it",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "An Everyday Conversation in Slow Italian | Super Easy Italian 63",
    "source": "Easy Italian",
    "url": "https://www.youtube.com/watch?v=DtkPriOj59U",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Diálogo em ritmo reduzido; preste atenção às perguntas e aos conectores.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "DtkPriOj59U"
    }
  },
  {
    "id": "ja-spitz-cherry",
    "lang": "ja",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "スピッツ / チェリー",
    "source": "spitzclips",
    "url": "https://www.youtube.com/watch?v=Eze6-eHmtJg",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe de pop-rock japonês; identifique sons e palavras reconhecíveis.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "Eze6-eHmtJg"
    }
  },
  {
    "id": "ja-aimer-kataomoi",
    "lang": "ja",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Aimer 『カタオモイ』MUSIC VIDEO（FULL ver.）",
    "source": "Aimer Official YouTube Channel",
    "url": "https://www.youtube.com/watch?v=kxs9Su_mbpU",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada japonesa; escute diferenças de ritmo e de intensidade.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "kxs9Su_mbpU"
    }
  },
  {
    "id": "ja-utada-first-love",
    "lang": "ja",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "宇多田ヒカル - First Love",
    "source": "HikaruUtadaVEVO",
    "url": "https://www.youtube.com/watch?v=o1sUaVJUeB0",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada pop com predomínio do japonês e algumas expressões em inglês.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "o1sUaVJUeB0"
    }
  },
  {
    "id": "ja-yoasobi-gunjo",
    "lang": "ja",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "YOASOBI「群青」Official Music Video",
    "source": "YOASOBI",
    "url": "https://www.youtube.com/watch?v=Y4nEEZwckuU",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop japonês com ritmo mais rápido; faça uma segunda escuta focada na dicção.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "Y4nEEZwckuU"
    }
  },
  {
    "id": "ja-shun-podcast-intro",
    "lang": "ja",
    "kind": "podcast",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Japanese Podcast for beginners / Ep1 Self-introduction (Genki 1 level)",
    "source": "Japanese with Shun",
    "url": "https://www.youtube.com/watch?v=OlZx_o60qAs",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Podcast de autoapresentação, vocabulário inicial e estruturas simples.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "OlZx_o60qAs"
    }
  },
  {
    "id": "ja-shun-podcast-routine",
    "lang": "ja",
    "kind": "podcast",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Japanese Podcast for beginners / Ep3 Daily routine (Genki 1 level)",
    "source": "Japanese with Shun",
    "url": "https://www.youtube.com/watch?v=OeQzO5g4Y1o",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Podcast para iniciantes sobre rotina diária; observe expressões de tempo.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "OeQzO5g4Y1o"
    }
  },
  {
    "id": "ja-teppei-podcast-genki",
    "lang": "ja",
    "kind": "podcast",
    "levels": [
      "A1"
    ],
    "title": "Japanese podcast for beginners (Nihongo con Teppei)#1『元気ですか？について！』",
    "source": "Teppei",
    "url": "https://www.youtube.com/watch?v=drTGtJEvRCA",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Podcast curto sobre o cumprimento 元気ですか; pratique uma resposta própria.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "drTGtJEvRCA"
    }
  },
  {
    "id": "sv-hakan-goteborg",
    "lang": "sv",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Håkan Hellström - Känn ingen sorg för mig Göteborg (Official Video)",
    "source": "Håkan Hellström",
    "url": "https://www.youtube.com/watch?v=-fusSPk4j0k",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock de Gotemburgo; ouça a pronúncia cantada de um artista sueco.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "-fusSPk4j0k"
    }
  },
  {
    "id": "sv-veronica-valkommen",
    "lang": "sv",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Veronica Maggio — Välkommen in",
    "source": "Veronica Maggio - Topic",
    "url": "https://www.youtube.com/watch?v=tGvFj5xETc0",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Gravação pop em sueco distribuída pelo canal do artista; observe o ritmo da fala cantada.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "tGvFj5xETc0"
    }
  },
  {
    "id": "sv-laleh-goliat",
    "lang": "sv",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "LALEH - Goliat (Lyric video with fans)",
    "source": "Laleh",
    "url": "https://www.youtube.com/watch?v=2z4WvIxT4w8",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop em sueco com participação de fãs no vídeo; identifique a atmosfera da música.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "2z4WvIxT4w8"
    }
  },
  {
    "id": "sv-kent-andetag",
    "lang": "sv",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Kent — Utan dina andetag",
    "source": "Kent - Topic",
    "url": "https://www.youtube.com/watch?v=vyVoE0k1vvs",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada rock em sueco publicada no canal de catálogo do grupo.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "vyVoE0k1vvs"
    }
  },
  {
    "id": "sv-easy-typical",
    "lang": "sv",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Easy Swedish 1 - Typical Swedish",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=avoKDIEyJ6M",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre costumes e percepções da cultura sueca.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "avoKDIEyJ6M"
    }
  },
  {
    "id": "ko-iu-love-wins",
    "lang": "ko",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "IU 'Love wins all' MV",
    "source": "이지금 [IU Official]",
    "url": "https://www.youtube.com/watch?v=JleoAppaxi0",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada pop coreana; observe a intensidade da interpretação audiovisual.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "JleoAppaxi0"
    }
  },
  {
    "id": "ko-akmu-200",
    "lang": "ko",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Akdong Musician(AKMU) - 200% M/V",
    "source": "AKMU",
    "url": "https://www.youtube.com/watch?v=0Oi8jDMvd_w",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop coreano; compare as duas vozes e os ritmos do clipe.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "0Oi8jDMvd_w"
    }
  },
  {
    "id": "ko-bts-spring-day",
    "lang": "ko",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "BTS (방탄소년단) '봄날 (Spring Day)' Official MV",
    "source": "HYBE LABELS",
    "url": "https://www.youtube.com/watch?v=xEeFrLSkMm8",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop coreano; identifique palavras familiares e o clima da interpretação.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "xEeFrLSkMm8"
    }
  },
  {
    "id": "ko-leemujin-traffic",
    "lang": "ko",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "[MV] Lee Mujin(이무진) _ Traffic light(신호등)",
    "source": "1theK (원더케이)",
    "url": "https://www.youtube.com/watch?v=SK6Sm2Ki9tI",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop coreano com metáfora do semáforo; compare o ritmo e as pausas.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "SK6Sm2Ki9tI"
    }
  },
  {
    "id": "ko-easy-travel",
    "lang": "ko",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "15 must-know expressions when travelling in Korea | Super Easy Korean 21",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=in3QD4BzUB4",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Expressões para viajar pela Coreia; faça pausas para praticar a pronúncia.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "in3QD4BzUB4"
    }
  },
  {
    "id": "ko-sejong-conversation3",
    "lang": "ko",
    "kind": "video",
    "levels": [
      "B1"
    ],
    "title": "Sejong Korean Conversation 3 (Ch.1 도입)_Kor",
    "source": "King Sejong Institute Foundation",
    "url": "https://www.youtube.com/watch?v=pCQDvPgAkwo",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Abertura do capítulo 1 da série Sejong Korean Conversation 3, em coreano.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "pCQDvPgAkwo"
    }
  },
  {
    "id": "ro-voltaj-capat",
    "lang": "ro",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Voltaj - De la capat (Official Video)",
    "source": "VOLTAJ",
    "url": "https://www.youtube.com/watch?v=uZF8jCgUQFI",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção pop-rock em romeno; escute a articulação e descreva o clipe.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "uZF8jCgUQFI"
    }
  },
  {
    "id": "ro-andra-bine",
    "lang": "ro",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Andra - Inevitabil Va Fi Bine (Official Video)",
    "source": "Andra",
    "url": "https://www.youtube.com/watch?v=t5lBs6kePCA",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop romeno; observe a repetição e as emoções transmitidas.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "t5lBs6kePCA"
    }
  },
  {
    "id": "ro-easy-freedom",
    "lang": "ro",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "What Romanians think about freedom | Easy Romanian 4",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=OLn5uO5v3-I",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas com romenos sobre o significado de liberdade. Compare os pontos de vista.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "OLn5uO5v3-I"
    }
  },
  {
    "id": "zh-mayday-stubborn",
    "lang": "zh",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Mayday — 倔強",
    "source": "Mayday - Topic",
    "url": "https://www.youtube.com/watch?v=wUbvxhrDj_M",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rock em mandarim de banda taiwanesa; gravação do catálogo oficial no YouTube.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "wUbvxhrDj_M"
    }
  },
  {
    "id": "zh-mayday-cangjie",
    "lang": "zh",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Mayday五月天【倉頡】MV官方完整版",
    "source": "相信音樂BinMusic",
    "url": "https://www.youtube.com/watch?v=hiKYufVEUtI",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Videoclipe de rock da banda taiwanesa publicado pela gravadora.",
    "prompts": [
      "Antes de ouvir, imagine o tema usando o título e o que você conhece do idioma.",
      "Durante a escuta, reconheça palavras e diferenças de ritmo; não copie a letra.",
      "Descreva a interpretação e a mensagem percebida em duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "hiKYufVEUtI"
    }
  },
  {
    "id": "zh-easy-taiwan-student",
    "lang": "zh",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Student life in Taiwan | Easy Taiwanese Mandarin 11",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=6zOOpl3vuKo",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas em mandarim de Taiwan sobre a vida estudantil.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "6zOOpl3vuKo"
    }
  },
  {
    "id": "de-easy-everyday-food",
    "lang": "de",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What Do Germans Eat Everyday? | Easy German 635",
    "source": "Easy German",
    "url": "https://www.youtube.com/watch?v=VNPOLfs-iv0",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre o que os alemães comem no dia a dia.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "VNPOLfs-iv0"
    }
  },
  {
    "id": "zh-abby-convenience",
    "lang": "zh",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Convenience Store Culture in Taiwan - intermediate Chinese Podcast - Chinese & English Subtitles",
    "source": "Talk Taiwanese Mandarin With Abby",
    "url": "https://www.youtube.com/watch?v=Z6OeYmWRe6E",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Podcast em mandarim de Taiwan sobre a cultura das lojas de conveniência.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "Z6OeYmWRe6E"
    }
  },
  {
    "id": "zh-abby-market",
    "lang": "zh",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Traditional Market in Taiwan - Intermediate Chinese Podcast - HSK4 HSK5",
    "source": "Talk Taiwanese Mandarin With Abby",
    "url": "https://www.youtube.com/watch?v=4IMvJJOkT00",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Podcast em mandarim de Taiwan sobre compras em feira tradicional.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "4IMvJJOkT00"
    }
  },
  {
    "id": "sv-linguist-teacher",
    "lang": "sv",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Från ny i Sverige till lärare i svenska! Samtal B1-B2",
    "source": "Swedish Linguist",
    "url": "https://www.youtube.com/watch?v=IPaYF59M8A0",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa com alguém que passou de recém-chegado na Suécia a professor de sueco.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "IPaYF59M8A0"
    }
  },
  {
    "id": "sv-easy-phrases",
    "lang": "sv",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Useful everyday phrases - Super Easy Swedish 1",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=8HRwbnVcN-o",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Frases úteis do cotidiano em sueco; pratique em voz alta após ouvir.",
    "prompts": [
      "Faça uma previsão do assunto com base no título antes de assistir.",
      "Identifique os participantes, expressões familiares e uma informação que chamou sua atenção.",
      "Reconte uma ideia no idioma-alvo usando palavras próprias e formule uma pergunta."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "8HRwbnVcN-o"
    }
  },
  {
    "id": "ko-allthings-learning",
    "lang": "ko",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "SUB)이 대만인은 어떻게 꾸준히 한국어를 연습했을까? 🇰🇷🎙️Korean Podcast for Intermediate",
    "source": "All Things Korean Podcast",
    "url": "https://www.youtube.com/watch?v=LEKmQF8QZGk",
    "license": "Player oficial ou publicado pelo canal indicado no oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa em coreano com convidado de Taiwan sobre como manteve a prática do idioma.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "LEKmQF8QZGk"
    }
  },
  {
    "id": "es-podcast-easy-28",
    "lang": "es",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Easy Spanish #28 — Choques culturales en México",
    "source": "Easy Spanish",
    "url": "https://www.easyspanish.fm/28",
    "license": "Áudio público; página do episódio oferece player incorporável oficial. Transcrições interativas e extras podem exigir assinatura.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa sobre contrastes culturais em México: hábitos, sotaque e cotidiano (22 min).",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "fireside",
      "episodeId": "6GOBTOTs"
    }
  },
  {
    "id": "es-podcast-easy-269",
    "lang": "es",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Easy Spanish #269 — Cuenta la leyenda",
    "source": "Easy Spanish",
    "url": "https://www.easyspanish.fm/269",
    "license": "Áudio público; página do episódio oferece player incorporável oficial. Transcrições interativas e extras podem exigir assinatura.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Narrativas de tradição oral de México e Colômbia (21 min).",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "fireside",
      "episodeId": "71B7D3Qx"
    }
  },
  {
    "id": "it-podcast-easy-250",
    "lang": "it",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Easy Italian #250 — Un napoletano a Bologna",
    "source": "Easy Italian",
    "url": "https://www.easyitalian.fm/250",
    "license": "Áudio público; página do episódio oferece player incorporável oficial. Transcrições interativas e extras podem exigir assinatura.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Viagem a Bolonha, tradições culinárias regionais e conversa sobre cotidiano (27 min).",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "fireside",
      "episodeId": "Z7wPGw-9"
    }
  },
  {
    "id": "it-podcast-easy-249",
    "lang": "it",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Easy Italian #249 — Ho imparato l’italiano per mio nonno",
    "source": "Easy Italian",
    "url": "https://www.easyitalian.fm/249",
    "license": "Áudio público; página do episódio oferece player incorporável oficial. Transcrições interativas e extras podem exigir assinatura.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista sobre aprendizagem motivada pela herança familiar e raízes na Puglia (23 min).",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "fireside",
      "episodeId": "fSVTrAlA"
    }
  },
  {
    "id": "sv-simple-pod-336",
    "lang": "sv",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Simple Swedish Podcast #336 — Svensk litteratur",
    "source": "Swedish Linguist / Fredrik Arhusiander",
    "url": "https://www.swedishlinguist.com/336-svensk-litteratur/",
    "license": "Player incorporado pela página do criador; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio sobre literatura sueca; pratique vocabulário cultural.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "podbean",
      "episodeId": "qsw5t-1b58471-pb"
    }
  },
  {
    "id": "sv-simple-pod-335",
    "lang": "sv",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Simple Swedish Podcast #335 — 10 svenska djur",
    "source": "Swedish Linguist / Fredrik Arhusiander",
    "url": "https://www.swedishlinguist.com/335-10-svenska-djur/",
    "license": "Player incorporado pela página do criador; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Dez animais da Suécia; pratique vocabulário relacionado à natureza.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "podbean",
      "episodeId": "xg39p-1b4904e-pb"
    }
  },
  {
    "id": "sv-simple-pod-213",
    "lang": "sv",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Simple Swedish Podcast #213 — Att träna på att prata",
    "source": "Swedish Linguist / Fredrik Arhusiander",
    "url": "https://www.swedishlinguist.com/ssp-213-att-trana-pa-att-prata-tre-kategorier/",
    "license": "Player incorporado pela página do criador; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Discussão de formas de praticar o sueco falado em diferentes contextos.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ],
    "playback": {
      "provider": "podbean",
      "episodeId": "7mnxn-15753e7-pb"
    }
  },
  {
    "id": "de-podcast-easy-715",
    "lang": "de",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Easy German #715 — Berlin ist nicht Deutschland",
    "source": "Easy German",
    "url": "https://www.easygerman.org/podcast/episodes/715",
    "license": "Episódio público na página do produtor; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa sobre Berlim e as diferenças regionais na Alemanha.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ]
  },
  {
    "id": "ro-podcast-ziua-muncii",
    "lang": "ro",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Podcastul de limba română #032 — 1 Mai, Ziua Muncii",
    "source": "Florin Dimulescu / Artemira Publishing (Apple Podcasts)",
    "url": "https://podcasts.apple.com/ro/podcast/032-1-mai-ziua-muncii/id1594389551?i=1000612185952&l=ro",
    "license": "Episódio listado publicamente no Apple Podcasts; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de 6 min sobre o Dia do Trabalho na Romênia, ontem e hoje.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ]
  },
  {
    "id": "ro-podcast-pastele",
    "lang": "ro",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Podcastul de limba română #031 — Paștele: origini și tradiții",
    "source": "Florin Dimulescu / Artemira Publishing (Apple Podcasts)",
    "url": "https://podcasts.apple.com/ro/podcast/031-pa%C8%99tele-origini-%C8%99i-tradi%C8%9Bii/id1594389551?i=1000608154450&l=ro",
    "license": "Episódio listado publicamente no Apple Podcasts; sem licença de reuso identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de 13 min sobre tradições pascais romenas e suas diferenças culturais.",
    "prompts": [
      "Imagine três palavras que espera ouvir sobre o assunto.",
      "Ouça um trecho de dois minutos sem transcrição, depois repita e identifique a ideia central.",
      "Resuma o trecho com suas palavras no idioma-alvo e acrescente uma opinião pessoal."
    ]
  }
];

// Rodada 5: reforça os idiomas com menor cobertura e as variantes de imersão em inglês/francês.
// Metadados e iframe do YouTube verificados via oEmbed; os links de áudio foram conferidos nas páginas de origem e por resposta HTTP do arquivo original.
const newMedia20261216Round5=[
  {
    "id": "cs-ewa-farna-telo",
    "lang": "cs",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Ewa Farna - Tělo [Official Music Video]",
    "source": "EWA FARNA",
    "url": "https://www.youtube.com/watch?v=EHICGC9zwLQ",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop tcheco da cantora Ewa Farna; observe a articulação e a interpretação.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "EHICGC9zwLQ"
    }
  },
  {
    "id": "cs-lucie-chci-spat",
    "lang": "cs",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Lucie - Chci zas v tobe spat",
    "source": "LucieVEVO",
    "url": "https://www.youtube.com/watch?v=08DlOhdKvwY",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rock tcheco do grupo Lucie; compare a voz e os trechos mais lentos.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "08DlOhdKvwY"
    }
  },
  {
    "id": "cs-mirai-pridej",
    "lang": "cs",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Mirai - Když nemůžeš, tak přidej (Official Music Video)",
    "source": "MiraiVEVO",
    "url": "https://www.youtube.com/watch?v=7De-UU9qB9Q",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock tcheco; observe imperativos e palavras familiares na interpretação.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "7De-UU9qB9Q"
    }
  },
  {
    "id": "cs-easy-daily-food",
    "lang": "cs",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What do Czechs eat everyday? | Easy Czech 46",
    "source": "Easy Czech",
    "url": "https://www.youtube.com/watch?v=JdQs9cZ1bFk",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas de rua sobre alimentação cotidiana na Tchéquia.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "JdQs9cZ1bFk"
    }
  },
  {
    "id": "cs-easy-prague-transport",
    "lang": "cs",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What Transport Do People Use In Prague? | Easy Czech 43",
    "source": "Easy Czech",
    "url": "https://www.youtube.com/watch?v=DahV-fjLqEc",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre meios de transporte em Praga.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "DahV-fjLqEc"
    }
  },
  {
    "id": "cs-slowczech-house",
    "lang": "cs",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Czech house visit etiquette: 8 things you might not know (yet) in slow Czech",
    "source": "slowczech | Speak Czech in YOUR Real Life",
    "url": "https://www.youtube.com/watch?v=wlfxB27-1_o",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Explicação em tcheco sobre costumes ao visitar uma casa na Tchéquia.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "wlfxB27-1_o"
    }
  },
  {
    "id": "da-kim-larsen-papirsklip",
    "lang": "da",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Kim Larsen - Papirsklip (Officiel Audio)",
    "source": "Kim Larsen",
    "url": "https://www.youtube.com/watch?v=OlXY0AJBtio",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Gravação oficial de Kim Larsen; repertório de pop dinamarquês.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "OlXY0AJBtio"
    }
  },
  {
    "id": "da-medina-kun-for-mig",
    "lang": "da",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Medina — Kun For Mig",
    "source": "Medina - Topic",
    "url": "https://www.youtube.com/watch?v=cGdgi66TYQE",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop dinamarquês com elementos eletrônicos; observe o ritmo de pronúncia.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "cGdgi66TYQE"
    }
  },
  {
    "id": "da-easy-studying",
    "lang": "da",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Studying in Denmark | Easy Danish 2",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=AGdMRYP1QiA",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre estudar na Dinamarca; escute opiniões e experiências.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "AGdMRYP1QiA"
    }
  },
  {
    "id": "da-easy-autumn",
    "lang": "da",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Autumn in Denmark | Easy Danish 3",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=EFzPDGypeLs",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre o outono na Dinamarca, estações e hábitos.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "EFzPDGypeLs"
    }
  },
  {
    "id": "fi-jvg-ikuinen-vappu",
    "lang": "fi",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "JVG — Ikuinen vappu",
    "source": "JVG - Topic",
    "url": "https://www.youtube.com/watch?v=xzmaAIkAtms",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop e rap finlandeses; escute a dicção em ritmo mais rápido e o vocabulário familiar.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "xzmaAIkAtms"
    }
  },
  {
    "id": "fi-jenni-muruseni",
    "lang": "fi",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Jenni Vartiainen - Missä muruseni on [Official Music Video]",
    "source": "JenniVartiainen",
    "url": "https://www.youtube.com/watch?v=EO0p_U1w89A",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada pop em finlandês; ouça as diferenças de intensidade vocal.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "EO0p_U1w89A"
    }
  },
  {
    "id": "fi-vesala-tequila",
    "lang": "fi",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Vesala - Tequila (virallinen musiikkivideo)",
    "source": "Warner Music Finland",
    "url": "https://www.youtube.com/watch?v=7Koqo1UzBxI",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop finlandês; observe a repetição e a interpretação audiovisual.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "7Koqo1UzBxI"
    }
  },
  {
    "id": "fi-suomeksi-perheet",
    "lang": "fi",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "23. Suomeksi -podcast: Perheet 🇫🇮",
    "source": "suomeksi",
    "url": "https://www.youtube.com/watch?v=wDbz7gdV5rw",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Podcast em finlandês sobre famílias e relações familiares.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "wDbz7gdV5rw"
    }
  },
  {
    "id": "fi-suomeksi-uusivuosi",
    "lang": "fi",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "10. Suomeksi -podcast: Uusivuosi A2/B1 🇫🇮 🎉",
    "source": "suomeksi",
    "url": "https://www.youtube.com/watch?v=h1c5SPhaH2I",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Podcast sobre o Ano-Novo; observe expressões relacionadas ao calendário e às tradições.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "h1c5SPhaH2I"
    }
  },
  {
    "id": "fi-daily-shopping",
    "lang": "fi",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Shopping in Finnish Stores – Easy Finnish Conversation & Listening Practice for Beginners (subtitle)",
    "source": "Daily Finnish",
    "url": "https://www.youtube.com/watch?v=-nuD3ZmSNpY",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Diálogo didático em finlandês sobre compras em lojas.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "-nuD3ZmSNpY"
    }
  },
  {
    "id": "hr-oliver-cesarica",
    "lang": "hr",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Oliver Dragojević - Cesarica (Official video)",
    "source": "Croatia Records",
    "url": "https://www.youtube.com/watch?v=2NkmIOE-yOE",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção de Oliver Dragojević, com vocabulário e pronúncia de influência dálmata.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "2NkmIOE-yOE"
    }
  },
  {
    "id": "hr-gibonni-mirakul",
    "lang": "hr",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Gibonni — Mirakul",
    "source": "Gibonni - Topic",
    "url": "https://www.youtube.com/watch?v=G-CJ8uRM7Dc",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock croata de Gibonni; observe a voz e a mensagem musical.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "G-CJ8uRM7Dc"
    }
  },
  {
    "id": "hr-nina-dani-godine",
    "lang": "hr",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Nina Badric - Dani i godine",
    "source": "aquariusrecordshr",
    "url": "https://www.youtube.com/watch?v=XP7RQ9f8zNE",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada pop croata; observe expressões de tempo e sonoridade.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "XP7RQ9f8zNE"
    }
  },
  {
    "id": "hr-easy-zagreb",
    "lang": "hr",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Easy Croatian 2 - What do you like the most about Zagreb?",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=x9VYYGFN5x4",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre lugares e aspectos favoritos de Zagreb.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "x9VYYGFN5x4"
    }
  },
  {
    "id": "hr-easy-favorite-food",
    "lang": "hr",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Easy Croatian 7 - Favorite Food!",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=uX3PU--20fM",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre pratos favoritos; compare o vocabulário de alimentação.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "uX3PU--20fM"
    }
  },
  {
    "id": "hr-easy-sayings",
    "lang": "hr",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Easy Croatian Special 5 - Sayings and Proverbs",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=BdTKrlLPAeA",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Expressões idiomáticas e provérbios croatas em exemplos comentados.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "BdTKrlLPAeA"
    }
  },
  {
    "id": "nl-blof-zoutelande",
    "lang": "nl",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "BLØF - Zoutelande (Official Video) ft. Geike Arnaert",
    "source": "BLOFVEVO",
    "url": "https://www.youtube.com/watch?v=N0OLEgc-Glk",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Dueto pop com cantor neerlandês e cantora belga; compare as duas pronúncias.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "N0OLEgc-Glk"
    }
  },
  {
    "id": "nl-doemaar-sinds",
    "lang": "nl",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Doe Maar - Sinds 1 Dag Of 2",
    "source": "DoeMaarVEVO",
    "url": "https://www.youtube.com/watch?v=P7-cE0awSM0",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop neerlandês de Doe Maar; observe a articulação e o ritmo.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "P7-cE0awSM0"
    }
  },
  {
    "id": "nl-froukje-dansen",
    "lang": "nl",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Ik Wil Dansen - Froukje",
    "source": "Froukje",
    "url": "https://www.youtube.com/watch?v=LyPihweZYA0",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop eletrônico em neerlandês; escute como as sílabas se encaixam no ritmo.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "LyPihweZYA0"
    }
  },
  {
    "id": "nl-easy-dinner",
    "lang": "nl",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What Do the Dutch Eat for Dinner? | Easy Dutch 46",
    "source": "Easy Dutch",
    "url": "https://www.youtube.com/watch?v=O8B0D9GNMhs",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre refeições de jantar nos Países Baixos.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "O8B0D9GNMhs"
    }
  },
  {
    "id": "nl-easy-happy",
    "lang": "nl",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Why Are the Dutch so Happy? | Easy Dutch 66",
    "source": "Easy Dutch",
    "url": "https://www.youtube.com/watch?v=i_6t37LSedE",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre felicidade e qualidade de vida nos Países Baixos.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "i_6t37LSedE"
    }
  },
  {
    "id": "nl-kim-culture-shock",
    "lang": "nl",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "☕A coffee with Kim: talking with a student about stereotypes, culture shocks &the Dutch language🇳🇱",
    "source": "Dutchies to be - Learn Dutch with Kim",
    "url": "https://www.youtube.com/watch?v=CAhYwPIg6-M",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa em neerlandês com estudante sobre diferenças culturais e aprendizagem.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "CAhYwPIg6-M"
    }
  },
  {
    "id": "pl-meskie-poczatek",
    "lang": "pl",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Męskie Granie Orkiestra 2018 (Kortez, Podsiadło, Zalewski) – Początek (LIVE) Official Video",
    "source": "MeskieGranie",
    "url": "https://www.youtube.com/watch?v=QRxH-II0OsA",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Apresentação ao vivo do coletivo Męskie Granie; escute vozes e ritmos.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "QRxH-II0OsA"
    }
  },
  {
    "id": "pl-kwiat-jabloni-spac",
    "lang": "pl",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Kwiat Jabłoni - \"Dziś późno pójdę spać\"",
    "source": "Kwiat Jabłoni",
    "url": "https://www.youtube.com/watch?v=FWDXwrgdm9w",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção folk-pop polonesa; compare a pronúncia dos intérpretes.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "FWDXwrgdm9w"
    }
  },
  {
    "id": "pl-sanah-szampan",
    "lang": "pl",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "sanah - Szampan (Official Video)",
    "source": "sanahVEVO",
    "url": "https://www.youtube.com/watch?v=S7sN-cFhwuk",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop polonês; observe a dicção e as palavras reconhecíveis.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "S7sN-cFhwuk"
    }
  },
  {
    "id": "pl-easy-food",
    "lang": "pl",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What do Poles eat? | Easy Polish 145",
    "source": "Easy Polish",
    "url": "https://www.youtube.com/watch?v=duJyVd0oPTQ",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre hábitos alimentares poloneses.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "duJyVd0oPTQ"
    }
  },
  {
    "id": "pl-easy-slow-beginners",
    "lang": "pl",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Slow and Simple Polish for Beginners | Super Easy Polish 106",
    "source": "Easy Polish",
    "url": "https://www.youtube.com/watch?v=8MKevHMCKyc",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa em polonês lento para iniciantes.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "8MKevHMCKyc"
    }
  },
  {
    "id": "pl-polski-daily-inclusive",
    "lang": "pl",
    "kind": "podcast",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Polski Daily Podcast135: Inkluzywny język polski | Inclusive Polish language",
    "source": "Polski Daily",
    "url": "https://www.youtube.com/watch?v=dNRoyuKdg8o",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de Polski Daily sobre linguagem inclusiva e escolhas linguísticas em polonês.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "dNRoyuKdg8o"
    }
  },
  {
    "id": "pt-gil-aquele-abraco",
    "lang": "pt",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Gilberto Gil - \"Aquele Abraço\" - Gilberto Gil (1969)",
    "source": "Gilberto Gil",
    "url": "https://www.youtube.com/watch?v=HB8vbB5ILUU",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Gravação de Gilberto Gil, MPB brasileira; escute referências culturais e pronúncia.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "HB8vbB5ILUU"
    }
  },
  {
    "id": "pt-djavan-oceano",
    "lang": "pt",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Djavan - Oceano (Áudio Oficial)",
    "source": "DjavanVEVO",
    "url": "https://www.youtube.com/watch?v=P-lxOj0XpEE",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Áudio oficial de Djavan; escute a interpretação e o vocabulário em português brasileiro.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "P-lxOj0XpEE"
    }
  },
  {
    "id": "pt-ana-moura-desfado",
    "lang": "pt",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Ana Moura - Desfado (Ao Vivo)",
    "source": "AnaMouraVEVO",
    "url": "https://www.youtube.com/watch?v=TZurR7xGk4c",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Fado contemporâneo português em apresentação ao vivo; compare a pronúncia cantada.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "TZurR7xGk4c"
    }
  },
  {
    "id": "pt-carminho-quarto",
    "lang": "pt",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "CARMINHO - O quarto ( fado Menor ) - [Official Music Video]",
    "source": "Carminho",
    "url": "https://www.youtube.com/watch?v=Fd4ZdFZhJPg",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Fado menor de Carminho; escute a interpretação em português europeu.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "Fd4ZdFZhJPg"
    }
  },
  {
    "id": "pt-easy-brazil-origins",
    "lang": "pt",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Brazilians Tell Us Where They're From (Real Street Conversations)",
    "source": "Easy Portuguese",
    "url": "https://www.youtube.com/watch?v=7R927spyHe8",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas com brasileiros sobre seus lugares de origem.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "7R927spyHe8"
    }
  },
  {
    "id": "pt-easy-typical-portuguese",
    "lang": "pt",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Are You A Typical Portuguese? | Easy Portuguese 120",
    "source": "Easy Portuguese",
    "url": "https://www.youtube.com/watch?v=2Ij-Ri9TVQc",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre costumes e identidade em Portugal.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "2Ij-Ri9TVQc"
    }
  },
  {
    "id": "pt-leo-brazil-portugal",
    "lang": "pt",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Uma brasileira que cresceu em Portugal e fala como portuguesa",
    "source": "Portuguese With Leo",
    "url": "https://www.youtube.com/watch?v=tFqJlzSVsy8",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista de Portuguese With Leo com uma brasileira criada em Portugal; compare variedades do português.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "tFqJlzSVsy8"
    }
  },
  {
    "id": "ru-zemfira-iskala",
    "lang": "ru",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Земфира — Искала (Official Video)",
    "source": "zemfira",
    "url": "https://www.youtube.com/watch?v=Jn1kng-nFuY",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rock de Zemfira; observe o ritmo e a articulação em russo.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "Jn1kng-nFuY"
    }
  },
  {
    "id": "ru-ddt-osen",
    "lang": "ru",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "ДДТ — Что такое осень (Official Music Video)",
    "source": "officialddt",
    "url": "https://www.youtube.com/watch?v=LvaYk-phy14",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rock russo de DDT; escute a pronúncia e as referências sazonais.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "LvaYk-phy14"
    }
  },
  {
    "id": "ru-splin-vyhoda",
    "lang": "ru",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "СПЛИН - Выхода нет [Клип]",
    "source": "Официальный канал группы Сплин",
    "url": "https://www.youtube.com/watch?v=SDTD4pL0mLc",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rock russo de Сплин; note contrastes na interpretação vocal.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "SDTD4pL0mLc"
    }
  },
  {
    "id": "ru-easy-russian-cook",
    "lang": "ru",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "How to Cook Like A Russian?| Easy Russian 83",
    "source": "Easy Russian",
    "url": "https://www.youtube.com/watch?v=bzILjaOqN4U",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa sobre práticas culinárias russas e vocabulário de alimentos.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "bzILjaOqN4U"
    }
  },
  {
    "id": "ru-easy-office-life",
    "lang": "ru",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "The Office Life in Slow Russian | Super Easy Russian 50",
    "source": "Easy Russian",
    "url": "https://www.youtube.com/watch?v=hsfTkMhGClI",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Diálogo em russo lento sobre ambiente de trabalho e rotina de escritório.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "hsfTkMhGClI"
    }
  },
  {
    "id": "ru-easy-days-week",
    "lang": "ru",
    "kind": "video",
    "levels": [
      "A1"
    ],
    "title": "Days Of Week in Russian | Super Easy Russian 29",
    "source": "Easy Russian",
    "url": "https://www.youtube.com/watch?v=WSguH8tnTIo",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Aula em russo sobre os dias da semana.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "WSguH8tnTIo"
    }
  },
  {
    "id": "de-nena-luftballons",
    "lang": "de",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "NENA | 99 Luftballons [1983] [Offizielles HD Musikvideo]",
    "source": "NENA",
    "url": "https://www.youtube.com/watch?v=Fpu5a0Bl8eY",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop em alemão de Nena; identifique números, imagens e referências culturais.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "Fpu5a0Bl8eY"
    }
  },
  {
    "id": "de-annenmay-oft",
    "lang": "de",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Oft Gefragt - AnnenMayKantereit (Offizielles Video)",
    "source": "AnnenMayKantereit",
    "url": "https://www.youtube.com/watch?v=KG9-jSqXz4U",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção alemã de AnnenMayKantereit; escute a articulação vocal e a mensagem.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "KG9-jSqXz4U"
    }
  },
  {
    "id": "de-peterfox-alles-neu",
    "lang": "de",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Peter Fox - Alles neu (offizielles Video)",
    "source": "Peter Fox",
    "url": "https://www.youtube.com/watch?v=qdtLCfEcPL4",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop e hip-hop em alemão de Peter Fox; observe a articulação e as mudanças de ritmo.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "qdtLCfEcPL4"
    }
  },
  {
    "id": "de-easy-daily-routine",
    "lang": "de",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "What’s your daily routine? | Super Easy German (78)",
    "source": "Easy German",
    "url": "https://www.youtube.com/watch?v=F0CFFJLQUcM",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversas sobre rotina diária em alemão.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "F0CFFJLQUcM"
    }
  },
  {
    "id": "fr-zaz-je-veux",
    "lang": "fr",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "ZAZ - Je veux (Clip officiel)",
    "source": "Zaz Official",
    "url": "https://www.youtube.com/watch?v=0TFNGRYMz1U",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Chanson francesa de Zaz; observe a dicção e o ritmo inspirado no jazz.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "0TFNGRYMz1U"
    }
  },
  {
    "id": "fr-stromae-papaoutai",
    "lang": "fr",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Stromae - papaoutai (Official Video)",
    "source": "StromaeVEVO",
    "url": "https://www.youtube.com/watch?v=oiKj0Z_Xnjc",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop francófono de artista belga; observe contrastes entre voz, ritmo e narrativa visual.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "oiKj0Z_Xnjc"
    }
  },
  {
    "id": "fr-coeur-pirate-enfants",
    "lang": "fr",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "COEUR DE PIRATE - Comme des enfants (clip officiel)",
    "source": "Universal Music France",
    "url": "https://www.youtube.com/watch?v=PaUI6Tvd1sA",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção de artista quebequense; escute a pronúncia e a interpretação.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "PaUI6Tvd1sA"
    }
  },
  {
    "id": "fr-easy-breakfast",
    "lang": "fr",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What Do The French Have For Breakfast? | Easy French 218",
    "source": "Easy French",
    "url": "https://www.youtube.com/watch?v=EAX8mc_ovDk",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre café da manhã na França.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "EAX8mc_ovDk"
    }
  },
  {
    "id": "fr-easy-montreal",
    "lang": "fr",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Easy French 12 - Montreal",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=zfMY9Y-0mas",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas em francês em Montreal; compare a variedade quebequense.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "zfMY9Y-0mas"
    }
  },
  {
    "id": "fr-innerfrench-188",
    "lang": "fr",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "E188 N'apprenez pas le français en 2026",
    "source": "innerFrench",
    "url": "https://www.youtube.com/watch?v=AqxY-gvgiqM",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de InnerFrench sobre perspectivas e estratégias para aprender francês.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "AqxY-gvgiqM"
    }
  },
  {
    "id": "en-tracy-fast-car",
    "lang": "en",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Tracy Chapman - Fast Car (Official Music Video)",
    "source": "Tracy Chapman",
    "url": "https://www.youtube.com/watch?v=AIOAlaACuv4",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção de Tracy Chapman; escute a narração e a articulação em inglês americano.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "AIOAlaACuv4"
    }
  },
  {
    "id": "en-coldplay-yellow",
    "lang": "en",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Coldplay - Yellow (Official Video)",
    "source": "Coldplay",
    "url": "https://www.youtube.com/watch?v=yKNxeF4KMsY",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock britânico; observe a interpretação vocal e palavras familiares.",
    "prompts": [
      "Antes de ouvir, faça uma previsão do tema pelo título.",
      "Durante a escuta, identifique palavras familiares, repetições e contrastes na voz; não copie a letra.",
      "Descreva a interpretação e o tema percebido com duas frases próprias no idioma-alvo."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "yKNxeF4KMsY"
    }
  },
  {
    "id": "en-easy-brits-breakfast",
    "lang": "en",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What do Brits Eat for Breakfast | Easy English 117",
    "source": "Easy English",
    "url": "https://www.youtube.com/watch?v=Y48ATz0pGT8",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas com britânicos sobre hábitos de café da manhã.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "Y48ATz0pGT8"
    }
  },
  {
    "id": "en-voa-grammar-library",
    "lang": "en",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Everyday Grammar TV: Grammar and Libraries, Part 1",
    "source": "VOA Learning English",
    "url": "https://www.youtube.com/watch?v=LCcKsIlacbI",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Atividade de gramática e bibliotecas publicada por VOA Learning English.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "LCcKsIlacbI"
    }
  },
  {
    "id": "en-bbc-scared-speaking",
    "lang": "en",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Scared to speak English? ⏲️ 6 Minute English",
    "source": "BBC Learning English",
    "url": "https://www.youtube.com/watch?v=YAsDeXcYyTg",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "6 Minute English sobre timidez e confiança ao falar inglês; escute o diálogo em ritmo didático.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "YAsDeXcYyTg"
    }
  },
  {
    "id": "en-easy-routines",
    "lang": "en",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "How to talk about your daily routine: Easy English Conversations 💬 Episode 4",
    "source": "BBC Learning English",
    "url": "https://www.youtube.com/watch?v=bq6GBbh3uhU",
    "license": "Link ao player publicado pelo canal, com incorporação indicada pelo oEmbed; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa em inglês sobre rotina diária e expressões de tempo.",
    "prompts": [
      "Antes de assistir, formule uma pergunta sobre o assunto no idioma-alvo.",
      "Identifique vocabulário do cotidiano e duas informações dos participantes.",
      "Reconte uma ideia com palavras próprias e responda à sua pergunta inicial."
    ],
    "playback": {
      "provider": "youtube",
      "videoId": "bq6GBbh3uhU"
    }
  },
  {
    "id": "cs-slowczech-353",
    "lang": "cs",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "slowczech #353 — 6 Czech Things You’ll Eventually Need at Home",
    "source": "slowczech / Apple Podcasts",
    "url": "https://podcasts.apple.com/ie/podcast/353-6-czech-things-youll-eventually-need-at-home/id1466543587?i=1000796535358",
    "license": "Episódio público na página do produtor/distribuidor, com áudio disponível; sem autorização de reuso/incorporação identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Costumes e objetos cotidianos de uma casa tcheca, narrados por Nikola.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ]
  },
  {
    "id": "da-dio-kaffekultur",
    "lang": "da",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Dansk i ørerne #118 — Dansk kaffekultur",
    "source": "Dansk i ørerne / Sofie Lindholm",
    "url": "https://danskioererne.dk/podcast/118-dansk-kaffekultur/",
    "license": "Episódio público na página do produtor/distribuidor, com áudio disponível; sem autorização de reuso/incorporação identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de 13 min sobre cultura do café na Dinamarca.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ]
  },
  {
    "id": "da-dio-biblioteker",
    "lang": "da",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Dansk i ørerne #117 — Biblioteker",
    "source": "Dansk i ørerne / Sofie Lindholm",
    "url": "https://danskioererne.dk/podcast/117-biblioteker/",
    "license": "Episódio público na página do produtor/distribuidor, com áudio disponível; sem autorização de reuso/incorporação identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio de 14 min sobre bibliotecas dinamarquesas e serviços culturais.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ]
  },
  {
    "id": "hr-sbs-108",
    "lang": "hr",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Lagani hrvatski #108 — Prednosti četverodnevnog radnog tjedna",
    "source": "SBS Hrvatski / Croatian Studies Centre, Macquarie University",
    "url": "https://www.sbs.com.au/language/croatian/hr/podcast-episode/lagani-hrvatski-epizoda-108-prednosti-cetverodnevnog-radnog-tjedna/eyaoq0ucv",
    "license": "Episódio público na página do produtor/distribuidor, com áudio disponível; sem autorização de reuso/incorporação identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Notícia em croata simplificado sobre semana de trabalho de quatro dias (6 min).",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ]
  },
  {
    "id": "hr-sbs-106",
    "lang": "hr",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Lagani hrvatski #106 — Nova petogodišnja kulturno-umjetnička politika australske vlade",
    "source": "SBS Hrvatski / Croatian Studies Centre, Macquarie University",
    "url": "https://www.sbs.com.au/language/croatian/hr/podcast-episode/lagani-hrvatski-epizoda-106-nova-petogodisnja-kulturno-umjetnicka-politika-australske-vlade/m2s15s8mz",
    "license": "Episódio público na página do produtor/distribuidor, com áudio disponível; sem autorização de reuso/incorporação identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Notícia em croata claro sobre política cultural e artística da Austrália (5 min).",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ]
  },
  {
    "id": "nl-npo-culture-496",
    "lang": "nl",
    "kind": "podcast",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Een uur cultuur #496 — Joris Suk (ontwerper)",
    "source": "NPO Radio 1",
    "url": "https://www.nporadio1.nl/podcasts/een-uur-cultuur/149094/496-joris-suk-ontwerper-s04",
    "license": "Episódio público na página do produtor/distribuidor, com áudio disponível; sem autorização de reuso/incorporação identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Designer Joris Suk conversa sobre obras, livros, teatro, música e recomendações culturais.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ]
  },
  {
    "id": "pt-ebc-branka-samba",
    "lang": "pt",
    "kind": "audio",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "É Tudo Brasil — O samba como herança viva na trajetória de Branka",
    "source": "EBC Rádios / Rádio Nacional",
    "url": "https://radios.ebc.com.br/e-tudo-brasil/2025/12/o-samba-como-heranca-viva-na-trajetoria-de-branka",
    "license": "Episódio público na página do produtor/distribuidor, com áudio disponível; sem autorização de reuso/incorporação identificada. Apenas link.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevista de Branka a Luciana Valle sobre samba, Clara Nunes, turnê e tradição musical.",
    "prompts": [
      "Escute um trecho e identifique o tema e os participantes.",
      "Resuma a informação principal em duas frases e compare com uma experiência própria."
    ]
  },
  {
    "id": "ru-max-school",
    "lang": "ru",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Russian With Max #384 — Какой была школа в нашем детстве?",
    "source": "Russian With Max",
    "url": "https://www.russianwithmax.com/384-what-was-school-like-when-we-were-kids/",
    "license": "Episódio público na página do produtor/distribuidor, com áudio disponível; sem autorização de reuso/incorporação identificada. Apenas link. Transcrições completas e extras podem exigir assinatura.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Diálogo sobre experiências escolares na infância e formulação de perguntas em russo.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ]
  },
  {
    "id": "ru-max-proverbs",
    "lang": "ru",
    "kind": "podcast",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "Russian With Max #382 — Мудрость или глупость. Обсуждаем популярные русские пословицы",
    "source": "Russian With Max",
    "url": "https://www.russianwithmax.com/382-wisdom-or-nonsense-popular-russian-proverbs/",
    "license": "Episódio público na página do produtor/distribuidor, com áudio disponível; sem autorização de reuso/incorporação identificada. Apenas link. Transcrições completas e extras podem exigir assinatura.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Discussão de provérbios russos e significados culturais.",
    "prompts": [
      "Antes de ouvir, imagine três palavras relacionadas ao tema.",
      "Escute dois minutos sem transcrição e repita o trecho para reconhecer a ideia central.",
      "Resuma a ideia no idioma-alvo e acrescente uma opinião ou pergunta sua."
    ]
  }
];

// Rodada 6: metadados conferidos no oEmbed ou na página pública; sem cópias de mídia.
const newMedia20261216Round6=[
  {
    "id": "ro-carlas-dreams-sub-pielea",
    "lang": "ro",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Carla's Dreams - Sub Pielea Mea (#eroina) | Official Video",
    "source": "Carla's Dreams",
    "url": "https://www.youtube.com/watch?v=1VYJ3UQCmtM",
    "playback": {
      "provider": "youtube",
      "videoId": "1VYJ3UQCmtM"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop da Moldávia em romeno; linguagem metafórica.",
    "prompts": [
      "Identifique expressões de proximidade e intensidade sem copiar a letra.",
      "Explique em romeno como uma imagem figurada pode comunicar um sentimento."
    ]
  },
  {
    "id": "ro-delia-aripi",
    "lang": "ro",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Delia feat. Kaira - Pe Aripi de Vant | Official Video",
    "source": "Delia",
    "url": "https://www.youtube.com/watch?v=b9ZEvK12Tww",
    "playback": {
      "provider": "youtube",
      "videoId": "b9ZEvK12Tww"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop romeno de Delia e Kaira; imagens de movimento e vento.",
    "prompts": [
      "Observe imagens de voo ou movimento na música e no clipe.",
      "Formule uma interpretação própria da relação entre movimento e sentimento."
    ]
  },
  {
    "id": "ro-irina-rimes-visele",
    "lang": "ro",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Irina Rimes - Visele (Videoclip Oficial)",
    "source": "Quantum Music",
    "url": "https://www.youtube.com/watch?v=UJ5b99IqF-E",
    "playback": {
      "provider": "youtube",
      "videoId": "UJ5b99IqF-E"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop moldavo; vocabulário de sonhos e sentimentos.",
    "prompts": [
      "Liste palavras ou sons que associou a sonhos e emoções.",
      "Descreva um sonho ou desejo seu em duas frases simples."
    ]
  },
  {
    "id": "ro-acum-andrea",
    "lang": "ro",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "40 - Camelia & Andrea (de ce limba română e favorita lui Andrea și câte limbi vorbește el în total)",
    "source": "Acum înțeleg! (fostul \"Learn Romanian Podcast\")",
    "url": "https://www.youtube.com/watch?v=szv-nfUvKfs",
    "playback": {
      "provider": "youtube",
      "videoId": "szv-nfUvKfs"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa longa em romeno sobre motivação para aprender idiomas.",
    "prompts": [
      "Anote as razões que o convidado apresenta para aprender romeno.",
      "Compare a motivação dele com a sua, sem repetir suas palavras."
    ]
  },
  {
    "id": "ro-acum-expressions",
    "lang": "ro",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "5 - 10 Expresii din limba română colocvială",
    "source": "Acum înțeleg! (fostul \"Learn Romanian Podcast\")",
    "url": "https://www.youtube.com/watch?v=sYApLH_CzfE",
    "playback": {
      "provider": "youtube",
      "videoId": "sYApLH_CzfE"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Expressões do romeno coloquial, com contexto de uso.",
    "prompts": [
      "Escolha duas expressões e identifique seus contextos de uso.",
      "Crie um diálogo novo usando as expressões adequadamente, sem reproduzir os exemplos."
    ]
  },
  {
    "id": "ro-acum-values",
    "lang": "ro",
    "kind": "podcast",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "42 - Cum sunt românii și valori românești",
    "source": "Acum înțeleg! (fostul \"Learn Romanian Podcast\")",
    "url": "https://www.youtube.com/watch?v=fZ8rGT_j_rg",
    "playback": {
      "provider": "youtube",
      "videoId": "fZ8rGT_j_rg"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio sobre valores e percepções da sociedade romena.",
    "prompts": [
      "Identifique uma opinião e um exemplo sobre valores sociais.",
      "Formule uma ressalva para evitar transformar uma opinião individual em estereótipo."
    ]
  },
  {
    "id": "ro-easy-abroad",
    "lang": "ro",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "What is it like to live abroad? | Easy Romanian 3",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=docG4XRsQ-w",
    "playback": {
      "provider": "youtube",
      "videoId": "docG4XRsQ-w"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre experiências de morar fora do país.",
    "prompts": [
      "Anote uma dificuldade e uma vantagem apresentadas pelas pessoas entrevistadas.",
      "Explique onde gostaria de morar e por quê."
    ]
  },
  {
    "id": "ro-easy-cartoons",
    "lang": "ro",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Which cartoons did you watch as a child? | Easy Romanian 5",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=k8dA2RmQ3hY",
    "playback": {
      "provider": "youtube",
      "videoId": "k8dA2RmQ3hY"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistados recordam os desenhos animados da infância.",
    "prompts": [
      "Identifique um desenho animado lembrado e a época em que era assistido.",
      "Conte em três frases o que você via na infância usando o passado."
    ]
  },
  {
    "id": "ro-easy-holiday",
    "lang": "ro",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "What is your favourite holiday? | Easy Romanian 2",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=iBy9mWJIl88",
    "playback": {
      "provider": "youtube",
      "videoId": "iBy9mWJIl88"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas de rua sobre datas festivas favoritas na Romênia.",
    "prompts": [
      "Anote duas festas mencionadas e uma razão apontada por um entrevistado.",
      "Conte qual celebração você prefere usando uma frase de comparação."
    ]
  },
  {
    "id": "zh-jay-blue-porcelain",
    "lang": "zh",
    "kind": "music",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "周杰倫 Jay Chou【青花瓷 Blue and White Porcelain】-Official Music Video",
    "source": "周杰倫 Jay Chou",
    "url": "https://www.youtube.com/watch?v=Z8Mqw0b9ADs",
    "playback": {
      "provider": "youtube",
      "videoId": "Z8Mqw0b9ADs"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Canção mandarim de Taiwan; imagens poéticas da cerâmica.",
    "prompts": [
      "Identifique uma imagem de objeto, cor ou paisagem que conseguiu reconhecer.",
      "Explique a impressão que a imagem poética causou em você."
    ]
  },
  {
    "id": "zh-jj-jiangnan",
    "lang": "zh",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "林俊傑 JJ Lin — 江南",
    "source": "JJ Lin - Topic",
    "url": "https://www.youtube.com/watch?v=QUNcX9Z3Mqo",
    "playback": {
      "provider": "youtube",
      "videoId": "QUNcX9Z3Mqo"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada do cantor singapurense em mandarim.",
    "prompts": [
      "Identifique uma referência a lugar ou paisagem que conseguiu entender.",
      "Escreva duas frases sobre a atmosfera sugerida pela música."
    ]
  },
  {
    "id": "zh-stefanie-encounter",
    "lang": "zh",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "孫燕姿 Sun Yan-Zi - 遇見 Encounter (official 官方完整版MV)",
    "source": "Timeless Music",
    "url": "https://www.youtube.com/watch?v=m4nu_F_9dWU",
    "playback": {
      "provider": "youtube",
      "videoId": "m4nu_F_9dWU"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop em mandarim de cantora de Singapura; sentimentos e encontros.",
    "prompts": [
      "Observe as palavras ligadas a encontros e emoções.",
      "Descreva um encontro importante em mandarim com vocabulário próprio."
    ]
  },
  {
    "id": "zh-abby-indie",
    "lang": "zh",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Taiwan’s Indie Music Scene - Intermediate Chinese Podcast with Transcript: Taipei Gig Guide",
    "source": "Talk Taiwanese Mandarin With Abby",
    "url": "https://www.youtube.com/watch?v=NF5l12dOBec",
    "playback": {
      "provider": "youtube",
      "videoId": "NF5l12dOBec"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa sobre música independente e apresentações em Taipei.",
    "prompts": [
      "Identifique um termo ligado a música e outro ligado à vida cultural local.",
      "Escreva uma breve recomendação de evento musical na sua cidade."
    ]
  },
  {
    "id": "zh-mcpodcast-new-year",
    "lang": "zh",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Is Jan 1st a Big Deal in China? 🧧 New Year Traditions in Asia & The West | Multi-Subs",
    "source": "Mandarin Chinese Podcast",
    "url": "https://www.youtube.com/watch?v=MwoNVMFv0Vg",
    "playback": {
      "provider": "youtube",
      "videoId": "MwoNVMFv0Vg"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa em mandarim sobre tradições de Ano Novo em diferentes culturas.",
    "prompts": [
      "Anote duas diferenças de celebração mencionadas na conversa.",
      "Compare as tradições com uma celebração do seu país."
    ]
  },
  {
    "id": "zh-mc-annoying",
    "lang": "zh",
    "kind": "video",
    "levels": [
      "B2",
      "C1"
    ],
    "title": "What Behaviors Do Chinese Find Really Annoying ? - Advanced Chinese - Chinese Street Interview",
    "source": "Mandarin Corner",
    "url": "https://www.youtube.com/watch?v=lhYViU0hG_U",
    "playback": {
      "provider": "youtube",
      "videoId": "lhYViU0hG_U"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Opiniões espontâneas sobre comportamentos e convivência.",
    "prompts": [
      "Anote dois exemplos de comportamento mencionados pelos entrevistados.",
      "Explique suas preferências de convivência sem generalizar a sociedade chinesa."
    ]
  },
  {
    "id": "zh-mc-world",
    "lang": "zh",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "How Much Do Chinese Know About the World? - Chinese Street Interview - Intermediate Chinese",
    "source": "Mandarin Corner",
    "url": "https://www.youtube.com/watch?v=Ao4DU5yfCco",
    "playback": {
      "provider": "youtube",
      "videoId": "Ao4DU5yfCco"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas de rua em Guilin com perguntas sobre geografia e conhecimentos gerais.",
    "prompts": [
      "Responda a duas perguntas antes de ouvir os entrevistados.",
      "Compare sua resposta com as opiniões ou respostas ouvidas, distinguindo o que é verificável."
    ]
  },
  {
    "id": "ja-higedan-pretender",
    "lang": "ja",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Official髭男dism - Pretender [Official Live Video]",
    "source": "Official髭男dism",
    "url": "https://www.youtube.com/watch?v=h8rZAMiRTTo",
    "playback": {
      "provider": "youtube",
      "videoId": "h8rZAMiRTTo"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Apresentação oficial ao vivo de pop-rock japonês.",
    "prompts": [
      "Observe como a interpretação muda entre trechos mais calmos e intensos.",
      "Escreva uma frase sobre as emoções que a apresentação transmite."
    ]
  },
  {
    "id": "ja-radwimps-zenzen",
    "lang": "ja",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "RADWIMPS - 前前前世 (movie ver.) [Official Music Video]",
    "source": "RADWIMPS",
    "url": "https://www.youtube.com/watch?v=PDSkFeMVNFs",
    "playback": {
      "provider": "youtube",
      "videoId": "PDSkFeMVNFs"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rock japonês; escuta de ritmo rápido e dicção.",
    "prompts": [
      "Escolha um pequeno trecho rápido e tente reconhecer as mudanças de ritmo.",
      "Descreva em japonês o efeito da velocidade da interpretação."
    ]
  },
  {
    "id": "ja-yoasobi-halzion",
    "lang": "ja",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "YOASOBI「ハルジオン」Official Music Video",
    "source": "YOASOBI",
    "url": "https://www.youtube.com/watch?v=kzdJkT4kp-A",
    "playback": {
      "provider": "youtube",
      "videoId": "kzdJkT4kp-A"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop japonês, linguagem figurada e memórias.",
    "prompts": [
      "Identifique palavras que associou a lembranças e emoções.",
      "Descreva em japonês uma imagem sugerida pelo videoclipe."
    ]
  },
  {
    "id": "ja-shun-homesick",
    "lang": "ja",
    "kind": "podcast",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Japanese Podcast for beginners / Ep4 Homesick (Genki 1 level)",
    "source": "Japanese with Shun",
    "url": "https://www.youtube.com/watch?v=42wHSU74fq0",
    "playback": {
      "provider": "youtube",
      "videoId": "42wHSU74fq0"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio sobre saudade de casa e vida fora.",
    "prompts": [
      "Anote uma situação que você relaciona à saudade de casa.",
      "Descreva o que sentiria falta se morasse longe."
    ]
  },
  {
    "id": "ja-shun-weather",
    "lang": "ja",
    "kind": "podcast",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Japanese Podcast for beginners / Ep2 When it's hot and when it's cold (Genki 1 level)",
    "source": "Japanese with Shun",
    "url": "https://www.youtube.com/watch?v=1VVZFkqYwAE",
    "playback": {
      "provider": "youtube",
      "videoId": "1VVZFkqYwAE"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio sobre calor e frio dirigido a iniciantes.",
    "prompts": [
      "Identifique vocabulário de temperatura e clima.",
      "Descreva o clima da sua cidade com duas frases em japonês."
    ]
  },
  {
    "id": "ja-easy-today",
    "lang": "ja",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "What Did Japanese People Do Today? | Easy Japanese Street Interviews (N5–N4)",
    "source": "Japanese with Shun",
    "url": "https://www.youtube.com/watch?v=wA6VBD5XEg8",
    "playback": {
      "provider": "youtube",
      "videoId": "wA6VBD5XEg8"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas no Japão sobre atividades do dia.",
    "prompts": [
      "Identifique duas atividades feitas no dia pelas pessoas entrevistadas.",
      "Diga o que você fez hoje usando o passado em japonês."
    ]
  },
  {
    "id": "ja-shun-conversation",
    "lang": "ja",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "【N4-N3】Easy Japanese Conversation with @JapanesewithShun",
    "source": "Ayano's Japanese Learning Hub",
    "url": "https://www.youtube.com/watch?v=QUC3WsA1WOU",
    "playback": {
      "provider": "youtube",
      "videoId": "QUC3WsA1WOU"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa espontânea em japonês adaptada a N4–N3.",
    "prompts": [
      "Observe como os interlocutores pedem detalhes ou confirmam entendimento.",
      "Crie duas perguntas novas para continuar a conversa."
    ]
  },
  {
    "id": "ja-teppei-conversation",
    "lang": "ja",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "50 Minutes of Natural Japanese Conversation with @nihongoconteppei | Intermediate Practice w/subs",
    "source": "Sayuri Saying",
    "url": "https://www.youtube.com/watch?v=ybYV7cGkmgU",
    "playback": {
      "provider": "youtube",
      "videoId": "ybYV7cGkmgU"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa natural com Nihongo con Teppei para intermediários.",
    "prompts": [
      "Escolha três minutos e identifique como um interlocutor retoma a fala do outro.",
      "Resuma esse segmento em japonês e escreva uma pergunta de seguimento."
    ]
  },
  {
    "id": "it-ferro-sere-nere",
    "lang": "it",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Tiziano Ferro - Sere Nere",
    "source": "TizianoFerroVEVO",
    "url": "https://www.youtube.com/watch?v=Ga9sIlmVh50",
    "playback": {
      "provider": "youtube",
      "videoId": "Ga9sIlmVh50"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop italiano sobre sentimentos e memória.",
    "prompts": [
      "Observe palavras ou expressões que ajudam a transmitir saudade e memória.",
      "Descreva uma lembrança usando duas frases próprias em italiano."
    ]
  },
  {
    "id": "it-maneskin-torna-casa",
    "lang": "it",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Måneskin - Torna a casa",
    "source": "ManeskinVEVO",
    "url": "https://www.youtube.com/watch?v=ZZjnfWx0cvw",
    "playback": {
      "provider": "youtube",
      "videoId": "ZZjnfWx0cvw"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada de rock italiano; imagens e intensidade da interpretação.",
    "prompts": [
      "Observe os contrastes entre os momentos de intensidade e os mais suaves.",
      "Descreva o significado que a ideia de voltar para casa tem para você."
    ]
  },
  {
    "id": "it-mengoni-essenziale",
    "lang": "it",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Marco Mengoni - L'essenziale (Videoclip)",
    "source": "MarcoMengoniVEVO",
    "url": "https://www.youtube.com/watch?v=unRjK82bDLw",
    "playback": {
      "provider": "youtube",
      "videoId": "unRjK82bDLw"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop italiano com vocabulário abstrato relacionado a prioridades.",
    "prompts": [
      "Identifique palavras que soam relacionadas a escolhas e prioridades.",
      "Explique em italiano o que considera essencial na sua rotina."
    ]
  },
  {
    "id": "it-easy-247",
    "lang": "it",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Easy Italian #247 — L’ananas della discordia",
    "source": "Easy Italian",
    "url": "https://www.easyitalian.fm/247",
    "playback": {
      "provider": "fireside",
      "episodeId": "FoIUaoqX"
    },
    "license": "Episódio público e player oficial Fireside fornecido pelo produtor; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa sobre preferências alimentares e divergências de opinião.",
    "prompts": [
      "Anote os argumentos ou opiniões sobre o abacaxi mencionados na conversa.",
      "Apresente sua opinião sobre um ingrediente controverso em italiano."
    ]
  },
  {
    "id": "it-easy-248",
    "lang": "it",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Easy Italian #248 — Se passate per Arezzo, fermatevi qui",
    "source": "Easy Italian",
    "url": "https://www.easyitalian.fm/248",
    "playback": {
      "provider": "fireside",
      "episodeId": "laeuFqMW"
    },
    "license": "Episódio público e player oficial Fireside fornecido pelo produtor; sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa sobre Arezzo, na Toscana, com recomendações culturais.",
    "prompts": [
      "Identifique um detalhe sobre Arezzo e uma recomendação do episódio.",
      "Imagine que vai visitar a cidade: formule duas perguntas ao anfitrião."
    ]
  },
  {
    "id": "it-easy-daily",
    "lang": "it",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "How to Talk About Daily Routine in Italian | Super Easy Italian 57",
    "source": "Easy Italian",
    "url": "https://www.youtube.com/watch?v=F4XWtchHCx8",
    "playback": {
      "provider": "youtube",
      "videoId": "F4XWtchHCx8"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rotina diária em italiano falado devagar.",
    "prompts": [
      "Identifique horários ou ações da rotina mencionados.",
      "Conte sua própria rotina com três verbos no presente."
    ]
  },
  {
    "id": "it-easy-jobs",
    "lang": "it",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "How Italians Ask What You Do | Easy Italian 272",
    "source": "Easy Italian",
    "url": "https://www.youtube.com/watch?v=PwhwnFNGTDg",
    "playback": {
      "provider": "youtube",
      "videoId": "PwhwnFNGTDg"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre maneiras de perguntar e falar da profissão.",
    "prompts": [
      "Observe duas maneiras de perguntar sobre ocupação.",
      "Crie um diálogo em que duas pessoas falam de trabalho ou estudos."
    ]
  },
  {
    "id": "ko-day6-beautiful",
    "lang": "ko",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "DAY6 \"You Were Beautiful(예뻤어)\" M/V",
    "source": "JYP Entertainment",
    "url": "https://www.youtube.com/watch?v=BS7tz2rAOSA",
    "playback": {
      "provider": "youtube",
      "videoId": "BS7tz2rAOSA"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock coreano sobre lembranças e relações.",
    "prompts": [
      "Identifique expressões associadas à recordação e ao sentimento.",
      "Faça uma descrição breve de uma lembrança positiva usando uma frase própria."
    ]
  },
  {
    "id": "ko-lee-hi-breathe",
    "lang": "ko",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "LEE HI - '한숨 (BREATHE)' M/V",
    "source": "OfficialLEEHI",
    "url": "https://www.youtube.com/watch?v=5iSlfF8TQ9k",
    "playback": {
      "provider": "youtube",
      "videoId": "5iSlfF8TQ9k"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada coreana com tema emocional e acolhimento.",
    "prompts": [
      "Observe expressões que associou a conforto e esforço.",
      "Escreva uma frase de incentivo em coreano para uma situação comum."
    ]
  },
  {
    "id": "ko-taeyeon-i",
    "lang": "ko",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "TAEYEON 태연 'I (feat. Verbal Jint)' MV",
    "source": "SMTOWN",
    "url": "https://www.youtube.com/watch?v=4OrCA1OInoo",
    "playback": {
      "provider": "youtube",
      "videoId": "4OrCA1OInoo"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop coreano com colaboração de rap; imagens e expressão pessoal.",
    "prompts": [
      "Compare a dicção nos trechos cantados e no rap, sem copiar versos.",
      "Descreva como os elementos visuais contribuem para sua interpretação."
    ]
  },
  {
    "id": "ko-intermediate-korea",
    "lang": "ko",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "(SUB/PDF) Korean Podcast Intermediate 한국어 팟캐스트 중급 韓国語 ハングル ポッドキャスト 中級 韩语播客 #1_Korea_한국",
    "source": "JyeJye's Korean Podcast",
    "url": "https://www.youtube.com/watch?v=8oW34SdZczA",
    "playback": {
      "provider": "youtube",
      "videoId": "8oW34SdZczA"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio em coreano sobre a Coreia, com foco em compreensão intermediária.",
    "prompts": [
      "Identifique duas observações sobre o país feitas no episódio.",
      "Formule uma pergunta em coreano sobre um aspecto cultural que queira conhecer."
    ]
  },
  {
    "id": "ko-easy-pets",
    "lang": "ko",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Do you have a pet? | Easy Korean 24",
    "source": "Easy Languages",
    "url": "https://www.youtube.com/watch?v=kcbLFsEOniw",
    "playback": {
      "provider": "youtube",
      "videoId": "kcbLFsEOniw"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre animais de estimação.",
    "prompts": [
      "Identifique dois animais mencionados e uma resposta de cada entrevistado.",
      "Conte se tem ou gostaria de ter um animal de estimação."
    ]
  },
  {
    "id": "ko-sejong-shopping",
    "lang": "ko",
    "kind": "video",
    "levels": [
      "A1",
      "A2"
    ],
    "title": "Sejong Korean Conversation 1 (Ch.5 shopping)_Eng",
    "source": "King Sejong Institute Foundation",
    "url": "https://www.youtube.com/watch?v=opf0kP-F8Sw",
    "playback": {
      "provider": "youtube",
      "videoId": "opf0kP-F8Sw"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Conversa didática de compras no curso oficial da Fundação King Sejong.",
    "prompts": [
      "Reconheça palavras e estruturas usadas em compras.",
      "Crie uma interação curta perguntando o preço de um produto."
    ]
  },
  {
    "id": "en-adele-hello",
    "lang": "en",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Adele - Hello (Official Music Video)",
    "source": "Adele",
    "url": "https://www.youtube.com/watch?v=YQHsXMglC9A",
    "playback": {
      "provider": "youtube",
      "videoId": "YQHsXMglC9A"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Balada britânica; vocabulário de lembrança e comunicação.",
    "prompts": [
      "Reconheça vocabulário relacionado a telefonar, lembrar e comunicar.",
      "Crie uma mensagem curta em inglês para retomar contato com alguém."
    ]
  },
  {
    "id": "en-fleetwood-dreams",
    "lang": "en",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Fleetwood Mac - Dreams (Official Music Video) [4K]",
    "source": "Fleetwood Mac",
    "url": "https://www.youtube.com/watch?v=Y3ywicffOj4",
    "playback": {
      "provider": "youtube",
      "videoId": "Y3ywicffOj4"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock anglófono; linguagem figurada.",
    "prompts": [
      "Observe uma imagem ou comparação que comunique emoção.",
      "Explique sua leitura da canção sem repetir a letra."
    ]
  },
  {
    "id": "en-norah-dont-know",
    "lang": "en",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Norah Jones - Don't Know Why",
    "source": "norahjonesVEVO",
    "url": "https://www.youtube.com/watch?v=tO4dxvguQDk",
    "playback": {
      "provider": "youtube",
      "videoId": "tO4dxvguQDk"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Jazz-pop dos Estados Unidos; dicção e expressão de incerteza.",
    "prompts": [
      "Identifique formas que expressem dúvida ou incerteza.",
      "Crie duas frases em inglês descrevendo algo que você não sabe ao certo."
    ]
  },
  {
    "id": "en-bbc-apps",
    "lang": "en",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Can apps teach you a language? ⏲️ 6 Minute English",
    "source": "BBC Learning English",
    "url": "https://www.youtube.com/watch?v=-XcALxwXJVY",
    "playback": {
      "provider": "youtube",
      "videoId": "-XcALxwXJVY"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio sobre aplicativos de aprendizagem de idiomas.",
    "prompts": [
      "Observe um argumento favorável e uma possível limitação dos apps.",
      "Explique como usaria um aplicativo junto com prática real de conversação."
    ]
  },
  {
    "id": "en-bbc-food",
    "lang": "en",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Learning a new food culture ⏲️ 6 Minute English",
    "source": "BBC Learning English",
    "url": "https://www.youtube.com/watch?v=5kr5ADrMeYU",
    "playback": {
      "provider": "youtube",
      "videoId": "5kr5ADrMeYU"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio da BBC sobre adaptação a uma cultura alimentar diferente.",
    "prompts": [
      "Identifique uma dificuldade relacionada à adaptação alimentar.",
      "Conte como você reagiria a uma comida nova, usando uma estrutura hipotética."
    ]
  },
  {
    "id": "en-bbc-sleep",
    "lang": "en",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Why you need a good night's sleep ⏲️ 6 Minute English",
    "source": "BBC Learning English",
    "url": "https://www.youtube.com/watch?v=j2PdEQpu5js",
    "playback": {
      "provider": "youtube",
      "videoId": "j2PdEQpu5js"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Episódio da BBC sobre a importância do sono.",
    "prompts": [
      "Anote duas informações ou recomendações apresentadas sobre sono.",
      "Explique uma delas em inglês, distinguindo a informação ouvida de sua opinião."
    ]
  },
  {
    "id": "en-easy-idioms",
    "lang": "en",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "12 English Idioms YOU MUST KNOW! | Easy English 120",
    "source": "Easy English",
    "url": "https://www.youtube.com/watch?v=NqRtCXjYNAg",
    "playback": {
      "provider": "youtube",
      "videoId": "NqRtCXjYNAg"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Expressões idiomáticas do inglês contextualizadas.",
    "prompts": [
      "Escolha duas expressões apresentadas e anote seu significado com palavras próprias.",
      "Crie um contexto diferente em que uma das expressões funcionaria naturalmente."
    ]
  },
  {
    "id": "en-easy-jubilee",
    "lang": "en",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "The Queen's Platinum Jubilee | Easy English 123",
    "source": "Easy English",
    "url": "https://www.youtube.com/watch?v=zpn6SxwLe7M",
    "playback": {
      "provider": "youtube",
      "videoId": "zpn6SxwLe7M"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Reportagem de Easy English sobre uma celebração pública britânica.",
    "prompts": [
      "Identifique referências à celebração e opiniões de pessoas entrevistadas.",
      "Compare um evento público britânico com uma tradição do Brasil."
    ]
  },
  {
    "id": "fr-brel-quitte-pas",
    "lang": "fr",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Jacques Brel - Ne me quitte pas (Official Lyric Video)",
    "source": "Jacques Brel",
    "url": "https://www.youtube.com/watch?v=e0esAGxzP6Y",
    "playback": {
      "provider": "youtube",
      "videoId": "e0esAGxzP6Y"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Chanson belga em francês; repetição e pedidos.",
    "prompts": [
      "Reconheça formas relacionadas a pedidos e à repetição.",
      "Explique como o modo de cantar altera a força emocional de um pedido."
    ]
  },
  {
    "id": "fr-cabrel-a-mourir",
    "lang": "fr",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Francis Cabrel - Je l'aime à mourir (Lyrics vidéo officielle)",
    "source": "franciscabrelVEVO",
    "url": "https://www.youtube.com/watch?v=MzvlalfN0Es",
    "playback": {
      "provider": "youtube",
      "videoId": "MzvlalfN0Es"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Chanson francesa; metáforas sobre afeto.",
    "prompts": [
      "Observe como a voz e as imagens figuradas expressam afeto.",
      "Escreva duas frases próprias descrevendo uma relação importante."
    ]
  },
  {
    "id": "fr-clara-grenade",
    "lang": "fr",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Clara Luciani - La grenade (Clip officiel)",
    "source": "ClaraLucianiVEVO",
    "url": "https://www.youtube.com/watch?v=85m-Qgo9_nE",
    "playback": {
      "provider": "youtube",
      "videoId": "85m-Qgo9_nE"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop francês; metáforas e afirmação de identidade.",
    "prompts": [
      "Identifique uma metáfora ou imagem de força que reconheceu.",
      "Descreva a mensagem percebida em francês, sem copiar versos."
    ]
  },
  {
    "id": "fr-indila-derniere-danse",
    "lang": "fr",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Indila - Dernière Danse (Clip Officiel)",
    "source": "IndilaVEVO",
    "url": "https://www.youtube.com/watch?v=K5KAc5CoCuk",
    "playback": {
      "provider": "youtube",
      "videoId": "K5KAc5CoCuk"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop francês; imagens emocionais e movimento.",
    "prompts": [
      "Observe palavras relacionadas a movimento e emoção.",
      "Descreva em francês o ambiente visual do clipe."
    ]
  },
  {
    "id": "fr-innerfrench-08",
    "lang": "fr",
    "kind": "podcast",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "InnerFrench E08 — La vérité sur les Français",
    "source": "InnerFrench / Apple Podcasts",
    "url": "https://podcasts.apple.com/fr/podcast/e08-la-v%C3%A9rit%C3%A9-sur-les-fran%C3%A7ais/id1231472946?i=1000386430932",
    "license": "Episódio público no distribuidor, áudio original disponível; restrição de incorporação observada na página. Apenas link, sem licença de reuso identificada.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Reflexão em francês intermediário sobre estereótipos e diversidade de comportamentos na França.",
    "prompts": [
      "Identifique um estereótipo discutido e a maneira como o apresentador o questiona.",
      "Formule uma opinião cautelosa que respeite diferenças individuais."
    ]
  },
  {
    "id": "fr-easy-cooking",
    "lang": "fr",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "French Eating Habits: What Do They Cook? | Easy French 221",
    "source": "Easy French",
    "url": "https://www.youtube.com/watch?v=N-SqRVLB14I",
    "playback": {
      "provider": "youtube",
      "videoId": "N-SqRVLB14I"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre os hábitos culinários na França.",
    "prompts": [
      "Anote dois pratos ou hábitos culinários citados.",
      "Descreva o que costuma cozinhar e compare com uma resposta ouvida."
    ]
  },
  {
    "id": "fr-easy-job-interview",
    "lang": "fr",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Job Interview in French: Getting Hired at Easy Coffee (Slow French)",
    "source": "Easy French",
    "url": "https://www.youtube.com/watch?v=PjcbR7TxxF8",
    "playback": {
      "provider": "youtube",
      "videoId": "PjcbR7TxxF8"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Simulação de entrevista de emprego em francês lento.",
    "prompts": [
      "Identifique duas perguntas de entrevista e como o candidato responde.",
      "Simule uma resposta curta a uma pergunta sobre suas competências."
    ]
  },
  {
    "id": "fr-easy-paris-cost",
    "lang": "fr",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "How Much Do You Need to Live Like a Parisian? | Easy French 220",
    "source": "Easy French",
    "url": "https://www.youtube.com/watch?v=7PUt9qUxvI8",
    "playback": {
      "provider": "youtube",
      "videoId": "7PUt9qUxvI8"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre custo de vida e cotidiano parisiense.",
    "prompts": [
      "Identifique os gastos ou necessidades de que falam os entrevistados.",
      "Elabore uma frase comparando o custo de dois itens, sem inventar valores."
    ]
  },
  {
    "id": "fr-quebec-stroll",
    "lang": "fr",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "A STROLL DOWN MONT-ROYAL AVENUE (Easy French) | Quebec Comprehensible Input",
    "source": "Wandering French",
    "url": "https://www.youtube.com/watch?v=MTWbvhBFaeM",
    "playback": {
      "provider": "youtube",
      "videoId": "MTWbvhBFaeM"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Caminhada narrada em francês no bairro de Mont-Royal, Quebec.",
    "prompts": [
      "Observe como o narrador descreve lugares e direções na avenida.",
      "Apresente sua rua ou seu bairro em três frases em francês."
    ]
  },
  {
    "id": "es-bomba-estereo-soy-yo",
    "lang": "es",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Bomba Estéreo - Soy Yo (Official Video)",
    "source": "BombaEstereoVEVO",
    "url": "https://www.youtube.com/watch?v=bxWxXncl53U",
    "playback": {
      "provider": "youtube",
      "videoId": "bxWxXncl53U"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop eletrônico colombiano; afirmação de identidade e confiança.",
    "prompts": [
      "Observe a relação entre o ritmo, os gestos e a expressão de identidade.",
      "Descreva uma situação de confiança usando suas próprias palavras."
    ]
  },
  {
    "id": "es-cafe-tacvba-eres",
    "lang": "es",
    "kind": "music",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Café Tacvba - Eres (Video Oficial)",
    "source": "CafeTacubaVEVO",
    "url": "https://www.youtube.com/watch?v=98Akpf1ph2o",
    "playback": {
      "provider": "youtube",
      "videoId": "98Akpf1ph2o"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Rock alternativo mexicano; formas de descrever uma pessoa querida.",
    "prompts": [
      "Reconheça adjetivos ou formas de descrever alguém.",
      "Escreva duas frases originais sobre uma pessoa que admira."
    ]
  },
  {
    "id": "es-easy-cycling",
    "lang": "es",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Do People Cycle in Mexico City? | Easy Spanish 384",
    "source": "Easy Spanish",
    "url": "https://www.youtube.com/watch?v=mhHMzXBc_IE",
    "playback": {
      "provider": "youtube",
      "videoId": "mhHMzXBc_IE"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre mobilidade e bicicleta na Cidade do México.",
    "prompts": [
      "Anote uma vantagem e uma dificuldade mencionadas por ciclistas.",
      "Compare o transporte de bicicleta na sua cidade com o que ouviu."
    ]
  },
  {
    "id": "es-easy-neighbors",
    "lang": "es",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Do Barcelona Locals Get On With their Neighbors? | Easy Spanish 385",
    "source": "Easy Spanish",
    "url": "https://www.youtube.com/watch?v=f7Xo3abyf60",
    "playback": {
      "provider": "youtube",
      "videoId": "f7Xo3abyf60"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre relações de vizinhança em Barcelona.",
    "prompts": [
      "Identifique dois tipos de relação com vizinhos nas entrevistas.",
      "Conte em espanhol como descreveria a convivência na sua rua."
    ]
  },
  {
    "id": "de-helden-denkmal",
    "lang": "de",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Wir Sind Helden - Denkmal (Official Video)",
    "source": "WirsindHeldenVEVO",
    "url": "https://www.youtube.com/watch?v=aC872j2-PDw",
    "playback": {
      "provider": "youtube",
      "videoId": "aC872j2-PDw"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Pop-rock alemão; metáforas, ação e expressão de opinião.",
    "prompts": [
      "Reconheça vocabulário ligado a objetos, monumentos ou ações.",
      "Explique em alemão uma interpretação do título da canção."
    ]
  },
  {
    "id": "de-peter-schilling-major-tom",
    "lang": "de",
    "kind": "music",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Peter Schilling - Major Tom (...völlig losgelöst) (Hit-Sommernacht, 18.08.1984)",
    "source": "Peter Schilling",
    "url": "https://www.youtube.com/watch?v=I20l28CnNaU",
    "playback": {
      "provider": "youtube",
      "videoId": "I20l28CnNaU"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Neue Deutsche Welle; cenário de ficção científica e vocabulário espacial.",
    "prompts": [
      "Reconheça palavras associadas ao espaço ou a uma viagem.",
      "Descreva a situação narrativa com três palavras e uma frase própria."
    ]
  },
  {
    "id": "de-easy-berlin-district",
    "lang": "de",
    "kind": "video",
    "levels": [
      "B1",
      "B2"
    ],
    "title": "Is This Berlin’s Most Alternative District? | Easy German 600",
    "source": "Easy German",
    "url": "https://www.youtube.com/watch?v=JOJ2HhNkA_E",
    "playback": {
      "provider": "youtube",
      "videoId": "JOJ2HhNkA_E"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Reportagem de rua sobre um bairro de Berlim.",
    "prompts": [
      "Identifique dois elementos do bairro descritos na reportagem.",
      "Compare o bairro com um lugar que conhece usando uma frase em alemão."
    ]
  },
  {
    "id": "de-easy-berliners-home",
    "lang": "de",
    "kind": "video",
    "levels": [
      "A2",
      "B1"
    ],
    "title": "Who Do Berliners Live With? | Easy German 601",
    "source": "Easy German",
    "url": "https://www.youtube.com/watch?v=cp0MEmad9Fo",
    "playback": {
      "provider": "youtube",
      "videoId": "cp0MEmad9Fo"
    },
    "license": "Publicação do artista, distribuidor ou produtor identificado; sem licença de reuso constatada. Incorporação indicada pelo oEmbed.",
    "licenseClass": "link-only",
    "verifiedAt": "2026-12-16",
    "note": "Entrevistas sobre com quem os berlinenses moram.",
    "prompts": [
      "Observe expressões usadas para descrever com quem alguém mora.",
      "Conte sua situação de moradia usando o presente e uma preposição adequada."
    ]
  }
];

export const mediaCatalog=[
 {id:'yle-selkouutiset',lang:'fi',kind:'news',levels:['A2','B1'],title:'Yle Selkouutiset · notícias em finlandês simples',source:'Yle',
  url:'https://yle.fi/selkouutiset',license:'Sem declaração de reuso na página; apenas link.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Notícias em texto, rádio e TV em finlandês simplificado (selkosuomi). Leia a notícia, ouça a transmissão e compare.',prompts:GENERIC_PROMPTS},
 {id:'8-sidor',lang:'sv',kind:'news',levels:['A2','B1'],title:'8 Sidor · notícias em sueco fácil',source:'8 Sidor',
  url:'https://8sidor.se/',license:'Sem declaração de reuso na página; apenas link.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Notícias em frases curtas; muitos artigos têm botão "Lyssna" para ouvir o texto.',prompts:GENERIC_PROMPTS},
 {id:'gutenberg-es',lang:'es',kind:'library',levels:['B1','B2','C1','C2'],title:'Projeto Gutenberg · livros em espanhol',source:'Project Gutenberg',
  url:'https://www.gutenberg.org/browse/languages/es',license:'A lista não declara a situação autoral; confira a página de cada livro.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Livros digitais gratuitos, sem cadastro. Escolha contos curtos e use leitura em voz alta.',prompts:GENERIC_PROMPTS},
 {id:'wolne-lektury',lang:'pl',kind:'library',levels:['B1','B2','C1','C2'],title:'Wolne Lektury · biblioteca e audiolivros em polonês',source:'Fundacja Wolne Lektury',
  url:'https://wolnelektury.pl/',license:'A página inicial não declara licença; as regras de uso estão em "Zasady wykorzystania". Apenas link.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Leitura e audiolivros gratuitos, sem cadastro, com notas de rodapé. Procure a seção "Audiobooki" e escolha uma obra curta.',prompts:GENERIC_PROMPTS},
 {id:'aozora-bunko',lang:'ja',kind:'library',levels:['B2','C1','C2'],title:'Aozora Bunko · literatura japonesa em domínio público',source:'Aozora Bunko',
  url:'https://www.aozora.gr.jp/',license:'A página informa obras sem direitos autorais; o uso dos arquivos segue as diretrizes do site. Apenas link.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Biblioteca digital com milhares de obras. Os textos são de nível alto; comece por contos curtos e use a leitura em voz alta.',prompts:GENERIC_PROMPTS},
 {id:'gutenberg-nl',lang:'nl',kind:'library',levels:['B1','B2','C1','C2'],title:'Projeto Gutenberg · livros em holandês',source:'Project Gutenberg',
  url:'https://www.gutenberg.org/browse/languages/nl',license:'A lista não declara a situação autoral; confira a página de cada livro.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Livros digitais gratuitos, sem cadastro. Prefira textos curtos.',prompts:GENERIC_PROMPTS},
 {id:'gutenberg-cs',lang:'cs',kind:'library',levels:['B1','B2','C1','C2'],title:'Projeto Gutenberg · livros em tcheco',source:'Project Gutenberg',
  url:'https://www.gutenberg.org/browse/languages/cs',license:'A lista não declara a situação autoral; confira a página de cada livro.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Acervo pequeno (cerca de uma dúzia de livros). Livros gratuitos, sem cadastro.',prompts:GENERIC_PROMPTS},
 {id:'gutenberg-da',lang:'da',kind:'library',levels:['B1','B2','C1','C2'],title:'Projeto Gutenberg · livros em dinamarquês',source:'Project Gutenberg',
  url:'https://www.gutenberg.org/browse/languages/da',license:'A lista não declara a situação autoral; confira a página de cada livro.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Acervo de cerca de 90 títulos. Livros gratuitos, sem cadastro.',prompts:GENERIC_PROMPTS},
 {id:'gutenberg-pt',lang:'pt',kind:'library',levels:['B1','B2','C1','C2'],title:'Projeto Gutenberg · livros em português',source:'Project Gutenberg',
  url:'https://www.gutenberg.org/browse/languages/pt',license:'A lista não declara a situação autoral; confira a página de cada livro.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Textos em português, incluindo obras históricas; a ortografia pode ser antiga.',prompts:GENERIC_PROMPTS},
 {id:'wikisource-ru',lang:'ru',kind:'library',levels:['B1','B2','C1','C2'],title:'Викитека · biblioteca livre em russo',source:'Wikisource (ru)',
  url:'https://ru.wikisource.org/wiki/%D0%97%D0%B0%D0%B3%D0%BB%D0%B0%D0%B2%D0%BD%D0%B0%D1%8F_%D1%81%D1%82%D1%80%D0%B0%D0%BD%D0%B8%D1%86%D0%B0',license:'A página inicial não mostra licença; a situação autoral varia por texto. Apenas link.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Mais de 500 mil textos em russo. Escolha poemas ou contos curtos e leia em voz alta.',prompts:GENERIC_PROMPTS},
 {id:'etecaj-a1-hr',lang:'hr',kind:'course',levels:['A1'],title:'E-tečaj A1.HR · curso aberto de croata (Universidade de Zagreb)',source:'Universidade de Zagreb / Croaticum',
  url:'https://a1.ffzg.unizg.hr/',license:'Curso gratuito segundo páginas do governo croata; o site não traz licença de reuso e pede login com Facebook ou Google. Apenas link.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'80 unidades de cerca de 45 minutos, em Moodle, com interface em inglês e espanhol. Existe também o nível A2.',prompts:GENERIC_PROMPTS},
 {id:'gutenberg-zh',lang:'zh',kind:'library',levels:['B1','B2','C1','C2'],title:'Projeto Gutenberg · livros em chinês',source:'Project Gutenberg',
  url:'https://www.gutenberg.org/browse/languages/zh',license:'A lista não declara a situação autoral; confira a página de cada livro.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Cerca de 400 entradas, incluindo edições repetidas. Textos literários; use com dicionário.',prompts:GENERIC_PROMPTS},
 {id:'gutenberg-ro',lang:'ro',kind:'library',levels:['B1','B2','C1','C2'],title:'Projeto Gutenberg · livros em romeno',source:'Project Gutenberg',
  url:'https://www.gutenberg.org/browse/languages/ro',license:'A lista não declara a situação autoral; confira a página de cada livro.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Acervo muito pequeno (cinco títulos: contos, poemas e outros).',prompts:GENERIC_PROMPTS},
 {id:'etecaj-a2-hr',lang:'hr',kind:'course',levels:['A2'],title:'E-tečaj A2.HR · curso aberto de croata (Universidade de Zagreb)',source:'Universidade de Zagreb / Croaticum',
  url:'https://a2.ffzg.unizg.hr/',license:'O site não traz licença de reuso; exige login com Facebook ou Google e libera unidades em sequência. Apenas link.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Continuação do A1.HR: 80 unidades de cerca de 45 minutos, em Moodle.',prompts:GENERIC_PROMPTS},
 {id:'goethe-exercicios-a1-a2',lang:'de',kind:'course',levels:['A1','A2'],title:'Goethe-Institut · exercícios gratuitos de alemão (A1–A2)',source:'Goethe-Institut',
  url:'https://www.goethe.de/ins/ca/en/spr/ueb/ele.html',license:'Página informa exercícios gratuitos; sem licença de reuso visível. Apenas link.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Exercícios do nível básico, com diálogos e atividades de escuta. Não verifiquei se há cadastro.',prompts:GENERIC_PROMPTS},
 {id:'videoele',lang:'es',kind:'video',levels:['A1','A2','B1','B2'],title:'VideoELE · vídeos curtos para aprender espanhol',source:'VideoELE',
  url:'https://www.videoele.com/en/Que-es-en.html',license:'Gratuito e sem fins lucrativos; a página não declara licença de reuso. Apenas link.',licenseClass:'link-only',verifiedAt:'2026-12-16',
  note:'Vídeos de 3 a 6 minutos, cada um com transcrição e cadernos de atividades no site. Ótimo para A1–A2.',prompts:GENERIC_PROMPTS},
 librivox('es','LibriVox · audiolivros em espanhol'),
 librivox('de','LibriVox · audiolivros em alemão'),
 librivox('it','LibriVox · audiolivros em italiano'),
 librivox('fr','LibriVox · audiolivros em francês'),
 librivox('en','LibriVox · audiolivros em inglês'),
 ...newMedia20261216,
 ...newMedia20261216Round2,
 ...newMedia20261216Round3,
 ...newMedia20261216Round4,
 ...newMedia20261216Round5,
 ...newMedia20261216Round6
];

// Playback is opt-in and bound to an explicitly verified catalog item.
export function mediaPlayback(e){
 const p=e?.playback;
 if(!p||!['music','video','audio','podcast'].includes(e.kind))return null;
 try{
  const page=new URL(e.url);
  if(page.protocol!=='https:'||page.username||page.password)return null;
  if(p.provider==='youtube'){
   if(page.origin!=='https://www.youtube.com'||page.pathname!=='/watch'||!/^[A-Za-z0-9_-]{11}$/.test(p.videoId||'')||page.searchParams.get('v')!==p.videoId)return null;
   return {provider:'youtube',format:'video',videoId:p.videoId};
  }
  // Only publisher-provided podcast embeds, never arbitrary iframe URLs.
  if(p.provider==='fireside'&&e.kind==='podcast'){
   const shows={
    'https://www.easyspanish.fm':{lang:'es',id:'33SzVKkd'},
    'https://www.easyitalian.fm':{lang:'it',id:'zqkXBwOO'}
   };
   const show=shows[page.origin];
   if(!show||e.lang!==show.lang||!/^\/\d+\/?$/.test(page.pathname)||page.search||page.hash||!/^[A-Za-z0-9_-]{8}$/.test(p.episodeId||''))return null;
   return {provider:'fireside',format:'audio-iframe',src:`https://player.fireside.fm/v3/${show.id}+${p.episodeId}?accent=DC2626&theme=light`};
  }
  if(p.provider==='podbean'&&e.kind==='podcast'){
   if(page.origin!=='https://www.swedishlinguist.com'||e.lang!=='sv'||!/^\/(?:ssp-)?\d+-[a-z0-9-]+\/?$/.test(page.pathname)||page.search||page.hash||!/^[a-z0-9]{5}-[a-f0-9]{7}-pb$/.test(p.episodeId||''))return null;
   return {provider:'podbean',format:'audio-iframe',src:`https://www.podbean.com/player-v2/?i=${p.episodeId}`};
  }
  if(p.provider==='wikimedia'&&['open-license','public-domain'].includes(e.licenseClass)){
   const u=new URL(p.url),format=e.kind==='video'?'video':'audio';
   if(u.origin!=='https://upload.wikimedia.org'||u.username||u.password||u.search||u.hash||page.origin!=='https://commons.wikimedia.org'||!page.pathname.startsWith('/wiki/File:')||p.format!==format)return null;
   const match=u.pathname.match(/^\/wikipedia\/commons\/[a-f0-9]\/[a-f0-9]{2}\/([^/]+)$/);
   if(!match||decodeURIComponent(match[1])!==decodeURIComponent(page.pathname.slice('/wiki/File:'.length))||!(format==='video'?/\.webm$/i:/\.og[ga]$/i).test(match[1]))return null;
   return {provider:'wikimedia',format,src:u.href};
  }
 }catch{}
 return null;
}

export function validateMediaEntry(e,{allowedLangs=MEDIA_LANGS}={}){
 const errs=[];const need=(c,m)=>{if(!c)errs.push(`${e&&e.id||'?'}: ${m}`);};
 if(!e||typeof e!=='object')return ['entrada inválida'];
 need(/^[a-z0-9][a-z0-9-]{2,60}$/.test(e.id||''),'id inválido');
 need(allowedLangs.includes(e.lang),'idioma não suportado');
 need(MEDIA_KINDS.includes(e.kind),'tipo inválido');
 need(Array.isArray(e.levels)&&e.levels.length>0&&e.levels.every(l=>LEVEL.test(l)),'níveis devem ser A1–C2');
 need(typeof e.title==='string'&&e.title.length>=5&&e.title.length<=120,'título inválido');
 need(typeof e.source==='string'&&e.source.length>0,'fonte ausente');
 let u=null;try{u=new URL(e.url);}catch{}
 need(u&&u.protocol==='https:'&&!/^(localhost|127\.|10\.|192\.168\.)/.test(u.hostname)&&u.hostname.includes('.'),'url deve ser https público');
 need(typeof e.license==='string'&&e.license.length>=8,'licença/condição não declarada');
 need(MEDIA_LICENSE_CLASSES.includes(e.licenseClass),'licenseClass inválida');
 need(/^\d{4}-\d{2}-\d{2}$/.test(e.verifiedAt||''),'verifiedAt (AAAA-MM-DD) obrigatório');
 need(Array.isArray(e.prompts)&&e.prompts.length>=2&&e.prompts.every(p=>typeof p==='string'&&p.length>=10&&p.length<=300),'prompts autorais (2+, até 300 caracteres)');
 // nenhum texto de terceiros embutido: campos de conteúdo proibidos
 for(const k of ['text','transcript','lyrics','body'])need(!(k in e),`campo "${k}" proibido (catálogo guarda só link)`);
 need(!('playback' in e)||!!mediaPlayback(e),'player inválido ou incompatível com a fonte');
 need(!e.note||e.note.length<=400,'nota longa demais (parece cópia de conteúdo)');
 return errs;
}

// A mesma fonte pode servir a diferentes idiomas (ex.: filtro de idioma do LibriVox).
// Dentro de um idioma, normalize links do YouTube e títulos Unicode para evitar duplicatas.
function mediaUrlKey(raw){
 try{
  const u=new URL(raw),host=u.hostname.toLowerCase().replace(/^(www\.|m\.)/,'');
  const videoId=host==='youtu.be'?u.pathname.split('/')[1]:
   ['youtube.com','youtube-nocookie.com','music.youtube.com'].includes(host)?
   (u.pathname==='/watch'?u.searchParams.get('v'):u.pathname.match(/^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})\/?$/)?.[1]):null;
  if(/^[A-Za-z0-9_-]{11}$/.test(videoId||''))return 'youtube:'+videoId;
  // Apple Podcasts episode identifiers are stable across storefronts and localized titles.
  if(host==='podcasts.apple.com'){
   const show=u.pathname.match(/\/id(\d+)\/?$/)?.[1],episode=u.searchParams.get('i');
   if(show&&/^\d+$/.test(episode||''))return 'apple-podcast:'+show+':'+episode;
  }
  u.hash='';for(const key of [...u.searchParams.keys()])if(/^utm_/i.test(key)||['fbclid','gclid'].includes(key))u.searchParams.delete(key);
  u.searchParams.sort();
  return host+u.pathname.replace(/\/+$/,'')+u.search;
 }catch{return String(raw||'');}
}
function mediaTitleKey(title){return String(title||'').normalize('NFKC').replace(/\p{Cf}/gu,'').toLocaleLowerCase('und').replace(/[\p{P}\p{S}\s]+/gu,' ').trim();}
export function validateMediaCatalog(list=mediaCatalog,opts){
 const errs=[],seen=new Set(),urls=new Set(),titles=new Set(),players=new Set();
 for(const e of list){
  errs.push(...validateMediaEntry(e,opts));if(!e||typeof e!=='object')continue;
  if(seen.has(e.id))errs.push(`${e.id}: id duplicado`);seen.add(e.id);
  const url=`${e.lang}:${mediaUrlKey(e.url)}`,title=`${e.lang}:${mediaTitleKey(e.title)}`;
  if(urls.has(url))errs.push(`${e.id}: URL/mídia duplicada no idioma`);urls.add(url);
  if(titles.has(title))errs.push(`${e.id}: título duplicado no idioma`);titles.add(title);
  const p=mediaPlayback(e);
  if(p){
   const key=`${e.lang}:${p.provider}:${p.videoId||p.src}`;
   if(players.has(key))errs.push(`${e.id}: player/mídia duplicado no idioma`);players.add(key);
  }
 }
 return errs;
}

export const mediaForLang=(lang,list=mediaCatalog)=>list.filter(e=>e.lang===lang);
export const filterMediaForLang=(lang,{kind='todos',level='todos'}={},list=mediaCatalog)=>
 mediaForLang(lang,list).filter(e=>(kind==='todos'||e.kind===kind)&&(level==='todos'||e.levels.includes(level)));
export const courseLang=locale=>String(locale||'').slice(0,2).toLowerCase();
