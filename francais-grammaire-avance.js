// Conteúdo pedagógico original UaiBrain Línguas v0.43.0.
// Temas do nível avançado de gramática consultados apenas como referência; nenhuma página,
// exercício, exemplo, figura ou redação da CLE International foi reproduzida.
export const advancedGrammarModules = Object.freeze([
  {
    "id": "articles-interpretacao",
    "level": "C1",
    "title": "Artigos e ponto de vista",
    "objective": "Distinguir referência genérica, ocorrência particular e pressuposição no texto.",
    "theory": "A escolha do artigo não depende apenas de gênero e número: ela informa como o leitor identifica o referente. Um artigo indefinido pode introduzir uma entidade ainda não conhecida; o definido pode retomar essa entidade ou designar uma categoria inteira. Compare “un projet a été retenu” com “le projet sera présenté demain”: a segunda formulação pressupõe que o interlocutor já consiga identificar o projeto. Em um texto argumentativo, verifique se a referência está clara antes de trocar os artigos.",
    "contrast": "Em português também alternamos “um” e “o”, mas o francês usa artigos em construções próprias. A tradução palavra por palavra não substitui a análise de informação nova ou compartilhada.",
    "pitfall": "Não atribua sempre valor genérico a le: o contexto pode fazê-lo designar um referente específico, já mencionado ou único na situação.",
    "examples": [
      {
        "fr": "Une proposition a été déposée. La proposition sera discutée vendredi.",
        "pt": "Uma proposta foi apresentada. A proposta será discutida na sexta-feira."
      },
      {
        "fr": "Les bibliothèques jouent un rôle social important.",
        "pt": "As bibliotecas desempenham um papel social importante."
      }
    ],
    "questions": [
      {
        "prompt": "Um relatório apresenta pela primeira vez uma proposta ainda não identificada. Qual início é adequado?",
        "choices": [
          "Une proposition a été soumise.",
          "La proposition déjà mentionnée a été soumise.",
          "Les proposition a été soumise.",
          "Cette proposition-ci a été soumise auparavant."
        ],
        "answer": 0,
        "why": "Une introduz uma proposta sem pressupor referência anterior."
      },
      {
        "prompt": "Retomando “une enquête” já mencionada, escolha a continuação correta.",
        "choices": [
          "Un enquête révèle une différence notable.",
          "L’enquête révèle une différence notable.",
          "La enquête révèle une différence notable.",
          "Des enquête révèle une différence notable."
        ],
        "answer": 1,
        "why": "O referente é retomado e enquête começa por vogal, portanto l’enquête."
      },
      {
        "prompt": "Para expressar uma generalização sobre bibliotecas, sem limitar a uma biblioteca específica:",
        "choices": [
          "Une bibliothèque précise favorise l’accès à la lecture.",
          "Cette bibliothèque du quartier ferme demain.",
          "Les bibliothèques favorisent l’accès à la lecture.",
          "La bibliothèque dont nous parlions ferme demain."
        ],
        "answer": 2,
        "why": "O plural definido les pode designar a categoria das bibliotecas em geral."
      }
    ],
    "production": "Escreva um parágrafo sobre uma política cultural: apresente uma medida desconhecida e retome-a duas vezes sem deixar referência ambígua.",
    "reviewPoints": [
      "A primeira menção introduz o referente de maneira inteligível.",
      "Cada retomada aponta a algo identificável.",
      "As generalizações não são confundidas com casos particulares."
    ]
  },
  {
    "id": "modalisation-probabilite",
    "level": "C1",
    "title": "Grau de certeza e modalização",
    "objective": "Ajustar a força de uma conclusão às evidências disponíveis.",
    "theory": "Em francês, advérbios, verbos e construções condicionais podem sinalizar níveis diferentes de compromisso com uma afirmação. “Il semble que”, “probablement” e “il est certain que” não expressam o mesmo grau de certeza. Em textos de análise, diferencie dado observado, interpretação e hipótese. Ao anunciar um resultado ainda não confirmado, o condicional de informação reportada pode indicar reserva, sobretudo em registro jornalístico, sem transformar a informação em fato comprovado.",
    "contrast": "Em português usamos “parece”, “provavelmente” e “teria”; a equivalência exige atenção ao contexto. O condicional francês pode ser temporal, hipotético ou uma marca de prudência informativa.",
    "pitfall": "Não use uma construção de certeza absoluta se a própria fonte declara limitações; isso altera o sentido da informação original.",
    "examples": [
      {
        "fr": "Selon plusieurs témoins, la réunion aurait été reportée.",
        "pt": "Segundo várias testemunhas, a reunião teria sido adiada."
      },
      {
        "fr": "Les résultats semblent confirmer cette tendance, sans la démontrer.",
        "pt": "Os resultados parecem confirmar essa tendência, sem demonstrá-la."
      }
    ],
    "questions": [
      {
        "prompt": "Uma fonte ainda não verificou a notícia. Qual frase mantém essa ressalva?",
        "choices": [
          "La réunion a forcément été annulée.",
          "La réunion est incontestablement annulée.",
          "Il est prouvé que la réunion est annulée.",
          "La réunion aurait été annulée, selon la presse locale."
        ],
        "answer": 3,
        "why": "Aurait été e selon atribuem a notícia a uma fonte e mantêm a reserva."
      },
      {
        "prompt": "Qual expressão comunica certeza explícita, em vez de probabilidade?",
        "choices": [
          "Il est certain que la mesure entrera en vigueur.",
          "Il est possible que la mesure entre en vigueur.",
          "Il se peut que la mesure entre en vigueur.",
          "La mesure entrerait en vigueur, selon certaines sources."
        ],
        "answer": 0,
        "why": "Il est certain que afirma explicitamente alto compromisso com o enunciado."
      },
      {
        "prompt": "Para preservar a diferença entre observação e hipótese, escolha a formulação mais cuidadosa.",
        "choices": [
          "Les données prouvent que la cause est connue.",
          "Les données indiquent une hausse; son origine reste à établir.",
          "La hausse démontre nécessairement une seule cause.",
          "Aucune vérification n’est utile après cette hausse."
        ],
        "answer": 1,
        "why": "A frase distingue o aumento observado da explicação causal ainda não estabelecida."
      }
    ],
    "production": "Redija uma síntese de um relatório hipotético em cinco frases: separe duas observações, duas interpretações e uma limitação explícita.",
    "reviewPoints": [
      "As afirmações refletem o grau real de evidência.",
      "Fontes e hipóteses são identificadas.",
      "A linguagem não transforma possibilidades em certezas."
    ]
  },
  {
    "id": "subjonctif-interpreta",
    "level": "C1",
    "title": "Indicatif e subjonctif: posição do falante",
    "objective": "Escolher o modo verbal considerando afirmação, dúvida e avaliação.",
    "theory": "O subjonctif não equivale simplesmente a “evento irreal”. Ele aparece em estruturas que enquadram um fato como desejado, necessário, temido ou avaliado: “il faut que”, “bien que”. O indicatif costuma acompanhar uma afirmação assumida como informação: “je constate que”. A escolha depende da construção e, em certos verbos de opinião, da polaridade e da intenção discursiva. Aprenda cada construção com um exemplo completo em vez de aplicar uma regra de “certeza = indicativo” a todos os casos.",
    "contrast": "O subjuntivo do português fornece pistas, mas nem sempre as mesmas construções o selecionam. O francês distingue ainda a forma usada após certains verbes e expressões de avaliação.",
    "pitfall": "Não faça de bien que + indicatif uma regra: no uso normativo escrito, a concessiva bien que é seguida do subjonctif.",
    "examples": [
      {
        "fr": "Bien qu’il soit tard, nous poursuivons la discussion.",
        "pt": "Embora esteja tarde, continuamos a discussão."
      },
      {
        "fr": "Je constate que vous avez examiné toutes les pièces.",
        "pt": "Constato que vocês examinaram todos os documentos."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: “Bien que le dossier ___ incomplet, il a été accepté.”",
        "choices": [
          "est",
          "sera",
          "soit",
          "était"
        ],
        "answer": 2,
        "why": "Bien que introduz concessão e seleciona subjonctif: soit."
      },
      {
        "prompt": "Complete a constatação factual: “Je constate que le rapport ___ prêt.”",
        "choices": [
          "soit",
          "être",
          "serait été",
          "est"
        ],
        "answer": 3,
        "why": "Constater que, em uma afirmação factual direta, pede normalmente indicatif."
      },
      {
        "prompt": "Escolha a formulação correta de necessidade no presente.",
        "choices": [
          "Il faut que nous prenions une décision.",
          "Il faut que nous prenons une décision.",
          "Il faut que nous prendre une décision.",
          "Il faut que nous prendrons une décision."
        ],
        "answer": 0,
        "why": "Il faut que seleciona subjonctif; prenions é sua forma para nous."
      }
    ],
    "production": "Escreva uma proposta de reunião que inclua uma constatação, uma exigência e uma concessão. Explique por que escolheu cada modo verbal.",
    "reviewPoints": [
      "Cada modo corresponde à construção sintática usada.",
      "A justificativa separa avaliação de observação.",
      "As formas de subjonctif foram verificadas para pessoa e número."
    ]
  },
  {
    "id": "passive-information",
    "level": "C1",
    "title": "Passiva e organização da informação",
    "objective": "Escolher entre voz ativa e passiva conforme o foco e a responsabilidade.",
    "theory": "A voz passiva permite colocar o paciente de uma ação na posição de sujeito: “le règlement a été modifié”. Pode ser útil quando o tema do parágrafo é o documento, não o agente. Mas a passiva também pode esconder uma responsabilidade relevante. Ao redigir textos institucionais, analise se o agente precisa ser nomeado por “par”. Nem todo uso de être + particípio descreve um acontecimento passivo; em alguns contextos há leitura de estado, e a interpretação depende do verbo e do contexto.",
    "contrast": "O português permite “foi modificado”, mas nem sempre convém preservar a passiva na tradução. O critério deve ser clareza do agente, foco informativo e leitura natural.",
    "pitfall": "Evite esconder deliberadamente quem decidiu quando isso for essencial à responsabilidade pelo ato; a gramática não substitui a transparência.",
    "examples": [
      {
        "fr": "Le calendrier a été modifié par la commission.",
        "pt": "O calendário foi alterado pela comissão."
      },
      {
        "fr": "La commission a modifié le calendrier après consultation.",
        "pt": "A comissão alterou o calendário após consulta."
      }
    ],
    "questions": [
      {
        "prompt": "Transforme “La commission publiera les résultats” em passiva no futuro, mantendo o agente.",
        "choices": [
          "Les résultats ont publié la commission.",
          "Les résultats seront publiés par la commission.",
          "Les résultats sont publier par la commission.",
          "La commission sera publiée par les résultats."
        ],
        "answer": 1,
        "why": "A passiva do futuro usa seront + participe passé e par para o agente."
      },
      {
        "prompt": "Qual frase explicita quem assumiu a decisão?",
        "choices": [
          "La proposition a été refusée.",
          "Un refus a été enregistré.",
          "Le comité a refusé la proposition.",
          "Il a été décidé de refuser la proposition."
        ],
        "answer": 2,
        "why": "Na ativa, le comité identifica diretamente o responsável."
      },
      {
        "prompt": "Qual frase mantém o foco no documento e nomeia o agente?",
        "choices": [
          "Les évaluateurs corrigent le rapport peut-être.",
          "Le rapport a corrigé les évaluateurs.",
          "Le rapport sera corrige par les évaluateurs.",
          "Le rapport a été corrigé par les évaluateurs."
        ],
        "answer": 3,
        "why": "A estrutura a été corrigé concorda com rapport e mantém par les évaluateurs."
      }
    ],
    "production": "Reescreva uma notícia institucional em duas versões: uma com o processo em foco e outra com a instituição responsável em foco. Compare os efeitos.",
    "reviewPoints": [
      "O agente aparece quando é relevante.",
      "A concordância e o tempo da passiva estão corretos.",
      "A mudança de voz não altera o acontecimento narrado."
    ]
  },
  {
    "id": "relatifs-precision",
    "level": "C1",
    "title": "Relativos e antecedentes complexos",
    "objective": "Usar dont, auquel e duquel sem perder as relações sintáticas.",
    "theory": "O pronome relativo depende da função e da preposição exigida pela construção. Em “le sujet dont nous parlons”, parler de justifica dont. Em “la proposition à laquelle je réponds”, répondre à exige uma forma de lequel precedida de à. O antecedente pode ser pessoa, objeto ou ideia; identifique primeiro a regência do verbo, depois gênero e número. Certas locuções prepositivas exigem duquel em lugar de dont. Prefira frases mais curtas quando uma cadeia de relativos comprometer a leitura.",
    "contrast": "O português usa frequentemente “que” em lugares onde o francês necessita dont ou à laquelle. Traduzir “que” automaticamente apaga a regência francesa.",
    "pitfall": "Não trate dont e duquel como substitutos livres: a preposição de exigida por um verbo e uma locução prepositiva não produzem sempre a mesma escolha.",
    "examples": [
      {
        "fr": "Le principe auquel je fais référence est déjà connu.",
        "pt": "O princípio ao qual me refiro já é conhecido."
      },
      {
        "fr": "Voici les questions dont nous avons discuté.",
        "pt": "Eis as questões de que discutimos."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: “La question ___ nous avons parlé reste ouverte.”",
        "choices": [
          "dont",
          "que",
          "auquel",
          "où"
        ],
        "answer": 0,
        "why": "Parler de quelque chose leva ao relativo dont."
      },
      {
        "prompt": "Complete: “La décision ___ elle s’oppose est récente.”",
        "choices": [
          "dont",
          "à laquelle",
          "que",
          "duquel"
        ],
        "answer": 1,
        "why": "S’opposer à exige à laquelle para decisão feminina singular."
      },
      {
        "prompt": "Complete: “Le projet au sujet ___ nous débattons est public.”",
        "choices": [
          "dont",
          "auquel",
          "duquel",
          "que"
        ],
        "answer": 2,
        "why": "A locução au sujet de requer aqui duquel; au sujet dont seria inadequado."
      }
    ],
    "production": "Produza um parágrafo sobre uma investigação usando pelo menos um relativo com de e um relativo com à. Justifique as preposições exigidas.",
    "reviewPoints": [
      "A regência do verbo ou da locução foi identificada.",
      "O relativo concorda com o antecedente quando necessário.",
      "Não há cadeia de relativos que obscureça o referente."
    ]
  },
  {
    "id": "gerondif-participe",
    "level": "C1",
    "title": "Gérondif, particípio e simultaneidade",
    "objective": "Expressar circunstância, meio e ação simultânea com precisão.",
    "theory": "O gérondif francês usa en + participe présent: “en relisant le texte”. Ele pode expressar modo, meio, simultaneidade ou causa contextual. Em seu uso prototípico, as duas ações compartilham o mesmo sujeito: “elle apprend en écoutant”. O participe présent sem en pode modificar um nome ou acrescentar informação, mas não serve como substituto universal de uma oração relativa. Em texto formal, opte pela forma que mantém evidente quem realiza cada ação.",
    "contrast": "O gerúndio português é bastante flexível, inclusive com mudanças de sujeito. O gérondif francês exige atenção especial ao sujeito compartilhado, e nem todo “-ndo” vira en + participe présent.",
    "pitfall": "A frase “En arrivant, la porte était fermée” é ambígua ou inadequada se for a pessoa, e não a porta, quem chega.",
    "examples": [
      {
        "fr": "Elle a amélioré son argument en relisant ses sources.",
        "pt": "Ela aprimorou seu argumento relendo as fontes."
      },
      {
        "fr": "Les personnes participant à l’atelier recevront un document.",
        "pt": "As pessoas que participarem da oficina receberão um documento."
      }
    ],
    "questions": [
      {
        "prompt": "Complete com um gérondif adequado: “Elle vérifie les données ___ les tableaux.”",
        "choices": [
          "en comparé",
          "à comparer",
          "en compare",
          "en comparant"
        ],
        "answer": 3,
        "why": "En comparant é a forma en + participe présent do verbo comparer."
      },
      {
        "prompt": "Em “En analysant le dossier, Marie a relevé une erreur”, quem analisa?",
        "choices": [
          "Marie",
          "Le dossier",
          "Une erreur",
          "Uma pessoa não identificada"
        ],
        "answer": 0,
        "why": "Na construção usual de gérondif, o sujeito implícito é Marie."
      },
      {
        "prompt": "Qual frase mantém o mesmo agente para as duas ações?",
        "choices": [
          "En relisant son texte, la fenêtre était ouverte.",
          "En relisant son texte, Léa a trouvé une incohérence.",
          "En relisant son texte, le soleil s’est couché.",
          "En relisant son texte, la pluie s’est arrêtée."
        ],
        "answer": 1,
        "why": "Léa pode executar tanto a releitura quanto a descoberta da incoerência."
      }
    ],
    "production": "Escreva quatro frases que descrevam o processo de revisão de um texto, usando gérondif e uma oração relativa; esclareça quem executa cada ação.",
    "reviewPoints": [
      "O gérondif mantém sujeito interpretável.",
      "A relação lógica entre ações está explícita.",
      "A substituição por oração completa preserva o sentido."
    ]
  },
  {
    "id": "indirect-tempo",
    "level": "C1",
    "title": "Discurso indireto e referências temporais",
    "objective": "Relatar falas sem distorcer o tempo, a pessoa e a fonte.",
    "theory": "No discurso indireto, a referência pode mudar quando a fala é reportada de outro momento e lugar. Um futuro dentro de uma fala pode tornar-se conditionnel após verbo introdutor no passado: “elle a annoncé qu’elle partirait”. Expressões como aujourd’hui, demain e ici também podem precisar de adaptação, mas somente se a situação de enunciação efetivamente mudou. Uma boa reformulação identifica quem falou, quando e se o conteúdo é afirmação, pergunta ou hipótese.",
    "contrast": "Em português também ocorre deslocamento de tempos e dêiticos; não é uma tabela automática. Se o narrador continua no mesmo dia, “aujourd’hui” pode manter referência coerente.",
    "pitfall": "Não mude todos os advérbios de tempo mecanicamente: amanhã só vira le lendemain quando há mudança real no ponto de referência.",
    "examples": [
      {
        "fr": "Lundi, elle a annoncé qu’elle reviendrait le jeudi suivant.",
        "pt": "Na segunda-feira, ela anunciou que retornaria na quinta seguinte."
      },
      {
        "fr": "Le directeur a demandé si les dossiers étaient complets.",
        "pt": "O diretor perguntou se os documentos estavam completos."
      }
    ],
    "questions": [
      {
        "prompt": "Ontem, Léa disse: “Je reviendrai demain.” Reporte hoje, referindo-se ao ontem.",
        "choices": [
          "Léa a dit que je reviendrai hier.",
          "Léa a dit qu’elle revienne hier.",
          "Léa a dit qu’elle reviendrait aujourd’hui.",
          "Léa a dit si elle reviendra hier."
        ],
        "answer": 2,
        "why": "Demain na fala de ontem refere-se a aujourd’hui para quem relata hoje."
      },
      {
        "prompt": "Relate a pergunta direta “Est-ce que le dossier est complet ?” após “Il a demandé…”",
        "choices": [
          "Il a demandé que le dossier était complet.",
          "Il a demandé si le dossier soit complet.",
          "Il a demandé où le dossier est complet.",
          "Il a demandé si le dossier était complet."
        ],
        "answer": 3,
        "why": "Pergunta total exige si, com imparfait possível após introdução passada."
      },
      {
        "prompt": "Após “Elle a promis…”, qual construção conserva uma promessa de ação futura?",
        "choices": [
          "Elle a promis qu’elle participerait.",
          "Elle a promis si elle participait.",
          "Elle a promis que participer.",
          "Elle a promis dont elle participait."
        ],
        "answer": 0,
        "why": "Promesse + que e conditionnel apresentam o futuro visto do passado."
      }
    ],
    "production": "Relate duas falas fictícias pronunciadas ontem: uma promessa e uma pergunta. Indique a data de cada evento e destaque as mudanças de referência.",
    "reviewPoints": [
      "Quem disse cada frase permanece identificável.",
      "Referências temporais acompanham a situação de relato.",
      "Nenhuma hipótese é transformada em afirmação."
    ]
  },
  {
    "id": "cause-consequence",
    "level": "C1",
    "title": "Causalidade e consequência em argumentos",
    "objective": "Distinguir explicação, correlação e resultado lógico.",
    "theory": "Os conectores parce que, puisque, donc e par conséquent não possuem exatamente o mesmo papel. Parce que introduz uma causa apresentada como explicação; puisque frequentemente apoia-se em informação assumida como compartilhada; donc introduz uma inferência ou consequência discursiva. No nível avançado, separar causa alegada de evidência demonstrada é essencial. Uma coincidência temporal pode sustentar uma hipótese, mas não prova causalidade. Conectores precisam refletir o vínculo lógico efetivamente justificado.",
    "contrast": "As conjunções portuguesas “porque”, “já que” e “portanto” ajudam na leitura, mas é preciso distinguir causa real, premissa aceita e inferência argumentativa.",
    "pitfall": "Não conclua “donc” como se fosse demonstração científica se a única informação apresentada for a ocorrência conjunta de dois fenômenos.",
    "examples": [
      {
        "fr": "Puisque le délai a expiré, nous devons revoir le calendrier.",
        "pt": "Já que o prazo terminou, precisamos rever o calendário."
      },
      {
        "fr": "Les chiffres ont varié; leur évolution ne prouve pas, à elle seule, une cause.",
        "pt": "Os números variaram; essa mudança, sozinha, não prova uma causa."
      }
    ],
    "questions": [
      {
        "prompt": "Qual conector marca uma inferência a partir de uma premissa?",
        "choices": [
          "parce que",
          "donc",
          "bien que",
          "afin que"
        ],
        "answer": 1,
        "why": "Donc indica consequência inferida; parce que explicita causa, bien que concessão, afin que finalidade."
      },
      {
        "prompt": "Complete com uma explicação causal: “La séance a été reportée ___ la salle était indisponible.”",
        "choices": [
          "bien que",
          "afin que",
          "parce que",
          "tandis que"
        ],
        "answer": 2,
        "why": "Parce que fornece a razão para o adiamento."
      },
      {
        "prompt": "Qual conclusão respeita uma correlação sem exagerar a evidência?",
        "choices": [
          "Les variables évoluent ensemble; l’une cause forcément l’autre.",
          "Deux variations simultanées prouvent un mécanisme unique.",
          "Aucune autre explication n’est désormais possible.",
          "Les variables évoluent ensemble; une relation causale reste à vérifier."
        ],
        "answer": 3,
        "why": "A simultaneidade pode motivar investigação, mas não prova causalidade isoladamente."
      }
    ],
    "production": "Elabore um argumento sobre uma mudança urbana com uma causa hipotética, uma evidência observada e uma conclusão que não ultrapasse as evidências.",
    "reviewPoints": [
      "Causa e consequência aparecem como relações distintas.",
      "O conector escolhido condiz com o raciocínio.",
      "A força da conclusão não ultrapassa os dados."
    ]
  },
  {
    "id": "concession-graduada",
    "level": "C2",
    "title": "Concessão e refutação sem caricatura",
    "objective": "Integrar objeções legítimas à própria tese e modular sua força.",
    "theory": "A concessão reconhece um ponto que poderia enfraquecer a conclusão principal sem necessariamente abandoná-la. Bien que + subjonctif e même si + indicatif são duas construções frequentes, mas não são intercambiáveis em modo verbal. Um argumento rigoroso identifica o aspecto concedido, determina seu alcance e justifica a conclusão que permanece. A oposição com en revanche apenas contrasta, enquanto pourtant pode indicar uma expectativa contrariada.",
    "contrast": "“Embora” e “mesmo se” do português não bastam para selecionar a construção francesa. É o enquadramento sintático, não a tradução literal, que define indicatif ou subjonctif.",
    "pitfall": "Uma concessão não deve atribuir ao interlocutor uma versão mais fraca da sua tese só para refutá-la com facilidade.",
    "examples": [
      {
        "fr": "Bien que le projet soit coûteux, il peut produire des bénéfices durables.",
        "pt": "Embora o projeto seja caro, pode gerar benefícios duradouros."
      },
      {
        "fr": "Même si les données sont limitées, l’hypothèse mérite un examen.",
        "pt": "Mesmo que os dados sejam limitados, a hipótese merece exame."
      }
    ],
    "questions": [
      {
        "prompt": "Escolha a concessiva normativa com bien que.",
        "choices": [
          "Bien que l’analyse soit incomplète, la discussion avance.",
          "Bien que l’analyse est incomplète, la discussion avance.",
          "Bien que l’analyse être incomplète, la discussion avance.",
          "Bien que l’analyse serait incomplète, la discussion avance."
        ],
        "answer": 0,
        "why": "Bien que seleciona subjonctif; soit é a forma adequada."
      },
      {
        "prompt": "Qual frase usa même si + indicatif em uma ressalva?",
        "choices": [
          "Même si l’étude présente de limites, elle reste utiles.",
          "Même si l’étude présente des limites, elle reste utile.",
          "Même si l’étude soit limitée, elle reste utile.",
          "Même si l’étude être limitée, elle reste utile."
        ],
        "answer": 1,
        "why": "Même si aceita indicatif présente, e a estrutura mantém concordância."
      },
      {
        "prompt": "Qual resposta concede uma dificuldade sem distorcer a posição contrária?",
        "choices": [
          "Le coût est élevé; les critiques ne comprennent rien.",
          "Le coût existe; toute objection est donc absurde.",
          "Le coût est élevé; toutefois, les bénéfices potentiels méritent une évaluation.",
          "Le coût est élevé; aucune évaluation n’est nécessaire."
        ],
        "answer": 2,
        "why": "A resposta reconhece uma objeção verdadeira e solicita comparação racional."
      }
    ],
    "production": "Escreva um pequeno editorial defendendo uma política pública e concedendo uma objeção legítima antes de responder a ela com evidência ou limite.",
    "reviewPoints": [
      "A posição contrária é apresentada de forma justa.",
      "O conector e o modo verbal são adequados.",
      "A resposta aborda o mérito real da objeção."
    ]
  },
  {
    "id": "hipotese-irreel",
    "level": "C2",
    "title": "Hipóteses irreais e cronologia",
    "objective": "Construir contrafactuais no passado e resultados no presente.",
    "theory": "Uma hipótese contrária a um fato passado pode usar si + plus-que-parfait e conditionnel passé na consequência: “si nous avions anticipé, nous aurions évité le retard”. Também é possível uma consequência no presente: “si j’avais étudié cette question, je serais maintenant mieux préparé”. O importante é identificar quando a condição não ocorreu e em que momento se situa a consequência. Não confunda condição hipotética com uma previsão provável sobre o futuro.",
    "contrast": "O português tem formas semelhantes, mas a correspondência não é sempre termo a termo. Em francês padrão, si condicional não é seguido de conditionnel na oração que exprime a condição.",
    "pitfall": "Evite *si j’aurais su em texto monitorado; a condição irreal passada pede normalmente si + plus-que-parfait.",
    "examples": [
      {
        "fr": "Si elle avait vérifié l’adresse, elle ne se serait pas trompée.",
        "pt": "Se ela tivesse conferido o endereço, não teria errado."
      },
      {
        "fr": "Si nous avions investi plus tôt, nous disposerions aujourd’hui de meilleures données.",
        "pt": "Se tivéssemos investido antes, hoje teríamos dados melhores."
      }
    ],
    "questions": [
      {
        "prompt": "Complete um contrafactual passado: “Si nous ___ plus tôt, nous aurions terminé.”",
        "choices": [
          "aurions commencé",
          "commencerons",
          "commençons",
          "avions commencé"
        ],
        "answer": 3,
        "why": "Si introduz a condição passada irreal com plus-que-parfait."
      },
      {
        "prompt": "Qual consequência se refere ao presente de uma condição passada não realizada?",
        "choices": [
          "Si j’avais suivi le cours, je comprendrais mieux aujourd’hui.",
          "Si j’avais suivi le cours, je comprends hier.",
          "Si j’aurais suivi le cours, je comprendrais aujourd’hui.",
          "Si je suivrai le cours, je comprenais aujourd’hui."
        ],
        "answer": 0,
        "why": "Comprendrais situa o resultado no presente, condicionado a um passado irreal."
      },
      {
        "prompt": "Qual frase relata condição e resultado no passado de modo normativo?",
        "choices": [
          "S’ils auraient consulté le dossier, ils avaient compris l’enjeu.",
          "S’ils avaient consulté le dossier, ils auraient compris l’enjeu.",
          "S’ils consulteront le dossier, ils auraient compris l’enjeu.",
          "S’ils consultaient hier le dossier, ils comprendront hier."
        ],
        "answer": 1,
        "why": "Plus-que-parfait na condição e conditionnel passé na consequência constroem a hipótese irreal passada."
      }
    ],
    "production": "Reescreva um balanço de projeto com duas hipóteses contrárias aos fatos: uma conclusão sobre o passado e outra sobre o presente.",
    "reviewPoints": [
      "O tempo da condição está explícito.",
      "A consequência situa-se no tempo pretendido.",
      "A hipótese não é apresentada como evento histórico comprovado."
    ]
  },
  {
    "id": "mise-en-relief",
    "level": "C2",
    "title": "Ênfase e foco informativo",
    "objective": "Usar clivagem e deslocamento sem comprometer clareza ou coesão.",
    "theory": "A estrutura c’est… qui/que destaca um elemento de uma frase: “c’est la méthode qui pose problème”. Qui funciona como sujeito da oração relativa; que introduz outro complemento, conforme a estrutura. O deslocamento à esquerda pode retomar o tópico com um pronome: “ce document, je l’ai lu”. Esses recursos organizam o que é conhecido e o que se apresenta como informação relevante. Seu uso excessivo, entretanto, pode transformar um parágrafo analítico em uma sequência de contrastes artificiais.",
    "contrast": "A ênfase do português pode ocorrer por entonação ou “é… que”. Em francês, a escolha entre qui e que decorre da função sintática, não apenas do destaque pretendido.",
    "pitfall": "Em “c’est Marie qui a présenté le résultat”, qui é sujeito de a présenté; substituí-lo por que desestrutura a frase.",
    "examples": [
      {
        "fr": "C’est cette hypothèse qui demande une vérification supplémentaire.",
        "pt": "É essa hipótese que exige verificação adicional."
      },
      {
        "fr": "Ce chapitre, je l’ai relu avant de commenter les résultats.",
        "pt": "Este capítulo, eu o reli antes de comentar os resultados."
      }
    ],
    "questions": [
      {
        "prompt": "Destaque o agente da frase “L’équipe a rédigé la synthèse”.",
        "choices": [
          "C’est l’équipe que a rédigé la synthèse.",
          "C’est l’équipe où a rédigé la synthèse.",
          "C’est l’équipe qui a rédigé la synthèse.",
          "C’est l’équipe dont a rédigé la synthèse."
        ],
        "answer": 2,
        "why": "Qui introduz o sujeito que realizou a ação."
      },
      {
        "prompt": "Destaque o objeto de “L’équipe a choisi cette méthode”.",
        "choices": [
          "C’est cette méthode qui l’équipe a choisie.",
          "C’est cette méthode où l’équipe a choisie.",
          "C’est cette méthode dont l’équipe a choisie.",
          "C’est cette méthode que l’équipe a choisie."
        ],
        "answer": 3,
        "why": "Que introduz o complemento objeto; choisie concorda com o objeto direto anteposto na construção."
      },
      {
        "prompt": "Qual deslocamento retoma o objeto direto masculino singular “ce rapport”?",
        "choices": [
          "Ce rapport, je l’ai étudié avec attention.",
          "Ce rapport, je lui ai étudié avec attention.",
          "Ce rapport, j’y ai étudié avec attention.",
          "Ce rapport, je leur ai étudié avec attention."
        ],
        "answer": 0,
        "why": "L’ retoma o objeto direto; lui/leur são indiretos e y não substitui esse referente como objeto direto."
      }
    ],
    "production": "Reescreva três frases de um relatório enfatizando uma vez o agente, uma vez o objeto e uma vez um tópico retomado, sem alterar os fatos.",
    "reviewPoints": [
      "Qui e que correspondem à função sintática.",
      "Pronomes retomam antecedentes inequívocos.",
      "A ênfase melhora a organização, sem dramatização desnecessária."
    ]
  },
  {
    "id": "negations-registres",
    "level": "C2",
    "title": "Negações e níveis de linguagem",
    "objective": "Distinguir escrita monitorada, uso oral e efeitos argumentativos.",
    "theory": "Em francês escrito monitorado, ne… pas é a forma mais previsível de negação verbal; na fala informal, ne é frequentemente omitido. Outras partículas mudam o sentido: ne… guère atenua a quantidade, ne… plus marca cessação, ne… que é restritivo e não equivale a uma negação de existência. Há também um ne explétif em construções específicas de registro cuidado; ele não deve ser interpretado automaticamente como negação. Escolha a estrutura que reproduz o grau e a intenção reais.",
    "contrast": "Falantes de português tendem a aproximar “ne… que” de “não… que”, mas o resultado correto geralmente corresponde a “somente”. O uso oral sem ne não é erro universal.",
    "pitfall": "Não reescreva “je n’ai que deux minutes” como se significasse “não tenho dois minutos”; a restrição confirma que os dois minutos existem.",
    "examples": [
      {
        "fr": "Je n’ai que quelques minutes pour répondre.",
        "pt": "Tenho apenas alguns minutos para responder."
      },
      {
        "fr": "Cette mesure ne répond guère aux besoins exprimés.",
        "pt": "Essa medida pouco atende às necessidades manifestadas."
      }
    ],
    "questions": [
      {
        "prompt": "Qual paráfrase preserva o sentido de “Elle n’a que trois options” ?",
        "choices": [
          "Elle ne dispose d’aucune option.",
          "Elle dispose seulement de trois options.",
          "Elle dispose de bien plus que trois options.",
          "Elle a perdu toutes ses options."
        ],
        "answer": 1,
        "why": "Ne… que significa restrição: somente três opções."
      },
      {
        "prompt": "Qual frase indica que uma ação deixou de ocorrer?",
        "choices": [
          "Il ne travaille guère ici.",
          "Il ne travaille que le lundi.",
          "Il ne travaille plus ici.",
          "Il travaille toujours ici."
        ],
        "answer": 2,
        "why": "Ne… plus indica cessação, não escassez, restrição ou continuidade."
      },
      {
        "prompt": "Escolha a frase apropriada para um relatório formal escrito.",
        "choices": [
          "On a pas constaté d’écart significatif.",
          "Nous a pas constaté d’écart significatif.",
          "Nous ne pas avons constaté d’écart significatif.",
          "Nous n’avons pas constaté d’écart significatif."
        ],
        "answer": 3,
        "why": "Ne… pas envolve o auxiliar no passé composé e nous exige avons."
      }
    ],
    "production": "Transforme três falas coloquiais fictícias em um relatório formal, preservando as diferenças entre ne… plus, ne… guère e ne… que.",
    "reviewPoints": [
      "O sentido de restrição não é confundido com ausência.",
      "O registro corresponde ao destinatário.",
      "Os auxiliares permanecem corretamente cercados pela negação."
    ]
  },
  {
    "id": "narration-perspective",
    "level": "C2",
    "title": "Ponto de vista e discurso indireto livre",
    "objective": "Separar voz narrativa e pensamento da personagem.",
    "theory": "O discurso indireto livre permite aproximar a narração de uma perspectiva sem introduzir necessariamente “elle pensait que”. Ele pode combinar a terceira pessoa e tempos narrativos com marcas avaliativas próximas da personagem. Em um texto crítico, a tarefa do leitor é perguntar quem assume cada juízo. Uma frase emocional não exprime necessariamente a avaliação do narrador: pode representar a percepção da personagem. Ao produzir o recurso, estabeleça claramente o contexto e evite mudanças de voz que tornem a atribuição impossível.",
    "contrast": "O português também permite discurso indireto livre, mas a alternância entre narrador e personagem exige sinais contextuais; os mesmos advérbios e exclamativos não bastam isoladamente.",
    "pitfall": "Não atribua automaticamente ao autor uma avaliação narrada na perspectiva de uma personagem; isso confunde instâncias diferentes de enunciação.",
    "examples": [
      {
        "fr": "Lina referma le dossier. Était-ce enfin la preuve qu’elle cherchait ?",
        "pt": "Lina fechou o dossiê. Seria enfim a prova que procurava?"
      },
      {
        "fr": "Le journaliste rapporta la décision. Pour la direction, tout était réglé.",
        "pt": "O jornalista relatou a decisão. Para a direção, tudo estava resolvido."
      }
    ],
    "questions": [
      {
        "prompt": "No trecho “Nora entra. Encore ce silence insupportable !”, a exclamação pode representar:",
        "choices": [
          "Le jugement ressenti par Nora, à vérifier dans le contexte.",
          "Une statistique rapportée sans opinion.",
          "Une obligation juridique déclarée.",
          "Une preuve que le narrateur partage nécessairement ce jugement."
        ],
        "answer": 0,
        "why": "A linguagem avaliativa pode aproximar o texto da personagem; a atribuição depende do contexto."
      },
      {
        "prompt": "Qual frase indica explicitamente uma fonte para a avaliação?",
        "choices": [
          "La scène était confuse, point final.",
          "Selon le témoin, la scène était confuse.",
          "Quelle scène confuse !",
          "La scène était confuse pour tout le monde, sans exception."
        ],
        "answer": 1,
        "why": "Selon le témoin atribui a avaliação a um observador determinado."
      },
      {
        "prompt": "Qual reformulação preserva a perspectiva sem declará-la verdade factual?",
        "choices": [
          "La réponse était objectivement injuste.",
          "Tout lecteur savait que la réponse était injuste.",
          "Elle trouvait la réponse injuste.",
          "Le narrateur démontrait que chacun la jugeait injuste."
        ],
        "answer": 2,
        "why": "Elle trouvait marca a avaliação como percepção da personagem."
      }
    ],
    "production": "Crie um microconto de seis frases e depois anote quais expressões pertencem ao narrador e quais podem refletir o ponto de vista da personagem.",
    "reviewPoints": [
      "O leitor identifica o centro de percepção.",
      "Os juízos não são apresentados indevidamente como fatos.",
      "A mudança de perspectiva pode ser justificada pelo contexto."
    ]
  },
  {
    "id": "modalisation-sources",
    "level": "C2",
    "title": "Fontes, ressalvas e atribuição de evidências",
    "objective": "Construir sínteses avançadas que distingam fatos, fontes e inferências.",
    "theory": "A modalização sofisticada combina escolhas gramaticais e responsabilidade epistêmica: segundo quem, com quais dados e até que ponto se pode concluir algo? “Il ressort du rapport que” atribui uma síntese ao documento; “il se pourrait que” indica possibilidade e pede subjonctif; “il est avéré que” assume demonstração e normalmente pede indicatif. Ao revisar um ensaio, verifique se cada passagem transita de observação a interpretação sem saltos não justificados.",
    "contrast": "Expressões portuguesas como “ao que tudo indica” ou “está comprovado que” não podem ser usadas como equivalentes indiscriminados; elas diferem em força e exigências gramaticais.",
    "pitfall": "É enganoso introduzir uma hipótese fraca como “il est avéré que” só para tornar a conclusão persuasiva; a forma comunica certeza forte.",
    "examples": [
      {
        "fr": "Il se pourrait que cette tendance soit temporaire.",
        "pt": "É possível que essa tendência seja temporária."
      },
      {
        "fr": "Selon l’enquête, la participation a augmenté; la cause reste débattue.",
        "pt": "Segundo a pesquisa, a participação aumentou; a causa segue debatida."
      }
    ],
    "questions": [
      {
        "prompt": "Complete uma hipótese sem prova conclusiva: “Il se pourrait que le résultat ___ provisoire.”",
        "choices": [
          "est",
          "serait",
          "être",
          "soit"
        ],
        "answer": 3,
        "why": "Il se pourrait que seleciona o subjonctif soit."
      },
      {
        "prompt": "Qual frase separa claramente uma fonte de uma conclusão independente?",
        "choices": [
          "Selon les auteurs, l’effet est limité; cette analyse doit encore être reproduite.",
          "Il est certain que toute étude future confirmera l’effet.",
          "Aucun contrôle supplémentaire n’est nécessaire.",
          "L’effet est universel, quels que soient les contextes."
        ],
        "answer": 0,
        "why": "A atribuição e a necessidade de reprodução evitam generalização sem evidência."
      },
      {
        "prompt": "Qual construção se apresenta explicitamente como certeza demonstrada?",
        "choices": [
          "Il se peut que les mesures aient changé.",
          "Il est avéré que les mesures ont changé.",
          "Il semblerait que les mesures aient changé.",
          "Les mesures auraient changé, selon une rumeur."
        ],
        "answer": 1,
        "why": "Il est avéré que marca o enunciado como comprovado, ao contrário das alternativas reservadas."
      }
    ],
    "production": "Escreva uma nota de divulgação científica com três resultados hipotéticos, duas ressalvas e a identificação explícita das fontes, sem criar certeza inexistente.",
    "reviewPoints": [
      "Fatos, fontes e hipóteses estão separados.",
      "Subjonctif e indicatif acompanham a construção.",
      "O resumo não excede o grau de confiança permitido."
    ]
  },
  {
    "id": "chronologie-narrative",
    "level": "C2",
    "title": "Anterioridade, duração e marcos temporais",
    "objective": "Distinguir sequência, duração e fatos vistos de um ponto passado.",
    "theory": "Em narrativa complexa, os tempos verbais não são apenas datas: expressam relações entre eventos e perspectivas. O plus-que-parfait situa um evento anterior a outro passado; o futur antérieur pode apresentar um evento como completado antes de outro momento futuro. Os conectores dès que, avant que e après que não pedem sempre o mesmo modo: em francês monitorado, avant que pede subjonctif; après que costuma selecionar indicatif. A clareza vem de combinar marcadores temporais e tempos coerentes.",
    "contrast": "Em português, “antes que” e “depois que” podem variar de modo segundo contexto. Não transfira mecanicamente essa flexibilidade ao francês, especialmente a norma após après que.",
    "pitfall": "Não use o subjonctif por simples simetria em après que: a forma padrão escrita normalmente pede indicatif, mesmo que haja variação no uso real.",
    "examples": [
      {
        "fr": "Quand nous sommes arrivés, l’équipe avait déjà quitté les lieux.",
        "pt": "Quando chegamos, a equipe já havia deixado o local."
      },
      {
        "fr": "Nous partirons après que la réunion aura pris fin.",
        "pt": "Partiremos depois que a reunião tiver terminado."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: “Il avait quitté la ville avant que nous ___.”",
        "choices": [
          "arrivons",
          "arriverons",
          "arrivions",
          "arrivions-nous"
        ],
        "answer": 2,
        "why": "Avant que seleciona subjonctif; arrivions corresponde a nous."
      },
      {
        "prompt": "Para uma norma escrita monitorada, complete “Après que la séance ___, nous sommes partis.”",
        "choices": [
          "ait pris fin",
          "prendre fin",
          "prenne fin",
          "a pris fin"
        ],
        "answer": 3,
        "why": "Après que normalmente seleciona indicatif, aqui passé composé a pris fin."
      },
      {
        "prompt": "Qual frase mostra um evento concluído antes de outro momento futuro?",
        "choices": [
          "Quand tu arriveras, j’aurai déjà envoyé le dossier.",
          "Quand tu arriveras, j’ai envoyé le dossier demain.",
          "Quand tu arrivais, j’envoie le dossier hier.",
          "Quand tu arriveras, j’aurais envoyé le dossier hier."
        ],
        "answer": 0,
        "why": "Futur antérieur aurai envoyé marca conclusão anterior à chegada futura."
      }
    ],
    "production": "Construa uma cronologia de cinco eventos de um congresso. Narre duas anterioridades, uma etapa futura concluída e uma ação introduzida por avant que.",
    "reviewPoints": [
      "Cada tempo verbal tem ponto de referência reconhecível.",
      "Os conectores selecionam o modo esperado.",
      "A sequência cronológica pode ser reconstruída pelo leitor."
    ]
  },
  {
    "id": "argumentation-cohesion",
    "level": "C2",
    "title": "Coesão argumentativa e precisão da tese",
    "objective": "Organizar argumento, limitação, contraponto e conclusão defensável.",
    "theory": "Conectores não são ornamentos estilísticos. Or introduz uma premissa ou um contraste argumentativo segundo o contexto; en effet explica ou confirma; néanmoins concede uma objeção; en somme sintetiza. Uma boa conclusão não repete simplesmente a tese: mostra como as evidências a sustentam e quais limites permanecem. O texto deve evitar saltos causais, mudanças imprevistas de referente e afirmações mais categóricas que os dados disponíveis.",
    "contrast": "“Ora”, “de fato”, “no entanto” e “em suma” ajudam a ler conectores franceses, mas a função depende da posição no argumento e da relação efetiva entre as proposições.",
    "pitfall": "Não use en somme para introduzir uma evidência nova sem síntese; ele sinaliza fechamento e retomada dos pontos já discutidos.",
    "examples": [
      {
        "fr": "Les résultats sont encourageants. Néanmoins, l’échantillon reste restreint.",
        "pt": "Os resultados são animadores. No entanto, a amostra segue pequena."
      },
      {
        "fr": "En somme, la proposition paraît utile, sous réserve d’une évaluation supplémentaire.",
        "pt": "Em suma, a proposta parece útil, condicionada a avaliação adicional."
      }
    ],
    "questions": [
      {
        "prompt": "Complete com conector de ressalva: “La solution est prometteuse. ___, son coût demeure élevé.”",
        "choices": [
          "En somme",
          "Néanmoins",
          "Car",
          "Ainsi"
        ],
        "answer": 1,
        "why": "Néanmoins introduz a concessão de uma limitação em face do aspecto positivo."
      },
      {
        "prompt": "Qual expressão anuncia uma síntese da argumentação já apresentada?",
        "choices": [
          "Parce que",
          "Avant que",
          "En somme",
          "Au sujet de"
        ],
        "answer": 2,
        "why": "En somme apresenta uma retomada sintética dos pontos anteriores."
      },
      {
        "prompt": "Qual conclusão é proporcional a evidências preliminares?",
        "choices": [
          "Ces observations prouvent la validité universelle de l’hypothèse.",
          "Tout désaccord est désormais irrationnel.",
          "Aucun test supplémentaire ne peut modifier cette conclusion.",
          "Ces observations justifient des recherches complémentaires, sans conclusion définitive."
        ],
        "answer": 3,
        "why": "A conclusão reconhece o caráter preliminar e não transforma observações em prova universal."
      }
    ],
    "production": "Redija um texto argumentativo com tese, dois argumentos, uma concessão, uma limitação metodológica e conclusão proporcional às evidências apresentadas.",
    "reviewPoints": [
      "Cada parágrafo tem função argumentativa identificável.",
      "Conectores correspondem à relação real entre ideias.",
      "A conclusão não introduz novas certezas sem suporte."
    ]
  },
  {
    "id": "constructions-impersonnelles",
    "level": "C2",
    "title": "Construções impessoais e responsabilidade",
    "objective": "Decidir quando a impessoalidade ajuda ou prejudica a compreensão.",
    "theory": "Construções como “il convient de”, “il apparaît que” e “il est recommandé de” podem tornar um texto técnico mais conciso ou reduzir a centralidade do autor. Porém nem todas têm o mesmo valor: il apparaît que indica uma inferência, enquanto il est nécessaire que introduz uma exigência com subjonctif. A escrita acadêmica não deve usar impessoalidade para evitar a identificação de quem realizou uma decisão relevante. Avalie o estatuto de cada frase e sua adequação ao gênero do texto.",
    "contrast": "Em português também se usa “convém”, “parece que” e “é necessário que”. A passagem ao francês exige selecionar o modo e distinguir proposta, indício e obrigação.",
    "pitfall": "Não use “il est nécessaire que nous faisons” na norma escrita: a construção pede subjonctif, aqui fassions.",
    "examples": [
      {
        "fr": "Il convient de vérifier la méthode avant de conclure.",
        "pt": "Convém verificar o método antes de concluir."
      },
      {
        "fr": "Il est nécessaire que les auteurs précisent leur démarche.",
        "pt": "É necessário que os autores esclareçam seu método."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: “Il est indispensable que nous ___ les sources.”",
        "choices": [
          "citions",
          "citons",
          "citerons",
          "citer"
        ],
        "answer": 0,
        "why": "Il est indispensable que seleciona subjonctif; citions é a forma para nous."
      },
      {
        "prompt": "Qual construção comunica recomendação sem nomear uma pessoa específica?",
        "choices": [
          "Marie a relu la synthèse.",
          "Il convient de relire la synthèse.",
          "L’équipe relit actuellement la synthèse.",
          "Le lecteur a déjà relu la synthèse."
        ],
        "answer": 1,
        "why": "Il convient de formula recomendação impessoal."
      },
      {
        "prompt": "Qual frase mantém explícita a responsabilidade por uma decisão?",
        "choices": [
          "Le protocole a été validé.",
          "Il a été décidé de valider le protocole.",
          "La direction a validé le protocole.",
          "Une validation a eu lieu."
        ],
        "answer": 2,
        "why": "La direction identifica o agente em posição de sujeito."
      }
    ],
    "production": "Escreva uma nota de recomendação de seis frases: combine formulações impessoais e duas atribuições explícitas de responsabilidade, justificando cada opção.",
    "reviewPoints": [
      "Obrigações e hipóteses não são confundidas.",
      "A responsabilidade aparece quando importa.",
      "As construções com que usam o modo adequado."
    ]
  },
  {
    "id": "reformulation-registres",
    "level": "C2",
    "title": "Reformulação entre gêneros e registros",
    "objective": "Preservar conteúdo ao migrar da fala cotidiana para documento formal.",
    "theory": "Reformular não significa apenas substituir palavras coloquiais por termos longos. O gênero textual determina relação com o leitor, ordem da informação, explicitação de sujeitos e grau de certeza. Uma conversa pode tolerar referências implícitas que um relatório precisa esclarecer; uma notícia pode exigir atribuição de fonte que um resumo interno omite indevidamente. Ao adaptar o registro, mantenha as proposições verificáveis e a intenção comunicativa, sem apagar divergências, atenuações ou limites.",
    "contrast": "O português também alterna registro, mas os padrões sintáticos e pragmáticos do francês não são cópias diretas. A equivalência relevante é de sentido, destinatário e grau de compromisso.",
    "pitfall": "Evite transformar “on pense que” em “il est établi que”: a troca deixa de ser apenas estilística e modifica a força da afirmação.",
    "examples": [
      {
        "fr": "On n’a pas encore tranché. → Aucune décision définitive n’a encore été prise.",
        "pt": "Ainda não decidimos. → Nenhuma decisão definitiva foi tomada."
      },
      {
        "fr": "D’après nos premiers résultats, l’évolution semble limitée.",
        "pt": "Segundo nossos primeiros resultados, a evolução parece limitada."
      }
    ],
    "questions": [
      {
        "prompt": "Qual reformulação formal preserva a incerteza de “On pense que ça va marcher” ?",
        "choices": [
          "Il est incontestable que la solution fonctionne parfaitement.",
          "La solution a définitivement été validée.",
          "La solution réussira nécessairement dans tous les contextes.",
          "Les premiers éléments laissent penser que la solution pourrait fonctionner."
        ],
        "answer": 3,
        "why": "Laisser penser e pourrait mantêm a natureza hipotética da avaliação."
      },
      {
        "prompt": "Transforme “On ne sait pas encore” em registro formal sem adicionar informação.",
        "choices": [
          "La question n’est pas encore résolue.",
          "La question est définitivement résolue.",
          "La question est devenue inutile.",
          "La réponse est connue de tous."
        ],
        "answer": 0,
        "why": "A formulação conserva a ausência atual de resposta."
      },
      {
        "prompt": "Qual redação identifica a fonte sem transformar testemunho em fato demonstrado?",
        "choices": [
          "Le délai était indiscutablement insuffisant dans tous les cas.",
          "Selon les participants, le délai semblait insuffisant.",
          "Personne n’aurait pu respecter ce délai, c’est prouvé.",
          "Tout participant avait nécessairement raison."
        ],
        "answer": 1,
        "why": "Selon les participants atribui a avaliação a uma fonte específica."
      }
    ],
    "production": "Produza duas versões de uma mensagem sobre atraso em um projeto: conversa breve e relatório formal. Compare se os mesmos fatos e incertezas sobreviveram.",
    "reviewPoints": [
      "As duas versões comunicam os mesmos fatos.",
      "O registro atende ao destinatário.",
      "Nenhuma hipótese vira certeza apenas pela reformulação."
    ]
  },
  {
    "id": "synthese-multisources",
    "level": "C2",
    "title": "Síntese crítica de fontes divergentes",
    "objective": "Apresentar concordâncias, diferenças e limites sem criar consenso artificial.",
    "theory": "Uma síntese avançada precisa relacionar ideias, não apenas enumerá-las. Quando duas fontes divergem, use atribuições claras (“selon…”, “en revanche…”, “tandis que…”), indique se elas examinam os mesmos dados e evite fundir afirmações incompatíveis. A concessão pode reconhecer convergências parciais; a modalização impede que interpretações se apresentem como resultados confirmados. Uma síntese rigorosa termina com o que permanece em aberto, em vez de simular uma conclusão definitiva.",
    "contrast": "Em português podemos encadear “por outro lado” e “segundo”. Em francês, o desafio é manter antecedentes e fontes claros, sem usar conectores como substitutos de raciocínio.",
    "pitfall": "Não escreva “les deux études démontrent” quando uma delas apenas sugere um resultado ou quando investigam objetos diferentes.",
    "examples": [
      {
        "fr": "Selon l’étude A, l’effet serait limité; l’étude B observe une variation plus forte.",
        "pt": "Segundo o estudo A, o efeito seria limitado; o estudo B observa variação maior."
      },
      {
        "fr": "Les deux enquêtes convergent sur un point, mais leur portée diffère.",
        "pt": "As duas pesquisas convergem em um ponto, mas têm alcances diferentes."
      }
    ],
    "questions": [
      {
        "prompt": "Qual frase descreve divergência sem fingir consenso?",
        "choices": [
          "Les deux analyses disent nécessairement la même chose.",
          "Toute divergence a été complètement éliminée.",
          "Les deux analyses aboutissent à des conclusions différentes sur ce point.",
          "Aucune nuance n’existe entre les deux analyses."
        ],
        "answer": 2,
        "why": "A formulação registra diferença explícita sem forçar compatibilidade."
      },
      {
        "prompt": "Escolha uma comparação que atribui corretamente perspectivas distintas.",
        "choices": [
          "La première source prouve que la seconde ment.",
          "Les deux sources ne parlent que du même coût.",
          "La seconde source rend la première inutile.",
          "La première source souligne le coût, tandis que la seconde insiste sur l’accès."
        ],
        "answer": 3,
        "why": "Tandis que contrapõe dois focos sem atribuir intenção nem falsidade não demonstrada."
      },
      {
        "prompt": "Qual conclusão respeita incerteza ainda presente?",
        "choices": [
          "Les résultats restent contrastés; une comparaison méthodologique serait utile.",
          "Les résultats imposent une certitude incontestable.",
          "L’absence de consensus prouve que toutes les sources sont fausses.",
          "Toute recherche complémentaire serait nécessairement vaine."
        ],
        "answer": 0,
        "why": "A síntese identifica a divergência e propõe exame dos métodos."
      }
    ],
    "production": "Resuma duas fontes fictícias sobre mobilidade urbana em 150 palavras, registrando convergência parcial, discordância, qualidade das evidências e questão aberta.",
    "reviewPoints": [
      "Cada ideia relevante está atribuída à fonte certa.",
      "Convergência e discordância não são confundidas.",
      "A conclusão explicita limites e questões não resolvidas."
    ]
  }
]);
