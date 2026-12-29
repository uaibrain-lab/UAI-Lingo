// Exemplos a mais na teoria das lições do inglês A2 (u13–u18), com frases do dia a dia.
// Entram só em theory.examples, depois que os exercícios já foram gerados.
export const ENGLISH_EXTRA_EXAMPLES = {
  waswere: [["Where were you last night?", "Onde você estava ontem à noite?"], ["The movie was really good.", "O filme foi muito bom."]],
  regularpast: [["We stayed at home and watched a series.", "A gente ficou em casa e viu uma série."], ["She called me after work.", "Ela me ligou depois do trabalho."]],
  irregularpast: [["I lost my keys this morning.", "Perdi minhas chaves hoje de manhã."], ["We had dinner at a small restaurant.", "Jantamos num restaurante pequeno."]],
  did: [["What did you do last weekend?", "O que você fez no fim de semana passado?"], ["Did you sleep well?", "Você dormiu bem?"]],
  didnot: [["I didn’t hear the alarm.", "Não ouvi o despertador."], ["They didn’t have time for lunch.", "Eles não tiveram tempo para almoçar."]],
  paststory: [["While I was waiting, it started to rain.", "Enquanto eu esperava, começou a chover."], ["In the end, everything was fine.", "No fim, deu tudo certo."]],
  comparatives: [["The new phone is lighter than the old one.", "O celular novo é mais leve que o antigo."], ["It’s cheaper to take the train.", "É mais barato pegar o trem."]],
  superlatives: [["It was the worst traffic of the year.", "Foi o pior trânsito do ano."], ["This is the cheapest option.", "Esta é a opção mais barata."]],
  countables: [["There isn’t much time left.", "Não sobrou muito tempo."], ["How many people are coming?", "Quantas pessoas vêm?"]],
  will: [["I’ll text you when I arrive.", "Te mando mensagem quando eu chegar."], ["Don’t worry, it won’t take long.", "Não se preocupe, não vai demorar."]],
  presentfuture: [["What are you doing this weekend?", "O que você vai fazer neste fim de semana?"], ["I’m having lunch with my sister tomorrow.", "Vou almoçar com minha irmã amanhã."]],
  mustshould: [["You should see a doctor.", "Você deveria ir ao médico."], ["You don’t have to bring anything.", "Você não precisa trazer nada."]],
  evernever: [["Have you ever been to a concert abroad?", "Você já foi a um show no exterior?"], ["I’ve never seen snow.", "Nunca vi neve."]],
  justalready: [["She’s just left the office.", "Ela acabou de sair do escritório."], ["Have you had lunch yet?", "Você já almoçou?"]],
  forandsince: [["I haven’t seen her for ages.", "Faz muito tempo que não vejo ela."], ["We’ve been friends since school.", "Somos amigos desde a escola."]],
  conditionals: [["If you’re hungry, there’s pizza in the fridge.", "Se você estiver com fome, tem pizza na geladeira."], ["I’ll help you if I have time.", "Te ajudo se eu tiver tempo."]],
  opinions: [["To be honest, I don’t like it.", "Para ser sincero, não gosto."], ["I see your point, but I’m not sure.", "Entendo seu ponto, mas não tenho certeza."]],
  messages: [["Sorry for the late reply.", "Desculpe a demora para responder."], ["Let me know if that works for you.", "Me avisa se isso funciona para você."]]
};

export function addEnglishExamples(units) {
  const left = new Set(Object.keys(ENGLISH_EXTRA_EXAMPLES));
  for (const unit of units) for (const lesson of unit.lessons || []) {
    const extra = ENGLISH_EXTRA_EXAMPLES[lesson.id];
    if (!extra || !lesson.theory?.examples) continue;
    const have = new Set(lesson.theory.examples.map(e => e.source));
    for (const [source, target] of extra) if (!have.has(source)) lesson.theory.examples.push({ source, target });
    left.delete(lesson.id);
  }
  if (left.size) throw new Error(`Lições sem exemplos extras: ${[...left].join(', ')}`);
  return units;
}
