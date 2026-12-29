// Práticas da teoria do inglês A1–A2 (UAI-Lingo): no lugar do pedido genérico "Produza duas frases novas…", uma tarefa curta e concreta para cada lição, como nas lições do francês.
export const ENGLISH_PRACTICE={
 time:'Diga em voz alta a que horas você acorda, almoça e dorme, usando It’s… o’clock, half past ou a quarter to.',
 days:'Diga em que dia da semana e em que mês é o seu aniversário e o de alguém da família, usando on e in.',
 numbers:'Leia em voz alta o número do seu prédio, o ano em que está e a data de hoje com ordinal (the twenty-ninth).',
 articles:'Descreva três objetos da sua mesa usando a, an e the: There’s a pen, an eraser and the book I’m reading.',
 colors:'Descreva a roupa que você está usando hoje, com a cor antes da peça: a blue shirt, black shoes.',
 thisthat:'Aponte para um objeto perto e outro longe e diga: This is my phone. That is the door. Depois faça o mesmo no plural.',
 rooms:'Conte quais cômodos tem a sua casa e um móvel de cada um: In the kitchen there’s a table.',
 thereis:'Diga três coisas que existem e uma que não existe no seu bairro: There’s a bakery… There isn’t a cinema.',
 positions:'Escolha um objeto da sala e diga onde ele está em relação a outros dois: My bag is under the table, between the chairs.',
 does:'Faça duas perguntas a um amigo e duas sobre uma terceira pessoa: Do you like coffee? Does your sister work?',
 frequency:'Conte o que você faz always, sometimes e never durante a semana, com o advérbio antes do verbo.',
 workstudy:'Responda em voz alta: What do you do? Where do you study or work? What time do you start?',
 ingform:'Diga o que você e duas pessoas da sua casa estão fazendo agora mesmo: I’m studying, my brother is cooking.',
 actions:'Olhe pela janela ou para uma foto e descreva três ações que estão acontecendo, com a pergunta What is he doing?',
 nowhabit:'Compare a sua rotina com o que está diferente nesta semana: I usually work at home, but this week I’m working at the office.',
 can:'Diga duas coisas que você sabe fazer e uma que não sabe: I can cook, I can drive, but I can’t swim.',
 havehas:'Conte o que você tem e o que alguém da família tem: I have a bike. My mother has two cats.',
 possessives:'Separe objetos seus e de outra pessoa e diga: This is my book. That one is hers. Is this yours?',
 body:'Mostre e diga cinco partes do corpo com my: This is my arm. These are my hands.',
 feelings:'Diga como você se sente agora e em dois outros momentos do dia: I feel tired in the morning, but happy at night.',
 doctor:'Imagine que está numa farmácia em outro país e peça ajuda em duas frases: I have a headache. Do you have something for it?',
 waswere:'Conte onde você e duas pessoas estavam ontem à noite: I was at home, my friends were at the cinema.',
 regularpast:'Conte três coisas que você fez ontem com verbos regulares, prestando atenção à pronúncia do -ed: I worked, I watched, I cooked.',
 irregularpast:'Conte o seu último fim de semana com quatro verbos irregulares: I went, I saw, I ate, I bought.',
 did:'Escreva três perguntas para descobrir o fim de semana de um amigo: Where did you go? What did you eat? Did you have fun?',
 didnot:'Diga duas coisas que você planejou e não fez ontem: I didn’t go to the gym. I didn’t call my mother.',
 paststory:'Conte em quatro frases como foi a sua manhã de hoje, usando first, then, after that e finally.',
 comparatives:'Compare duas cidades que você conhece em três frases: Recife is hotter than São Paulo, but São Paulo is bigger.',
 superlatives:'Diga qual é o melhor restaurante, o lugar mais bonito e o dia mais cansativo da sua semana, usando the + superlativo.',
 countables:'Abra a geladeira ou a despensa e pergunte e responda: How much milk is there? How many eggs are there?',
 will:'Reaja a três situações com uma decisão na hora: It’s cold. I’ll close the window. The phone is ringing. I’ll answer it.',
 presentfuture:'Conte três compromissos já marcados da sua semana com o presente contínuo: On Friday I’m meeting Ana for lunch.',
 mustshould:'Dê duas regras do seu trabalho ou da sua escola com must ou mustn’t e dois conselhos para um colega novo com should.',
 evernever:'Faça três perguntas com Have you ever…? para um amigo e responda você mesmo: I’ve never been to Europe.',
 justalready:'Diga o que você já fez hoje, o que acabou de fazer e o que ainda não fez: I’ve already had lunch, I haven’t called Ana yet.',
 forandsince:'Diga há quanto tempo você mora onde mora e estuda inglês, uma vez com for e outra com since.',
 conditionals:'Complete três frases sobre o seu fim de semana: If it rains, I’ll… If I finish early, I’ll… If you come, we’ll…',
 opinions:'Dê a sua opinião sobre estudar à noite e responda a uma opinião contrária: I think… I see your point, but…',
 messages:'Escreva uma mensagem curta para um colega pedindo para mudar o horário de uma reunião, com saudação, motivo e pedido.'
};
export function addEnglishPractice(units){
 const used=new Set();
 for(const u of units)for(const l of u.lessons||[]){
  const p=ENGLISH_PRACTICE[l.id];
  if(p&&l.theory&&String(l.theory.practice||'').startsWith('Produza duas frases novas')){l.theory.practice=p;used.add(l.id);}
 }
 const missing=Object.keys(ENGLISH_PRACTICE).filter(id=>!used.has(id));
 if(missing.length)throw Error(`Práticas sem lição: ${missing.join(', ')}`);
 return units;
}
