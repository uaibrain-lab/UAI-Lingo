// Oficinas autorais de aprofundamento v0.14.0. Provas usam estímulos separados da prática.
// Materiais originais de demonstração pedagógica; não equivalem a homologação CEFR.
const labs = [
  {
    "id": "u20",
    "title": "Viagem: pedir informação e confirmar um trajeto",
    "concept": "Aprenda a perguntar onde fica um lugar, entender instruções curtas e confirmar o destino.",
    "rule": "Use Where is...?, How do I get to...? e Does this bus go to...? Para confirmar, repita a informação: So I turn left at the bank, right? O aluno deve compreender a instrução, não decorar uma única resposta.",
    "example": [
      "Does this bus go to the city centre?",
      "Este ônibus vai ao centro da cidade?"
    ],
    "mistake": "Go straight e turn right são comandos diferentes; não confunda direita com esquerda.",
    "task": "Escreva três perguntas curtas sobre transporte e uma confirmação educada.",
    "passage": "Mia arrives at the railway station at nine. She needs to visit a museum, but she does not know which bus to take. A sign says that bus 12 stops near the museum. The driver tells her to get off after the bridge and walk for two minutes. Mia repeats the directions before she buys a ticket.",
    "read": [
      [
        "Qual ônibus Mia deve pegar?",
        "O ônibus 12.",
        "O ônibus 21.",
        "Nenhum ônibus."
      ],
      [
        "O que deve fazer depois da ponte?",
        "Descer e caminhar por dois minutos.",
        "Ficar no ônibus até a estação seguinte.",
        "Voltar à estação."
      ]
    ],
    "turns": [
      [
        "Traveller",
        "Excuse me, is the library near here?"
      ],
      [
        "Local",
        "Yes. Walk straight, then turn left at the bakery."
      ],
      [
        "Traveller",
        "So I turn left at the bakery?"
      ],
      [
        "Local",
        "Exactly. It is next to the park."
      ]
    ],
    "dialogue": [
      [
        "Onde deve virar?",
        "À esquerda na padaria.",
        "À direita na padaria.",
        "À esquerda na estação."
      ],
      [
        "O que a pessoa faz para evitar um erro?",
        "Repete a instrução para confirmar.",
        "Ignora a resposta.",
        "Pergunta o caminho para outra pessoa."
      ]
    ],
    "examPassage": "Leo wants to go to the swimming pool. He reads a sign at the bus stop: bus 7 goes to the sports centre, but the last stop is two streets after the pool. The driver asks Leo to leave the bus at Oak Street and walk back one block. Leo checks the street name before boarding.",
    "examRead": [
      [
        "Onde Leo deve descer?",
        "Na Oak Street.",
        "No ponto final depois da piscina.",
        "Na estação ferroviária."
      ],
      [
        "Por que confere o nome da rua?",
        "Para confirmar o ponto correto.",
        "Para mudar o horário do ônibus.",
        "Para reservar a piscina."
      ]
    ],
    "examTurns": [
      [
        "Visitor",
        "Does this train stop at Riverside?"
      ],
      [
        "Agent",
        "No, change at Central and take the green line."
      ],
      [
        "Visitor",
        "Change at Central, then green line. Thank you."
      ]
    ],
    "examDialogue": [
      [
        "Em que estação deve trocar?",
        "Na Central.",
        "Na Riverside.",
        "Na Oak Street."
      ],
      [
        "Qual linha pegar depois?",
        "A verde.",
        "A vermelha.",
        "A azul."
      ]
    ]
  },
  {
    "id": "u30",
    "title": "Escrever um e-mail para reorganizar um compromisso",
    "concept": "Um e-mail útil indica o motivo, propõe uma solução e mantém um tom educado.",
    "rule": "Use I am writing to..., Unfortunately..., Could we...?, e Thank you for your understanding. Seja claro sobre datas e não pressuponha que sua proposta foi aceita. Separe saudação, pedido e despedida.",
    "example": [
      "Could we move our meeting to Friday afternoon?",
      "Poderíamos mudar nossa reunião para sexta-feira à tarde?"
    ],
    "mistake": "Could we move...? é uma solicitação; não significa que o horário foi alterado.",
    "task": "Escreva um e-mail de 70 a 100 palavras remarcando uma reunião e oferecendo duas alternativas.",
    "passage": "Dear Alex, I am writing about our meeting on Tuesday. My train has been cancelled, so I cannot arrive before three o’clock. Could we meet on Wednesday morning instead? If Wednesday is difficult, I am also free on Thursday after lunch. Please tell me which option works for you. Best wishes, Jordan.",
    "read": [
      [
        "Qual problema ocorreu?",
        "O trem foi cancelado.",
        "A reunião já aconteceu.",
        "Alex cancelou o projeto."
      ],
      [
        "O que Jordan pede?",
        "Escolher um novo horário entre alternativas.",
        "Confirmar uma reunião na terça às oito.",
        "Comprar uma passagem de trem nova para Alex na quarta-feira."
      ]
    ],
    "turns": [
      [
        "Assistant",
        "We have a meeting at ten tomorrow."
      ],
      [
        "Client",
        "I have an appointment then. Could we meet after lunch?"
      ],
      [
        "Assistant",
        "I can check the calendar, but I cannot confirm yet."
      ],
      [
        "Client",
        "Of course. Please let me know."
      ]
    ],
    "dialogue": [
      [
        "A mudança está confirmada?",
        "Não, depende de verificar a agenda.",
        "Sim, foi marcada para meio-dia.",
        "Sim, sem consultar ninguém."
      ],
      [
        "Como a pessoa mantém a cortesia?",
        "Aceita aguardar a confirmação.",
        "Exige uma resposta imediata.",
        "Exige uma reunião logo depois do almoço."
      ]
    ],
    "examPassage": "Dear Ms Brown, Thank you for inviting me to your workshop. I would like to attend, but I have a medical appointment that morning. Would an afternoon session be possible? If not, could you send me the notes afterwards? I understand that the schedule may be fixed. Kind regards, Sam.",
    "examRead": [
      [
        "O que Sam prefere?",
        "Participar de uma sessão à tarde.",
        "Cancelar todos os workshops.",
        "Dar a palestra pela manhã."
      ],
      [
        "Qual alternativa apresenta?",
        "Receber as anotações posteriormente.",
        "Trocar a data do atendimento médico.",
        "Solicitar um reembolso automático."
      ]
    ],
    "examTurns": [
      [
        "Manager",
        "Can you submit the report by Monday?"
      ],
      [
        "Colleague",
        "I can send a draft on Monday and the full version on Tuesday."
      ],
      [
        "Manager",
        "Please send the draft first, and we will review it."
      ]
    ],
    "examDialogue": [
      [
        "O que será enviado na segunda-feira?",
        "Um rascunho.",
        "O relatório final aprovado.",
        "Somente a planilha de gastos."
      ],
      [
        "Qual é a etapa seguinte?",
        "Revisar o rascunho.",
        "Arquivar sem ler.",
        "Cancelar a entrega."
      ]
    ]
  },
  {
    "id": "u66",
    "title": "Discordar sem interromper: debate guiado",
    "concept": "Uma discussão produtiva distingue a tese, a justificativa e a preocupação da outra pessoa.",
    "rule": "Use I see your point, however..., I agree that..., but..., e Could you clarify...? Reconhecer uma preocupação não obriga a concordar com a conclusão. Formule discordância sobre ideias, não sobre a pessoa.",
    "example": [
      "I see your point, but I would question that assumption.",
      "Entendo seu ponto, mas questionaria essa premissa."
    ],
    "mistake": "I see your point não significa concordância total; pode introduzir uma objeção.",
    "task": "Escreva um diálogo de oito falas sobre transporte urbano: duas opiniões, um ponto de acordo e um desacordo respeitoso.",
    "passage": "At a neighbourhood meeting, residents discussed closing one street to cars on weekends. Priya supported the plan because children could play safely. Daniel worried that elderly residents might lose easy access to their homes. Priya acknowledged the concern and proposed allowing accessible vehicles through a designated entrance. The group agreed to test the idea for one month rather than decide permanently.",
    "read": [
      [
        "Que objeção Daniel apresenta?",
        "A dificuldade de acesso para idosos.",
        "A falta de crianças na região.",
        "O preço dos livros escolares."
      ],
      [
        "Como o grupo lida com a divergência?",
        "Decide testar uma solução com acesso adaptado.",
        "Fecha a rua para carros sem pensar nos moradores idosos.",
        "Aprova a proibição permanente sem teste."
      ]
    ],
    "turns": [
      [
        "Host",
        "Should every lecture be recorded?"
      ],
      [
        "Student",
        "Recordings help learners revise, but privacy matters."
      ],
      [
        "Teacher",
        "I agree about revision. We should ask speakers for consent."
      ],
      [
        "Host",
        "So both access and permission belong in the policy."
      ]
    ],
    "dialogue": [
      [
        "Qual valor adicional a professora traz?",
        "Consentimento para a gravação.",
        "Redução do currículo.",
        "Obrigação de proibir aulas presenciais."
      ],
      [
        "Qual posição é construída em conjunto?",
        "Acesso com respeito à permissão.",
        "Gravar sem consultar ninguém.",
        "Eliminar gravações em todos os casos."
      ]
    ],
    "examPassage": "A town council considered extending park opening hours. Some residents wanted evening access for people who worked late. Others raised concerns about noise near residential buildings. One councillor suggested a trial ending at nine instead of eleven, with noise measurements and a public review. The proposal did not fully satisfy either side, but it gave them evidence for a later decision.",
    "examRead": [
      [
        "Qual proposta busca conciliar as posições?",
        "Um teste até nove horas com medição de ruído.",
        "Abertura incondicional até madrugada.",
        "Fechamento definitivo do parque."
      ],
      [
        "Por que a decisão não é final?",
        "O teste produzirá evidências para revisão.",
        "O parque não existe.",
        "Todos já concordaram com o fechamento."
      ]
    ],
    "examTurns": [
      [
        "A",
        "Remote work can cut travel time."
      ],
      [
        "B",
        "That is true, although not every job can be done remotely."
      ],
      [
        "A",
        "Agreed. Our proposal should specify which roles are eligible."
      ]
    ],
    "examDialogue": [
      [
        "Que ressalva B faz?",
        "Nem todas as funções permitem trabalho remoto.",
        "Ninguém trabalha de casa.",
        "O deslocamento sempre aumenta."
      ],
      [
        "Qual ajuste é aceito?",
        "Definir funções elegíveis.",
        "Eliminar todas as políticas.",
        "Ignorar diferenças entre profissões."
      ]
    ]
  },
  {
    "id": "u68",
    "title": "Notícias: diferenciar fato, inferência e enquadramento",
    "concept": "Uma notícia pode descrever um acontecimento e sugerir uma explicação que não foi testada.",
    "rule": "Use reported, according to e may have quando a fonte ou o grau de certeza importa. Compare o título com o corpo do texto e pergunte se os dados realmente sustentam uma causalidade.",
    "example": [
      "The figures rose, although the cause remains uncertain.",
      "Os números aumentaram, embora a causa continue incerta."
    ],
    "mistake": "Dois eventos ocorrendo juntos não demonstram automaticamente que um causou o outro.",
    "task": "Reescreva dois títulos sensacionalistas como resumos neutros de 100 palavras com uma limitação explícita.",
    "passage": "A local newspaper reported that bicycle sales rose by twenty percent during spring. A shop owner said the increase might be linked to a new cycle lane, but the article did not compare sales with earlier years or ask customers why they bought bicycles. The headline claimed that the lane had transformed shopping habits. A reader pointed out that the evidence showed a rise in sales, not its unique cause.",
    "read": [
      [
        "Qual dado foi relatado?",
        "Vendas de bicicletas subiram vinte por cento.",
        "Toda a população abandonou os carros.",
        "A nova ciclovia causou o aumento das vendas na primavera."
      ],
      [
        "O que torna o título mais forte que o texto?",
        "Atribui uma causa única sem demonstrá-la.",
        "Omite qualquer data de publicação.",
        "Compara as vendas da primavera com as do ano anterior."
      ]
    ],
    "turns": [
      [
        "Editor",
        "Can we say the app improved exam results?"
      ],
      [
        "Reporter",
        "Scores rose after it was introduced, but the school also changed its timetable."
      ],
      [
        "Editor",
        "Then we should report the improvement without assigning a sole cause."
      ]
    ],
    "dialogue": [
      [
        "Que evento dificulta isolar uma causa?",
        "Uma alteração simultânea no horário escolar.",
        "Uma comparação com os resultados de anos anteriores.",
        "A suspensão das provas."
      ],
      [
        "Qual decisão editorial é tomada?",
        "Relatar a melhora com ressalva causal.",
        "Afirmar que o aplicativo causou tudo.",
        "Dizer que o novo horário escolar explica toda a melhora."
      ]
    ],
    "examPassage": "A headline read: “New library hours make the town happier.” The report cited more visitors after evening opening hours were introduced. It also mentioned a summer festival that brought tourists to the area. No survey measured happiness. The headline therefore combined an observed attendance increase with a broader claim about wellbeing that the article could not establish.",
    "examRead": [
      [
        "Que mudança foi observada?",
        "Aumento de visitantes na biblioteca.",
        "Melhora comprovada de felicidade.",
        "Desaparecimento do turismo."
      ],
      [
        "Qual evidência falta para sustentar o título?",
        "Uma medida de bem-estar.",
        "O número de livros disponíveis.",
        "A data do festival."
      ]
    ],
    "examTurns": [
      [
        "Host",
        "The new benches caused people to visit the square more often, right?"
      ],
      [
        "Researcher",
        "Visits increased, but we also held free concerts there."
      ],
      [
        "Host",
        "So the benches are only one possible explanation."
      ]
    ],
    "examDialogue": [
      [
        "O que impede afirmar causa única?",
        "Concertos gratuitos ocorreram no mesmo período.",
        "Não há uma praça.",
        "As visitas diminuíram."
      ],
      [
        "Como a pessoa entrevistadora corrige a formulação?",
        "Apresenta bancos como explicação possível.",
        "Afirma certeza maior.",
        "Nega o aumento das visitas."
      ]
    ]
  },
  {
    "id": "u73",
    "title": "Ensaio B2: ponderar evidências e limitações",
    "concept": "Um argumento equilibrado apresenta uma tese clara, evidência relevante e contra-argumento real.",
    "rule": "Organize claim → evidence → limitation → response. Use nevertheless para contraste e therefore para consequência. Ajuste o alcance da conclusão aos dados disponíveis. Uma objeção não deve ser uma caricatura.",
    "example": [
      "The policy is promising; nevertheless, access remains unequal.",
      "A política é promissora; mesmo assim, o acesso continua desigual."
    ],
    "mistake": "Uma amostra pequena não autoriza afirmar que a mesma tendência vale para todo o país.",
    "task": "Escreva 180 a 240 palavras sobre educação híbrida, incluindo tese, contra-argumento, evidência e limite da fonte.",
    "passage": "A university piloted optional video lectures in three departments. Attendance at revision sessions increased, and many students praised the flexibility. However, those without reliable internet reported difficulties. The evaluators recommended keeping recordings, offering campus study spaces and repeating the study with more departments. They described the pilot as encouraging but said it was too limited to prove that online lectures benefited every student equally.",
    "read": [
      [
        "Qual recomendação responde ao problema de acesso?",
        "Manter gravações e oferecer espaços presenciais.",
        "Substituir as gravações por aulas presenciais obrigatórias para todos.",
        "Obrigar todos a estudar apenas em casa."
      ],
      [
        "Qual é o limite da conclusão?",
        "O projeto envolveu apenas três departamentos.",
        "Não houve avaliações.",
        "Todos tinham internet de alta qualidade."
      ]
    ],
    "turns": [
      [
        "Researcher",
        "Most respondents supported the new schedule."
      ],
      [
        "Reviewer",
        "How many people were invited but did not respond?"
      ],
      [
        "Researcher",
        "We have that figure. I will include it and discuss potential bias."
      ]
    ],
    "dialogue": [
      [
        "Que possível problema é levantado?",
        "Viés de não resposta.",
        "Falta de título do relatório.",
        "Ausência de uma sala de aula."
      ],
      [
        "Qual revisão fortalece a avaliação?",
        "Informar participação e discutir viés.",
        "Descartar quem não respondeu sem explicação.",
        "Afirmar consenso total."
      ]
    ],
    "examPassage": "A city offered discounted bus fares for six months. Ridership grew on routes close to universities, while rural routes changed little. The official summary celebrated the rise in total trips, but independent reviewers asked whether the benefit reached residents equally. They suggested analysing the routes separately before making the discount permanent.",
    "examRead": [
      [
        "Por que revisar os dados por rota?",
        "Para avaliar se o benefício foi distribuído igualmente.",
        "Para evitar contabilizar viagens.",
        "Para provar que ninguém usou o desconto."
      ],
      [
        "Qual conclusão é sustentada?",
        "Houve aumento total, com diferenças entre rotas.",
        "Todas as áreas tiveram crescimento idêntico.",
        "O desconto não teve utilização."
      ]
    ],
    "examTurns": [
      [
        "Author",
        "I claim the training worked for all employees."
      ],
      [
        "Editor",
        "Your evidence includes only the night shift."
      ],
      [
        "Author",
        "I will limit the claim to the participants studied."
      ]
    ],
    "examDialogue": [
      [
        "Que fragilidade o editor identifica?",
        "Generalização além da amostra.",
        "Erro na data da reunião.",
        "Ausência de qualquer funcionário noturno."
      ],
      [
        "Como a pessoa autora corrige?",
        "Restringe a conclusão ao grupo estudado.",
        "Inventa dados sobre outros turnos.",
        "Mantém a afirmação universal."
      ]
    ]
  },
  {
    "id": "u74",
    "title": "Palestras: identificar tese, ressalva e exemplo",
    "concept": "Para compreender uma apresentação longa, faça notas sobre a estrutura, não sobre cada palavra.",
    "rule": "Identifique a afirmação central, os exemplos e as ressalvas do orador. Sinais como first, in contrast e in conclusion ajudam a localizar a função de cada trecho. Diferencie exemplo ilustrativo de evidência conclusiva.",
    "example": [
      "The speaker illustrates a possibility rather than proving a general rule.",
      "O palestrante ilustra uma possibilidade, em vez de provar uma regra geral."
    ],
    "mistake": "Um exemplo memorável não é necessariamente uma amostra representativa.",
    "task": "Ouça uma palestra curta e produza um resumo de 130 a 190 palavras com tese, dois pontos e uma limitação.",
    "passage": "In a talk about public libraries, the speaker first described them as spaces for books and quiet study. She then argued that modern libraries could also support job seekers, language learners and community meetings. To illustrate, she described a pilot where visitors received assistance with online forms. She concluded by acknowledging that not every library had funding or staff for these services and called for careful local planning.",
    "read": [
      [
        "Qual é a tese ampliada da palestra?",
        "Bibliotecas podem oferecer outros serviços comunitários.",
        "Bibliotecas devem abandonar livros.",
        "Todas as bibliotecas já possuem financiamento suficiente."
      ],
      [
        "Qual ressalva acompanha a conclusão?",
        "Capacidade e recursos variam entre bibliotecas.",
        "O exemplo foi uma lei nacional.",
        "Não existem usuários de bibliotecas."
      ]
    ],
    "turns": [
      [
        "Host",
        "What is the central message of your presentation?"
      ],
      [
        "Speaker",
        "Small experiments can reveal needs before major investments."
      ],
      [
        "Host",
        "But one experiment cannot represent every community."
      ],
      [
        "Speaker",
        "Exactly. We need comparisons and local evidence."
      ]
    ],
    "dialogue": [
      [
        "Qual princípio é defendido?",
        "Testar em pequena escala antes de investir muito.",
        "Eliminar qualquer avaliação.",
        "Investir sem consultar usuários."
      ],
      [
        "Que limitação é reconhecida?",
        "Um experimento não representa todas as comunidades.",
        "Todo experimento tem resultado universal.",
        "O experimento foi feito com poucos voluntários e por pouco tempo."
      ]
    ],
    "examPassage": "A speaker on urban gardens outlined three points: shared spaces may improve neighbourhood contact; maintenance requires volunteers; and local regulations can limit planting. She told one successful story but cautioned that volunteers were already struggling in other districts. Her conclusion favoured supporting gardens where long-term maintenance plans existed.",
    "examRead": [
      [
        "Que condição acompanha a recomendação?",
        "Um plano de manutenção duradouro.",
        "Um único exemplo de sucesso.",
        "A ausência de voluntários."
      ],
      [
        "Que função tem o caso de sucesso?",
        "Ilustrar uma possibilidade, não provar sucesso universal.",
        "Substituir todas as evidências.",
        "Demonstrar uma lei científica."
      ]
    ],
    "examTurns": [
      [
        "Moderator",
        "Is this one hospital enough to justify nationwide adoption?"
      ],
      [
        "Speaker",
        "Not yet. It offers useful clues, but we need more sites."
      ],
      [
        "Moderator",
        "So your conclusion is provisional."
      ]
    ],
    "examDialogue": [
      [
        "Qual posição da palestrante?",
        "O caso sugere pistas, mas requer comparação.",
        "Um hospital prova o efeito nacional.",
        "O teste foi abandonado."
      ],
      [
        "Como o moderador classifica a conclusão?",
        "Provisória.",
        "Definitiva e universal.",
        "Irrelevante por definição."
      ]
    ]
  },
  {
    "id": "u78",
    "title": "Ironia C1: distinguir intenção e sentido literal",
    "concept": "Ironia e implicatura exigem contexto, expectativa e relação entre interlocutores.",
    "rule": "Compare o significado literal com o que a situação comunica. Marcadores como Well, that went brilliantly após um fracasso podem inverter a avaliação. Mas não presuma sarcasmo sem contexto suficiente: registre interpretações alternativas.",
    "example": [
      "That went brilliantly, she said after the projector failed.",
      "Foi brilhante, ela disse depois que o projetor falhou."
    ],
    "mistake": "Nem toda frase negativa é ironia; a entonação isolada nem sempre resolve ambiguidades.",
    "task": "Analise 180–220 palavras de diálogo: identifique duas implicaturas e uma leitura alternativa plausível.",
    "passage": "During a conference, the screen froze just as the keynote speaker began. The organiser whispered, “Excellent timing,” while technicians hurried to restart the projector. Later, when the equipment worked, the same organiser said, “Excellent timing,” and smiled as the audience applauded. The words were identical, but the first occurrence contrasted sharply with the inconvenience, whereas the second matched the positive event.",
    "read": [
      [
        "Qual fator muda a interpretação da mesma expressão?",
        "O contexto do acontecimento em cada momento.",
        "A posição da expressão no início ou no fim da frase.",
        "A nacionalidade dos técnicos."
      ],
      [
        "Por que a primeira fala pode ser irônica?",
        "O elogio contradiz a situação ruim.",
        "A apresentação terminou normalmente.",
        "O público estava ausente."
      ]
    ],
    "turns": [
      [
        "Manager",
        "I asked for a concise summary. This is thirty pages."
      ],
      [
        "Analyst",
        "I may have interpreted concise rather generously."
      ],
      [
        "Manager",
        "Could you prepare a one-page version for tomorrow?"
      ],
      [
        "Analyst",
        "Yes, that would be more appropriate."
      ]
    ],
    "dialogue": [
      [
        "Qual estratégia emprega o analista?",
        "Humor autodepreciativo para reconhecer o problema.",
        "Acusação direta ao gestor.",
        "Recusa da tarefa."
      ],
      [
        "Qual solução é negociada?",
        "Uma versão de uma página.",
        "Um relatório com mais trinta páginas.",
        "A suspensão da reunião."
      ]
    ],
    "examPassage": "When the long-awaited train was delayed again, Elena glanced at the departure board and said, “How wonderfully predictable.” A stranger laughed, while a new traveller asked whether the timetable was reliable. Elena clarified that the phrase expressed frustration, not admiration. The contrast between the positive adjective and repeated delays created the ironic effect.",
    "examRead": [
      [
        "Qual emoção a fala expressa nesse contexto?",
        "Frustração com atrasos recorrentes.",
        "Satisfação com pontualidade.",
        "Indiferença ao transporte."
      ],
      [
        "Por que houve mal-entendido?",
        "O sentido literal positivo não correspondia à intenção.",
        "Elena falou de ônibus, não de trem.",
        "O quadro mostrava adiantamento."
      ]
    ],
    "examTurns": [
      [
        "Chair",
        "The two-hour meeting produced no decision."
      ],
      [
        "Member",
        "A spectacular achievement in efficiency."
      ],
      [
        "Chair",
        "I take that as a request to change our process."
      ]
    ],
    "examDialogue": [
      [
        "Qual é a intenção provável do comentário?",
        "Criticar a ineficiência por ironia.",
        "Elogiar o resultado da reunião literalmente.",
        "Confirmar uma decisão tomada."
      ],
      [
        "O que a coordenação infere?",
        "Há insatisfação com o processo atual.",
        "Todos apoiam reuniões ainda mais longas.",
        "Nenhuma crítica foi feita."
      ]
    ]
  },
  {
    "id": "u85",
    "title": "C2: síntese de duas fontes com inferências limitadas",
    "concept": "Síntese avançada compara definições, métodos, populações e incertezas sem apagar conflitos.",
    "rule": "Ao combinar fontes, indique o que cada uma mede, onde convergem, onde divergem e o que permanece inconclusivo. Use formulations such as may reflect, is consistent with e cannot establish. Nunca converta correlação, opinião ou amostra limitada em certeza universal.",
    "example": [
      "The findings are consistent, but they do not address the same population.",
      "Os resultados são compatíveis, mas não estudam a mesma população."
    ],
    "mistake": "Duas fontes favoráveis não garantem a mesma conclusão se definem o resultado de forma diferente.",
    "task": "Escreva uma síntese de 250 a 320 palavras integrando duas evidências contrastantes, métodos, conclusão provisória e uma pergunta de pesquisa.",
    "passage": "An education report described an online mentoring programme in four urban schools. Participation increased, but there was no comparison group. A separate rural study found that students valued face-to-face mentoring, although the sample was small and based on interviews rather than attendance records. Both reports suggested that access to support mattered. Yet one measured participation and the other explored perceptions, so neither established the best mentoring format across different settings.",
    "read": [
      [
        "Qual conclusão é defensável a partir das fontes?",
        "O acesso ao apoio importa, mas o formato ideal permanece incerto.",
        "A orientação online é superior em qualquer contexto.",
        "O apoio presencial funciona melhor, como mostram os registros de frequência."
      ],
      [
        "Qual diferença metodológica importa?",
        "Participação registrada versus percepções em entrevistas.",
        "Os dois estudos usaram exatamente os mesmos instrumentos.",
        "Nenhum relatório abordou mentoria."
      ]
    ],
    "turns": [
      [
        "Researcher A",
        "We found more registrations after the campaign."
      ],
      [
        "Researcher B",
        "Our interviews suggest greater confidence, but only among volunteers."
      ],
      [
        "Moderator",
        "Then we must not describe both outcomes as measured learning gains."
      ],
      [
        "Researcher A",
        "Agreed. We can compare them while keeping the measures distinct."
      ]
    ],
    "dialogue": [
      [
        "Qual erro o moderador evita?",
        "Tratar inscrições e confiança como aprendizagem medida.",
        "Comparar estudos com diferentes métodos.",
        "Comparar estudos com métodos diferentes e somar os números."
      ],
      [
        "Qual síntese é proposta?",
        "Comparar os achados mantendo os indicadores distintos.",
        "Somar os números como se medíssem a mesma variável.",
        "Omitir o perfil dos participantes."
      ]
    ],
    "examPassage": "A transport survey of city commuters reported that flexible ticketing correlated with higher satisfaction. An independent accessibility audit, conducted with a smaller sample of wheelchair users, identified persistent barriers at several stations. The two findings were not necessarily contradictory: overall satisfaction and accessibility for a specific group described different outcomes. An evidence-based summary would report both, explain the limits of each method and avoid claiming that higher satisfaction proved universal access.",
    "examRead": [
      [
        "Qual é a síntese mais rigorosa?",
        "A satisfação geral cresceu, mas barreiras persistiram para um grupo.",
        "A satisfação comprovou acessibilidade para todos.",
        "O relatório de acessibilidade invalidou todas as respostas."
      ],
      [
        "Qual distinção é essencial?",
        "Satisfação geral e acessibilidade específica não são a mesma variável.",
        "Os dois relatórios medem exatamente a mesma coisa.",
        "Uma auditoria substitui qualquer questionário."
      ]
    ],
    "examTurns": [
      [
        "Author",
        "The pilot shows that our method works everywhere."
      ],
      [
        "Reviewer",
        "Your sample includes two well-funded clinics."
      ],
      [
        "Author",
        "I will narrow the claim and propose testing less-resourced sites."
      ]
    ],
    "examDialogue": [
      [
        "Qual limitação precisa aparecer na síntese?",
        "A amostra cobre apenas duas clínicas bem financiadas.",
        "O estudo incluiu todos os hospitais.",
        "Não houve projeto piloto."
      ],
      [
        "Que próximo passo é justificado?",
        "Testar unidades com menos recursos.",
        "Declarar universalidade sem novos dados.",
        "Eliminar a descrição da amostra."
      ]
    ]
  }
];
const extraExamples={
  "u20": [
    {
      "source": "Walk straight until the next crossing.",
      "target": "Siga em frente até o próximo cruzamento."
    },
    {
      "source": "Is this the stop for the museum?",
      "target": "Este é o ponto do museu?"
    }
  ],
  "u30": [
    {
      "source": "I am available on Thursday morning.",
      "target": "Estou disponível na quinta-feira de manhã."
    },
    {
      "source": "Please let me know which day works best.",
      "target": "Por favor, diga qual dia é melhor."
    }
  ],
  "u66": [
    {
      "source": "I agree about the cost, but I have another concern.",
      "target": "Concordo sobre o custo, mas tenho outra preocupação."
    },
    {
      "source": "Could we try the proposal for one month?",
      "target": "Podemos testar a proposta por um mês?"
    }
  ],
  "u68": [
    {
      "source": "The article reported an increase, not its cause.",
      "target": "A reportagem relatou um aumento, não sua causa."
    },
    {
      "source": "According to the survey, opinions were divided.",
      "target": "Segundo a pesquisa, as opiniões estavam divididas."
    }
  ],
  "u73": [
    {
      "source": "The sample was small; therefore, our conclusion is limited.",
      "target": "A amostra foi pequena; portanto, nossa conclusão é limitada."
    },
    {
      "source": "One objection is that access differs between groups.",
      "target": "Uma objeção é que o acesso difere entre os grupos."
    }
  ],
  "u74": [
    {
      "source": "First, the speaker outlines the central claim.",
      "target": "Primeiro, o palestrante apresenta a tese central."
    },
    {
      "source": "The example illustrates rather than proves the argument.",
      "target": "O exemplo ilustra, em vez de provar, o argumento."
    }
  ],
  "u78": [
    {
      "source": "Her praise sounded ironic after the failure.",
      "target": "O elogio dela soou irônico após a falha."
    },
    {
      "source": "Without context, the remark could be interpreted differently.",
      "target": "Sem contexto, o comentário poderia ser interpretado de outra maneira."
    }
  ],
  "u85": [
    {
      "source": "These sources address different outcomes and populations.",
      "target": "Essas fontes abordam resultados e populações distintos."
    },
    {
      "source": "The evidence does not establish a universal effect.",
      "target": "As evidências não estabelecem um efeito universal."
    }
  ]
};
const q=(unit,lessonId,type,stem,answers,stimulus,prefix,i)=>({id:`${prefix}-${unit}-${type}-${i+1}`,lessonId,type,prompt:stem,choices:answers,answer:answers[0],tip:type==='read'?'Localize no texto o que é afirmado, não apenas sugerido.':'Ouça novamente e diferencie o fato, a hipótese e a intenção.',...(type==='read'?{passage:stimulus}:{turns:stimulus.map(([speaker,text])=>({speaker,text}))})});
export const newLabUnitIds=labs.map(b=>b.id);
// Estratégias erradas, mas plausíveis, sobre o mesmo tema de cada oficina.
const STRATEGY_WRONG={
 u20:['Decore o mapa inteiro da cidade antes de pedir qualquer informação a alguém na rua.','Peça o caminho só com o nome do lugar, sem confirmar o destino.'],
 u30:['Um e-mail útil é longo e explica cada detalhe antes de fazer o pedido.','Um e-mail útil vai direto ao pedido, sem motivo nem cumprimento.'],
 u66:['Uma discussão produtiva repete a própria tese, sem ouvir a outra pessoa, até que ela aceite o seu ponto.','Uma discussão produtiva evita justificar a tese para não alongar a conversa.'],
 u68:['Uma notícia sempre comprova a explicação que menciona.','Se a notícia cita um especialista, a explicação já foi testada.'],
 u73:['Um argumento equilibrado evita contra-argumentos para não enfraquecer a tese.','Um argumento equilibrado reúne o máximo de exemplos, mesmo pouco relevantes.'],
 u74:['Para compreender uma apresentação longa, anote cada palavra que o palestrante diz.','Para compreender uma apresentação longa, ignore a estrutura da fala e anote só os números e as datas.'],
 u78:['A ironia se entende só pelas palavras, sem depender do contexto.','Todo elogio dito em tom neutro é ironia.'],
 u85:['Síntese avançada escolhe só a fonte mais recente e descarta as que discordam dela, para evitar confusão.','Síntese avançada junta as definições numa só e apaga os conflitos entre elas.']
};
export function applySkillLabs(units){
 const byId=new Map(labs.map(x=>[x.id,x]));
 return units.map(unit=>{
  const b=byId.get(unit.id);if(!b)return unit;
  const lessonId=`lab-${unit.id}`;
  if(unit.lessons.some(l=>l.id===lessonId))throw Error(`Laboratório duplicado ${lessonId}`);
  const make=(type,items,stimulus,prefix)=>items.map(([stem,...answers],i)=>q(unit.id,lessonId,type,stem,answers,stimulus,prefix,i));
  const practice=[...make('read',b.read,b.passage,'lab-practice'),...make('dialogue',b.dialogue,b.turns,'lab-practice')];
  const lesson={id:lessonId,title:b.title,description:'Oficina com texto, diálogo e produção autoral',goal:b.concept,theory:{concept:b.concept,rule:b.rule,examples:[{source:b.example[0],target:b.example[1]},...(extraExamples[b.id]||[])],mistake:b.mistake,practice:b.task},exercises:[
   practice[0],practice[2],practice[1],practice[3],
   {id:`${lessonId}-choice`,type:'choice',prompt:'Qual estratégia ajuda a trabalhar o tema desta oficina?',choices:[b.concept,...(STRATEGY_WRONG[b.id]||['Uma frase longa sempre contém mais evidências.','Todo exemplo individual comprova uma regra geral.'])],answer:b.concept,tip:b.rule},
   {id:`${lessonId}-type`,type:'type',prompt:`Digite a frase em inglês: “${b.example[1]}”`,answer:b.example[0],tip:b.rule},
   {id:`${lessonId}-speak`,type:'speak',prompt:'Leia o exemplo em voz alta e compare com o áudio.',answer:b.example[0],tip:'Reconhecer palavras não é avaliar pronúncia ou fluência.'}
  ]};
  const examRead=make('read',b.examRead,b.examPassage,'lab-exam');
  const examDialogue=make('dialogue',b.examDialogue,b.examTurns,'lab-exam');
  const existing=unit.independentAssessment;
  if(!Array.isArray(existing?.skip)||!Array.isArray(existing?.placement))throw Error(`Prova independente ausente em ${unit.id}`);
  return {...unit,lessons:[...unit.lessons,lesson],independentAssessment:{...existing,placement:[...existing.placement,examRead[0],examDialogue[0]],skip:[...existing.skip,...examRead,...examDialogue]}};
 });
}
