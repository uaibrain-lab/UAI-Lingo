// Fala de verdade: diálogos do dia a dia com o jeito que se fala, ao lado da versão "de livro".
import {order} from './escuta-real.js';
export const FALA_LANGS=['en','fr','es','it','de','ru','ja','zh'];
const LEVELS=['A1','A2','B1','B2','C1','C2'],packs=new Map(),REGISTER={n:'neutro',i:'informal',g:'gíria'};
let host=null,lang='',level='todos',open=null,work=null;
export const falaKey=(l,id)=>`fala:${l}:${id}`;
export async function loadFala(l){if(packs.has(l))return packs.get(l);const r=await fetch(new URL(`../content/fala/${l}.json`,import.meta.url));if(!r.ok)throw Error(`Conteúdo indisponível (${r.status}).`);const p=await r.json();if(p.schemaVersion!==1||p.lang!==l)throw Error('Arquivo de fala inválido.');packs.set(l,p);return p;}
function use(l){if(l!==lang&&packs.has(l)){lang=l;level='todos';open=null;work=null;}}
export async function init(h){host=h;const l=h.lang();await loadFala(l);use(l);}
export function readFala(writing,l,id){try{const r=JSON.parse(writing?.[falaKey(l,id)]||'null');return r?.v===1&&Number.isFinite(r.total)?r:null;}catch{return null;}}
// Um exercício por expressão: alterna "como se fala?" (parte da versão de livro) e "o que significa?".
export function exercises(scene){return scene.words.map((w,i)=>{const say=i%2===0,pick=say?'expr':'pt';
 const q={prompt:say?w.formal:w.expr,answer:w[pick]};
 const others=order({prompt:q.prompt,choices:scene.words.filter(x=>x!==w).map(x=>x[pick])},scene.id).slice(0,3);
 return {...q,say,choices:order({prompt:q.prompt,choices:[q.answer,...others]},scene.id+'-r')};});}
export const screenId=()=>`fala:${open?.id||'lista'}`;
export function leave(){open=null;work=null;}
const scenes=()=>packs.get(lang)?.scenes||[];
const sub=(text,cl)=>text?`<small class="${cl}">${host.esc(text)}</small>`:'';
function talk(){const {esc,btn}=host,x=open,w=work;
 return `<div class="fala-tools">${btn('fala-play-all','♫ Ouvir a conversa','btn primary')}${btn('fala-pt',w.pt?'<b aria-hidden="true">✓</b> Tradução':'Tradução','btn secondary',`aria-pressed="${w.pt}"`)}${btn('fala-role',w.role?'<b aria-hidden="true">✓</b> Eu sou o B':'Eu sou o B','btn secondary',`aria-pressed="${w.role}"`)}</div>
 ${w.role?'<p class="muted small">Diga a fala de B em voz alta antes de revelar. Vale dizer de outro jeito.</p>':''}
 <ol class="fala-lines">${x.lines.map((l,i)=>{const hidden=w.role&&l.who==='B'&&!w.shown[i];return `<li class="fala-line ${l.who==='B'?'b':'a'}"><span class="fala-who" aria-hidden="true">${l.who}</span><div>${hidden?`<p class="fala-hint">${esc(l.pt)}</p>${btn('fala-show','Revelar fala','btn secondary',`data-index="${i}"`)}`:`<p lang="${lang}">${esc(l.text)}</p>${sub(l.reading,'fala-reading')}${w.pt?sub(l.pt,'fala-meaning'):''}`}</div>${hidden?'':btn('fala-play','♫','btn secondary fala-say',`data-index="${i}" aria-label="Ouvir a fala ${i+1}"`)}</li>`;}).join('')}</ol>`;}
function quiz(){const {esc,btn}=host,w=work,list=exercises(open),ready=list.every((q,i)=>w.answers[i]),right=list.filter((q,i)=>w.answers[i]===q.answer).length;
 return `<section class="simple-section"><h2>Agora é com você</h2>${list.map((q,i)=>`<fieldset class="reading-question"><legend>${i+1}. ${q.say?'No dia a dia, como se diria':'O que quer dizer'} “<span lang="${lang}">${esc(q.prompt)}</span>”?</legend>${q.choices.map(c=>`<button class="reading-option ${w.answers[i]===c?'selected':''} ${w.graded?c===q.answer?'expected':w.answers[i]===c?'real-wrong':'':''}" data-action="fala-pick" data-index="${i}" data-value="${esc(c)}" lang="${q.say?lang:'pt-BR'}" aria-pressed="${w.answers[i]===c}" ${w.graded?'disabled':''}>${esc(c)}</button>`).join('')}${w.graded&&w.answers[i]!==q.answer?`<p class="reading-feedback">A resposta é “${esc(q.answer)}”.</p>`:''}</fieldset>`).join('')}
 ${w.graded?`<p class="real-score" role="status"><strong>${right} de ${list.length}</strong> certas.</p><div class="tcf-row">${btn('fala-list','Escolher outra cena','btn primary')}${btn('fala-again','Refazer','btn secondary')}</div>`:btn('fala-grade','Conferir','btn primary',ready?'':'disabled')}</section>`;}
