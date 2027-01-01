// Quais línguas aparecem no catálogo de idiomas, na busca de idiomas e na escolha da primeira visita.
// Uma língua só é liberada quando o desenvolvimento dela passa de 75%, numa régua de 13 partes:
// diagnóstico, fala natural, gramática aplicada, sons, conversa, escrita, desafios abertos, léxico e cultura,
// Detetive de erros, gramática ligada às lições, simulado de prova oficial, áudio real e revisão didática.
// Para liberar uma língua, atualize o número dela aqui (e o README). Esconder não apaga nada: lições, packs e
// progresso salvo continuam no app, e quem já estuda uma língua oculta continua vendo essa língua, marcada como em desenvolvimento.
export const RELEASE_MIN=75;
// 100 = as 13 partes fechadas do lado do conteúdo (1/1/2027): escuta real conferida em todos os níveis (en 43, fr 38, es 50) e revisão frase a frase do espanhol B2–C2. Falta só o teste de uso real.
export const DEVELOPMENT={'fr-pt-a1':100,'en-pt-a1':100,'es-pt-a1':100,'it-pt-a1':25,'de-pt-a1':25,'fl-ja-jp':20,'fl-ru-ru':20,'fl-zh-cn':20};
// Cursos criados no estúdio não entram na régua e aparecem sempre.
export const isReleased=(id,builtIn=id in DEVELOPMENT)=>!builtIn||(DEVELOPMENT[id]??0)>RELEASE_MIN;
