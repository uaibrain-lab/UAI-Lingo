// Conversa e escrita guiadas (espanhol, italiano, alemão, russo, japonês e chinês).
// Sem nota automática: o aluno responde, compara com um exemplo e revisa.
export const OFICINA_LANGS=['es','it','de','ru','ja','zh'];
const LEVELS=['A1','A2','B1','B2','C1','C2'],packs=new Map();
let host=null,view={mode:'',lang:'',id:null,step:0,level:'todos',shown:false},work=null;
export const officeKey=(lang,kind,id)=>`of:${lang}:${kind}:${id}`;
export async function load(lang){if(packs.has(lang))return packs.get(lang);const r=await fetch(new URL(`../content/oficinas/${lang}.json`,import.meta.url));if(!r.ok)throw Error(`Oficina indisponível (${r.status}).`);const p=await r.json();if(p.schemaVersion!==1||p.lang!==lang)throw Error('Arquivo de oficina inválido.');packs.set(lang,p);return p;}
export async function init(h){host=h;await load(h.lang());}
export function read(writing,lang,kind,id){try{const r=JSON.parse(writing?.[officeKey(lang,kind,id)]||'null');return r?.v===1?r:null;}catch{return null;}}
const fold=s=>String(s??'').normalize('NFC').toLocaleLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ');
export const found=(text,keys)=>{const t=fold(text);return {used:keys.filter(k=>t.includes(fold(k))),missing:keys.filter(k=>!t.includes(fold(k)))};};
// Japonês e chinês não separam palavras: contamos caracteres (cerca de dois por palavra em japonês, pouco mais de um em chinês).
export const size=(text,lang)=>lang==='ja'||lang==='zh'?(String(text).match(/[\p{L}\p{N}]/gu)||[]).length:(String(text).match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)||[]).length;
export const goal=(task,lang)=>lang==='ja'?task.min*2:lang==='zh'?Math.round(task.min*1.2):task.min;
const unit=lang=>lang==='ja'||lang==='zh'?'caracteres':'palavras';
export function leave(){save(false);view={...view,id:null,step:0,shown:false};work=null;}
export const screenId=()=>`of:${view.mode}:${view.id||'lista'}:${view.step}`;
const pack=()=>packs.get(view.lang),list=()=>pack()?.[view.mode==='talk'?'conversations':'writing']||[],item=()=>list().find(x=>x.id===view.id);
// Rumo alternativo (se a conversa tiver um): o interlocutor diz outra coisa nos turnos 2 e 3.
export const turnsFor=(x,path)=>path==='alt'&&x?.alt?[x.turns[0],...x.alt.turns]:x.turns;
const turns=x=>turnsFor(x,work?.path);
function save(required){
 if(!work||!view.id||!host)return;
 const value=view.mode==='talk'?{v:1,a:work.answers,done:work.done,...(work.path==='alt'?{p:'alt'}:{})}:{v:1,t:work.text,c:work.checks};
 const empty=view.mode==='talk'?!work.answers.some(Boolean)&&work.path!=='alt':!work.text.trim()&&!work.checks.some(Boolean);
 const key=officeKey(view.lang,view.mode==='talk'?'c':'w',view.id),next=JSON.stringify(value),old=host.writing()[key];
 if((empty&&old===undefined)||old===next)return;
 if(required||!empty||old!==undefined)host.save(key,next);
}
function open(id){
 view={...view,id,step:0,shown:false};const x=item();if(!x){view.id=null;return;}
 const saved=read(host.writing(),view.lang,view.mode==='talk'?'c':'w',id);
 work=view.mode==='talk'?{answers:x.turns.map((_,i)=>String(saved?.a?.[i]||'')),done:!!saved?.done,path:saved?.p==='alt'&&x.alt?'alt':'main'}:{text:String(saved?.t||''),checks:x.criteria.map((_,i)=>!!saved?.c?.[i])};
}
const reading=text=>text?`<small class="muted" style="display:block">${host.esc(text)}</small>`:'';
const sample=(said,read,pt)=>`<p lang="${view.lang}">${host.esc(said)}</p>${reading(read)}<details><summary>Tradução</summary><p>${host.esc(pt)}</p></details>`;
const hints=(text,keys)=>{const f=found(text,keys),esc=host.esc,chips=a=>a.map(k=>`<span lang="${view.lang}">${esc(k)}</span>`).join(' · ');
 return `<p class="muted small">${f.used.length?'Você usou: '+chips(f.used)+'. ':''}${f.missing.length?'Do exemplo, experimente também: '+chips(f.missing)+'.':'Todas as expressões de referência aparecem.'}</p>`;};
