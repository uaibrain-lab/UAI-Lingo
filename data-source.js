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
      o('Organize: “Bom dia!”',['morning','Good'],'Good morning','A ordem é Good + morning.'),
      l('Ouça e escolha a expressão dita.','Goodbye',['Good night','Goodbye','Good morning','Hello'],'Goodbye','Goodbye significa tchau.'),
      s('Diga a saudação em voz alta.','Hello','O H inicial tem som aspirado: /həˈloʊ/.'),
      t('Escreva em inglês: “Boa noite” (ao se despedir).','Good night','Good night também é usado antes de dormir.')
    ]),
    lesson('name','Qual é seu nome?','Apresentações pessoais','Perguntar e responder o nome',[
      c('O que significa “My name is Ana”?',['Meu nome é Ana','Sou amiga da Ana','Minha casa é da Ana','Onde está Ana?'],'Meu nome é Ana','My name is... é uma forma de se apresentar.'),
      m('Associe cada palavra ao significado.',[['My','Meu/minha'],['Name','Nome'],['What','O que / qual'],['Your','Seu/sua']],'Your refere-se à pessoa com quem você está falando.'),
      o('Monte “Meu nome é Leo.”',['Leo','is','My','name'],'My name is Leo','Em inglês, dizemos My name is + nome.'),
      l('Qual pergunta você ouviu?','What is your name?',['How are you?','What is your name?','Where are you?','Are you ready?'],'What is your name?','What is your name? pergunta o nome de alguém.'),
      s('Apresente-se como Ana.','My name is Ana','Fale com calma: My name is Ana.'),
      t('Traduza: “Qual é seu nome?”','What is your name?','É comum também ouvir What’s your name?',["What's your name?"])
    ]),
    lesson('polite','Palavras mágicas','Gentileza no dia a dia','Agradecer e pedir algo educadamente',[
      c('Como dizer “por favor”?',['Sorry','Please','Thanks','Welcome'],'Please','Please torna pedidos mais educados.'),
      m('Associe cada expressão ao significado.',[['Thank you','Obrigado(a)'],['Please','Por favor'],['Sorry','Desculpe'],["You're welcome",'De nada']],'You’re welcome é uma resposta frequente a Thank you.'),
      o('Monte “Muito obrigado!”',['much','Thank','you','very'],'Thank you very much','Thank you very much é uma forma enfática de agradecer.'),
      l('O que a pessoa disse?','Excuse me',['Excuse me','Thank you','Good morning','See you'],'Excuse me','Excuse me é usado para pedir licença ou chamar atenção.'),
      s('Agradeça em inglês.','Thank you','O som de TH exige colocar levemente a língua entre os dentes.'),
      t('Escreva: “Com licença”.','Excuse me','Excuse me pode ser usado para chamar alguém educadamente.')
    ])
  ]},
  {id:'u2',number:'02',title:'Quem sou eu?',subtitle:'Fale sobre pessoas e características',color:'#57c7c1',icon:'🧑',lessons:[
    lesson('pronouns','Eu, você, nós','Pronomes pessoais','Identificar pronomes básicos',[
      c('Qual pronome significa “nós”?',['We','They','He','It'],'We','We significa nós.'),
      m('Associe os pronomes',[['I','Eu'],['You','Você'],['He','Ele'],['She','Ela']],'He é usado para ele; she para ela.'),
      o('Monte “Ela é estudante.”',['student','is','She','a'],'She is a student','Em afirmações simples: sujeito + verbo + complemento.'),
      l('Qual pronome aparece na frase?','They are friends',['He','They','She','We'],'They','They significa eles ou elas.'),
      s('Diga “Nós somos amigos.”','We are friends','We are pode ser contraído como we’re.'),
      t('Traduza: “Eu sou estudante.”','I am a student','I am também pode ser dito I’m.',["I'm a student"])
    ]),
    lesson('tobe','Ser ou estar','Introdução ao verbo to be','Usar am, is e are em frases simples',[
      c('Complete: “He ___ happy.”',['am','is','are','be'],'is','He, she e it normalmente usam is.'),
      m('Associe as frases com o verbo to be',[['I am','Eu sou/estou'],['She is','Ela é/está'],['We are','Nós somos/estamos'],['They are','Eles são/estão']],'I am; he/she/it is; you/we/they are.'),
      o('Monte “Eles estão em casa.”',['home','are','They','at'],'They are at home','At home significa em casa.'),
      l('Qual frase foi dita?','I am ready',['I am ready','He is ready','We are ready','They are ready'],'I am ready','I am significa eu sou/estou.'),
      s('Diga “Ela está feliz.”','She is happy','Você pode usar She’s happy.'),
      t('Complete em inglês: “Nós estamos aqui.”','We are here','Are acompanha we, you e they.',["We're here"])
    ]),
    lesson('family','Minha família','Vocabulário sobre relações','Identificar membros da família',[
      c('O que significa “brother”?',['Irmã','Irmão','Pai','Avô'],'Irmão','Brother significa irmão.'),
      m('Associe os familiares',[['Mother','Mãe'],['Father','Pai'],['Sister','Irmã'],['Brother','Irmão']],'Mother e father são usados para mãe e pai.'),
      o('Monte “Este é meu pai.”',['father','my','is','This'],'This is my father','This is... apresenta pessoas e objetos.'),
      l('Qual familiar você ouviu?','My sister is here',['Brother','Mother','Sister','Father'],'Sister','Sister significa irmã.'),
      s('Diga “Esta é minha mãe.”','This is my mother','Treine o TH em this e mother.'),
      t('Traduza: “Minha família é grande.”','My family is big','Big significa grande.')
    ])
  ]},
  {id:'u3',number:'03',title:'Meu dia a dia',subtitle:'Rotinas, horas e preferências',color:'#ffb56b',icon:'☀️',lessons:[
    lesson('routines','Todo dia','Verbos básicos no presente','Falar sobre hábitos simples',[
      c('“I eat breakfast” significa:',['Eu preparo o jantar','Eu tomo café da manhã','Eu vou dormir','Eu compro comida'],'Eu tomo café da manhã','Breakfast é café da manhã.'),
      m('Associe as ações',[['Wake up','Acordar'],['Eat','Comer'],['Study','Estudar'],['Sleep','Dormir']],'To wake up é acordar.'),
      o('Monte “Eu estudo inglês.”',['English','I','study'],'I study English','O verbo fica após o sujeito na afirmação.'),
      l('O que a pessoa faz?','I drink water',['Eat','Drink','Study','Sleep'],'Drink','Drink significa beber.'),
      s('Diga “Eu estudo todo dia.”','I study every day','Every day significa todos os dias.'),
      t('Escreva: “Eu acordo cedo.”','I wake up early','Early significa cedo.')
    ]),
    lesson('likes','Eu gosto!','Preferências com like','Dizer do que você gosta',[
      c('Como dizer “Eu gosto de música”?',['I like music','I like of music','I am like music','I likes music'],'I like music','Like vai direto ao que se gosta, sem of: I like music. Com I, o verbo fica sem -s.'),
      m('Associe palavras de preferência',[['Like','Gostar'],['Love','Amar'],['Dislike','Não gostar'],['Favorite','Favorito(a)']],'Love expressa uma preferência mais intensa que like.'),
      o('Monte “Eu gosto de café.”',['coffee','I','like'],'I like coffee','Use I like + objeto para expressar gosto.'),
      l('Qual item foi mencionado?','I love chocolate',['Coffee','Chocolate','Tea','Bread'],'Chocolate','Love expressa gostar muito.'),
      s('Diga “Eu gosto de livros.”','I like books','Books é o plural de book.'),
      t('Escreva: “Eu não gosto de chá.”','I do not like tea','Do not também pode ser contraído em don’t.',["I don't like tea"])
    ]),
    lesson('questions','Pergunte mais','Perguntas do cotidiano','Fazer perguntas simples',[
      c('Qual pergunta significa “Onde você mora?”',['Who are you?','Where do you live?','How old are you?','What do you like?'],'Where do you live?','Where pergunta onde.'),
      m('Associe as perguntas',[['Where','Onde'],['When','Quando'],['Who','Quem'],['Why','Por quê']],'Why pede uma razão ou explicação.'),
      o('Monte “Onde você trabalha?”',['you','work','do','Where'],'Where do you work','Perguntas no presente frequentemente usam do.'),
      l('Qual pergunta você ouviu?','How are you?',['Where are you?','How are you?','Who are you?','What are you?'],'How are you?','How are you? pergunta como alguém está.'),
      s('Pergunte “Como você está?”.','How are you','Uma resposta possível é I’m fine.'),
      t('Escreva: “Quem é ela?”','Who is she','Who significa quem.')
    ])
  ]},
  {id:'u4',number:'04',title:'Na cidade',subtitle:'Comida, compras e caminhos',color:'#eb81ae',icon:'🏙️',lessons:[
    lesson('food','Na cafeteria','Pedidos simples','Pedir comidas e bebidas',[
      c('Como pedir “Um café, por favor”?',['One water, please','A coffee, please','A coffee, for favor','A coffee, pleased'],'A coffee, please','A coffee, please é um pedido comum.'),
      m('Associe comidas e bebidas',[['Water','Água'],['Bread','Pão'],['Milk','Leite'],['Coffee','Café']],'Bread é pão; a pronúncia se aproxima de “bréd”.'),
      o('Monte “Eu quero água.”',['water','want','I'],'I want water','I want expressa desejo; I would like é mais educado.'),
      l('O que foi pedido?','I would like some tea',['Milk','Water','Tea','Coffee'],'Tea','I would like é uma forma polida de pedir algo.'),
      s('Peça “Água, por favor”.','Water please','Pedir com please é educado.'),
      t('Traduza: “A conta, por favor.”','The bill please','Nos EUA também é comum dizer The check, please.', ['The check please'])
    ]),
    lesson('shopping','Quanto custa?','Compras e números','Perguntar preço e quantidade',[
      c('“How much is it?” significa:',['Onde está?','Quanto custa?','Quem comprou?','Que horas são?'],'Quanto custa?','How much é usado para perguntar preço.'),
      m('Associe os números',[['One','Um'],['Two','Dois'],['Three','Três'],['Five','Cinco']],'Three tem o som inicial de TH.'),
      o('Monte “Quanto custa isto?”',['this','is','How','much'],'How much is this','This aponta para algo próximo.'),
      l('Qual número foi dito?','It costs ten dollars',['Two','Ten','Five','Twenty'],'Ten','Ten significa dez.'),
      s('Pergunte o preço.','How much is it','É uma pergunta útil em lojas e mercados.'),
      t('Escreva: “Eu quero dois livros.”','I want two books','Two significa dois.')
    ]),
    lesson('directions','Como chegar?','Localização e direções','Pedir e entender orientações básicas',[
      c('O que significa “Turn left”?',['Vire à direita','Siga reto','Vire à esquerda','Pare aqui'],'Vire à esquerda','Left é esquerda; right é direita.'),
      m('Associe direções',[['Left','Esquerda'],['Right','Direita'],['Straight','Reto'],['Near','Perto']],'Go straight significa siga em frente.'),
      o('Monte “Vá em frente.”',['straight','Go'],'Go straight','Straight significa reto.'),
      l('Que direção foi falada?','Turn right',['Left','Right','Straight','Back'],'Right','Turn right significa vire à direita.'),
      s('Pergunte “Onde fica a estação?”.','Where is the station','Station é estação.'),
      t('Traduza: “O banco fica perto.”','The bank is near','Near significa perto.')
    ])
  ]},
  {id:'u5',number:'05',title:'Conversas reais',subtitle:'Situações que você vai encontrar',color:'#75b9f6',icon:'💬',lessons:[
    lesson('weather','E o tempo?','Clima e estações','Comentar sobre o clima',[
      c('O que significa “It is raining”?',['Está ensolarado','Está chovendo','Está nevando','Está ventando'],'Está chovendo','Raining vem de rain, chuva.'),
      m('Associe o clima',[['Sunny','Ensolarado'],['Rainy','Chuvoso'],['Cold','Frio'],['Hot','Quente']],'Sunny vem de sun, sol.'),
      o('Monte “Hoje está frio.”',['cold','is','It','today'],'It is cold today','It is é comum para falar do tempo.'),
      l('Qual é a condição do tempo?','It is sunny today',['Rainy','Snowy','Windy','Sunny'],'Sunny','Sunny significa ensolarado.'),
      s('Diga “Está quente hoje.”','It is hot today','Hot significa quente.'),
      t('Traduza: “Está chovendo hoje.”','It is raining today','Para clima, usamos o sujeito it.')
    ]),
    lesson('plans','Vamos sair?','Convites e planos','Convidar alguém e responder',[
      c('O que significa “Let’s go”?',['Vamos embora','Eu fico','Espere aqui','Você chegou'],'Vamos embora','Let’s significa vamos + verbo.'),
      m('Associe cada expressão de tempo ao significado.',[['Today','Hoje'],['Tomorrow','Amanhã'],['Later','Mais tarde'],['Now','Agora']],'Tomorrow significa amanhã.'),
      o('Monte “Vamos estudar juntos.”',['together','study',"Let's"],"Let's study together",'Together significa juntos.'),
      l('Qual é o plano?','We can meet tomorrow',['Meet tomorrow','Meet today','Study now','Work later'],'Meet tomorrow','Meet significa encontrar-se.'),
      s('Convide: “Vamos tomar café.”',"Let's have coffee",'Have coffee é uma forma natural de convidar.'),
      t('Traduza: “Até amanhã!”','See you tomorrow','See you é uma despedida informal.')
    ]),
    lesson('help','Preciso de ajuda','Situações práticas','Pedir ajuda e dizer o que precisa',[
      c('Como dizer “Preciso de ajuda”?',['I need of help','I need help','I am need help','I needs help'],'I need help','Need significa precisar e vai direto ao que se precisa, sem of: I need help.'),
      m('Associe palavras úteis',[['Help','Ajuda'],['Understand','Entender'],['Repeat','Repetir'],['Slowly','Devagar']],'Please speak slowly é útil em conversas reais.'),
      o('Monte “Por favor, fale devagar.”',['slowly','speak','Please'],'Please speak slowly','Slowly significa devagar.'),
      l('O que a pessoa pediu?','Can you repeat please',['Speak louder','Repeat','Stop','Wait'],'Repeat','Repeat significa repetir.'),
      s('Peça para repetirem.','Can you repeat please','Can you...? faz um pedido educado.'),
      t('Traduza: “Eu não entendo.”','I do not understand','Uma alternativa é I don’t understand.',["I don't understand"])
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
