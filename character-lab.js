// Laboratório de caracteres: kana, kanji e hanzi com ordem dos traços, traçado guiado, origem do desenho
// e treino com repetição espaçada. Funciona offline; o progresso fica em state.writing (chaves "chr:<lang>:u<hex>").
import {KANJI,HANZI,HIRAGANA,KATAKANA,KIND_LABELS,KIND_HELP,KANA_CONFUSIONS,WORDS_JA,WORDS_ZH} from './character-data.js';
import {ART} from './character-art.js';

const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DAY=864e5,STEPS=[0,1,2,5,12,30],SESSION_SIZE=10;
const FILES={ja:['ja-kana','ja-kanji'],zh:['zh-hanzi']};
const LOCALE={ja:'ja-JP',zh:'zh-CN'};
const strokeData={};
const loaded={};
let HW=null,writer=null;

export function characterLang(locale){const base=String(locale||'').toLowerCase().split(/[-_]/)[0];return base==='ja'||base==='zh'?base:null;}
export function charAssetUrls(lang){return [...(FILES[lang]||[]).map(f=>`./content/chars/${f}.json`),'./vendor/hanzi-writer.esm.js','./character-lab.js','./character-data.js','./character-art.js'];}
export async function ensureLoaded(lang){
 if(!FILES[lang]||loaded[lang])return;
 await Promise.all(FILES[lang].map(async name=>{const res=await fetch(`./content/chars/${name}.json`);if(!res.ok)throw Error('Os dados de traços não estão disponíveis agora. Conecte-se uma vez para baixá-los.');Object.assign(strokeData,await res.json());}));
 if(!HW)HW=(await import('./vendor/hanzi-writer.esm.js')).default;
 loaded[lang]=true;
}

// ---- Conjuntos de caracteres por idioma ----
const TABS={
 ja:[{id:'hira',label:'Hiragana',kana:true,list:HIRAGANA},{id:'kata',label:'Katakana',kana:true,list:KATAKANA},{id:'kanji',label:'Kanji · 1º ano',list:KANJI}],
 zh:[{id:'hanzi',label:'Hanzi',list:HANZI}]
};
const isKana=item=>item.ro!==undefined;
const tabsFor=lang=>TABS[lang]||[];
const tabOf=(lang,id)=>id==='review'?{id:'review',label:'Revisão',list:allItems(lang)}:(tabsFor(lang).find(t=>t.id===id)||tabsFor(lang)[0]);
const allItems=lang=>tabsFor(lang).flatMap(t=>t.list);
const findItem=(lang,c)=>allItems(lang).find(i=>i.c===c);
const artFor=item=>ART[item.c]||'';

// ---- Progresso (caixas de Leitner) ----
const keyOf=(lang,c)=>`chr:${lang}:u${c.codePointAt(0).toString(16)}`;
function rec(host,lang,c){try{const raw=host.state().writing?.[keyOf(lang,c)];if(!raw)return null;const r=JSON.parse(raw);return r&&Number.isFinite(r.b)?r:null;}catch{return null;}}
function saveRec(host,lang,c,r){const s=host.state();s.writing??={};s.writing[keyOf(lang,c)]=JSON.stringify(r);host.persist();}
function grade(host,lang,c,ok,mistakes=0){
 const old=rec(host,lang,c)||{b:0,n:0,e:0},now=Date.now();
 const perfect=ok&&mistakes===0;
 const b=perfect?Math.min(5,old.b+1):ok?old.b:Math.max(0,old.b-1);
 saveRec(host,lang,c,{b,d:ok?now+STEPS[b]*DAY:now,n:old.n+1,e:old.e+(ok?0:1)+mistakes,t:now});
 return b;
}
const isDue=(r,now=Date.now())=>!r||r.d<=now;
export function hasChar(lang,c){return !!findItem(lang,c);}
export function dueCount(host,lang){const now=Date.now();return allItems(lang).filter(i=>{const r=rec(host,lang,i.c);return r&&r.d<=now;}).length;}
function stats(host,lang,list){let learned=0,mastered=0,due=0;const now=Date.now();for(const i of list){const r=rec(host,lang,i.c);if(!r)continue;learned++;if(r.b>=4)mastered++;if(r.d<=now)due++;}return {learned,mastered,due,total:list.length};}

