// v0.33 · perguntas e orientações autorais. Áudio e transcrições de terceiros
// permanecem nos portais oficiais: o projeto só armazena metadados, URLs e atividades.
const rights={
 VOA:{url:'https://learningenglish.voanews.com/p/6861.html',text:'VOA: conteúdo integralmente produzido pela emissora é domínio público nos EUA, mas materiais de agências/terceiros podem ser protegidos. Apenas link externo; creditar a fonte.'},
 ABC:{url:'https://www.abc.net.au/education/house-rules/13590416',text:'ABC Education: visualização e compartilhamento de links para fins educacionais; não permite incorporar os vídeos no app. Áudio, vídeo e transcrições permanecem no portal original.'},
 BC:{url:'https://learnenglish.britishcouncil.org/terms-of-use-for-apps',text:'British Council: material protegido por copyright. Disponibilizamos exclusivamente link externo para estudo; não copiamos, hospedamos nem incorporamos conteúdo do provedor.'}
};
const makeQ=(prompt,correct,distractors,explanation,index)=>{
 const choices=[...distractors];choices.splice(index,0,correct);
 return {prompt,choices,correctIndex:index,explanation};
};
const entry=(id,level,title,creator,year,source,provider,region,objective,segment,questionData,prompts,ordinal)=>({
 id,type:'spoken',level,title,creator,year,source,rightsSource:rights[provider].url,rights:rights[provider].text,
 delivery:'external-link',transcriptSource:source,origin:region,segment,objective,
 questions:questionData.map((row,i)=>makeQ(...row,(ordinal+i)%4)),prompts
});
const q=(p,a,b,c,d,e)=>[p,a,[b,c,d],e];
export const everydayListening=Object.freeze([
 entry('voa-welcome','A1','Welcome! · conhecer uma pessoa','VOA Learning English',2019,'https://learningenglish.voanews.com/a/lets-learn-english-lesson-one/3111026.html','VOA','Estados Unidos',
 'Entender apresentações, correção de nomes e uma informação sobre moradia.',
 'Escute a seção “Conversation” (Anna e Pete) antes de consultar o texto; não é necessário assistir às explicações da aula inteira.',[
 q('Com quem Anna conversa?','Pete','Marsha','Sachi','Oscar','Pete se apresenta e confirma o nome de Anna.'),
 q('Por que Anna repete a apresentação?','Porque quer começar novamente de modo mais claro','Porque o vizinho não entendeu o nome dela da primeira vez','Porque entrou na casa errada','Porque precisa pagar uma conta','Anna pede para tentar novamente e diz seu nome de forma explícita.'),
 q('Como o nome Anna é soletrado?','Com duas letras N','Com apenas uma letra N','Com duas letras A no início','Sem a letra A','A correção menciona A-N-N-A.'),
 q('Que novidade é apresentada no fim do diálogo?','O novo apartamento de Anna','Uma festa de aniversário no apartamento','Uma festa de aniversário','Uma entrevista de emprego','A conversa termina com a chegada ao novo apartamento.')
 ],['Antes: antecipe quais fórmulas são usadas quando duas pessoas se conhecem.','Durante: anote o nome, a correção de soletração e o endereço mencionado.','Depois: grave ou escreva uma apresentação pessoal em quatro frases.'],0),
 entry('voa-rooms','A1','Where Are You? · cômodos da casa','VOA Learning English',2018,'https://learningenglish.voanews.com/a/lets-learn-english-lesson-5-where-are-you/3168971.html','VOA','Estados Unidos',
 'Compreender cômodos, localização de pessoas e funções de ambientes da casa.',
 'Ouça a seção “Conversation”, aproximadamente um minuto, com Anna e Marsha.',[
 q('Onde Marsha está no começo da história?','Na casa de uma amiga','No escritório de Pete','Em um ônibus','No cinema','A apresentação indica que Marsha está na casa de sua amiga.'),
 q('Qual cômodo é associado a cozinhar?','Kitchen','Bedroom','Bathroom','Garage','As personagens explicam que se cozinha na kitchen.'),
 q('Em qual cômodo Anna responde quando Marsha a procura?','Bathroom','Bedroom','Living room','Attic','Anna responde que está no banheiro.'),
 q('Qual atividade é associada à bedroom?','Dormir','Cozinhar','Tomar banho','Trabalhar no jardim','A fala final associa bedroom a sleep.')
 ],['Antes: liste quatro cômodos comuns de uma casa em inglês.','Durante: anote em qual cômodo cada personagem está.','Depois: descreva oralmente sua casa usando in, upstairs e downstairs.'],1),
 entry('abc-friends','A2','Everyday English · Making friends','ABC Education',2018,'https://www.abc.net.au/education/learn-english/everyday-english%3A-making-friends/9800236','ABC','Austrália',
 'Reconhecer cumprimentos, estratégias de apresentação e perguntas para conhecer outras pessoas.',
 'Assista à explicação de Jack e Sarah e ao diálogo entre Oscar e Ben, consultando a transcrição somente depois.',[
 q('Como os apresentadores interpretam “How you doing?” como cumprimento?','Como saudação social, não um pedido literal de detalhes','Como pergunta sincera sobre a saúde e os problemas da pessoa','Como convite obrigatório','Como pergunta sobre renda','Jack comenta que a fórmula costuma ser simplesmente uma saudação educada.'),
 q('Qual é uma maneira polida de pedir que repitam o nome?','Dizer que não entendeu o nome e pedir confirmação','Dizer o próprio nome de novo e mudar de assunto em seguida','Inventar um apelido imediatamente','Exigir que a pessoa mostre documento','O material recomenda reconhecer educadamente que não se ouviu o nome.'),
 q('De onde Ben diz ter vindo?','Do norte da Inglaterra','Do Canadá','Da Califórnia','Do sul da Inglaterra','Ben explica que se mudou do norte da Inglaterra.'),
 q('O que Oscar estuda?','Biologia marinha','Engenharia mecânica','Direito','Medicina','Na conversa, Oscar revela que estuda marine biology.')
 ],['Antes: escreva duas saudações formais e duas informais.','Durante: identifique quando o interlocutor pede para repetir uma informação.','Depois: encene uma apresentação entre dois colegas de países diferentes.'],2),
 entry('bc-change-plans','A2','Changing plans · remarcando um encontro','British Council LearnEnglish',2019,'https://learnenglish.britishcouncil.org/free-resources/listening/a2/changing-plans','BC','British Council (publicador)',
 'Compreender pedidos de desculpa, mudança de compromisso e alternativas propostas.',
 'Ouça o diálogo completo entre Francesco e Sachi na página oficial.',[
 q('Que evento havia sido planejado para sexta-feira?','Uma peça de teatro','Uma viagem de avião','Uma reunião escolar','Um jogo de futebol','Sachi planejava comprar ingressos para a peça.'),
 q('Por que Francesco não pode ir na data combinada?','Tem um concerto com sua banda','Vai fazer uma prova na universidade','Está mudando de país','Vai fazer uma prova','Francesco admite que esqueceu um concerto já marcado.'),
 q('O que explica a irritação de Sachi?','Ele já havia mudado outros planos anteriormente','Ela não quer mais ir ao teatro com ele de jeito nenhum','Ela esqueceu a data','Ela não conhece Francesco','Sachi relembra que ele alterou os compromissos em outras ocasiões.'),
 q('Que alternativa Francesco propõe?','Jantar antes do concerto e ir ao teatro na semana seguinte','Ir ao teatro na mesma noite, depois do concerto da banda','Substituir a peça por uma viagem','Ir ao cinema naquela mesma tarde','Ele sugere jantar antes do concerto e ver a peça na próxima sexta.')
 ],['Antes: recorde três maneiras educadas de remarcar um compromisso.','Durante: liste o problema e a solução que o interlocutor tenta negociar.','Depois: escreva uma mensagem curta alterando um encontro e apresentando alternativa.'],3),
 entry('abc-international-students','B1','Learning Australian English · relatos de estudantes','ABC Education',2016,'https://www.abc.net.au/education/learn-english/international-students-learning-australian-english/7928758','ABC','Austrália · vozes internacionais',
 'Entender experiências reais com diferenças de pronúncia, gírias e adaptação linguística.',
 'Ouça os relatos de Shoaib, Joanne e Zaki; há falantes de diferentes origens, não um único sotaque uniforme.',[
 q('Qual dificuldade Shoaib destaca ao chegar à Austrália?','Gírias e formas locais de falar','A ausência de bibliotecas','A falta de cursos de matemática','A proibição de falar inglês','Ele contrasta o inglês estudado com o uso de gírias em regiões australianas.'),
 q('De onde é Joanne Naki?','Papua-Nova Guiné','Canadá','Austrália, perto de Sydney','Irlanda','A reportagem identifica Joanne como estudante de Papua-Nova Guiné.'),
 q('Qual variedade de inglês Zaki estudara mais antes de viajar?','Inglês americano','Inglês irlandês','Inglês neozelandês','Inglês sul-africano','Zaki diz que seu inglês básico fora mais influenciado pelo americano.'),
 q('O que Zaki relata sobre a compreensão após alguns minutos?','Vai se acostumando ao jeito de falar do interlocutor','Esquece completamente o inglês','Continua sem entender, mesmo depois de vários minutos de conversa','O sotaque da pessoa muda para espanhol','Ele observa que precisa de algum tempo para se ajustar à variedade que ouve.')
 ],['Antes: registre duas dificuldades de compreender pessoas de regiões diferentes.','Durante: identifique uma dificuldade específica de cada estudante.','Depois: compare os depoimentos sem afirmar que algum sotaque é superior.'],4),
 entry('bc-customer-call','B1','A phone call from a customer · negociação','British Council LearnEnglish',2019,'https://learnenglish.britishcouncil.org/free-resources/listening/b1/phone-call-customer','BC','British Council (publicador)',
 'Identificar problema de pagamento, negociação educada e decisão final em ligação profissional.',
 'Ouça a conversa entre Andrea e Junko sem ler primeiro a transcrição disponível na mesma página.',[
 q('Por que Andrea liga para Junko?','Para pedir prorrogação do prazo de pagamento','Para comunicar defeito do transporte','Para cancelar um pedido já entregue e pedir reembolso','Para pedir a contratação de um funcionário','Andrea menciona a fatura e os prazos de pagamento.'),
 q('Qual prazo usual aparece na conversa?','30 dias','10 dias','7 dias','90 dias','O prazo regular discutido é de trinta dias.'),
 q('Para qual prazo Andrea pede extensão?','60 dias','15 dias','120 dias','24 horas','Ela solicita sessenta dias devido ao fluxo de caixa.'),
 q('Como termina a negociação?','Junko considera uma exceção e solicita a formalização por e-mail','Andrea recebe uma multa imediata','Junko recusa a exceção e mantém o prazo original de pagamento','Ambas desistem do novo pedido','A conversa termina com a exceção e a confirmação por e-mail.')
 ],['Antes: preveja expressões para formular um pedido delicado ao telefone.','Durante: anote os dois prazos e o motivo do pedido.','Depois: escreva um e-mail profissional confirmando o acordo, sem copiar a transcrição.'],5),
 entry('abc-aussie-accent','B2','Understanding the Aussie accent and slang','ABC Education',2017,'https://www.abc.net.au/education/learn-english/learn-english%3A-understanding-the-aussie-accent-and-slang/8940242','ABC','Austrália',
 'Reconhecer orientações sobre ligação de palavras, /r/ final e diferenças de linguagem informal.',
 'Consulte o segmento com Amy Coutts sobre os sons /r/, ligação vocálica e gírias australianas.',[
 q('Como a entrevista classifica, em geral, o inglês australiano quanto ao /r/?','Não rótico: o /r/ final frequentemente não é pronunciado','Rótico idêntico a todas as variedades americanas','Rótico: o /r/ final é sempre pronunciado com força','Uma variedade sem vogais','Amy descreve o padrão não rótico e explica quando o /r/ pode reaparecer por ligação.'),
 q('Em que situação o /r/ pode ser ouvido ligando duas palavras?','Quando a palavra seguinte começa por som vocálico','Antes de qualquer pausa longa','Apenas em palavras francesas','Antes de qualquer consoante, no meio da frase','A explicação exemplifica ligação como em brother and sister.'),
 q('O que significa a saudação local “How you going?” nesse contexto?','Como vai você?','Aonde vai o ônibus?','Quanto custa a viagem?','Qual sua velocidade?','A matéria apresenta a expressão como uma maneira informal de cumprimentar.'),
 q('Qual recomendação de Amy ajuda a compreender melhor a variedade australiana?','Expor-se repetidamente a falantes, rádio e programas locais','Evitar ouvir falantes australianos','Estudar a ortografia australiana e evitar ouvir gírias locais','Memorizar uma única voz de síntese','Amy enfatiza a exposição frequente às variedades ouvidas.')
 ],['Antes: anote diferenças que você percebe entre variantes de inglês.','Durante: identifique exemplos de r não pronunciado e r de ligação.','Depois: explique por que uma variante diferente não é um erro de pronúncia.'],6),
 entry('bc-office-party','B2','Office party planning · problema logístico','British Council LearnEnglish',2019,'https://learnenglish.britishcouncil.org/free-resources/listening/b2/office-party-planning','BC','British Council (publicador)',
 'Seguir restrições orçamentárias e soluções negociadas em conversa profissional.',
 'Ouça a ligação entre Ayako e Sam desde o pedido do piano até a proposta de substituição.',[
 q('Qual instrumento Ayako queria inicialmente para a festa?','Um piano de cauda pequeno','Uma guitarra elétrica','Um órgão de igreja','Um piano vertical pequeno','O pedido inicial era por um baby grand piano.'),
 q('Qual era a dificuldade logística principal?','O piano não passava pela porta de entrada','O instrumento estava desafinado','Ninguém sabia tocar','O instrumento estava desafinado e não havia tempo para afinar','Sam relata que a largura do piano impede a passagem pela porta.'),
 q('Qual era o aumento de orçamento tolerável segundo Ayako?','Cerca de 10%','Cerca de 50%','Cerca de 100%','Nenhum gasto adicional','Ayako admite aumentar o orçamento em aproximadamente dez por cento.'),
 q('Que solução alternativa Sam oferece ao final?','Um piano vertical que cabe pela entrada','Cancelar a festa imediatamente','Alugar outro piano de cauda, um pouco menor','Transportar o piano por helicóptero','Sam apresenta a opção de um upright piano que cabe pela porta.')
 ],['Antes: preveja vocabulário de custos, dimensões e logística.','Durante: compare os limites financeiros e as soluções propostas.','Depois: faça um resumo de reunião apresentando a solução e a justificativa.'],7)
,
 // Extensão C1: materiais com áudio e transcrição na origem, sem arquivo de terceiros no ZIP.
 entry('bc-project-meeting','C1','A project management meeting · prioridades e negociação','British Council LearnEnglish',2019,'https://learnenglish.britishcouncil.org/free-resources/listening/c1/project-management-meeting','BC','British Council (publicador)',
 'Inferir responsabilidades, impasses e soluções em discussão de projeto.',
 'Escute a reunião completa entre John, Akiko, Matteo e Barbara, sem ler primeiro a transcrição da fonte.',[
 q('Por que John não assume o questionário da pesquisa?','Ele precisa focar gestão, prazos, relatórios e orçamento','Ele não conhece o cliente','Ele não conhece o cliente e prefere cuidar dos desenhos novos','Ele se recusa a trabalhar com Akiko','John explica a divisão de responsabilidades acordada com sua gestora.'),
 q('Quem aceita liderar o questionário?','Akiko','Barbara','Matteo','Kate','Akiko confirma que pode assumir a tarefa após John mencionar sua formação em marketing.'),
 q('Qual é o principal obstáculo apresentado por Matteo?','Suas metas do trabalho regular deixam pouco tempo para o projeto','O software da pesquisa não funciona e os clientes não aprovaram','O software da pesquisa não funciona','Não há aprovação dos clientes','Matteo diz que está sobrecarregado e precisa cumprir metas de sua função.'),
 q('Qual solução o grupo aceita para liberar Matteo?','Barbara ajudará temporariamente em suas atividades regulares','A equipe abandonará os novos desenhos','John assumirá o questionário da pesquisa no lugar de Matteo','John transferirá a reunião para o ano seguinte','Barbara oferece apoio no trabalho habitual de Matteo para que ele conclua os desenhos até o fim do mês.')
 ],['Antes: identifique expressões para definir papéis, prioridades e prazos.','Durante: construa uma tabela autoral de responsabilidade, restrição e solução para cada participante.','Depois: em inglês, redija uma ata breve que diferencie compromisso confirmado de proposta ainda em negociação.'],0),
 entry('bc-two-books','C1','An interview about two books · perspectivas do narrador','British Council LearnEnglish',2019,'https://learnenglish.britishcouncil.org/free-resources/listening/c1/interview-about-two-books','BC','British Council (publicador)',
 'Comparar interpretação literária, ponto de vista e argumentos divergentes.',
 'Ouça o debate com a escritora Helen Slade e a crítica Anna Kimura sobre dois romances de famílias problemáticas.',[
 q('Quais vozes narrativas aparecem em Her Mother’s Daughter, segundo a entrevista?','As da mãe e da criança','Apenas a de um investigador','Somente a do marido','Um narrador neutro em terceira pessoa','Helen explica que a narrativa alterna a perspectiva da mãe com a da filha.'),
 q('Por que Helen considera o tratamento dado à criança particularmente chocante?','Porque a própria criança relata os fatos, suscitando empatia','Porque o romance não revela nada sobre a mãe','Porque o livro foi escrito só como cartas','Porque a mãe narra os fatos e tenta justificar o que fez com a criança','Helen atribui o impacto à voz da criança e à reação protetora do público.'),
 q('Como a história de We Need to Talk About Kevin é apresentada na conversa?','Por cartas da mãe ao marido','Por depoimentos de professores','Por diários da irmã','Por entrevistas policiais sem narrador','Anna descreve uma narrativa epistolar escrita da perspectiva materna.'),
 q('Qual dúvida interpretativa o apresentador levanta sobre Kevin?','Se o comportamento da mãe contribuiu para o desenvolvimento do filho','Se o filho já nasceu violento, sem nenhuma influência da família ou da mãe','Se o marido escreveu o romance','Se a irmã narra todos os capítulos','O apresentador questiona a leitura de que Kevin veio simplesmente de um lar feliz.')
 ],['Antes: diferencie narrador, ponto de vista e confiabilidade.','Durante: identifique que argumentos são observações do romance e quais são opiniões dos entrevistados.','Depois: escreva um parágrafo comparativo em inglês, com uma leitura alternativa e uma ressalva.'],1),
 entry('bc-introverts','C1','Introverts – redressing the balance · argumentação','British Council LearnEnglish',2019,'https://learnenglish.britishcouncil.org/free-resources/listening/c1/introverts-redressing-balance','BC','British Council (publicador)',
 'Identificar tese, exemplos, generalizações e propostas de uma palestra argumentativa.',
 'Ouça a palestra inteira e trate suas afirmações como argumentos da pessoa palestrante, não como fatos científicos certificados pelo app.',[
 q('Que suposição sobre liderança a palestra procura questionar?','Que líderes eficazes precisem ser sempre extrovertidos','Que líderes não possam escrever','Que trabalho individual seja obrigatório','Que pessoas introvertidas não queiram nunca assumir cargos de liderança','A palestra contrasta o estereótipo do líder expansivo com outros modos de liderar.'),
 q('Como a palestrante descreve muitos ambientes escolares e profissionais?','Privilegiam atividades coletivas e interação contínua','Garantem salas individuais a todos','Valorizam o silêncio e o trabalho individual na maior parte do tempo','Avaliam apenas criatividade solitária','A fala critica a preferência institucional por colaboração constante e espaços abertos.'),
 q('Qual capacidade a palestra atribui a momentos de trabalho individual?','Reflexão e desenvolvimento independente de ideias','Memorização automática de qualquer conteúdo','Eliminação de discordância entre colegas','Eliminação de discordância entre colegas de trabalho e de escola','O argumento destaca a utilidade de períodos de contemplação e produção sem interrupção.'),
 q('Qual mudança prática a palestrante propõe ao final?','Alternar colaboração com oportunidades de trabalho individual','Substituir todo o trabalho em grupo por tarefas individuais em silêncio','Substituir todas as reuniões por exames','Exigir que todos adotem a mesma personalidade','A proposta é criar oportunidades para modos distintos de aprender e produzir.')
 ],['Antes: escreva em inglês a hipótese sobre a tese central, sem confundi-la com evidência.','Durante: separe exemplos, generalizações e recomendações apresentadas.','Depois: formule uma objeção fundamentada, respeitando diferenças individuais e evitando diagnósticos.'],2),
 entry('bc-tech-addiction','C1','Tech addiction · distinguir dados e retórica','British Council LearnEnglish',2019,'https://learnenglish.britishcouncil.org/free-resources/listening/c1/tech-addiction','BC','British Council (publicador)',
 'Distinguir definição, exemplo, evidência alegada e sugestão comportamental em programa de rádio.',
 'Escute o programa completo sobre uso de smartphones. As estatísticas citadas são alegações do áudio de 2019, não orientação médica atual.',[
 q('Como o programa define dependência em termos gerais?','Repetir uma atividade apesar de consequências prejudiciais','Usar um aparelho por alguns minutos','Usar um aparelho por muitas horas por dia, todos os dias','Preferir notícias digitais a jornais','O programa associa dependência a repetição apesar dos prejuízos.'),
 q('Que iniciativa relacionada à tecnologia o programa menciona?','Center for Humane Technology','Uma companhia aérea europeia','Um banco internacional','Um serviço postal','O programa menciona a organização criada por antigos trabalhadores do setor tecnológico.'),
 q('Qual aspecto da relação entre pais e bebês é discutido pela convidada?','A importância de interações responsivas e contato visual','A necessidade de telas em todos os berços','O uso de telas para acalmar os bebês e ajudar os pais cansados','A aprendizagem de matemática por aplicativos','A convidada comenta interações responsivas e o risco de distração dos cuidadores.'),
 q('Que ajuste do telefone é sugerido para reduzir seu apelo visual?','Mudar a tela para tons de cinza','Aumentar todas as notificações','Elevar o brilho ao máximo','Usar apenas papel de parede animado','A entrevistada propõe escala de cinza e também desligar notificações.')
 ],['Antes: diferencie relato pessoal, estatística, hipótese causal e recomendação.','Durante: registre cada alegação separadamente, sem tratá-la como consenso científico.','Depois: em inglês, contraste uma proposta do áudio com limitações de suas evidências e com práticas digitais atuais.'],3),
 entry('bc-trip-catchup','C1','Catching up after a trip · conversa social extensa','British Council LearnEnglish',2019,'https://learnenglish.britishcouncil.org/free-resources/listening/c1/catching-after-trip','BC','British Council (publicador)',
 'Seguir digressões, reações e mudanças de assunto em diálogo sobre viagem.',
 'Ouça a conversa completa entre Dave e Jean sobre Toronto, uma hospedagem, o clima e familiares.',[
 q('Por que Dave se preocupou inicialmente com a hospedagem?','Lera relatos negativos sobre apartamentos alugados','O tio cancelara a viagem','A reserva fora feita em Paris','O tio cancelara a viagem e não havia outra hospedagem','Dave tinha receio após ler experiências problemáticas com aluguéis de temporada.'),
 q('O que ele descobre após procurar o endereço incorreto?','Que o apartamento ficava no edifício ao lado e era excelente','Que viajara para a cidade errada','Que não existia reserva','Que o apartamento ficava longe do centro e era bem pior do que esperava','Ele conta que estava no prédio errado e depois elogia o apartamento verdadeiro.'),
 q('O que é PATH, mencionado na conversa?','Uma rede subterrânea com lojas, serviços e circulação','Um aeroporto regional','Um aeroporto regional fora da cidade','Um parque nacional','Dave explica que PATH conecta estabelecimentos em passagens subterrâneas em Toronto.'),
 q('Qual aspecto do inverno recebe destaque adicional à temperatura medida?','A sensação térmica provocada pelo vento','O horário de abertura de museus','A quantidade de neve nas ruas do centro','A quantidade de árvores no centro','O interlocutor explica como o vento torna o frio percebido mais intenso.')
 ],['Antes: preveja como duas pessoas retomam contato e mudam de assunto.','Durante: trace a ordem dos temas e identifique ao menos duas reações espontâneas de Jean.','Depois: recontar em inglês o episódio sem inventar fatos; compare preocupação inicial e experiência final.'],4)

]);
