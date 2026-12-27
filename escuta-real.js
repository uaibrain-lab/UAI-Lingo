// Escuta real: gravações humanas (músicas, histórias, notícias, filmes, palestras) tocadas direto da fonte original.
// O app não copia áudio nem vídeo. Só o texto livre e as perguntas próprias ficam em content/real/<idioma>.json.
export const REAL_LANGS=['en','fr','es','it','de','ru','ja','zh'];
export const KINDS={palavras:['◔','Palavras'],musica:['♫','Música'],historia:['◉','História'],noticia:['▤','Notícia'],filme:['▶','Filme'],palestra:['✦','Palestra TED'],discurso:['🎙','Discurso'],entrevista:['❝','Entrevista']};
const LEVELS=['A1','A2','B1','B2','C1','C2'],packs=new Map();
let host=null,lang='',level='todos',kind='todos',open=null,work=null;
export const realKey=(l,id)=>`real:${l}:${id}`;
export async function loadReal(l){if(packs.has(l))return packs.get(l);const r=await fetch(new URL(`./content/real/${l}.json`,import.meta.url));if(!r.ok)throw Error(`Escuta indisponível (${r.status}).`);const p=await r.json();if(p.schemaVersion!==1||p.lang!==l)throw Error('Arquivo de escuta inválido.');packs.set(l,p);return p;}
export async function init(h){host=h;const l=h.lang();await loadReal(l);use(l);}
function use(l){if(l!==lang&&packs.has(l)){lang=l;open=null;work=null;level='todos';kind='todos';}}
export function readReal(writing,l,id){try{const r=JSON.parse(writing?.[realKey(l,id)]||'null');return r?.v===1&&Number.isFinite(r.total)?r:null;}catch{return null;}}
const fold=s=>String(s??'').normalize('NFC').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}' -]/gu,'').replace(/\s+/g,' ').trim(),bare=s=>fold(s).normalize('NFD').replace(/(?<!и)\u0306|[\u0300-\u0305\u0307-\u036f]/g,'');
// certo; quase (faltou acento, vale como certo com aviso); errado
export const gradeGap=(answer,typed,alt=[])=>!fold(typed)?'errado':[answer,...alt].some(a=>fold(a)===fold(typed))?'certo':bare(answer)===bare(typed)?'quase':'errado';
export const order=(q,seed)=>{const key=s=>{let x=2166136261;for(const c of seed+q.prompt+s){x^=c.codePointAt(0);x=Math.imul(x,16777619);}x^=x>>>13;return Math.imul(x,1540483477)>>>0;};return q.choices.map(c=>[key(c),c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);};
export function score(item,answers,typed){const right=item.questions.filter((q,i)=>answers[i]===q.answer).length+item.gaps.filter((g,i)=>gradeGap(g.answer,typed[i],g.alt)!=='errado').length;return {correct:right,total:item.questions.length+item.gaps.length};}
const items=()=>packs.get(lang)?.items||[];
export const screenId=()=>`real:${open?.id||'lista'}`;
function player(x){const {esc,btn}=host,m=x.media;
 if(m.type==='clips')return `<p>Toque em ♫ para ouvir cada palavra.</p><p id="real-error" class="study-plan-warning" role="status" hidden></p>`;
 if(m.type==='ted')return `<div id="real-player" class="real-player">${btn('real-ted','▶ Carregar o vídeo do TED','btn primary')}<p class="muted small">O vídeo vem direto do TED e só carrega quando você toca aqui.</p></div>`;
 const tag=m.type,src=m.src.map(u=>`<source src="${esc(u)}"${/\.webm(#|$)/.test(u)?' type="video/webm"':/\.mov(#|$)/.test(u)?' type="video/mp4"':/\.mp3$/.test(u)?' type="audio/mpeg"':/\.flac$/.test(u)?' type="audio/flac"':' type="audio/ogg"'}>`).join('');
 return `<div id="real-player" class="real-player"><${tag} id="real-media" controls preload="none" ${tag==='video'?'playsinline':''} aria-label="${esc(x.title)}">${src}</${tag}><div class="real-speed" role="group" aria-label="Velocidade">${[['0.75','Devagar'],['1','Normal']].map(([v,t])=>`<button class="btn secondary" data-action="real-speed" data-id="${v}" aria-pressed="${v==='1'}">${t}</button>`).join('')}${btn('real-back5','↺ 5 segundos','btn secondary')}</div><p id="real-error" class="study-plan-warning" role="status" hidden></p></div>`;}
function workArea(){const {esc,btn}=host,x=open,w=work,ready=x.questions.every((q,i)=>w.answers[i]),words=x.kind==='palavras',l=lang,cl=words?'pt-BR':lang;
 const listen=(kind,i)=>btn('real-clip','♫ Ouvir','btn secondary real-clip',`data-kind="${kind}" data-index="${i}" aria-label="Ouvir a gravação ${i+1}"`);
 const right=x.questions.filter((q,i)=>w.answers[i]===q.answer).length,gapsRight=x.gaps.filter((g,i)=>gradeGap(g.answer,w.typed[i],g.alt)!=='errado').length;
 return `<section class="simple-section"><h2>Entenda</h2><p class="muted">Ouça uma vez sem parar e responda. Pode voltar ao áudio quando quiser.</p>
 ${x.questions.map((q,i)=>`<fieldset class="reading-question"><legend lang="${cl}">${i+1}. ${esc(q.prompt)}</legend>${q.clip?listen('q',i):''}${order(q,x.id).map(c=>`<button class="reading-option ${w.answers[i]===c?'selected':''} ${w.graded?c===q.answer?'expected':w.answers[i]===c?'real-wrong':'':''}" data-action="real-pick" data-index="${i}" data-value="${esc(c)}" lang="${cl}" aria-pressed="${w.answers[i]===c}" ${w.graded?'disabled':''}>${esc(c)}</button>`).join('')}${w.graded?`<p class="reading-feedback"><strong>${w.answers[i]===q.answer?'✓ Certo.':'A resposta é “'+esc(q.answer)+'”.'}</strong> ${esc(q.why)}</p>`:''}</fieldset>`).join('')}
 ${w.graded?`<p class="real-score" role="status"><strong>${right} de ${x.questions.length}</strong> na compreensão.</p>`:btn('real-grade','Conferir respostas','btn primary',ready?'':'disabled')}</section>
 ${w.graded&&x.gaps.length?`<section class="simple-section"><h2>Escreva o que ouviu</h2><p class="muted">Ouça de novo e ${words?'escreva a palavra':'complete com a palavra que falta'}.</p><div class="real-gaps">${x.gaps.map((g,i)=>{const r=w.checked?gradeGap(g.answer,w.typed[i],g.alt):'';return `<div class="real-gap-row">${g.clip?listen('g',i):''}<label class="real-gap ${r}"><span lang="${l}">${esc(g.before)}<input type="text" id="real-gap-${i}" data-gap="${i}" value="${esc(w.typed[i]||'')}" lang="${l}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" size="${Math.max(8,g.answer.length+2)}" aria-label="${words?'Palavra da gravação':'Palavra que falta, trecho'} ${i+1}" ${w.checked?'readonly':''}>${esc(g.after)}</span>${r?`<small>${r==='certo'?'✓ Certo':r==='quase'?`Quase: atenção ao acento. ${esc(g.answer)}`:`A palavra é ${esc(g.answer)}`}</small>`:''}</label></div>`;}).join('')}</div>${w.checked?`<p class="real-score" role="status"><strong>${gapsRight} de ${x.gaps.length}</strong> no ditado.</p>`:btn('real-check','Conferir ditado','btn primary')}</section>`:''}
 ${w.graded&&(w.checked||!x.gaps.length)?`<section class="simple-section"><h2>Palavras para guardar</h2><dl class="real-words">${x.words.map(([a,b],i)=>`<div><dt lang="${l}">${esc(a)}</dt><dd>${esc(b)}</dd>${words?`<dd><a href="${esc(x.questions[i].clip.page)}" target="_blank" rel="noopener noreferrer">${esc(x.questions[i].clip.by)} ↗</a></dd>`:''}</div>`).join('')}</dl>${x.text?`<details class="real-text"><summary>Ler o texto enquanto ouve</summary><div lang="${l}">${x.text.split('\n').map(p=>`<p>${esc(p)}</p>`).join('')}</div></details>`:words?'':`<p><a href="${esc(x.page)}" target="_blank" rel="noopener noreferrer">Ler a transcrição no site do TED ↗</a></p>`}<div class="tcf-row">${btn('real-list','Escolher outra gravação','btn primary')}${btn('real-again','Refazer','btn secondary')}</div></section>`:''}`;}
function detail(){const {esc,btn}=host,x=open,k=KINDS[x.kind];
 return `<div class="page-heading"><div>${btn('real-list','← Escuta real','btn text')}<span class="eyebrow">${k[0]} ${k[1].toUpperCase()} · ${x.level}</span><h1 lang="${lang}">${esc(x.title)}</h1><p>${esc(x.intro)}</p></div></div>
 ${host.offline()?'<p class="study-plan-warning" role="status">Você está sem internet. A gravação toca direto da fonte e precisa de conexão.</p>':''}
 <section class="white-panel">${player(x)}<p class="muted small">${esc(x.credit)}. <a href="${esc(x.page)}" target="_blank" rel="noopener noreferrer">Ver a fonte ↗</a></p></section><div id="real-work">${workArea()}</div>`;}
function home(){const {esc,btn}=host,all=items(),w=host.writing(),have=LEVELS.filter(l=>all.some(x=>x.level===l)),kinds=Object.keys(KINDS).filter(k=>all.some(x=>x.kind===k)),list=all.filter(x=>(level==='todos'||x.level===level)&&(kind==='todos'||x.kind===kind)),done=all.filter(x=>readReal(w,lang,x.id)).length;
 const chips=(act,cur,opts,label)=>`<div class="video-filters" role="group" aria-label="${label}">${opts.map(([v,t])=>btn(act,t,cur===v?'btn primary':'btn secondary',`data-id="${v}" aria-pressed="${cur===v}"`)).join('')}</div>`;
 return `<div class="page-heading"><div><span class="eyebrow">🎧 ESCUTA REAL</span><h1>Gente de verdade falando</h1><p>${((l)=>{const t=l.length>1?l.slice(0,-1).join(', ')+' e '+l.at(-1):l.join('');return t.charAt(0).toUpperCase()+t.slice(1);})(kinds.map(k=>({palavras:'palavras',musica:'músicas',historia:'histórias',noticia:'notícias',filme:'vídeos',palestra:'palestras',discurso:'discursos',entrevista:'entrevistas'})[k]).filter(Boolean))} com voz humana, tocados direto da fonte. Você ouve, responde e completa o que faltou. ${done} de ${all.length} feitas.</p></div></div>
 ${host.offline()?'<p class="study-plan-warning" role="status">Você está sem internet. As gravações precisam de conexão para tocar.</p>':''}
 ${chips('real-level',level,[['todos','Todos os níveis'],...have.map(l=>[l,l])],'Filtrar por nível')}${chips('real-kind',kind,[['todos','Tudo'],...kinds.map(k=>[k,KINDS[k][1]])],'Filtrar por tipo')}
 <div class="tcf-grid real-grid">${list.map(x=>{const r=readReal(w,lang,x.id);return `<button class="theme-card" data-action="real-open" data-id="${x.id}"><small>${KINDS[x.kind][0]} ${KINDS[x.kind][1]} · ${x.level}</small><strong lang="${lang}">${esc(x.title)}</strong><small>${r?`✓ ${r.correct} de ${r.total}`:`${x.questions.length} perguntas${x.gaps.length?' e ditado':''}`}</small></button>`;}).join('')||'<p>Nada com esses filtros.</p>'}</div>`;}
export const render=()=>{use(host.lang());return open?detail():home();};
const patch=focus=>{const el=document.getElementById('real-work');if(!el)return host.render();el.innerHTML=workArea();if(focus)el.querySelector(focus)?.focus?.();};
const fresh=()=>({answers:[],typed:[],graded:false,checked:false});
function finish(){const s=score(open,work.answers,work.typed),before=readReal(host.writing(),lang,open.id);host.save(realKey(lang,open.id),JSON.stringify({v:1,correct:s.correct,total:s.total,at:Date.now()}),{...s,first:!before});}
export function leave(){voice?.pause();open=null;work=null;}
export function input(el){if(work&&el.dataset?.gap!==undefined)work.typed[Number(el.dataset.gap)]=el.value.slice(0,80);}
export function mediaError(el){const m=document.getElementById('real-media');if(!m||(el!==m&&!m.contains(el)))return;if(el!==m&&el!==m.lastElementChild)return;const p=document.getElementById('real-error');if(p){p.hidden=false;p.textContent=host.offline()?'Sem internet: a gravação não pôde tocar.':'A fonte não respondeu agora. Tente de novo em instantes ou abra a página da fonte logo abaixo.';}}
let voice=null;
function playClip(clip,n=0){voice?.pause();const err=document.getElementById('real-error');if(err)err.hidden=true;voice=new Audio(clip.src[n]);
 voice.play().catch(e=>{if(e?.name==='AbortError')return;if(n+1<clip.src.length)return playClip(clip,n+1);const p=document.getElementById('real-error');if(p){p.hidden=false;p.textContent=host.offline()?'Sem internet: a gravação não pôde tocar.':'A fonte não respondeu agora. Tente de novo em instantes.';}});}
export function action(name,el){const id=el?.dataset?.id,m=document.getElementById('real-media');
 switch(name){
  case 'real-clip':{const g=el.dataset.kind==='g',item=(g?open?.gaps:open?.questions)?.[Number(el.dataset.index)];if(item?.clip)playClip(item.clip);return;}
  case 'real-open':open=items().find(x=>x.id===id)||null;work=fresh();break;
  case 'real-list':leave();break;
  case 'real-level':level=id;break;
  case 'real-kind':kind=id;break;
  case 'real-pick':if(!work||work.graded)return;work.answers[Number(el.dataset.index)]=el.dataset.value;patch(`[data-index="${el.dataset.index}"][aria-pressed="true"]`);return;
  case 'real-grade':if(!work||work.graded)return;work.graded=true;if(!open.gaps.length)finish();patch('.real-score');return;
  case 'real-check':if(!work||work.checked)return;work.checked=true;finish();patch();return;
  case 'real-again':work=fresh();break;
  case 'real-speed':if(m){m.playbackRate=Number(id);for(const b of el.parentElement.querySelectorAll('[data-action="real-speed"]'))b.setAttribute('aria-pressed',String(b===el));}return;
  case 'real-back5':if(m)m.currentTime=Math.max(open.media.start||0,m.currentTime-5);return;
  case 'real-ted':{const box=document.getElementById('real-player');if(box)box.innerHTML=`<iframe class="real-ted" src="${host.esc(open.media.src[0])}" title="${host.esc(open.title)}" allow="fullscreen; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;return;}
 }
 host.render();window.scrollTo?.(0,0);}
