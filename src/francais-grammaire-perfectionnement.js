// Oficinas AUTORAIS: dificuldades de uso B2–C2.
// Obra CLE usada apenas como referencial de organização dos temas, sem reprodução de material.
export const perfectionnementModules=Object.freeze([
  {
    "id": "perfectionnement-lieu-precision",
    "level": "B2",
    "title": "Lugar: destino, pessoa ou espaço delimitado",
    "objective": "Escolher preposições espaciais pela função do complemento e não por tradução direta.",
    "theory": "Um destino institucional costuma aparecer com à ou com a forma contraída au: aller au laboratoire. Quando o referente é a pessoa ou o estabelecimento visto por seu responsável, chez é frequente: aller chez le pharmacien. Para descrever o interior particular de um espaço, dans pode ser mais preciso: travailler dans un laboratoire spécialisé. O mesmo local pode admitir expressões diferentes quando o sentido muda. Interprete primeiro se a frase indica destino, profissional ou interior especificado.",
    "contrast": "O português usa “em”, “no” e “na” em situações que o francês distingue com à, chez e dans. Em vez de traduzir palavra por palavra, identifique o referente que o complemento introduz.",
    "pitfall": "Não aplique chez a todo estabelecimento nem dans a todo destino. Uma mudança de preposição pode alterar o foco comunicativo da mesma cena.",
    "examples": [
      {
        "fr": "Demain, je vais chez la dentiste.",
        "pt": "Amanhã vou à dentista."
      },
      {
        "fr": "L’équipe travaille dans un petit atelier près du fleuve.",
        "pt": "A equipe trabalha em uma pequena oficina perto do rio."
      }
    ],
    "questions": [
      {
        "prompt": "Você vai consultar uma profissional de saúde. Complete: Je vais ___ la médecin.",
        "choices": [
          "chez",
          "dans",
          "sur",
          "à côté"
        ],
        "answer": 0,
        "why": "Chez introduz a profissional que será consultada, não simplesmente um espaço físico."
      },
      {
        "prompt": "Foco no interior específico: Elle travaille ___ un bureau sans fenêtres.",
        "choices": [
          "chez",
          "dans",
          "vers",
          "en face"
        ],
        "answer": 1,
        "why": "Dans introduz o escritório particular descrito por sans fenêtres."
      },
      {
        "prompt": "Escolha a descrição de destino institucional mais natural: Nous allons ___ musée.",
        "choices": [
          "chez le",
          "dans le de",
          "au",
          "sur le"
        ],
        "answer": 2,
        "why": "Aller au musée designa o destino, com contração de à + le."
      }
    ],
    "production": "Descreva três deslocamentos no mesmo bairro: um para falar com uma pessoa, um para uma instituição e outro para um espaço bem delimitado. Explique a mudança de perspectiva.",
    "reviewPoints": [
      "Cada preposição reflete a relação espacial efetiva.",
      "Os nomes de pessoas e de instituições não se confundem.",
      "A versão final evita traduções literais do português."
    ]
  },
  {
    "id": "perfectionnement-lieu-pronoms",
    "level": "B2",
    "title": "Localização retomada: y, en e complementos",
    "objective": "Retomar lugares e origens sem introduzir pronomes inadequados.",
    "theory": "Para evitar repetição, y retoma com frequência um lugar de destino ou situação: Elle va à Tours, elle y va. En pode recuperar uma origem introduzida por de: Il revient de Tours, il en revient. Isso não equivale a substituir indiscriminadamente qualquer complemento: com pessoas, construções como parler à son collègue pedem frequentemente lui. Ao escolher o pronome, reconstitua mentalmente o verbo com sua preposição e identifique se o complemento é pessoa, coisa, lugar ou origem.",
    "contrast": "Em português, “lá”, “de lá” e “dele” podem ser intercambiados em fala informal. Em francês, a regência do verbo e a categoria do referente ajudam a selecionar y, en ou lui.",
    "pitfall": "Evite tratar en como um pronome genérico de lugar: em “j’en reviens”, a noção de origem é crucial. Para uma pessoa, “je lui parle” não vira automaticamente “j’y parle”.",
    "examples": [
      {
        "fr": "Tu vas à Nantes ? Oui, j’y vais samedi.",
        "pt": "Você vai a Nantes? Sim, vou no sábado."
      },
      {
        "fr": "Tu reviens de l’exposition ? Oui, j’en reviens.",
        "pt": "Você está voltando da exposição? Sim, estou."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: Tu retournes à la bibliothèque ? Oui, j’___ retourne.",
        "choices": [
          "en",
          "lui",
          "les",
          "y"
        ],
        "answer": 3,
        "why": "Y recupera o destino introduzido por à la bibliothèque."
      },
      {
        "prompt": "Complete: Il revient du théâtre ; il ___ revient enchanté.",
        "choices": [
          "en",
          "y",
          "lui",
          "le"
        ],
        "answer": 0,
        "why": "En retoma a origem du théâtre e conserva a ideia de retorno de um lugar."
      },
      {
        "prompt": "Complete: Il téléphone à sa sœur ; il ___ téléphone ce soir.",
        "choices": [
          "y",
          "lui",
          "en",
          "la"
        ],
        "answer": 1,
        "why": "Téléphoner à une personne exige objeto indireto; lui recupera à sa sœur."
      }
    ],
    "production": "Escreva um diálogo de viagem de quatro falas usando y para destino, en para origem e lui para um interlocutor humano, mantendo referências sem ambiguidades.",
    "reviewPoints": [
      "É possível identificar a preposição original de cada complemento.",
      "Os pronomes retomam referentes inequívocos.",
      "Não há substituição automática de uma pessoa por y ou en."
    ]
  },
  {
    "id": "perfectionnement-temps-depuis",
    "level": "B2",
    "title": "Tempo: duração vivida ou tarefa concluída",
    "objective": "Distinguir depuis, pendant e en em enunciados com marcos temporais.",
    "theory": "Depuis estabelece o ponto inicial de uma situação que continua no momento de referência: Elle habite ici depuis 2022. Pendant indica a extensão temporal de um período, sem assegurar continuidade até agora: Il a travaillé pendant deux mois. En pode indicar o tempo necessário para completar uma tarefa: Elle a rédigé le texte en une heure. A duração não determina sozinha a preposição; observe se a situação continua, terminou ou foi realizada dentro de um prazo mensurado.",
    "contrast": "“Há três anos”, “por três anos” e “em uma hora” precisam ser interpretados antes de serem traduzidos. O contraste francês depende de continuidade, duração delimitada e tempo de realização.",
    "pitfall": "Evite usar depuis com um evento já encerrado sem ancoragem apropriada. Uma frase com en deux heures comunica realização, não apenas permanência durante duas horas.",
    "examples": [
      {
        "fr": "Je travaille dans ce quartier depuis 2023.",
        "pt": "Trabalho neste bairro desde 2023."
      },
      {
        "fr": "Nous avons terminé la maquette en quarante minutes.",
        "pt": "Terminamos a maquete em quarenta minutos."
      }
    ],
    "questions": [
      {
        "prompt": "Ainda trabalha lá: Elle travaille ici ___ cinq ans.",
        "choices": [
          "pendant",
          "en",
          "depuis",
          "dans"
        ],
        "answer": 2,
        "why": "Depuis marca o início de uma situação ainda em curso."
      },
      {
        "prompt": "Uma viagem já encerrada durou dez dias: Ils ont voyagé ___ dix jours.",
        "choices": [
          "depuis",
          "en",
          "d’ici",
          "pendant"
        ],
        "answer": 3,
        "why": "Pendant apresenta a extensão delimitada de uma viagem concluída."
      },
      {
        "prompt": "A revisão foi concluída em duas horas: Elle a corrigé le dossier ___ deux heures.",
        "choices": [
          "en",
          "depuis",
          "pendant de",
          "jusqu’à"
        ],
        "answer": 0,
        "why": "En mesure o tempo gasto para chegar ao resultado da tarefa."
      }
    ],
    "production": "Compare um hábito que continua hoje, um estágio que já terminou e uma tarefa realizada dentro de um prazo. Use preposições diferentes e explique o motivo.",
    "reviewPoints": [
      "A continuidade temporal foi explicitada quando necessária.",
      "Duração e tempo de conclusão não aparecem confundidos.",
      "Os tempos verbais são coerentes com cada situação."
    ]
  },
  {
    "id": "perfectionnement-nom-de",
    "level": "B2",
    "title": "Quantidade e negação: de ou artigo?",
    "objective": "Evitar generalizar a redução do artigo em construções complexas.",
    "theory": "Após indicadores de quantidade, de introduz com frequência o nome quantificado: beaucoup de travail, peu de réponses. Na negação de uma existência ou de uma posse, um artigo indefinido ou partitivo tende a virar de: Elle a des projets, elle n’a pas de projets. Já o artigo definido costuma permanecer diante de uma referência identificada: Elle n’aime pas les projets proposés. As exceções dependem da estrutura e do sentido; por isso, antes de apagar um artigo, pergunte se ele apresenta quantidade, referente genérico ou referente já determinado.",
    "contrast": "Português aceita “muito trabalho” sem artigo e “não gosto dos projetos”. A forma francesa combina regência de quantidade e status informacional; nem toda negação implica de.",
    "pitfall": "Não transforme automaticamente “les documents” em “de documents” depois de qualquer pas. Se a frase identifica documentos específicos, o artigo definido é mantido.",
    "examples": [
      {
        "fr": "Nous avons peu de temps avant la réunion.",
        "pt": "Temos pouco tempo antes da reunião."
      },
      {
        "fr": "Elle n’a pas de voiture, mais elle aime les transports publics.",
        "pt": "Ela não tem carro, mas gosta de transporte público."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: Nous avons beaucoup ___ travail cette semaine.",
        "choices": [
          "du",
          "de",
          "des",
          "le"
        ],
        "answer": 1,
        "why": "Depois de beaucoup, emprega-se de diante do substantivo não determinado."
      },
      {
        "prompt": "Negue a posse: Elle a des billets. → Elle n’a pas ___ billets.",
        "choices": [
          "des",
          "les",
          "de",
          "aux"
        ],
        "answer": 2,
        "why": "O artigo indefinido des passa a de nessa negação de posse."
      },
      {
        "prompt": "Referente conhecido: Je n’aime pas ___ propositions de ce rapport.",
        "choices": [
          "de",
          "des",
          "du",
          "les"
        ],
        "answer": 3,
        "why": "Les preserva a identificação das propostas específicas do relatório."
      }
    ],
    "production": "Produza um comentário sobre um evento cultural, contrastando quantidade, ausência de recursos e avaliação de um grupo definido de propostas.",
    "reviewPoints": [
      "Cada forma de de tem uma justificativa sintática.",
      "A negação não apaga referências já identificadas.",
      "Artigos e nomes concordam corretamente em número."
    ]
  },
  {
    "id": "perfectionnement-temps-chronologie",
    "level": "C1",
    "title": "Cronologia: la veille, le lendemain e marcas relativas",
    "objective": "Recontar fatos preservando o ponto de referência temporal.",
    "theory": "Expressões como hier, demain e aujourd’hui são deícticas: dependem do instante da fala. Ao narrar fatos a partir de um ponto passado, pode ser mais claro usar la veille, le lendemain e ce jour-là. Os tempos verbais também exigem atenção: um futuro visto do passado pode ser expresso pelo conditionnel, como elle a annoncé qu’elle partirait le lendemain. Porém não mude mecanicamente marcadores quando a narrativa permanece ancorada no presente; determine quem fala e quando.",
    "contrast": "Português usa “no dia seguinte” e “na véspera” com funcionamento próximo, mas o francês obriga a manter coerência entre os marcadores e a perspectiva verbal do relato.",
    "pitfall": "Uma notícia narrada posteriormente não deve conservar demain como se fosse amanhã para o narrador, salvo citação direta ou referência temporal ainda válida.",
    "examples": [
      {
        "fr": "Lundi, elle a dit qu’elle reviendrait le lendemain.",
        "pt": "Na segunda, ela disse que voltaria no dia seguinte."
      },
      {
        "fr": "La veille du procès, les témoins avaient été entendus.",
        "pt": "Na véspera do julgamento, as testemunhas haviam sido ouvidas."
      }
    ],
    "questions": [
      {
        "prompt": "Relato feito uma semana depois: « Je pars demain », a-t-elle dit lundi. → Elle a dit lundi qu’elle partirait ___.",
        "choices": [
          "le lendemain",
          "demain",
          "hier",
          "la veille"
        ],
        "answer": 0,
        "why": "Le lendemain ajusta o amanhã da fala original ao ponto de referência da segunda-feira."
      },
      {
        "prompt": "O dia anterior ao congresso: ___ du congrès, les badges étaient prêts.",
        "choices": [
          "Le lendemain",
          "La veille",
          "Demain",
          "Depuis"
        ],
        "answer": 1,
        "why": "La veille identifica o dia anterior a um evento de referência."
      },
      {
        "prompt": "Qual frase mantém futuro visto do passado?",
        "choices": [
          "Il a annoncé qu’il reviendra hier.",
          "Il a annoncé qu’il revient la veille suivante.",
          "Il a annoncé qu’il reviendrait deux jours plus tard.",
          "Il a annoncé qu’il retourné demain passé."
        ],
        "answer": 2,
        "why": "Reviendrait e deux jours plus tard respeitam a perspectiva retrospectiva."
      }
    ],
    "production": "Transforme um aviso de viagem escrito em primeira pessoa em um relato posterior de cinco frases, com marcadores relativos verificáveis.",
    "reviewPoints": [
      "A data de referência está explicitada.",
      "Os marcadores relativos preservam a sequência dos fatos.",
      "A concordância temporal não troca fatos por previsões."
    ]
  },
  {
    "id": "perfectionnement-passif-agent",
    "level": "C1",
    "title": "Voz passiva: informação e agente",
    "objective": "Escolher passiva para destacar o resultado sem inventar um agente.",
    "theory": "A voz passiva combina être e particípio passado: Le document a été signé. O particípio concorda com o sujeito passivo e o agente pode ser introduzido por par quando é relevante: Le rapport a été validé par la commission. A passiva altera a perspectiva informacional, não necessariamente o fato descrito. Em textos científicos, administrativos e jornalísticos, ela permite colocar o resultado em primeiro plano. Se a fonte não indica quem realizou a ação, a transformação não deve inventar uma instituição responsável.",
    "contrast": "A construção portuguesa “foi aprovado” é próxima, mas atenção aos tempos compostos com être, à concordância do particípio e à decisão de explicitar ou omitir o agente.",
    "pitfall": "Não confunda o papel de agente com o local de execução. Dizer “a été signé à Paris” não significa que Paris tenha assinado o documento.",
    "examples": [
      {
        "fr": "Le protocole a été approuvé par le comité.",
        "pt": "O protocolo foi aprovado pelo comitê."
      },
      {
        "fr": "Les données ont été vérifiées avant publication.",
        "pt": "Os dados foram verificados antes da publicação."
      }
    ],
    "questions": [
      {
        "prompt": "Passe ao passivo: « Le comité a validé les résultats. »",
        "choices": [
          "Les résultats ont validé le comité.",
          "Les résultats est été validés par le comité.",
          "Les résultats ont été valider par le comité.",
          "Les résultats ont été validés par le comité."
        ],
        "answer": 3,
        "why": "O objeto vira sujeito, être compõe o tempo e validés concorda com résultats."
      },
      {
        "prompt": "Qual passiva está correta com sujeito feminino plural?",
        "choices": [
          "Les mesures ont été annoncées.",
          "Les mesures ont été annoncés.",
          "Les mesures est été annoncée.",
          "Les mesures sont avoir annoncé."
        ],
        "answer": 0,
        "why": "Annoncées concorda com les mesures, feminino plural."
      },
      {
        "prompt": "Fonte sem agente identificado: qual frase evita inventar o responsável?",
        "choices": [
          "Le maire a certainement rénové le bâtiment en 2024.",
          "Le bâtiment a été rénové en 2024.",
          "Tous les habitants ont rénové le bâtiment.",
          "Le ministère a obligatoirement rénové le bâtiment."
        ],
        "answer": 1,
        "why": "A passiva sem agente registra a reforma sem atribuição não documentada."
      }
    ],
    "production": "Reescreva três notas administrativas de modo a destacar decisões e resultados; preserve agente apenas quando explicitado na informação de partida.",
    "reviewPoints": [
      "A passiva conserva o fato relatado.",
      "O particípio concorda com o sujeito passivo.",
      "Nenhum agente foi criado sem evidência."
    ]
  },
  {
    "id": "perfectionnement-relatifs-composes",
    "level": "C1",
    "title": "Relativos com preposição: lequel, auquel, duquel",
    "objective": "Recuperar com precisão o antecedente em períodos complexos.",
    "theory": "Quando uma relativa exige preposição, o francês pode usar lequel e suas flexões: le dossier sur lequel nous travaillons. Com à e de ocorrem contrações como auquel e duquel, respeitando gênero e número: les projets auxquels nous participons. A escolha depende da regência da expressão subordinada, não do substantivo anterior isoladamente. Para pessoas, outras formas podem ser naturais; aqui treinamos deliberadamente referentes não humanos e construções com preposição exigida.",
    "contrast": "Em português, “em que”, “ao qual” e “do qual” podem alternar conforme o verbo. Em francês, identifique primeiro a preposição selecionada pelo verbo ou expressão da relativa.",
    "pitfall": "Evite combinar à + lequel como duas palavras quando a forma contraída é exigida. Também não substitua qualquer de lequel por dont sem conferir a estrutura da frase.",
    "examples": [
      {
        "fr": "Voici le projet auquel nous contribuons.",
        "pt": "Eis o projeto para o qual contribuímos."
      },
      {
        "fr": "Elle relit la note sur laquelle repose la décision.",
        "pt": "Ela relê a nota em que se baseia a decisão."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: « les projets ___ nous participons » (participer à).",
        "choices": [
          "lesquels",
          "desquels",
          "auxquels",
          "sur lesquels"
        ],
        "answer": 2,
        "why": "Participer à exige à; plural masculino contrai em auxquels."
      },
      {
        "prompt": "Complete: « la méthode sur ___ repose l’analyse »",
        "choices": [
          "lequel",
          "lesquelles",
          "auxquelles",
          "laquelle"
        ],
        "answer": 3,
        "why": "Sur laquelle retoma la méthode, feminino singular."
      },
      {
        "prompt": "Complete: « le contrat à propos ___ nous discutons »",
        "choices": [
          "duquel",
          "auquel",
          "lequel",
          "desquels"
        ],
        "answer": 0,
        "why": "A expressão à propos de exige a contração duquel para contrato masculino singular."
      }
    ],
    "production": "Escreva um parecer curto empregando três relativos com preposições diferentes; sublinhe cada verbo ou locução que exige a preposição.",
    "reviewPoints": [
      "Cada relativo tem antecedente claro.",
      "Gênero e número das formas compostas estão corretos.",
      "A preposição vem da regência efetiva do verbo."
    ]
  },
  {
    "id": "perfectionnement-subjonctif-temps",
    "level": "C1",
    "title": "Até que aconteça: avant que e jusqu’à ce que",
    "objective": "Controlar o modo verbal em orações temporais orientadas a um limite.",
    "theory": "Algumas conjunções temporais introduzem uma ação ainda não realizada ou vista como limite, e pedem subjonctif na norma padrão: avant que nous partions; jusqu’à ce que la séance se termine. Já après que apresenta um fato tido como realizado e geralmente se constrói com indicatif na norma monitorada: après qu’il a signé. A escolha não depende apenas de a frase estar no passado; identifique a natureza da relação temporal que a conjunção expressa.",
    "contrast": "Em português, “antes que” admite subjuntivo, mas outras construções divergem. O aprendiz deve reconhecer a locução francesa completa e evitar substituir o modo por analogia.",
    "pitfall": "Não escolha subjonctif depois de après que apenas porque a frase envolve uma ação passada. A norma de referência privilegia o indicatif nessa construção.",
    "examples": [
      {
        "fr": "Attendez jusqu’à ce que la réunion se termine.",
        "pt": "Esperem até que a reunião termine."
      },
      {
        "fr": "Nous partirons après qu’elle aura confirmé la date.",
        "pt": "Partiremos depois que ela tiver confirmado a data."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: Attends jusqu’à ce que le directeur ___.",
        "choices": [
          "arrivera",
          "arrive",
          "arrivait",
          "arriver"
        ],
        "answer": 1,
        "why": "Jusqu’à ce que pede subjonctif; arrive é a forma de terceira pessoa singular."
      },
      {
        "prompt": "Complete: Avant que nous ___, vérifions les billets.",
        "choices": [
          "partons",
          "partirons",
          "partions",
          "partir"
        ],
        "answer": 2,
        "why": "Avant que introduz o limite futuro e seleciona partions, subjonctif de partir."
      },
      {
        "prompt": "Na norma escrita monitorada, complete: Après qu’il ___ son message, il est parti.",
        "choices": [
          "ait envoyé",
          "envoie",
          "envoyant",
          "a envoyé"
        ],
        "answer": 3,
        "why": "Après que apresenta um fato realizado e seleciona o indicatif passé composé a envoyé."
      }
    ],
    "production": "Planeje a logística de um seminário em seis frases, usando avant que, jusqu’à ce que e après que com tempos e modos explicados.",
    "reviewPoints": [
      "A locução temporal está escrita integralmente.",
      "Cada modo verbal corresponde à conjunção escolhida.",
      "A sequência das ações é coerente com o contexto."
    ]
  },
  {
    "id": "perfectionnement-hypothese-passee",
    "level": "C2",
    "title": "Hipóteses contrafactuais no passado",
    "objective": "Distinguir um fato ocorrido de uma consequência hipotética não realizada.",
    "theory": "Para imaginar um passado diferente, o francês combina normalmente si + plus-que-parfait e conditionnel passé: Si le train était arrivé plus tôt, nous aurions assisté au début. A oração introduzida por si apresenta a condição contrária aos fatos; a outra exprime a consequência imaginada. É possível inverter as duas orações sem trocar os tempos. Ao interpretar uma hipótese desse tipo, evite narrá-la como um acontecimento verdadeiro: a construção descreve o que teria acontecido, não o que realmente aconteceu.",
    "contrast": "O português dispõe de “se tivesse” e “teria”, mas é preciso controlar os auxiliares franceses e o particípio em cada oração, especialmente nos verbos que usam être.",
    "pitfall": "Na condição contrafactual padrão, não use conditionnel depois de si: “si nous aurions su” é um erro; a forma apropriada é “si nous avions su”.",
    "examples": [
      {
        "fr": "Si j’avais relu la lettre, j’aurais remarqué l’erreur.",
        "pt": "Se tivesse relido a carta, teria percebido o erro."
      },
      {
        "fr": "Nous serions partis plus tôt si la route avait été ouverte.",
        "pt": "Teríamos saído mais cedo se a estrada tivesse estado aberta."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: Si nous ___ le risque, nous aurions changé de plan.",
        "choices": [
          "avions connu",
          "aurions connu",
          "avons connu",
          "connaîtrions"
        ],
        "answer": 0,
        "why": "A condição irreal anterior pede plus-que-parfait: avions connu."
      },
      {
        "prompt": "Complete: Si elle avait réservé, elle ___ une place.",
        "choices": [
          "avait obtenu",
          "aurait obtenu",
          "obtiendra",
          "obtienne"
        ],
        "answer": 1,
        "why": "A consequência hipotética no passado utiliza conditionnel passé: aurait obtenu."
      },
      {
        "prompt": "Qual frase expressa coerentemente uma hipótese passada não realizada?",
        "choices": [
          "Si tu serais venu, nous aurions discuté ensemble.",
          "Si tu es venu, nous discutions ensemble hier.",
          "Si tu étais venu, nous aurions discuté ensemble.",
          "Si tu viendras, nous aurions discuté ensemble."
        ],
        "answer": 2,
        "why": "Étais venu é plus-que-parfait e aurions discuté é conditionnel passé."
      }
    ],
    "production": "Redija uma reflexão crítica sobre duas decisões que poderiam ter sido diferentes, esclarecendo quais fatos realmente ocorreram e quais são contrafactuais.",
    "reviewPoints": [
      "Cada hipótese está separada de um fato comprovado.",
      "O plus-que-parfait aparece na condição com si.",
      "O conditionnel passé aparece na consequência imaginada."
    ]
  },
  {
    "id": "perfectionnement-portee-negation",
    "level": "C2",
    "title": "Escopo da negação e da restrição",
    "objective": "Evitar ambiguidades entre ne… pas, ne… que e ne… jamais.",
    "theory": "A negação pode afetar uma proposição inteira ou apenas um elemento focalizado. Ne… pas rejeita um enunciado; ne… jamais nega ocorrência em qualquer momento considerado; ne… que restringe e equivale a “somente”, não a uma negação total: Elle n’a consulté que deux documents. Em textos analíticos, a posição de pas e de que muda o que é colocado em primeiro plano. Leia a frase perguntando exatamente o que foi excluído e o que foi conservado.",
    "contrast": "“Não”, “nunca” e “apenas” são distintos em português; ainda assim, a estrutura ne… que pode confundir porque contém ne, embora o sentido principal seja restritivo.",
    "pitfall": "Evite parafrasear “il n’a lu que deux rapports” como “ele não leu nenhum relatório”. A restrição pressupõe dois relatórios lidos, sem afirmar que eram suficientes.",
    "examples": [
      {
        "fr": "Elle n’a publié que deux articles cette année.",
        "pt": "Ela publicou apenas dois artigos neste ano."
      },
      {
        "fr": "Le comité n’a jamais approuvé cette proposition.",
        "pt": "O comitê nunca aprovou essa proposta."
      }
    ],
    "questions": [
      {
        "prompt": "Qual frase significa que houve exatamente duas consultas e nenhuma outra?",
        "choices": [
          "Elle n’a pas consulté deux dossiers.",
          "Elle n’a jamais consulté de dossiers.",
          "Elle n’a consulté aucun dossier.",
          "Elle n’a consulté que deux dossiers."
        ],
        "answer": 3,
        "why": "Ne… que restringe o conjunto aos dois dossiês consultados."
      },
      {
        "prompt": "Qual frase nega qualquer ocorrência no período?",
        "choices": [
          "Je n’ai jamais vu ce document.",
          "Je n’ai vu que ce document.",
          "Je n’ai pas vu ce document hier.",
          "Je ne vois pas toujours ce document."
        ],
        "answer": 0,
        "why": "Ne… jamais nega ocorrência no intervalo relevante."
      },
      {
        "prompt": "Interprete: « Nous n’avons accepté que la deuxième proposition. »",
        "choices": [
          "Nenhuma proposta foi aceita.",
          "Somente a segunda proposta foi aceita.",
          "Duas propostas foram aceitas.",
          "A segunda proposta foi rejeitada."
        ],
        "answer": 1,
        "why": "Ne… que marca exclusividade do item aceito, sem negar a aceitação."
      }
    ],
    "production": "Reformule três notícias distinguindo ausência completa, ausência em um único dia e exclusividade de um resultado; indique a inferência que cada versão permite.",
    "reviewPoints": [
      "O alcance temporal de jamais está definido.",
      "A restrição com ne… que não é tratada como rejeição total.",
      "As inferências do enunciado não excedem suas evidências."
    ]
  },
  {
    "id": "perfectionnement-discours-concession",
    "level": "C2",
    "title": "Concessão graduada em argumento complexo",
    "objective": "Distinguir informação reconhecida, objeção e conclusão em um parágrafo.",
    "theory": "Uma concessão não elimina uma evidência contrária; ela a reconhece enquanto mantém uma tese qualificada. Bien que + subjonctif pode integrar a concessão na oração dependente; toutefois e néanmoins articulam afirmações independentes e preservam a tensão argumentativa. O conector escolhido não substitui a qualidade dos dados: uma conclusão sólida explicita o limite da objeção, em vez de simplesmente ignorá-la. Em escrita avançada, varie a estrutura apenas quando a relação lógica permanecer verdadeira.",
    "contrast": "Em português, “embora”, “contudo” e “ainda assim” se sobrepõem parcialmente, mas a sintaxe francesa separa oração com subjonctif de conectores entre enunciados.",
    "pitfall": "Não use bien que com indicatif na escrita monitorada. Além disso, não converta automaticamente toda oposição entre dois fatos em concessão de uma tese.",
    "examples": [
      {
        "fr": "Bien que le budget soit limité, le projet reste possible.",
        "pt": "Embora o orçamento seja limitado, o projeto continua possível."
      },
      {
        "fr": "Les données sont encourageantes ; néanmoins, leur portée demeure restreinte.",
        "pt": "Os dados são promissores; entretanto, seu alcance permanece restrito."
      }
    ],
    "questions": [
      {
        "prompt": "Complete: Bien que le dossier ___ complexe, il reste accessible.",
        "choices": [
          "est",
          "sera",
          "soit",
          "était"
        ],
        "answer": 2,
        "why": "Bien que requer subjonctif; soit é a forma correspondente de être."
      },
      {
        "prompt": "Qual frase liga duas orações independentes com ressalva argumentativa?",
        "choices": [
          "Les résultats sont utiles toutefois qu’ils restent partiels.",
          "Les résultats sont utiles bien que ils sont partiels.",
          "Les résultats sont utiles malgré ils restent partiels.",
          "Les résultats sont utiles ; toutefois, ils restent partiels."
        ],
        "answer": 3,
        "why": "Toutefois estabelece a ressalva entre duas orações independentes."
      },
      {
        "prompt": "Qual conclusão mantém uma evidência contrária sem apagá-la?",
        "choices": [
          "La méthode apporte des indices, mais l’échantillon reste réduit.",
          "La méthode est infaillible puisque l’échantillon est réduit.",
          "L’échantillon réduit prouve que toutes les hypothèses sont fausses.",
          "Aucune limite méthodologique ne mérite d’être signalée."
        ],
        "answer": 0,
        "why": "A formulação preserva a utilidade dos indícios e reconhece a limitação da amostra."
      }
    ],
    "production": "Escreva um parecer sobre um projeto ambiental com tese, evidência, concessão e conclusão qualificada. Marque o que é fato e o que é interpretação.",
    "reviewPoints": [
      "A concessão não muda o sentido das evidências.",
      "Os conectores respeitam as estruturas que introduzem.",
      "A conclusão reconhece o alcance e os limites dos dados."
    ]
  },
  {
    "id": "perfectionnement-cause-synthese",
    "level": "C2",
    "title": "Causa, consequência e prova em uma síntese",
    "objective": "Evitar transformar correlação, explicação e intenção em causalidade demonstrada.",
    "theory": "No discurso analítico, parce que e puisque introduzem justificativas de naturezas diferentes: parce que pode trazer informação causal nova; puisque frequentemente apresenta uma premissa considerada compartilhada. Donc e par conséquent anunciam uma consequência inferida. Mas um conector lógico não prova que a inferência é válida. Em uma síntese responsável, diferencie observação, hipótese causal e decisão prática. Se duas tendências evoluem juntas, isso não basta para afirmar que uma produziu a outra.",
    "contrast": "Em português também confundimos “porque”, “já que” e “logo”. O francês acrescenta diferenças pragmáticas entre justificativa nova e premissa apresentada como conhecida.",
    "pitfall": "Evite empregar donc para fabricar certeza a partir de mera coincidência estatística. Separe o que a fonte mediu da explicação causal ainda não testada.",
    "examples": [
      {
        "fr": "Puisque le délai est confirmé, nous pouvons publier le calendrier.",
        "pt": "Como o prazo está confirmado, podemos divulgar o calendário."
      },
      {
        "fr": "La fréquentation a augmenté ; la cause exacte reste à établir.",
        "pt": "A frequência aumentou; a causa exata ainda precisa ser estabelecida."
      }
    ],
    "questions": [
      {
        "prompt": "Você informa ao leitor a razão nova de um adiamento: La réunion est reportée ___ le train est annulé.",
        "choices": [
          "donc",
          "parce que",
          "néanmoins",
          "pourtant"
        ],
        "answer": 1,
        "why": "Parce que pode apresentar uma causa nova diretamente ligada ao adiamento."
      },
      {
        "prompt": "A premissa é compartilhada entre interlocutores: ___ tu connais déjà le dossier, commençons la discussion.",
        "choices": [
          "Donc",
          "Pourtant",
          "Puisque",
          "Malgré"
        ],
        "answer": 2,
        "why": "Puisque apresenta o conhecimento anterior como premissa aceita."
      },
      {
        "prompt": "Há apenas correlação entre duas séries. Qual afirmação é justificável?",
        "choices": [
          "La première série provoque certainement la seconde.",
          "La seconde série a nécessairement créé la première.",
          "La corrélation prouve une causalité unique.",
          "Les séries varient ensemble, sans cause démontrée à ce stade."
        ],
        "answer": 3,
        "why": "Observar variação conjunta não demonstra direção nem existência de relação causal."
      }
    ],
    "production": "Escreva uma síntese de um relatório fictício, separando resultados observados, duas hipóteses explicativas e uma recomendação condicionada a nova evidência.",
    "reviewPoints": [
      "Observação e hipótese causal estão explicitamente separadas.",
      "Os conectores não atribuem certeza além da fonte.",
      "A recomendação depende de critérios verificáveis."
    ]
  }
]);
