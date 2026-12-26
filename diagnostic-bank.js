// Bancos autorais do diagnóstico de inglês e de francês (A1–C2), separado da prática e dos supertestes.
// Cada nível tem quatro habilidades com três variações: estrutura, uso natural, escuta e leitura.
// Os IDs são estáveis; a variação muda a cada nova tentativa para o teste não ficar decorado.
// O lessonId aponta para a lição que ensina o ponto, para a correção abrir a teoria certa.
export const DIAGNOSTIC_SKILLS=[
 {id:'estrutura',label:'Estrutura e gramática'},
 {id:'uso',label:'Uso natural e vocabulário'},
 {id:'escuta',label:'Escuta'},
 {id:'leitura',label:'Leitura'}
];
const c=(id,unitId,lessonId,prompt,choices,tip)=>({id,unitId,lessonId,type:'choice',prompt,choices,answer:choices[0],tip});
const l=(id,unitId,lessonId,speech,choices,tip)=>({id,unitId,lessonId,type:'listen',prompt:'Ouça e escolha o que foi dito.',speech,choices,answer:choices[0],tip});
const r=(id,unitId,lessonId,passage,prompt,choices,tip)=>({id,unitId,lessonId,type:'read',passage,prompt,choices,answer:choices[0],tip});

const EN={
 A1:{
  estrutura:[
   c('dx-en-a1-est-1','u2','tobe','Complete: “My sister ___ a nurse.”',['is','are','am','be'],'Com he, she, it e nomes no singular, o verbo to be é is: My sister is a nurse.'),
   c('dx-en-a1-est-2','u9','does','Complete: “___ you like spicy food?”',['Do','Does','Are','Is'],'Perguntas no presente com I, you, we e they usam do: Do you like…? Com he/she/it, does.'),
   c('dx-en-a1-est-3','u8','thereis','Complete: “There ___ two chairs in the kitchen.”',['are','is','be','has'],'There is para uma coisa e there are para várias: there are two chairs.')
  ],
  uso:[
   c('dx-en-a1-uso-1','u1','hello','Alguém pergunta “How’s it going?”. Qual resposta soa natural?',['Pretty good, thanks. You?','I am going to the school.','It is going by bus.','Yes, I go.'],'How’s it going? é um “tudo bem?”. A resposta natural é curta: Good / Pretty good, thanks. You?'),
   c('dx-en-a1-uso-2','u4','food','No balcão de um café, qual pedido soa natural e educado?',['Can I get a coffee, please?','Give me coffee.','I want that you give me a coffee.','Coffee for me now.'],'Can I get…, please? ou Could I have…? são o jeito mais comum de pedir algo no balcão.'),
   c('dx-en-a1-uso-3','u5','help','Você não entendeu o que a pessoa disse. O que falar?',['Sorry, could you say that again?','Repeat.','What you say?','I no understand.'],'Sorry, could you say that again? ou Sorry, what was that? pedem repetição sem soar ríspido.')
  ],
  escuta:[
   l('dx-en-a1-esc-1','u2','tobe','I’m twenty-two and I’m from Brazil.',['Tenho 22 anos e sou do Brasil.','Tenho 32 anos e moro no Brasil.','Tenho 22 anos e vou ao Brasil.','Ele tem 22 anos e é do Brasil.'],'Twenty-two é 22; I’m from Brazil diz de onde a pessoa é.'),
   l('dx-en-a1-esc-2','u8','positions','The bathroom’s on the left, next to the kitchen.',['O banheiro fica à esquerda, ao lado da cozinha.','O banheiro fica à direita, ao lado da cozinha.','O banheiro fica em frente à cozinha.','A cozinha fica à esquerda do quarto.'],'On the left é à esquerda; next to é ao lado de. Na fala, the bathroom is vira the bathroom’s.'),
   l('dx-en-a1-esc-3','u6','time','It’s half past seven. We’re gonna be late!',['São sete e meia. Vamos nos atrasar!','São sete e quinze. Vamos nos atrasar!','São seis e meia. Chegamos cedo!','São sete e meia. Chegamos na hora!'],'Half past seven é 7h30. Gonna é a forma falada de going to.')
  ],
  leitura:[
   r('dx-en-a1-lei-1','u3','routines','Hi, I’m Leo. I live in a small flat with my sister, Ana. She works at a hospital and I study at the university. In the evening we cook together and watch a series. On Saturdays we visit our parents.','O que Leo e Ana fazem à noite?',['Cozinham juntos e assistem a uma série.','Visitam os pais.','Trabalham no hospital.','Estudam na universidade.'],'In the evening = à noite. Os sábados (On Saturdays) são para visitar os pais.'),
   r('dx-en-a1-lei-2','u4','shopping','Café Sol is open from 7 a.m. to 6 p.m., Monday to Friday. On Saturday it opens at 9 and closes at 2. It’s closed on Sunday. A coffee costs two dollars and a sandwich costs five.','Quando o café está fechado o dia todo?',['No domingo.','Na segunda-feira.','No sábado.','Na sexta-feira.'],'It’s closed on Sunday: fechado no domingo. No sábado ele abre das 9 às 14.'),
   r('dx-en-a1-lei-3','u12','feelings','Hey Sam! I can’t come to the gym today, I’ve got a bad cold. My throat hurts and I’m really tired. Can we go on Thursday instead? Text me. – Mia','Por que Mia não vai à academia hoje?',['Está resfriada e muito cansada.','Tem um compromisso na quinta.','Machucou a perna.','A academia está fechada.'],'I’ve got a bad cold = estou bem resfriada. Thursday é o dia que ela propõe no lugar.')
  ]
 },
 A2:{
  estrutura:[
   c('dx-en-a2-est-1','u13','irregularpast','Complete: “Yesterday we ___ to the beach.”',['went','go','gone','goes'],'Go é irregular: o passado é went. Gone só aparece com have (have gone).'),
   c('dx-en-a2-est-2','u14','did','Complete: “___ you finish the report last night?”',['Did','Do','Have','Were'],'Last night marca o passado simples: a pergunta usa did + verbo na forma base.'),
   c('dx-en-a2-est-3','u15','comparatives','Complete: “This phone is ___ than my old one.”',['cheaper','more cheap','cheapest','the cheaper'],'Adjetivos curtos ganham -er na comparação: cheap → cheaper than.')
  ],
  uso:[
   c('dx-en-a2-uso-1','u26','context-u26','Um amigo escreve: “Wanna grab a bite later?”. O que ele está propondo?',['Comer alguma coisa mais tarde.','Pegar um ônibus mais tarde.','Comprar uma bolsa mais tarde.','Morder algo duro mais tarde.'],'Wanna = want to. Grab a bite é comer algo rápido, um lanche.'),
   c('dx-en-a2-uso-2','u24','applied-u24','Você chegou atrasado. Qual desculpa soa mais natural?',['Sorry I’m late, the traffic was crazy.','I am sorry for my lateness of today.','Sorry, I late because traffic.','Excuse me for be late.'],'Sorry I’m late é a fórmula comum. The traffic was crazy é um jeito bem coloquial de dizer que o trânsito estava terrível.'),
   c('dx-en-a2-uso-3','u17','justalready','Sua amiga diz: “I’ve already seen that movie.” O que ela quer dizer?',['Que já viu esse filme.','Que ainda não viu esse filme.','Que vai ver esse filme.','Que viu o filme ontem à noite.'],'Already com o present perfect indica que algo já aconteceu, sem dizer quando.')
  ],
  escuta:[
   l('dx-en-a2-esc-1','u16','presentfuture','We’re meeting at the station at six, so don’t be late.',['Vamos nos encontrar na estação às seis, então não se atrase.','Nos encontramos na estação às seis ontem.','Vamos nos encontrar na estação às sete.','Talvez a gente se encontre na estação às seis.'],'Present continuous com hora marcada (we’re meeting at six) indica um compromisso combinado.'),
   l('dx-en-a2-esc-2','u18','conditionals','If it rains tomorrow, we’ll just stay in and watch a movie.',['Se chover amanhã, a gente fica em casa e vê um filme.','Se não chover amanhã, vamos ao cinema.','Choveu ontem, então ficamos em casa.','Amanhã vai chover, então vamos ao cinema.'],'If + presente, will + verbo: uma condição real sobre o futuro. Stay in é ficar em casa.'),
   l('dx-en-a2-esc-3','u17','forandsince','I’ve lived here for three years, but I still get lost downtown.',['Moro aqui há três anos, mas ainda me perco no centro.','Morei aqui por três anos e depois me mudei.','Vou morar aqui por três anos no centro.','Moro aqui há três meses e conheço bem o centro.'],'I’ve lived here for three years = moro aqui há três anos (e continuo morando). Get lost = se perder.')
  ],
  leitura:[
   r('dx-en-a2-lei-1','u24','u24-fundamentos','Last summer, Carla went to Lisbon for the first time. She didn’t book a hotel; she stayed with a friend from university. On the second day she lost her phone on a tram, but the driver found it and called her friend. Carla says it was the best trip of her life.','O que aconteceu com o celular de Carla?',['Ela o perdeu num bonde, e o motorista o encontrou.','Ela o deixou no hotel.','Um amigo o roubou na universidade.','Ela o perdeu e nunca mais o achou.'],'Lost her phone on a tram = perdeu o celular num bonde; the driver found it = o motorista o achou.'),
   r('dx-en-a2-lei-2','u30','lab-u30','Hi Mr Brown, I’m afraid I can’t make it to our meeting on Tuesday because I have a doctor’s appointment. Would Wednesday at 10 work for you? If not, I’m free all day Thursday. Best, Julia','O que Julia propõe?',['Mudar a reunião para quarta às 10 ou para quinta.','Cancelar a reunião sem nova data.','Manter a reunião de terça mais cedo.','Fazer a reunião no consultório médico.'],'I can’t make it = não vou conseguir ir. Would Wednesday work for you? propõe outra data.'),
   r('dx-en-a2-lei-3','u27','context-u27','In our building, you mustn’t leave bikes in the hallway, and you have to recycle glass and plastic separately. You don’t have to pay for the laundry room, but you should book it in advance at weekends.','Qual afirmação está de acordo com as regras?',['A lavanderia é grátis, mas é bom reservar nos fins de semana.','É proibido usar a lavanderia nos fins de semana.','Pode deixar bicicletas no corredor.','É obrigatório pagar pela lavanderia.'],'Mustn’t = é proibido; don’t have to = não é necessário; should = é recomendável.')
  ]
 },
 B1:{
  estrutura:[
   c('dx-en-b1-est-1','u32','u32-fundamentos','Complete: “I ___ dinner when the lights went out.”',['was cooking','cooked','am cooking','have cooked'],'Past continuous (was cooking) para a ação em andamento interrompida por outra no passado simples (went out).'),
   c('dx-en-b1-est-2','u34','u34-fundamentos','Complete: “If I ___ more time, I’d learn to play the guitar.”',['had','have','would have','will have'],'Hipótese no presente: if + passado simples, would + verbo. If I had more time, I’d…'),
   c('dx-en-b1-est-3','u42','u42-fundamentos','Complete: “The bridge ___ in 1937.”',['was built','built','has been building','is build'],'Voz passiva no passado: was/were + particípio. A ponte não construiu nada, ela foi construída.')
  ],
  uso:[
   c('dx-en-b1-uso-1','u50','u50-base','Um colega diz: “Can you run that by me again?”. O que ele pede?',['Que você explique aquilo de novo.','Que você corra com ele de novo.','Que você o leve de carro de novo.','Que você desligue aquilo de novo.'],'Run something by someone é apresentar ou explicar algo a alguém. Again pede uma repetição.'),
   c('dx-en-b1-uso-2','u66','lab-u66','Qual frase discorda com educação, do jeito que se fala numa reunião?',['I see your point, but I’m not sure that’s the best option.','You are wrong.','I disagree you.','No, this is bad idea.'],'Reconhecer o ponto do outro (I see your point) e suavizar (I’m not sure) é o padrão para discordar sem confronto.'),
   c('dx-en-b1-uso-3','u50','capstone-u50','“I’m running out of patience.” O que a pessoa quer dizer?',['Que a paciência dela está acabando.','Que ela está correndo por paciência.','Que ela saiu para correr com calma.','Que ela tem paciência de sobra.'],'Run out of = ficar sem, acabar o estoque de algo.')
  ],
  escuta:[
   l('dx-en-b1-esc-1','u49','u49-base','She told me she’d call back after lunch, but I haven’t heard from her yet.',['Ela disse que ligaria depois do almoço, mas ainda não tive notícias dela.','Ela ligou depois do almoço e conversamos.','Eu disse que ligaria para ela depois do almoço.','Ela não quis falar comigo no almoço.'],'She’d call back = she would call back: discurso relatado. Hear from someone = ter notícias de alguém.'),
   l('dx-en-b1-esc-2','u51','u51-base','To be honest, the hotel was fine, but the location made it a bit of a nightmare.',['O hotel em si era bom, mas a localização foi um problema.','O hotel era péssimo, mas a localização era ótima.','O hotel era bom e a localização também.','A pessoa teve pesadelos no hotel.'],'A bit of a nightmare é exagero coloquial para algo muito complicado. Fine = ok, aceitável.'),
   l('dx-en-b1-esc-3','u33','u33-fundamentos','I used to work nights, so I’m still not used to getting up early.',['Eu trabalhava à noite e ainda não me acostumei a acordar cedo.','Eu trabalho à noite e gosto de acordar cedo.','Costumo acordar cedo porque trabalho à noite.','Nunca trabalhei à noite e acordo cedo.'],'Used to + verbo = hábito do passado. Be used to + -ing = estar acostumado a.')
  ],
  leitura:[
   r('dx-en-b1-lei-1','u68','u68-avancado','A small bakery in Leeds has started giving away unsold bread at the end of each day. The owner says the idea came from a customer who was shocked by how much food was being thrown away. Since March, the shop has donated around 200 loaves a week to a local shelter, and other businesses on the street are now considering doing the same.','Segundo o texto, como surgiu a ideia?',['Um cliente ficou chocado com o desperdício de comida.','A prefeitura obrigou as padarias a doar.','O dono leu sobre isso em março.','Um abrigo pediu pão à padaria.'],'The idea came from a customer who was shocked… responde diretamente à pergunta.'),
   r('dx-en-b1-lei-2','u33','mastery-u33','When I moved abroad, I thought the language would be the hardest part. In fact, what I found most difficult was making friends. At work everyone was polite, but nobody invited me out. Things only changed when I joined a running club, where people chat while they train.','O que mudou a situação da pessoa?',['Entrar num clube de corrida.','Aprender melhor a língua.','Trocar de emprego.','Ser convidada pelos colegas de trabalho.'],'In fact sinaliza que a expectativa (a língua) estava errada; Things only changed when I joined a running club.'),
   r('dx-en-b1-lei-3','u69','u69-avancado','Our survey of 300 students found that most prefer recorded lectures. However, those who attended in person were more likely to finish the course. The researchers warn that this does not prove that attending causes better results, since more motivated students may simply choose to attend.','Que cautela os pesquisadores fazem?',['Alunos mais motivados podem ser justamente os que escolhem ir às aulas.','A pesquisa teve poucos participantes para concluir algo.','As aulas gravadas fazem os alunos desistirem.','Ir às aulas causa resultados melhores.'],'Does not prove that… causes: correlação não é causa. A explicação alternativa vem depois de since.')
  ]
 },
 B2:{
  estrutura:[
   c('dx-en-b2-est-1','u35','u35-fundamentos','Complete: “She ___ have left already – her coat isn’t here.”',['must','can’t','should','would'],'Must have + particípio é uma dedução forte sobre o passado, apoiada numa evidência (o casaco não está ali).'),
   c('dx-en-b2-est-2','u43','u43-fundamentos','Complete: “If he had taken the job, he ___ in London now.”',['would be living','will live','would have lived','lived'],'Condicional misto: condição no passado (had taken) com resultado no presente (would be living… now).'),
   c('dx-en-b2-est-3','u54','u54-base','Complete: “___ the rain, the match went ahead as planned.”',['Despite','Although','However','Even'],'Despite vem antes de um substantivo (the rain). Although pediria uma oração: Although it rained…')
  ],
  uso:[
   c('dx-en-b2-uso-1','u71','u71-avancado','No fim de uma reunião alguém diz: “Let’s touch base next week.” O que isso significa?',['Vamos nos falar rapidamente na semana que vem.','Vamos visitar a sede na semana que vem.','Vamos encerrar o projeto na semana que vem.','Vamos jogar beisebol na semana que vem.'],'Touch base é expressão de trabalho para fazer um contato rápido e alinhar o andamento.'),
   c('dx-en-b2-uso-2','u72','u72-avancado','Um amigo diz sobre ópera: “It’s not really my cup of tea.” O que ele quer dizer?',['Que não é muito o tipo de coisa de que ele gosta.','Que prefere tomar chá durante a ópera.','Que a ópera é cara demais para ele.','Que nunca foi a uma ópera.'],'Not my cup of tea = não faz meu gênero. É um jeito educado de dizer que não gosta.'),
   c('dx-en-b2-uso-3','u72','capstone-u72','Qual frase usa a combinação de palavras mais natural?',['We need to make a decision by Friday.','We need to do a decision by Friday.','We need to put a decision by Friday.','We need to realise a decision by Friday.'],'Em inglês se diz make a decision (e make a mistake, make an effort). Do combina com tarefas: do the dishes.')
  ],
  escuta:[
   l('dx-en-b2-esc-1','u43','context-u43','I’d have stayed longer if I’d known the last train was at midnight.',['Eu teria ficado mais se soubesse que o último trem era à meia-noite.','Fiquei mais porque sabia que o último trem era à meia-noite.','Vou ficar mais porque o último trem é à meia-noite.','Perdi o último trem porque fiquei até meia-noite.'],'I’d have stayed = I would have stayed; if I’d known = if I had known. Terceira condicional: algo que não aconteceu.'),
   l('dx-en-b2-esc-2','u71','capstone-u71','Apparently the meeting’s been pushed back, so we’ve got a bit more time to sort out the slides.',['Parece que a reunião foi adiada, então temos mais tempo para ajeitar os slides.','Parece que a reunião foi antecipada, então temos menos tempo.','A reunião foi cancelada e os slides não são mais necessários.','A reunião começou e os slides estão prontos.'],'Push back = adiar. Sort out = resolver, organizar. Apparently indica que a pessoa ouviu dizer.'),
   l('dx-en-b2-esc-3','u54','mastery-u54','It’s not that I don’t like the plan; I just think we’re underestimating the cost.',['Não é que eu não goste do plano; só acho que estamos subestimando o custo.','Não gosto do plano porque ele é caro demais.','Gosto do plano e o custo está bem calculado.','Acho que estamos superestimando o custo do plano.'],'It’s not that… I just think… é uma forma típica de concordar em parte e trazer uma ressalva.')
  ],
  leitura:[
   r('dx-en-b2-lei-1','u55','u55-base','Supporters of the four-day week point to trials in which productivity stayed the same while staff reported less stress. Critics, however, note that most trials involved office-based companies that volunteered to take part, which may not reflect sectors such as healthcare or retail, where shifts must be covered regardless.','Qual é a principal objeção dos críticos?',['Os testes foram com empresas voluntárias de escritório e podem não valer para outros setores.','A produtividade caiu nos testes.','Os funcionários ficaram mais estressados.','Hospitais e lojas já adotaram a semana de quatro dias.'],'Critics, however, note that… introduz a objeção: amostra de voluntários e de escritórios.'),
   r('dx-en-b2-lei-2','u70','u70-avancado','The museum’s decision to charge for entry has been described by the council as “regrettable but unavoidable”. Visitor numbers had been falling for years, and the building’s roof urgently needs repair. Local residents will still be able to visit for free on the first Sunday of each month.','Como a prefeitura descreveu a decisão?',['Lamentável, mas inevitável.','Uma ótima notícia para os moradores.','Temporária, até o telhado ficar pronto.','Injusta e desnecessária.'],'Regrettable = lamentável; unavoidable = inevitável. O texto não diz que a cobrança é temporária.'),
   r('dx-en-b2-lei-3','u55','applied-u55','Although the new app was praised for its design, users quickly discovered that it drained phone batteries. The developers initially blamed older devices, but after independent tests showed the same problem on new phones, they admitted the fault and released an update.','O que levou os desenvolvedores a admitir o problema?',['Testes independentes mostraram o mesmo defeito em celulares novos.','Críticas ao design do aplicativo.','Reclamações de quem tinha celulares antigos.','Uma atualização que deu errado.'],'Initially blamed… but after independent tests showed… they admitted: a virada vem com but after.')
  ]
 },
 C1:{
  estrutura:[
   c('dx-en-c1-est-1','u37','u37-fundamentos','Complete: “Not only ___ late, but he also forgot the documents.”',['did he arrive','he arrived','arrived he','he did arrive'],'Not only no início da frase pede inversão com auxiliar: Not only did he arrive late…'),
   c('dx-en-c1-est-2','u77','u77-avancado','Complete: “It is essential that every participant ___ the form before Friday.”',['submit','submits','will submit','submitted'],'Depois de It is essential that, o inglês formal usa o subjuntivo: o verbo na forma base, sem -s.'),
   c('dx-en-c1-est-3','u76','u76-avancado','Complete: “___ had we sat down than the fire alarm went off.”',['No sooner','Hardly','As soon','Barely'],'No sooner… than. Hardly e barely combinam com when: Hardly had we sat down when…')
  ],
  uso:[
   c('dx-en-c1-uso-1','u80','u80-avancado','Num e-mail: “I’d be grateful if you could look into this at your earliest convenience.” Qual é o tom?',['Formal e educado, pedindo uma solução assim que possível.','Irônico, reclamando da demora.','Informal, entre amigos próximos.','Uma ordem seca, sem cortesia.'],'I’d be grateful if you could… e at your earliest convenience são fórmulas formais e corteses de pedido.'),
   c('dx-en-c1-uso-2','u78','lab-u78','Depois de uma apresentação desastrosa, alguém comenta: “Well, that went well.” O que quer dizer?',['Está sendo irônico: a apresentação foi ruim.','Está elogiando a apresentação sinceramente.','Quer dizer que a apresentação foi longa.','Está perguntando se a apresentação foi boa.'],'Ironia: o sentido é o oposto do literal, e o contexto (desastrosa) deixa isso claro.'),
   c('dx-en-c1-uso-3','u38','context-u38','Qual frase expressa cautela de forma adequada num texto acadêmico?',['The findings would appear to suggest a link, although further research is needed.','The findings prove a link one hundred per cent.','The findings is maybe suggesting a link.','Obviously the findings show a link.'],'Would appear to suggest e although further research is needed são marcas de hedging, a cautela acadêmica.')
  ],
  escuta:[
   l('dx-en-c1-esc-1','u37','mastery-u37','Had I known how much paperwork was involved, I’d never have agreed to organise it.',['Se eu soubesse quanta burocracia havia, nunca teria aceitado organizar.','Eu sabia da burocracia e aceitei organizar mesmo assim.','Vou organizar, mas sem burocracia.','Organizei tudo e a burocracia foi pequena.'],'Had I known = If I had known, com inversão. A pessoa aceitou organizar e se arrependeu.'),
   l('dx-en-c1-esc-2','u81','u81-avancado','I dunno, I kinda wanted to stay in tonight, if that’s alright with you.',['Sei lá, eu meio que queria ficar em casa hoje, se estiver tudo bem para você.','Eu sei que você quer sair hoje à noite.','Quero sair hoje, você vem comigo?','Não quero ficar em casa hoje à noite.'],'I dunno = I don’t know; kinda = kind of, meio que. Stay in = ficar em casa.'),
   l('dx-en-c1-esc-3','u45','u45-fundamentos','The minister stopped short of apologising, but conceded that mistakes had been made.',['O ministro não chegou a pedir desculpas, mas admitiu que houve erros.','O ministro pediu desculpas e admitiu os erros.','O ministro negou que houvesse erros.','O ministro parou de falar antes de pedir desculpas.'],'Stop short of = não chegar a fazer algo. Concede = admitir, reconhecer.')
  ],
  leitura:[
   r('dx-en-c1-lei-1','u45','applied-u45','Headline A: “Protesters clash with police outside parliament.” Headline B: “Police disperse peaceful demonstrators outside parliament.” Both reports describe the same event, at which several people were detained after a crowd blocked the main entrance for two hours.','O que a comparação das manchetes revela?',['A escolha das palavras atribui a responsabilidade de modo diferente ao mesmo fato.','As duas manchetes falam de eventos diferentes.','A manchete B é a única que relata detenções.','As duas manchetes são igualmente neutras.'],'Clash sugere confronto dos dois lados; peaceful demonstrators coloca a polícia como quem age. É enquadramento.'),
   r('dx-en-c1-lei-2','u59','applied-u59','While the study’s sample was large, it relied entirely on self-reported data, which, as the authors themselves acknowledge, tends to overstate healthy behaviours. The conclusion that the programme “transformed” participants’ diets therefore seems somewhat premature.','Qual é a crítica do autor ao estudo?',['A conclusão é precipitada, porque dados autodeclarados tendem a exagerar hábitos saudáveis.','A amostra foi pequena demais.','Os autores esconderam os limites do estudo.','O programa piorou a alimentação dos participantes.'],'While… concede um ponto forte (amostra grande); therefore seems premature é a crítica, apoiada no autorrelato.'),
   r('dx-en-c1-lei-3','u80','capstone-u80','Dear Ms Patel, Thank you for your detailed proposal. While we see considerable merit in it, we are not in a position to commit to the full budget at this stage. We would, however, welcome the opportunity to discuss a pilot phase.','Qual é a resposta real à proposta?',['Recusa o orçamento completo agora, mas abre espaço para um projeto-piloto.','Aprova a proposta e o orçamento completo.','Recusa a proposta de forma definitiva.','Pede mais detalhes antes de responder.'],'We are not in a position to commit é uma recusa diplomática; however, we would welcome… oferece a alternativa.')
  ]
 },
 C2:{
  estrutura:[
   c('dx-en-c2-est-1','u83','u83-avancado','Complete: “Were the proposal ___, the department would have to be restructured.”',['to be approved','approved','be approved','being approved'],'Were + sujeito + to + infinitivo é uma condicional formal e hipotética: If the proposal were to be approved…'),
   c('dx-en-c2-est-2','u85','u85-avancado','Complete: “She is said ___ the manuscript years before it was published.”',['to have completed','to complete','having completed','that she completed'],'Passiva de relato com ação anterior: is said to have + particípio.'),
   c('dx-en-c2-est-3','u83','capstone-u83','Complete: “So convincing ___ that few questioned its premises.”',['was the argument','the argument was','did the argument','the argument had'],'So + adjetivo no início pede inversão com o verbo be: So convincing was the argument that…')
  ],
  uso:[
   c('dx-en-c2-uso-1','u61','u61-base','Qual palavra descreve alguém que economiza dinheiro com a conotação mais negativa?',['stingy','thrifty','frugal','economical'],'Thrifty e frugal são neutras ou positivas. Stingy é pejorativa: mão de vaca.'),
   c('dx-en-c2-uso-2','u62','u62-base','“He’s not the sharpest tool in the shed.” O que a frase diz, de forma suavizada?',['Que ele não é muito inteligente.','Que ele não sabe usar ferramentas.','Que ele é o mais esperto do grupo.','Que ele é muito organizado.'],'É uma litotes humorística: diz que alguém não é inteligente sem dizer isso diretamente.'),
   c('dx-en-c2-uso-3','u84','u84-avancado','Por que a frase “Visiting relatives can be exhausting.” é ambígua?',['Pode significar visitar parentes ou parentes que vêm visitar.','Porque relatives tem dois sentidos de parentesco.','Porque can pode ser lata ou poder.','Porque exhausting pode ser positivo.'],'Visiting pode ser um gerúndio (o ato de visitar) ou um adjetivo (parentes que visitam). A sintaxe permite as duas leituras.')
  ],
  escuta:[
   l('dx-en-c2-esc-1','u83','u83-avancado','Far from settling the matter, the report has merely shifted the debate onto who should have seen this coming.',['O relatório não resolveu a questão; só levou o debate para quem deveria ter previsto o problema.','O relatório resolveu a questão e encerrou o debate.','O relatório mostrou quem previu o problema.','O debate foi adiado até a publicação do relatório.'],'Far from + -ing = longe de; merely = apenas. Should have seen this coming = deveria ter previsto.'),
   l('dx-en-c2-esc-2','u86','u86-avancado','I’m not saying it’s a bad idea per se. I’m just not convinced it’ll fly with the board.',['Não digo que a ideia seja ruim em si; só duvido que o conselho a aprove.','A ideia é ruim e o conselho vai recusá-la.','Tenho certeza de que o conselho vai aprovar a ideia.','A ideia depende de uma viagem do conselho.'],'Per se = em si. Fly with someone = ser aceito por alguém.'),
   l('dx-en-c2-esc-3','u63','u63-base','Whatever you make of his politics, you can’t fault his commitment.',['Pense o que quiser da política dele, não dá para criticar o empenho dele.','A política dele é ótima, mas falta empenho.','Ninguém sabe o que ele pensa de política.','O empenho dele na política é questionável.'],'Whatever you make of = seja qual for sua opinião sobre. Can’t fault = não ter do que reclamar.')
  ],
  leitura:[
   r('dx-en-c2-lei-1','u64','applied-u64','I have always been a fair man, and so when my brother asked for help I gave him precisely what he deserved: a long lecture on responsibility and the address of a good bank. He has not spoken to me since, which only confirms what I always suspected about his character.','O que o texto sugere sobre o narrador?',['É pouco confiável: ele se vê como justo, mas age com frieza.','É generoso e ajudou o irmão com dinheiro.','O irmão é claramente o culpado da briga.','O narrador se arrepende do que fez.'],'O contraste entre I have always been a fair man e o que ele de fato fez revela um narrador não confiável.'),
   r('dx-en-c2-lei-2','u85','lab-u85','Two studies reach apparently opposite conclusions about screen time and sleep. The first, a laboratory experiment, found a clear short-term effect; the second, a survey of 10,000 families, found almost none. Rather than one being wrong, the difference may reflect what each design can detect: immediate physiological change versus long-term habits that families adapt around.','Qual é o argumento central do autor?',['A diferença pode vir do que cada método consegue medir, não de um estudo estar errado.','O estudo de laboratório está errado por ser pequeno.','A pesquisa com famílias é mais confiável e deve prevalecer.','Tela não tem nenhum efeito sobre o sono.'],'Rather than one being wrong, the difference may reflect… é a tese: métodos diferentes captam efeitos diferentes.'),
   r('dx-en-c2-lei-3','u63','mastery-u63','“Nobody is suggesting we abandon the elderly,” the senator said, before proposing cuts that would close three of the city’s five care homes. Her opponents were quick to point out the gap between the reassurance and the policy.','Que recurso retórico o texto expõe?',['Uma negação que antecipa a crítica e é contradita pela própria proposta.','Uma metáfora sobre o abandono dos idosos.','Uma estatística usada para enganar o público.','Um elogio aos asilos da cidade.'],'Negar de antemão o que a proposta faz (nobody is suggesting…) é uma estratégia para desarmar a crítica.')
  ]
 }
};

