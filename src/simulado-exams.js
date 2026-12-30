// Formatos dos simulados de prova oficial do espanhol e do inglês. Questões originais do app, sem vínculo com os exames.
// O mesmo arquivo serve ao app (simulado.js) e ao gerador (tools/build-simulado.mjs).
// plan: quantas questões de cada nível, na ordem de levels. Os números do SIELE seguem a guia oficial de preparadores (2016).
export const EXAMS={
 'en-pt-a1':{id:'linguaskill',title:'Linguaskill',short:'Linguaskill',lang:'en-GB',sets:[1,2,3],levels:['A1','A2','B1','B2','C1'],options:3,
  sections:{ce:{name:'Reading',pt:'Leitura',count:30,minutes:40,plan:[5,6,7,7,5]},
   co:{name:'Listening',pt:'Escuta',count:30,minutes:40,plays:2,plan:[5,6,7,7,5]}},
  order:['ce','co'],tasks:{ee:2,eo:5},writeMinutes:27,
  lead:'No formato do Linguaskill, o teste de nível da Cambridge: leitura e escuta com questões de três alternativas, do A1 ao C1, nos mesmos tipos de tarefa da prova.',
  about:'O Linguaskill é feito no computador e tem quatro módulos que podem ser feitos separados: leitura (cerca de 40 min) e escuta (cerca de 40 min), que se adaptam ao seu desempenho e mudam de número de questões; escrita (55 min: um e-mail de pelo menos 50 palavras e um texto de pelo menos 250); e fala (cerca de 16 min, gravada, com apresentação, resumo, discussão, recomendação e argumentação). O resultado sai por nível, do abaixo de A1 ao C1 ou acima. Aqui a leitura e a escuta têm número fixo de questões, da mais fácil à mais difícil.',
  source:{name:'site da Cambridge English',url:'https://www.cambridgeenglish.org/in/exams-and-tests/linguaskill/information-about-the-test/test-formats-and-task-types'}},
 'es-pt-a1':{id:'siele',title:'SIELE Global',short:'SIELE',lang:'es-ES',sets:[1,2,3],levels:['A1','A2','B1','B2','C1'],options:3,
  sections:{ce:{name:'Comprensión de lectura',pt:'Compreensão de leitura',count:38,minutes:60,plan:[5,5,8,10,10]},
   co:{name:'Comprensión auditiva',pt:'Compreensão auditiva',count:38,minutes:55,plays:2,plan:[5,5,8,10,10]}},
  order:['ce','co'],tasks:{ee:2,eo:5},writeMinutes:25,
  lead:'Mesmo formato do SIELE Global: leitura em 60 minutos e escuta em 55, com 38 questões cada e três alternativas por questão, do A1 ao C1.',
  about:'O SIELE Global tem quatro provas, feitas no computador: leitura (5 tarefas, 38 itens, 60 min), escuta (6 tarefas, 38 itens, 55 min), escrita (2 tarefas, 50 min) e fala (5 tarefas, cerca de 15 min, gravada). Cada prova vale de 0 a 250 pontos, a nota final vai até 1000, e cada parte recebe um nível de A1 a C1. Na prova de verdade algumas tarefas são de relacionar ou completar; aqui todas viraram múltipla escolha com o mesmo conteúdo.',
  source:{name:'site oficial do SIELE',url:'https://siele.org/en/examenes'}},
};
export const examFor=courseId=>EXAMS[courseId]||null;