function home(){
 const {esc,btn}=host,talk=view.mode==='talk',all=list(),kind=talk?'c':'w',w=host.writing(),shown=all.filter(x=>view.level==='todos'||x.level===view.level);
 return `<div class="page-heading"><div><span class="eyebrow">${talk?'🎙 SUA VEZ DE FALAR':'✎ SUA VEZ DE ESCREVER'}</span><h1>${talk?'Conversas guiadas':'Escrita guiada'}</h1><p>${talk?'Ouça, responda no idioma do curso (digitando ou ditando) e compare com um exemplo. São três falas por conversa.':'Escreva, confira os critérios e só depois compare com o modelo.'} Sem nota automática.</p></div></div>
 <div class="video-filters" role="group" aria-label="Filtrar por nível">${['todos',...LEVELS].map(l=>btn('of-level',l==='todos'?'Todos':l,`btn ${view.level===l?'primary':'secondary'}`,`data-id="${l}" aria-pressed="${view.level===l}"`)).join('')}</div>
 <div class="tcf-grid">${shown.map(x=>{const r=read(w,view.lang,kind,x.id),n=talk?(r?.a?.filter(Boolean).length||0):size(r?.t||'',view.lang);return `<button class="theme-card" data-action="of-open" data-id="${x.id}"><small>${x.level} · ${esc(talk?x.setting:x.genre)}</small><strong>${esc(x.title)}</strong><small>${talk?(r?.done?'✓ Concluída':n?`${n} de 3 falas`:esc(x.objective)):(n?`${n} ${unit(view.lang)} salvas`:esc(x.situation))}</small></button>`;}).join('')}</div>`;}
function talkView(){
 const {esc,btn}=host,x=item(),lang=view.lang,back=btn('of-list','← Conversas','btn text');
 if(view.step>=x.turns.length)return `<div class="page-heading"><div>${back}<span class="eyebrow">${x.level} · CONVERSA CONCLUÍDA</span><h1>${esc(x.title)}</h1></div></div>
 ${turns(x).map((t,i)=>`<section class="white-panel"><p lang="${lang}"><strong>${esc(x.partner)}:</strong> ${esc(t.line)}</p><p lang="${lang}"><strong>Você:</strong> ${esc(work.answers[i]||'—')}</p><p class="muted">Exemplo: <span lang="${lang}">${esc(t.answer)}</span></p></section>`).join('')}
 <div class="tcf-row">${btn('of-list','Escolher outra conversa','btn primary')}${btn('of-restart','Praticar de novo','btn secondary')}</div>`;
 const t=turns(x)[view.step];
 return `<div class="page-heading"><div>${back}<span class="eyebrow">${x.level} · ${esc(x.setting.toUpperCase())} · FALA ${view.step+1} DE ${x.turns.length}</span><h1>${esc(x.title)}</h1><p>${esc(x.objective)} Você é: ${esc(x.role.toLowerCase())}.</p></div></div>
 <section class="white-panel"><p><strong>${esc(x.partner)}</strong></p><p lang="${lang}" style="font-size:1.25rem">${esc(t.line)}</p>${reading(t.lineReading)}<details><summary>Tradução</summary><p>${esc(t.linePt)}</p></details>${btn('of-hear','▶ Ouvir fala','btn secondary','data-id="line"')}<p class="muted small">Voz sintetizada do seu aparelho.</p></section>
 <section class="white-panel speaking-reply"><h2>Sua resposta</h2><p>${esc(t.task)}</p><details><summary>Preciso de uma dica</summary><p>${esc(t.tip)}</p></details>
 <label for="of-text" class="speaking-label">O que você diria?</label><textarea id="of-text" data-of="answer" lang="${lang}" rows="4" maxlength="600" style="width:100%">${esc(work.answers[view.step])}</textarea>
 <div class="tcf-row">${host.canDictate()?btn('of-dictate','🎙 Ditar','btn secondary'):''}${btn('of-compare','Comparar com um exemplo','btn primary')}</div><p id="of-status" class="muted small" role="status" aria-live="polite"></p></section>
 ${view.shown?`<section class="white-panel" id="of-model"><h2>Um jeito de responder</h2>${sample(t.answer,t.answerReading,t.answerPt)}${btn('of-hear','▶ Ouvir exemplo','btn secondary','data-id="answer"')}${work.answers[view.step].trim()?hints(work.answers[view.step],t.keys):'<p class="muted small">Tente escrever a sua resposta antes de copiar o exemplo.</p>'}${view.step===0&&x.alt?`<div class="speaking-branch"><h3>Como deseja continuar?</h3><p>Escolha uma direção. Não há opção certa: a próxima fala será diferente.</p><div class="speaking-branch-options">${[['main','Seguir conversa original','Continue como antes.'],['alt',x.alt.label,x.alt.description]].map(([p,label,d])=>`<button type="button" data-action="of-path" data-id="${p}" aria-pressed="${work.path===p}" class="speaking-branch-option ${work.path===p?'selected':''}"><strong>${esc(label)}</strong><small>${esc(d)}</small></button>`).join('')}</div></div>`:''}${btn('of-next',view.step===x.turns.length-1?'Concluir conversa':'Próxima fala →','btn primary')}</section>`:''}`;}