function detail(){const {esc,btn}=host,x=open;
 return `<div class="page-heading"><div>${btn('fala-list','← Fala de verdade','btn text')}<span class="eyebrow">${x.level}</span><h1>${esc(x.title)}</h1><p>${esc(x.setting)}. O áudio usa a voz do seu aparelho.</p></div></div>
 <section class="white-panel" id="fala-talk">${talk()}</section>
 <section class="simple-section"><h2>Como se fala × como está no livro</h2><dl class="fala-words">${x.words.map((w,i)=>`<div><dt><span lang="${lang}">${esc(w.expr)}</span>${sub(w.reading,'fala-reading')}<em class="fala-reg ${w.reg}">${REGISTER[w.reg]}</em></dt><dd>${esc(w.pt)}</dd><dd class="fala-formal">De livro: <span lang="${lang}">${esc(w.formal)}</span></dd><dd class="fala-say-cell">${btn('fala-word','♫','btn secondary fala-say',`data-index="${i}" aria-label="Ouvir a expressão ${i+1}"`)}</dd></div>`).join('')}</dl>${x.notes.map(n=>`<p class="fala-note">${esc(n)}</p>`).join('')}</section>
 <div id="fala-quiz">${quiz()}</div>`;}
function home(){const {esc,btn}=host,all=scenes(),w=host.writing(),list=all.filter(x=>level==='todos'||x.level===level),done=all.filter(x=>readFala(w,lang,x.id)).length;
 return `<div class="page-heading"><div><span class="eyebrow">💬 FALA DE VERDADE</span><h1>Como as pessoas falam</h1><p>Cenas do dia a dia com contrações, gírias e o jeito natural de responder. ${done} de ${all.length} feitas.</p></div></div>
 <div class="video-filters" role="group" aria-label="Filtrar por nível">${['todos',...LEVELS.filter(l=>all.some(x=>x.level===l))].map(l=>btn('fala-level',l==='todos'?'Todos os níveis':l,`btn ${level===l?'primary':'secondary'}`,`data-id="${l}" aria-pressed="${level===l}"`)).join('')}</div>
 <div class="tcf-grid real-grid">${list.map(x=>{const r=readFala(w,lang,x.id);return `<button class="theme-card" data-action="fala-open" data-id="${x.id}"><small>${x.level} · ${esc(x.setting)}</small><strong>${esc(x.title)}</strong><small lang="${lang}">${esc(x.words.slice(0,3).map(y=>y.expr).join(' · '))}</small>${r?`<small>✓ ${r.correct} de ${r.total}</small>`:''}</button>`;}).join('')}</div>`;}
export const render=()=>{use(host.lang());return open?detail():home();};
const patch=(id,html,focus)=>{const el=document.getElementById(id);if(!el)return host.render();el.innerHTML=html();if(focus)el.querySelector(focus)?.focus?.();};
export function action(name,el){const id=el?.dataset?.id,i=Number(el?.dataset?.index);
 switch(name){
  case 'fala-open':open=scenes().find(x=>x.id===id)||null;work={answers:[],shown:[],graded:false,pt:true,role:false};break;
  case 'fala-list':host.stop();leave();break;
  case 'fala-level':level=id;break;
  case 'fala-play':if(open)host.speak(open.lines[i].text);return;
  case 'fala-word':if(open)host.speak(open.words[i].expr.replace(/[〜.…]+/g,' ').trim());return;
  case 'fala-play-all':if(open)host.conversation(open.lines.map(l=>({speaker:l.who,text:l.text})));return;
  case 'fala-pt':work.pt=!work.pt;patch('fala-talk',talk,'[data-action="fala-pt"]');return;
  case 'fala-role':work.role=!work.role;work.shown=[];host.stop();patch('fala-talk',talk,'[data-action="fala-role"]');return;
  case 'fala-show':work.shown[i]=true;patch('fala-talk',talk,`[data-action="fala-play"][data-index="${i}"]`);return;
  case 'fala-pick':if(!work||work.graded)return;work.answers[i]=el.dataset.value;patch('fala-quiz',quiz,`[data-index="${i}"][aria-pressed="true"]`);return;
  case 'fala-grade':{if(!work||work.graded)return;work.graded=true;const list=exercises(open),correct=list.filter((q,n)=>work.answers[n]===q.answer).length,first=!readFala(host.writing(),lang,open.id);
   host.save(falaKey(lang,open.id),JSON.stringify({v:1,correct,total:list.length,at:Date.now()}),{correct,total:list.length,first});patch('fala-quiz',quiz,'[data-action="fala-list"]');return;}
  case 'fala-again':work={...work,answers:[],graded:false};patch('fala-quiz',quiz);return;
  default:return;
 }
 host.render();window.scrollTo?.(0,0);}
