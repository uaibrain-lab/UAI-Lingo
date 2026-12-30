// Material teórico autoral: cada lição tem explicação, estrutura, exemplos e armadilha comum.
// A expansão usa lesson.theory no JSON: {concept,rule,examples:[{source,target}],mistake,practice}.
const E=(source,target)=>({source,target});
export const guides={
 hello:{concept:'Saudações mudam conforme a hora e a situação.',rule:'Hello e Hi servem para cumprimentar. Good morning é usado de manhã, Good afternoon à tarde e Good evening ao encontrar alguém à noite. Good night normalmente é despedida, não cumprimento.',examples:[E('Hello! How are you?','Olá! Como você está?'),E('Good morning, Ana.','Bom dia, Ana.'),E('Good night! See you tomorrow.','Boa noite! Até amanhã.')],mistake:'Não use Good night para dizer “olá” ao chegar a uma festa à noite; use Good evening.',practice:'Cumprimente alguém de manhã e depois se despeça à noite.'},
 name:{concept:'Para se apresentar, use My name is… ou I am…',rule:'What is your name? pergunta o nome de alguém. My name is + nome é uma resposta completa. A contração What’s your name? é comum na conversa; I’m = I am.',examples:[E('What is your name?','Qual é o seu nome?'),E('My name is Ana.','Meu nome é Ana.'),E('I’m Leo. Nice to meet you.','Sou Leo. Prazer em conhecer você.')],mistake:'Your significa “seu/sua”, não “meu/minha”. Para falar do próprio nome, use my.',practice:'Pergunte o nome de alguém e responda usando My name is…'},
 polite:{concept:'Pedidos e agradecimentos deixam a conversa mais natural.',rule:'Please pode aparecer ao final ou antes do pedido. Thank you significa obrigado(a); You’re welcome é uma resposta a um agradecimento. Excuse me costuma ser usado ao pedir licença; Sorry, ao se desculpar.',examples:[E('Water, please.','Água, por favor.'),E('Thank you very much!','Muito obrigado(a)!'),E('Excuse me. Where is the station?','Com licença. Onde fica a estação?')],mistake:'Thank you e You’re welcome não são intercambiáveis: um agradece, o outro responde.',practice:'Imagine que pediu informação na rua e agradeça educadamente.'},
 pronouns:{concept:'Pronomes substituem o nome das pessoas na frase.',rule:'I = eu; you = você/vocês; he = ele; she = ela; it = isso/ele/ela para coisas ou animais em muitos contextos; we = nós; they = eles/elas. Em frases simples, o sujeito vem antes do verbo.',examples:[E('I study.','Eu estudo.'),E('She is a student.','Ela é estudante.'),E('They are friends.','Eles/elas são amigos(as).')],mistake:'Em inglês, não omita normalmente o sujeito como fazemos em português: use I am, não apenas am.',practice:'Escreva uma frase com I, outra com we e outra com they.'},
 tobe:{concept:'O verbo to be corresponde a ser ou estar conforme o contexto.',rule:'No presente: I am; you/we/they are; he/she/it is. A negativa acrescenta not (is not / isn’t). Para fazer perguntas, geralmente invertemos verbo e sujeito: Are you ready?',examples:[E('I am ready.','Eu estou pronto(a).'),E('He is happy.','Ele está feliz.'),E('Are they at home?','Eles estão em casa?')],mistake:'Não diga He are happy. He, she e it usam is no presente simples.',practice:'Transforme “She is here.” em pergunta e em negativa.'},
 family:{concept:'Vocabulário de família permite apresentar pessoas.',rule:'Mother = mãe; father = pai; sister = irmã; brother = irmão. My vem antes do familiar; This is… serve para apresentar alguém próximo ou mencionado.',examples:[E('This is my father.','Este é meu pai.'),E('My sister is here.','Minha irmã está aqui.'),E('My family is big.','Minha família é grande.')],mistake:'Family costuma ser tratada como singular no inglês americano: My family is…, não My family are… nesse uso.',practice:'Apresente duas pessoas da sua família usando This is my…'},
 routines:{concept:'O presente simples descreve hábitos e rotinas.',rule:'Com I, you, we e they, o verbo geralmente fica na forma básica: I study. Com he, she e it, costuma ganhar -s: She studies. Expressões como every day indicam frequência.',examples:[E('I wake up early.','Eu acordo cedo.'),E('I study English every day.','Eu estudo inglês todos os dias.'),E('She drinks water.','Ela bebe água.')],mistake:'Every day (duas palavras) significa todos os dias; everyday (uma palavra) normalmente é adjetivo.',practice:'Diga três ações que você realiza todos os dias.'},
 likes:{concept:'Like e love expressam preferências.',rule:'Use I like + substantivo para dizer que gosta de algo: I like music. Para dizer que não gosta, use I don’t like. Com he/she/it: likes; na negativa, doesn’t like.',examples:[E('I like coffee.','Eu gosto de café.'),E('I love books.','Eu adoro livros.'),E('I don’t like tea.','Eu não gosto de chá.')],mistake:'Depois de don’t/doesn’t, o verbo permanece básico: She doesn’t like, não doesn’t likes.',practice:'Escreva duas coisas de que gosta e uma de que não gosta.'},
 questions:{concept:'Palavras interrogativas direcionam uma pergunta.',rule:'Where = onde; when = quando; who = quem; why = por quê; what = o quê/qual; how = como. No presente simples com outros verbos, perguntas frequentemente usam do/does.',examples:[E('Where do you live?','Onde você mora?'),E('What do you like?','Do que você gosta?'),E('How are you?','Como você está?')],mistake:'Com o verbo to be a ordem costuma ser Where are you?, sem do.',practice:'Faça uma pergunta começando com Where e outra com What.'},
 food:{concept:'Pedidos de comida usam expressões simples e educadas.',rule:'I would like… (ou I’d like…) significa “eu gostaria de…”, mais polido que I want. A/an aparece antes de substantivos contáveis no singular: an apple, a sandwich.',examples:[E('I’d like a sandwich, please.','Eu gostaria de um sanduíche, por favor.'),E('An apple and some water.','Uma maçã e um pouco de água.'),E('The menu, please.','O cardápio, por favor.')],mistake:'A/an depende do som inicial, não só da letra: an apple, a banana.',practice:'Imagine que está em uma cafeteria e faça um pedido completo.'},
 shopping:{concept:'Perguntar preço e quantidade é essencial em compras.',rule:'How much is…? pergunta o preço no singular; How much are…? no plural. This = este/esta; these = estes/estas. Can I have…? faz um pedido.',examples:[E('How much is this shirt?','Quanto custa esta camisa?'),E('How much are these shoes?','Quanto custam estes sapatos?'),E('Can I have two tickets?','Posso pedir duas entradas?')],mistake:'Use is com this e are com these; o verbo concorda com o singular ou plural.',practice:'Pergunte o preço de um produto e depois de dois produtos.'},
 directions:{concept:'Para pedir localização, use Where is…? e preposições.',rule:'Where is the…? pergunta onde fica um lugar. Turn left/right = vire à esquerda/direita; go straight = siga em frente; next to = ao lado de; near = perto de.',examples:[E('Where is the hospital?','Onde fica o hospital?'),E('Turn left at the corner.','Vire à esquerda na esquina.'),E('The bank is next to the store.','O banco fica ao lado da loja.')],mistake:'Left é esquerda e right é direita; não confunda right (direita) com right (correto) fora do contexto.',practice:'Explique como chegar de uma esquina ao próximo quarteirão.'},
 weather:{concept:'Em inglês, geralmente usamos it para falar do clima.',rule:'It is sunny = está ensolarado; It is raining = está chovendo; It is cold/hot = está frio/quente. What’s the weather like? pergunta como está o tempo.',examples:[E('It is sunny today.','Hoje está ensolarado.'),E('It is raining.','Está chovendo.'),E('Is it cold outside?','Está frio lá fora?')],mistake:'Evite dizer The weather is making rain; para “está chovendo”, use It is raining.',practice:'Descreva o clima atual em duas frases.'},
 plans:{concept:'Going to é uma maneira comum de falar de planos.',rule:'Para expressar intenção ou plano, use sujeito + am/is/are + going to + verbo: I am going to study. Amanhã = tomorrow; na próxima semana = next week.',examples:[E('I am going to study tomorrow.','Eu vou estudar amanhã.'),E('We are going to travel next week.','Nós vamos viajar na próxima semana.'),E('Are you going to work?','Você vai trabalhar?')],mistake:'Não omita am/is/are antes de going to: I going to travel está incompleto.',practice:'Conte dois planos para amanhã usando going to.'},
 help:{concept:'Saiba pedir ajuda e esclarecer dúvidas sem travar.',rule:'Can you help me? = você pode me ajudar? Can you repeat, please? = pode repetir, por favor? I don’t understand = eu não entendo. Speak slowly, please = fale devagar, por favor.',examples:[E('Can you help me, please?','Você pode me ajudar, por favor?'),E('Could you repeat that?','Você poderia repetir isso?'),E('I don’t understand.','Eu não entendo.')],mistake:'Can you…? forma pedido/pergunta; I can… informa capacidade. O sentido muda conforme a ordem.',practice:'Peça para uma pessoa repetir algo e falar mais devagar.'}
};
export function lessonGuide(lesson,useBuiltIn=true){const theory=lesson?.theory||(useBuiltIn?guides[lesson?.id]:null);return theory&&typeof theory==='object'?theory:{concept:lesson?.description||'Introdução',rule:lesson?.goal||'Leia o objetivo antes de praticar.',examples:[],mistake:'Revise o vocabulário do conteúdo desta lição.',practice:lesson?.goal||'Use este conteúdo em uma frase.'};}