function writeView(){
 const {esc,btn}=host,x=item(),lang=view.lang,n=size(work.text,lang),min=goal(x,lang);
 return `<div class="page-heading"><div>${btn('of-list','← Propostas','btn text')}<span class="eyebrow">${x.level} · ${esc(x.genre.toUpperCase())}</span><h1>${esc(x.title)}</h1><p>${esc(x.situation)}</p></div></div>
 <section class="white-panel writing-workshop of-writing"><p><strong>Sua tarefa:</strong> ${esc(x.task)}</p><details open><summary>Plano sugerido</summary><ol>${x.plan.map(p=>`<li>${esc(p)}</li>`).join('')}</ol></details>
 <label for="of-text" class="speaking-label">Seu texto (meta: cerca de ${min} ${unit(lang)})</label><textarea id="of-text" data-of="text" lang="${lang}" rows="9" maxlength="3500" style="width:100%">${esc(work.text)}</textarea>
 <p id="of-count" class="muted small" role="status">${n} ${unit(lang)}</p>${btn('of-save','Salvar e revisar','btn primary')}</section>
 ${view.shown?`<section class="white-panel" id="of-model"><h2>Revise antes de ver o modelo</h2>${x.criteria.map((c,i)=>`<button type="button" class="writing-check ${work.checks[i]?'checked':''}" data-action="of-check" data-id="${i}" role="checkbox" aria-checked="${work.checks[i]}"><span aria-hidden="true">${work.checks[i]?'☑':'□'}</span>${esc(c)}</button>`).join('')}
 <details><summary>Ver texto modelo</summary>${sample(x.model,x.modelReading,x.modelPt)}${btn('of-hear','▶ Ouvir modelo','btn secondary','data-id="model"')}${hints(work.text,x.keys)}</details></section>`:''}`;}
export function render(mode){
 const lang=host.lang();if(view.mode!==mode||view.lang!==lang){save(false);view={mode,lang,id:null,step:0,level:'todos',shown:false};work=null;}
 return view.id&&item()?(mode==='talk'?talkView():writeView()):home();}
export function input(el){
 if(!work||!el?.dataset?.of)return;
 if(el.dataset.of==='answer')work.answers[view.step]=el.value.slice(0,600);
 else{work.text=el.value.slice(0,3500);const c=document.getElementById('of-count');if(c)c.textContent=`${size(work.text,view.lang)} ${unit(view.lang)}`;}
}
export function action(name,el){
 const id=el?.dataset?.id,status=text=>{const p=document.getElementById('of-status');if(p)p.textContent=text;};
 switch(name){
  case 'of-level':view.level=id;break;
  case 'of-open':open(id);break;
  case 'of-list':leave();break;
  case 'of-hear':{const x=item();if(!x)return;const t=view.mode==='talk'?turns(x)[view.step]:x;host.speak(t[id]);return;}
  case 'of-dictate':{const step=view.step,current=view.id;status('Ouvindo…');host.dictate(said=>{const field=document.getElementById('of-text');if(!field||view.id!==current||view.step!==step)return;field.value=`${field.value.trim()} ${said}`.trim().slice(0,600);input(field);status('Confira o que foi transcrito. Isto não avalia a pronúncia.');},status);return;}
  case 'of-compare':view.shown=true;save(true);host.render();document.getElementById('of-model')?.scrollIntoView?.({block:'nearest'});return;
  case 'of-next':view.step++;view.shown=false;if(view.step>=item().turns.length&&work.answers.every(a=>a.trim()))work.done=true;save(true);break;
  case 'of-path':{const x=item();if(!x?.alt||view.step!==0||!['main','alt'].includes(id)||work.path===id)return;const apply=()=>{work.path=id;work.answers=work.answers.map((a,i)=>i===0?a:'');work.done=false;save(true);host.render();host.notify('Direção alterada. Confira as próximas falas.');};if(work.answers.slice(1).some(a=>a.trim())&&host.confirm)host.confirm('Trocar o rumo desta conversa?','As respostas dos turnos seguintes serão apagadas porque o interlocutor dirá algo diferente. A primeira resposta será preservada.',apply);else apply();return;}
  case 'of-restart':view.step=0;view.shown=false;work.answers=work.answers.map(()=>'');break;
  case 'of-save':if(!work.text.trim()){host.notify('Escreva algo antes de salvar.',true);return;}view.shown=true;save(true);host.notify('Texto salvo.');host.render();document.getElementById('of-model')?.scrollIntoView?.({block:'nearest'});return;
  case 'of-check':work.checks[Number(id)]=!work.checks[Number(id)];save(true);el.classList.toggle('checked');el.setAttribute('aria-checked',String(work.checks[Number(id)]));el.firstElementChild.textContent=work.checks[Number(id)]?'☑':'□';return;
  default:return;
 }
 host.render();window.scrollTo?.(0,0);}
