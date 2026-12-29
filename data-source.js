import {lessonGuide} from './learning.js';
import {applyCapstoneLabs} from './capstone-labs.js';
import {applyContextLabs} from './context-labs.js';
import {applyMasteryLabs} from './mastery-labs.js';
import {applyAppliedLabs} from './applied-labs.js';
import {applySkillLabs} from './skill-labs.js';
import {applyCompleteIndependent} from './independent-complete.js';
import {applyIndependentA1} from './independent-a1.js';
import {applyIndependentA1Next} from './independent-a1-next.js';
import {applyIndependentFoundations} from './independent-foundations.js';
import {applyAdvancedIndependent} from './independent-advanced.js';
import {completionUnits} from './course-stage-2.js';
import {finalEnglishUnits} from './final-english-units.js';
import {applyDeepening} from './deepening-content.js';
import {additionalUnits} from './advanced-content.js';
import {refineEnglish,mixTokens} from './sources/english-refine.js';
import {attachAssessments} from './assessment-banks.js';
import {englishExpansion} from './english-expansion.js';
import {frenchPreview} from './francais-a1.js';
import {addEnglishLectures} from './sources/english-lectures.js';
import {addEnglishAliases} from './sources/english-aliases.js';
import {applyNatural} from './sources/natural-speech.js';
import {addReadEvidence, addListenContrast, addListenTwins} from './sources/english-read-evidence.js';
import {addPronunciationTips, addSpeakTwins} from './sources/english-pronunciation-tips.js';
import {addEnglishExamples} from './sources/english-extra-examples.js';
import {addEnglishPractice} from './sources/english-practice.js';
import {NATURAL_EN_A2} from './sources/natural-en-a2.js';
import {NATURAL_EN_A1} from './sources/natural-en-a1.js';
import {NATURAL_EN_B1} from './sources/natural-en-b1.js';
import {NATURAL_EN_B2} from './sources/natural-en-b2.js';
import {NATURAL_EN_C1C2} from './sources/natural-en-c1c2.js';
// Conteúdo autoral inicial. Trilha introdutória A1 (não representa certificado ou A1 completo).
const c=(prompt,choices,answer,tip)=>({type:'choice',prompt,choices,answer,tip});
const o=(prompt,tokens,answer,tip)=>({type:'order',prompt,tokens,answer,tip});
const t=(prompt,answer,tip,aliases=[])=>({type:'type',prompt,answer,tip,aliases});
const l=(prompt,speech,choices,answer,tip)=>({type:'listen',prompt,speech,choices,answer,tip});
const s=(prompt,answer,tip)=>({type:'speak',prompt,answer,tip});
const m=(prompt,pairs,tip)=>({type:'match',prompt,pairs,answer:'matched',tip});
const lesson=(id,title,description,goal,items)=>({id,title,description,goal,exercises:items.map((e,i)=>({...e,id:`${id}-q${i+1}`}))});
export const english={
 id:'en-pt-a1',title:'Inglês — jornada completa (em construção)',language:'Inglês',nativeLanguage:'Português',flag:'🇺🇸',locale:'en-US',level:'A1–A2 · conteúdo disponível',accent:'#9a81ff',description:'Jornada gratuita de inglês em desenvolvimento: conteúdo inicial A1 e A2 disponível; B1–C2 no currículo futuro.',
 units:[
  {id:'u1',number:'01',title:'Primeiros contatos',subtitle:'Comece a conversar com confiança',color:'#9274fb',icon:'👋',lessons:[
    lesson('hello','Diga olá','Saudações e despedidas','Cumprimentar e se despedir em inglês',[
      c('Como se diz “olá” em inglês?',['Hello','Goodbye','Thanks','Please'],'Hello','Hello é uma saudação informal e muito comum.'),
      m('Ligue cada expressão ao significado',[['Hello','Olá'],['Goodbye','Tchau'],['Good morning','Bom dia'],['Good night','Boa noite']],'Good morning é usado para cumprimentar pela manhã.'),
      o('Organize: “Bom dia!”',['morning','Good'],'Good morning','Cumprimentos com good + período do dia: good morning (até o meio-dia), good afternoon, good evening.'),
      l('Ouça e escolha a expressão dita.','Goodbye',['Good night','Goodbye','Good morning','Hello'],'Goodbye','Goodbye é o tchau mais completo; na fala, bye ou see you são mais comuns. Good night só ao ir dormir.'),
      s('Diga a saudação em voz alta.','Hello','O h de hello é aspirado, como um “r” suave de “rato” no português do Brasil: “rêlou”.'),
      t('Escreva em inglês: “Boa noite” (ao se despedir).','Good night','Good night também é usado antes de dormir.')
    ]),
    lesson('name','Qual é seu nome?','Apresentações pessoais','Perguntar e responder o nome',[
      c('O que significa “My name is Ana”?',['Meu nome é Ana','Sou amiga da Ana','Minha casa é da Ana','Onde está Ana?'],'Meu nome é Ana','My name is... é uma forma de se apresentar.'),
      m('Associe cada palavra ao significado.',[['My','Meu/minha'],['Name','Nome'],['What','O que / qual'],['Your','Seu/sua']],'Your refere-se à pessoa com quem você está falando.'),
      o('Monte “Meu nome é Leo.”',['Leo','is','My','name'],'My name is Leo','My name is + nome apresenta você. Na fala do dia a dia, I’m Leo é ainda mais comum.'),
      l('Qual pergunta você ouviu?','What is your name?',['How are you?','What is your name?','Where are you?','Are you ready?'],'What is your name?','What is your name? pergunta o nome de alguém.'),
      s('Apresente-se como Ana.','My name is Ana','My name is Ana: diga name com “ei” (“nêim”) e ligue name is: “neimiz”.'),
      t('Traduza: “Qual é seu nome?”','What is your name?','What is your name? vira what’s your name? na fala. A resposta: my name is… ou I’m…',["What's your name?"])
    ]),
    lesson('polite','Palavras mágicas','Gentileza no dia a dia','Agradecer e pedir algo educadamente',[
      c('Como dizer “por favor”?',['Sorry','Please','Thanks','Welcome'],'Please','Please deixa o pedido educado e pode vir no início ou no fim: a coffee, please.'),
      m('Associe cada expressão ao significado.',[['Thank you','Obrigado(a)'],['Please','Por favor'],['Sorry','Desculpe'],["You're welcome",'De nada']],'You’re welcome é uma resposta frequente a Thank you.'),
      o('Monte “Muito obrigado!”',['much','Thank','you','very'],'Thank you very much','Thank you very much é uma forma enfática de agradecer.'),
      l('O que a pessoa disse?','Excuse me',['Excuse me','Thank you','Good morning','See you'],'Excuse me','Excuse me é usado para pedir licença ou chamar atenção.'),
      s('Agradeça em inglês.','Thank you','O som de TH exige colocar levemente a língua entre os dentes.'),
      t('Escreva: “Com licença”.','Excuse me','Excuse me pode ser usado para chamar alguém educadamente.')
    ])
  ]},
  {id:'u2',number:'02',title:'Quem sou eu?',subtitle:'Fale sobre pessoas e características',color:'#57c7c1',icon:'🧑',lessons:[
    lesson('pronouns','Eu, você, nós','Pronomes pessoais','Identificar pronomes básicos',[
      c('Qual pronome significa “nós”?',['We','They','He','It'],'We','We é “nós” e vai com are: we are, we’re. Us é “nos”, depois do verbo: call us.'),
      m('Associe os pronomes',[['I','Eu'],['You','Você'],['He','Ele'],['She','Ela']],'He é ele, she é ela, it é para coisas e animais, they é eles ou elas. I sempre maiúsculo.'),
      o('Monte “Ela é estudante.”',['student','is','She','a'],'She is a student','Em afirmações simples: sujeito + verbo + complemento.'),
      l('Qual pronome aparece na frase?','They are friends',['He','They','She','We'],'They','They serve para eles e para elas, sem diferença de gênero: they are friends.'),
      s('Diga “Nós somos amigos.”','We are friends','We are vira we’re na fala: soa como “uír”. Os dois são corretos.'),
      t('Traduza: “Eu sou estudante.”','I am a student','I am vira I’m na fala. O pronome I é sempre maiúsculo, mesmo no meio da frase.',["I'm a student"])
    ]),
    lesson('tobe','Ser ou estar','Introdução ao verbo to be','Usar am, is e are em frases simples',[
      c('Complete: “He ___ happy.”',['am','is','are','be'],'is','He, she e it usam is: he is happy. Na fala: he’s happy.'),
      m('Associe as frases com o verbo to be',[['I am','Eu sou/estou'],['She is','Ela é/está'],['We are','Nós somos/estamos'],['They are','Eles são/estão']],'To be muda com o sujeito: I am; he, she e it is; you, we e they are.'),
      o('Monte “Eles estão em casa.”',['home','are','They','at'],'They are at home','At home é “em casa”, sem artigo: they are at home. Not at the home.'),
      l('Qual frase foi dita?','I am ready',['I am ready','He is ready','We are ready','They are ready'],'I am ready','Am vale só para I: I am ready. Be é ser e estar ao mesmo tempo.'),
      s('Diga “Ela está feliz.”','She is happy','She is vira she’s na fala: she’s happy. A contração é a forma mais natural.'),
      t('Complete em inglês: “Nós estamos aqui.”','We are here','Are acompanha we, you e they: we are here. Na fala: we’re here.',["We're here"])
    ]),
    lesson('family','Minha família','Vocabulário sobre relações','Identificar membros da família',[
      c('O que significa “brother”?',['Irmã','Irmão','Pai','Avô'],'Irmão','Brother é irmão, sister é irmã. Para os dois juntos: siblings.'),
      m('Associe os familiares',[['Mother','Mãe'],['Father','Pai'],['Sister','Irmã'],['Brother','Irmão']],'Mother e father são usados para mãe e pai.'),
      o('Monte “Este é meu pai.”',['father','my','is','This'],'This is my father','This is my… apresenta alguém que está perto: this is my father. Na fala, dad.'),
      l('Qual familiar você ouviu?','My sister is here',['Brother','Mother','Sister','Father'],'Sister','Sister é irmã. Para dizer “minha irmã está aqui”: my sister is here.'),
      s('Diga “Esta é minha mãe.”','This is my mother','O th de this soa com a língua entre os dentes, vibrando. Em mother, o mesmo som.'),
      t('Traduza: “Minha família é grande.”','My family is big','Family é singular em inglês americano: my family is big. Big = grande.')
    ])
  ]},
  {id:'u3',number:'03',title:'Meu dia a dia',subtitle:'Rotinas, horas e preferências',color:'#ffb56b',icon:'☀️',lessons:[
    lesson('routines','Todo dia','Verbos básicos no presente','Falar sobre hábitos simples',[
      c('“I eat breakfast” significa:',['Eu preparo o jantar','Eu tomo café da manhã','Eu vou dormir','Eu compro comida'],'Eu tomo café da manhã','Eat breakfast é tomar café da manhã. Também se diz have breakfast.'),
      m('Associe as ações',[['Wake up','Acordar'],['Eat','Comer'],['Study','Estudar'],['Sleep','Dormir']],'Wake up é acordar; get up é levantar da cama. Primeiro wake up, depois get up.'),
      o('Monte “Eu estudo inglês.”',['English','I','study'],'I study English','O verbo fica após o sujeito na afirmação.'),
      l('O que a pessoa faz?','I drink water',['Eat','Drink','Study','Sleep'],'Drink','Drink é beber: I drink water. No passado, drank.'),
      s('Diga “Eu estudo todo dia.”','I study every day','Every day (todo dia, separado) vai no fim da frase. Everyday junto é adjetivo: everyday life.'),
      t('Escreva: “Eu acordo cedo.”','I wake up early','Wake up é acordar; early é cedo. O contrário: late.')
    ]),
    lesson('likes','Eu gosto!','Preferências com like','Dizer do que você gosta',[
      c('Como dizer “Eu gosto de música”?',['I like music','I like of music','I am like music','I likes music'],'I like music','Like vai direto ao que se gosta, sem of: I like music. Com I, o verbo fica sem -s.'),
      m('Associe palavras de preferência',[['Like','Gostar'],['Love','Amar'],['Dislike','Não gostar'],['Favorite','Favorito(a)']],'Love expressa uma preferência mais intensa que like.'),
      o('Monte “Eu gosto de café.”',['coffee','I','like'],'I like coffee','Use I like + objeto para expressar gosto.'),
      l('Qual item foi mencionado?','I love chocolate',['Coffee','Chocolate','Tea','Bread'],'Chocolate','Love é gostar muito: I love chocolate. Like é só gostar.'),
      s('Diga “Eu gosto de livros.”','I like books','Para falar de gostos em geral, use o plural sem artigo: I like books.'),
      t('Escreva: “Eu não gosto de chá.”','I do not like tea','Do not também pode ser contraído em don’t.',["I don't like tea"])
    ]),
    lesson('questions','Pergunte mais','Perguntas do cotidiano','Fazer perguntas simples',[
      c('Qual pergunta significa “Onde você mora?”',['Who are you?','Where do you live?','How old are you?','What do you like?'],'Where do you live?','Where pergunta o lugar; com do: where do you live? A resposta: I live in…'),
      m('Associe as perguntas',[['Where','Onde'],['When','Quando'],['Who','Quem'],['Why','Por quê']],'Why pede um motivo, e because responde. Who pergunta quem; what, o quê.'),
      o('Monte “Onde você trabalha?”',['you','work','do','Where'],'Where do you work','Perguntas no presente frequentemente usam do.'),
      l('Qual pergunta você ouviu?','How are you?',['Where are you?','How are you?','Who are you?','What are you?'],'How are you?','How are you? pergunta como alguém está. Resposta comum: I’m fine, thanks. And you?'),
      s('Pergunte “Como você está?”.','How are you','How are you? sobe só um pouco no fim. Responda I’m good ou I’m fine.'),
      t('Escreva: “Quem é ela?”','Who is she','Who é quem: who is she? Na fala, who’s she?')
    ])
  ]},
  {id:'u4',number:'04',title:'Na cidade',subtitle:'Comida, compras e caminhos',color:'#eb81ae',icon:'🏙️',lessons:[
    lesson('food','Na cafeteria','Pedidos simples','Pedir comidas e bebidas',[
      c('Como pedir “Um café, por favor”?',['One water, please','A coffee, please','A coffee, for favor','A coffee, pleased'],'A coffee, please','A coffee, please é o pedido mais simples. Can I get a coffee? soa natural nos EUA.'),
      m('Associe comidas e bebidas',[['Water','Água'],['Bread','Pão'],['Milk','Leite'],['Coffee','Café']],'Bread é pão; a pronúncia se aproxima de “bréd”.'),
      o('Monte “Eu quero água.”',['water','want','I'],'I want water','I want expressa desejo; I would like é mais educado.'),
      l('O que foi pedido?','I would like some tea',['Milk','Water','Tea','Coffee'],'Tea','I would like é uma forma polida de pedir algo.'),
      s('Peça “Água, por favor”.','Water please','Water, please pede água com educação. Nos EUA, tap water é água da torneira, grátis.'),
      t('Traduza: “A conta, por favor.”','The bill please','Nos EUA também é comum dizer The check, please.', ['The check please'])
    ]),
    lesson('shopping','Quanto custa?','Compras e números','Perguntar preço e quantidade',[
      c('“How much is it?” significa:',['Onde está?','Quanto custa?','Quem comprou?','Que horas são?'],'Quanto custa?','How much is it? pergunta o preço. Para várias coisas: how much are they?'),
      m('Associe os números',[['One','Um'],['Two','Dois'],['Three','Três'],['Five','Cinco']],'Three começa com th, língua entre os dentes. Não confunda com tree (árvore).'),
      o('Monte “Quanto custa isto?”',['this','is','How','much'],'How much is this','This aponta para o que está perto; that, para o que está longe: how much is this?'),
      l('Qual número foi dito?','It costs ten dollars',['Two','Ten','Five','Twenty'],'Ten','It costs ten dollars: costs leva s com it. Dollars no plural depois de ten.'),
      s('Pergunte o preço.','How much is it','É uma pergunta útil em lojas e mercados.'),
      t('Escreva: “Eu quero dois livros.”','I want two books','Two books: depois de um número maior que um, o substantivo vai para o plural.')
    ]),
    lesson('directions','Como chegar?','Localização e direções','Pedir e entender orientações básicas',[
      c('O que significa “Turn left”?',['Vire à direita','Siga reto','Vire à esquerda','Pare aqui'],'Vire à esquerda','Turn left é vire à esquerda; turn right, à direita. Left e right vêm depois de turn.'),
      m('Associe direções',[['Left','Esquerda'],['Right','Direita'],['Straight','Reto'],['Near','Perto']],'Go straight é siga em frente. Turn left, turn right e go straight são as mais pedidas.'),
      o('Monte “Vá em frente.”',['straight','Go'],'Go straight','Straight é reto, em frente. O gh não soa: “strêit”.'),
      l('Que direção foi falada?','Turn right',['Left','Right','Straight','Back'],'Right','Turn right é vire à direita. Right também quer dizer “certo”: that’s right.'),
      s('Pergunte “Onde fica a estação?”.','Where is the station','Where is the…? pergunta onde fica algo: where is the station? Na fala, where’s.'),
      t('Traduza: “O banco fica perto.”','The bank is near','Near é perto: the bank is near. Mais natural: the bank is nearby.')
    ])
  ]},
  {id:'u5',number:'05',title:'Conversas reais',subtitle:'Situações que você vai encontrar',color:'#75b9f6',icon:'💬',lessons:[
    lesson('weather','E o tempo?','Clima e estações','Comentar sobre o clima',[
      c('O que significa “It is raining”?',['Está ensolarado','Está chovendo','Está nevando','Está ventando'],'Está chovendo','It is raining: o tempo usa it como sujeito, e o presente contínuo mostra que está chovendo agora.'),
      m('Associe o clima',[['Sunny','Ensolarado'],['Rainy','Chuvoso'],['Cold','Frio'],['Hot','Quente']],'Muitos adjetivos de tempo vêm do nome + y: sun → sunny, rain → rainy, cloud → cloudy.'),
      o('Monte “Hoje está frio.”',['cold','is','It','today'],'It is cold today','Para o tempo, o inglês sempre usa it: it is cold today. Na fala: it’s cold.'),
      l('Qual é a condição do tempo?','It is sunny today',['Rainy','Snowy','Windy','Sunny'],'Sunny','Sunny é ensolarado, de sun (sol). Today vai no fim da frase.'),
      s('Diga “Está quente hoje.”','It is hot today','Hot é quente; warm é morno, agradável. It’s hot today = está quente hoje.'),
      t('Traduza: “Está chovendo hoje.”','It is raining today','O tempo sempre tem it como sujeito: it is raining. Nunca só “is raining”.')
    ]),
    lesson('plans','Vamos sair?','Convites e planos','Convidar alguém e responder',[
      c('O que significa “Let’s go”?',['Vamos embora','Eu fico','Espere aqui','Você chegou'],'Vamos embora','Let’s + verbo é “vamos…”: let’s go. Let’s é let us.'),
      m('Associe cada expressão de tempo ao significado.',[['Today','Hoje'],['Tomorrow','Amanhã'],['Later','Mais tarde'],['Now','Agora']],'Tempo: today (hoje), tomorrow (amanhã), tonight (hoje à noite), next week (semana que vem).'),
      o('Monte “Vamos estudar juntos.”',['together','study',"Let's"],"Let's study together",'Let’s + verbo básico: let’s study together. Together (juntos) vai no fim.'),
      l('Qual é o plano?','We can meet tomorrow',['Meet tomorrow','Meet today','Study now','Work later'],'Meet tomorrow','Can + verbo básico para combinar: we can meet tomorrow. Meet = encontrar-se.'),
      s('Convide: “Vamos tomar café.”',"Let's have coffee",'Have coffee é uma forma natural de convidar.'),
      t('Traduza: “Até amanhã!”','See you tomorrow','See you tomorrow é uma despedida informal: até amanhã. Também: see you later.')
    ]),
    lesson('help','Preciso de ajuda','Situações práticas','Pedir ajuda e dizer o que precisa',[
      c('Como dizer “Preciso de ajuda”?',['I need of help','I need help','I am need help','I needs help'],'I need help','Need significa precisar e vai direto ao que se precisa, sem of: I need help.'),
      m('Associe palavras úteis',[['Help','Ajuda'],['Understand','Entender'],['Repeat','Repetir'],['Slowly','Devagar']],'Please speak slowly é útil em conversas reais.'),
      o('Monte “Por favor, fale devagar.”',['slowly','speak','Please'],'Please speak slowly','Slowly (devagar) vem de slow + ly. Please no começo deixa o pedido educado.'),
      l('O que a pessoa pediu?','Can you repeat please',['Speak louder','Repeat','Stop','Wait'],'Repeat','Repeat é repetir. Can you repeat, please? pede para a pessoa falar de novo.'),
      s('Peça para repetirem.','Can you repeat please','Can you…? + please faz um pedido educado. Could you…? soa ainda mais gentil.'),
      t('Traduza: “Eu não entendo.”','I do not understand','I do not understand vira I don’t understand na fala. Também se diz sorry, I don’t get it.',["I don't understand"])
    ])
  ]}
 ]
};
english.units.forEach(unit=>unit.level='A1');
english.units.push(...englishExpansion);
// Reorganizar por nível sem mudar IDs de lições antigas nem excluir dados salvos.
const previous=english.units.slice();
const withAssessments=attachAssessments(previous);
english.units=applyCapstoneLabs(applyContextLabs(applyMasteryLabs(applyAppliedLabs(applySkillLabs(applyCompleteIndependent(applyIndependentA1Next(applyIndependentA1(applyAdvancedIndependent(applyIndependentFoundations(applyDeepening(['A1','A2','B1','B2','C1','C2'].flatMap(level=>[...withAssessments.filter(u=>u.level===level),...additionalUnits.filter(u=>u.level===level),...completionUnits.filter(u=>u.level===level),...finalEnglishUnits.filter(u=>u.level===level)]))))))))))));
refineEnglish(english.units);mixTokens(english.units);addEnglishLectures(english.units);applyNatural(english.units,{...NATURAL_EN_A1,...NATURAL_EN_A2,...NATURAL_EN_B1,...NATURAL_EN_B2,...NATURAL_EN_C1C2},{order:true,dictation:'all'});addEnglishAliases(english.units);addReadEvidence(english.units);addListenContrast(english.units);addPronunciationTips(english.units);
for(const unit of english.units)for(const lesson of unit.lessons)if(!lesson.theory)lesson.theory=lessonGuide(lesson);
addEnglishExamples(english.units);addEnglishPractice(english.units);addListenTwins(english.units);addSpeakTwins(english.units);
english.title='Inglês para brasileiros';
english.level='Iniciante ao avançado';
english.description='Aprenda com explicações, exercícios de leitura, escuta e fala, no seu ritmo.';

