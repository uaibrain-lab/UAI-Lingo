// Oral comprehension modules built from the introductions/first interview sections of verified NASA episodes.
// No NASA audio, transcript, images or third-party songs are bundled; use the official source links.
// Questions, feedback and tasks are original. NASA audio/video usually lacks US copyright, but may contain third-party works.
const nasaRights='Podcast disponibilizado pela NASA; conteúdo da agência geralmente não é protegido por copyright nos EUA, com exceções para música, imagens ou participações de terceiros. Escutar no site oficial; não copiar ou redistribuir o áudio ou a transcrição sem conferir cada elemento e a legislação local.';
const rightsSource='https://www.nasa.gov/nasa-brand-center/images-and-media/';
const q=(prompt,choices,correctIndex,explanation)=>({prompt,choices,correctIndex,explanation});
const episode=(id,level,title,creator,year,source,objective,segment,questions,prompts)=>({
 id,type:'spoken',level,title,creator,year,source,rightsSource,rights:nasaRights,delivery:'external-link',
 transcriptSource:source,segment,objective,
 // Rotate options by item to avoid a predictable answer position; stable across sessions/versions.
 questions:questions.map((item,i)=>{const shift=(id.length+i-item.correctIndex+4)%4;return {...item,choices:[...item.choices.slice(4-shift),...item.choices.slice(0,4-shift)],correctIndex:(item.correctIndex+shift)%4};}),
 prompts
});
export const nasaListening=Object.freeze([
 episode('nasa-earth-amazon','B1','Only on Earth · Amazon rainforest',"NASA's Curious Universe",2020,
 'https://www.nasa.gov/podcasts/curious-universe/only-on-earth/',
 'Ouvir um cientista descrever uma floresta e identificar como observação sensorial se conecta à pesquisa sobre o planeta.',
 'Escute a abertura com Doug Morton e o começo da apresentação de Padi Boyd. A gravação contém música e sons ambientes.',[
 q('Qual ambiente Doug Morton descreve no início?', ['Uma floresta amazônica','Um deserto polar visto do espaço','Um laboratório lunar','Uma estação espacial'],0,'A abertura descreve uma floresta perto do rio Tapajós, na Amazônia brasileira.'),
 q('Para que serve a torre mencionada por Morton?', ['Observar a floresta de diferentes alturas','Medir a temperatura da floresta a partir de um satélite','Controlar o lançamento de foguetes','Substituir um satélite meteorológico'],0,'Ele descreve subir até a copa das árvores para observar a floresta.'),
 q('Que sons naturais ajudam a ambientar a abertura?', ['Aves e insetos','Turbinas de avião','Sinos de igreja','Máquinas de fábrica'],0,'A transcrição oficial registra sons de pássaros e insetos da floresta.'),
 q('Qual é o tema geral apresentado pela anfitriã?', ['Como a NASA estuda a Terra','Como construir uma base em Júpiter','Como treinar pilotos comerciais','Como fabricar veículos elétricos'],0,'Padi Boyd apresenta a observação de nosso próprio planeta como foco do episódio.')
 ],[
 'Antes: escreva três palavras que espera ouvir sobre uma floresta tropical.',
 'Durante: diferencie sons ambientes, fala do cientista e apresentação da anfitriã.',
 'Depois: resuma em inglês por que a pesquisa da Terra também pertence ao trabalho da NASA.'
 ]),
 episode('nasa-crew-seven','B1','Crew-7 · Four space agencies','NASA · Houston We Have a Podcast',2023,
 'https://www.nasa.gov/podcasts/houston-we-have-a-podcast/ep-301-crew-7/',
 'Identificar participantes, responsabilidades e colaboração internacional em uma entrevista de equipe.',
 'Comece pela apresentação de Gary Jordan e pela introdução de Jasmin Moghbeli; ouça além da vinheta para responder.',[
 q('Quantas agências espaciais diferentes compõem a Crew-7 descrita pelo anfitrião?', ['Quatro ou cinco','Três','Quatro','Cinco'],2,'O episódio destaca NASA, ESA, JAXA e Roscosmos.'),
 q('Qual destino da missão é mencionado?', ['Estação Espacial Internacional','Superfície de Vênus','Estação no polo sul','Superfície da Lua, numa missão de pouso'],0,'A entrevista apresenta a equipe de rotação para a ISS.'),
 q('Quem era a comandante apresentada primeiro?', ['Jasmin Moghbeli','Christina Koch','Nancy Bansbach','Christina Koch, da NASA'],0,'Gary Jordan apresenta Jasmin Moghbeli como comandante da missão.'),
 q('Qual contraste ajuda a entender o tema central do episódio?', ['Diferentes trajetórias pessoais em uma missão comum','Tripulação treinada para quatro estações diferentes','Disputa entre quatro agências pelo mesmo posto','Viagem exclusivamente turística'],0,'O episódio relaciona histórias individuais, treinamento e cooperação em uma missão conjunta.')
 ],[
 'Antes: tente nomear duas agências espaciais internacionais.',
 'Durante: anote o nome da comandante e duas responsabilidades mencionadas.',
 'Depois: explique em inglês uma vantagem e um desafio da colaboração internacional.'
 ]),
 episode('nasa-crew-health','B2','Mission Control · Crew Health Consoles','NASA · Houston We Have a Podcast',2025,
 'https://www.nasa.gov/podcasts/houston-we-have-a-podcast/mission-control-crew-health-consoles/',
 'Distinguir funções profissionais sobrepostas e resumir evidências de colaboração em cuidados de saúde no espaço.',
 'Ouça a apresentação das três posições de controle e as primeiras falas de Will, Nancy e Brendan.',[
 q('Quais três funções são apresentadas no episódio?', ['Flight Surgeon, BME e ETHOS','Piloto, comandante e navegador','Astrônomo, geólogo e botânico','Jornalista, tradutor e fotógrafo'],0,'A anfitriã apresenta médico de voo, engenheiro biomédico e sistemas ambientais/térmicos.'),
 q('Qual função monitora equipamentos de exercício e hardware médico?', ['BME','Tradutor de bordo','Astronauta visitante','Equipe de relações públicas'],0,'Nancy descreve a responsabilidade da engenharia biomédica por esses equipamentos.'),
 q('Qual é uma responsabilidade do ETHOS?', ['Manter ar, água e temperatura adequados','Escolher os alimentos do refeitório terrestre','Redigir contratos comerciais','Definir o roteiro das entrevistas'],0,'Brendan explica o trabalho com sistemas ambientais e de controle térmico.'),
 q('Por que a cooperação entre essas equipes é essencial?', ['Saúde da tripulação depende também de hardware e ambiente habitável','Cada equipe cuida da saúde da tripulação sozinha, sem depender das outras','Cada equipe trabalha sem contato com as demais','É necessário evitar contato entre engenharia e medicina'],0,'O médico, a engenharia biomédica e a operação ambiental descrevem tarefas complementares.')
 ],[
 'Antes: diferencie a palavra health de safety no contexto espacial.',
 'Durante: anote uma responsabilidade específica de cada profissional.',
 'Depois: redija em inglês uma explicação para leigos sobre a colaboração entre medicina e engenharia.'
 ]),
 episode('nasa-control-director','B2','Mission Control · Eye of the Storm','NASA · Houston We Have a Podcast',2025,
 'https://www.nasa.gov/podcasts/houston-we-have-a-podcast/mission-control-eye-of-the-storm/',
 'Identificar quem toma decisões, quem comunica instruções e como o trabalho coletivo é condensado em mensagens claras.',
 'Ouça a introdução de Leah Cheshier e a primeira resposta de Amy Dill.',[
 q('Qual função lidera a tomada de decisões operacionais em tempo real?', ['Flight Director','Diretor de museu','Editor da transcrição','Fotógrafo oficial'],0,'A anfitriã explica o papel de liderança do Flight Director.'),
 q('O que significa CAPCOM no episódio?', ['Capsule Communicator','Cargo Purchase Committee','Central Audio Program','Canadian Aerospace Company'],0,'CAPCOM é o comunicador com a tripulação.'),
 q('Como Amy Dill descreve uma parte central de seu trabalho?', ['Ser a voz de ligação entre equipe de solo e tripulação','Pilotar pessoalmente toda missão','Projetar motores de foguete e revisar o plano de voo da missão','Escrever todas as perguntas do programa'],0,'Ela descreve a função de comunicação e representação da perspectiva da tripulação.'),
 q('Qual é uma inferência bem sustentada sobre comunicação nesse ambiente?', ['A mensagem final precisa integrar contribuições de várias equipes','Cada controlador deve transmitir instruções diferentes ao mesmo tempo','A tripulação não recebe informações do solo','A comunicação depende apenas de tecnologia, sem coordenação humana'],0,'O episódio distingue a coordenação coletiva e o canal unificado de contato com os astronautas.')
 ],[
 'Antes: preveja responsabilidades de um líder operacional e de um comunicador.',
 'Durante: anote quem decide e quem retransmite informações à equipe no espaço.',
 'Depois: prepare um briefing oral de 60 segundos sobre comunicação em situações críticas.'
 ]),
 episode('nasa-station-motion','C1','Mission Control · Station in Motion','NASA · Houston We Have a Podcast',2025,
 'https://www.nasa.gov/podcasts/houston-we-have-a-podcast/mission-control-station-in-motion/',
 'Interpretar comunicação especializada, relacionando siglas operacionais a sistemas interdependentes.',
 'Ouça a introdução de Dane Turner, a identificação dos três consoles e seus papéis.',[
 q('Que três consoles são apresentados na introdução?', ['ADCO, TOPO e SPARTAN','BME, ETHOS e Flight Surgeon','CAPCOM, médica de voo e tripulante','NASA, ESA e JAXA'],0,'O episódio apresenta os três consoles ligados a movimento e energia da estação.'),
 q('A qual categoria de responsabilidades está associado o ADCO?', ['Atitude e controle de orientação','Tradução de mensagens entre a tripulação e o solo','Armazenamento de livros','Suprimentos alimentares'],0,'ADCO corresponde a Attitude Determination and Control Officer.'),
 q('Qual sistema é associado a SPARTAN na apresentação?', ['Energia elétrica da estação','Comunicação com a tripulação','Controle de fronteiras','Acompanhamento de imprensa'],0,'SPARTAN lida com potência, articulação e controle térmico.'),
 q('Que interpretação sintetiza a dependência entre consoles?', ['Trajetória, orientação e energia são funções complementares','A estação depende exclusivamente de um operador','Movimento e fornecimento de energia não têm relação operacional','Os consoles são usados apenas na decolagem'],0,'A apresentação relaciona movimento, direção e energia necessários à estação.')
 ],[
 'Antes: pesquise o sentido técnico de attitude em engenharia aeroespacial.',
 'Durante: registre o papel de cada console e uma relação entre eles.',
 'Depois: explique a um público não técnico como três especialidades coordenam a mesma missão.'
 ]),
 episode('nasa-artemis-crew','C2','Artemis II · The Crew','NASA · Houston We Have a Podcast × Curious Universe',2026,
 'https://www.nasa.gov/podcasts/houston-we-have-a-podcast/artemis-ii-the-crew/',
 'Examinar framing institucional, cooperação internacional e diferença entre teste de sistemas e metas futuras.',
 'Ouça a introdução de Nilufar Ramji e Jacob Pinter até a apresentação da composição da tripulação.',[
 q('Qual é a razão apresentada para a colaboração entre os dois podcasts?', ['Entrevistar a tripulação de Artemis II com duas perspectivas editoriais','Substituir a equipe editorial de um dos podcasts por especialistas da NASA','Substituir o centro de controle por uma equipe privada','Narrar uma missão exclusivamente robótica'],0,'Os dois podcasts fazem uma entrevista especial com a tripulação de Artemis II.'),
 q('Qual foi a relação entre Artemis I e Artemis II descrita pelos apresentadores?', ['Um teste não tripulado antecedeu a missão tripulada','Artemis I já havia pousado quatro pessoas na Lua','As duas missões levaram astronautas à órbita da Lua, uma depois da outra','As duas missões ocorreram sem a espaçonave Orion'],0,'A abertura apresenta Artemis I como teste não tripulado da Orion antes da missão da tripulação.'),
 q('Qual astronauta mencionado integra a Agência Espacial Canadense?', ['Jeremy Hansen','Victor Glover','Reid Wiseman','Christina Koch'],0,'A apresentação identifica Hansen como astronauta da Canadian Space Agency.'),
 q('O que os apresentadores diferenciam ao descrever a finalidade de Artemis II?', ['Testar a Orion em voo tripulado e preparar missões posteriores de pouso','Realizar logo o pouso na Lua, sem nenhuma etapa de teste tripulado da Orion','Abandonar a exploração lunar em favor de missões terrestres','Lançar uma estação orbital internacional ao redor de Vênus'],0,'Artemis II é apresentada como voo para testar a nave e preparar missões futuras.')
 ],[
 'Antes: formule uma hipótese sobre o valor político e científico de uma tripulação internacional.',
 'Durante: diferencie fatos da missão, promessas de etapas futuras e enquadramento editorial.',
 'Depois: produza uma análise crítica em inglês sobre como o episódio constrói confiança na missão sem confundir planos com resultados.'
 ])
]);
