// Roteiro transparente de autorrevisão. Não produz nota nem certificado.
const rubrics={
 A1:[
  'Respondi ao pedido com pelo menos uma frase compreensível.',
  'Usei palavras e estruturas que consigo explicar.',
  'Conferi a ordem básica das palavras e o verbo principal.',
  'Revisei maiúsculas, pontuação e nomes próprios.'
 ],
 A2:[
  'Deixei claro quem fez o quê e quando.',
  'Usei tempos verbais adequados ao contexto.',
  'Liguei ideias com conectores simples sem perder o sentido.',
  'Ajustei saudação, pedido e despedida ao destinatário.'
 ],
 B1:[
  'Apresentei uma ideia central e razões compreensíveis.',
  'Incluí um exemplo específico que sustenta meu ponto.',
  'Reconheci pelo menos um ponto de vista diferente.',
  'Revisei coesão e consistência entre os parágrafos.'
 ],
 B2:[
  'Minha tese é explícita e tem evidência proporcional.',
  'Apresentei uma objeção legítima e uma resposta relevante.',
  'Mostrei limitações da evidência sem generalizar demais.',
  'Revisei registro, conectores e progressão lógica.'
 ],
 C1:[
  'Explicitei nuances, implicações ou pressupostos importantes.',
  'Distingui relato, inferência e julgamento pessoal.',
  'Adaptei o registro e a organização ao público-alvo.',
  'Revisei ambiguidades, precisão lexical e coesão avançada.'
 ],
 C2:[
  'Comparei interpretações plausíveis em vez de apagar conflitos.',
  'Delimitei métodos, evidências e incertezas das fontes.',
  'Escolhi tom, precisão lexical e retórica de modo intencional.',
  'Revi a síntese para evitar conclusões mais amplas que os dados.'
 ]
};
export const writingRubric=level=>[...(rubrics[level]||rubrics.A1)];
export function readChecklist(raw,level){try{const parsed=JSON.parse(raw||'[]');return writingRubric(level).map((_,i)=>parsed[i]===true);}catch{return writingRubric(level).map(()=>false);}}
export const wordCount=text=>String(text||'').trim().match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)?.length||0;