// Diagnóstico: 2 questões objetivas por lição, em cada unidade; para na primeira unidade não dominada.
// Superteste: 4 questões objetivas por lição, exigindo cobertura de TODAS as lições.
const objective=['type','order','choice','listen','read','dialogue'];
export function unitTestQuestions(unit,kind='skip'){
 if(!unit||!Array.isArray(unit.lessons)||!unit.lessons.length)return [];
 const required=kind==='placement'?2:4;
 // Banco inédito para as novas unidades: não reutiliza frases, textos ou áudios da prática.
 // Usa apenas os tipos já renderizados pelo motor de testes e mantém IDs estáveis.
 const independent=unit.independentAssessment?.[kind];
 if(Array.isArray(independent)&&independent.length===required*unit.lessons.length){
  const lessonIds=new Set(unit.lessons.map(l=>l.id)),ids=new Set();
  const valid=independent.every(q=>q&&lessonIds.has(q.lessonId)&&!ids.has(q.id)&&ids.add(q.id)&&
    ['read','dialogue','choice','listen'].includes(q.type)&&typeof q.answer==='string'&&
    Array.isArray(q.choices)&&q.choices.includes(q.answer)&&q.choices.length>=2&&
    (q.type!=='read'||typeof q.passage==='string'&&q.passage.length>=100)&&
    (q.type!=='dialogue'||Array.isArray(q.turns)&&q.turns.length>=2));
  if(valid&&unit.lessons.every(l=>independent.filter(q=>q.lessonId===l.id).length===required))
   return independent.map(q=>({...q}));
  return []; // não cair em um teste de prática quando o banco independente está corrompido
 }
 const comprehensionBased=unit.status==='material inicial';
 const orderedTypes=comprehensionBased?(kind==='placement'?['read','dialogue']:['type','order','read','dialogue']):(kind==='placement'?['type','listen','choice','order']:['type','order','choice','listen']);
 const pools=unit.lessons.map(ls=>{
  const list=(ls.exercises||[]).filter(q=>objective.includes(q.type)&&typeof q.answer==='string'&&q.answer);
  const good=list.filter(q=>objective.includes(q.type)&&(['choice','listen','read','dialogue'].includes(q.type)?Array.isArray(q.choices)&&q.choices.includes(q.answer):q.type==='order'?Array.isArray(q.tokens)&&q.tokens.length>0:true));
  const first=[];for(const type of orderedTypes){const q=good.find(v=>v.type===type&&!first.includes(v));if(q)first.push(q);}
  for(const q of good)if(!first.includes(q))first.push(q);
  return first.slice(0,required).map(q=>({...q,lessonId:ls.id}));
 });
 if(pools.some(p=>p.length<required))return [];
 const questions=[];for(let i=0;i<required;i++)for(const pool of pools)questions.push(pool[i]);
 // Textos inéditos somados à prova (espanhol): ampliam, sem substituir a cobertura por lição.
 const extra=(unit.transferAssessment?.[kind]||[]).filter(q=>unit.lessons.some(l=>l.id===q.lessonId));
 return [...questions,...extra.map(q=>({...q}))];
}
export function scoreUnitTest(unit,answers,kind='skip'){
 const qs=unitTestQuestions(unit,kind);
 if(!qs.length||answers.length!==qs.length)return {pass:false,complete:false,correct:0,total:qs.length,percent:0,byLesson:[]};
 const byLesson=unit.lessons.map(lesson=>({lessonId:lesson.id,total:0,correct:0}));
 let correct=0;
 qs.forEach((q,i)=>{const ok=Boolean(answers[i]?.correct)&&answers[i].questionId===q.id;const row=byLesson.find(x=>x.lessonId===q.lessonId);row.total++;if(ok){correct++;row.correct++;}});
 const percent=Math.round(correct/qs.length*100);
 const pass=kind==='placement'?percent>=80&&byLesson.every(x=>x.correct>=1):percent>=85&&byLesson.every(x=>x.correct/x.total>=.75);
 return {pass,complete:true,correct,total:qs.length,percent,byLesson};
}
export function firstUnmastered(units,waivers,courseId){return units.findIndex(u=>!waivers.some(w=>w.courseId===courseId&&w.unitId===u.id));}


// Ordem estável por ID: não revela o gabarito (que costuma vir na primeira posição
// no banco autoral) e não muda quando a interface renderiza novamente.
export function displayChoices(question){
 const values=Array.isArray(question?.choices)?[...question.choices]:[];
 let hash=2166136261;
 for(const ch of String(question?.id||'')+'|'+String(question?.prompt||'')){
  hash=Math.imul(hash^ch.charCodeAt(0),16777619)>>>0;
 }
 for(let i=values.length-1;i>0;i--){
  hash^=hash<<13;hash^=hash>>>17;hash^=hash<<5;hash>>>=0;
  const j=hash%(i+1);[values[i],values[j]]=[values[j],values[i]];
 }
 return values;
}
