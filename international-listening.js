// v0.36 · perguntas próprias, gravações e transcrições permanecem no British Council.
// País citado/visitado não identifica o sotaque nem a nacionalidade do narrador.
const rights='British Council: gravações, vídeos e transcrições protegidos pelos titulares. Distribuímos somente metadados, links externos e exercícios autorais; sem cópia ou incorporação da mídia.';
const rightsSource='https://learnenglish.britishcouncil.org/terms-of-use-for-apps';
const q=(prompt,correct,distractors,explanation)=>({prompt,correct,distractors,explanation});
function activity(data){
 const {id,level,title,origin,speakers,mode,source,objective,segment,questions,prompts,year='s/d'}=data;
 return {id,type:'spoken',level,title,creator:'British Council · LearnEnglish',year,source,rightsSource,rights,
  delivery:'external-link',transcriptSource:source,origin,speakerContext:speakers,speechMode:mode,
  duration:'não informada',broadcastYear:null,objective,segment,prompts,
  questions:questions.map((item,i)=>{const choices=[...item.distractors];choices.splice(i,0,item.correct);
   return {prompt:item.prompt,choices,correctIndex:i,explanation:item.explanation};})};
}
export const internationalListening=Object.freeze([
 activity({id:'bc-hk-independent',level:'B2',title:'Hong Kong · Viver por conta própria',origin:'Hong Kong · relato de moradia',
  speakers:'Jocelyn fala sobre sua experiência de sair da casa da família e morar sozinha em Hong Kong. O local do relato não certifica sotaque ou nacionalidade.',mode:'prepared-story',
  source:'https://learnenglish.britishcouncil.org/free-resources/general/audio-zone/living-my-own',
  objective:'Compreender concessões, custos, tradições familiares e consequências inesperadas de uma decisão pessoal.',
  segment:'Escute o relato integral de Jocelyn na seção de áudio. A transcrição e o nível B2 declarado pela instituição estão na mesma página. Duração da gravação não confirmada.',
  questions:[
   q('Por que, segundo Jocelyn, muitos adultos em Hong Kong permanecem com os pais?','A combinação entre alto aluguel e valores familiares',['Porque toda pessoa tem uma proibição legal de sair','Porque a família exige que os filhos fiquem em casa até casarem','Porque ninguém trabalha antes dos 40 anos'],'Jocelyn menciona custos de moradia e a tradição de cuidar dos pais como motivos distintos.'),
   q('Qual mudança concreta Jocelyn destaca no deslocamento para o trabalho?','O trajeto diminuiu de 75 para 30 minutos',['Passou de 30 para 75 minutos','O emprego mudou para outra cidade','O trajeto continuou com 75 minutos'],'Ela compara uma hora e quinze minutos com trinta minutos, economizando 45 minutos no trajeto.'),
   q('Que problema doméstico foi descoberto após a mudança?','Um vazamento de água próximo à pia da cozinha',['Um problema no aquecimento do apartamento inteiro, logo no inverno','A ausência de mobília em todos os quartos','O rompimento do contrato por um vizinho'],'Ela relata ter percebido um vazamento quando o armário da cozinha já estava encharcado.'),
   q('Por que economizar tempo de deslocamento não significa ganhar igual tempo livre?','Cozinhar e cuidar da casa consomem parte das horas poupadas',['Ela trabalha no ônibus mesmo após a mudança','Ela passou a trabalhar mais horas no escritório, por causa do novo chefe','O novo apartamento fica mais distante dos serviços'],'A narradora pondera os ganhos de deslocamento contra tarefas domésticas agora assumidas por ela.')],
  prompts:['Antes: liste vantagens e possíveis custos de morar sozinho sem generalizar hábitos culturais.','Durante: separe dois argumentos culturais de dois custos práticos descritos por Jocelyn.','Depois: produza uma síntese em inglês com um ganho, uma contrapartida e uma limitação dessa experiência pessoal.']}),
 activity({id:'bc-barcelona-marathon',level:'B1',title:'Barcelona · Uma entrevista sobre maratonas',origin:'Espanha · corrida em Barcelona',
  speakers:'Entrevistador conversa com Lluís, que descreve sua experiência pessoal com corridas e a Maratona de Barcelona. O evento citado não revela, por si, a variedade linguística de ambos.',mode:'guided-interview',
  source:'https://learnenglish.britishcouncil.org/free-resources/general/audio-zone/marathon-running',
  objective:'Acompanhar hesitações, cronologia e contraste entre meta esportiva e resultado em entrevista não roteirizada palavra por palavra.',
  segment:'Escute a entrevista integral sobre início das corridas, meia maratona e Maratona de Barcelona. A transcrição contém hesitações e autocorreções; duração não confirmada.',
  questions:[
   q('Por que Lluís começou a correr?','Para praticar atividade física depois de parar de fumar',['Para acompanhar um amigo que treinava para uma maratona','Para cumprir uma exigência da empresa','Para treinar futebol profissional'],'Ele explica que a corrida começou como atividade física ligada a deixar o cigarro.'),
   q('Que instrumento estimulou Lluís a aumentar as distâncias?','Um relógio que mede tempo, velocidade e distância',['Um aplicativo que compara seu tempo com o dos amigos','Um medidor de temperatura doméstico','Uma bicicleta ergométrica'],'A medição do desempenho com um relógio levou ao interesse por melhorar resultados.'),
   q('O que aconteceu perto do quilômetro 40 na corrida de Barcelona?','Ele sentiu tontura e precisou de ajuda',['Ele venceu a categoria profissional','Ele decidiu trocar de percurso','Ele decidiu parar para descansar e terminar andando'],'Lluís relata calor, fraqueza nas pernas e ajuda recebida próximo ao fim.'),
   q('Como ele avalia o resultado final?','Concluiu a prova, mas acima do tempo planejado',['Desistiu antes da largada','Terminou bem abaixo do tempo planejado','Chegou exatamente no tempo desejado'],'Ele termina em 3h35, vinte minutos acima da meta de 3h15; o tom mistura satisfação e frustração.')],
  prompts:['Antes: formule duas perguntas abertas para um corredor amador.','Durante: registre motivo inicial, mudança de objetivo e o imprevisto na prova, sem exigir compreender cada hesitação.','Depois: explique em inglês por que a entrevista não sustenta recomendar o mesmo treinamento para todas as pessoas.']}),
 activity({id:'bc-cornwall-hypatia',level:'B2',title:'Cornualha · Entrevista sobre o Hypatia Trust',origin:'Inglaterra · Penzance (projeto comunitário)',
  speakers:'Joanna entrevista Melissa, fundadora de uma instituição para aprendizado contínuo em Penzance, na Cornualha; origem da organização não determina sotaque individual.',mode:'guided-interview',
  source:'https://learnenglish.britishcouncil.org/free-resources/general/audio-zone/hypatia-trust',
  objective:'Identificar objetivos, exemplos de atuação e nuances de inclusão em uma entrevista sobre história de mulheres.',
  segment:'Escute a entrevista integral com Melissa sobre a organização e seus projetos, disponível com transcrição na página oficial. Duração não confirmada.',
  questions:[
   q('Qual lacuna histórica a organização procura enfrentar?','A pouca visibilidade de realizações de mulheres em relatos históricos',['A ausência de esportes na comunidade','A falta de mulheres nas universidades e nos cursos de ciência','A falta de traduções de novelas'],'A entrevistada cita conquistas frequentemente omitidas da história tradicional.'),
   q('Qual dos projetos envolve contribuições digitais?','Um grupo que trabalha em verbetes de mulheres na Wikipédia',['Um grupo que organiza palestras online de mulheres cientistas','Um aplicativo de marcação de corridas','Um arquivo privado de receitas'],'Melissa relata um grupo que dedica tempo a entradas sobre mulheres na Wikipédia.'),
   q('Que outras atividades são mencionadas?','Exposições artísticas e palestras de mulheres com experiências marcantes',['Cursos de programação e oficinas de escrita para homens e mulheres','Somente apresentações musicais comerciais','Torneios profissionais semanais'],'A fundadora dá exemplos de artes visuais, artesanato e palestras.'),
   q('Como a entrevistada descreve a participação de homens?','A instituição é centrada nas mulheres, mas não exclui homens do aprendizado',['A instituição aceita homens, mas só como público das exposições, nunca no aprendizado','A instituição proíbe legalmente a entrada de homens','Ela afirma que ninguém fora da universidade participa'],'Melissa ressalta o foco nas mulheres sem impedir que homens participem e aprendam.')],
  prompts:['Antes: explique a diferença entre representação histórica e evidência histórica.','Durante: identifique a missão institucional, dois projetos concretos e uma ressalva sobre participação.','Depois: faça uma proposta em inglês para um projeto local de memória e aponte uma informação que precisaria verificar.']}),
 activity({id:'bc-global-english-voices',level:'C1',title:'Inglês global · Estudantes e variedades de fala',origin:'Reino Unido · estudantes de Itália, Venezuela, Rússia e Malásia',
  speakers:'Richard entrevista Martin Peacock e estudantes identificados na página como Clare (Itália), Maximiliano (Venezuela), Alexander (Rússia) e Anthony (Malásia). A origem declarada não é uma classificação automática de sotaques.',mode:'guided-interview',
  source:'https://learnenglish.britishcouncil.org/free-resources/general/video-series/britain-great/english-great-part-2',
  objective:'Comparar argumentos sobre inglês global e diferentes motivos para estudar no exterior, distinguindo testemunhos individuais de generalizações.',
  segment:'Assista ao vídeo completo “English is GREAT – Part 2”, incluindo conversa com Martin Peacock e relatos de quatro estudantes. A página oferece transcrição e níveis B2/C1/C2, mas a seleção C1 é editorial do Fale Fácil; duração não confirmada.',
  questions:[
   q('Que áreas Martin cita para justificar o uso amplo do inglês?','Educação, pesquisa, ciência, tecnologia e negócios',['Turismo, entretenimento, música e redes sociais','Apenas comunicação familiar','Exclusivamente artes plásticas'],'A entrevista enfatiza o uso do inglês em contextos institucionais e profissionais variados.'),
   q('Segundo Martin, como a tecnologia impacta mudanças linguísticas?','Facilita uma evolução e circulação mais rápidas de palavras',['Faz a língua mudar mais devagar, porque tudo fica escrito','Faz desaparecer as diferenças de pronúncia','Remove qualquer necessidade de estudar idiomas'],'Ele contrasta difusão lenta de palavras no passado com circulação mais rápida via tecnologia.'),
   q('Qual estudante associa inglês a engenharia e carreira profissional?','Alexander, apresentado como vindo de Moscou',['Clare, ligada à atividade artística','Anthony, falando sobre pesquisa farmacêutica','Maximiliano, descrevendo corrida'],'Alexander diz que estuda inglês para uso profissional na empresa de construção em que trabalha.'),
   q('O que os relatos de estudantes permitem concluir com segurança?','Mostram experiências e motivações individuais, não uma opinião universal de cada país',['Mostram qual é a opinião de cada país sobre o próprio sotaque e a própria língua','Provam que todo estudante prefere a mesma escola','Permitem medir proficiência C2 de todos os participantes'],'Depoimentos breves têm valor ilustrativo, mas não representam populações inteiras nem certificam proficiência.')],
  prompts:['Antes: diferencie língua franca, variedade linguística e nacionalidade; preveja argumentos sobre acesso e desigualdade.','Durante: anote um argumento de Martin e duas motivações distintas entre os estudantes; distinga informação explícita de inferência.','Depois: escreva em inglês uma resposta crítica à ideia de um único inglês correto e delimite o que este pequeno conjunto de entrevistas permite afirmar.']})
]);
