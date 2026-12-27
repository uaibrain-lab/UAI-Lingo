// Oficinas originais UaiBrain Línguas v0.48.0. Referências bibliográficas CLE apenas como matriz de tópicos.
// Não incorpora páginas, enunciados, gabaritos ou trechos dos livros.
export const foundationalGrammarModules=Object.freeze([
  {
    "id": "fondations-possessifs",
    "level": "A1",
    "title": "Possessivos no diálogo",
    "objective": "Escolher mon, ma, mes, ton, ta, tes, son, sa e ses pelo substantivo que vem depois.",
    "theory": "Em francês, o possessivo concorda sobretudo com o nome que acompanha: mon carnet, ma voiture, mes clés. Ele não muda apenas porque o dono é mulher ou homem. Para a pessoa a quem falamos há ton, ta e tes, enquanto son, sa e ses servem para alguém de quem falamos. Diante de um nome feminino singular iniciado por vogal ou h mudo, usa-se mon, ton ou son para facilitar a pronúncia: mon amie. Essa forma não transforma amie em masculino. Em linguagem polida, use votre e vos conforme o número do objeto.",
    "contrast": "Em português, “seu” é ambíguo e muitas vezes escolhemos possessivos olhando para o dono. Em francês, observe primeiro se o substantivo é masculino, feminino ou plural e depois quem possui.",
    "pitfall": "Evite *ma amie e *sa ordinateur: antes de vogal, o possessivo feminino singular é mon/ton/son, e ordinateur é masculino.",
    "examples": [
      {
        "fr": "Mon amie arrive demain.",
        "pt": "Minha amiga chega amanhã."
      },
      {
        "fr": "Elle cherche ses lunettes.",
        "pt": "Ela procura seus óculos."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: «Elle téléphone à ___ amie.»",
        "choices": [
          "sa",
          "son",
          "ses",
          "leur"
        ],
        "answer": 1,
        "why": "Amie é feminino singular iniciado por vogal; antes dele, son é a forma correta."
      },
      {
        "prompt": "Complete: «Tu ranges ___ livres ?»",
        "choices": [
          "ta",
          "ton",
          "ses",
          "tes"
        ],
        "answer": 3,
        "why": "Livres está no plural e a posse é de tu; por isso usamos tes."
      },
      {
        "prompt": "Qual frase está correta (Possessivos no diálogo)?",
        "choices": [
          "Marie aime son frère.",
          "Marie aime sa frère.",
          "Marie aime ses frère.",
          "Marie aime ma frère."
        ],
        "answer": 0,
        "why": "Frère é masculino singular e pertence a Marie; usa-se son."
      }
    ],
    "production": "Escreva quatro frases apresentando sua família ou seus objetos, incluindo um nome feminino iniciado por vogal. Justifique a forma de cada possessivo."
  },
  {
    "id": "fondations-questions",
    "level": "A1",
    "title": "Perguntas: entonação e est-ce que",
    "objective": "Fazer perguntas claras e reconhecer variações entre fala espontânea e escrita formal.",
    "theory": "Uma pergunta total pode ser formada apenas por entonação: Vous partez demain ? Para tornar a intenção explícita sem mudar a ordem básica, use est-ce que: Est-ce que vous partez demain ? A inversão entre verbo e pronome é frequente em contextos mais formais: Partez-vous demain ? Com um termo interrogativo, situe corretamente où, quand, comment ou pourquoi. Em perguntas formais, os sinais escritos e a concordância continuam necessários. O recurso escolhido deve combinar com o interlocutor e com a situação de comunicação.",
    "contrast": "A ordem interrogativa do português costuma permanecer próxima da afirmativa. Em francês, est-ce que funciona como marcador de pergunta e evita inversões difíceis para iniciantes.",
    "pitfall": "Não misture construções: *Est-ce que partez-vous ? combina est-ce que com inversão sem necessidade. Prefira apenas um dos dois padrões.",
    "examples": [
      {
        "fr": "Est-ce que tu travailles samedi ?",
        "pt": "Você trabalha no sábado?"
      },
      {
        "fr": "Où habitez-vous ?",
        "pt": "Onde o senhor mora?"
      }
    ],
    "questions": [
      {
        "prompt": "Qual pergunta usa est-ce que corretamente?",
        "choices": [
          "Est-ce que habites-tu ici ?",
          "Est-ce que tu habites ici ?",
          "Est tu que habites ici ?",
          "Est-ce habites tu ici ?"
        ],
        "answer": 1,
        "why": "Depois de est-ce que mantém-se a ordem sujeito-verbo: tu habites."
      },
      {
        "prompt": "Como perguntar onde alguém mora de modo formal?",
        "choices": [
          "Où vous habitez-vous ?",
          "Où vous habitez est-ce que ?",
          "Où habitez-vous ?",
          "Où est-ce habitez-vous ?"
        ],
        "answer": 2,
        "why": "Où habitez-vous ? utiliza inversão formal correta com vous."
      },
      {
        "prompt": "Qual é uma pergunta total natural em conversa informal?",
        "choices": [
          "Tu viens ce soir ?",
          "Tu viens que ce soir ?",
          "Est-ce viens tu ce soir ?",
          "Vient tu ce soir ?"
        ],
        "answer": 0,
        "why": "Na conversa informal a ordem afirmativa com entonação interrogativa é natural."
      }
    ],
    "production": "Produza um diálogo de seis turnos com duas perguntas de entonação, uma pergunta com est-ce que e uma pergunta com où ou quand."
  },
  {
    "id": "fondations-demonstratifs",
    "level": "A1",
    "title": "Demonstrativos e referência",
    "objective": "Selecionar ce, cet, cette e ces e retomar objetos já identificados.",
    "theory": "O demonstrativo aponta para algo que os interlocutores podem identificar: ce livre, cette table, ces dossiers. A forma cet aparece diante de um nome masculino singular começando por vogal ou h mudo: cet arbre, cet hôtel. Use ce para masculino singular em outros ambientes, cette para feminino singular e ces para o plural de ambos os gêneros. A escolha depende do nome que vem depois, não da distância física do objeto. Para destacar proximidade ou oposição pode-se acrescentar -ci ou -là ao nome: ce livre-ci, ce livre-là.",
    "contrast": "No português, este, esse e aquele distinguem relações de proximidade; o francês usa frequentemente o mesmo demonstrativo para referentes próximos e distantes, recorrendo a -ci e -là quando importa.",
    "pitfall": "Evite *ce arbre e *cet table. Arbre é masculino singular com vogal inicial; table é feminino singular.",
    "examples": [
      {
        "fr": "Cet étudiant présente son projet.",
        "pt": "Este estudante apresenta seu projeto."
      },
      {
        "fr": "Ces affiches sont récentes.",
        "pt": "Esses cartazes são recentes."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: «___ arbre est très vieux.»",
        "choices": [
          "Ce",
          "Cette",
          "Ces",
          "Cet"
        ],
        "answer": 3,
        "why": "Arbre é masculino singular iniciado por vogal: cet arbre."
      },
      {
        "prompt": "Complete: «___ maison est ancienne.»",
        "choices": [
          "Cette",
          "Cet",
          "Ce",
          "Ces"
        ],
        "answer": 0,
        "why": "Maison é feminino singular e pede cette."
      },
      {
        "prompt": "Complete: «___ enfants arrivent.»",
        "choices": [
          "Cette",
          "Ces",
          "Cet",
          "Ce"
        ],
        "answer": 1,
        "why": "Enfants é plural; demonstrativo de plural para ambos os gêneros é ces."
      }
    ],
    "production": "Descreva quatro objetos de uma exposição usando ce, cet, cette e ces. Inclua uma oposição entre duas opções com -ci e -là."
  },
  {
    "id": "fondations-present-er",
    "level": "A1",
    "title": "Presente dos verbos em -er",
    "objective": "Conjugar verbos regulares no presente em situações reais de estudo e trabalho.",
    "theory": "Muitos verbos franceses terminados em -er seguem uma conjugação regular no presente: parler → je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. A terminação escrita nem sempre corresponde a um som distinto; je parle, tu parles, il parle e ils parlent têm grande semelhança fonética. Por isso o pronome sujeito é importante na fala e na escrita. Alguns verbos apresentam ajustes ortográficos: nous mangeons preserva o som de g, enquanto nous commençons preserva o som de c.",
    "contrast": "Em português, as terminações do presente costumam indicar a pessoa mesmo sem sujeito explícito. No francês padrão o pronome normalmente acompanha a forma verbal.",
    "pitfall": "Não generalize a pronúncia da escrita: o -ent de ils parlent não é pronunciado como uma sílaba extra; não escreva *nous mangons.",
    "examples": [
      {
        "fr": "Nous mangeons ensemble à midi.",
        "pt": "Nós almoçamos juntos ao meio-dia."
      },
      {
        "fr": "Elles travaillent à la bibliothèque.",
        "pt": "Elas trabalham na biblioteca."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: «Nous ___ français tous les jours.»",
        "choices": [
          "parlez",
          "parlons",
          "parlent",
          "parles"
        ],
        "answer": 1,
        "why": "Com nous, o presente regular de parler é parlons."
      },
      {
        "prompt": "Complete: «Vous ___ dans ce quartier.»",
        "choices": [
          "habites",
          "habitent",
          "habitez",
          "habite"
        ],
        "answer": 2,
        "why": "Com vous, o verbo habiter termina em -ez."
      },
      {
        "prompt": "Qual forma preserva a pronúncia de manger com nous?",
        "choices": [
          "Nous mangeons.",
          "Nous mangons.",
          "Nous mangent.",
          "Nous mangez."
        ],
        "answer": 0,
        "why": "Mangeons tem e antes de -ons para preservar o som do g."
      }
    ],
    "production": "Escreva sobre sua rotina em seis frases, usando je, nous e ils/elles com verbos em -er, e confira o plural verbal escrito."
  },
  {
    "id": "fondations-partitifs-quantite",
    "level": "A2",
    "title": "Partitivos e expressões de quantidade",
    "objective": "Distinguir du, de la, de l’, des e de em quantidades, preferências e negações.",
    "theory": "Ao mencionar uma quantidade não contada de alimento ou substância, o francês frequentemente usa du, de la e de l’: acheter du pain, boire de l’eau, préparer de la soupe. Quando uma expressão de quantidade precede o nome, aparece geralmente de/d’: beaucoup de pain, un peu d’eau, trop de sucre. Depois de ne… pas, artigos partitivos e indefinidos mudam geralmente para de/d’: je ne bois pas de lait. Já com o artigo definido que indica uma categoria apreciada ou não, a forma permanece: je n’aime pas le lait. Interprete a diferença entre consumir uma quantidade e falar de um alimento em geral.",
    "contrast": "Em português é comum omitir o artigo ao dizer “bebo água” ou “gosto de pão”. Em francês, a escolha depende da interpretação da substância, do nome e da estrutura.",
    "pitfall": "Evite *beaucoup du café em leitura quantitativa não determinada. Distinga de café após beaucoup e du café quando há partitivo.",
    "examples": [
      {
        "fr": "Il boit de l’eau après le sport.",
        "pt": "Ele bebe água após o esporte."
      },
      {
        "fr": "Nous n’avons pas de farine.",
        "pt": "Nós não temos farinha."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: «Elle achète ___ beurre.»",
        "choices": [
          "du",
          "de la",
          "des",
          "le de"
        ],
        "answer": 0,
        "why": "Beurre é masculino singular e aparece como quantidade indeterminada: du beurre."
      },
      {
        "prompt": "Complete: «Il faut beaucoup ___ patience.»",
        "choices": [
          "de la",
          "du",
          "de",
          "des"
        ],
        "answer": 2,
        "why": "Depois de beaucoup no sentido quantitativo, a estrutura usual é beaucoup de patience."
      },
      {
        "prompt": "Complete: «Je ne prends pas ___ sucre.»",
        "choices": [
          "du",
          "de la",
          "des",
          "de"
        ],
        "answer": 3,
        "why": "Com ne… pas, o partitivo é normalmente substituído por de."
      }
    ],
    "production": "Elabore uma lista de compras e um diálogo em que você recusa dois produtos, pede uma quantidade e comenta uma preferência geral."
  },
  {
    "id": "fondations-pronominaux-routine",
    "level": "A2",
    "title": "Verbos pronominais: rotina e tempo",
    "objective": "Conjugar se lever, se préparer e se coucher, inclusive em negação.",
    "theory": "Os verbos pronominais acompanham um pronome reflexivo que combina com o sujeito: je me lève, tu te lèves, elle se lève, nous nous levons, vous vous levez, ils se lèvent. Em uma frase negativa simples, ne vem antes do reflexivo e pas depois do verbo conjugado: je ne me couche pas tôt. Quando o verbo está no infinitivo após outro conjugado, o reflexivo acompanha o infinitivo: je vais me préparer. Nem todo verbo com se descreve uma ação fisicamente voltada ao sujeito; há empregos lexicais que exigem atenção ao significado.",
    "contrast": "Em português, alguns verbos de rotina não precisam de pronome: “levanto cedo”. Em francês, se lever usa obrigatoriamente me, te, se etc. na construção pronominal.",
    "pitfall": "Não separe o reflexivo de seu infinitivo como em *je me vais préparer; diga je vais me préparer.",
    "examples": [
      {
        "fr": "Je me lève à sept heures.",
        "pt": "Eu me levanto às sete horas."
      },
      {
        "fr": "Nous ne nous couchons pas tard.",
        "pt": "Nós não nos deitamos tarde."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: «Tu ___ lèves tôt ?»",
        "choices": [
          "se",
          "te",
          "me",
          "nous"
        ],
        "answer": 1,
        "why": "Com tu, o pronome reflexivo correto é te."
      },
      {
        "prompt": "Qual negação é correta?",
        "choices": [
          "Je me ne couche pas tôt.",
          "Je ne couche me pas tôt.",
          "Je ne me couche pas tôt.",
          "Je ne me pas couche tôt."
        ],
        "answer": 2,
        "why": "A negação envolve o conjunto pronome reflexivo + verbo: ne me couche pas."
      },
      {
        "prompt": "Complete: «Demain, elle va ___ préparer.»",
        "choices": [
          "se",
          "te",
          "me",
          "nous"
        ],
        "answer": 0,
        "why": "O reflexivo do infinitivo se préparer concorda com elle: se."
      }
    ],
    "production": "Descreva seu início e seu final de dia com quatro verbos pronominais; inclua uma ação negada e um plano para amanhã."
  },
  {
    "id": "fondations-cod-coi",
    "level": "A2",
    "title": "Pronomes diretos e indiretos",
    "objective": "Distinguir le/la/les de lui/leur pela regência do verbo.",
    "theory": "Um complemento de objeto direto responde ao alvo do verbo sem preposição: voir Paul → le voir, acheter des billets → les acheter. Um complemento indireto introduzido por à em certos verbos pode ser retomado por lui ou leur: téléphoner à Paul → lui téléphoner, parler aux voisins → leur parler. O pronome normalmente precede o verbo conjugado: je la connais, je lui écris. Com infinitivo depois de outro verbo, o pronome pode preceder esse infinitivo: je vais lui téléphoner. Para escolher a forma, reescreva a frase com o complemento completo e confirme a regência do verbo.",
    "contrast": "Em português coloquial, “ver ele” e “telefonar para ele” podem soar estruturalmente semelhantes. Em francês, o verbo determina se a retomada usa le ou lui.",
    "pitfall": "Não escolha lui só porque o referente é pessoa. Voir une amie → la voir; parler à une amie → lui parler.",
    "examples": [
      {
        "fr": "Je la vois chaque semaine.",
        "pt": "Eu a vejo toda semana."
      },
      {
        "fr": "Je leur écris demain.",
        "pt": "Eu escrevo para eles amanhã."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: «Je connais Léa. Je ___ connais.»",
        "choices": [
          "la",
          "lui",
          "leur",
          "en"
        ],
        "answer": 0,
        "why": "Connaître rege objeto direto: la conhece Léa."
      },
      {
        "prompt": "Complete: «Je téléphone à mes parents. Je ___ téléphone.»",
        "choices": [
          "les",
          "le",
          "leur",
          "la"
        ],
        "answer": 2,
        "why": "Téléphoner à pede complemento indireto, e mes parents é plural: leur."
      },
      {
        "prompt": "Complete: «Nous allons parler à Luc. Nous allons ___ parler.»",
        "choices": [
          "le",
          "la",
          "lui",
          "les"
        ],
        "answer": 2,
        "why": "O pronome indireto lui vem antes do infinitivo parler."
      }
    ],
    "production": "Escreva quatro pares de frases: primeiro com complemento nominal explícito e depois com pronome. Use ao menos dois verbos transitivos diretos e dois com à."
  },
  {
    "id": "fondations-comparatifs",
    "level": "A2",
    "title": "Comparação e superlativo",
    "objective": "Construir comparações de qualidade e quantidade sem confundir mieux e meilleur.",
    "theory": "Para comparar uma qualidade expressa por adjetivo, use plus, aussi ou moins … que: cette rue est plus calme que l’autre. Para comparar uma ação, um advérbio pode receber plus, aussi ou moins: elle parle plus clairement que moi. Meilleur é comparativo de bon, enquanto mieux é comparativo de bien: ce plat est meilleur; il cuisine mieux. Para indicar o grau máximo dentro de um conjunto, combine artigo definido com plus ou moins, ajustando-o ao nome: la solution la plus simple. Comparações precisam deixar claro qual dimensão está sendo comparada.",
    "contrast": "O português distingue “melhor” adjetivo e advérbio de maneira menos explícita. Em francês, pergunte se você qualifica um nome (meilleur) ou modifica uma ação (mieux).",
    "pitfall": "Não escreva *plus meilleur ou *plus mieux: ambas as formas já são comparativas.",
    "examples": [
      {
        "fr": "Cette route est moins longue que l’autre.",
        "pt": "Esta estrada é menos longa que a outra."
      },
      {
        "fr": "Il explique mieux que moi.",
        "pt": "Ele explica melhor do que eu."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: «Elle chante ___ que moi.»",
        "choices": [
          "meilleure",
          "mieux",
          "le meilleur",
          "bon"
        ],
        "answer": 1,
        "why": "Chanter é verbo; o advérbio comparativo apropriado é mieux."
      },
      {
        "prompt": "Complete: «C’est une ___ idée.»",
        "choices": [
          "mieux",
          "plus meilleure",
          "meilleure",
          "bien"
        ],
        "answer": 2,
        "why": "Idée é substantivo; meilleure modifica um nome feminino."
      },
      {
        "prompt": "Complete: «C’est ___ solution la plus simple.»",
        "choices": [
          "la",
          "une de",
          "le",
          "des"
        ],
        "answer": 0,
        "why": "O artigo feminino singular la acompanha solution no superlativo."
      }
    ],
    "production": "Compare dois meios de transporte e duas maneiras de estudar. Use plus, moins, aussi, meilleur e mieux em frases completas."
  },
  {
    "id": "fondations-relatifs-dont",
    "level": "B1",
    "title": "Relativos: dont e ce qui/ce que",
    "objective": "Retomar corretamente ideias introduzidas por de e distinguir sujeito de objeto numa oração relativa.",
    "theory": "O pronome dont retoma um complemento introduzido por de: parler d’un projet → le projet dont on parle. Ele também pode indicar relação com um nome, como la personne dont je connais la sœur. Já ce qui e ce que retomam uma ideia sem antecedente nominal expresso: ce qui m’intéresse é o sujeito de intéresse; ce que je cherche é o objeto de cherche. Essas construções ajudam a escrever textos mais coesos sem repetir palavras. Em cada caso, identifique o papel sintático do termo retomado antes de escolher o pronome.",
    "contrast": "Em português “que” cobre muitas funções relativas. Em francês, que, qui, dont, ce qui e ce que exigem atenção à preposição e ao papel de sujeito ou complemento.",
    "pitfall": "Evite *le livre que je parle: parler de exige dont. Também não use ce que para o sujeito de um verbo que ainda não possui sujeito expresso.",
    "examples": [
      {
        "fr": "Voici le livre dont je t’ai parlé.",
        "pt": "Este é o livro de que falei."
      },
      {
        "fr": "Ce qui me plaît, c’est la clarté.",
        "pt": "O que me agrada é a clareza."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: «C’est un sujet ___ nous discutons souvent.»",
        "choices": [
          "qui",
          "que",
          "dont",
          "où"
        ],
        "answer": 2,
        "why": "Discuter de um assunto permite a retomada por dont."
      },
      {
        "prompt": "Complete: «___ m’inquiète, c’est le retard.»",
        "choices": [
          "Ce qui",
          "Ce que",
          "Dont",
          "Que"
        ],
        "answer": 0,
        "why": "A ideia retomada funciona como sujeito de inquiète: ce qui."
      },
      {
        "prompt": "Complete: «Je sais ___ tu veux.»",
        "choices": [
          "ce qui",
          "dont",
          "qui",
          "ce que"
        ],
        "answer": 3,
        "why": "Na oração tu veux, o elemento retomado é objeto direto: ce que."
      }
    ],
    "production": "Escreva um parágrafo sobre uma decisão importante usando dois relativos com dont e uma frase com ce qui ou ce que. Explique o papel de cada pronome."
  },
  {
    "id": "fondations-si-irreel",
    "level": "B1",
    "title": "Hipótese irreal: si + imparfait",
    "objective": "Diferenciar um plano viável de uma situação imaginada no presente.",
    "theory": "Uma condição aberta pode usar si + présent e futur: si nous partons tôt, nous arriverons à l’heure. Quando apresentamos um cenário imaginário, pouco provável ou contrário à situação atual, a construção comum é si + imparfait, com conditionnel présent na consequência: si j’avais davantage de temps, je lirais chaque jour. Aqui o imparfait não indica necessariamente um passado real; participa da construção hipotética. O conditionnel descreve a consequência dependente daquela condição. A interpretação depende do contexto, e nem toda frase com imparfait é uma hipótese.",
    "contrast": "Em português, “se eu tivesse, eu faria” ajuda a reconhecer a construção, mas é necessário observar o tempo em cada oração francesa e evitar a troca das funções.",
    "pitfall": "Não use *si j’aurais le temps nesta construção. Depois de si, empregue imparfait: si j’avais le temps.",
    "examples": [
      {
        "fr": "Si elle avait une voiture, elle voyagerait davantage.",
        "pt": "Se ela tivesse carro, viajaria mais."
      },
      {
        "fr": "Si nous habitions ici, nous irions à pied.",
        "pt": "Se morássemos aqui, iríamos a pé."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: «Si j’___ plus de temps, je lirais davantage.»",
        "choices": [
          "aurais",
          "ai",
          "avais",
          "aurai"
        ],
        "answer": 2,
        "why": "Si + imparfait marca a condição imaginada: si j’avais."
      },
      {
        "prompt": "Complete: «Si tu étais libre, nous ___ au cinéma.»",
        "choices": [
          "irions",
          "allons",
          "sommes allés",
          "allions"
        ],
        "answer": 0,
        "why": "A consequência imaginada usa conditionnel présent: nous irions."
      },
      {
        "prompt": "Qual hipótese segue o padrão de situação irreal?",
        "choices": [
          "Si j’aurais faim, je mangerais.",
          "Si je pouvais, je voyagerais.",
          "Si je pourrai, je voyagerai.",
          "Si je peux, je voyageais."
        ],
        "answer": 1,
        "why": "Si je pouvais usa imparfait e je voyagerais usa conditionnel présent."
      }
    ],
    "production": "Escreva três hipóteses sobre mudanças em sua cidade, distinguindo explicitamente uma condição factível e duas situações imaginárias."
  },
  {
    "id": "fondations-interrogation-indirecte",
    "level": "B1",
    "title": "Pergunta indireta e ordem da frase",
    "objective": "Transformar perguntas em relatos sem manter inversão interrogativa indevida.",
    "theory": "Quando uma pergunta se transforma em complemento de um verbo como demander ou savoir, a ordem costuma voltar à de uma oração afirmativa. Uma pergunta sim/não introduz-se com si: elle demande si la réunion commence. Quando a pergunta começa por où, pourquoi ou quand, o mesmo termo pode introduzir a oração indireta: il demande où tu travailles. A construção preserva a pergunta como conteúdo, mas não precisa repetir est-ce que ou inversão: não se diz normalmente *elle demande où travailles-tu. Na escrita formal, observe a concordância dos tempos e os referentes pessoais.",
    "contrast": "Em português também é possível perguntar indiretamente “onde você mora”, mas em francês a inversão da pergunta direta não acompanha a oração dependente.",
    "pitfall": "Evite *je voudrais savoir est-ce que vous venez. Depois de savoir, use si vous venez para uma pergunta total.",
    "examples": [
      {
        "fr": "Je voudrais savoir si la bibliothèque est ouverte.",
        "pt": "Gostaria de saber se a biblioteca está aberta."
      },
      {
        "fr": "Il demande quand le train part.",
        "pt": "Ele pergunta quando o trem parte."
      }
    ],
    "questions": [
      {
        "prompt": "Qual pergunta indireta está correta?",
        "choices": [
          "Je sais où habites-tu.",
          "Je sais où est-ce que tu habites.",
          "Je sais où tu habites.",
          "Je sais où habites est-ce que tu."
        ],
        "answer": 2,
        "why": "A oração indireta usa ordem sujeito-verbo: où tu habites."
      },
      {
        "prompt": "Complete: «Elle demande ___ nous venons demain.»",
        "choices": [
          "si",
          "que",
          "où",
          "qui"
        ],
        "answer": 0,
        "why": "Pergunta sim/não relatada introduz-se com si."
      },
      {
        "prompt": "Qual transformação de “Pourquoi partez-vous ?” está correta?",
        "choices": [
          "Il demande pourquoi partez-vous.",
          "Il demande pourquoi vous partez.",
          "Il demande est-ce que pourquoi vous partez.",
          "Il demande pourquoi partez vous ?"
        ],
        "answer": 1,
        "why": "Na pergunta indireta, pourquoi introduz uma oração sem inversão."
      }
    ],
    "production": "Imagine uma entrevista: transforme quatro perguntas diretas em indiretas e indique quando a estrutura pede si ou um termo interrogativo."
  },
  {
    "id": "fondations-connecteurs-raisonnement",
    "level": "B1",
    "title": "Conectores: causa, consequência e contraste",
    "objective": "Organizar um parágrafo distinguindo explicação, resultado e oposição.",
    "theory": "Parce que introduz uma causa dentro de uma frase: nous sommes partis parce que la salle fermait. Donc, par conséquent e c’est pourquoi podem apresentar uma conclusão ou consequência, enquanto pourtant e cependant introduzem contraste com a expectativa criada anteriormente. Unir frases com conectores não basta para criar um bom argumento; é necessário que a relação de sentido seja plausível. Em um texto, a escolha do conector deve deixar claro se o segundo enunciado explica, resulta do primeiro ou o contraria. Na fala cotidiana, alors também pode organizar uma consequência em registro mais espontâneo.",
    "contrast": "Em português, “então” pode indicar consequência, sequência temporal ou retomada de fala. O francês usa conectores com distribuições específicas que precisam ser aprendidas em contexto.",
    "pitfall": "Não use pourtant para uma consequência esperada ou donc para uma oposição. A coesão depende de uma relação lógica reconhecível entre as ideias.",
    "examples": [
      {
        "fr": "La route est fermée ; nous prendrons donc un autre chemin.",
        "pt": "A estrada está fechada; portanto, seguiremos por outro caminho."
      },
      {
        "fr": "Il pleut ; pourtant, la fête continue.",
        "pt": "Chove; mesmo assim, a festa continua."
      }
    ],
    "questions": [
      {
        "prompt": "Complete com contraste: «Il est malade ; ___, il vient travailler.»",
        "choices": [
          "donc",
          "parce que",
          "pourtant",
          "ainsi"
        ],
        "answer": 2,
        "why": "Pourtant introduz um fato contrário à expectativa criada pela doença."
      },
      {
        "prompt": "Complete: «La bibliothèque est fermée ; ___ nous étudierons chez nous.»",
        "choices": [
          "donc",
          "malgré",
          "quoique",
          "parce"
        ],
        "answer": 0,
        "why": "Donc introduz uma consequência coerente com o fechamento da biblioteca."
      },
      {
        "prompt": "Complete com causa: «Elle est rentrée tôt ___ elle était fatiguée.»",
        "choices": [
          "pourtant",
          "donc",
          "toutefois",
          "parce qu’"
        ],
        "answer": 3,
        "why": "Parce qu’ introduz a razão da volta antecipada, antes de elle."
      }
    ],
    "production": "Escreva um argumento curto sobre estudo presencial ou remoto. Inclua uma causa, uma consequência e um contraste, depois verifique se cada relação é logicamente defensável."
  }
]);