// Banco autoral do diagnóstico de francês, no mesmo formato do inglês.
const FR={
 A1:{
  estrutura:[
   c('dx-fr-a1-est-1','a1-u2','a1-etre','Complete: « Nous ___ brésiliens. »',['sommes','êtes','sont','suis'],'Être com nous é sommes: nous sommes brésiliens.'),
   c('dx-fr-a1-est-2','a1-u3','a1-negation','Complete: « Elle n’___ pas de voiture. »',['a','est','ai','as'],'Avoir com elle é a. Na negação, une vira de: elle n’a pas de voiture.'),
   c('dx-fr-a1-est-3','a1-u7','a1-partitifs','Complete: « Je voudrais ___ pain, s’il vous plaît. »',['du','de la','des','le'],'Pain é masculino e não se conta: du pain. Para feminino, de la; para plural, des.')
  ],
  uso:[
   c('dx-fr-a1-uso-1','a1-u1','a1-salut','Um amigo pergunta « Salut, ça va ? ». Qual resposta soa natural?',['Ça va, et toi ?','Je vais à la maison.','Oui, je suis va.','Bonjour, madame.'],'Ça va ? pede uma resposta curta: Ça va, et toi ? Bonjour, madame é para desconhecidos.'),
   c('dx-fr-a1-uso-2','a1-u5','a1-manger','No balcão de um café, qual pedido soa natural e educado?',['Je voudrais un café, s’il vous plaît.','Donne-moi café.','Je veux que tu me donnes un café.','Un café pour moi maintenant.'],'Je voudrais…, s’il vous plaît é o pedido educado padrão. Com garçom, use vous.'),
   c('dx-fr-a1-uso-3','a1-u13','a1-comprendre','Você não entendeu o que a pessoa disse. O que falar?',['Pardon, vous pouvez répéter ?','Répète.','Quoi tu dis ?','Je ne comprends rien pas.'],'Pardon, vous pouvez répéter ? pede repetição com educação. Je ne comprends pas, sem rien.')
  ],
  escuta:[
   l('dx-fr-a1-esc-1','a1-u2','a1-avoir','J’ai vingt-trois ans et j’habite à Lyon.',['Tenho 23 anos e moro em Lyon.','Tenho 33 anos e moro em Lyon.','Tenho 23 anos e vou para Lyon.','Ela tem 23 anos e mora em Lyon.'],'Vingt-trois é 23. Em francês, idade se diz com avoir: j’ai… ans.'),
   l('dx-fr-a1-esc-2','a1-u6','a1-directions','La pharmacie est à droite, à côté de la boulangerie.',['A farmácia fica à direita, ao lado da padaria.','A farmácia fica à esquerda, ao lado da padaria.','A farmácia fica em frente à padaria.','A padaria fica à direita da farmácia.'],'À droite é à direita (à gauche, à esquerda); à côté de é ao lado de.'),
   l('dx-fr-a1-esc-3','a1-u4','a1-heure','Il est huit heures et demie. On est en retard !',['São oito e meia. Estamos atrasados!','São oito e quinze. Estamos atrasados!','São sete e meia. Chegamos cedo!','São oito e meia. Chegamos na hora!'],'Et demie é e meia. On est en retard = a gente está atrasado; on é o “a gente” da fala.')
  ],
  leitura:[
   r('dx-fr-a1-lei-1','a1-u15','a1-gouts','Salut ! Je m’appelle Inès. J’habite à Marseille avec mon frère, Hugo. Il travaille dans une banque et moi, je suis étudiante. Le soir, on cuisine ensemble et on regarde une série. Le dimanche, on mange chez nos parents.','O que Inès e Hugo fazem à noite?',['Cozinham juntos e assistem a uma série.','Almoçam na casa dos pais.','Trabalham no banco.','Estudam juntos.'],'Le soir = à noite. Le dimanche (aos domingos) eles comem na casa dos pais.'),
   r('dx-fr-a1-lei-2','a1-u14','a1-pharmacie','Pharmacie du Centre. Ouverte du lundi au vendredi, de 9 h à 19 h. Le samedi, de 9 h à 13 h. Fermée le dimanche. En cas d’urgence, appelez la pharmacie de garde.','Quando a farmácia fica fechada o dia todo?',['No domingo.','No sábado.','Na segunda-feira.','Na sexta-feira.'],'Fermée le dimanche = fechada no domingo. No sábado ela abre de 9 h às 13 h.'),
   r('dx-fr-a1-lei-3','a1-u10','a1-corps','Coucou Léa ! Désolée, je ne peux pas venir à la piscine aujourd’hui. J’ai mal à la tête et j’ai de la fièvre. On peut y aller jeudi ? Bisous, Chloé','Por que Chloé não vai à piscina hoje?',['Está com dor de cabeça e febre.','Tem um compromisso na quinta.','A piscina está fechada.','Machucou o pé.'],'J’ai mal à la tête = estou com dor de cabeça; j’ai de la fièvre = estou com febre. Jeudi é o dia que ela propõe.')
  ]
 },
 A2:{
  estrutura:[
   c('dx-fr-a2-est-1','a2-u1','a2-pc-etre','Complete: « Hier, elles ___ au cinéma. »',['sont allées','ont allé','sont allé','ont allées'],'Aller usa être no passé composé, e o particípio concorda com o sujeito: elles sont allées.'),
   c('dx-fr-a2-est-2','a2-u3','a2-imparfait','Complete: « Quand j’étais petit, je ___ au foot tous les samedis. »',['jouais','ai joué','jouerai','joue'],'Hábito no passado (tous les samedis) pede imparfait: je jouais.'),
   c('dx-fr-a2-est-3','a2-u4','a2-y-en','Complete: « — Tu veux du gâteau ? — Oui, j’___ veux bien. »',['en','y','le','la'],'En substitui du gâteau (de + coisa): j’en veux bien.')
  ],
  uso:[
   c('dx-fr-a2-uso-1','a2-u8','a2-invitations','Um amigo pergunta « Ça te dit d’aller au ciné ce soir ? ». Como aceitar de forma natural?',['Carrément, à quelle heure ?','Oui, ça me dit le cinéma.','Je dis oui à toi.','Ça te dit, oui.'],'Ça te dit ? = está a fim? Carrément ! ou Avec plaisir ! aceitam com naturalidade.'),
   c('dx-fr-a2-uso-2','a2-u8','a2-telephone','Ao telefone, você quer falar com Marc. O que dizer?',['Bonjour, est-ce que je pourrais parler à Marc ?','Donne-moi Marc.','Où est le Marc ?','Je veux Marc au téléphone.'],'Est-ce que je pourrais parler à… ? é o pedido educado ao telefone.'),
   c('dx-fr-a2-uso-3','a2-u11','a2-conseils','Seu amigo está sempre cansado. Qual conselho soa natural?',['À ta place, je me coucherais plus tôt.','À ta place, je me couche plus tôt hier.','Si j’étais toi, je me couchais.','Tu dois que te coucher.'],'À ta place + condicional (je me coucherais) é o conselho clássico.')
  ],
  escuta:[
   l('dx-fr-a2-esc-1','a2-u7','a2-venir-de','Je viens de rentrer, je suis complètement crevé.',['Acabei de chegar em casa, estou morto de cansaço.','Vou voltar para casa, estou cansado.','Voltei ontem, estou ótimo.','Vou sair agora, estou animado.'],'Venir de + infinitivo = acabar de. Crevé é gíria para muito cansado.'),
   l('dx-fr-a2-esc-2','a2-u7','a2-depuis','J’habite ici depuis trois ans, mais je ne connais personne.',['Moro aqui há três anos, mas não conheço ninguém.','Morei aqui por três anos e conheci todo mundo.','Vou morar aqui por três anos.','Moro aqui há três meses e conheço pouca gente.'],'Depuis + presente = há tanto tempo (e continua). Ne… personne = ninguém.'),
   l('dx-fr-a2-esc-3','a2-u5','a2-sante','J’ai mal à la gorge depuis hier soir, je vais appeler le médecin.',['Estou com dor de garganta desde ontem à noite, vou ligar para o médico.','Estou com dor de cabeça desde ontem, vou à farmácia.','Fui ao médico ontem à noite por causa da garganta.','Minha garganta melhorou, não vou ao médico.'],'Avoir mal à la gorge = dor de garganta. Je vais appeler = vou ligar (futur proche).')
  ],
  leitura:[
   r('dx-fr-a2-lei-1','a2-u12','a2-courriel','Salut Tom ! Merci pour ton message. Ce week-end, je ne peux pas venir à ta fête, parce que mes grands-parents viennent nous voir. Mais on pourrait se voir lundi soir, si tu veux ? Il y a un nouveau resto japonais près de chez moi. Dis-moi ! Julie','Por que Julie não vai à festa?',['Os avós dela vão visitá-la.','Ela tem que trabalhar no fim de semana.','Ela não gosta de festas.','Ela vai a um restaurante japonês.'],'Parce que mes grands-parents viennent nous voir dá o motivo. O restaurante é a proposta para segunda.'),
   r('dx-fr-a2-lei-2','a2-u6','a2-logement','À louer : studio meublé de 25 m², au troisième étage sans ascenseur, à cinq minutes du métro. Cuisine équipée, salle de bains avec douche. Loyer : 650 € par mois, charges comprises. Animaux non acceptés.','O que o anúncio diz sobre o apartamento?',['É mobiliado, mas o prédio não tem elevador.','Aceita animais e tem elevador.','Fica longe do metrô.','O aluguel não inclui as despesas.'],'Meublé = mobiliado; sans ascenseur = sem elevador; charges comprises = despesas incluídas.'),
   r('dx-fr-a2-lei-3','a2-u10','a2-recit','Samedi dernier, je me promenais tranquillement au parc quand, soudain, un chien est arrivé en courant et a pris mon sandwich. Son propriétaire s’est excusé mille fois et, pour se faire pardonner, il m’a invité à boire un café.','O que aconteceu no parque?',['Um cachorro pegou o sanduíche do narrador.','O narrador perdeu o cachorro.','O dono do cachorro roubou o café.','O narrador caiu enquanto corria.'],'Un chien… a pris mon sandwich. O imparfait (je me promenais) monta a cena; o passé composé conta o fato.')
  ]
 },
 B1:{
  estrutura:[
   c('dx-fr-b1-est-1','b1-u3','b1-hypothese','Complete: « Si j’___ plus de temps, j’apprendrais le piano. »',['avais','ai','aurais','aurai'],'Hipótese no presente: si + imparfait, condicional na outra parte. Nunca condicional depois de si.'),
   c('dx-fr-b1-est-2','b1-u4','b1-subjonctif1','Complete: « Il faut que tu ___ ce dossier avant lundi. »',['finisses','finis','finiras','finirais'],'Il faut que pede subjonctif: que tu finisses.'),
   c('dx-fr-b1-est-3','b1-u2','b1-relatifs','Complete: « C’est le film ___ je t’ai parlé. »',['dont','que','où','qui'],'Parler de quelque chose: o de pede dont. C’est le film dont je t’ai parlé.')
  ],
  uso:[
   c('dx-fr-b1-uso-1','b1-u2','b1-opinion','Como discordar de um colega com educação?',['Je comprends ton point de vue, mais je ne suis pas tout à fait d’accord.','Tu as tort, point.','Ton avis ne compte pas.','Je suis pas d’accord, c’est nul ce que tu dis.'],'Reconhecer a opinião e depois matizar (pas tout à fait) é a forma natural de discordar sem atrito.'),
   c('dx-fr-b1-uso-2','b1-u8','b1-reclamation','No hotel, o aquecimento do quarto não funciona. Como reclamar?',['Excusez-moi, il y a un problème avec ma chambre : le chauffage ne marche pas.','Votre chambre est horrible !','Le chauffage, il est cassé, réparez.','Je me plains de vous.'],'Excusez-moi + o problema concreto (le chauffage ne marche pas) resolve sem agressividade.'),
   c('dx-fr-b1-uso-3','b1-u10','b1-malentendu','Na conversa, você percebe que o outro entendeu errado. O que dizer?',['Attends, je crois qu’il y a un malentendu.','Tu as mal entendu ma tête.','Il y a un mal entendu de toi.','Tu comprends rien du tout.'],'Un malentendu = um mal-entendido. Je crois que suaviza.')
  ],
  escuta:[
   l('dx-fr-b1-esc-1','b1-u5','b1-discours-rapporte','Elle m’a dit qu’elle passerait demain, mais elle n’est jamais venue.',['Ela me disse que passaria no dia seguinte, mas nunca veio.','Ela me disse que veio ontem e foi embora cedo.','Ela vai passar amanhã sem falta.','Eu disse a ela que passaria amanhã.'],'No discurso indireto, je passerai vira qu’elle passerait. N’est jamais venue = nunca veio.'),
   l('dx-fr-b1-esc-2','b1-u1','b1-pc-imparfait','Il pleuvait quand je suis sorti du boulot, et je n’avais pas de parapluie.',['Chovia quando saí do trabalho, e eu não tinha guarda-chuva.','Choveu depois que saí do trabalho, mas eu tinha guarda-chuva.','Vai chover quando eu sair do trabalho.','Saí do trabalho porque estava chovendo muito.'],'Imparfait (il pleuvait) para a cena; passé composé (je suis sorti) para o fato. Boulot = trabalho.'),
   l('dx-fr-b1-esc-3','b1-u3','b1-gerondif','En arrivant à la gare, je me suis rendu compte que j’avais oublié mon billet.',['Ao chegar à estação, percebi que tinha esquecido a passagem.','Esqueci a passagem e voltei para a estação.','Cheguei à estação com a passagem na mão.','Ao sair da estação, comprei uma passagem.'],'En + gerúndio = ao fazer algo. Se rendre compte = perceber.')
  ],
  leitura:[
   r('dx-fr-b1-lei-1','b1-u6','b1-entretien','Madame, Monsieur, je me permets de vous écrire au sujet du poste d’assistant commercial publié sur votre site. Titulaire d’un diplôme en gestion, j’ai travaillé deux ans dans une agence de voyages, où j’ai appris à gérer une clientèle exigeante. Je serais ravi de vous rencontrer pour en parler.','Qual é o objetivo do texto?',['Candidatar-se a uma vaga de emprego.','Reclamar de uma agência de viagens.','Pedir informações sobre um curso de gestão.','Cancelar uma entrevista marcada.'],'Au sujet du poste… e je serais ravi de vous rencontrer mostram que é uma candidatura.'),
   r('dx-fr-b1-lei-2','b1-u10','b1-colocation','Vivre en colocation, c’est économique et on n’est jamais seul. Mais il faut des règles claires : qui fait le ménage, qui achète le papier toilette, à quelle heure on arrête la musique. Sans ça, même les meilleurs amis finissent par se disputer.','Qual é a ideia principal?',['Dividir casa funciona bem, desde que haja regras claras.','Dividir casa é sempre uma má ideia.','Os melhores amigos nunca brigam.','Morar sozinho é mais barato.'],'Mais il faut des règles claires é o ponto central; sans ça mostra o risco.'),
   r('dx-fr-b1-lei-3','b1-u9','b1-critique','Je suis allé voir le dernier film de Sofia Lenoir hier soir. Les acteurs sont excellents et la musique est magnifique, mais l’histoire est beaucoup trop lente : au bout d’une heure, la moitié de la salle regardait son téléphone. Dommage !','Qual é a opinião do autor sobre o filme?',['Gostou dos atores e da música, mas achou a história lenta demais.','Adorou tudo no filme.','Achou os atores ruins, mas a história ótima.','Não chegou a ver o filme.'],'Mais marca a virada da opinião: bons atores e música, história lenta. Dommage ! = que pena.')
  ]
 },
 B2:{
  estrutura:[
   c('dx-fr-b2-est-1','b2-u1','b2-concession','Complete: « Bien qu’il ___ malade, il est venu travailler. »',['soit','est','était','sera'],'Bien que pede subjonctif: bien qu’il soit malade.'),
   c('dx-fr-b2-est-2','b2-u2','b2-conditionnel-passe','Complete: « Si tu m’avais prévenu, je ___ plus tôt. »',['serais venu','viendrais','suis venu','étais venu'],'Hipótese no passado: si + plus-que-parfait, condicional passado: je serais venu.'),
   c('dx-fr-b2-est-3','b2-u3','b2-mise-en-relief','Complete: « C’est Paul ___ m’a aidé, pas Julie. »',['qui','que','dont','lequel'],'Paul é o sujeito de m’a aidé, então c’est… qui.')
  ],
  uso:[
   c('dx-fr-b2-uso-1','b2-u4','b2-registres','Qual frase pertence ao registro formal?',['Je vous saurais gré de bien vouloir me répondre.','Tu peux me répondre vite fait ?','Réponds-moi, stp.','Faut que tu me répondes.'],'Je vous saurais gré de… é fórmula de carta formal. Vite fait e stp são informais.'),
   c('dx-fr-b2-uso-2','b2-u4','b2-expressions','O que quer dizer « Elle a pris ses jambes à son cou » ?',['Ela saiu correndo.','Ela machucou as pernas.','Ela ficou parada de medo.','Ela se alongou antes de correr.'],'Prendre ses jambes à son cou = sair correndo, fugir.'),
   c('dx-fr-b2-uso-3','b2-u8','b2-negociation','Numa negociação, como propor um meio-termo de forma natural?',['Et si on coupait la poire en deux ?','On coupe la poire en deux morceaux de fruit ?','Je ne propose rien du tout.','C’est mon prix, point final.'],'Couper la poire en deux = dividir a diferença, chegar a um meio-termo.')
  ],
  escuta:[
   l('dx-fr-b2-esc-1','b2-u6','b2-condition','Je veux bien t’aider, à condition que tu me rendes la pareille.',['Eu topo te ajudar, desde que você faça o mesmo por mim.','Vou te ajudar, mas não quero nada em troca.','Não posso te ajudar desta vez.','Você me ajudou, então vou te devolver o dinheiro.'],'À condition que + subjonctif = desde que. Rendre la pareille = retribuir.'),
   l('dx-fr-b2-esc-2','b2-u9','b2-numerique','On passe tellement de temps sur nos écrans qu’on en oublie de se parler.',['A gente passa tanto tempo nas telas que esquece de conversar.','A gente conversa muito pelas telas.','As telas ajudam as pessoas a conversar mais.','A gente esqueceu o celular e conversou.'],'Tellement… que = tanto… que (consequência). En oublier = chegar a esquecer.'),
   l('dx-fr-b2-esc-3','b2-u2','b2-futur-anterieur','Dès que j’aurai fini ce rapport, je t’appelle, promis.',['Assim que eu terminar este relatório, te ligo, prometo.','Terminei o relatório e já te liguei.','Antes de terminar o relatório, vou te ligar.','Se eu não terminar o relatório, não te ligo.'],'Dès que + futur antérieur (j’aurai fini) = assim que eu tiver terminado.')
  ],
  leitura:[
   r('dx-fr-b2-lei-1','b2-u1','b2-nuance','Certes, le télétravail permet d’économiser des heures de transport et offre plus de liberté. Mais il brouille aussi la frontière entre vie privée et vie professionnelle : beaucoup de salariés avouent répondre à leurs courriels tard le soir. Le vrai défi n’est donc pas de choisir pour ou contre, mais de fixer des limites.','Qual é a posição do autor?',['O trabalho remoto tem vantagens, mas exige limites claros.','O trabalho remoto deve ser proibido.','O trabalho remoto só tem vantagens.','Os funcionários preferem o escritório.'],'Certes… mais… donc: concede, contrapõe e conclui que o desafio é fixar limites.'),
   r('dx-fr-b2-lei-2','b2-u4','b2-actualite','La mairie a annoncé hier la fermeture de la piscine municipale pour travaux pendant au moins six mois. Les associations sportives dénoncent une décision prise sans concertation et demandent une solution provisoire pour les clubs de natation.','Por que as associações estão insatisfeitas?',['A decisão foi tomada sem consultá-las.','A piscina vai ser demolida para sempre.','As obras vão durar só uma semana.','A prefeitura vai construir uma nova piscina.'],'Sans concertation = sem diálogo, sem consulta. Elas pedem uma solução provisória.'),
   r('dx-fr-b2-lei-3','b2-u9','b2-ecologie','On nous répète que chaque geste compte : trier ses déchets, éteindre la lumière, prendre son vélo. C’est vrai. Pourtant, sans changements profonds dans l’industrie et les transports, ces efforts individuels resteront une goutte dans l’océan.','O que o autor defende?',['Os gestos individuais ajudam, mas não bastam sem mudanças estruturais.','Os gestos individuais são inúteis e devem parar.','A indústria já fez sua parte.','Andar de bicicleta resolve o problema ambiental.'],'C’est vrai. Pourtant… mostra concessão seguida da tese: sem mudanças profundas, o esforço individual é pouco.')
  ]
 },
 C1:{
  estrutura:[
   c('dx-fr-c1-est-1','c1-u5','c1-concession-soutenue','Complete: « ___ qu’il fasse, il ne la convaincra pas. »',['Quoi','Quoique','Bien','Malgré'],'Quoi que (em duas palavras) = o que quer que: quoi qu’il fasse. Quoique (junto) = embora.'),
   c('dx-fr-c1-est-2','c1-u6','c1-dont-ou-quoi','Complete: « Ce ___ je rêve, c’est d’un long voyage. »',['dont','que','à quoi','où'],'Rêver de: o de pede ce dont.'),
   c('dx-fr-c1-est-3','c1-u1','c1-inversion','Complete: « À peine ___ arrivé que le téléphone a sonné. »',['était-il','il était','qu’il était','il fut pas'],'Depois de à peine no início, o registro cuidado faz inversão: à peine était-il arrivé.')
  ],
  uso:[
   c('dx-fr-c1-uso-1','c1-u8','c1-diplomatie','Como recusar uma proposta de trabalho com tato?',['C’est une proposition intéressante, mais je crains de ne pas pouvoir m’y engager pour l’instant.','Non, ça ne m’intéresse pas du tout.','Laisse tomber, c’est nul.','Je refuse de façon catégorique.'],'Valorizar a proposta e usar je crains de ne pas pouvoir suaviza a recusa.'),
   c('dx-fr-c1-uso-2','c1-u9','c1-oral-spontane','Na fala rápida, « Chais pas » é a forma reduzida de:',['Je ne sais pas.','Je ne chante pas.','Ce n’est pas.','J’ai pas.'],'Je sais pas, sem o ne, vira chais pas na fala rápida.'),
   c('dx-fr-c1-uso-3','c1-u2','c1-faux-amis','Como dizer “estou ansioso (de empolgação) pelo show”, evitando o falso amigo?',['J’ai trop hâte d’être au concert !','Je suis anxieux pour le concert.','Je suis ansieux du concert.','J’ai l’anxiété du concert.'],'Anxieux = preocupado, aflito. Para empolgação, avoir hâte.')
  ],
  escuta:[
   l('dx-fr-c1-esc-1','c1-u5','c1-conditionnel-journalistique','Selon plusieurs sources, le ministre aurait démissionné hier soir.',['Segundo várias fontes, o ministro teria pedido demissão ontem à noite (não confirmado).','O ministro confirmou que pediu demissão ontem.','O ministro vai pedir demissão amanhã.','Várias fontes negam que o ministro saiu.'],'O condicional jornalístico (aurait démissionné) indica informação não confirmada.'),
   l('dx-fr-c1-esc-2','c1-u9','c1-idiomes','Depuis qu’il a perdu son boulot, il a un peu le cafard.',['Desde que perdeu o emprego, ele anda meio pra baixo.','Desde que perdeu o emprego, ele tem uma barata em casa.','Ele perdeu o emprego porque estava deprimido.','Ele está animado com o emprego novo.'],'Avoir le cafard = estar deprimido, tristonho. Boulot = trabalho.'),
   l('dx-fr-c1-esc-3','c1-u7','c1-chiffres','Le chômage a reculé de deux points, une baisse inédite depuis dix ans.',['O desemprego caiu dois pontos, uma queda sem precedentes em dez anos.','O desemprego subiu dois pontos em dez anos.','O desemprego ficou estável nos últimos dez anos.','O desemprego caiu dez pontos em dois anos.'],'Reculer = recuar, cair. Inédit = sem precedentes.')
  ],
  leitura:[
   r('dx-fr-c1-lei-1','c1-u7','c1-editorial','Il serait tentant de voir dans la hausse des inscriptions en bibliothèque la preuve d’un retour du goût de la lecture. Ce serait aller un peu vite : beaucoup de nouveaux inscrits viennent surtout chercher une connexion gratuite et un endroit chauffé pour travailler. Le chiffre est réjouissant ; son interprétation, beaucoup moins évidente.','O que o editorial sugere?',['O aumento de inscrições pode ter outras causas além do gosto pela leitura.','As pessoas voltaram a ler muito mais livros.','As bibliotecas devem cobrar pelo wi-fi.','O número de inscritos caiu.'],'Ce serait aller un peu vite e a última frase mostram cautela na interpretação do dado.'),
   r('dx-fr-c1-lei-2','c1-u2','c1-humour-ironie','Formidable : le train de 8 h 12 est encore annoncé avec quarante minutes de retard. Heureusement que la compagnie nous rappelle, dans chaque gare, que « la ponctualité est notre priorité ». On se sent rassurés.','Qual é o tom do texto?',['Irônico: o autor critica os atrasos frequentes.','Elogioso: o autor admira a pontualidade da empresa.','Neutro: o autor só informa o horário.','Triste: o autor perdeu um compromisso importante.'],'Formidable e on se sent rassurés dizem o contrário do que o autor pensa: é ironia.'),
   r('dx-fr-c1-lei-3','c1-u3','c1-analyse-texte','Dans ce court récit, la narratrice ne dit jamais qu’elle a peur. Pourtant, tout le suggère : les phrases se raccourcissent, les bruits de la maison prennent une importance démesurée, et elle vérifie trois fois que la porte est fermée.','Como o texto mostra o medo da narradora?',['Pelo estilo e pelos detalhes, sem nomear o sentimento.','Ela diz claramente que está com medo.','Pelo diálogo com outro personagem.','Pela descrição do rosto dela.'],'Ne dit jamais… pourtant, tout le suggère: o medo é sugerido pela forma e pelos gestos.')
  ]
 },
 C2:{
  estrutura:[
   c('dx-fr-c2-est-1','c2-u6','c2-accords-pronominaux','Complete: « Elles se sont ___ les mains avant de manger. »',['lavé','lavées','laver','lavés'],'O objeto direto é les mains, que vem depois: o particípio não concorda. Elles se sont lavé les mains.'),
   c('dx-fr-c2-est-2','c2-u6','c2-pieges-accord','Complete: « Le rendez-vous est à midi et ___. »',['demi','demie','demis','demies'],'Midi é masculino: midi et demi. Com heure (feminino), et demie.'),
   c('dx-fr-c2-est-3','c2-u1','c2-accord-participe','Complete: « Les fleurs que j’ai ___ sont déjà fanées. »',['achetées','acheté','achetés','achetée'],'Com avoir, o particípio concorda com o objeto direto que vem antes (que = les fleurs, feminino plural).')
  ],
  uso:[
   c('dx-fr-c2-uso-1','c2-u7','c2-connotation','Para alguém que gasta pouco, qual palavra é a mais negativa?',['radin','économe','prudent','raisonnable'],'Radin = pão-duro, pejorativo. Économe é neutro ou positivo.'),
   c('dx-fr-c2-uso-2','c2-u9','c2-variation','Na Bélgica e na Suíça, como se diz 90?',['nonante','quatre-vingt-dix','neuvante','octante-dix'],'Na Bélgica e na Suíça, septante (70) e nonante (90). Na França, quatre-vingt-dix.'),
   c('dx-fr-c2-uso-3','c2-u5','c2-figures','Dizer « Ce n’est pas mauvais » para elogiar um prato delicioso é uma:',['litote','hyperbole','chiasme','métaphore'],'A litote diz menos para sugerir mais. A hipérbole exagera.')
  ],
  escuta:[
   l('dx-fr-c2-esc-1','c2-u3','c2-rhetorique','Il faut manger pour vivre, et non vivre pour manger.',['É preciso comer para viver, e não viver para comer.','É preciso viver bem para comer bem.','Comer é a coisa mais importante da vida.','Quem não come não vive.'],'Inverter os termos na segunda parte é um quiasmo, recurso clássico da retórica.'),
   l('dx-fr-c2-esc-2','c2-u7','c2-presupposes','Alors, tu as enfin arrêté de fumer, ou pas encore ?',['E aí, você finalmente parou de fumar ou ainda não?','Você começou a fumar recentemente?','Você nunca fumou, não é?','Você quer um cigarro?'],'Enfin pressupõe que a pessoa fumava e que a parada era esperada.'),
   l('dx-fr-c2-esc-3','c2-u2','c2-expressions-litt','Ce n’est pas demain la veille qu’il changera d’avis.',['Não é tão cedo que ele vai mudar de ideia.','Amanhã ele vai mudar de ideia.','Ontem ele mudou de ideia.','Ele muda de ideia todo dia.'],'Ce n’est pas demain la veille = isso não vai acontecer tão cedo.')
  ],
  leitura:[
   r('dx-fr-c2-lei-1','c2-u7','c2-ironie-satire','Notre ville, soucieuse de l’environnement, a enfin trouvé la solution aux embouteillages : supprimer les pistes cyclables pour élargir les routes. Les cyclistes, ces privilégiés, pourront toujours prendre leur voiture comme tout le monde.','O que o texto faz?',['Satiriza uma decisão contrária ao discurso ambiental da cidade.','Elogia sinceramente a nova política de trânsito.','Defende que os ciclistas são privilegiados.','Informa de forma neutra sobre obras na cidade.'],'Soucieuse de l’environnement e ces privilégiés são irônicos: a decisão contradiz o discurso.'),
   r('dx-fr-c2-lei-2','c2-u8','c2-juridique','Le locataire est tenu d’user paisiblement des locaux loués et de répondre des dégradations survenues pendant la durée du contrat, à moins qu’il ne prouve qu’elles ont eu lieu par cas de force majeure ou par la faute du bailleur.','Segundo o texto, quando o inquilino NÃO responde pelos danos?',['Quando prova força maior ou culpa do proprietário.','Sempre que o contrato termina.','Quando os danos são pequenos.','Quando o imóvel é antigo.'],'À moins qu’il ne prouve… introduz as exceções: força maior ou culpa do bailleur (proprietário).'),
   r('dx-fr-c2-lei-3','c2-u8','c2-scientifique','Les résultats suggèrent une corrélation entre la durée du sommeil et la mémorisation. Toutefois, l’échantillon restreint et l’absence de groupe témoin invitent à la prudence : ces données ne permettent pas d’établir un lien de causalité.','O que os autores concluem?',['Há correlação, mas o estudo não prova causa e efeito.','Dormir mais causa melhor memória, comprovadamente.','Não há relação entre sono e memória.','O estudo foi feito com milhares de pessoas.'],'Suggèrent une corrélation… ne permettent pas d’établir un lien de causalité: correlação não é causalidade.')
  ]
 }
};

export const DIAGNOSTIC_BANKS={'en-pt-a1':EN,'fr-pt-a1':FR};

// Ordem das habilidades: o diagnóstico rápido usa três (9 questões em três níveis);
// o completo usa as quatro em todos os níveis do curso.
export const QUICK_SKILLS=['estrutura','escuta','leitura'];
export const FULL_SKILLS=['estrutura','uso','escuta','leitura'];

export function diagnosticBank(courseId){return DIAGNOSTIC_BANKS[courseId]||null;}
export function diagnosticItems(courseId,level,skill,attempt=0){
 const bank=diagnosticBank(courseId),list=bank?.[level]?.[skill];
 if(!Array.isArray(list)||!list.length)return null;
 return list[((Number(attempt)||0)%list.length+list.length)%list.length];
}
export function skillLabel(id){return DIAGNOSTIC_SKILLS.find(s=>s.id===id)?.label||id;}
export function diagnosticItemById(courseId,id){
 const bank=diagnosticBank(courseId);if(!bank)return null;
 for(const [level,skills] of Object.entries(bank))for(const [skill,list] of Object.entries(skills)){const item=list.find(q=>q.id===id);if(item)return {...item,skill,assessmentLevel:level};}
 return null;
}
