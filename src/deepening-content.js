// Aulas autorais de aprofundamento: estímulos das provas são inéditos e não aparecem no treino.
// Cada bloco traz leitura, diálogo, vocabulário aplicado, teoria e tarefa escrita orientada.
const Q=(prompt,answer,wrong1,wrong2)=>({prompt,answer,choices:[answer,wrong1,wrong2]});
const D=(speaker,text)=>({speaker,text});
const blocks=[
{
 id:'u65',title:'Avaliar evidências numa entrevista',
 concept:'Uma entrevista pode misturar resultados medidos, experiências e hipóteses.',
 rule:'Procure quem está fazendo cada afirmação e qual é o grau de certeza. “We observed” indica uma observação; “we suspect” apresenta uma hipótese; “we proved” exigiria evidências mais fortes. Um entrevistador responsável pede exemplos, método e limitações.',
 example:['The figures suggest a trend, but they do not establish its cause.','Os números sugerem uma tendência, mas não estabelecem sua causa.'],
 mistake:'Não transforme a opinião de uma fonte em fato comprovado quando estiver resumindo uma entrevista.',
 task:'Escreva um resumo de 90 a 130 palavras sobre uma entrevista fictícia. Separe dois fatos relatados, uma opinião da pessoa entrevistada e uma pergunta que você faria para verificar as conclusões.',
 passage:'A community journalist interviewed the director of a local food bank. Donations rose in September, while requests for assistance increased even faster. The director thought rising rent might explain some of the demand but admitted the charity had not asked clients why they needed help. The journalist reported the figures separately from the director’s interpretation.',
 read:[Q('Qual informação foi diretamente medida?','As doações aumentaram, mas os pedidos cresceram ainda mais.','O aluguel foi a única causa dos pedidos.','Todos os clientes responderam a uma pesquisa.'),Q('Qual é a principal limitação da explicação do diretor?','Não há dados coletados sobre o motivo dos pedidos.','As doações de setembro foram menores do que as do ano anterior.','A instituição parou de receber doações.')],
 turns:[D('Host','Have your new opening hours reduced waiting times?'),D('Director','We have received fewer complaints, but we have not measured waiting times.'),D('Host','Then we should not describe the change as a proven reduction.')],
 dialogue:[Q('O que o diretor sabe com segurança?','O número de reclamações diminuiu.','O tempo de espera caiu pela metade.','Não houve mudança nos horários.'),Q('Por que a apresentadora reformula a conclusão?','Faltam medições diretas do tempo de espera.','Ela pretende cancelar a entrevista.','O tempo de espera aumentou depois do novo horário.')],
 examPassage:'An interviewer asked a museum curator whether a new audio guide had improved visitor learning. The curator said feedback forms were more positive this month, but the museum had not tested what people remembered. The interviewer noted that satisfaction and learning were distinct outcomes and should not be presented as equivalent.',
 examRead:[Q('O que as fichas de avaliação indicam?','Maior satisfação declarada dos visitantes.','Maior memória comprovada dos conteúdos.','Diminuição obrigatória do tempo de visita.'),Q('Qual afirmação excederia as evidências?','O guia comprovadamente aumentou a aprendizagem.','As avaliações ficaram mais positivas.','Ainda faltam testes de retenção.')],
 examTurns:[D('Reporter','Did the campaign cause the rise in registrations?'),D('Coordinator','Registrations rose, but we launched several changes at once.'),D('Reporter','So the campaign is a possible factor, not an established sole cause.')],
 examDialogue:[Q('Qual é a ressalva da coordenação?','Várias mudanças ocorreram simultaneamente.','As inscrições caíram depois da campanha.','Não houve campanha.'),Q('Que resumo preserva a incerteza?','A campanha pode ter contribuído para o aumento.','A campanha causou sozinha todo o aumento.','O aumento não aconteceu.')]
},
{
 id:'u69',title:'Projeto B1: defender uma proposta',
 concept:'Uma proposta convincente conecta problema, solução, custo, evidências e pedido final.',
 rule:'Use frases de organização como “The main issue is…”, “One practical option would be…” e “This would require…”. Antecipe uma objeção legítima e explique como testar a solução. Diferencie sugestões de decisões já aprovadas.',
 example:['I propose a short trial before we make a permanent decision.','Proponho um teste curto antes de tomarmos uma decisão definitiva.'],
 mistake:'Evite apresentar uma ideia como aprovada apenas porque ela recebeu apoio durante a discussão.',
 task:'Redija uma proposta de 120 a 160 palavras para melhorar um serviço da sua comunidade. Inclua problema, solução, limite de recursos, uma objeção possível e pedido de decisão.',
 passage:'Students at a language centre wanted longer library hours. Some used the library after work, but staff could not cover every evening. A student committee suggested opening late on two days for one month. The plan included a volunteer survey and a check of actual attendance before any permanent expansion.',
 read:[Q('Por que a proposta usa apenas dois dias?','Para testar a demanda respeitando as limitações de pessoal.','Porque a biblioteca não possui livros.','Porque todos os estudantes estudam à tarde.'),Q('Qual medida ajudaria a decidir depois do teste?','A frequência real de usuários.','O número de cartazes impressos.','A cor das paredes.')],
 turns:[D('Student','Could we extend opening hours every evening?'),D('Librarian','We cannot staff five evenings, but two might be possible.'),D('Student','Then let us trial two evenings and review attendance.')],
 dialogue:[Q('Que concessão faz a estudante?','Aceita começar com dois dias de teste.','Insiste em cinco dias sem recursos.','Abandona qualquer proposta.'),Q('Qual será o próximo passo?','Avaliar a participação depois do período de teste.','Abrir a biblioteca todas as noites a partir da semana que vem.','Comprar mobiliário antes de consultar alguém.')],
 examPassage:'A tenants’ group requested a secure bicycle space in an apartment building. The manager raised concerns about fire exits and installation costs. Rather than demand immediate construction, the group offered to compare two designs, collect price estimates and consult the safety officer. A decision would follow the consultation.',
 examRead:[Q('Que informação a associação pretende obter?','Orçamentos e parecer de segurança.','Resultados de uma prova de idiomas.','Lista dos clientes de uma loja.'),Q('Por que a obra não começa imediatamente?','Ainda precisam avaliar custos e segurança.','O grupo desistiu das bicicletas.','A instalação já terminou.')],
 examTurns:[D('Chair','The new recycling bins would be useful, but where should they go?'),D('Resident','We could compare two accessible locations this week.'),D('Chair','Please bring both options to the next meeting.')],
 examDialogue:[Q('O que foi solicitado ao morador?','Apresentar duas opções de localização.','Comprar todas as lixeiras imediatamente.','Encerrar a próxima reunião.'),Q('Qual aspecto da proposta ainda está aberto?','A localização dos recipientes.','A existência da reunião.','A utilidade potencial das lixeiras.')]
},
{
 id:'u70',title:'Parágrafos e contra-argumentos B2',
 concept:'Em B2, a progressão do argumento importa tanto quanto as palavras de ligação.',
 rule:'Um parágrafo argumentativo apresenta tese, evidência, possível objeção e resposta. Conectores como “nevertheless” e “therefore” não são intercambiáveis: o primeiro introduz contraste; o segundo, consequência. Certifique-se de que a conclusão segue das premissas.',
 example:['The service is convenient; nevertheless, access remains unequal.','O serviço é conveniente; ainda assim, o acesso continua desigual.'],
 mistake:'Uma expressão sofisticada não corrige uma relação lógica incoerente entre duas ideias.',
 task:'Escreva 160 a 210 palavras avaliando os benefícios e limites do ensino remoto. Use uma objeção real, duas evidências específicas e uma conclusão proporcional aos dados.',
 passage:'A university offered recorded lectures to help students review difficult material. Surveys suggested that many appreciated the flexibility. However, some students without a quiet place to study reported falling behind. The academic team therefore recommended keeping recordings while also extending access to campus study rooms. Their recommendation balanced flexibility and unequal learning conditions.',
 read:[Q('Qual solução responde às duas experiências descritas?','Manter gravações e ampliar espaços presenciais de estudo.','Eliminar todas as aulas gravadas.','Substituir todas as aulas gravadas por encontros presenciais à noite.'),Q('Que relação lógica estabelece “therefore” nesse texto?','Apresenta uma recomendação decorrente das evidências.','Introduz uma causa anterior à pesquisa.','Apresenta uma objeção às evidências reunidas pela pesquisa.')],
 turns:[D('Analyst','The trial increased participation.'),D('Reviewer','Nevertheless, the survey excluded people without internet.'),D('Analyst','I will qualify the conclusion and explain the sampling limit.')],
 dialogue:[Q('O que o revisor contesta?','A representatividade do levantamento.','A existência de participantes.','A necessidade de escrever o relatório.'),Q('Como o analista deverá revisar o texto?','Explicar o limite da amostra.','Afirmar que todo o público participou.','Eliminar as evidências de participação.')],
 examPassage:'A city introduced digital appointments for its public offices. Waiting-room queues became shorter, but older residents reported difficulty using the booking portal. The evaluation recommended retaining the online system while offering telephone assistance. It did not claim that the digital service worked equally well for everyone.',
 examRead:[Q('Que recomendação decorre da avaliação?','Manter a via digital com apoio telefônico.','Eliminar o atendimento por telefone.','Exigir que todos usem exclusivamente o portal.'),Q('Qual interpretação seria excessiva?','O serviço eletrônico atende todos de modo igualmente eficaz.','As filas presenciais diminuíram.','Alguns moradores relataram dificuldade.')],
 examTurns:[D('Writer','Online consultations attracted more responses.'),D('Editor','Even so, the most affected neighbourhood had few participants.'),D('Writer','I should distinguish total participation from balanced representation.')],
 examDialogue:[Q('Que problema o editor identifica?','A participação foi desigualmente distribuída.','Não houve resposta alguma.','O texto não contém dados.'),Q('Qual revisão é mais adequada?','Separar volume total e representatividade.','Concluir que todos os bairros participaram igualmente.','Omitir os bairros com baixa adesão.')]
},
{
 id:'u75',title:'Projeto B2: avaliar trade-offs',
 concept:'Uma escolha pública pode ter ganhos gerais e efeitos diferentes para grupos distintos.',
 rule:'Compare alternativas com critérios explícitos: custo, viabilidade, justiça distributiva e efeitos inesperados. Use “on balance”, “subject to”, “whereas” e “provided that” para sinalizar condições. Um bom texto não apaga incertezas para parecer decisivo.',
 example:['On balance, the pilot is worth extending, provided that access is monitored.','Considerando o conjunto, vale ampliar o piloto, desde que o acesso seja monitorado.'],
 mistake:'Não use “on balance” para justificar uma conclusão sem antes apresentar os custos e benefícios relevantes.',
 task:'Prepare um parecer de 180 a 230 palavras comparando duas formas de reduzir o trânsito. Discuta quem ganha, quem pode perder, duas incertezas e uma recomendação condicional.',
 passage:'A hospital piloted online follow-up appointments for stable patients. Many saved travel time, but others struggled with internet access or needed physical examination. The review recommended remote consultations for suitable cases and in-person options whenever clinical needs required them. The committee emphasised choice rather than a single compulsory method.',
 read:[Q('Qual critério limita a consulta remota?','A adequação clínica e as necessidades do paciente.','A vontade de abolir hospitais.','O número de computadores no bairro vizinho.'),Q('Que valor fundamenta a recomendação?','Manter opções conforme necessidades diferentes.','Reduzir custos, mesmo que alguns pacientes percam o atendimento presencial.','Substituir todas as avaliações presenciais.')],
 turns:[D('Planner','The electric shuttle reduced emissions on the route.'),D('Resident','But the last service still leaves before my shift ends.'),D('Planner','Then our evaluation needs to include the timetable and not emissions alone.')],
 dialogue:[Q('Qual benefício medido é mencionado?','Redução das emissões na rota.','Fim de todos os atrasos.','Aumento de salários dos passageiros.'),Q('Que indicador adicional deve entrar no estudo?','Compatibilidade dos horários com a demanda.','O número de passageiros em cada parada.','O número de reclamações sobre o conforto dos assentos.')],
 examPassage:'A school trialled reusable lunch boxes to reduce packaging. Waste declined, while cleaning staff reported more work at the end of the day. The principal proposed measuring cleaning time and exploring a shared washing station before deciding whether to continue. The pilot results were promising but incomplete.',
 examRead:[Q('Que custo indireto precisa ser medido?','Tempo adicional de limpeza.','Preço dos uniformes escolares.','Número de ônibus da região.'),Q('Por que a decisão foi adiada?','O teste não esclareceu ainda todas as consequências.','O programa não reduziu resíduo algum.','A escola não tem alunos.')],
 examTurns:[D('Researcher','The new lane improved journey times on average.'),D('Advocate','How did it affect people who cannot cycle?'),D('Researcher','We should analyse accessibility separately before scaling up.')],
 examDialogue:[Q('Qual preocupação levanta a representante?','O efeito sobre quem não pode usar bicicleta.','A necessidade de cancelar toda pesquisa.','O nome comercial das bicicletas.'),Q('Que passo é proposto antes de expandir?','Analisar a acessibilidade de modo específico.','Ignorar grupos não ciclistas.','Adotar a faixa em toda cidade imediatamente.')]
},
{
 id:'u76',title:'Ênfase, pressuposição e controle do tom',
 concept:'Ênfase sintática não deve ser confundida com força probatória.',
 rule:'Estruturas como “Only after…” e “Little did they know…” dirigem a atenção do leitor. Pergunte o que de fato foi afirmado, o que é pressuposto e o que o autor convida a inferir. Uma inversão bem usada melhora o estilo; não adiciona evidência.',
 example:['Only after the audit did the discrepancy become visible.','Só depois da auditoria a divergência ficou visível.'],
 mistake:'Evite inferir que a auditoria provocou a divergência apenas porque foi o momento em que ela apareceu.',
 task:'Escreva dois parágrafos de 170 a 220 palavras. No primeiro, use uma inversão para enfatizar uma descoberta; no segundo, reformule o texto de modo neutro e explique a diferença de efeito retórico.',
 passage:'An editorial opened with “Rarely has a local policy attracted such attention.” The next paragraph clarified that the claim referred to the number of public comments received that month, not to the policy’s effectiveness. The writer then summarised unresolved budget questions. The introduction created urgency without resolving those questions.',
 read:[Q('A que evidência a palavra “rarely” se refere?','Ao volume incomum de comentários recebidos.','À eficácia comprovada da política.','À inexistência de críticas orçamentárias.'),Q('Qual é a função principal da abertura?','Criar destaque para o interesse público.','Demonstrar automaticamente sucesso financeiro.','Cancelar o debate sobre orçamento.')],
 turns:[D('Writer','Not until the second survey did we detect the pattern.'),D('Editor','That tells me when you detected it, not when it started.'),D('Writer','I will make that limitation explicit.')],
 dialogue:[Q('Que distinção faz a editora?','Descoberta do padrão versus início do fenômeno.','Tradução do texto versus data da edição.','Opinião da autora versus dados coletados pela equipe de pesquisa.'),Q('O que a autora fará?','Explicitar o limite temporal da conclusão.','Afirmar que a pesquisa causou o fenômeno.','Afirmar que o fenômeno começou quando a pesquisa o descobriu.')],
 examPassage:'The report said, “Only when independent reviewers checked the totals did the accounting error come to light.” It did not say that the reviewers caused the error. Later, the report stated that the error could have accumulated over several months, although its precise origin remained uncertain.',
 examRead:[Q('Qual evento tornou o erro conhecido?','A revisão independente dos totais.','A publicação do relatório anterior.','A mudança de direção da empresa.'),Q('Qual inferência NÃO é justificada?','A revisão independente criou o erro.','A origem exata é incerta.','O erro pode ter se acumulado por meses.')],
 examTurns:[D('Lecturer','Seldom do we encounter such a clear exception.'),D('Student','Does that mean the exception proves the rule?'),D('Lecturer','No. Rarity is not evidence of a general rule.')],
 examDialogue:[Q('O que a fala inicial enfatiza?','A raridade do caso observado.','Uma prova formal da regra.','A inexistência de exceções.'),Q('Que ressalva faz o professor?','Ser raro não comprova uma regra geral.','Toda exceção confirma qualquer regra.','Exceções não podem ser observadas.')]
},
{
 id:'u79',title:'Síntese com divergências metodológicas',
 concept:'Duas fontes podem aparentar contradição quando medem coisas diferentes.',
 rule:'Antes de sintetizar, identifique população, período, variável e método. Faça referência a cada fonte de modo transparente. A síntese pode concluir que a questão permanece aberta; isso é mais rigoroso do que forçar concordância.',
 example:['The reports appear inconsistent because they measure different outcomes.','Os relatórios parecem inconsistentes porque medem resultados diferentes.'],
 mistake:'Não some percentuais provenientes de amostras distintas como se representassem um mesmo grupo.',
 task:'Redija uma síntese crítica de 190 a 250 palavras comparando dois relatórios imaginários sobre mobilidade. Descreva métodos, resultados, um ponto de convergência, uma divergência e a investigação necessária.',
 passage:'One study surveyed commuters about satisfaction with a new tram service; another measured journey times using GPS data. Satisfaction increased, but average travel time was almost unchanged. Both results may be accurate because comfort, reliability and journey duration are different features. The researchers recommended a follow-up study instead of labelling one of the reports incorrect.',
 read:[Q('Por que os estudos podem estar ambos corretos?','Satisfação e tempo de viagem são medidas diferentes.','Ambos mediram apenas o preço dos bilhetes.','Um deles não fez pesquisa.'),Q('Qual medida adicional seria pertinente?','A confiabilidade percebida do serviço.','O preço médio dos bilhetes nos últimos dez anos.','O peso do relatório impresso.')],
 turns:[D('Analyst','Survey respondents feel safer at night.'),D('Colleague','Crime reports for the same period have not changed.'),D('Analyst','Perceived safety and reported incidents are not identical measures.')],
 dialogue:[Q('Que contraste aparece?','Sensação de segurança versus registros de incidentes.','Dia da semana versus idioma falado.','Dois relatórios que medem exatamente a mesma variável.'),Q('Como lidar com os resultados?','Explicitar o que cada indicador mede.','Declarar que um deles deve ser falso.','Somar as duas porcentagens.')],
 examPassage:'A school’s questionnaire found that learners felt more confident speaking English after a course. A separate assessment showed modest improvement in vocabulary tests. The first instrument measured self-reported confidence; the second sampled specific knowledge. Neither alone established how well learners could sustain a spontaneous conversation.',
 examRead:[Q('O que mediu o questionário?','Confiança relatada pelos próprios estudantes.','Desempenho em conversação espontânea observada.','Número de palavras de um dicionário.'),Q('Qual lacuna permanece?','A avaliação de conversas espontâneas reais.','A existência de alunos matriculados.','A aplicação de questionários.')],
 examTurns:[D('Scientist','The air sensors show lower particle levels.'),D('Researcher','Residents nevertheless report similar levels of discomfort.'),D('Scientist','We should examine exposure and perception without merging the measures.')],
 examDialogue:[Q('Que resultados são comparados?','Poluição medida e desconforto percebido.','Temperatura medida e custo de transporte.','A opinião de dois observadores sobre uma pintura.'),Q('Qual síntese é a mais rigorosa?','Tratar indicadores distintos separadamente e investigar a relação.','Presumir que apenas o sensor importa.','Afirmar que desconforto é idêntico à concentração de partículas.')]
},
{
 id:'u84',title:'Ambiguidade, pressupostos e retificação',
 concept:'A linguagem permite esconder pressupostos por meio de enquadramento e escolha lexical.',
 rule:'Perguntas com pressuposição (“When did you stop…?”) podem incluir uma afirmação não provada. Examine o que o enunciado assume e se essa suposição foi estabelecida. Para responder, muitas vezes é necessário corrigir a premissa antes de fornecer detalhes.',
 example:['The question assumes a decision that has not yet been made.','A pergunta pressupõe uma decisão que ainda não foi tomada.'],
 mistake:'Responder apenas ao formato da pergunta pode fazer parecer que você aceita uma premissa falsa.',
 task:'Escreva um comentário crítico de 190 a 250 palavras sobre uma pergunta tendenciosa inventada. Identifique a pressuposição, reformule a pergunta com neutralidade e explique o possível efeito no público.',
 passage:'During a press conference, a reporter asked, “Why has the council abandoned its promise to restore the theatre?” The councillor replied that no restoration promise had been approved, although a feasibility study was underway. The original wording implicitly treated a disputed commitment as an established fact. Another reporter reframed the question to ask what decisions had actually been made.',
 read:[Q('Qual premissa problemática aparece na pergunta inicial?','Que existia uma promessa formal já abandonada.','Que foi iniciado um estudo de viabilidade.','Que houve uma coletiva de imprensa.'),Q('Como a segunda pergunta melhora o debate?','Pergunta por decisões verificáveis sem assumir compromisso anterior.','Confirma automaticamente a acusação.','Substitui informações públicas por rumores.')],
 turns:[D('Interviewer','When did your team decide to ignore residents?'),D('Official','We have not decided to ignore them. We invited written responses last week.'),D('Interviewer','Then let me ask how you will incorporate that feedback.')],
 dialogue:[Q('Que pressuposição a autoridade rejeita?','Que a equipe decidiu ignorar os moradores.','Que houve consulta por escrito.','Que foi feita uma pergunta.'),Q('Que mudança ocorre na entrevista?','Uma acusação presumida vira pergunta sobre procedimento.','A conversa termina sem esclarecimento.','A autoridade admite a acusação.')],
 examPassage:'A headline claimed, “The agency finally admits its transport scheme failed.” The accompanying report described a review identifying uneven outcomes, but the agency had not declared the scheme a complete failure. The adverb “finally” suggested a prior refusal to acknowledge something that the report did not establish.',
 examRead:[Q('Qual efeito implícito de “finally”?','Sugere uma recusa anterior em reconhecer um fato.','Mostra uma data exata de publicação.','Indica o nome de um funcionário.'),Q('Qual formulação seria mais defensável?','A revisão apontou resultados desiguais no programa.','A agência confessou fracasso total.','O projeto não teve resultado algum.')],
 examTurns:[D('Host','Why did the scientists conceal the results?'),D('Guest','There is no evidence of concealment. The results are still being checked.'),D('Host','Then I should ask when the review will be finished.')],
 examDialogue:[Q('Que premissa foi contestada?','Que os cientistas ocultaram resultados.','Que existe revisão em andamento.','Que uma apresentadora fez pergunta.'),Q('Qual é a reformulação mais neutra?','Quando a revisão dos resultados será concluída?','Por que os cientistas mentiram repetidamente?','Que prova existe de uma ocultação já confirmada?')]
},
{
 id:'u87',title:'Portfólio final: argumentar e revisar',
 concept:'Um portfólio avançado evidencia escolhas, revisões e consciência dos próprios limites.',
 rule:'A revisão em C2 vai além de corrigir erros: examina audiência, registro, inferência, evidência e alternativas interpretativas. Anexe versão inicial, revisão e justificativa de cada mudança. Uma autoavaliação honesta não substitui uma avaliação externa.',
 example:['I revised the claim to reflect the uncertainty in the available evidence.','Revisei a afirmação para refletir a incerteza das evidências disponíveis.'],
 mistake:'Não confunda variedade de palavras com precisão de argumento; vocabulário sofisticado pode obscurecer um raciocínio insuficiente.',
 task:'Produza 240 a 320 palavras defendendo uma política cultural. Registre um contra-argumento forte, responda com evidências proporcionais e descreva três mudanças que faria após receber críticas. Salve uma reflexão sobre suas limitações.',
 passage:'For her final portfolio, an advanced learner rewrote a position paper on urban housing. Her first draft argued that every neighbourhood would benefit equally from a proposed transport line. After comparing maps and residents’ interviews, she acknowledged that access would vary. She kept her recommendation but added conditions and a proposal to monitor unequal outcomes. Her reflection documented why she changed the claim.',
 read:[Q('Que mudança melhora o argumento final?','A inclusão de condições e efeitos distributivos.','A inclusão de mais depoimentos favoráveis ao projeto.','A afirmação de benefício idêntico para todos.'),Q('Por que registrar a revisão no portfólio?','Para tornar explícito o raciocínio e suas limitações.','Para mostrar ao avaliador que a primeira versão já estava correta.','Para substituir totalmente a versão final.')],
 turns:[D('Assessor','Your opening is memorable, but the evidence supports only a limited claim.'),D('Learner','I can narrow the conclusion and explain why.'),D('Assessor','Good. Precision matters more than dramatic wording.')],
 dialogue:[Q('Que problema aponta o avaliador?','A conclusão é mais ampla do que a evidência sustenta.','A introdução não chama atenção.','Falta pontuação em todas as frases.'),Q('Como a estudante reage adequadamente?','Propõe restringir a conclusão e justificar a revisão.','Defende a conclusão original e acrescenta mais exemplos para sustentá-la.','Recusa qualquer alteração.')],
 examPassage:'A language learner submitted a policy brief with a clear thesis and varied vocabulary. Yet the brief treated a survey of one small town as proof of a nationwide trend. A reviewer advised narrowing the scope, comparing additional sources and explaining the sampling limit. The learner revised the final section rather than inventing stronger evidence.',
 examRead:[Q('Qual fragilidade metodológica aparece no texto?','Generalizar de uma pequena localidade para todo o país.','Usar um vocabulário variado.','Apresentar uma tese clara.'),Q('Que resposta à crítica é adequada?','Limitar a conclusão e reconhecer a amostra.','Inventar dados nacionais favoráveis.','Apagar as referências sobre a cidade.')],
 examTurns:[D('Candidate','The feedback said my tone was too categorical.'),D('Mentor','What did you change?'),D('Candidate','I distinguished robust findings from tentative interpretations.')],
 examDialogue:[Q('Qual aspecto do texto foi corrigido?','O grau de certeza das afirmações.','O idioma em que a entrevista ocorreu.','A quantidade de páginas da capa.'),Q('Qual estratégia a candidata descreve?','Separar resultados sólidos de interpretações provisórias.','Tratar hipóteses como fatos comprovados.','Excluir todas as conclusões.')]
}
];
const additionalExamples={
 u65:[{source:'We need more evidence before drawing a conclusion.',target:'Precisamos de mais evidências antes de tirar uma conclusão.'},{source:'The director suggested a possible explanation.',target:'O diretor sugeriu uma explicação possível.'}],
 u69:[{source:'One practical option would be a short trial.',target:'Uma opção prática seria um teste curto.'},{source:'This proposal would require additional resources.',target:'Esta proposta exigiria recursos adicionais.'}],
 u70:[{source:'The plan is promising; nevertheless, it has risks.',target:'O plano é promissor; no entanto, apresenta riscos.'},{source:'The evidence is limited; therefore, we should be cautious.',target:'A evidência é limitada; portanto, devemos ter cautela.'}],
 u75:[{source:'The policy could help commuters, provided that it is accessible.',target:'A política poderia ajudar os passageiros, desde que seja acessível.'},{source:'On balance, the benefits outweigh the costs.',target:'Considerando o conjunto, os benefícios superam os custos.'}],
 u76:[{source:'I would hesitate to describe this as a success.',target:'Eu hesitaria em descrever isso como um sucesso.'},{source:'What remains unclear is the effect on small communities.',target:'O que continua incerto é o efeito sobre comunidades pequenas.'}],
 u79:[{source:'The studies disagree partly because they use different methods.',target:'Os estudos divergem em parte porque usam métodos diferentes.'},{source:'These findings are compatible, but their scope differs.',target:'Esses resultados são compatíveis, mas seu alcance é diferente.'}],
 u84:[{source:'That statement assumes the evidence is complete.',target:'Essa afirmação pressupõe que as evidências estão completas.'},{source:'Let me clarify what I meant by that phrase.',target:'Deixe-me esclarecer o que quis dizer com essa expressão.'}],
 u87:[{source:'The conclusion should reflect the strength of the evidence.',target:'A conclusão deve refletir a força das evidências.'},{source:'I revised the argument to address the main objection.',target:'Revisei o argumento para responder à principal objeção.'}]
};
function objective(bank,id,lessonId,type,stimulus){return bank.map((q,i)=>({id:`depth-${id}-${lessonId}-${type}-${i+1}`,lessonId,type,prompt:q.prompt,choices:q.choices,answer:q.answer,tip:type==='read'?'Releia o trecho e procure a evidência que sustenta a conclusão.':'Ouça novamente e diferencie o que foi afirmado do que foi inferido.',...(type==='read'?{passage:stimulus}:{turns:stimulus})}));}
// Princípios errados, mas plausíveis, sobre o tema de cada unidade.
const PRINCIPLE_WRONG={
 u65:['Numa entrevista, tudo o que a pessoa diz com segurança vale como resultado medido.','Se a entrevistada cita uma experiência pessoal, a hipótese dela já está comprovada.'],
 u69:['Uma proposta convincente lista o maior número possível de vantagens, sem falar de custos.','Uma proposta convincente pede uma decisão logo no início e deixa as evidências para depois, se perguntarem.'],
 u70:['Em B2, basta usar muitas palavras de ligação para que o argumento avance.','Um bom parágrafo de B2 evita contra-argumentos para não enfraquecer a tese.'],
 u75:['Uma escolha pública que traz ganhos gerais é boa para todos os grupos do mesmo jeito.','Quando há um trade-off, a opção mais barata é sempre a mais justa.'],
 u76:['Uma frase com ênfase sintática prova mais do que a mesma ideia dita de forma neutra.','Pressupostos só aparecem em perguntas, nunca em afirmações.'],
 u79:['Quando duas fontes discordam, uma delas está necessariamente errada.','Na síntese, vale a fonte com a amostra maior e as outras podem ser descartadas.'],
 u84:['A escolha de palavras não muda o sentido se os fatos citados forem os mesmos.','Retificar uma afirmação ambígua é admitir que tudo o que foi dito estava falso.'],
 u87:['Um portfólio avançado mostra só a versão final, sem as revisões que levaram até ela.','Um portfólio avançado esconde os próprios limites para parecer mais convincente.']
};
export function applyDeepening(units){const map=new Map(blocks.map(b=>[b.id,b]));return units.map(unit=>{const b=map.get(unit.id);if(!b)return unit;
 const lessonId=`depth-${unit.id}`;
 const read=objective(b.read,unit.id,lessonId,'read',b.passage),dialogue=objective(b.dialogue,unit.id,lessonId,'dialogue',b.turns);
 const lesson={id:lessonId,title:b.title,description:'Interpretação, discurso e produção contextualizada',goal:b.concept,theory:{concept:b.concept,rule:b.rule,examples:[{source:b.example[0],target:b.example[1]},...(additionalExamples[b.id]||[])],mistake:b.mistake,practice:b.task},exercises:[
 {...read[0]}, {...dialogue[0]}, {...read[1]}, {...dialogue[1]},
 {id:`${lessonId}-choice`,type:'choice',prompt:`Qual princípio orienta a unidade: ${b.title}?`,choices:[b.concept,...(PRINCIPLE_WRONG[b.id]||['A resposta mais extensa é necessariamente correta.','Qualquer hipótese é uma evidência comprovada.'])],answer:b.concept,tip:b.rule},
 {id:`${lessonId}-type`,type:'type',prompt:`Digite exatamente esta frase em inglês: “${b.example[1]}”`,answer:b.example[0],tip:b.rule},
 {id:`${lessonId}-speak`,type:'speak',prompt:'Leia o exemplo em inglês em voz alta e compare com a voz do dispositivo.',answer:b.example[0],tip:'A transcrição verifica palavras reconhecidas, não pronúncia nem fluência.'}
 ]};
 const examRead=objective(b.examRead,unit.id,lessonId,'read',b.examPassage).map((q,i)=>({...q,id:`depth-exam-${unit.id}-r${i+1}`}));
 const examDialogue=objective(b.examDialogue,unit.id,lessonId,'dialogue',b.examTurns).map((q,i)=>({...q,id:`depth-exam-${unit.id}-d${i+1}`}));
 const existing=unit.independentAssessment;
 if(!existing?.placement||!existing?.skip)throw Error(`Banco original ausente: ${unit.id}`);
 return {...unit,lessons:[...unit.lessons,lesson],independentAssessment:{placement:[...existing.placement,examRead[0],examDialogue[0]],skip:[...existing.skip,...examRead,...examDialogue]}};
 });}
export const enrichedUnitIds=blocks.map(b=>b.id);
