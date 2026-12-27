/** Oficinas de produção escrita. Conteúdo autoral, offline, sem avaliação de proficiência artificial. */
export const writingLevels=['A1','A2','B1','B2','C1','C2'];
export const writingTasks=[
 {id:'a1-meet',level:'A1',title:'Apresente-se a um colega',genre:'Mensagem pessoal',min:35,max:80,
  situation:'Uma pessoa nova entrou em sua turma e quer conhecer você.',
  task:'Escreva uma mensagem com seu nome, cidade, rotina e dois interesses. Termine fazendo uma pergunta ao colega.',
  plan:['Comece com uma saudação.','Diga quem você é e de onde vem.','Descreva duas atividades da sua rotina.','Termine com uma pergunta simples.'],
  criteria:['Meu leitor sabe quem sou e de onde venho.','Usei frases simples com sujeito e verbo.','Organizei as informações em uma ordem fácil de seguir.','Terminei com uma pergunta relevante.'],
  model:'Hi! My name is Ana, and I live in Belo Horizonte. I study in the morning and play football on weekends. I also like reading. What do you enjoy doing?'
 },
 {id:'a1-help',level:'A1',title:'Peça ajuda em uma cidade nova',genre:'Mensagem curta',min:30,max:75,
  situation:'Você está visitando uma cidade e precisa encontrar a biblioteca.',
  task:'Escreva uma mensagem educada dizendo onde está, perguntando como chegar e agradecendo pela ajuda.',
  plan:['Diga onde você está.','Explique o que procura.','Faça uma pergunta sobre o caminho.','Agradeça.'],
  criteria:['Incluí o lugar de partida e o destino.','Fiz uma pergunta compreensível.','Empreguei um pedido educado.','Finalize com agradecimento.'],
  model:'Hello! I am near the train station. I want to go to the library. Can you tell me how to get there, please? Thank you for your help!'
 },
 {id:'a1-text',level:'A1',title:'Responda a um convite',genre:'Mensagem de celular',min:25,max:60,
  situation:'Um amigo chamou você para um churrasco no domingo.',
  task:'Aceite o convite, pergunte a hora e o endereço e diga o que você vai levar.',
  plan:['Agradeça o convite.','Diga que você vai.','Pergunte a hora e o endereço.','Diga o que vai levar.'],
  criteria:['Aceitei o convite com clareza.','Fiz uma pergunta sobre a hora ou o lugar.','Disse o que vou levar.','Usei uma saudação e uma despedida.'],
  model:'Hey Mike! Thanks for the invite. I’d love to come! What time does it start, and what’s the address? I can bring some drinks and a salad. See you Sunday!'
 },
 {id:'a1-profile',level:'A1',title:'Seu perfil num grupo de conversa',genre:'Perfil curto',min:30,max:70,
  situation:'Você entrou num grupo online para praticar inglês.',
  task:'Diga seu nome, idade, o que faz, onde mora e por que estuda inglês.',
  plan:['Cumprimente o grupo.','Diga quem você é e o que faz.','Diga onde mora.','Explique por que estuda inglês.'],
  criteria:['Disse nome e idade.','Expliquei o que faço.','Usei because para dar um motivo.','Escrevi frases curtas e completas.'],
  model:'Hi everyone! I’m Lucas. I’m twenty-eight and I’m an engineering student. I live in Brazil, in a big city. I’m learning English because I want to travel and work abroad one day.'
 },
 {id:'a2-change',level:'A2',title:'Mude um compromisso',genre:'E-mail informal',min:70,max:125,
  situation:'Você combinou encontrar um amigo no sábado, mas surgiu um compromisso.',
  task:'Explique por que não poderá ir, proponha outro dia e descreva o que vocês podem fazer juntos.',
  plan:['Saudação e referência ao combinado.','Explique a mudança usando tempo passado ou futuro.','Proponha uma alternativa com horário.','Peça confirmação.'],
  criteria:['Expliquei claramente a mudança de planos.','Propus outro dia e horário.','Usei expressões de tempo compreensíveis.','Pedi confirmação de modo cordial.'],
  model:'Hi Sam, I am sorry, but I cannot meet you on Saturday because I have to visit my grandparents. Could we meet on Sunday at three? We could visit the new café together. Let me know if that works for you. See you soon!'
 },
 {id:'a2-trip',level:'A2',title:'Conte uma viagem que deu errado',genre:'Relato pessoal',min:80,max:140,
  situation:'Em um fórum de viagens, pessoas compartilham pequenos imprevistos.',
  task:'Narre uma viagem curta: o plano inicial, o problema inesperado, como resolveu e como se sentiu depois.',
  plan:['Apresente lugar e momento.','Conte os fatos em ordem.','Explique a solução.','Diga como a experiência terminou.'],
  criteria:['Usei marcadores como first, then e finally quando apropriado.','Mantive o relato em sequência temporal.','Apresentei problema e solução.','Incluí uma reação pessoal.'],
  model:'Last month I went to a small town by bus. First, I missed my stop. Then I asked a driver for help. He showed me the right street, and I walked to the hotel. I arrived late, but I was happy to find it.'
 },
 {id:'a2-weekend',level:'A2',title:'Conte seu fim de semana',genre:'Mensagem para uma amiga',min:60,max:110,
  situation:'Uma amiga perguntou como foi o seu fim de semana.',
  task:'Conte o que você fez no sábado e no domingo, com quem, e diga se gostou.',
  plan:['Responda à pergunta.','Conte o sábado.','Conte o domingo.','Dê sua opinião.'],
  criteria:['Usei o passado corretamente na maior parte do texto.','Disse com quem eu estava.','Usei palavras de sequência como then ou after that.','Dei minha opinião no final.'],
  model:'Hey Kate! My weekend was great. On Saturday I went to the beach with my cousins, and we had fish at a little restaurant. After that, we watched the sunset. On Sunday I stayed home, watched a series and cooked pasta. It was really relaxing and I loved it. How was yours?'
 },
 {id:'a2-ad',level:'A2',title:'Um anúncio de quarto',genre:'Anúncio online',min:60,max:110,
  situation:'Você quer alugar um quarto do seu apartamento.',
  task:'Descreva o quarto e o apartamento, diga o preço, o que está incluído e como entrar em contato.',
  plan:['Título curto.','Descreva o quarto.','Descreva o apartamento e o bairro.','Preço, o que inclui e contato.'],
  criteria:['Descrevi o quarto com adjetivos.','Informei o preço e o que está incluído.','Mencionei o bairro ou o transporte.','Deixei uma forma de contato.'],
  model:'Room for rent near downtown! Bright, spacious room in a two-bedroom apartment, five minutes from the subway. The kitchen is fully equipped and there’s a small balcony. Rent is $700 a month, utilities and Wi-Fi included. No smoking, please. Interested? Send me a message!'
 },
 {id:'b1-community',level:'B1',title:'Defenda uma melhoria para o bairro',genre:'Carta de opinião',min:130,max:210,
  situation:'O conselho local está reunindo sugestões para melhorar o bairro.',
  task:'Escolha uma melhoria realista, explique dois benefícios, reconheça uma dificuldade e proponha um primeiro passo.',
  plan:['Apresente sua proposta e o motivo.','Desenvolva dois benefícios com exemplos.','Considere uma dificuldade possível.','Conclua com um pedido concreto.'],
  criteria:['Minha opinião principal aparece no início.','Defendi dois argumentos relevantes.','Reconheci uma objeção sem perder o foco.','Terminei propondo uma ação viável.'],
  model:'I think our neighbourhood needs a safer crossing near the school. Many children walk there every morning, and cars often drive too fast. A marked crossing could protect families and encourage more people to walk. Installing it might be expensive, but the council could start with better signs and a temporary speed limit. I hope you will consider this proposal.'
 },
 {id:'b1-story',level:'B1',title:'Narre uma decisão inesperada',genre:'História curta',min:135,max:220,
  situation:'Uma revista estudantil pediu histórias sobre decisões que mudaram um dia comum.',
  task:'Conte uma situação com contexto, decisão, consequência e reflexão final. Use pelo menos uma fala relatada com suas próprias palavras.',
  plan:['Estabeleça o cenário e os personagens.','Descreva a decisão central.','Mostre a consequência com detalhes.','Feche com o que aprendeu.'],
  criteria:['Criei uma sequência clara de acontecimentos.','Usei tempos verbais para distinguir contexto e ação.','Relatei o que alguém disse.','Minha conclusão se relaciona à decisão.'],
  model:'I was waiting for the bus when I noticed an older man looking confused. I almost walked away, but I decided to ask if he needed help. He told me that he had lost the address of his appointment. We called the clinic together and found the right building. I missed my bus, but I learned that a small decision can change someone else’s day.'
 },
 {id:'b1-neighbors',level:'B1',title:'Aviso para os vizinhos',genre:'Bilhete no elevador',min:80,max:140,
  situation:'O lixo está ficando no corredor do prédio.',
  task:'Explique o problema com educação, diga por que incomoda e proponha uma solução.',
  plan:['Saudação cordial.','Descreva o problema.','Explique por que incomoda.','Proponha uma solução e agradeça.'],
  criteria:['Fui educado e não acusei ninguém.','Expliquei o problema com um exemplo concreto.','Propus uma solução prática.','Terminei com um agradecimento.'],
  model:'Dear neighbors, over the past few weeks, some trash bags have been left in the third-floor hallway. Besides the smell, it attracts bugs and makes the hallway hard to walk through. Could everyone please take their trash straight to the bins outside? If anyone needs help carrying heavy bags, feel free to knock on 3B. Thanks so much!'
 },
 {id:'b1-advice',level:'B1',title:'Conselhos de viagem num fórum',genre:'Resposta num fórum',min:80,max:140,
  situation:'Alguém pergunta o que fazer em três dias na sua cidade.',
  task:'Recomende lugares e comida, inclua um cuidado e explique suas sugestões.',
  plan:['Cumprimente quem perguntou.','Recomende dois lugares.','Indique uma comida.','Dê um cuidado e se despeça.'],
  criteria:['Fiz recomendações claras.','Expliquei o porquê de cada uma.','Incluí um conselho de segurança.','Usei should ou I’d recommend.'],
  model:'Hi! If you have three days, I’d recommend starting with the historic downtown, which is beautiful on foot. On day two, go to the central market and try the cheese bread, it’s amazing. You should also see the lake at sunset. Just keep an eye on your phone on crowded buses. Have a great trip!'
 },
 {id:'b2-remote',level:'B2',title:'Trabalho remoto: uma posição equilibrada',genre:'Artigo argumentativo',min:200,max:330,
  situation:'Um jornal universitário quer publicar diferentes pontos de vista sobre trabalho remoto.',
  task:'Discuta vantagens e riscos do trabalho remoto, analise um contra-argumento e recomende uma política equilibrada.',
  plan:['Apresente a controvérsia e a sua tese.','Compare ganhos e perdas com exemplos.','Reconheça uma posição contrária de modo justo.','Conclua com uma recomendação específica.'],
  criteria:['Minha tese responde à questão central.','Usei evidências ou exemplos identificados como tais.','Represento a visão contrária sem caricaturá-la.','Minha conclusão decorre dos argumentos.'],
  model:'Remote work can offer flexibility and reduce commuting, but it also creates challenges for mentoring and informal collaboration. Supporters highlight productivity gains, while critics worry about isolation. Both concerns deserve attention. In my view, an effective policy would allow remote work for tasks requiring concentration while reserving regular in-person days for shared projects and training. The goal should be better results rather than defending one location as inherently superior.'
 },
 {id:'b2-source',level:'B2',title:'Compare dois relatos do mesmo fato',genre:'Relatório comparativo',min:190,max:310,
  situation:'Dois textos sobre uma mudança no transporte público enfatizam fatos diferentes.',
  task:'Imagine que o primeiro destaca a redução de custos e o segundo destaca dificuldades de acesso. Escreva o que cada foco revela, quais dados faltam e como investigar melhor.',
  plan:['Delimite o evento que os relatos discutem.','Descreva as diferenças de enfoque sem inventar números.','Identifique informação ausente.','Proponha como verificar as alegações.'],
  criteria:['Diferenciei informação de interpretação.','Evitei atribuir números inexistentes às fontes hipotéticas.','Comparei os dois enfoques com equilíbrio.','Sugeri evidências que poderiam resolver dúvidas.'],
  model:'Two reports describe the same transport change, but they prioritise different concerns. One focuses on reduced operating costs, while the other discusses access for residents with limited mobility. Neither perspective is sufficient on its own. Before judging the policy, we would need passenger surveys, journey times and budget details. A fair assessment should consider both financial sustainability and accessibility.'
 },
 {id:'b2-complaint',level:'B2',title:'Reclamação de uma compra online',genre:'E-mail formal',min:120,max:190,
  situation:'Você recebeu um fone de ouvido com defeito, e a loja não responde.',
  task:'Descreva a compra e o problema, diga o que já tentou e exija uma solução com prazo.',
  plan:['Identifique o pedido.','Descreva o defeito.','Conte o que já tentou.','Diga o que espera e o prazo.'],
  criteria:['Usei registro formal.','Dei os dados do pedido.','Fui firme sem ser agressivo.','Pedi uma solução com prazo.'],
  model:'Dear Customer Service, I am writing regarding order #4521, a pair of wireless headphones I received on March 3rd. Since the first day, the left earbud has not worked. I have tried resetting them as described in the manual and contacted your support team twice, without a reply. I would therefore like a replacement or a full refund within seven days. Otherwise, I will have to file a formal complaint. I look forward to your prompt response. Sincerely, Lucas Silva'
 },
 {id:'b2-blog',level:'B2',title:'Opinião sobre aluguel nas cidades',genre:'Post de blog',min:130,max:200,
  situation:'Os aluguéis nas grandes cidades subiram muito.',
  task:'Dê sua opinião, apresente uma causa e uma consequência e proponha uma medida.',
  plan:['Sua tese.','Uma causa.','Uma consequência.','Uma proposta.'],
  criteria:['Defendi uma opinião clara.','Usei conectores de causa e consequência.','Considerei outro ponto de vista.','Terminei com uma proposta concreta.'],
  model:'In my view, rising rent has become the biggest problem in big cities. Partly, this is because many apartments are now short-term rentals for tourists. As a result, young people can’t afford to leave their parents’ homes, and many families are pushed to the suburbs. Some argue that tourism brings money to local businesses, and that is true. However, a city that its own residents cannot live in is not sustainable. For this reason, I believe local governments should cap short-term rentals and invest in public housing.'
 },
 {id:'c1-ethics',level:'C1',title:'Tecnologia e consentimento informado',genre:'Memorando de recomendação',min:240,max:400,
  situation:'Uma organização quer adotar um sistema que analisa hábitos de usuários, mas ainda não definiu como explicar a coleta de dados.',
  task:'Recomende uma política que concilie utilidade, transparência e proteção das pessoas afetadas. Antecipe objeções práticas.',
  plan:['Defina o problema sem exageros.','Estabeleça princípios claros e condições de uso.','Examine efeitos não intencionais.','Proponha implementação e monitoramento.'],
  criteria:['Expus a recomendação de forma precisa.','Diferenciei riscos prováveis de possibilidades especulativas.','Considerei o ponto de vista das pessoas afetadas.','Sugeri ações verificáveis e um mecanismo de revisão.'],
  model:'The proposed system may offer useful insights, but its legitimacy depends on meaningful consent rather than a lengthy notice that few people read. We recommend clear explanations before data collection, a practical opt-out process and periodic reviews of unintended impacts. Although these safeguards add operational complexity, they could reduce distrust and improve accountability. The organisation should assess whether each category of data is necessary before introducing the system.'
 },
 {id:'c1-mediation',level:'C1',title:'Medie um conflito profissional',genre:'Mensagem diplomática',min:240,max:380,
  situation:'Duas equipes discordam sobre uma mudança urgente: uma teme atrasos, a outra teme riscos de qualidade.',
  task:'Escreva uma proposta de mediação que represente fielmente as duas preocupações, reconheça incertezas e sugira uma decisão reversível.',
  plan:['Resuma a preocupação de cada equipe.','Identifique o objetivo compartilhado.','Distinga fatos de previsões.','Proponha um acordo com critérios de revisão.'],
  criteria:['Representei as duas posições com imparcialidade.','Usei linguagem diplomática e registro consistente.','Reconheci incertezas relevantes.','Ofereci um próximo passo concreto e revisável.'],
  model:'Both teams share an interest in delivering reliable work, although they interpret the immediate risks differently. One group is concerned about delays, whereas the other questions whether the revised process has been adequately tested. Rather than treating these positions as mutually exclusive, I suggest a limited pilot with agreed quality indicators and a clear review date. This approach would generate evidence while preserving the option to reconsider.'
 },
 {id:'c1-cover',level:'C1',title:'Carta de motivação',genre:'Candidatura a uma bolsa',min:160,max:240,
  situation:'Você quer uma bolsa para estudar um semestre numa universidade no exterior.',
  task:'Apresente-se, explique sua motivação, o que pode oferecer e por que esta universidade.',
  plan:['Apresentação e objetivo.','Motivação.','O que você oferece.','Por que esta universidade e encerramento.'],
  criteria:['Mantive um registro formal e pessoal ao mesmo tempo.','Dei razões concretas, não genéricas.','Conectei meu perfil ao programa.','Encerrei com segurança, sem exagero.'],
  model:'Dear Selection Committee, I am writing to apply for the exchange scholarship for the upcoming spring semester. I am a fourth-year architecture student with a particular interest in urban planning. Your university stands out to me for its partnership projects with local city councils, which would allow me to see planning decisions in practice. I can contribute my experience at a small design studio, where I worked on two public squares, as well as a genuine eagerness to collaborate. I would be grateful for the opportunity to discuss my application further. Sincerely, Lucas Silva'
 },
 {id:'c1-minutes',level:'C1',title:'Resumo de uma reunião',genre:'Ata para a equipe',min:150,max:230,
  situation:'Sua equipe discutiu como reduzir o tempo de espera dos clientes.',
  task:'Resuma o problema, as propostas, a decisão tomada e os próximos passos.',
  plan:['Contexto.','Propostas discutidas.','Decisão.','Próximos passos e responsáveis.'],
  criteria:['Fui objetivo e impessoal.','Distingui propostas de decisões.','Indiquei responsáveis e prazos.','Evitei detalhes irrelevantes.'],
  model:'Meeting summary, Monday, March 10. The team reviewed the rise in customer wait times, which now exceed twenty minutes on average. Two proposals were discussed: hiring an additional staff member, or introducing an online booking system. Given the budget constraints, it was agreed to pilot the booking system for one month before considering new hires. Next steps: Marta will set up the system by March 17, and Jorge will track wait times weekly and report back at the next meeting on April 14.'
 },
 {id:'c2-rhetoric',level:'C2',title:'Analise uma mensagem persuasiva',genre:'Análise retórica',min:280,max:450,
  situation:'Uma campanha hipotética afirma: “Só quem realmente se importa aceita esta mudança imediatamente”.',
  task:'Analise pressupostos, implicações e estratégias retóricas da frase; apresente uma reformulação mais responsável sem perder a força comunicativa.',
  plan:['Identifique o pressuposto implícito.','Analise os possíveis efeitos no público.','Considere uma interpretação alternativa.','Reformule preservando clareza e persuasão ética.'],
  criteria:['Distingo significado literal de implicaturas.','Explico mecanismos retóricos em contexto.','Considero leituras alternativas plausíveis.','Minha reformulação evita a falsa dicotomia original.'],
  model:'The statement presents immediate agreement as a test of moral commitment, thereby discouraging reasonable scrutiny. Its persuasive force comes less from evidence than from the threat of social exclusion. Some listeners may perceive urgency, while others may interpret the message as coercive. A more responsible formulation could invite prompt engagement without equating hesitation with indifference: “This decision matters; please review the evidence and help us choose a responsible way forward.”'
 },
 {id:'c2-synthesis',level:'C2',title:'Sintetize perspectivas incompatíveis',genre:'Síntese crítica',min:300,max:480,
  situation:'Três especialistas hipotéticos debatem políticas culturais: um prioriza acesso, outro preservação e outro autonomia das comunidades.',
  task:'Construa uma síntese que mostre tensões reais entre as três prioridades, distinga pontos de convergência e proponha um critério de decisão justificável.',
  plan:['Defina claramente cada perspectiva.','Identifique conflitos e convergências.','Avalie custos de opções diferentes.','Formule uma síntese com limites explícitos.'],
  criteria:['Integrei perspectivas sem reduzi-las a slogans.','Explicitei trade-offs e pressupostos distintos.','Evitei apresentar consenso inexistente.','Minha conclusão tem critérios e limites verificáveis.'],
  model:'A policy centred exclusively on access may undervalue preservation, yet a preservation-first approach can marginalise the communities whose traditions are being protected. Community autonomy introduces a further consideration: decisions made on behalf of a group are not necessarily decisions made with that group. A defensible framework should therefore combine accessible participation with safeguards for heritage and genuine local decision-making. Inevitably, the balance will vary according to context rather than follow a single universal formula.'
 },
 {id:'c2-essay',level:'C2',title:'Ensaio: a tecnologia nos aproxima?',genre:'Ensaio de opinião',min:200,max:300,
  situation:'Uma revista pede textos sobre a pergunta “a tecnologia nos aproxima ou nos isola?”.',
  task:'Defenda uma tese com nuance, considere o argumento contrário e conclua com uma ideia própria.',
  plan:['Tese matizada.','Argumento a favor.','Concessão ao lado oposto.','Conclusão própria.'],
  criteria:['Evitei uma resposta simplista.','Fiz uma concessão real ao argumento contrário.','Usei registro culto e preciso.','Terminei com uma ideia que não estava no início.'],
  model:'It would be naive to claim that technology simply isolates us. It allows us to sustain bonds that distance once severed, as countless emigrants would attest. Nevertheless, it is hard to deny that we have traded long conversations for quick messages, and that divided attention impoverishes the encounter itself. The question, then, is not the tool but the use we make of it. Technology brings us closer when we put it at the service of a relationship, and it isolates us when we let it stand in for one.'
 },
 {id:'c2-tribute',level:'C2',title:'Homenagem a uma professora',genre:'Texto de despedida',min:180,max:280,
  situation:'Uma professora muito querida está se aposentando.',
  task:'Escreva um texto que lembre uma cena concreta, diga o que ela deixou e termine com um agradecimento.',
  plan:['Uma lembrança concreta.','O que ela ensinou além da matéria.','O legado.','Agradecimento.'],
  criteria:['Abri com uma cena específica.','Evitei clichês e elogios vagos.','Mostrei o impacto com exemplos.','Encerrei com emoção contida.'],
  model:'I still remember our first class: she walked in without a textbook and asked what made us afraid of getting things wrong. For years she taught us grammar, yes, but above all she taught us to stop fearing the sound of our own voices. Many of us now work in other countries thanks to that patient insistence. Those of us lucky enough to have been her students know that no retirement can bring a class like hers to an end. Thank you, Ms. Carter.'
 }
];
export function getWritingTask(id){return writingTasks.find(t=>t.id===id)||null;}
export function writingKey(id,part){if(!getWritingTask(id)||!['draft','revision','reflection','checks'].includes(part))throw Error('Identificador de oficina inválido.');return `composition:${id}:${part}`;}
export function sanitizeWritingText(text){return String(text||'').slice(0,5500);}
export function wordTotal(text){return String(text||'').trim().match(/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu)?.length||0;}
export function writingSignals(task,text){if(!task||!getWritingTask(task.id))throw Error('Oficina inválida.');const content=sanitizeWritingText(text),words=wordTotal(content),paragraphs=content.trim()?content.trim().split(/\n\s*\n/).filter(Boolean).length:0;
 const wordsFromSentence=content.split(/[.!?]+/).filter(s=>s.trim().length>0).length;
 return {words,paragraphs,sentences:wordsFromSentence,lengthStatus:words<task.min?'short':words>task.max?'long':'within',guidance:[
 words<task.min?`Você tem ${words} palavras. Tente desenvolver os pontos do roteiro (faixa sugerida: ${task.min}–${task.max}).`:words>task.max?`Você tem ${words} palavras. Experimente eliminar repetições (faixa sugerida: ${task.min}–${task.max}).`:'Extensão compatível com a faixa sugerida; isso não indica qualidade linguística.',
 paragraphs<2&&task.level!=='A1'?'Considere separar introdução, desenvolvimento e conclusão em parágrafos.':'Reveja se a divisão em parágrafos ajuda o leitor.',
 'Confira os critérios de conteúdo manualmente: o sistema não verifica gramática, argumentos nem pronúncia.'
 ]};
}
export function getWritingChecks(raw){try{const result=JSON.parse(raw);return Array.from({length:4},(_,i)=>result?.[i]===true);}catch{return [false,false,false,false];}}
export function validateWritingTasks(){const ids=new Set();for(const t of writingTasks){if(ids.has(t.id)||!writingLevels.includes(t.level)||!t.title||!t.task||!t.situation||t.min>=t.max||t.plan.length!==4||t.criteria.length!==4||!t.model)throw Error(`Oficina inválida: ${t.id}`);ids.add(t.id);}return true;}
