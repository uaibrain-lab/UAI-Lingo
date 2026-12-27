// Léxico, comunicação e cultura do inglês: 12 leituras autorais e ficcionais, duas por nível, no mesmo
// formato das oficinas de francês (o campo do glossário se chama fr por herança e guarda o inglês).
// Um caso narrado não descreve uma população inteira.
const entry=(id,lessonId,level,kind,title,goal,guide,passage,glossary,questions,production,reviewPoints)=>({
 id,lessonId,level,kind,title,goal,guide,passage,
 glossary:glossary.map(([fr,pt])=>({fr,pt})),
 questions:questions.map(([prompt,choices,answer,why])=>({prompt,choices,answer,why})),
 production,reviewPoints
});
export const englishCultureModules=Object.freeze([
 entry('tipping-diner','food','A1','cotidiano','Gorjeta numa lanchonete americana',
 'Entender um pedido simples e a regra da gorjeta nos Estados Unidos.',
 'Nos EUA, a gorjeta em restaurantes com garçom não vem na conta: o cliente acrescenta, em geral, de 15% a 20%. Repare em como Sam pede (“Can I get…”) e em como a conta aparece (“the check”).',
 'Sam is at a diner in Chicago. The server comes to the table and says, “Hi! What can I get you?” Sam answers, “Can I get a coffee and pancakes, please?” The pancakes are great. After the meal, Sam asks for the check. The total is twenty dollars. Sam leaves four dollars on the table for the server, because the tip is not included.',
 [['the check','a conta'],['the server','o garçom ou a garçonete'],['the tip','a gorjeta']],
 [['O que Sam pede?',['Tea and eggs.','A coffee and pancakes.','A sandwich and juice.','Only water.'],1,'Sam diz “Can I get a coffee and pancakes, please?”, então pede café e panquecas.'],['Quanto Sam deixa de gorjeta?',['Nothing.','Two dollars.','Four dollars.','Twenty dollars.'],2,'O texto diz que Sam deixa quatro dólares na mesa, cerca de 20% da conta.'],['Por que Sam deixa dinheiro na mesa?',['The food was bad.','The tip is not included.','He forgot his card.','The server asked for it.'],1,'O texto explica: “because the tip is not included”, a gorjeta não vem na conta.']],
 'Escreva quatro frases contando um pedido num restaurante: o que você pede, como estava a comida e como você paga a conta.',
 ['Usei Can I get… ou I’d like… para pedir.','Disse como estava a comida com um adjetivo.','Mencionei a conta ou a gorjeta de forma coerente.']),
 entry('weather-forecast','weather','A1','cotidiano','A previsão e o que vestir',
 'Entender uma previsão do tempo com graus Fahrenheit e sugerir uma roupa.',
 'Nos EUA, a temperatura vem em Fahrenheit: 50 °F são uns 10 °C, e 86 °F, uns 30 °C. Diferencie o tempo de hoje (“it’s sunny”) da previsão (“it’s going to rain”).',
 'Good morning, Boston! Right now it’s sunny but cold, about fifty degrees. This afternoon it’s going to be windy, and tonight it’s going to rain. Tomorrow will be warmer, around seventy degrees. Emma looks at her phone and takes a jacket and an umbrella. Her brother Jake wears shorts. He is going to be cold!',
 [['windy','com vento'],['an umbrella','um guarda-chuva'],['warmer','mais quente']],
 [['Como está o tempo agora?',['Rainy and hot.','Sunny but cold.','Snowy.','Windy and warm.'],1,'O texto diz “right now it’s sunny but cold”, ensolarado, mas frio.'],['O que vai acontecer à noite?',['It’s going to rain.','It’s going to snow.','It’s going to be hot.','It’s going to be sunny.'],0,'O texto diz “tonight it’s going to rain”, ou seja, à noite vai chover.'],['Por que Jake vai sentir frio?',['He forgot his umbrella.','He is wearing shorts.','He is sick.','He is outside at night.'],1,'Jake veste shorts num dia de uns 10 °C, por isso o texto diz que ele vai sentir frio.']],
 'Escreva quatro frases sobre o tempo de hoje e de amanhã onde você mora e diga a um amigo o que vestir.',
 ['Separei o tempo de agora da previsão.','Usei going to para a previsão.','Minha sugestão de roupa combina com o tempo.']),
 entry('group-chat','messages','A2','pragmatica','Mensagens no grupo de amigos',
 'Entender abreviações de mensagens e o tom de uma conversa informal.',
 'Em mensagens, o inglês informal usa abreviações como “btw” (by the way), “lol” e “omw” (on my way). Repare em como cada pessoa muda de plano e se desculpa sem formalidade.',
 'Mia: Hey guys! Pizza at my place tonight? Leo: Sounds good! What time? Mia: Around 7. Btw, can someone bring drinks? Leo: I can. Ava: Sorry, I can’t make it, I have to work late :( Mia: No worries! Next time. Leo: Omw now, see you in 20. Mia: lol it’s only 6, chill!',
 [['btw','aliás (by the way)'],['I can’t make it','não vou conseguir ir'],['omw','estou a caminho (on my way)']],
 [['Quem vai levar bebidas?',['Mia.','Ava.','Leo.','Nobody.'],2,'Quando Mia pergunta quem leva bebidas, Leo responde “I can”.'],['Por que Ava não vai?',['She is sick.','She has to work late.','She doesn’t like pizza.','She is traveling.'],1,'Ava escreve “I have to work late”, tem que trabalhar até tarde.'],['Por que Mia ri de Leo no final?',['He is late.','He is very early.','He forgot the drinks.','He went to the wrong house.'],1,'Leo diz que está a caminho, mas são só 6 horas e a pizza é às 7: ele está adiantado.']],
 'Escreva uma troca de cinco mensagens num grupo combinando um programa, com uma pessoa que não pode ir e uma abreviação.',
 ['Usei um tom informal e natural.','Incluí alguém recusando com educação.','Usei ao menos uma abreviação no lugar certo.']),
 entry('small-talk-office','opinions','A2','pragmatica','Conversa fiada no escritório',
 'Reconhecer o small talk e responder sem entrar em assuntos pessoais demais.',
 'O small talk americano é rápido e leve: tempo, fim de semana, esportes. “How are you?” costuma pedir só “Good, you?”. Note também como as pessoas encerram a conversa com simpatia.',
 'Monday, 9 a.m. Tom meets Priya at the coffee machine. “Morning! How was your weekend?” “Good, thanks! I went hiking. How about you?” “Pretty quiet. I watched the game.” “Oh, did your team win?” “No, they lost again!” They laugh. Then Priya looks at her watch. “Well, I’d better get going. Meeting in five. Catch you later!”',
 [['How about you?','E você?'],['I’d better get going','é melhor eu ir'],['Catch you later','até mais']],
 [['O que Priya fez no fim de semana?',['She watched the game.','She went hiking.','She stayed home.','She worked.'],1,'Priya diz “I went hiking”, ou seja, ela fez uma trilha no fim de semana.'],['O que aconteceu com o time de Tom?',['They won.','They lost.','They didn’t play.','It was a draw.'],1,'Tom diz “they lost again”: o time dele perdeu mais uma vez.'],['Como Priya encerra a conversa?',['She says she is angry.','She gives a reason and says goodbye politely.','She ignores Tom.','She asks for more coffee.'],1,'Ela diz que tem reunião em cinco minutos e se despede com “Catch you later”.']],
 'Escreva um diálogo curto de small talk entre colegas numa segunda-feira, com um encerramento educado.',
 ['A conversa ficou leve, sem assuntos pessoais demais.','Incluí uma pergunta de volta (How about you?).','Encerrei com uma desculpa e uma despedida.']),
 entry('roommate-agreement','capstone-u51','B1','cotidiano','Combinado entre colegas de apartamento',
 'Entender um acordo de convivência e as palavras de negociação.',
 'Muitos jovens nos EUA dividem apartamento com “roommates” e fazem acordos por escrito. Repare nas formas de propor (“how about”, “what if”) e de aceitar com condição (“as long as”).',
 'After two weeks of dirty dishes, Carla and Ben finally sat down to talk. “What if we split the chores?” Carla suggested. Ben agreed, as long as he didn’t have to clean the bathroom every week. They decided to alternate: one week Carla cleans the bathroom and Ben takes out the trash, the next week they switch. They also agreed on quiet hours after 11 p.m. on weeknights. Ben wrote everything down and stuck it on the fridge.',
 [['split the chores','dividir as tarefas'],['as long as','desde que'],['quiet hours','horário de silêncio']],
 [['Qual era o problema inicial?',['Loud music.','Dirty dishes.','Late rent.','A broken fridge.'],1,'O texto começa com “after two weeks of dirty dishes”, louça suja acumulada.'],['Qual foi a condição de Ben?',['Not cleaning the bathroom every week.','Paying less rent.','Having parties on weekends.','Cooking every day.'],0,'Ben aceita “as long as he didn’t have to clean the bathroom every week”.'],['O que eles decidiram sobre o barulho?',['No music at all.','Quiet hours after 11 p.m. on weeknights.','Parties only on Fridays.','Nothing.'],1,'Eles combinaram silêncio depois das 23h nos dias de semana.']],
 'Escreva o combinado que você faria com um colega de apartamento: três tarefas, quem faz cada uma e uma regra de convivência.',
 ['Propus a divisão com what if ou how about.','Usei as long as para uma condição.','O combinado é claro e possível de cumprir.']),
 entry('yelp-review','mastery-u52','B1','lexico','Uma avaliação de restaurante',
 'Entender adjetivos de opinião e o equilíbrio entre elogio e crítica.',
 'Avaliações online em inglês misturam elogio e crítica com conectores como “however” e “that said”. Observe os adjetivos fortes (“amazing”, “overpriced”) e a nota final.',
 'Three stars. The tacos at Casa Luna are honestly amazing: fresh, spicy and full of flavor. The staff were friendly, too. That said, we waited forty minutes for a table even though we had a reservation, and the drinks were overpriced. Would I come back? Probably, but only for takeout. If they fix the wait times, this could easily be a five-star place.',
 [['overpriced','caro demais'],['That said','dito isso, mesmo assim'],['takeout','comida para viagem']],
 [['Do que o autor mais gostou?',['The drinks.','The tacos.','The wait.','The music.'],1,'Ele diz que os tacos são “honestly amazing”: frescos, picantes e saborosos.'],['Qual foi a principal crítica?',['The tacos were cold.','They waited forty minutes despite the reservation.','The staff were rude.','The place was dirty.'],1,'Ele esperou quarenta minutos mesmo tendo reserva, e as bebidas eram caras.'],['O que faria o lugar ganhar cinco estrelas?',['Cheaper tacos.','Fixing the wait times.','More music.','A new menu.'],1,'A última frase diz que, se resolverem a espera, poderia ser cinco estrelas.']],
 'Escreva uma avaliação de um lugar que você conhece, com um elogio, uma crítica ligada por that said e uma nota final.',
 ['Equilibrei elogio e crítica.','Usei adjetivos de opinião precisos.','Justifiquei a nota final.']),
 entry('news-headline','applied-u55','B2','profissional','Manchete e notícia',
 'Comparar uma manchete com o texto da notícia e perceber exageros.',
 'Manchetes em inglês cortam artigos e usam o presente para fatos passados (“Study finds…”). Compare o que a manchete promete com o que o texto realmente diz.',
 'Headline: “Coffee Adds Ten Years to Your Life, Study Finds.” The article explains that researchers followed 2,000 adults for ten years. People who drank two or three cups a day had a slightly lower risk of heart disease. However, the authors warn that the study shows a correlation, not a cause, and that coffee drinkers also tended to exercise more. The study did not measure life expectancy at all.',
 [['a correlation','uma correlação'],['tended to','tendiam a'],['life expectancy','expectativa de vida']],
 [['O que a manchete afirma?',['Coffee causes heart disease.','Coffee adds ten years to your life.','Coffee has no effect.','Coffee is bad for exercise.'],1,'A manchete diz “Coffee Adds Ten Years to Your Life”.'],['O que o estudo realmente encontrou?',['A slightly lower risk of heart disease.','Ten more years of life.','More heart attacks.','No difference at all.'],0,'O texto fala só de um risco “slightly lower” de doença cardíaca.'],['Por que a manchete é enganosa?',['The study was too short.','The study didn’t measure life expectancy and only shows correlation.','The researchers lied.','Nobody drank coffee.'],1,'O estudo não mediu expectativa de vida e mostra correlação, não causa.']],
 'Reescreva a manchete para que ela reflita o estudo com precisão e explique sua escolha em três frases.',
 ['Minha manchete não promete mais do que o estudo mostra.','Distingui correlação de causa.','Expliquei a mudança com clareza.']),
 entry('idioms-meeting','capstone-u72','B2','lexico','Expressões idiomáticas numa reunião',
 'Entender expressões idiomáticas comuns no trabalho a partir do contexto.',
 'Reuniões em inglês são cheias de expressões idiomáticas: “touch base”, “on the same page”, “ballpark figure”. Tente deduzir o sentido pelo contexto antes de olhar o glossário.',
 'Let’s get the ball rolling, said Dana. First, I want to make sure we’re all on the same page about the launch date. Marcus, can you give us a ballpark figure for the budget? Marcus said around fifty thousand, but he couldn’t give exact numbers off the top of his head. Dana nodded. Okay, let’s touch base again on Friday. And please, let’s not reinvent the wheel: use last year’s plan as a starting point.',
 [['on the same page','alinhados, de acordo'],['a ballpark figure','um valor aproximado'],['off the top of my head','de cabeça, sem checar']],
 [['O que Dana quer no começo?',['Cancel the launch.','Make sure everyone agrees on the launch date.','Change the budget.','End the meeting early.'],1,'“On the same page about the launch date” significa todos alinhados sobre a data.'],['O que Marcus dá?',['An exact budget.','An approximate number.','No number.','Last year’s budget.'],1,'“Ballpark figure” é um valor aproximado, por isso ele diz “around fifty thousand”.'],['O que significa “let’s not reinvent the wheel”?',['Let’s build a new plan from zero.','Let’s use what already works instead of starting over.','Let’s buy new equipment.','Let’s cancel the plan.'],1,'Dana pede para usar o plano do ano passado como ponto de partida, sem recomeçar do zero.']],
 'Escreva o resumo de uma reunião em cinco frases usando três expressões idiomáticas do texto.',
 ['Usei as expressões com o sentido certo.','O resumo faz sentido sem o texto original.','Mantive um tom profissional.']),
 entry('polite-refusal','context-u46','C1','pragmatica','Recusar com diplomacia',
 'Perceber recusas indiretas e o que fica nas entrelinhas de um e-mail profissional.',
 'O inglês profissional, sobretudo o britânico, raramente diz “no” diretamente. Frases como “I’m not sure that’s feasible” ou “we’ll bear it in mind” costumam significar recusa. Leia o e-mail procurando o que ele não diz.',
 'Dear Ms. Okafor, thank you for your detailed proposal, which we read with great interest. While we appreciate the creativity of the approach, I’m afraid it may not be feasible within our current budget and timeline. That said, we would certainly bear your ideas in mind for future projects. Please don’t hesitate to keep in touch. With kind regards, Henry Wallace.',
 [['feasible','viável'],['bear in mind','levar em consideração'],['keep in touch','manter contato']],
 [['Qual é a resposta de Henry à proposta?',['He accepts it.','He politely rejects it.','He asks for a lower price.','He needs more time to decide.'],1,'“It may not be feasible within our current budget” é uma recusa educada.'],['Por que ele diz “we would bear your ideas in mind”?',['To promise a contract.','To soften the refusal and keep a good relationship.','To ask for changes.','To complain about the proposal.'],1,'A frase suaviza a recusa e mantém a porta aberta, sem compromisso.'],['O que o tom do e-mail mostra?',['Anger.','Diplomatic politeness.','Confusion.','Excitement.'],1,'O texto agradece, elogia e recusa com cautela: é polidez diplomática.']],
 'Escreva um e-mail curto recusando um convite profissional sem dizer “no” diretamente e mantendo a relação.',
 ['A recusa ficou clara, apesar de indireta.','Usei ao menos uma forma de suavizar.','Mantive a porta aberta para o futuro.']),
 entry('irony-review','mastery-u58','C1','literatura','Ironia numa crônica',
 'Reconhecer ironia e o sentido real por trás de um elogio aparente.',
 'Na ironia, o texto diz o contrário do que quer dizer. Procure exageros e contradições entre o elogio e os fatos narrados para descobrir a opinião do autor.',
 'What a delightful flight it was. Our plane left a mere three hours late, giving us plenty of time to admire the airport’s fascinating carpet. The meal, a mysterious grey substance, was a bold culinary adventure. My seat, which refused to recline, kept me admirably upright for ten hours. I can’t wait to fly with them again, if only to see what they will forget next time.',
 [['a mere','apenas, só (aqui irônico)'],['recline','reclinar'],['upright','reto, ereto']],
 [['O que o autor realmente achou do voo?',['It was excellent.','It was terrible.','It was average.','He doesn’t say.'],1,'Os elogios contradizem os fatos (atraso, comida ruim, assento quebrado): ele odiou.'],['Qual trecho mostra a ironia mais claramente?',['“Our plane left a mere three hours late.”','“It was a flight.”','“I flew for ten hours.”','“The airport has carpet.”'],0,'Chamar três horas de atraso de “a mere” é um exagero irônico.'],['O que significa a última frase?',['He loves the airline.','He expects them to fail again.','He will never fly again.','He wants a refund.'],1,'“To see what they will forget next time” sugere que ele espera mais falhas.']],
 'Escreva um parágrafo irônico sobre uma experiência ruim, elogiando aquilo que deu errado.',
 ['A ironia aparece pelo contraste entre elogio e fatos.','Usei pelo menos um exagero.','O leitor entende minha opinião real.']),
 entry('englishes','context-u47','C2','cultura','Os ingleses do mundo',
 'Refletir sobre as variedades do inglês e o preconceito linguístico.',
 'O inglês tem muitas variedades legítimas: americana, britânica, indiana, nigeriana, australiana. O texto discute a ideia de “inglês correto”. Observe os argumentos e as concessões da autora.',
 'When people ask which English is the “right” one, I usually answer with another question: right for whom? A nurse in Lagos, a programmer in Bangalore and a farmer in Queensland all speak English natively, yet none of them sounds like a newsreader in London. Granted, a shared standard helps in formal writing. But treating one accent as the norm and the rest as errors says more about power than about language.',
 [['a newsreader','um apresentador de telejornal'],['Granted','é verdade que, admito que'],['the norm','o padrão']],
 [['Qual é a tese da autora?',['British English is the only correct one.','There is no single right English; the idea of a norm reflects power.','Accents should be eliminated.','Formal writing is useless.'],1,'Ela argumenta que tratar um sotaque como norma fala mais de poder que de língua.'],['Que concessão ela faz?',['Accents are errors.','A shared standard helps in formal writing.','Nigerian English is wrong.','Only teachers should decide.'],1,'Com “Granted”, ela admite que um padrão comum ajuda na escrita formal.'],['Por que ela cita Lagos, Bangalore e Queensland?',['To show places with bad English.','To show native speakers of different varieties.','To talk about tourism.','To compare salaries.'],1,'Os exemplos mostram falantes nativos de variedades diferentes do inglês.']],
 'Escreva um parágrafo defendendo uma posição sobre o português do Brasil e de Portugal, com uma concessão.',
 ['Formulei uma tese clara e matizada.','Fiz uma concessão real ao outro lado.','Evitei generalizações sobre falantes.']),
 entry('unreliable-narrator','applied-u64','C2','literatura','Um narrador pouco confiável',
 'Perceber quando o narrador distorce os fatos e ler além da versão dele.',
 'Um narrador pouco confiável conta a história de um jeito que o leitor começa a desconfiar. Compare o que ele afirma sobre si com o que as outras personagens fazem e dizem.',
 'I have always been the most patient person in our office. Last Tuesday, for instance, when Martha took three minutes to find a file, I merely sighed, loudly, and reminded her that some of us have real work to do. She thanked me by bursting into tears, which I found rather dramatic. Later, our manager asked to “have a word” with me. I assume she wanted my advice on handling oversensitive staff.',
 [['merely','apenas'],['bursting into tears','caindo no choro'],['have a word with','ter uma conversa com']],
 [['Como o narrador se descreve?',['As impatient.','As the most patient person in the office.','As shy.','As lazy.'],1,'Ele afirma ser “the most patient person in our office”.'],['O que a reação de Martha sugere?',['She was happy.','The narrator was rude to her.','She was tired.','She found the file.'],1,'Ela chora depois do suspiro alto e do comentário: ele foi grosseiro, ao contrário do que diz.'],['Por que a gerente provavelmente quer falar com ele?',['To ask for his advice.','To discuss his behavior.','To give him a raise.','To talk about Martha’s file.'],1,'O leitor entende que a conversa é sobre o comportamento dele, não um pedido de conselho.']],
 'Reescreva a cena do ponto de vista de Martha, em cinco frases, mostrando o que o narrador não percebe.',
 ['A cena mostra fatos que contradizem o narrador.','Mantive a coerência dos acontecimentos.','O tom combina com a personagem de Martha.'])
]);
// Mesmo nome que o app usa para as oficinas do francês.
export const frenchCultureModules=englishCultureModules;
export const cultureKey=(id,part)=>`enculture1:${id}:${part}`;
export const cultureById=id=>englishCultureModules.find(m=>m.id===id)||null;
export const cultureForLesson=lessonId=>englishCultureModules.find(m=>m.lessonId===lessonId)||null;
export const CULTURE_LEVELS=Object.freeze(['A1','A2','B1','B2','C1','C2']);
export const CULTURE_KINDS=Object.freeze(['cotidiano','profissional','lexico','pragmatica','cultura','literatura']);
export function gradeCulture(item,answers){if(!item||!Array.isArray(answers)||answers.length!==item.questions.length||answers.some(a=>!Number.isInteger(a)||a<0||a>3))throw Error('Respostas inválidas.');return {correct:item.questions.reduce((n,q,i)=>n+(q.answer===answers[i]?1:0),0),total:item.questions.length,feedback:item.questions.map((q,i)=>({correct:q.answer===answers[i],expected:q.choices[q.answer],why:q.why}))};}
export function cultureAttempt(item,writing){try{const v=JSON.parse(writing?.[cultureKey(item.id,'attempt')]||'null');if(v?.version!==1||!Array.isArray(v.answers)||v.answers.length!==3)return null;gradeCulture(item,v.answers);return v;}catch{return null;}}
export function validateCulture(lessonIndex){
 const ids=new Set(),links=new Set();
 for(const m of englishCultureModules){
  if(ids.has(m.id)||links.has(m.lessonId)||!CULTURE_LEVELS.includes(m.level)||!CULTURE_KINDS.includes(m.kind)||!m.title||m.guide.length<120||m.passage.length<175||m.questions.length!==3||m.glossary.length!==3||m.production.length<80||m.reviewPoints.length!==3)throw Error('Oficina cultural inválida: '+m.id);
  if(lessonIndex){const lesson=lessonIndex.find(l=>l.id===m.lessonId);if(!lesson||lesson.level!==m.level)throw Error('Ligação incompatível: '+m.lessonId);}
  for(const q of m.questions){if(q.choices.length!==4||new Set(q.choices).size!==4||!Number.isInteger(q.answer)||q.answer<0||q.answer>=4||q.why.length<45)throw Error('Questão inválida: '+m.id);}
  ids.add(m.id);links.add(m.lessonId);
 }
 return true;
}
