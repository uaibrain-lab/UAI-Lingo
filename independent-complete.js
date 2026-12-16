// v0.13.0: avaliações inéditas das 28 unidades pendentes.
// Conteúdo independente da prática, criado para uso local e sem APIs externas.
// O objetivo é verificar compreensão, não certificar proficiência.
const scenarios = [
 {
  "unit": "u13",
  "lessonIndex": 0,
  "passage": "When the museum opened yesterday, there were only two visitors in the lobby. The guide was nervous because the main exhibition was closed for repairs, but the visitors were happy to see a smaller photography show instead. The weather was cold and the café was quiet.",
  "read": [
   {
    "prompt": "Por que o guia estava nervoso?",
    "choices": [
     "A exposição principal estava fechada para reparos.",
     "O museu estava lotado.",
     "O café não abriu.",
     "Os visitantes chegaram atrasados."
    ],
    "answer": "A exposição principal estava fechada para reparos."
   },
   {
    "prompt": "O que os visitantes aceitaram visitar?",
    "choices": [
     "Uma mostra de fotografia menor.",
     "Uma exposição de esculturas.",
     "A cafeteria.",
     "Uma exposição de história natural."
    ],
    "answer": "Uma mostra de fotografia menor."
   }
  ],
  "turns": [
   {
    "speaker": "Guide",
    "text": "Were you at the theatre last night?"
   },
   {
    "speaker": "Lia",
    "text": "Yes, but my brother was at home because he was ill."
   },
   {
    "speaker": "Guide",
    "text": "Was the performance long?"
   },
   {
    "speaker": "Lia",
    "text": "No, it was only an hour."
   }
  ],
  "listen": [
   {
    "prompt": "Onde estava o irmão de Lia?",
    "choices": [
     "Em casa, porque estava doente.",
     "No teatro com Lia.",
     "No hospital.",
     "Na escola."
    ],
    "answer": "Em casa, porque estava doente."
   },
   {
    "prompt": "Quanto durou a apresentação?",
    "choices": [
     "Uma hora.",
     "Duas horas.",
     "Trinta minutos.",
     "Três horas."
    ],
    "answer": "Uma hora."
   }
  ]
 },
 {
  "unit": "u13",
  "lessonIndex": 1,
  "passage": "Last Saturday, a group of students cleaned the riverbank near their school. They collected plastic bottles, painted a wooden sign and planted five trees. They finished before lunch because rain was forecast for the afternoon. Their teacher thanked them for their work.",
  "read": [
   {
    "prompt": "O que os estudantes plantaram?",
    "choices": [
     "Cinco árvores.",
     "Dez flores.",
     "Três arbustos.",
     "Uma horta inteira."
    ],
    "answer": "Cinco árvores."
   },
   {
    "prompt": "Por que terminaram antes do almoço?",
    "choices": [
     "Havia previsão de chuva à tarde.",
     "A professora precisou sair.",
     "Ficaram sem ferramentas.",
     "Começou a nevar."
    ],
    "answer": "Havia previsão de chuva à tarde."
   }
  ],
  "turns": [
   {
    "speaker": "Ana",
    "text": "Did you call the library yesterday?"
   },
   {
    "speaker": "Ben",
    "text": "Yes, I called in the morning and reserved two books."
   },
   {
    "speaker": "Ana",
    "text": "Did you collect them?"
   },
   {
    "speaker": "Ben",
    "text": "No, I worked late, so I collected them today."
   }
  ],
  "listen": [
   {
    "prompt": "Quando Ben reservou os livros?",
    "choices": [
     "Ontem de manhã.",
     "Hoje à noite.",
     "Na semana passada.",
     "Hoje de manhã."
    ],
    "answer": "Ontem de manhã."
   },
   {
    "prompt": "Quando Ben retirou os livros?",
    "choices": [
     "Hoje.",
     "Ontem.",
     "Amanhã.",
     "No sábado."
    ],
    "answer": "Hoje."
   }
  ]
 },
 {
  "unit": "u13",
  "lessonIndex": 2,
  "passage": "Two weeks ago, Mateo took a train to visit his aunt. He lost his phone on the journey but found it under his seat before arriving. His aunt made soup for dinner, and they spent the evening looking through old family photographs. Mateo returned home on Sunday.",
  "read": [
   {
    "prompt": "Onde Mateo encontrou o telefone?",
    "choices": [
     "Debaixo do assento.",
     "Na estação.",
     "Na casa da tia.",
     "Na bagagem."
    ],
    "answer": "Debaixo do assento."
   },
   {
    "prompt": "O que Mateo e a tia fizeram à noite?",
    "choices": [
     "Viram fotografias antigas da família.",
     "Assistiram a uma peça.",
     "Foram ao cinema.",
     "Visitaram um mercado."
    ],
    "answer": "Viram fotografias antigas da família."
   }
  ],
  "turns": [
   {
    "speaker": "Nina",
    "text": "Did you buy a new jacket?"
   },
   {
    "speaker": "Leo",
    "text": "No, I found my old one in the attic."
   },
   {
    "speaker": "Nina",
    "text": "Who gave it to you?"
   },
   {
    "speaker": "Leo",
    "text": "My grandmother bought it for me years ago."
   }
  ],
  "listen": [
   {
    "prompt": "Onde Leo encontrou a jaqueta?",
    "choices": [
     "No sótão.",
     "Na loja.",
     "Na escola.",
     "Na lavanderia."
    ],
    "answer": "No sótão."
   },
   {
    "prompt": "Quem comprou a jaqueta originalmente?",
    "choices": [
     "A avó de Leo.",
     "Nina.",
     "A mãe de Nina.",
     "O pai de Leo."
    ],
    "answer": "A avó de Leo."
   }
  ]
 },
 {
  "unit": "u14",
  "lessonIndex": 0,
  "passage": "At a school reunion, Sara asked why the old sports hall had closed. The headteacher explained that a storm had damaged its roof three years earlier. The school repaired the library first because students needed a quiet place to study, and a new sports hall opened last month.",
  "read": [
   {
    "prompt": "Por que o ginásio antigo fechou?",
    "choices": [
     "Uma tempestade danificou o teto.",
     "Houve um incêndio na biblioteca.",
     "A escola mudou de cidade.",
     "Os alunos deixaram de praticar esporte."
    ],
    "answer": "Uma tempestade danificou o teto."
   },
   {
    "prompt": "Qual prédio a escola reparou primeiro?",
    "choices": [
     "A biblioteca.",
     "O ginásio.",
     "O refeitório.",
     "O auditório."
    ],
    "answer": "A biblioteca."
   }
  ],
  "turns": [
   {
    "speaker": "Oli",
    "text": "When did you meet the new coach?"
   },
   {
    "speaker": "Eva",
    "text": "I met her on Monday after my history class."
   },
   {
    "speaker": "Oli",
    "text": "What did she ask you?"
   },
   {
    "speaker": "Eva",
    "text": "She asked whether I had played basketball before."
   }
  ],
  "listen": [
   {
    "prompt": "Quando Eva conheceu a treinadora?",
    "choices": [
     "Na segunda-feira.",
     "No domingo.",
     "Na terça-feira.",
     "Na sexta-feira."
    ],
    "answer": "Na segunda-feira."
   },
   {
    "prompt": "O que a treinadora perguntou?",
    "choices": [
     "Se Eva já havia jogado basquete.",
     "Se Eva sabia nadar.",
     "Se Eva estudava história.",
     "Se Eva podia viajar."
    ],
    "answer": "Se Eva já havia jogado basquete."
   }
  ]
 },
 {
  "unit": "u14",
  "lessonIndex": 1,
  "passage": "The train company said the morning service did not leave on time because of a signalling problem. Passengers did not wait at the station all day: most travelled on a replacement bus, while a few chose to return home. The train service resumed in the evening.",
  "read": [
   {
    "prompt": "Por que o trem da manhã atrasou?",
    "choices": [
     "Houve um problema de sinalização.",
     "Faltavam maquinistas.",
     "Choveu muito.",
     "A estação estava fechada para limpeza."
    ],
    "answer": "Houve um problema de sinalização."
   },
   {
    "prompt": "Como a maioria dos passageiros prosseguiu?",
    "choices": [
     "Em um ônibus substituto.",
     "Em um trem expresso.",
     "A pé até outra cidade.",
     "Em táxis gratuitos."
    ],
    "answer": "Em um ônibus substituto."
   }
  ],
  "turns": [
   {
    "speaker": "Tom",
    "text": "Did Mara finish the report yesterday?"
   },
   {
    "speaker": "Ida",
    "text": "No, she did not. Her laptop stopped working."
   },
   {
    "speaker": "Tom",
    "text": "Did she lose the draft?"
   },
   {
    "speaker": "Ida",
    "text": "Luckily not. She saved it in the cloud on Friday."
   }
  ],
  "listen": [
   {
    "prompt": "Por que Mara não terminou o relatório?",
    "choices": [
     "O computador parou de funcionar.",
     "Ela perdeu o arquivo no trem.",
     "Ficou sem internet durante uma viagem.",
     "O chefe cancelou o projeto."
    ],
    "answer": "O computador parou de funcionar."
   },
   {
    "prompt": "Por que ela não perdeu o rascunho?",
    "choices": [
     "Havia salvo na nuvem.",
     "Tinha uma cópia impressa.",
     "Enviou à professora.",
     "Escreveu tudo à mão."
    ],
    "answer": "Havia salvo na nuvem."
   }
  ]
 },
 {
  "unit": "u14",
  "lessonIndex": 2,
  "passage": "Last winter, Amir visited a coastal town for the first time. He arrived by bus on Friday, met his cousin at a small bakery and explored the harbour on Saturday. When strong winds began, they went into a museum. The visit was unplanned but became his favourite part of the trip.",
  "read": [
   {
    "prompt": "Em que dia Amir explorou o porto?",
    "choices": [
     "No sábado.",
     "Na sexta-feira.",
     "No domingo.",
     "Na segunda-feira."
    ],
    "answer": "No sábado."
   },
   {
    "prompt": "Por que entraram no museu?",
    "choices": [
     "Ventos fortes começaram.",
     "Já tinham comprado os ingressos.",
     "O porto fechou por um festival.",
     "Procuravam a padaria."
    ],
    "answer": "Ventos fortes começaram."
   }
  ],
  "turns": [
   {
    "speaker": "Luz",
    "text": "How did your camping trip end?"
   },
   {
    "speaker": "Rob",
    "text": "We left early on Sunday because the tent leaked."
   },
   {
    "speaker": "Luz",
    "text": "Did you get completely wet?"
   },
   {
    "speaker": "Rob",
    "text": "No, we moved our bags into the car before the storm."
   }
  ],
  "listen": [
   {
    "prompt": "Por que Rob saiu mais cedo?",
    "choices": [
     "A barraca tinha vazamentos.",
     "Perdeu as chaves do carro.",
     "O parque estava lotado.",
     "O ônibus chegou adiantado."
    ],
    "answer": "A barraca tinha vazamentos."
   },
   {
    "prompt": "Como protegeram as bolsas da tempestade?",
    "choices": [
     "Colocando-as no carro.",
     "Deixando-as na barraca.",
     "Levando-as à recepção.",
     "Escondendo-as sob uma árvore."
    ],
    "answer": "Colocando-as no carro."
   }
  ]
 },
 {
  "unit": "u15",
  "lessonIndex": 0,
  "passage": "A cycling club compared three routes. The lakeside path was shorter than the forest road, but it had more pedestrians. The hill route was the steepest and took the longest time. For beginners, the club recommended the forest road because the surface was smoother and quieter.",
  "read": [
   {
    "prompt": "Qual rota era mais curta que a estrada da floresta?",
    "choices": [
     "A trilha do lago.",
     "A rota da colina.",
     "Uma ciclovia na cidade.",
     "Uma rua residencial."
    ],
    "answer": "A trilha do lago."
   },
   {
    "prompt": "Por que indicaram a estrada da floresta para iniciantes?",
    "choices": [
     "Era mais lisa e tranquila.",
     "Era a mais íngreme.",
     "Era a mais movimentada.",
     "Tinha mais pedestres."
    ],
    "answer": "Era mais lisa e tranquila."
   }
  ],
  "turns": [
   {
    "speaker": "Ada",
    "text": "Is your new suitcase lighter than the blue one?"
   },
   {
    "speaker": "Mo",
    "text": "Yes, but the blue one is bigger."
   },
   {
    "speaker": "Ada",
    "text": "Which are you taking on the plane?"
   },
   {
    "speaker": "Mo",
    "text": "The lighter suitcase because I am travelling alone."
   }
  ],
  "listen": [
   {
    "prompt": "Qual mala Mo levará?",
    "choices": [
     "A mais leve.",
     "A maior.",
     "A azul, por ser mais pesada.",
     "Nenhuma mala."
    ],
    "answer": "A mais leve."
   },
   {
    "prompt": "O que a mala azul tem de diferente?",
    "choices": [
     "É maior.",
     "É mais leve.",
     "É mais nova.",
     "É mais barata."
    ],
    "answer": "É maior."
   }
  ]
 },
 {
  "unit": "u15",
  "lessonIndex": 1,
  "passage": "The local science fair awarded prizes to three inventions. A solar-powered lamp won first place because judges thought it was the most practical. A water-saving shower won second place, and a bicycle alarm came third. The youngest inventor was not the winner of the first prize.",
  "read": [
   {
    "prompt": "Qual invenção ganhou o primeiro lugar?",
    "choices": [
     "Uma luminária solar.",
     "Um alarme de bicicleta.",
     "Um chuveiro econômico.",
     "Uma bicicleta elétrica."
    ],
    "answer": "Uma luminária solar."
   },
   {
    "prompt": "Qual critério foi citado para a vencedora?",
    "choices": [
     "Ser a mais prática.",
     "Ser a mais barata.",
     "Ser a mais colorida.",
     "Ser a mais silenciosa."
    ],
    "answer": "Ser a mais prática."
   }
  ],
  "turns": [
   {
    "speaker": "Sam",
    "text": "Which of the three films did you like best?"
   },
   {
    "speaker": "Elle",
    "text": "The documentary was the most interesting, although the comedy was funnier."
   },
   {
    "speaker": "Sam",
    "text": "What about the action film?"
   },
   {
    "speaker": "Elle",
    "text": "It was the longest, and I got tired."
   }
  ],
  "listen": [
   {
    "prompt": "Qual filme Elle considerou o mais interessante?",
    "choices": [
     "O documentário.",
     "A comédia.",
     "O filme de ação.",
     "Um drama."
    ],
    "answer": "O documentário."
   },
   {
    "prompt": "O que Elle disse sobre o filme de ação?",
    "choices": [
     "Era o mais longo.",
     "Era o mais divertido.",
     "Era o mais curto.",
     "Era o mais barato."
    ],
    "answer": "Era o mais longo."
   }
  ]
 },
 {
  "unit": "u15",
  "lessonIndex": 2,
  "passage": "For a community picnic, the organiser bought some rice, several tomatoes and a little olive oil. There were only a few plates left, so volunteers brought twenty more. The organiser noted that much of the rice remained after the meal, but almost all the tomatoes were eaten.",
  "read": [
   {
    "prompt": "Qual item estava em pouca quantidade antes da ajuda?",
    "choices": [
     "Pratos.",
     "Tomates.",
     "Arroz.",
     "Azeite."
    ],
    "answer": "Pratos."
   },
   {
    "prompt": "O que sobrou em grande quantidade depois da refeição?",
    "choices": [
     "Arroz.",
     "Tomates.",
     "Pratos descartáveis.",
     "Guardanapos."
    ],
    "answer": "Arroz."
   }
  ],
  "turns": [
   {
    "speaker": "Pat",
    "text": "How much flour do we need for the cake?"
   },
   {
    "speaker": "Jo",
    "text": "About two cups. We also need three eggs."
   },
   {
    "speaker": "Pat",
    "text": "How many apples should I cut?"
   },
   {
    "speaker": "Jo",
    "text": "Only one. The others are for tomorrow."
   }
  ],
  "listen": [
   {
    "prompt": "Quantos ovos a receita requer?",
    "choices": [
     "Três.",
     "Dois.",
     "Quatro.",
     "Um."
    ],
    "answer": "Três."
   },
   {
    "prompt": "Quantas maçãs Pat deve cortar?",
    "choices": [
     "Uma.",
     "Três.",
     "Duas.",
     "Nenhuma."
    ],
    "answer": "Uma."
   }
  ]
 },
 {
  "unit": "u16",
  "lessonIndex": 0,
  "passage": "The neighbourhood committee expects rain tomorrow, so its outdoor concert may be postponed. Volunteers will announce a decision at noon. If the forecast improves, the concert will continue as planned; otherwise, the musicians will perform inside the community centre.",
  "read": [
   {
    "prompt": "Quando os voluntários anunciarão a decisão?",
    "choices": [
     "Ao meio-dia.",
     "Às oito da manhã.",
     "À noite.",
     "Na próxima semana."
    ],
    "answer": "Ao meio-dia."
   },
   {
    "prompt": "Onde os músicos tocarão se o tempo não melhorar?",
    "choices": [
     "Dentro do centro comunitário.",
     "Na praça.",
     "Em uma escola.",
     "No estacionamento."
    ],
    "answer": "Dentro do centro comunitário."
   }
  ],
  "turns": [
   {
    "speaker": "Ella",
    "text": "Do you think the parcel will arrive today?"
   },
   {
    "speaker": "Finn",
    "text": "I think it will arrive tomorrow because the road is closed."
   },
   {
    "speaker": "Ella",
    "text": "Will the shop call us?"
   },
   {
    "speaker": "Finn",
    "text": "Yes, the manager promised an update this evening."
   }
  ],
  "listen": [
   {
    "prompt": "Quando Finn acha que o pacote chegará?",
    "choices": [
     "Amanhã.",
     "Hoje.",
     "Na próxima semana.",
     "Ontem."
    ],
    "answer": "Amanhã."
   },
   {
    "prompt": "Quando o gerente prometeu dar notícias?",
    "choices": [
     "Hoje à noite.",
     "Amanhã de manhã.",
     "Ontem à noite.",
     "No sábado."
    ],
    "answer": "Hoje à noite."
   }
  ]
 },
 {
  "unit": "u16",
  "lessonIndex": 1,
  "passage": "This Friday, Leila is meeting her tutor at four in the afternoon. She has already booked the study room at the library. On Saturday morning, she is travelling to another city to visit a university campus. The university tour starts at ten, so she plans to take an early train.",
  "read": [
   {
    "prompt": "Qual compromisso Leila tem na sexta-feira?",
    "choices": [
     "Encontro com o tutor às quatro.",
     "Visita à universidade às dez.",
     "Uma prova de matemática.",
     "Uma viagem de avião."
    ],
    "answer": "Encontro com o tutor às quatro."
   },
   {
    "prompt": "Por que pegará um trem cedo no sábado?",
    "choices": [
     "A visita à universidade começa às dez.",
     "A biblioteca abre tarde.",
     "O tutor não poderá ir.",
     "Há uma festa à noite."
    ],
    "answer": "A visita à universidade começa às dez."
   }
  ],
  "turns": [
   {
    "speaker": "Gio",
    "text": "Are you working next Thursday?"
   },
   {
    "speaker": "Meg",
    "text": "No, I am taking my mother to an appointment."
   },
   {
    "speaker": "Gio",
    "text": "Can we meet on Friday instead?"
   },
   {
    "speaker": "Meg",
    "text": "Yes, I am free after lunch."
   }
  ],
  "listen": [
   {
    "prompt": "Por que Meg não trabalhará na quinta-feira?",
    "choices": [
     "Levará a mãe a uma consulta.",
     "Viajará de férias.",
     "Fará um exame.",
     "Participará de uma conferência."
    ],
    "answer": "Levará a mãe a uma consulta."
   },
   {
    "prompt": "Quando Meg está livre na sexta-feira?",
    "choices": [
     "Depois do almoço.",
     "Antes do amanhecer.",
     "À noite apenas.",
     "Durante toda a manhã."
    ],
    "answer": "Depois do almoço."
   }
  ]
 },
 {
  "unit": "u16",
  "lessonIndex": 2,
  "passage": "At the hiking centre, visitors must wear closed shoes on the rocky trail. They should bring water and sunscreen, but they do not have to buy special equipment. Anyone who feels unwell should tell the guide immediately. Children must stay with an adult throughout the walk.",
  "read": [
   {
    "prompt": "O que é obrigatório para caminhar na trilha?",
    "choices": [
     "Calçados fechados.",
     "Comprar equipamento especial.",
     "Levar uma bicicleta.",
     "Usar uniforme vermelho."
    ],
    "answer": "Calçados fechados."
   },
   {
    "prompt": "O que uma pessoa deve fazer se não se sentir bem?",
    "choices": [
     "Avisar o guia imediatamente.",
     "Continuar sozinha.",
     "Sair da trilha sem avisar.",
     "Esperar até o dia seguinte."
    ],
    "answer": "Avisar o guia imediatamente."
   }
  ],
  "turns": [
   {
    "speaker": "Kai",
    "text": "Must I submit my project today?"
   },
   {
    "speaker": "Tutor",
    "text": "No, the deadline is Monday, but you should finish the outline tonight."
   },
   {
    "speaker": "Kai",
    "text": "Can I send a draft tomorrow?"
   },
   {
    "speaker": "Tutor",
    "text": "Of course. I can give you comments on it."
   }
  ],
  "listen": [
   {
    "prompt": "Qual é o prazo final do projeto?",
    "choices": [
     "Segunda-feira.",
     "Hoje.",
     "Amanhã.",
     "Sexta-feira."
    ],
    "answer": "Segunda-feira."
   },
   {
    "prompt": "O que a tutora aconselha fazer hoje à noite?",
    "choices": [
     "Terminar o esboço.",
     "Entregar a versão final.",
     "Fazer uma apresentação oral.",
     "Reescrever o trabalho inteiro."
    ],
    "answer": "Terminar o esboço."
   }
  ]
 },
 {
  "unit": "u17",
  "lessonIndex": 0,
  "passage": "Nadia has visited a national park several times but has never seen a wild bear there. She has walked on three different trails and has already taken a guided night tour. This year she hopes to return with her parents, who have never been to the park.",
  "read": [
   {
    "prompt": "O que Nadia nunca viu no parque?",
    "choices": [
     "Um urso selvagem.",
     "Uma trilha.",
     "Um guia.",
     "Uma floresta."
    ],
    "answer": "Um urso selvagem."
   },
   {
    "prompt": "Quem nunca visitou o parque?",
    "choices": [
     "Os pais de Nadia.",
     "Nadia.",
     "O guia noturno.",
     "Os funcionários."
    ],
    "answer": "Os pais de Nadia."
   }
  ],
  "turns": [
   {
    "speaker": "Lee",
    "text": "Have you ever eaten Korean food?"
   },
   {
    "speaker": "Ivo",
    "text": "Yes, twice, but I have never cooked it at home."
   },
   {
    "speaker": "Lee",
    "text": "Would you try a cooking class?"
   },
   {
    "speaker": "Ivo",
    "text": "Definitely. I have already signed up for one next month."
   }
  ],
  "listen": [
   {
    "prompt": "O que Ivo nunca fez?",
    "choices": [
     "Cozinhar comida coreana em casa.",
     "Comer comida coreana.",
     "Inscrever-se em um curso.",
     "Conversar sobre culinária."
    ],
    "answer": "Cozinhar comida coreana em casa."
   },
   {
    "prompt": "O que Ivo já fez para o mês seguinte?",
    "choices": [
     "Inscreveu-se em uma aula de culinária.",
     "Comprou uma panela nova.",
     "Marcou uma viagem.",
     "Preparou uma receita."
    ],
    "answer": "Inscreveu-se em uma aula de culinária."
   }
  ]
 },
 {
  "unit": "u17",
  "lessonIndex": 1,
  "passage": "The theatre company has just announced its new season. Tickets for the first play have already sold out, but seats are still available for the second play. The company has not released the full programme yet. Subscribers will receive an email with more details next week.",
  "read": [
   {
    "prompt": "Quais ingressos já esgotaram?",
    "choices": [
     "Os da primeira peça.",
     "Os da segunda peça.",
     "Os de toda a temporada.",
     "Os das apresentações escolares."
    ],
    "answer": "Os da primeira peça."
   },
   {
    "prompt": "O que ainda não foi divulgado?",
    "choices": [
     "A programação completa.",
     "O nome do teatro.",
     "O início da temporada.",
     "O local das apresentações."
    ],
    "answer": "A programação completa."
   }
  ],
  "turns": [
   {
    "speaker": "Bea",
    "text": "Have you finished the slides yet?"
   },
   {
    "speaker": "Max",
    "text": "I've just uploaded them, but I haven't checked the images."
   },
   {
    "speaker": "Bea",
    "text": "I've already tested the projector."
   },
   {
    "speaker": "Max",
    "text": "Great. I'll check the images before lunch."
   }
  ],
  "listen": [
   {
    "prompt": "O que Max acabou de fazer?",
    "choices": [
     "Enviar os slides.",
     "Testar o projetor.",
     "Revisar as imagens.",
     "Imprimir as cópias."
    ],
    "answer": "Enviar os slides."
   },
   {
    "prompt": "O que Bea já tinha testado?",
    "choices": [
     "O projetor.",
     "As imagens.",
     "O microfone.",
     "O computador de Max."
    ],
    "answer": "O projetor."
   }
  ]
 },
 {
  "unit": "u17",
  "lessonIndex": 2,
  "passage": "For six months, a neighbourhood group has been collecting books for a mobile library. The project started in April, and donations have increased since a local school joined in June. Volunteers have worked on the van for three weeks, but it is not ready to travel yet.",
  "read": [
   {
    "prompt": "Há quanto tempo o grupo recolhe livros?",
    "choices": [
     "Há seis meses.",
     "Há três semanas.",
     "Desde junho apenas.",
     "Há um ano."
    ],
    "answer": "Há seis meses."
   },
   {
    "prompt": "O que aconteceu em junho?",
    "choices": [
     "Uma escola local aderiu ao projeto.",
     "A biblioteca móvel começou a circular.",
     "Os voluntários terminaram a van.",
     "As doações pararam."
    ],
    "answer": "Uma escola local aderiu ao projeto."
   }
  ],
  "turns": [
   {
    "speaker": "Tara",
    "text": "How long have you lived here?"
   },
   {
    "speaker": "Oli",
    "text": "Since 2021. I moved here for work."
   },
   {
    "speaker": "Tara",
    "text": "And how long have you known your neighbour?"
   },
   {
    "speaker": "Oli",
    "text": "For about two years, since we joined the same running club."
   }
  ],
  "listen": [
   {
    "prompt": "Desde quando Oli mora no local?",
    "choices": [
     "Desde 2021.",
     "Há dois meses.",
     "Desde o último verão.",
     "Desde ontem."
    ],
    "answer": "Desde 2021."
   },
   {
    "prompt": "Há quanto tempo Oli conhece o vizinho?",
    "choices": [
     "Cerca de dois anos.",
     "Cinco anos.",
     "Desde 2021 exatamente.",
     "Apenas uma semana."
    ],
    "answer": "Cerca de dois anos."
   }
  ]
 },
 {
  "unit": "u18",
  "lessonIndex": 0,
  "passage": "If the weather stays clear on Sunday, the gardening team will paint the benches. If it rains, they will move the activity indoors and repair birdhouses instead. The organiser has prepared tools for both plans, so no volunteer will need to bring equipment from home.",
  "read": [
   {
    "prompt": "O que o grupo fará se o tempo estiver bom?",
    "choices": [
     "Pintará os bancos.",
     "Reparará casinhas de pássaros.",
     "Plantará árvores.",
     "Comprará ferramentas."
    ],
    "answer": "Pintará os bancos."
   },
   {
    "prompt": "Se chover, onde ocorrerá a atividade?",
    "choices": [
     "Em um espaço interno.",
     "Nos bancos externos.",
     "Na praça principal.",
     "No jardim da escola."
    ],
    "answer": "Em um espaço interno."
   }
  ],
  "turns": [
   {
    "speaker": "Omar",
    "text": "What happens if the internet goes down during class?"
   },
   {
    "speaker": "Tess",
    "text": "We'll use the printed worksheets and continue."
   },
   {
    "speaker": "Omar",
    "text": "And if the connection returns?"
   },
   {
    "speaker": "Tess",
    "text": "We'll upload our answers at the end."
   }
  ],
  "listen": [
   {
    "prompt": "O que farão se a internet cair?",
    "choices": [
     "Continuarão com folhas impressas.",
     "Cancelarão a aula.",
     "Sairão do prédio.",
     "Assistirão a um filme."
    ],
    "answer": "Continuarão com folhas impressas."
   },
   {
    "prompt": "Quando enviarão as respostas se a conexão voltar?",
    "choices": [
     "Ao final da aula.",
     "No início da semana.",
     "Durante o intervalo.",
     "No dia seguinte."
    ],
    "answer": "Ao final da aula."
   }
  ]
 },
 {
  "unit": "u18",
  "lessonIndex": 1,
  "passage": "In a student council debate, Rafael supported longer library hours because some pupils study after sports practice. Mira agreed that the library is important but argued that staff also need time to rest. They decided to survey students and employees before proposing a new schedule.",
  "read": [
   {
    "prompt": "Por que Rafael defendia mais horas de biblioteca?",
    "choices": [
     "Alguns alunos estudam após o esporte.",
     "As aulas começam mais cedo.",
     "O prédio está fechado há meses.",
     "Os funcionários pediram redução salarial."
    ],
    "answer": "Alguns alunos estudam após o esporte."
   },
   {
    "prompt": "Qual posição Mira apresentou?",
    "choices": [
     "Apoio à biblioteca com preocupação pelo descanso da equipe.",
     "Rejeição completa à biblioteca.",
     "Defesa de fechar aos fins de semana sem consulta.",
     "Concordância sem ressalvas com Rafael."
    ],
    "answer": "Apoio à biblioteca com preocupação pelo descanso da equipe."
   }
  ],
  "turns": [
   {
    "speaker": "Nico",
    "text": "I think the new park should include a small café."
   },
   {
    "speaker": "Uma",
    "text": "I see your point, but I would prioritise more trees."
   },
   {
    "speaker": "Nico",
    "text": "Could we do both if we reduce the parking area?"
   },
   {
    "speaker": "Uma",
    "text": "That sounds like a reasonable compromise."
   }
  ],
  "listen": [
   {
    "prompt": "O que Uma priorizaria inicialmente?",
    "choices": [
     "Mais árvores.",
     "Uma cafeteria maior.",
     "Mais vagas de estacionamento.",
     "Uma pista coberta."
    ],
    "answer": "Mais árvores."
   },
   {
    "prompt": "Que solução os dois consideraram?",
    "choices": [
     "Reduzir a área de estacionamento para acomodar as duas ideias.",
     "Cancelar o parque.",
     "Construir só a cafeteria.",
     "Adiar a decisão por um ano."
    ],
    "answer": "Reduzir a área de estacionamento para acomodar as duas ideias."
   }
  ]
 },
 {
  "unit": "u18",
  "lessonIndex": 2,
  "passage": "An email to the local club announced that Saturday's meeting will begin at nine instead of ten. Members should confirm attendance by Thursday. Anyone who needs accessibility support can reply to the message privately. The organiser promises to send an agenda on Friday.",
  "read": [
   {
    "prompt": "Qual é o novo horário da reunião?",
    "choices": [
     "Nove horas.",
     "Dez horas.",
     "Onze horas.",
     "Oito horas."
    ],
    "answer": "Nove horas."
   },
   {
    "prompt": "Até quando deve ser confirmada a presença?",
    "choices": [
     "Quinta-feira.",
     "Sexta-feira.",
     "Sábado.",
     "Segunda-feira."
    ],
    "answer": "Quinta-feira."
   }
  ],
  "turns": [
   {
    "speaker": "Jo",
    "text": "I got your message about the workshop, but the location is missing."
   },
   {
    "speaker": "Mel",
    "text": "Sorry. It's in Room 204, not Room 201."
   },
   {
    "speaker": "Jo",
    "text": "Could you send the address as well?"
   },
   {
    "speaker": "Mel",
    "text": "Yes. I'll send a corrected message to everyone."
   }
  ],
  "listen": [
   {
    "prompt": "Em qual sala será o encontro?",
    "choices": [
     "Sala 204.",
     "Sala 201.",
     "Sala 102.",
     "Sala 240."
    ],
    "answer": "Sala 204."
   },
   {
    "prompt": "Como Mel resolverá a confusão?",
    "choices": [
     "Enviará uma mensagem corrigida a todos.",
     "Cancelará o evento.",
     "Avisará somente Jo por telefone.",
     "Mudará o encontro para outro dia."
    ],
    "answer": "Enviará uma mensagem corrigida a todos."
   }
  ]
 },
 {
  "unit": "u49",
  "lessonIndex": 0,
  "passage": "During a radio interview, the mayor said the bridge would reopen in September, but the transport director later explained that the date was provisional. Several newspapers reported that the reopening had been confirmed, omitting the director's qualification. The correction appeared the following morning, after the misleading headline had already circulated widely.",
  "read": [
   {
    "prompt": "Qual informação foi omitida nas manchetes?",
    "choices": [
     "A data de reabertura ainda era provisória.",
     "A ponte seria fechada para sempre.",
     "O prefeito recusou uma entrevista.",
     "A obra não havia começado."
    ],
    "answer": "A data de reabertura ainda era provisória."
   },
   {
    "prompt": "Por que a correção chegou tarde para parte do público?",
    "choices": [
     "A manchete imprecisa já havia circulado.",
     "O jornal não tinha leitores.",
     "O diretor deixou o cargo.",
     "A ponte abriu no mesmo dia."
    ],
    "answer": "A manchete imprecisa já havia circulado."
   }
  ],
  "turns": [
   {
    "speaker": "Host",
    "text": "Did the minister promise an immediate review?"
   },
   {
    "speaker": "Reporter",
    "text": "She said the review might begin next month if funding was approved."
   },
   {
    "speaker": "Host",
    "text": "So there was a condition?"
   },
   {
    "speaker": "Reporter",
    "text": "Exactly. Saying that she guaranteed a review would be misleading."
   }
  ],
  "listen": [
   {
    "prompt": "O que condicionava o início da revisão?",
    "choices": [
     "A aprovação de recursos.",
     "Uma nova eleição.",
     "A publicação do relatório final.",
     "A troca de ministro."
    ],
    "answer": "A aprovação de recursos."
   },
   {
    "prompt": "Que relato o repórter considera enganoso?",
    "choices": [
     "Afirmar que a ministra garantiu a revisão.",
     "Informar que o financiamento era necessário.",
     "Dizer que havia uma condição.",
     "Repetir o prazo como possibilidade."
    ],
    "answer": "Afirmar que a ministra garantiu a revisão."
   }
  ]
 },
 {
  "unit": "u50",
  "lessonIndex": 0,
  "passage": "The volunteers planned to set up a food stall before dawn, but the delivery truck broke down on the motorway. Instead of giving up, they called a nearby farm, which offered spare supplies. They managed to put together a smaller breakfast service, although they had to put off the planned lunch until the next day.",
  "read": [
   {
    "prompt": "O que interrompeu a entrega original?",
    "choices": [
     "O caminhão quebrou na estrada.",
     "O cozinheiro adoeceu.",
     "A feira foi cancelada.",
     "O mercado fechou cedo."
    ],
    "answer": "O caminhão quebrou na estrada."
   },
   {
    "prompt": "O que foi adiado?",
    "choices": [
     "O almoço planejado.",
     "O café da manhã reduzido.",
     "A abertura da feira.",
     "A chamada para a fazenda."
    ],
    "answer": "O almoço planejado."
   }
  ],
  "turns": [
   {
    "speaker": "Kim",
    "text": "Have you looked into the complaints?"
   },
   {
    "speaker": "Sam",
    "text": "Yes. They turned out to be caused by the outdated instructions."
   },
   {
    "speaker": "Kim",
    "text": "Can we sort them out today?"
   },
   {
    "speaker": "Sam",
    "text": "We can update the guide now and follow up with users tomorrow."
   }
  ],
  "listen": [
   {
    "prompt": "Qual foi a causa encontrada para as reclamações?",
    "choices": [
     "Instruções desatualizadas.",
     "Falta de funcionários.",
     "Um erro no pagamento.",
     "Falha na internet."
    ],
    "answer": "Instruções desatualizadas."
   },
   {
    "prompt": "O que acontecerá amanhã?",
    "choices": [
     "Retorno aos usuários.",
     "Atualização inicial do guia.",
     "Cancelamento dos serviços.",
     "A investigação começará."
    ],
    "answer": "Retorno aos usuários."
   }
  ]
 },
 {
  "unit": "u51",
  "lessonIndex": 0,
  "passage": "When the neighbourhood clinic lost its booking system, staff initially considered closing for the day. Instead, they introduced handwritten appointment cards and asked patients to confirm a phone number. A few patients had already travelled far, so the manager prioritised urgent cases while the technical team restored the system.",
  "read": [
   {
    "prompt": "Por que a clínica adotou cartões escritos à mão?",
    "choices": [
     "O sistema de agendamentos falhou.",
     "Os pacientes esqueceram documentos.",
     "A impressora acabou de ser instalada.",
     "A equipe decidiu abandonar a tecnologia."
    ],
    "answer": "O sistema de agendamentos falhou."
   },
   {
    "prompt": "Qual prioridade foi definida pelo gerente?",
    "choices": [
     "Atender casos urgentes.",
     "Remarcar todos os casos.",
     "Fechar a clínica imediatamente.",
     "Atender somente novos pacientes."
    ],
    "answer": "Atender casos urgentes."
   }
  ],
  "turns": [
   {
    "speaker": "Guest",
    "text": "Our reservation is for six, but one guest cannot use stairs."
   },
   {
    "speaker": "Host",
    "text": "Thank you for telling me. The upstairs room is inaccessible."
   },
   {
    "speaker": "Guest",
    "text": "Is there another option?"
   },
   {
    "speaker": "Host",
    "text": "We can move the whole party to a ground-floor table without changing the time."
   }
  ],
  "listen": [
   {
    "prompt": "Qual necessidade motivou a mudança?",
    "choices": [
     "Uma pessoa não podia usar escadas.",
     "O grupo aumentou de tamanho.",
     "A reserva estava em outra data.",
     "O restaurante não tinha cadeiras."
    ],
    "answer": "Uma pessoa não podia usar escadas."
   },
   {
    "prompt": "O que permaneceu igual após a solução?",
    "choices": [
     "O horário da reserva.",
     "O andar superior.",
     "O tamanho da sala.",
     "A entrada por escadas."
    ],
    "answer": "O horário da reserva."
   }
  ]
 },
 {
  "unit": "u52",
  "lessonIndex": 0,
  "passage": "In an editorial about public libraries, the writer argues that free access to books benefits people who cannot afford private collections. She supports the claim with membership data and examples of jobseekers using library computers. However, she recognises that extended opening hours would require additional funding and staffing, not just public enthusiasm.",
  "read": [
   {
    "prompt": "Que evidência a autora utiliza para apoiar a tese?",
    "choices": [
     "Dados de associados e uso dos computadores por candidatos a emprego.",
     "Apenas comentários anônimos.",
     "Uma lista de livros caros.",
     "A opinião de um único funcionário."
    ],
    "answer": "Dados de associados e uso dos computadores por candidatos a emprego."
   },
   {
    "prompt": "Qual ressalva impede a proposta de ser meramente otimista?",
    "choices": [
     "Horários maiores exigem recursos e pessoal.",
     "A biblioteca não recebe visitantes.",
     "Todos possuem computadores em casa.",
     "Nenhum livro é emprestado."
    ],
    "answer": "Horários maiores exigem recursos e pessoal."
   }
  ],
  "turns": [
   {
    "speaker": "Teacher",
    "text": "Your conclusion is clear, but your second paragraph makes a very broad claim."
   },
   {
    "speaker": "Student",
    "text": "Should I remove the argument?"
   },
   {
    "speaker": "Teacher",
    "text": "Not necessarily. Narrow the claim and provide an example that supports it."
   },
   {
    "speaker": "Student",
    "text": "So the evidence should match the scope of what I say."
   }
  ],
  "listen": [
   {
    "prompt": "Que mudança a professora recomenda?",
    "choices": [
     "Limitar a afirmação e acrescentar evidência correspondente.",
     "Retirar toda a conclusão.",
     "Acrescentar mais opiniões sem exemplos.",
     "Tornar a afirmação ainda mais abrangente."
    ],
    "answer": "Limitar a afirmação e acrescentar evidência correspondente."
   },
   {
    "prompt": "Qual princípio o aluno reconhece?",
    "choices": [
     "O alcance da evidência deve corresponder ao da afirmação.",
     "Toda opinião vale como prova.",
     "Uma conclusão elimina a necessidade de dados.",
     "O título substitui o argumento."
    ],
    "answer": "O alcance da evidência deve corresponder ao da afirmação."
   }
  ]
 },
 {
  "unit": "u43",
  "lessonIndex": 0,
  "passage": "If the research team had maintained last year's budget, it would now have enough staff to continue the survey. Instead, earlier cuts reduced the team, and the current deadline is at risk. The director emphasises that a larger budget today could help with new hires, but it cannot restore the interviews already missed.",
  "read": [
   {
    "prompt": "Qual consequência atual é atribuída a um corte anterior?",
    "choices": [
     "Falta de equipe para manter a pesquisa.",
     "Excesso de pesquisadores.",
     "Prazo já cumprido.",
     "Financiamento aprovado sem restrições."
    ],
    "answer": "Falta de equipe para manter a pesquisa."
   },
   {
    "prompt": "O que o orçamento maior não resolveria?",
    "choices": [
     "Entrevistas que já deixaram de ser realizadas.",
     "Contratações futuras.",
     "Equipamentos novos.",
     "Custos da próxima etapa."
    ],
    "answer": "Entrevistas que já deixaram de ser realizadas."
   }
  ],
  "turns": [
   {
    "speaker": "Ari",
    "text": "If I had taken the earlier train, I would be at the meeting now."
   },
   {
    "speaker": "Ben",
    "text": "Could you join by phone?"
   },
   {
    "speaker": "Ari",
    "text": "I could, but the discussion has already begun without the documents I was carrying."
   },
   {
    "speaker": "Ben",
    "text": "I'll send the digital copies to everyone immediately."
   }
  ],
  "listen": [
   {
    "prompt": "Qual condição passada evitaria o atraso atual?",
    "choices": [
     "Pegar o trem anterior.",
     "Ligar depois da reunião.",
     "Imprimir documentos extras.",
     "Cancelar a viagem."
    ],
    "answer": "Pegar o trem anterior."
   },
   {
    "prompt": "Qual ação Ben propõe para reduzir o prejuízo?",
    "choices": [
     "Enviar cópias digitais dos documentos.",
     "Adiar a reunião por uma semana.",
     "Sair da reunião.",
     "Buscar Ari de carro."
    ],
    "answer": "Enviar cópias digitais dos documentos."
   }
  ]
 },
 {
  "unit": "u44",
  "lessonIndex": 0,
  "passage": "The climate researcher was quoted as saying that the coastal barrier would protect every neighbourhood. In her original report, however, she had warned that the structure might reduce flooding in some areas while increasing risks elsewhere. A careful summary would preserve both the expected benefit and the uncertainty about its distribution.",
  "read": [
   {
    "prompt": "Qual foi a distorção na citação da pesquisadora?",
    "choices": [
     "Um benefício condicionado virou proteção universal.",
     "O relatório negava qualquer risco.",
     "Ela não abordou enchentes.",
     "As áreas costeiras não foram mencionadas."
    ],
    "answer": "Um benefício condicionado virou proteção universal."
   },
   {
    "prompt": "O que uma síntese fiel deveria preservar?",
    "choices": [
     "Benefícios previstos e incerteza sobre a distribuição dos riscos.",
     "Apenas a frase mais otimista.",
     "Somente as críticas ao projeto.",
     "Um julgamento sem referência às evidências."
    ],
    "answer": "Benefícios previstos e incerteza sobre a distribuição dos riscos."
   }
  ],
  "turns": [
   {
    "speaker": "Moderator",
    "text": "Did the economist say inflation would fall next month?"
   },
   {
    "speaker": "Analyst",
    "text": "Not exactly. He said it could ease if supply costs stabilised."
   },
   {
    "speaker": "Moderator",
    "text": "So he did not make an unconditional forecast?"
   },
   {
    "speaker": "Analyst",
    "text": "Correct. The condition is essential to his argument."
   }
  ],
  "listen": [
   {
    "prompt": "Qual condição acompanha a previsão do economista?",
    "choices": [
     "Estabilização dos custos de fornecimento.",
     "Aumento imediato dos salários.",
     "Queda obrigatória dos juros.",
     "Mudança de governo."
    ],
    "answer": "Estabilização dos custos de fornecimento."
   },
   {
    "prompt": "Que erro o moderador procura evitar?",
    "choices": [
     "Relatar uma possibilidade condicional como certeza.",
     "Mencionar a condição original.",
     "Explicar a previsão.",
     "Indicar que o economista falou de inflação."
    ],
    "answer": "Relatar uma possibilidade condicional como certeza."
   }
  ]
 },
 {
  "unit": "u53",
  "lessonIndex": 0,
  "passage": "The museum's rare manuscripts are believed to have been moved to secure storage before the flood. Several items were later found in a sealed room, but the precise route taken by the collection has not been established. The director said the inventory would be published after the conservation team completed its examination.",
  "read": [
   {
    "prompt": "O que ainda não foi determinado?",
    "choices": [
     "O percurso exato da coleção.",
     "A ocorrência da enchente.",
     "A existência da sala lacrada.",
     "O papel da equipe de conservação."
    ],
    "answer": "O percurso exato da coleção."
   },
   {
    "prompt": "Quando o inventário será publicado?",
    "choices": [
     "Após a análise da equipe de conservação.",
     "Antes de todos os exames.",
     "Durante a enchente.",
     "Apenas quando o museu mudar de cidade."
    ],
    "answer": "Após a análise da equipe de conservação."
   }
  ],
  "turns": [
   {
    "speaker": "Reporter",
    "text": "Has the data breach been confirmed?"
   },
   {
    "speaker": "Officer",
    "text": "The incident is being investigated, and no conclusion has been reached."
   },
   {
    "speaker": "Reporter",
    "text": "Were user records exposed?"
   },
   {
    "speaker": "Officer",
    "text": "They may have been accessed, but we cannot establish that yet."
   }
  ],
  "listen": [
   {
    "prompt": "Qual é o estado da investigação?",
    "choices": [
     "Ainda não há conclusão.",
     "O caso foi encerrado.",
     "Todos os dados foram comprovadamente expostos.",
     "Não houve incidente algum."
    ],
    "answer": "Ainda não há conclusão."
   },
   {
    "prompt": "O que o oficial evita afirmar como fato?",
    "choices": [
     "Que os registros dos usuários foram acessados.",
     "Que existe uma investigação.",
     "Que há dúvidas.",
     "Que a análise prossegue."
    ],
    "answer": "Que os registros dos usuários foram acessados."
   }
  ]
 },
 {
  "unit": "u54",
  "lessonIndex": 0,
  "passage": "Although the new timetable reduced waiting times, passenger satisfaction did not increase immediately. Some commuters appreciated the shorter journeys; nevertheless, others found that late-evening services were less reliable. The agency defended the overall change while acknowledging a need to improve the final departures.",
  "read": [
   {
    "prompt": "Qual concessão a agência reconheceu?",
    "choices": [
     "Serviços noturnos finais precisavam melhorar.",
     "Nenhum usuário esperou menos.",
     "A redução de viagens foi total.",
     "A satisfação melhorou imediatamente."
    ],
    "answer": "Serviços noturnos finais precisavam melhorar."
   },
   {
    "prompt": "Qual é a relação entre os resultados apresentados?",
    "choices": [
     "Houve ganhos, mas persistiram problemas específicos.",
     "Todas as medidas falharam igualmente.",
     "Não há dados sobre passageiros.",
     "Os horários não mudaram."
    ],
    "answer": "Houve ganhos, mas persistiram problemas específicos."
   }
  ],
  "turns": [
   {
    "speaker": "Nora",
    "text": "The plan is cheaper, but it may exclude rural households."
   },
   {
    "speaker": "Liam",
    "text": "Granted. Even so, delaying it could leave city residents without support."
   },
   {
    "speaker": "Nora",
    "text": "Could a rural pilot run alongside the city programme?"
   },
   {
    "speaker": "Liam",
    "text": "That would address the concern without freezing everything."
   }
  ],
  "listen": [
   {
    "prompt": "Qual objeção Nora apresenta?",
    "choices": [
     "Possível exclusão de famílias rurais.",
     "Excesso de apoio às áreas rurais.",
     "Falta de financiamento da cidade.",
     "Ausência de prazo para o projeto."
    ],
    "answer": "Possível exclusão de famílias rurais."
   },
   {
    "prompt": "Que alternativa conciliatória é sugerida?",
    "choices": [
     "Um piloto rural paralelo ao programa urbano.",
     "Cancelar toda a ajuda.",
     "Adiar tudo indefinidamente.",
     "Atender apenas moradores da cidade."
    ],
    "answer": "Um piloto rural paralelo ao programa urbano."
   }
  ]
 },
 {
  "unit": "u55",
  "lessonIndex": 0,
  "passage": "One article reports that a new study proves longer school days improve learning. The underlying paper, however, followed only two schools for one term and found a modest correlation between hours and test scores. It did not randomly assign pupils or account for differences in family income. The headline therefore claims more certainty than the evidence supports.",
  "read": [
   {
    "prompt": "Qual limitação enfraquece uma inferência causal?",
    "choices": [
     "Ausência de design aleatório e controle de renda.",
     "Uso de dados escolares.",
     "Publicação em periódico.",
     "Comparação entre notas e horário."
    ],
    "answer": "Ausência de design aleatório e controle de renda."
   },
   {
    "prompt": "Qual problema central da manchete?",
    "choices": [
     "Trata uma correlação modesta como prova.",
     "Admite incerteza excessiva.",
     "Omite o nome das escolas.",
     "Apresenta o tamanho da amostra com precisão."
    ],
    "answer": "Trata uma correlação modesta como prova."
   }
  ],
  "turns": [
   {
    "speaker": "Editor",
    "text": "The blog says ninety percent of people prefer the new service."
   },
   {
    "speaker": "Researcher",
    "text": "Who answered the survey?"
   },
   {
    "speaker": "Editor",
    "text": "Only subscribers who clicked a voluntary link."
   },
   {
    "speaker": "Researcher",
    "text": "Then that figure may not represent all users."
   }
  ],
  "listen": [
   {
    "prompt": "Por que a pesquisadora questiona os noventa por cento?",
    "choices": [
     "A amostra é autoselecionada.",
     "A pesquisa foi longa demais.",
     "O serviço não tem assinantes.",
     "O formulário era impresso."
    ],
    "answer": "A amostra é autoselecionada."
   },
   {
    "prompt": "Que conclusão prudente decorre desse método?",
    "choices": [
     "Não generalizar automaticamente aos demais usuários.",
     "Tratar os noventa por cento como resultado nacional.",
     "Descartar toda resposta sem ler.",
     "Supor que ninguém gosta do serviço."
    ],
    "answer": "Não generalizar automaticamente aos demais usuários."
   }
  ]
 },
 {
  "unit": "u56",
  "lessonIndex": 0,
  "passage": "At the contract meeting, the supplier offered a lower monthly fee in exchange for a three-year commitment. The client preferred flexibility and proposed a one-year term with a modest discount instead. Both sides agreed to exchange revised drafts, but neither accepted the other's final terms on the spot.",
  "read": [
   {
    "prompt": "O que o fornecedor pediu em troca da tarifa menor?",
    "choices": [
     "Compromisso de três anos.",
     "Pagamento à vista.",
     "Exclusividade mundial.",
     "Mais funcionários na equipe."
    ],
    "answer": "Compromisso de três anos."
   },
   {
    "prompt": "Qual é o estado do acordo ao término da reunião?",
    "choices": [
     "As partes ainda negociarão versões revisadas.",
     "Contrato de três anos assinado.",
     "A proposta do cliente foi aceita integralmente.",
     "As negociações foram encerradas."
    ],
    "answer": "As partes ainda negociarão versões revisadas."
   }
  ],
  "turns": [
   {
    "speaker": "Buyer",
    "text": "We can approve the price if the warranty lasts two years."
   },
   {
    "speaker": "Seller",
    "text": "We can extend the warranty, provided the delivery window is flexible."
   },
   {
    "speaker": "Buyer",
    "text": "We need a fixed deadline for our launch."
   },
   {
    "speaker": "Seller",
    "text": "Then let's identify which products are time-critical and adjust the schedule."
   }
  ],
  "listen": [
   {
    "prompt": "Que condição o comprador estabelece para aprovar o preço?",
    "choices": [
     "Garantia de dois anos.",
     "Entrega sem data.",
     "Pagamento antecipado.",
     "Desconto de dez por cento."
    ],
    "answer": "Garantia de dois anos."
   },
   {
    "prompt": "Como o vendedor tenta conciliar o prazo?",
    "choices": [
     "Identificando produtos prioritários e ajustando o cronograma.",
     "Recusando qualquer garantia.",
     "Cancelando a entrega.",
     "Exigindo prazo indefinido para tudo."
    ],
    "answer": "Identificando produtos prioritários e ajustando o cronograma."
   }
  ]
 },
 {
  "unit": "u45",
  "lessonIndex": 0,
  "passage": "Two newspapers described the same housing demonstration. One led with the number of families requesting affordable rents; the other led with the streets temporarily blocked during the march. Both facts were accurate, yet their selection gave readers contrasting impressions of the event's purpose and consequences.",
  "read": [
   {
    "prompt": "Como os jornais produziram enquadramentos diferentes?",
    "choices": [
     "Escolhendo fatos distintos para destacar na abertura.",
     "Inventando números incompatíveis.",
     "Publicando em idiomas diferentes.",
     "Entrevistando o mesmo jornalista."
    ],
    "answer": "Escolhendo fatos distintos para destacar na abertura."
   },
   {
    "prompt": "O que o texto afirma sobre os fatos citados?",
    "choices": [
     "Ambos eram corretos, embora a ênfase diferisse.",
     "Um deles foi fabricado.",
     "Não foram verificados.",
     "Todos se referiam a outra manifestação."
    ],
    "answer": "Ambos eram corretos, embora a ênfase diferisse."
   }
  ],
  "turns": [
   {
    "speaker": "Host",
    "text": "Our headline says the committee rejected the proposal."
   },
   {
    "speaker": "Editor",
    "text": "But they only delayed the vote pending consultation."
   },
   {
    "speaker": "Host",
    "text": "Would 'decision postponed' be more precise?"
   },
   {
    "speaker": "Editor",
    "text": "Yes. Rejection suggests a conclusion that has not been reached."
   }
  ],
  "listen": [
   {
    "prompt": "Qual verbo da manchete exagerava o resultado?",
    "choices": [
     "Rejected.",
     "Delayed.",
     "Consulted.",
     "Postponed."
    ],
    "answer": "Rejected."
   },
   {
    "prompt": "O que de fato aconteceu?",
    "choices": [
     "A votação foi adiada para consulta.",
     "A proposta foi rejeitada definitivamente.",
     "A proposta entrou em vigor.",
     "A comissão foi dissolvida."
    ],
    "answer": "A votação foi adiada para consulta."
   }
  ]
 },
 {
  "unit": "u46",
  "lessonIndex": 0,
  "passage": "During negotiations, the ambassador said that her delegation would welcome further clarification rather than directly accusing the hosts of withholding information. Her wording left room for cooperation while signalling that the available documents were insufficient. The hosts agreed to provide a supplementary briefing before the next meeting.",
  "read": [
   {
    "prompt": "O que a formulação diplomática comunicou indiretamente?",
    "choices": [
     "Os documentos eram insuficientes.",
     "A parceria estava encerrada.",
     "Todas as dúvidas foram resolvidas.",
     "Os anfitriões deveriam sair da reunião."
    ],
    "answer": "Os documentos eram insuficientes."
   },
   {
    "prompt": "O que os anfitriões se comprometeram a fazer?",
    "choices": [
     "Dar uma apresentação complementar.",
     "Cancelar negociações futuras.",
     "Substituir toda a delegação.",
     "Publicar documentos secretos."
    ],
    "answer": "Dar uma apresentação complementar."
   }
  ],
  "turns": [
   {
    "speaker": "Delegate",
    "text": "We may need to revisit the timeline in light of the new constraints."
   },
   {
    "speaker": "Chair",
    "text": "Would an additional fortnight be workable?"
   },
   {
    "speaker": "Delegate",
    "text": "That could be helpful, subject to approval from our team."
   },
   {
    "speaker": "Chair",
    "text": "I'll treat it as a possibility, not a commitment."
   }
  ],
  "listen": [
   {
    "prompt": "O que a delegada sinaliza sobre o prazo extra?",
    "choices": [
     "Pode ajudar, mas depende de aprovação.",
     "Foi aceito definitivamente.",
     "É impossível em qualquer hipótese.",
     "Foi rejeitado pelos presentes."
    ],
    "answer": "Pode ajudar, mas depende de aprovação."
   },
   {
    "prompt": "Por que o presidente evita registrar um compromisso?",
    "choices": [
     "Ainda há uma condição pendente.",
     "A reunião terminou sem conversa.",
     "O prazo é inferior a um dia.",
     "A delegada já tinha assinado."
    ],
    "answer": "Ainda há uma condição pendente."
   }
  ]
 },
 {
  "unit": "u57",
  "lessonIndex": 0,
  "passage": "The organisation published a response to the audit and promised a new compliance programme. This was welcomed by several employees, although others remained sceptical about its implementation. The director said the programme would begin in July; that date, however, depended on the board's approval of additional funding.",
  "read": [
   {
    "prompt": "A que se refere o pronome “This” no texto?",
    "choices": [
     "À resposta e à promessa de um programa de conformidade.",
     "Apenas à auditoria original.",
     "Ao ceticismo dos funcionários.",
     "À reunião futura do conselho."
    ],
    "answer": "À resposta e à promessa de um programa de conformidade."
   },
   {
    "prompt": "A que se refere “that date”?",
    "choices": [
     "Ao início previsto em julho.",
     "À publicação da auditoria.",
     "À data do financiamento anterior.",
     "Ao dia da resposta dos funcionários."
    ],
    "answer": "Ao início previsto em julho."
   }
  ],
  "turns": [
   {
    "speaker": "Mira",
    "text": "The draft introduces a new monitoring rule. It could reduce duplication."
   },
   {
    "speaker": "Sol",
    "text": "Which element do you mean by 'it'?"
   },
   {
    "speaker": "Mira",
    "text": "The monitoring rule, not the draft as a whole."
   },
   {
    "speaker": "Sol",
    "text": "Then name the rule again so the reference is clear."
   }
  ],
  "listen": [
   {
    "prompt": "Qual elemento Mira pretendia retomar com “it”?",
    "choices": [
     "A regra de monitoramento.",
     "Todo o rascunho.",
     "O público-alvo.",
     "O orçamento."
    ],
    "answer": "A regra de monitoramento."
   },
   {
    "prompt": "Que revisão Sol recomenda?",
    "choices": [
     "Repetir o referente para eliminar ambiguidade.",
     "Excluir todas as regras.",
     "Trocar de idioma.",
     "Remover o parágrafo inteiro."
    ],
    "answer": "Repetir o referente para eliminar ambiguidade."
   }
  ]
 },
 {
  "unit": "u58",
  "lessonIndex": 0,
  "passage": "After a committee spent three hours debating the colour of a project logo, the chair remarked, 'A splendid use of our limited time.' Several members laughed, but the newest employee took the compliment literally. The following agenda item, involving a major safety concern, received only five minutes.",
  "read": [
   {
    "prompt": "Qual é a interpretação mais plausível da fala da presidente?",
    "choices": [
     "Crítica irônica ao uso do tempo.",
     "Elogio sincero à eficiência.",
     "Pedido de outra reunião sobre cores.",
     "Concordância com a priorização da segurança."
    ],
    "answer": "Crítica irônica ao uso do tempo."
   },
   {
    "prompt": "Que contraste sustenta essa interpretação?",
    "choices": [
     "Três horas para a cor e cinco minutos para segurança.",
     "Todos chegaram no horário.",
     "O logotipo era azul.",
     "A equipe tinha pouco orçamento."
    ],
    "answer": "Três horas para a cor e cinco minutos para segurança."
   }
  ],
  "turns": [
   {
    "speaker": "Jo",
    "text": "Another 'quick' meeting that lasted all afternoon."
   },
   {
    "speaker": "Pat",
    "text": "You don't sound delighted."
   },
   {
    "speaker": "Jo",
    "text": "I'm positively thrilled to have missed my train."
   },
   {
    "speaker": "Pat",
    "text": "I'll mention the scheduling problem to the manager."
   }
  ],
  "listen": [
   {
    "prompt": "Qual sentimento Jo manifesta indiretamente?",
    "choices": [
     "Frustração com a duração da reunião.",
     "Alegria por perder o trem.",
     "Entusiasmo pela agenda.",
     "Indiferença ao horário."
    ],
    "answer": "Frustração com a duração da reunião."
   },
   {
    "prompt": "Que detalhe contradiz a leitura literal de “thrilled”?",
    "choices": [
     "Jo perdeu o trem por causa da reunião.",
     "O gerente não estava presente.",
     "A reunião tinha uma pauta.",
     "Pat estava disponível."
    ],
    "answer": "Jo perdeu o trem por causa da reunião."
   }
  ]
 },
 {
  "unit": "u59",
  "lessonIndex": 0,
  "passage": "A public-health report found that cycling to work was associated with greater weekly activity. A transport survey, however, noted that people avoided cycling on roads they considered unsafe. A third interview study suggested that secure bike parking was important to commuters. Taken together, the sources support better infrastructure but do not prove that building lanes alone will change every journey.",
  "read": [
   {
    "prompt": "Qual recomendação geral é compatível com as três fontes?",
    "choices": [
     "Melhorar infraestrutura e condições de segurança para ciclistas.",
     "Proibir todos os automóveis de imediato.",
     "Ignorar estacionamentos.",
     "Afirmar que ciclovias resolvem todas as viagens."
    ],
    "answer": "Melhorar infraestrutura e condições de segurança para ciclistas."
   },
   {
    "prompt": "Que afirmação extrapolaria as evidências?",
    "choices": [
     "Ciclovias isoladamente mudarão todos os deslocamentos.",
     "Sensação de insegurança influencia escolhas.",
     "Estacionamento protegido pode importar.",
     "Ciclismo pode contribuir para atividade física."
    ],
    "answer": "Ciclovias isoladamente mudarão todos os deslocamentos."
   }
  ],
  "turns": [
   {
    "speaker": "Editor",
    "text": "One study found better results after tutoring, another found no measurable change."
   },
   {
    "speaker": "Writer",
    "text": "Should we say tutoring never works?"
   },
   {
    "speaker": "Editor",
    "text": "No. Report the difference and examine who was included in each study."
   },
   {
    "speaker": "Writer",
    "text": "So the synthesis must preserve conflicting findings."
   }
  ],
  "listen": [
   {
    "prompt": "Que abordagem o editor recomenda?",
    "choices": [
     "Descrever divergências e comparar os participantes.",
     "Apagar o estudo sem efeito.",
     "Concluir que tutoria nunca funciona.",
     "Juntar as amostras sem análise."
    ],
    "answer": "Descrever divergências e comparar os participantes."
   },
   {
    "prompt": "O que a síntese deve preservar?",
    "choices": [
     "Resultados conflitantes.",
     "Apenas os dados favoráveis.",
     "Uma única conclusão sem reservas.",
     "Opiniões pessoais dos autores."
    ],
    "answer": "Resultados conflitantes."
   }
  ]
 },
 {
  "unit": "u60",
  "lessonIndex": 0,
  "passage": "The hospital's quality team described an increase in incident reports after introducing an anonymous portal. They cautioned that more reports did not necessarily mean more incidents: staff might simply feel safer reporting problems. To investigate, the team planned to compare severity, timing and independent safety indicators before drawing conclusions.",
  "read": [
   {
    "prompt": "Por que o número de relatos pode ter aumentado sem mais incidentes?",
    "choices": [
     "A equipe passou a se sentir mais segura para relatar.",
     "O hospital fechou departamentos.",
     "Todas as ocorrências ficaram mais graves.",
     "O portal bloqueou relatos antigos."
    ],
    "answer": "A equipe passou a se sentir mais segura para relatar."
   },
   {
    "prompt": "Que precaução analítica foi adotada?",
    "choices": [
     "Comparar indicadores independentes antes de concluir.",
     "Tratar relatos como prova de piora.",
     "Ignorar gravidade e datas.",
     "Publicar uma conclusão antecipada."
    ],
    "answer": "Comparar indicadores independentes antes de concluir."
   }
  ],
  "turns": [
   {
    "speaker": "Clinician",
    "text": "The revised protocol lowers the threshold for requesting a second review."
   },
   {
    "speaker": "Coordinator",
    "text": "Does that mean every case needs escalation?"
   },
   {
    "speaker": "Clinician",
    "text": "No. It means borderline cases can be discussed sooner."
   },
   {
    "speaker": "Coordinator",
    "text": "I'll clarify that distinction in training."
   }
  ],
  "listen": [
   {
    "prompt": "Que efeito o protocolo pretende produzir?",
    "choices": [
     "Permitir revisão mais cedo em casos limítrofes.",
     "Escalar obrigatoriamente todos os casos.",
     "Eliminar revisões.",
     "Reduzir a comunicação entre equipes."
    ],
    "answer": "Permitir revisão mais cedo em casos limítrofes."
   },
   {
    "prompt": "Qual equívoco o coordenador evitará no treinamento?",
    "choices": [
     "Confundir limite menor com escalonamento universal.",
     "Explicar o segundo parecer.",
     "Distinguir casos limítrofes.",
     "Orientar discussão antecipada."
    ],
    "answer": "Confundir limite menor com escalonamento universal."
   }
  ]
 },
 {
  "unit": "u47",
  "lessonIndex": 0,
  "passage": "A radio programme compared speakers from three English-speaking regions. Some listeners initially called unfamiliar expressions 'incorrect', but the linguist explained that different communities maintain consistent local patterns. The programme stressed that a formal standard can be useful in certain settings without making every other variety defective.",
  "read": [
   {
    "prompt": "Que princípio a linguista defende?",
    "choices": [
     "Variedades locais podem seguir padrões consistentes.",
     "Apenas uma região fala corretamente.",
     "Toda variação é um erro individual.",
     "Padrões formais nunca têm utilidade."
    ],
    "answer": "Variedades locais podem seguir padrões consistentes."
   },
   {
    "prompt": "Que posição equilibrada o programa apresenta?",
    "choices": [
     "O padrão formal é útil em certos contextos sem invalidar outras variedades.",
     "Qualquer registro funciona em toda situação.",
     "Todas as variedades são idênticas.",
     "Diferenças regionais devem ser proibidas."
    ],
    "answer": "O padrão formal é útil em certos contextos sem invalidar outras variedades."
   }
  ],
  "turns": [
   {
    "speaker": "Host",
    "text": "You used 'y'all' in your speech. Is that less precise than 'you'?"
   },
   {
    "speaker": "Guest",
    "text": "Not in my community. It clearly addresses a group."
   },
   {
    "speaker": "Host",
    "text": "Would you use it in every formal report?"
   },
   {
    "speaker": "Guest",
    "text": "I would consider the audience and purpose before deciding."
   }
  ],
  "listen": [
   {
    "prompt": "Que distinção o convidado faz sobre a expressão?",
    "choices": [
     "É clara em seu contexto, mas depende do público e objetivo.",
     "Não tem sentido em nenhum contexto.",
     "É obrigatória em relatórios formais.",
     "Só é compreendida por crianças."
    ],
    "answer": "É clara em seu contexto, mas depende do público e objetivo."
   },
   {
    "prompt": "O que orienta a escolha do registro?",
    "choices": [
     "Público e finalidade.",
     "Apenas o número de páginas.",
     "Preferência por palavras mais longas.",
     "Eliminar toda variedade regional."
    ],
    "answer": "Público e finalidade."
   }
  ]
 },
 {
  "unit": "u48",
  "lessonIndex": 0,
  "passage": "A policy brief combined several studies into a single optimistic estimate, although two of the studies measured different outcomes. The reviewers noted that comparing those figures directly could mislead readers. They recommended displaying each outcome separately, reporting uncertainty and identifying assumptions rather than presenting a deceptively neat average.",
  "read": [
   {
    "prompt": "Por que a média única poderia enganar?",
    "choices": [
     "Os estudos mediam resultados diferentes.",
     "Todas as amostras eram iguais.",
     "A revisão era muito longa.",
     "Os resultados haviam sido publicados no mesmo ano."
    ],
    "answer": "Os estudos mediam resultados diferentes."
   },
   {
    "prompt": "Que prática os revisores recomendam?",
    "choices": [
     "Separar resultados e explicitar incertezas.",
     "Esconder as hipóteses.",
     "Manter apenas o maior número.",
     "Eliminar informações sobre método."
    ],
    "answer": "Separar resultados e explicitar incertezas."
   }
  ],
  "turns": [
   {
    "speaker": "Researcher",
    "text": "The graph looks persuasive, but the vertical scale starts at ninety."
   },
   {
    "speaker": "Analyst",
    "text": "So a small difference looks enormous."
   },
   {
    "speaker": "Researcher",
    "text": "Should we remove the chart?"
   },
   {
    "speaker": "Analyst",
    "text": "No. Label the scale clearly and show the values so readers can judge the effect."
   }
  ],
  "listen": [
   {
    "prompt": "Qual escolha gráfica amplia visualmente a diferença?",
    "choices": [
     "Começar a escala vertical em noventa.",
     "Mostrar valores numéricos.",
     "Rotular a escala.",
     "Usar dados originais."
    ],
    "answer": "Começar a escala vertical em noventa."
   },
   {
    "prompt": "Que correção preserva a informação sem esconder o gráfico?",
    "choices": [
     "Explicitar a escala e apresentar valores.",
     "Excluir todos os rótulos.",
     "Alterar os números.",
     "Mostrar somente a conclusão."
    ],
    "answer": "Explicitar a escala e apresentar valores."
   }
  ]
 },
 {
  "unit": "u61",
  "lessonIndex": 0,
  "passage": "The committee called the proposal 'economical', suggesting it used resources efficiently. A critic described the same plan as 'cheap', implying corner-cutting and reduced quality. Both words referred to low expenditure, but their connotations changed the tone of the debate. The final report avoided either adjective and described specific costs instead.",
  "read": [
   {
    "prompt": "Que nuance diferencia “economical” de “cheap” nesse contexto?",
    "choices": [
     "O primeiro elogia eficiência; o segundo sugere perda de qualidade.",
     "O primeiro implica luxo; o segundo indica sustentabilidade.",
     "Ambos expressam exatamente o mesmo elogio.",
     "Nenhum se refere a gasto."
    ],
    "answer": "O primeiro elogia eficiência; o segundo sugere perda de qualidade."
   },
   {
    "prompt": "Como o relatório final evitou a disputa de conotações?",
    "choices": [
     "Descreveu custos concretos sem os adjetivos.",
     "Usou apenas “cheap”.",
     "Removeu todos os números.",
     "Criticou os participantes."
    ],
    "answer": "Descreveu custos concretos sem os adjetivos."
   }
  ],
  "turns": [
   {
    "speaker": "Ana",
    "text": "The candidate is 'assertive', says one reference."
   },
   {
    "speaker": "Bo",
    "text": "Another calls her 'pushy'."
   },
   {
    "speaker": "Ana",
    "text": "They may describe similar behaviour but frame it differently."
   },
   {
    "speaker": "Bo",
    "text": "Let's ask for concrete examples before judging."
   }
  ],
  "listen": [
   {
    "prompt": "Qual contraste os avaliadores identificam?",
    "choices": [
     "Termos diferentes podem enquadrar o mesmo comportamento com juízos distintos.",
     "Os dois termos são sinônimos sem nuance.",
     "Nenhuma referência mencionou comportamento.",
     "O candidato mudou de profissão."
    ],
    "answer": "Termos diferentes podem enquadrar o mesmo comportamento com juízos distintos."
   },
   {
    "prompt": "Qual próximo passo busca reduzir o viés?",
    "choices": [
     "Solicitar exemplos concretos.",
     "Aceitar a palavra mais negativa.",
     "Ignorar todas as referências.",
     "Escolher a descrição mais longa."
    ],
    "answer": "Solicitar exemplos concretos."
   }
  ]
 },
 {
  "unit": "u62",
  "lessonIndex": 0,
  "passage": "At a literary event, a comedian said that the city's 'express service' had finally arrived after a journey of only two hours. The audience laughed because the phrase contrasted sharply with the delay. A visiting critic, unaware of the transport dispute, initially interpreted the compliment as genuine praise.",
  "read": [
   {
    "prompt": "Qual mecanismo sustenta o humor da expressão “express service”?",
    "choices": [
     "O contraste entre o nome e a demora real.",
     "Uma descrição literal de velocidade.",
     "Um trocadilho numérico.",
     "A repetição de uma mesma palavra sem contexto."
    ],
    "answer": "O contraste entre o nome e a demora real."
   },
   {
    "prompt": "Por que o crítico visitante não entendeu a piada de início?",
    "choices": [
     "Não conhecia a disputa sobre o transporte.",
     "Não havia ouvido as palavras.",
     "Desconhecia os números.",
     "Estava em outra sala."
    ],
    "answer": "Não conhecia a disputa sobre o transporte."
   }
  ],
  "turns": [
   {
    "speaker": "Performer",
    "text": "My printer is incredibly reliable. It jams only when I'm in a hurry."
   },
   {
    "speaker": "Friend",
    "text": "You mean it always fails at the worst moment?"
   },
   {
    "speaker": "Performer",
    "text": "Exactly. Its sense of timing is impeccable."
   },
   {
    "speaker": "Friend",
    "text": "That's a peculiar compliment."
   }
  ],
  "listen": [
   {
    "prompt": "O que a pessoa realmente comunica sobre a impressora?",
    "choices": [
     "Ela falha em momentos inconvenientes.",
     "Nunca apresenta problemas.",
     "É pontual e veloz.",
     "Foi consertada ontem."
    ],
    "answer": "Ela falha em momentos inconvenientes."
   },
   {
    "prompt": "Por que o elogio ao “timing” não é literal?",
    "choices": [
     "A fala critica a coincidência das falhas com a pressa.",
     "O aparelho mede o tempo com precisão.",
     "O amigo confirmou um elogio genuíno.",
     "Há um relógio embutido."
    ],
    "answer": "A fala critica a coincidência das falhas com a pressa."
   }
  ]
 },
 {
  "unit": "u63",
  "lessonIndex": 0,
  "passage": "A campaign leaflet claims that a single investment will 'restore dignity to every neighbourhood', then presents an emotional story about one family. The example may be moving, but it cannot establish that the policy will benefit every resident. The leaflet also omits the programme's eligibility restrictions, which could affect who actually receives assistance.",
  "read": [
   {
    "prompt": "Qual salto argumentativo o texto identifica?",
    "choices": [
     "Generalizar de uma história para todos os moradores.",
     "Reconhecer restrições de acesso.",
     "Explicar as regras do programa.",
     "Apresentar dados sobre todos os bairros."
    ],
    "answer": "Generalizar de uma história para todos os moradores."
   },
   {
    "prompt": "Que informação importante foi omitida?",
    "choices": [
     "Critérios de elegibilidade.",
     "O nome da família.",
     "A cor do folheto.",
     "O local da campanha."
    ],
    "answer": "Critérios de elegibilidade."
   }
  ],
  "turns": [
   {
    "speaker": "Moderator",
    "text": "The advertisement says 'everyone is switching' to this platform."
   },
   {
    "speaker": "Analyst",
    "text": "Yet its survey covers only recent subscribers."
   },
   {
    "speaker": "Moderator",
    "text": "What should we tell the audience?"
   },
   {
    "speaker": "Analyst",
    "text": "That the slogan overstates what the sample can show."
   }
  ],
  "listen": [
   {
    "prompt": "Que fraqueza existe na expressão “everyone is switching”?",
    "choices": [
     "Generalização indevida a partir de assinantes recentes.",
     "Descrição precisa da população inteira.",
     "Excesso de cautela estatística.",
     "Uso de dados oficiais universais."
    ],
    "answer": "Generalização indevida a partir de assinantes recentes."
   },
   {
    "prompt": "Que resposta crítica é apropriada?",
    "choices": [
     "Limitar a conclusão ao grupo pesquisado.",
     "Repetir o slogan como fato.",
     "Ignorar a amostra.",
     "Trocar um dado por opinião."
    ],
    "answer": "Limitar a conclusão ao grupo pesquisado."
   }
  ]
 },
 {
  "unit": "u64",
  "lessonIndex": 0,
  "passage": "In the short story, the narrator insists that the house has been empty for years, yet describes fresh flowers on its windowsill and a warm kettle in the kitchen. The contradictions need not mean the author made a mistake. They may suggest that the narrator's knowledge is limited or that someone has recently returned without being noticed.",
  "read": [
   {
    "prompt": "Que detalhe desafia a afirmação de abandono?",
    "choices": [
     "Flores frescas e chaleira quente.",
     "Uma janela fechada.",
     "O tamanho do jardim.",
     "O nome da rua."
    ],
    "answer": "Flores frescas e chaleira quente."
   },
   {
    "prompt": "Que leitura evita presumir erro do autor?",
    "choices": [
     "Considerar um narrador de conhecimento limitado.",
     "Aceitar todas as descrições como compatíveis.",
     "Ignorar os objetos observados.",
     "Tratar o texto como relatório policial."
    ],
    "answer": "Considerar um narrador de conhecimento limitado."
   }
  ],
  "turns": [
   {
    "speaker": "Reader",
    "text": "The character says she 'never cared' about the letter, but she keeps it in her pocket."
   },
   {
    "speaker": "Tutor",
    "text": "What tension do you notice?"
   },
   {
    "speaker": "Reader",
    "text": "Her actions conflict with her claim."
   },
   {
    "speaker": "Tutor",
    "text": "Exactly. A first-person statement is not always the whole story."
   }
  ],
  "listen": [
   {
    "prompt": "Que contradição o leitor observa?",
    "choices": [
     "A personagem guarda a carta apesar de negar interesse.",
     "A personagem perdeu a carta.",
     "A carta foi queimada.",
     "O narrador não menciona a carta."
    ],
    "answer": "A personagem guarda a carta apesar de negar interesse."
   },
   {
    "prompt": "Que princípio interpretativo a tutora ressalta?",
    "choices": [
     "Declarações de narradores podem divergir de suas ações.",
     "Narradores nunca mentem.",
     "Toda primeira pessoa tem conhecimento total.",
     "Objetos são irrelevantes em literatura."
    ],
    "answer": "Declarações de narradores podem divergir de suas ações."
   }
  ]
 }
];
export const newIndependentUnitIds = [...new Set(scenarios.map(s=>s.unit))];
export const newIndependentScenarios = scenarios;
function buildQuestion(s,lessonId,kind,index,data) {
 const isRead=kind==='read';
 return {
  id:`indv13-${s.unit}-${s.lessonIndex}-${kind}-${index}`,
  lessonId,
  type:isRead?'read':'dialogue',
  prompt:data.prompt,
  choices:[...data.choices],
  answer:data.answer,
  tip:isRead?'Confira a passagem integral. Uma resposta correta deve respeitar quem fez a ação, quando aconteceu e quais ressalvas foram apresentadas.':'Ouça as falas em sequência, identifique o falante e confira se a resposta descreve algo afirmado ou apenas uma possibilidade.',
  ...(isRead?{passage:s.passage}:{turns:s.turns.map(t=>({...t}))})
 };
}
export function applyCompleteIndependent(units) {
 const group=new Map();
 for(const s of scenarios){if(!group.has(s.unit))group.set(s.unit,[]);group.get(s.unit).push(s);}
 return units.map(unit=>{
  const items=group.get(unit.id);
  if(!items)return unit;
  if(unit.independentAssessment?.skip)throw Error(`Unidade ${unit.id} já tem prova independente: não sobrescrever.`);
  if(items.length!==unit.lessons.length)throw Error(`Faltam cenários de lições da unidade ${unit.id}.`);
  const placement=[],skip=[];
  for(const s of items){
   const lesson=unit.lessons[s.lessonIndex];
   if(!lesson)throw Error(`Lição ausente em ${unit.id}`);
   const r=s.read.map((q,i)=>buildQuestion(s,lesson.id,'read',i+1,q));
   const d=s.listen.map((q,i)=>buildQuestion(s,lesson.id,'dialogue',i+1,q));
   placement.push(r[0],d[0]);skip.push(r[0],d[0],r[1],d[1]);
  }
  return {...unit,independentAssessment:{placement,skip}};
 });
}