// ---- Estado da interface ----
const ui={q:'',kind:'',tab:null,sel:null,mode:'view',train:null,want:null,lang:null};
function ensureUi(lang){if(ui.lang!==lang){ui.lang=lang;ui.tab=tabsFor(lang)[0].id;ui.sel=null;ui.mode='view';ui.train=null;ui.want=null;}}

// ---- Utilidades ----
const shuffle=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]];}return r;};
const pick=(a,n)=>shuffle(a).slice(0,n);
const readingText=item=>isKana(item)?item.ro:item.r;
const wordsOf=lang=>lang==='ja'?WORDS_JA:WORDS_ZH;
const wordsWith=(lang,c)=>wordsOf(lang).filter(w=>w[0].includes(c));
const norm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function reading(item){return isKana(item)?item.ro:item.r;}

// ---- Grade de kana na ordem do gojūon ----
function kanaGrid(list){
 const at=i=>list[i]||null,rows=[];
 for(let r=0;r<7;r++)rows.push([0,1,2,3,4].map(c=>at(r===0?c:5+(r-1)*5+c)));
 rows.splice(7,0,[at(35),null,at(36),null,at(37)]);
 rows.push([at(38),at(39),at(40),at(41),at(42)],[at(43),null,null,null,at(44)],[at(45),null,null,null,null]);
 return rows;
}