export const sampleCourses=[english,frenchPreview];
export function allLessons(course){return course.units.flatMap(unit=>unit.lessons.map(ls=>({...ls,unitId:unit.id,unitTitle:unit.title})));}
export function normalise(value){return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}\s']/gu,' ').replace(/\s+/g,' ').trim();}
export function isCorrect(q,input){return [q.answer,...(q.aliases||[])].some(ans=>normalise(ans)===normalise(input));}
export function isCorrectForLocale(q,input,locale='en-US'){
 const same=(a,b)=>{const fmt=v=>{let text=String(v??'').toLocaleLowerCase(locale).replace(/[’‘]/g,"'");if(!/^fr(?:-|$)/i.test(locale))text=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'');return text.replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim();};return fmt(a)===fmt(b);};
 return [q.answer,...(q.aliases||[])].some(ans=>same(ans,input));
}

export function validateCourse(data){
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Arquivo inválido.');
 if(new TextEncoder().encode(JSON.stringify(data)).byteLength>2_000_000)throw Error('Curso maior que 2 MB. Divida os materiais em pacotes menores.');
 if(!/^[a-z0-9-]{3,50}$/.test(data.id||''))throw Error('ID do curso inválido (3–50 letras/números/hífens).');
 for(const field of ['title','language','locale'])if(typeof data[field]!=='string'||!data[field].trim()||data[field].length>120)throw Error(`Campo ${field} inválido.`);
 if(!/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(data.locale))throw Error('Idioma de voz (locale) inválido.');
 if(!Array.isArray(data.units)||!data.units.length||data.units.length>100)throw Error('É necessário ter de 1 a 100 unidades.');
 const ids=new Set(),unitIds=new Set(),questionIds=new Set();let count=0;
 for(const u of data.units){if(!u||typeof u!=='object')throw Error('Unidade inválida.');if(!['A1','A2','B1','B2','C1','C2'].includes(u.level))throw Error('Cada unidade precisa ter level entre A1 e C2.');if(unitIds.has(u.id))throw Error('ID de unidade duplicado.');unitIds.add(u.id);if(typeof u.id!=='string'||!u.id||typeof u.title!=='string'||u.title.length>120||!Array.isArray(u.lessons)||!u.lessons.length||u.lessons.length>30)throw Error('Unidade inválida.');
 for(const ls of u.lessons){if(!ls||typeof ls!=='object')throw Error('Lição inválida.');if(typeof ls.id!=='string'||!/^[a-z0-9-]{1,70}$/.test(ls.id)||ids.has(ls.id))throw Error('ID de lição repetido ou inválido.');ids.add(ls.id);if(typeof ls.title!=='string'||ls.title.length>120||!Array.isArray(ls.exercises)||ls.exercises.length<1||ls.exercises.length>30)throw Error('Lição sem exercícios válidos.');
 if(!ls.theory||typeof ls.theory!=='object'||Array.isArray(ls.theory))throw Error(`Teoria ausente ou inválida na lição ${ls.id}.`);for(const f of ['concept','rule','mistake','practice'])if(typeof ls.theory[f]!=='string'||!ls.theory[f].trim()||ls.theory[f].length>5000)throw Error(`Teoria.${f} inválida na lição ${ls.id}.`);if(!Array.isArray(ls.theory.examples)||ls.theory.examples.length<1||ls.theory.examples.length>20||ls.theory.examples.some(ex=>!ex||typeof ex.source!=='string'||!ex.source.trim()||ex.source.length>900||typeof ex.target!=='string'||!ex.target.trim()||ex.target.length>900))throw Error(`Exemplos teóricos inválidos na lição ${ls.id}.`);
 for(const e of ls.exercises){if(!e||typeof e!=='object'||questionIds.has(e.id))throw Error('Exercício repetido ou inválido.');questionIds.add(e.id);if(typeof e.id!=='string'||!e.id||typeof e.prompt!=='string'||e.prompt.length>500||typeof e.answer!=='string'||e.answer.length>500||!['choice','order','type','listen','speak','match','read','dialogue'].includes(e.type))throw Error('Exercício inválido.');if(['choice','listen','read','dialogue'].includes(e.type)&&(!Array.isArray(e.choices)||e.choices.length<2||e.choices.length>8||e.choices.some(x=>typeof x!=='string')||(e.type!=='listen'&&!e.choices.includes(e.answer))))throw Error('Alternativas inválidas.');if(e.type==='dialogue'&&(!Array.isArray(e.turns)||e.turns.length<2||e.turns.length>14||e.turns.some(t=>!t||typeof t.speaker!=='string'||typeof t.text!=='string'||!t.text.trim()||t.text.length>500)))throw Error('Diálogo inválido.');if(e.type==='read'&&(typeof e.passage!=='string'||e.passage.length<100||e.passage.length>6000))throw Error('Texto de leitura inválido.');if(e.type==='order'&&(!Array.isArray(e.tokens)||e.tokens.length<2||e.tokens.length>20))throw Error('Ordem inválida.');if(e.type==='match'&&(!Array.isArray(e.pairs)||e.pairs.length<2||e.pairs.length>8||e.pairs.some(p=>!Array.isArray(p)||p.length!==2||p.some(x=>typeof x!=='string'))))throw Error('Associações inválidas.');count++;}}
 }
 if(count>4000)throw Error('O curso excede o limite de 4000 exercícios.');
 return data;
}
