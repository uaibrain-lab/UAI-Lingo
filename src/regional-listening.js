// v0.35 · questões, orientações e metadados autorais sobre gravações oficiais ABC.
// Não armazenamos áudio, legendas, transcrições nem imagens dos provedores.
const rights='ABC Education: áudio/vídeo e transcrição disponíveis na página oficial para consulta. Os direitos sobre as gravações permanecem com os titulares; apenas links e materiais autorais são distribuídos.';
const rightsSource='https://www.abc.net.au/education/house-rules/13590416';
const q=(prompt,correct,distractors,explanation)=>({prompt,correct,distractors,explanation});
function entry({id,level,title,year,source,origin,speakers,mode,duration,broadcastYear,objective,segment,questions,prompts,notice=''}){
 return {id,type:'spoken',level,title,creator:'ABC Education',year,source,rightsSource,rights,
  delivery:'external-link',transcriptSource:source,origin,speakerContext:speakers,speechMode:mode,
  duration,broadcastYear,contentNote:notice,objective,segment,prompts,
  questions:questions.map(({prompt,correct,distractors,explanation},i)=>{
   // Uma resposta de cada posição por material: distribuição exata sem repetição do gabarito.
   const correctIndex=i;
   const choices=[...distractors];choices.splice(correctIndex,0,correct);
   return {prompt,choices,correctIndex,explanation};
  })};
}
export const regionalListening=Object.freeze([
 entry({
  id:'abc-sydney-voxpop',level:'C1',title:'Vox pop · O que é um “bom sotaque”?',year:2022,
  source:'https://www.abc.net.au/education/voice-of-the-people-the-aussie-accent-whaddya-reckon-mate-video/13745956',
  origin:'Austrália · Sydney (entrevistas de rua)',speakers:'Entrevistador e diferentes transeuntes em Kings Cross, Sydney; não há identidade ou nacionalidade confirmada para todos.',mode:'street-interviews',duration:'4:17',broadcastYear:1961,
  objective:'Distinguir opiniões discordantes, hesitações, humor e preconceitos linguísticos em respostas espontâneas de rua.',
  segment:'Vídeo integral de 4min17s, com perguntas feitas a transeuntes sobre a maneira de falar dos australianos. Entrevistas de arquivo de 1961; consulte a transcrição no mesmo endereço após a primeira escuta.',
  questions:[
   q('Qual pergunta o repórter repete aos transeuntes?','Se o sotaque australiano é considerado ruim',['Se australianos deveriam aprender francês','Se as lojas da cidade estão abertas','Se os australianos falam mais rápido que os ingleses'],'O repórter pede juízos sobre a qualidade percebida do sotaque australiano.'),
   q('Como a primeira entrevistada concilia crítica e apreço pela fala local?','Ela menciona descuido na fala sem classificá-la como um sotaque ruim',['Ela condena toda variação regional','Ela elogia sem reservas a fala local e diz que não há nenhum descuido','Ela evita completamente falar sobre o assunto'],'A entrevistada diferencia um julgamento de articulação de uma condenação do sotaque.'),
   q('O que uma entrevistada relata sobre a percepção do próprio sotaque?','Pessoas diferentes a identificaram como mais inglesa ou mais australiana',['Ela recebeu o mesmo diagnóstico de todos','Ela nasceu no Canadá e nunca foi à Austrália','Todos sempre a identificaram como australiana, sem nenhuma dúvida'],'Seu relato evidencia como as percepções de sotaque podem variar conforme o ouvinte.'),
   q('Qual traço das respostas revela desacordo e não um consenso uniforme?','Algumas pessoas defendem a fala local enquanto outras a criticam',['Todos concordam que só existe um sotaque no país','Todos concordam que o sotaque australiano é ruim e deveria mudar','Todos rejeitam a possibilidade de variação individual'],'A sequência preserva avaliações positivas, críticas e respostas ambivalentes.')
  ],
  prompts:['Antes: defina “accent” e “prestige” sem assumir que exista um sotaque inerentemente superior.','Durante: registre duas opiniões opostas e uma hesitação ou correção espontânea; diferencie observação e preconceito.','Depois: explique, em inglês, por que entrevistar poucas pessoas não permite generalizar o comportamento de uma população.']
 }),
 entry({
  id:'abc-perth-student-interview',level:'C1',title:'End Game · Coragem para intervir na escola',year:2026,
  source:'https://www.abc.net.au/education/end-game-racism-at-school/106106820',
  origin:'Austrália · Perth (conversa escolar)',speakers:'Tony Armstrong conversa com estudantes de Wesley College, Perth; a origem ou variedade linguística individual não é inferida.',mode:'guided-interview',duration:'2:12',broadcastYear:2025,
  notice:'Tema sensível: racismo e discriminação em ambiente escolar. A página da ABC traz aviso de adequação etária.',
  objective:'Compreender hesitações, argumentos e soluções sugeridas em uma entrevista com estudantes, distinguindo intenção e comportamento.',
  segment:'Vídeo completo de 2min12s, transmitido originalmente em 2025, com perguntas de Tony Armstrong e respostas de estudantes. Há transcrição oficial na página, acessível após escutar.',
  questions:[
   q('Que dificuldade os alunos descrevem mesmo quando acreditam que deveriam agir?','Sentem insegurança ou não sabem como intervir',['Recusam toda conversa sobre o assunto','Acham que o problema não é grave o bastante para agir','Dizem que só adultos podem participar'],'Os estudantes relatam medo, vergonha e desconhecimento de estratégias concretas.'),
   q('O que um dos alunos propõe aprender?','Formas adequadas de se posicionar quando algo acontece',['Uma técnica para evitar todas as conversas','Uma forma de avisar os professores sem precisar falar com ninguém','Um método para ignorar o que testemunha'],'Ele pede orientação prática sobre como reagir, e não apenas incentivo abstrato.'),
   q('Que influência externa é mencionada pelos estudantes?','Pessoas públicas ou atletas dando exemplos',['Somente autoridades de outros países','Somente os pais e os professores de cada escola','A substituição de aulas por provas'],'Um estudante sugere que ver pessoas conhecidas se posicionando poderia dar coragem.'),
   q('Que diferença Tony Armstrong destaca na conclusão?','Saber o que é correto não garante coragem ou habilidade para agir',['Ser bem informado elimina todos os obstáculos','Os estudantes sabem o que fazer, mas acham que não é responsabilidade deles','Os estudantes têm respostas idênticas sem hesitação'],'Tony distingue conhecimento do comportamento efetivo em uma situação difícil.')
  ],
  prompts:['Antes: considere como medo, pressão do grupo e falta de estratégias podem afetar uma reação durante uma conversa.','Durante: identifique uma hesitação, uma solução proposta e a síntese final do entrevistador; não imite nem repita falas ofensivas.','Depois: formule em inglês uma intervenção respeitosa e explique por que a evidência da conversa é limitada a este grupo de estudantes.']
 }),
 entry({
  id:'abc-mount-gambier-identity',level:'C1',title:'Heywire · Imigração, identidade e linguagem',year:2022,
  source:'https://www.abc.net.au/education/heywire-this-isnt-english-its-australian-english/13933940',
  origin:'Austrália · South Australia (relato pessoal)',speakers:'Mara Zeissig, apresentada pela ABC como participante de Mount Gambier, South Australia; relata migração da Argentina.',mode:'prepared-story',duration:'3:21',broadcastYear:null,
  objective:'Interpretar uma narrativa pessoal de mudança cultural, inferências emocionais e expressões coloquiais regionais.',
  segment:'Relato pessoal preparado de 3min21s, narrado por Mara Zeissig e acompanhado por efeitos sonoros. Não classificar como entrevista espontânea; ouvir o áudio completo antes da transcrição oficial.',
  questions:[
   q('Em que cidade Mara nasceu antes de mudar para a Austrália?','Buenos Aires',['Madri','Melbourne','Sydney'],'A narradora identifica Buenos Aires, na Argentina, como sua cidade natal.'),
   q('Que mudança de ambiente a narradora descreve ao chegar à Austrália?','De uma cidade grande para uma propriedade rural perto de Mount Gambier',['De uma fazenda para o centro de Londres','De uma praia para uma metrópole canadense','De uma fazenda na Argentina para o centro de Sydney'],'A família se estabelece em uma propriedade leiteira próxima de Mount Gambier.'),
   q('Por que expressões locais se tornaram um obstáculo?','Ela conhecia algum inglês, mas não compreendia várias expressões coloquiais australianas',['Ela não sabia nada de inglês e só falava espanhol com a família na fazenda','As conversas ocorriam apenas em espanhol','O idioma era ensinado exclusivamente por escrito'],'A narrativa contrasta conhecer inglês básico com compreender gírias e convenções locais.'),
   q('Que evolução encerra o depoimento?','Ela constrói amizades e passa a ver a nova região como lar',['Ela decide abandonar o idioma inglês','Ela diz que nunca encontrou colegas','Ela conclui que a mudança não trouxe experiências relevantes'],'A narradora relata adaptação progressiva, vínculos e pertencimento.')
  ],
  prompts:['Antes: antecipe expressões que podem ser difíceis mesmo para quem já compreende inglês escolar.','Durante: acompanhe as mudanças de cenário e o contraste entre entendimento literal e pertencimento cultural.','Depois: explique em inglês o papel das expressões locais na experiência de migração, evitando afirmar que há um único sotaque australiano.']
 }),
 entry({
  id:'abc-townsville-bilingual',level:'C2',title:'Heywire · Bilinguismo e pertencimento',year:2022,
  source:'https://www.abc.net.au/education/heywire-asian-and-australian-its-easy-to-be-me/13934042',
  origin:'Austrália · Queensland (relato pessoal)',speakers:'Michael Lam, identificado no áudio como morador de Townsville, Queensland; relata experiências com inglês e vietnamita.',mode:'prepared-story',duration:'3:06',broadcastYear:null,
  objective:'Examinar humor, referências culturais e negociação de identidade em uma narrativa bilíngue autoral.',
  segment:'Relato pessoal preparado de 3min06s, narrado por Michael Lam, com referências à música pop e experiências familiares. A indicação C2 é uma proposta de análise crítica avançada, não uma certificação da complexidade do áudio.',
  questions:[
   q('Que referência musical ajuda Michael a iniciar seu relato?','O sucesso “Wannabe”, das Spice Girls, em 1996',['Uma ópera composta no século XIX','Um festival de jazz no Canadá','Um festival de música pop na Austrália em 1996'],'Ele usa um lançamento musical de 1996 como paralelo humorístico ao próprio nascimento.'),
   q('Qual cidade Michael menciona como seu lugar de nascimento e vida?','Townsville',['Canberra','Darwin','Melbourne, no sul'],'Ele afirma viver na cidade em que nasceu: Townsville, Queensland.'),
   q('Qual papel ele desempenha ao encontrar outras pessoas com sua mãe?','Serve de intérprete para ela em algumas interações',['Recusa usar qualquer língua além do inglês','Ensina alemão para a comunidade','Ensina alemão à mãe para que ela fale com os vizinhos'],'Michael explica que sua mãe compreende mais inglês do que fala e que ele às vezes a ajuda com a interpretação.'),
   q('Qual mensagem orienta a conclusão do relato?','Seu senso de pertencimento é fortalecido por família, amigos e comunidade',['É impossível participar de duas culturas','Todo migrante precisa apagar a língua de casa','É preciso escolher uma única cultura para se sentir em casa na Austrália'],'Ele valoriza os laços pessoais e as duas referências culturais sem apresentá-las como excludentes.')
  ],
  prompts:['Antes: reflita sobre identidade bilíngue sem equiparar idioma de família a nacionalidade ou sotaque.','Durante: separe fatos autobiográficos, metáforas humorísticas e julgamento de valor expresso pelo narrador.','Depois: escreva em inglês um contraponto fundamentado: duas identidades culturais precisam competir entre si? Cite ideias sem copiar a transcrição.']
 })
]);