// ---- Renderização ----
export function render(host){
 const lang=characterLang(host.locale());ensureUi(lang);
 return `<section class="chr-page" id="chr-root" lang="pt-BR">${inner(host,lang)}</section>`;
}
function repaint(host){
 const root=document.getElementById('chr-root');if(!root)return;
 const lang=ui.lang;root.innerHTML=inner(host,lang);mount(host);bindSearch();
}
function inner(host,lang){
 ui.want=null;
 if(ui.train)return trainHTML(host,lang);
 if(ui.sel){const item=findItem(lang,ui.sel);if(item)return detailHTML(host,lang,item);}
 return gridHTML(host,lang);
}
function gridHTML(host,lang){
 const tab=tabOf(lang,ui.tab),st=stats(host,lang,tab.list),totalDue=dueCount(host,lang);
 const cell=item=>{
  if(!item)return '<span class="chr-cell chr-empty" aria-hidden="true"></span>';
  const r=rec(host,lang,item.c),b=r?r.b:-1,due=r&&isDue(r);
  const sub=isKana(item)?item.ro:(item.m||'').split(',')[0];
  return `<button class="chr-cell chr-b${b<0?'n':b} ${due?'chr-due':''}" data-q="${esc(norm([item.c,reading(item),item.m||'',item.ro||''].join(' ')))}" data-action="chr-open" data-id="${esc(item.c)}" aria-label="${esc(item.c)}, ${esc(reading(item))}${due?', para revisar':''}"><span class="chr-cell-glyph" lang="${LOCALE[lang]}">${esc(item.c)}</span><small>${esc(sub)}</small></button>`;
 };
 const body=tab.kana?kanaGrid(tab.list).map(row=>`<div class="chr-row">${row.map(cell).join('')}</div>`).join(''):`<div class="chr-flow">${tab.list.filter(i=>!ui.kind||i.k===ui.kind).map(cell).join('')}</div>`;
 const intro=lang==='ja'
  ?'Aprenda kana e kanji desenhando, traço a traço, e descubra o objeto que inspirou cada desenho. Funciona offline.'
  :'Aprenda hanzi desenhando, traço a traço, e descubra o objeto que inspirou cada desenho. Funciona offline.';
 return `<div class="page-heading"><div><span class="eyebrow">${lang==='ja'?'文字':'汉字'} CARACTERES</span><h1>${lang==='ja'?'Kana e kanji: aprenda desenhando':'Hanzi: aprenda desenhando'}</h1><p>${intro}</p></div><div class="heading-count"><strong>${st.learned}/${st.total}</strong><span>já vistos</span></div></div>
 <div class="chr-toolbar"><div class="chr-tabs" role="tablist" aria-label="Conjunto de caracteres">${tabsFor(lang).map(t=>`<button role="tab" aria-selected="${t.id===tab.id}" class="chr-tab ${t.id===tab.id?'active':''}" data-action="chr-tab" data-id="${t.id}">${esc(t.label)}</button>`).join('')}</div>
 <button class="btn primary" data-action="chr-train">✍ Treinar${st.due?` (${st.due} para revisar)`:''}</button>${totalDue?`<button class="btn secondary" data-action="chr-review">⏱ Revisar vencidos (${totalDue})</button>`:''}</div>
 <p class="chr-legend muted small">${[['bn','novo'],['b0','começando'],['b3','firmando'],['b5','dominado']].map(([c,l])=>`<span class="chr-key"><span class="chr-dot chr-${c}" aria-hidden="true"></span>${l}</span>`).join('')}<span class="chr-legend-note">Borda destacada = hora de revisar · ${st.mastered} ${st.mastered===1?'dominado':'dominados'}</span></p>
<label class="chr-search"><span class="sr-only">Buscar caractere</span><input id="chr-search" type="search" inputmode="search" autocomplete="off" placeholder="Caractere, leitura ou significado" value="${esc(ui.q||'')}"></label>
 ${tab.kana?'':`<div class="chr-kinds" role="group" aria-label="Filtrar por tipo de origem">${['',...Object.keys(KIND_LABELS).filter(k=>tab.list.some(i=>i.k===k))].map(k=>`<button class="chr-chip ${ui.kind===k?'active':''}" aria-pressed="${ui.kind===k}" data-action="chr-kind" data-id="${k}">${k?esc(KIND_LABELS[k]):'Todos'}</button>`).join('')}</div>`}
 <div class="chr-grid ${tab.kana?'chr-kana':''}">${body}</div>`;
}
function artBlock(item){
 const svg=artFor(item);
 return svg?`<span class="chr-art-svg">${svg}</span>`:(item.e?`<span class="chr-emoji" aria-hidden="true">${esc(item.e)}</span>`:'');
}
function wordsBlock(lang,item){if(isKana(item))return '';const ws=wordsWith(lang,item.c).slice(0,6);if(!ws.length)return '';return `<div class="chr-words"><span class="muted small">Palavras com este caractere:</span><ul>${ws.map(([w,r,m])=>`<li><span lang="${LOCALE[lang]}" class="chr-word">${esc(w)}</span> <span class="muted">${esc(r)}</span> · ${esc(m)}</li>`).join('')}</ul></div>`;}
function detailHTML(host,lang,item){
 const tab=tabOf(lang,ui.tab),list=tab.list,idx=list.findIndex(i=>i.c===item.c),r=rec(host,lang,item.c);
 ui.want={c:item.c,mode:ui.mode,onDone:mistakes=>{
  if(ui.mode==='view')return;
  const ok=mistakes<=3;grade(host,lang,item.c,ok,mistakes);
  const out=document.getElementById('chr-result');
  if(out){out.hidden=false;out.textContent=mistakes===0?'✓ Perfeito! Sem nenhum erro.':ok?`✓ Bom! ${mistakes} ${mistakes===1?'erro':'erros'}. Repita para fixar.`:`Foram ${mistakes} erros. Veja os traços de novo e tente mais uma vez.`;}
 }};
 let origin;
 if(isKana(item)){
  origin=`<div class="chr-morph"><span class="chr-src" lang="ja">${esc(item.from)}</span><span class="chr-arrow" aria-hidden="true">→</span><span class="chr-glyph" lang="ja">${esc(item.c)}</span></div>
  <p>${tab.id==='hira'?`O hiragana <strong>${esc(item.c)}</strong> (${esc(item.ro)}) nasceu da escrita cursiva do kanji <strong lang="ja">${esc(item.from)}</strong>.`:`O katakana <strong>${esc(item.c)}</strong> (${esc(item.ro)}) foi tirado de um pedaço do kanji <strong lang="ja">${esc(item.from)}</strong>.`}</p>`;
 }else{
  const art=artBlock(item),pictorial=item.k==='pict'&&art;
  const distinct=[...new Set(item.p||[])];
  const equation=!pictorial&&(item.p||[]).length>=2&&distinct.length>=2?item.p.join(' + '):'';
  const parts=(item.p||[]).length?`<div class="chr-parts"><span class="muted small">Componentes:</span>${distinct.map(p=>{const target=findItem(lang,p);return target?`<button class="chr-part" lang="${LOCALE[lang]}" data-action="chr-open" data-id="${esc(p)}">${esc(p)}</button>`:`<span class="chr-part chr-part-static" lang="${LOCALE[lang]}">${esc(p)}</span>`;}).join('')}</div>`:'';
  const left=pictorial?`<span class="chr-art">${art}</span>`:equation?`<span class="chr-equation" lang="${LOCALE[lang]}">${esc(equation)}</span>`:'';
  const hint=!pictorial&&item.e?`<span class="chr-hint-emoji" title="Dica visual para memorizar; não é a origem do caractere" aria-label="Dica visual">${esc(item.e)}</span>`:'';
  origin=`${left?`<div class="chr-morph" ${pictorial?'data-morph':''}>${left}<span class="chr-arrow" aria-hidden="true">→</span><span class="chr-glyph" lang="${LOCALE[lang]}">${esc(item.c)}</span></div>`:''}
  <p><span class="chr-kind chr-kind-${item.k}" title="${esc(KIND_HELP[item.k])}">${esc(KIND_LABELS[item.k])}</span> ${hint}</p><p class="chr-story">${esc(item.s)}</p>${parts}${wordsBlock(lang,item)}
  ${pictorial&&artFor(item)?'<p class="muted small">O desenho do objeto é um esboço didático, não a forma histórica do caractere.</p>':''}`;
 }
 const modes=[['view','▶ Ver os traços'],['trace','✍ Traçar com guia'],['memory','🧠 De memória']];
 return `<div class="chr-detail">
 <div class="chr-nav"><button class="btn secondary" data-action="chr-back">← Todos</button><span class="muted small">${idx+1} de ${list.length}</span><span class="chr-nav-spacer"></span><button class="btn secondary" data-action="chr-prev" ${idx<=0?'disabled':''} aria-label="Caractere anterior">←</button><button class="btn secondary" data-action="chr-next" ${idx>=list.length-1?'disabled':''} aria-label="Próximo caractere">→</button></div>
 <div class="chr-card">
  <div class="chr-writer-col"><div id="chr-writer" data-char="${esc(item.c)}" class="chr-writer" role="img" aria-label="Quadro para ${ui.mode==='view'?'ver':'desenhar'} o caractere ${esc(item.c)}"></div>
   <p class="chr-count muted small" id="chr-count" aria-live="polite"></p><p class="chr-result" id="chr-result" role="status" hidden></p>
   <div class="chr-modes" role="group" aria-label="Modo">${modes.map(([id,l])=>`<button class="btn ${ui.mode===id?'primary':'secondary'}" data-action="chr-mode" data-id="${id}">${l}</button>`).join('')}</div></div>
  <div class="chr-info"><div class="chr-head"><span class="chr-big" lang="${LOCALE[lang]}">${esc(item.c)}</span><div><strong class="chr-reading">${esc(reading(item))}</strong>${item.m?`<div>${esc(item.m)}</div>`:''}<small class="muted">${r?`Caixa ${r.b} de 5 · ${r.n} ${r.n===1?'tentativa':'tentativas'}`:'Ainda não praticado'}</small></div></div>
   <button class="btn secondary" data-action="chr-audio" data-id="${esc(item.c)}">♫ Ouvir</button>
   <h2 class="chr-h2">Origem do desenho</h2>${origin}</div>
 </div></div>`;
}

