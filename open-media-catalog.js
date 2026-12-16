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
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Apenas link ao YouTube.",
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
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Apenas link ao YouTube.",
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
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Apenas link ao YouTube.",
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
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Apenas link ao YouTube.",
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
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Apenas link ao YouTube.",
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
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Apenas link ao YouTube.",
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
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Apenas link ao YouTube.",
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
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Apenas link ao YouTube.",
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
    "license": "Canal oficial ou autorizado; sem licença de reuso identificada. Apenas link ao YouTube.",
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
 ...newMedia20261216
];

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
  u.hash='';for(const key of [...u.searchParams.keys()])if(/^utm_/i.test(key)||['fbclid','gclid'].includes(key))u.searchParams.delete(key);
  u.searchParams.sort();
  return host+u.pathname.replace(/\/+$/,'')+u.search;
 }catch{return String(raw||'');}
}
function mediaTitleKey(title){return String(title||'').normalize('NFKC').toLocaleLowerCase('und').replace(/[\p{P}\p{S}\s]+/gu,' ').trim();}
export function validateMediaCatalog(list=mediaCatalog,opts){
 const errs=[],seen=new Set(),urls=new Set(),titles=new Set();
 for(const e of list){
  errs.push(...validateMediaEntry(e,opts));if(!e||typeof e!=='object')continue;
  if(seen.has(e.id))errs.push(`${e.id}: id duplicado`);seen.add(e.id);
  const url=`${e.lang}:${mediaUrlKey(e.url)}`,title=`${e.lang}:${mediaTitleKey(e.title)}`;
  if(urls.has(url))errs.push(`${e.id}: URL/mídia duplicada no idioma`);urls.add(url);
  if(titles.has(title))errs.push(`${e.id}: título duplicado no idioma`);titles.add(title);
 }
 return errs;
}

export const mediaForLang=(lang,list=mediaCatalog)=>list.filter(e=>e.lang===lang);
export const courseLang=locale=>String(locale||'').slice(0,2).toLowerCase();
