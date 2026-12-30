// Camada em português para os cursos de imersão: tradução, leitura (romaji/pinyin) e glosas.
// Os pacotes originais em content/fl-*.json.gz não são alterados.
export const PT_PACKS={'fl-ja-jp':['A1','A2','B1','B2','C1','C2'],'fl-zh-cn':['A1','A2','B1','B2','C1','C2'],'fl-ru-ru':['A1','A2','B1','B2','C1','C2'],'es-pt-a1':['A1','A2','B1','B2','C1','C2'],'it-pt-a1':['A1','A2','B1','B2','C1','C2'],'de-pt-a1':['A1','A2','B1','B2','C1','C2']};
// Traduções em inglês do próprio FreeLingo, recuperadas do histórico (tools/build-english-help.py): palavras, frases e situações.
export const EN_PACKS={};
export const isEnglishHelp=courseId=>!PT_PACKS[courseId]&&!!EN_PACKS[courseId];
export const helpLevels=courseId=>PT_PACKS[courseId]||EN_PACKS[courseId]||[];
export const READING_NAME={'fl-ja-jp':'romaji','fl-zh-cn':'pinyin'};
export const MODES=[['pt','Português'],['both','Lado a lado'],['orig','Original']];
const packs=new Map(),pending=new Map();
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const hasPt=(courseId,level)=>helpLevels(courseId).includes(level);
export const isPtLoaded=(courseId,level)=>packs.has(`${courseId}:${level}`);
export async function ensurePt(courseId,level,course,fetcher=(...a)=>fetch(...a)){
 const key=`${courseId}:${level}`;
 if(!hasPt(courseId,level)||packs.has(key))return packs.get(key)||null;
 if(!pending.has(key))pending.set(key,(async()=>{
  const response=await fetcher(new URL(`../content/${isEnglishHelp(courseId)?'en':'pt'}/${courseId}-${level.toLowerCase()}.json`,import.meta.url));
  if(!response.ok)throw Error(`Tradução indisponível (${response.status}).`);
  const pack=await response.json();
  if(pack.schemaVersion!==1||pack.courseId!==courseId||pack.level!==level)throw Error('Tradução incompatível.');
  packs.set(key,pack);if(course)addMeaningExercises(course,level,pack);return pack;
 })().finally(()=>pending.delete(key)));
 return pending.get(key);
}
function lookup(courseId,field,text){const k=String(text??'').trim();if(!k)return null;for(const level of helpLevels(courseId)){const v=packs.get(`${courseId}:${level}`)?.[field];if(v&&Object.hasOwn(v,k))return v[k];}return null;}
export const translation=(courseId,text)=>lookup(courseId,'t',text);
// Situação de uso em inglês, quando existe.
export const situation=(courseId,text)=>isEnglishHelp(courseId)?lookup(courseId,'t','@'+String(text??'').trim()):null;
export const reading=(courseId,text)=>lookup(courseId,'r',text);
export const words=(courseId,text)=>lookup(courseId,'w',text);