// ---- Treino ----
function buildQueue(host,lang,tab){
 const now=Date.now(),recs=tab.list.map(i=>[i,rec(host,lang,i.c)]);
 const due=recs.filter(([,r])=>r&&r.d<=now).sort((a,b)=>a[1].d-b[1].d).map(([i])=>i);
 const fresh=recs.filter(([,r])=>!r).map(([i])=>i);
 const dueTake=due.slice(0,SESSION_SIZE-Math.min(fresh.length,3));
 return [...dueTake,...fresh].slice(0,SESSION_SIZE);
}
function wrongFrom(list,item,n,predicate=()=>true){
 let pool=list.filter(i=>i.c!==item.c&&predicate(i));
 const pair=KANA_CONFUSIONS.find(p=>p.includes(item.c));
 const near=pair?list.find(i=>i.c===pair.find(c=>c!==item.c)):null;
 const picked=pick(pool,n);
 if(near&&!picked.includes(near)&&n>0)picked[0]=near;
 return picked;
}
function makeExercise(host,lang,tab,item){
 const r=rec(host,lang,item.c),box=r?r.b:0,list=tab.list;
 if(!r)return {type:'learn',item};
 const kinds=['draw','draw'];
 if(isKana(item)){kinds.push('read');if(box>=2)kinds.push('source');}
 else{kinds.push('meaning');if(wordsWith(lang,item.c).length)kinds.push('word','word');if(item.k==='pict'&&(artFor(item)||item.e))kinds.push('pict');if((item.p||[]).length>=2)kinds.push('parts');}
 const type=kinds[Math.floor(Math.random()*kinds.length)];
 if(type==='draw')return {type,item};
 const mk=(prompt,right,wrongs,fmt)=>{const choices=shuffle([right,...wrongs]);return {type,item,prompt,choices:choices.map(fmt),answer:choices.indexOf(right),fmt:type};};
 if(type==='read'){const w=wrongFrom(list,item,3);return {...mk('Qual é a leitura deste kana?',item,w,i=>({t:i.ro})),big:item.c};}
 if(type==='source'){const kanjiPool=[...new Set(list.map(i=>i.from))].filter(c=>c!==item.from);const rightC={c:item.from},w=pick(kanjiPool,3).map(c=>({c}));const choices=shuffle([rightC,...w]);return {type,item,prompt:'De qual kanji este kana se originou?',big:item.c,choices:choices.map(x=>({c:x.c})),answer:choices.indexOf(rightC)};}
 if(type==='word'){const ws=wordsWith(lang,item.c),w=pick(ws,1)[0],others=wordsOf(lang).filter(x=>x[1]!==w[1]&&x[2]!==w[2]);const wr=pick(others,3);const ask=Math.random()<.5?1:2;const choices=shuffle([w,...wr]);return {type,item,word:w,ask,prompt:ask===1?'Como se lê esta palavra?':'O que significa esta palavra?',big:w[0],choices:choices.map(x=>({t:ask===1?x[1]:x[2]})),answer:choices.indexOf(w)};}
 if(type==='meaning'){const w=wrongFrom(list,item,3,i=>i.m!==item.m);return {...mk('Qual é o significado?',item,w,i=>({t:i.m})),big:item.c};}
 if(type==='pict'){const w=wrongFrom(list,item,3);return {...mk('Qual caractere nasceu deste desenho?',item,w,i=>({c:i.c})),art:artBlock(item)};}
 // parts
 const withParts=wrongFrom(list,item,3);return {...mk(`Qual caractere junta ${(item.p||[]).join(' + ')}?`,item,withParts,i=>({c:i.c}))};
}
function buildReviewQueue(host,lang){const now=Date.now();return allItems(lang).map(i=>[i,rec(host,lang,i.c)]).filter(([,r])=>r&&r.d<=now).sort((a,b)=>a[1].d-b[1].d).slice(0,SESSION_SIZE).map(([i])=>i);}
function startTrain(host,lang,review){
 const tab=review?tabOf(lang,'review'):tabOf(lang,ui.tab),queue=review?buildReviewQueue(host,lang):buildQueue(host,lang,tab);
 if(!queue.length){host.notify('Nada para treinar agora neste conjunto. Volte mais tarde ou abra outro conjunto.');return;}
 ui.sel=null;ui.train={tab:tab.id,queue,i:0,ok:0,bad:0,ex:makeExercise(host,lang,tab,queue[0]),answered:null,done:false};
}
function trainHTML(host,lang){
 const t=ui.train,tab=tabOf(lang,t.tab);
 if(t.done)return `<div class="chr-train"><div class="chr-summary"><div class="finish-medal" aria-hidden="true">${t.bad===0?'🏅':'✍️'}</div><h1>Sessão concluída</h1><p>${t.ok} ${t.ok===1?'certo':'certos'} · ${t.bad} para rever. Os caracteres errados voltam já na próxima sessão.</p><div class="chr-modes"><button class="btn primary" data-action="chr-train">Treinar mais</button><button class="btn secondary" data-action="chr-train-exit">Voltar aos caracteres</button></div></div></div>`;
 const ex=t.ex,item=ex.item,pct=Math.round(t.i/t.queue.length*100);
 const head=`<div class="chr-train-head"><button class="btn secondary" data-action="chr-train-exit" aria-label="Sair do treino">×</button><div class="run-meter" aria-hidden="true"><span style="width:${pct}%"></span></div><small>${t.i+1} de ${t.queue.length}</small></div>`;
 let body='';
 if(ex.type==='learn'||ex.type==='draw'){
  const learn=ex.type==='learn';
  ui.want={c:item.c,mode:learn?'trace':'memory',onDone:mistakes=>{const ok=mistakes<=3;grade(host,lang,item.c,ok,mistakes);ok?t.ok++:t.bad++;t.answered={ok,mistakes};const out=document.getElementById('chr-train-next');if(out)out.hidden=false;const msg=document.getElementById('chr-result');if(msg){msg.hidden=false;msg.textContent=mistakes===0?'✓ Perfeito!':ok?`✓ Bom! ${mistakes} ${mistakes===1?'erro':'erros'}.`:`${mistakes} erros: vai voltar na próxima sessão.`;}}};
  const prompt=learn?`Novo: <strong lang="${LOCALE[lang]}">${esc(item.c)}</strong> · ${esc(reading(item))}${item.m?' · '+esc(item.m):''}`:`Desenhe de memória: <strong>${esc(reading(item))}</strong>${item.m?' · '+esc(item.m):''}`;
  const origin=learn?(isKana(item)?`<p class="muted small">Origem: veio do kanji <span lang="ja">${esc(item.from)}</span>.</p>`:`<p class="chr-story">${esc(item.s)}</p>`):'';
  body=`<h1 class="chr-train-title">${prompt}</h1>${origin}<div class="chr-writer-col"><div id="chr-writer" data-char="${esc(item.c)}" class="chr-writer" role="img" aria-label="Quadro de desenho"></div><p class="chr-count muted small" id="chr-count" aria-live="polite"></p><p class="chr-result" id="chr-result" role="status" hidden></p></div>
  <div class="chr-modes">${learn?'<button class="btn secondary" data-action="chr-peek">▶ Ver ordem dos traços</button>':''}<button class="btn secondary" data-action="chr-skip">Pular</button><button class="btn primary" id="chr-train-next" data-action="chr-next-ex" hidden>Continuar →</button></div>`;
 }else{
  const a=t.answered;
  const choices=ex.choices.map((c,i)=>{const cls=a?(i===ex.answer?'correct':(i===a.pick?'wrong':'')):'';return `<button class="chr-choice ${cls}" data-action="chr-pick" data-id="${i}" ${a?'disabled':''}>${c.c?`<span class="chr-choice-glyph" lang="${LOCALE[lang]}">${esc(c.c)}</span>`:esc(c.t)}</button>`;}).join('');
  const reveal=a?`<div class="chr-feedback ${a.ok?'ok':'bad'}" role="status"><strong>${a.ok?'Isso!':'Quase.'}</strong> ${ex.word?`<span lang="${LOCALE[lang]}">${esc(ex.word[0])}</span> (${esc(ex.word[1])}) · ${esc(ex.word[2])}.`:isKana(item)?`${esc(item.c)} (${esc(item.ro)}) veio do kanji <span lang="ja">${esc(item.from)}</span>.`:esc(item.s)}</div><button class="btn primary" data-action="chr-next-ex">Continuar →</button>`:'';
  body=`<h1 class="chr-train-title">${esc(ex.prompt)}</h1>${ex.big?`<div class="chr-prompt-glyph" lang="${LOCALE[lang]}">${esc(ex.big)}</div>`:''}${ex.art?`<div class="chr-prompt-art">${ex.art}</div>`:''}<div class="chr-choices">${choices}</div>${reveal}`;
 }
 return `<div class="chr-train">${head}${body}</div>`;
}

