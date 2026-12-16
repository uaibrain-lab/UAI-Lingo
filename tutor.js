import {answerCourseQuestion,guideAnswer,COURSE_ACTIONS,promptMaterial} from './tutor-course.js';
import {MODEL,removeTutorCache} from './tutor-assets.js';
export const TUTOR_MODES=Object.freeze({explain:'Explicar uma dúvida',conversation:'Praticar conversa',correct:'Corrigir meu texto'});
const MAX_INPUT=600,MAX_HISTORY=6;
export const tutorInput=value=>Array.from(String(value??'').trim()).slice(0,MAX_INPUT).join('');
const limited=(x,n)=>Array.from(String(x??'')).slice(0,n).join('');
export function tutorMessages(context,mode,history,question){
 const intent={explain:'Explique a dúvida em português brasileiro. Dê 1 ou 2 exemplos no idioma estudado e uma atividade curta.',conversation:'Converse principalmente no idioma estudado, em frases adequadas ao nível, corrigindo erros com breves explicações em português. Faça uma pergunta por turno.',correct:'Preserve a intenção do aluno. Mostre a versão corrigida, explique os erros em português e ofereça uma alternativa natural, sem inventar uma nota.'}[mode]||'Explique em português com exemplos.';
 const system='Você é um tutor experimental de idiomas do UAI-Lingo. Seja breve, respeitoso e didático. Não invente regras; se houver dúvida, diga que não tem certeza. Não atribua notas, XP ou certificação. '+intent+' Idioma: '+limited(context.language,60)+'; nível de estudo: '+limited(context.level,8)+'. Lição de referência: '+limited(context.lesson,120)+'.';
 const recent=(Array.isArray(history)?history:[]).filter(m=>['user','assistant'].includes(m.role)&&typeof m.content==='string').slice(-MAX_HISTORY).map(m=>({role:m.role,content:limited(m.content,300)}));
 // Always begin history with a user turn; cap the context for a compact model.
 if(recent[0]?.role==='assistant')recent.shift();
 if(recent.at(-1)?.role==='user')recent.pop();
 return [{role:'system',content:system+promptMaterial(context)},...recent,{role:'user',content:tutorInput(question)}];
}
export const canUseTutor=(env=globalThis)=>Boolean(env.isSecureContext&&env.navigator?.gpu&&env.Worker&&env.caches);
export function createTutor({makeWorker=()=>new Worker(new URL('./tutor-worker.js',import.meta.url),{type:'module'}),supported=()=>canUseTutor(),clearCache=()=>removeTutorCache(),onChange=()=>{}}={}){
 let worker=null,sequence=0,scope='',timer=null;
 const fresh=()=>({status:'idle',error:'',progress:0,mode:'explain',history:[],draft:'',partial:''});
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
   if(!view.partial.trim()){fail('O modelo não produziu uma resposta. Reformule a pergunta e tente novamente.');return;}
   update({history:[...view.history,{role:'assistant',content:view.partial.trim()}].slice(-20),partial:'',status:'ready'});
  }
  if(m.type==='error')fail(typeof m.message==='string'?m.message.slice(0,240):'Erro na IA local.');
 }
 return {
  get model(){return MODEL;},get snapshot(){return {...view,history:view.history.map(m=>({...m}))};},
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
    timeout(10*60_000,'O carregamento demorou demais. Tente novamente em uma conexão estável.');
    w.postMessage({id:sequence,type:'init'});
   }catch{fail('Não foi possível abrir o motor de IA local.');}
  },
  send(context,value){
   const question=tutorInput(value);
   if(!question||['loading','generating','clearing'].includes(view.status))return false;
   if(view.mode==='explain'){
    const answer=answerCourseQuestion(context,question);
    if(answer)return appendCourse(question,answer);
    if(view.status!=='ready'||!worker)return appendCourse(question,{content:'Não encontrei uma resposta exata no material disponível. Use os atalhos da lição ou ative a IA local, se seu dispositivo for compatível.',source:''});
   }
   if(view.status!=='ready'||!worker)return false;
   const history=view.history;
   const messages=tutorMessages(context,view.mode,history,question);
   update({status:'generating',draft:'',history:[...history,{role:'user',content:question}].slice(-20),partial:'',error:''});
   sequence++;timeout(3*60_000,'A resposta demorou demais. Tente uma pergunta mais curta.');
   try{worker.postMessage({id:sequence,type:'generate',messages});}catch{fail('Falha ao enviar a pergunta para a IA local.');}
   return true;
  },
  guide(context,action){
   if(['loading','generating','clearing'].includes(view.status))return false;
   const answer=guideAnswer(context,action);
   return answer?appendCourse(COURSE_ACTIONS[action],answer):false;
  },
  stop(){if(!['loading','generating','ready'].includes(view.status))return;terminate();update({status:'idle',partial:'',progress:0,error:''});},
  clearConversation(){if(view.status==='generating')terminate();update({history:[],partial:'',draft:'',status:view.status==='generating'?'idle':view.status,error:''});},
  async deleteModel(){
   terminate();const ticket=sequence;update({status:'clearing',progress:0,partial:'',history:[],draft:'',error:''});
   try{await clearCache();if(ticket===sequence)update({status:'idle'});}
   catch{if(ticket===sequence)update({status:'error',error:'Não foi possível limpar o cache. Use os ajustes de armazenamento do navegador.'});}
  }
 };
}
