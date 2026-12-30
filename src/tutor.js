import {answerCourseQuestion,guideAnswer,COURSE_ACTIONS,promptMaterial} from './tutor-course.js';
import {MODEL,removeTutorCache} from './tutor-assets.js';
export const TUTOR_MODES=Object.freeze({explain:'Explicar uma dúvida',conversation:'Praticar conversa',correct:'Corrigir meu texto'});
const MAX_INPUT=600,MAX_HISTORY=6;
export const tutorInput=value=>Array.from(String(value??'').trim()).slice(0,MAX_INPUT).join('');
const limited=(x,n)=>Array.from(String(x??'')).slice(0,n).join('');
export function tutorMessages(context,mode,history,question){
 // Tom de chat: resposta direta e segura primeiro, curta, sem puxar de volta para a lição nem empurrar exercício.
 const intent={explain:'Responda em português brasileiro.',conversation:'Converse no idioma estudado, em frases do nível do aluno. Se ele errar, corrija em uma linha, em português, e siga a conversa. No máximo uma pergunta por mensagem.',correct:'Mostre primeiro a versão corrigida do texto do aluno, mantendo a intenção dele. Depois, uma linha por erro, em português. Sem nota.'}[mode]||'Responda em português brasileiro.';
 const system='Você é o tutor de '+limited(context.language,60)+' do app Fale Fácil, num chat com um aluno brasileiro (nível '+limited(context.level,8)+'). Responda com segurança qualquer dúvida sobre o idioma, mesmo que não seja da lição atual: é para isso que você está aqui. Dê a resposta já na primeira linha, sem saudação e sem introdução. Seja curto, como numa mensagem de chat: de 1 a 4 linhas. Quando ajudar, acrescente um exemplo curto com a tradução e como se pronuncia, escrito do jeito que um brasileiro leria. Se a resposta mudar com a situação (formal ou informal, região, gênero), diga isso numa frase. Não mude de assunto, não puxe a conversa de volta para a lição e não proponha exercício ou atividade, a não ser que o aluno peça. Escreva em texto simples, sem markdown, sem asteriscos e sem listas numeradas. Não dê notas nem XP. '+intent+(context.lesson?' O aluno está na lição "'+limited(context.lesson,120)+'".':'');
 const recent=(Array.isArray(history)?history:[]).filter(m=>['user','assistant'].includes(m.role)&&typeof m.content==='string').slice(-MAX_HISTORY).map(m=>({role:m.role,content:limited(m.content,300)}));
 // Always begin history with a user turn; cap the context for a compact model.
 if(recent[0]?.role==='assistant')recent.shift();
 if(recent.at(-1)?.role==='user')recent.pop();
 return [{role:'system',content:system+promptMaterial(context)},...recent,{role:'user',content:tutorInput(question)}];
}
export const canUseTutor=(env=globalThis)=>Boolean(env.isSecureContext&&env.navigator?.gpu&&env.Worker&&env.caches);
// cloud: IA online (Gemini pelo Firebase, ver tutor-cloud.js). ready() diz se dá para usar agora; generate() responde em pedaços;
// explain() traduz o erro e diz se vale cair para a IA do aparelho.
const noCloud={ready:()=>false,generate:null,explain:()=>({message:'',fallback:true})};
export function createTutor({makeWorker=()=>new Worker(new URL('./tutor-worker.js',import.meta.url),{type:'module'}),supported=()=>canUseTutor(),clearCache=()=>removeTutorCache(),onChange=()=>{},cloud=noCloud}={}){
 let worker=null,sequence=0,scope='',timer=null;
 const fresh=()=>({status:'idle',error:'',progress:0,mode:'explain',history:[],draft:'',partial:'',online:false,resume:'idle',notice:''});
 const localReady=()=>Boolean(worker)&&(view.online?view.resume==='ready':view.status==='ready');
 let view=fresh();
 const appendCourse=(question,answer)=>{update({history:[...view.history,{role:'user',content:question},{role:'assistant',content:answer.content,source:answer.source}].slice(-20),draft:'',partial:'',error:''});return true;};
 const emit=()=>onChange({...view,history:view.history.map(m=>({...m}))});
 const update=patch=>{view={...view,...patch};emit();};
 const terminate=()=>{clearTimeout(timer);timer=null;sequence++;if(worker){worker.terminate();worker=null;}};
 const fail=message=>{terminate();update({status:'error',error:message,partial:''});};
 const timeout=(ms,message)=>{clearTimeout(timer);timer=setTimeout(()=>fail(message),ms);timer?.unref?.();};
 function onMessage(event,source){
  const m=event.data;if(source!==worker||!m||m.id!==sequence)return;
  if(m.type==='progress'&&view.status==='loading')update({progress:Math.max(view.progress,Math.min(.99,Math.max(0,Number(m.progress)||0)))});
  if(m.type==='ready'&&view.status==='loading'){clearTimeout(timer);update({status:'ready',progress:1,error:''});}
  if(m.type==='token'&&view.status==='generating'&&typeof m.text==='string')update({partial:limited(view.partial+m.text,2400)});
  if(m.type==='done'&&view.status==='generating'){
   clearTimeout(timer);
   if(!view.partial.trim()){fail('A IA não respondeu. Escreva a pergunta de outro jeito e tente de novo.');return;}
   update({history:[...view.history,{role:'assistant',content:view.partial.trim()}].slice(-20),partial:'',status:'ready'});
  }
  if(m.type==='error')fail(typeof m.message==='string'?m.message.slice(0,240):'Erro na IA local.');
 }
 function askLocal(messages){
  update({status:'generating',partial:'',error:'',online:false});
  sequence++;timeout(3*60_000,'A resposta demorou demais. Tente uma pergunta mais curta.');
  try{worker.postMessage({id:sequence,type:'generate',messages});}catch{fail('Falha ao enviar a pergunta para a IA local.');}
 }
 // Online primeiro; se a internet ou a cota falharem, a IA do aparelho responde (se já estiver baixada), sem travar.
 function askCloud(history,question,messages){
  const resume=view.status==='ready'?'ready':'idle',ticket=++sequence;
  update({status:'generating',online:true,resume,draft:'',history:[...history,{role:'user',content:question}].slice(-20),partial:'',error:'',notice:''});
  Promise.resolve().then(()=>cloud.generate(messages,{onToken:t=>{if(ticket===sequence)update({partial:limited(view.partial+t,2400)});},isCurrent:()=>ticket===sequence}))
   .then(()=>{if(ticket!==sequence)return;const text=view.partial.trim();
    if(!text){update({status:resume,online:false,partial:'',error:'A IA não respondeu. Escreva a pergunta de outro jeito e tente de novo.'});return;}
    update({history:[...view.history,{role:'assistant',content:text}].slice(-20),partial:'',status:resume,online:false});})
   .catch(e=>{if(ticket!==sequence)return;const why=cloud.explain(e)||{message:'A IA online não respondeu.',fallback:true};
    if(why.fallback&&worker&&resume==='ready'){update({online:false,status:'ready',notice:why.message+' Respondendo com a IA do aparelho.'});askLocal(messages);return;}
    update({status:resume,online:false,partial:'',error:why.message+(why.fallback&&supported()?' Para usar sem internet, baixe a IA do aparelho no menu ⋯.':'')});});
  return true;
 }
 return {
  get model(){return MODEL;},get online(){return cloud.ready();},get snapshot(){return {...view,history:view.history.map(m=>({...m}))};},
  context(key){if(key!==scope){scope=key;terminate();view=fresh();emit();}},
  close(){terminate();scope='';view=fresh();emit();},
  mode(mode){if(mode!==view.mode&&Object.hasOwn(TUTOR_MODES,mode)&&!['generating','loading','clearing'].includes(view.status))update({mode,history:[],partial:'',draft:''});},
  draft(value){view.draft=limited(value,MAX_INPUT);},
  start(){
   if(['loading','ready','generating','clearing'].includes(view.status))return;
   if(!supported()){update({status:'unsupported',error:'Este navegador não disponibiliza WebGPU, armazenamento ou contexto seguro. Continue com as atividades normais.'});return;}
   terminate();update({status:'loading',progress:0,error:''});
   try{
    const w=makeWorker();worker=w;w.onmessage=e=>onMessage(e,w);w.onerror=()=>{if(worker===w)fail('A IA local não pôde iniciar. Verifique o suporte do navegador.');};
    w.onmessageerror=()=>{if(worker===w)fail('Falha de comunicação com a IA local.');};
    timeout(10*60_000,'A IA demorou demais para abrir. Tente de novo com uma internet mais estável.');
    w.postMessage({id:sequence,type:'init'});
   }catch{fail('Não deu para abrir a IA neste aparelho.');}
  },
  send(context,value){
   const question=tutorInput(value);
   if(!question||['loading','generating','clearing'].includes(view.status))return false;
   if(view.mode==='explain'){
    const answer=answerCourseQuestion(context,question);
    if(answer)return appendCourse(question,answer);
    if(!(cloud.ready()&&cloud.generate)&&(view.status!=='ready'||!worker))return appendCourse(question,{content:'Não encontrei uma resposta exata no material disponível. Use os botões da lição ou ative o tutor de IA, se o seu aparelho permitir.',source:''});
   }
   const history=view.history,messages=tutorMessages(context,view.mode,history,question);
   if(cloud.ready()&&cloud.generate)return askCloud(history,question,messages);
   if(view.status!=='ready'||!worker)return false;
   update({draft:'',history:[...history,{role:'user',content:question}].slice(-20),notice:''});askLocal(messages);
   return true;
  },
  guide(context,action){
   if(['loading','generating','clearing'].includes(view.status))return false;
   const answer=guideAnswer(context,action);
   return answer?appendCourse(COURSE_ACTIONS[action],answer):false;
  },
  stop(){if(view.online&&view.status==='generating'){sequence++;update({status:view.resume,online:false,partial:'',error:''});return;}if(!['loading','generating','ready'].includes(view.status))return;terminate();update({status:'idle',partial:'',progress:0,error:''});},
  clearConversation(){if(view.online&&view.status==='generating'){sequence++;update({history:[],partial:'',draft:'',status:view.resume,online:false,error:'',notice:''});return;}if(view.status==='generating')terminate();update({history:[],partial:'',draft:'',status:view.status==='generating'?'idle':view.status,error:''});},
  async deleteModel(){
   terminate();const ticket=sequence;update({status:'clearing',progress:0,partial:'',history:[],draft:'',error:''});
   try{await clearCache();if(ticket===sequence)update({status:'idle'});}
   catch{if(ticket===sequence)update({status:'error',error:'Não deu para apagar os arquivos da IA. Apague pelos ajustes do navegador.'});}
  }
 };
}