// ---- Escritor (Hanzi Writer) ----
function cssVar(name,fallback){const v=getComputedStyle(document.documentElement).getPropertyValue(name).trim();return v||fallback;}
function destroyWriter(){try{writer?.cancelQuiz?.();}catch{}writer=null;}
function mount(host){
 destroyWriter();
 const want=ui.want,el=document.getElementById('chr-writer');
 if(!want||!el||!HW||!strokeData[want.c])return;
 const size=Math.max(220,Math.min(340,el.clientWidth||300));
 const data=strokeData[want.c];
 writer=HW.create(el,want.c,{
  width:size,height:size,padding:16,
  showOutline:want.mode!=='memory',showCharacter:want.mode==='view',
  strokeColor:cssVar('--text','#f3f5ff'),outlineColor:cssVar('--border','#29334c'),highlightColor:cssVar('--green','#5dd6b2'),drawingColor:cssVar('--purple','#9b82ff'),
  strokeAnimationSpeed:1,delayBetweenStrokes:260,drawingWidth:Math.round(size/14),showHintAfterMisses:want.mode==='memory'?3:2,
  charDataLoader:(c,ok,fail)=>strokeData[c]?ok({strokes:strokeData[c].s,medians:strokeData[c].m}):fail()
 });
 const count=document.getElementById('chr-count');
 const total=data.s.length,say=text=>{if(count)count.textContent=text;};
 if(want.mode==='view'){say(`${total} ${total===1?'traço':'traços'}`);setTimeout(()=>writer?.animateCharacter?.(),250);return;}
 let mistakes=0;
 say(`Desenhe o traço 1 de ${total}`);
 writer.quiz({leniency:1.15,highlightOnComplete:true,
  onCorrectStroke:d=>say(d.strokesRemaining>0?`Desenhe o traço ${d.strokeNum+2} de ${total}`:'Completo!'),
  onMistake:()=>{mistakes++;say(`Quase: tente de novo (${mistakes} erro${mistakes>1?'s':''})`);},
  onComplete:()=>{say('Completo!');want.onDone(mistakes);}});
}
function bindSearch(){const inp=document.getElementById('chr-search');if(!inp)return;const apply=()=>{ui.q=inp.value;const q=norm(inp.value.trim());let n=0;document.querySelectorAll('.chr-cell[data-q]').forEach(c=>{const hit=!q||c.dataset.q.includes(q);c.hidden=!hit;if(hit)n++;});document.querySelectorAll('.chr-row').forEach(r=>{r.hidden=![...r.querySelectorAll('.chr-cell[data-q]')].some(c=>!c.hidden);});let e=document.getElementById('chr-nohit');if(!n&&q){if(!e){e=document.createElement('p');e.id='chr-nohit';e.className='muted';e.setAttribute('role','status');e.textContent='Nenhum caractere encontrado.';inp.closest('.chr-search').after(e);}}else if(e)e.remove();};inp.addEventListener('input',apply);if(inp.value)apply();}
export function afterRender(host){if(document.getElementById('chr-root')){mount(host);bindSearch();}}

