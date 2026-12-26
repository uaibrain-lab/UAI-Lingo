// Banco autoral do diagnóstico de inglês (A1–C2), separado da prática e dos supertestes.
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

export const DIAGNOSTIC_BANKS={'en-pt-a1':EN};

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
