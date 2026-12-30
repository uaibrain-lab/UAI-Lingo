// Formatos dos simulados de prova oficial do espanhol e do inglês. Questões originais do app, sem vínculo com os exames.
// O mesmo arquivo serve ao app (simulado.js) e ao gerador (tools/build-simulado.mjs).
// plan: quantas questões de cada nível, na ordem de levels. Os números do SIELE seguem a guia oficial de preparadores (2016).
export const EXAMS={
 'es-pt-a1':{id:'siele',title:'SIELE Global',short:'SIELE',lang:'es-ES',sets:[1],levels:['A1','A2','B1','B2','C1'],options:3,
  sections:{ce:{name:'Comprensión de lectura',pt:'Compreensão de leitura',count:38,minutes:60,plan:[5,5,8,10,10]},
   co:{name:'Comprensión auditiva',pt:'Compreensão auditiva',count:38,minutes:55,plays:2,plan:[5,5,8,10,10]}},
  order:['ce','co'],tasks:{ee:2,eo:5},writeMinutes:25,
  lead:'Mesmo formato do SIELE Global: leitura em 60 minutos e escuta em 55, com 38 questões cada e três alternativas por questão, do A1 ao C1.',
  about:'O SIELE Global tem quatro provas, feitas no computador: leitura (5 tarefas, 38 itens, 60 min), escuta (6 tarefas, 38 itens, 55 min), escrita (2 tarefas, 50 min) e fala (5 tarefas, cerca de 15 min, gravada). Cada prova vale de 0 a 250 pontos, a nota final vai até 1000, e cada parte recebe um nível de A1 a C1. Na prova de verdade algumas tarefas são de relacionar ou completar; aqui todas viraram múltipla escolha com o mesmo conteúdo.',
  source:{name:'site oficial do SIELE',url:'https://siele.org/en/examenes'}},
};
export const examFor=courseId=>EXAMS[courseId]||null;