// ---- Ações ----
export async function action(name,el,host){
 if(!name.startsWith('chr-'))return false;
 const lang=characterLang(host.locale());if(!lang)return true;
 ensureUi(lang);
 const id=el?.dataset?.id;
 switch(name){
  case 'chr-tab':ui.tab=id;ui.kind='';ui.q='';ui.sel=null;break;
  case 'chr-kind':ui.kind=id||'';break;
  case 'chr-open':{const item=findItem(lang,id);if(!item)return true;const tab=tabsFor(lang).find(t=>t.list.includes(item));if(tab)ui.tab=tab.id;ui.sel=id;ui.mode='view';break;}
  case 'chr-back':ui.sel=null;break;
  case 'chr-mode':ui.mode=id;break;
  case 'chr-prev':case 'chr-next':{const list=tabOf(lang,ui.tab).list,i=list.findIndex(x=>x.c===ui.sel),j=i+(name==='chr-next'?1:-1);if(list[j]){ui.sel=list[j].c;ui.mode='view';}break;}
  case 'chr-audio':{try{host.speak(id,LOCALE[lang]);}catch(e){host.notify(e.message||'Áudio indisponível neste aparelho.',true);}return true;}
  case 'chr-train':startTrain(host,lang);break;
  case 'chr-review':startTrain(host,lang,true);break;
  case 'chr-train-exit':ui.train=null;break;
  case 'chr-peek':try{writer?.animateCharacter?.();}catch{}return true;
  case 'chr-skip':case 'chr-next-ex':{
   const t=ui.train;if(!t)break;
   if(name==='chr-skip'&&!t.answered){t.bad++;grade(host,lang,t.ex.item.c,false,0);}
   t.i++;t.answered=null;
   if(t.i>=t.queue.length)t.done=true;else t.ex=makeExercise(host,lang,tabOf(lang,t.tab),t.queue[t.i]);
   break;}
  case 'chr-pick':{
   const t=ui.train;if(!t||t.answered)return true;
   const pickIdx=Number(id),ok=pickIdx===t.ex.answer;
   grade(host,lang,t.ex.item.c,ok,0);ok?t.ok++:t.bad++;t.answered={ok,pick:pickIdx};break;}
  default:return true;
 }
 repaint(host);
 if(['chr-open','chr-tab','chr-back','chr-train','chr-train-exit'].includes(name))window.scrollTo?.({top:0});
 return true;
}