// Exercícios de significado: IDs estáveis derivados da lição, para a revisão espaçada funcionar.
const hash=s=>{let h=2166136261;for(const c of s){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return (h>>>0).toString(36);};
const seeded=(items,seed)=>items.map(x=>[hash(seed+x),x]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(x=>x[1]);
const JA_PARTICLES=new Set(['に','で','へ','を','が','と','から']);
const FREE_TIME=new Set(['今日','明日','昨日','毎日','毎朝','先週','今天','明天','昨天','每天']);
// Só pede para ordenar frases em que uma única ordem é natural.
export function orderable(courseId,sentence,row){
 if(!row||row.length<3||row.length>7||/[、，,]|[。？！].+[。？！]/.test(sentence))return false;
 const w=row.map(x=>x[0]);
 if(courseId==='fl-ja-jp')return w.filter(x=>JA_PARTICLES.has(x)).length<=1&&!w.some((x,i)=>FREE_TIME.has(x)&&w[i+1]!=='は');
 return !w.some(x=>FREE_TIME.has(x))||!/[我你他她]/.test(sentence);
}
// Alternativas parecidas demais ("Big" e "Big / large") deixariam a questão ambígua.
const similar=(a,b)=>{const w=s=>new Set(String(s).toLowerCase().match(/[a-z]{3,}/g)||[]),x=w(a),y=w(b),n=[...x].filter(t=>y.has(t)).length;return n>0&&n>=Math.min(x.size,y.size)*.6;};
export function meaningExercises(lesson,courseId,pack,pool){
 const kind=lesson.sourceRef?.kind,out=[];
 // Frases extras escritas na própria explicação em português desta lição.
 const extra=new Map((pack.x?.[String(lesson.theory?.rule||'').trim()]||[]).map(([s,r,pt,row])=>[s,{r,pt,row}]));
 const key=s=>String(s||'').trim(),local=new Map((lesson.theory?.examples||[]).filter(e=>e.definition&&pack.t[key(e.definition)]).map(e=>[key(e.source),pack.t[key(e.definition)]]));
 const tr=s=>local.get(key(s))||pack.t[key(s)]||extra.get(key(s))?.pt,rd=s=>pack.r[key(s)]||extra.get(key(s))?.r,rowOf=s=>pack.w[key(s)]||extra.get(key(s))?.row.map(w=>[w]);
 if(!['vocabulary','phrasebook','grammar'].includes(kind))return out;
 const seen=new Set(),items=[...(lesson.theory?.examples||[]).map(e=>e.source),...extra.keys()].filter(s=>tr(s)&&tr(s)!==s&&!seen.has(s)&&seen.add(s));
 const others=(source,pick)=>{const right=pick(source),used=new Set([right]),res=[];for(const s of [...seeded(items,source),...seeded(pool[kind]||[],source)]){const v=pick(s);if(s===source||tr(s)===tr(source)||!v||used.has(v)||pack.lang==='en'&&similar(tr(s),tr(source)))continue;used.add(v);res.push(v);if(res.length===3)break;}return res;};
 const chosen=items.slice(0,kind==='vocabulary'?6:5);
 for(const s of chosen){const wrong=others(s,tr);if(wrong.length<2)continue;const label=rd(s)?`${s} (${rd(s)})`:s;out.push({id:`${lesson.id}-pt-mean-${hash(s)}`,type:'choice',prompt:`O que significa?\n${label}`,answer:tr(s),choices:[tr(s),...wrong],tip:`${label} = ${tr(s)}`,exactChoice:true,ptExtra:true});}
 for(const s of chosen){const wrong=others(s,x=>x);if(wrong.length<2)continue;out.push({id:`${lesson.id}-pt-say-${hash(s)}`,type:'choice',prompt:`Como se diz?\n${tr(s)}`,answer:s,choices:[s,...wrong],tip:`${s}${rd(s)?` (${rd(s)})`:''} = ${tr(s)}`,exactChoice:true,ptExtra:true});}
 for(const s of items.filter(x=>orderable(courseId,x,rowOf(x))).slice(0,3)){const row=rowOf(s).map(x=>x[0]);let tokens=seeded(row.map((x,i)=>`${x}\u0000${i}`),s).map(x=>x.split('\u0000')[0]);if(tokens.join(' ')===row.join(' '))tokens=[...tokens.slice(1),tokens[0]];out.push({id:`${lesson.id}-pt-order-${hash(s)}`,type:'order',prompt:`Monte a frase:\n${tr(s)}`,answer:row.join(' '),tokens,tip:`${s}${rd(s)?` (${rd(s)})`:''}`,ptExtra:true});}
 return out;
}
export function addMeaningExercises(course,level,pack){
 const lessons=course.units.filter(u=>u.level===level).flatMap(u=>u.lessons),pool={};
 for(const l of lessons)(pool[l.sourceRef?.kind]??=[]).push(...(l.theory?.examples||[]).map(e=>e.source));
 for(const l of lessons){if(!Array.isArray(l.exercises)||l.exercises.some(x=>x.ptExtra))continue;const extra=meaningExercises(l,course.id,pack,pool);
  // Reconhecer o significado vem antes de copiar e falar; montar frases fecha a lição.
  l.exercises=[...extra.filter(x=>x.type==='choice'),...l.exercises,...extra.filter(x=>x.type==='order')];}
}

// Markdown mínimo e seguro: o texto é escapado antes de qualquer marcação.
const inline=s=>escapeHTML(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g,'$1<em>$2</em>');
export function markdown(text){
 const lines=String(text??'').split('\n'),out=[];let para=[],i=0;
 const flush=()=>{if(para.length){out.push(`<p>${para.map(inline).join('<br>')}</p>`);para=[];}};
 const cells=l=>l.trim().replace(/^\||\|$/g,'').split('|').map(c=>c.trim());
 while(i<lines.length){const line=lines[i];
  if(!line.trim()){flush();i++;continue;}
  if(/^\s*\|/.test(line)&&/^\s*\|[\s:|-]+\|?\s*$/.test(lines[i+1]||'')){flush();const head=cells(line),rows=[];i+=2;while(i<lines.length&&/^\s*\|/.test(lines[i]))rows.push(cells(lines[i++]));
   out.push(`<div class="md-table" tabindex="0" role="region" aria-label="Tabela"><table><thead><tr>${head.map(c=>`<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);continue;}
  if(/^#{1,4}\s/.test(line)){flush();out.push(`<h3>${inline(line.replace(/^#+\s/,''))}</h3>`);i++;continue;}
  const item=/^(\s*)([-*•]|\d+[.)])\s+(.*)$/;
  if(item.test(line)){flush();const ordered=/^\s*\d/.test(line);let html='';while(i<lines.length&&item.test(lines[i])){const [,pad,,body]=lines[i].match(item);if(pad.length<2&&/^\s*\d/.test(lines[i])!==ordered)break;html+=`<li${pad.length>=2?' class="md-sub"':''}>${inline(body)}</li>`;i++;}out.push(ordered?`<ol>${html}</ol>`:`<ul>${html}</ul>`);continue;}
  para.push(line);i++;}
 flush();return out.join('');
}
const side=(pt,orig,locale)=>`<div class="pt-side"><div lang="pt-BR"><span class="pt-label">Português</span>${markdown(pt)}</div><div lang="${escapeHTML(locale)}"><span class="pt-label">Original</span>${markdown(orig)}</div></div>`;
export function block(courseId,text,mode,locale){const pt=translation(courseId,text);if(mode==='orig'||!pt)return `<div${pt||mode==='orig'||isEnglishHelp(courseId)?` lang="${escapeHTML(locale)}"`:''}>${markdown(text)}</div>`;return mode==='both'&&pt!==text?side(pt,text,locale):`<div lang="pt-BR">${markdown(pt)}</div>`;}
export function toolbar(mode,english=false){const modes=english?[['pt','Com inglês'],['orig','Só original']]:MODES,on=english&&mode==='both'?'pt':mode;return `<div class="pt-modes" role="group" aria-label="Idioma da teoria">${modes.map(([id,label])=>`<button type="button" class="pt-mode ${on===id?'active':''}" data-action="theory-mode" data-id="${id}" aria-pressed="${on===id}">${label}</button>`).join('')}</div>`;}
const audio=(text,label)=>`<button type="button" class="btn secondary" data-action="theory-audio" data-text="${escapeHTML(text)}" aria-label="${escapeHTML(label)}">♫</button>`;
export function examplesHTML(courseId,lesson,mode,locale){
 const lang=escapeHTML(locale),kind=lesson.sourceRef?.kind,ptOn=mode!=='orig',english=isEnglishHelp(courseId),origOn=mode!=='pt',en=english?' lang="en"':'';
 const line=(text,cls='')=>{const pt=translation(courseId,text);return `${ptOn&&pt?`<span class="${cls}">${escapeHTML(pt)}</span>`:''}${origOn||!pt?`<span class="pt-orig" lang="${lang}">${escapeHTML(text)}</span>`:''}`;};
 return `<div class="examples pt-examples">${(lesson.theory?.examples||[]).map(e=>{const r=reading(courseId,e.source);
  if(kind==='vocabulary'){const ur=reading(courseId,e.usage),up=translation(courseId,e.usage),dt=translation(courseId,e.definition),head=(!english&&dt)||translation(courseId,e.source)||'';return `<article class="pt-word"><div class="pt-word-head"><div><strong lang="${lang}">${escapeHTML(e.source)}</strong>${r?`<em class="pt-reading">${escapeHTML(r)}</em>`:''}</div>${ptOn?`<b${en}>${escapeHTML(head)}</b>`:''}${audio(e.source,`Ouvir ${e.source}`)}</div>${e.definition?`<p class="pt-def">${dt&&dt===head?`<span class="pt-orig" lang="${lang}">${escapeHTML(e.definition)}</span>`:line(e.definition)}</p>`:''}${e.usage?`<div class="pt-use"><div><span lang="${lang}" class="pt-sentence">${escapeHTML(e.usage)}</span>${ur?`<em class="pt-reading">${escapeHTML(ur)}</em>`:''}${ptOn&&up?`<span>${escapeHTML(up)}</span>`:''}</div>${audio(e.usage,'Ouvir a frase')}</div>`:''}</article>`;}
  const row=words(courseId,e.source),raw=e.context||(e.target===e.source||e.target==='Exemplo do material original.'?'':e.target),note=raw===translation(courseId,e.source)?'':raw,use=ptOn&&situation(courseId,e.source);
  return `<article class="pt-word"><div class="pt-use pt-main"><div><strong lang="${lang}" class="pt-sentence">${escapeHTML(e.source)}</strong>${r?`<em class="pt-reading">${escapeHTML(r)}</em>`:''}${ptOn&&translation(courseId,e.source)?`<b${en}>${escapeHTML(translation(courseId,e.source))}</b>`:''}${use?`<b class="pt-situation" lang="en">${escapeHTML(use)}</b>`:''}</div>${audio(e.source,'Ouvir exemplo')}</div>${note?`<p class="pt-def">${line(note)}</p>`:''}${row?.length>1&&ptOn?`<details class="pt-gloss" ${mode==='both'?'open':''}><summary>Palavra por palavra</summary><div>${row.map(([w,rd,g])=>`<span><b lang="${lang}">${escapeHTML(w)}</b><i>${escapeHTML(rd)}</i><small>${escapeHTML(g)}</small></span>`).join('')}</div></details>`:''}</article>`;}).join('')}</div>`;
}
// Enunciados e dicas dos exercícios: traduz linha a linha; o texto que o aluno precisa ler no idioma permanece.
export function promptText(courseId,text,mode){if(mode==='orig'||isEnglishHelp(courseId)||String(text??'').startsWith('O que significa?\n'))return String(text??'');return String(text??'').split('\n').map(l=>{const pt=translation(courseId,l);return pt&&pt!==l?(mode==='both'?`${pt}\n${l}`:pt):l;}).join('\n');}
export function tipText(courseId,text,mode){if(mode==='orig')return String(text??'');return String(text??'').split('\n').map(l=>{const pt=translation(courseId,l),r=reading(courseId,l);if(!pt||pt===l)return l;if(isEnglishHelp(courseId))return `${l} = ${pt}`;return r?`${l} (${r}) = ${pt}`:pt;}).join('\n');}
export function support(courseId,text){const r=reading(courseId,text),pt=translation(courseId,text);return [r,pt&&pt!==text?pt:null].filter(Boolean).join(' · ');}
