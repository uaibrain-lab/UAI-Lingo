// Runtime course registry. Heavy authored content lives in deterministic JSON packs.
// Original content transformers are used only by the Node build and legacy Node tests.
import {courseManifest} from './course-manifest.js';
const isNode=typeof process!=='undefined' && Boolean(process.versions?.node);
const deepClone=x=>JSON.parse(JSON.stringify(x));
let english, frenchPreview, additionalCourses;
const fromManifest=()=>Object.entries(courseManifest.courses).filter(([id])=>!['en-pt-a1','fr-pt-a1'].includes(id)).map(([,value])=>deepClone(value));
if(isNode){
 const source=await import('./data-source.js');
 english=source.english;
 ({frenchCourse:frenchPreview}=await import('./francais-a1.js'));
 additionalCourses=fromManifest();
 const {readFileSync}=await import('node:fs');
 for(const c of additionalCourses)if(c.outline)c.units=JSON.parse(readFileSync(new URL(c.outline.file,import.meta.url),'utf8')).units;
}else{
 english=deepClone(courseManifest.courses['en-pt-a1']);
 frenchPreview=deepClone(courseManifest.courses['fr-pt-a1']);
 additionalCourses=fromManifest();
}
export {english,frenchPreview};
export const sampleCourses=[english,frenchPreview,...additionalCourses];
export {courseManifest};
const loaded=new Set(isNode?Object.keys(courseManifest.packs).filter(key=>courseManifest.courses[key.split(':')[0]].coverage!=='immersion'):[]);
const defaultFetcher=isNode?async (url)=>new Response(await (await import('node:fs/promises')).readFile(url)):fetch;
const pending=new Map();
const builtin=id=>sampleCourses.find(c=>c.id===id)||null;
export const isBuiltInLevelLoaded=(id,level)=>!courseManifest.packs[`${id}:${level}`]||loaded.has(`${id}:${level}`);
export function areBuiltInLevelsLoaded(id){return Object.keys(courseManifest.packs).filter(key=>key.startsWith(`${id}:`)).every(key=>loaded.has(key));}
async function verified(response,sha256,label){
 if(!response.ok)throw Error(`Falha ao carregar ${label} (${response.status}).`);
 const bytes=new Uint8Array(await response.arrayBuffer());
 if(globalThis.crypto?.subtle){const digest=await crypto.subtle.digest('SHA-256',bytes),got=[...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');if(got!==sha256)throw Error(`Integridade inválida para ${label}.`);}
 return bytes;
}
export const needsOutline=c=>Boolean(c?.outline&&!c.units.length);
// Índice (unidades e títulos) de um curso de imersão: preenchido no próprio objeto, uma única vez.
export async function ensureOutline(id,fetcher=defaultFetcher){
 const target=builtin(id);if(!needsOutline(target))return target;
 const key=`outline:${id}`;
 if(!pending.has(key))pending.set(key,(async()=>{
  const bytes=await verified(await fetcher(new URL(target.outline.file,import.meta.url)),target.outline.sha256,'o índice do curso');
  const parsed=JSON.parse(new TextDecoder().decode(bytes));
  if(parsed.courseId!==id||!Array.isArray(parsed.units)||!parsed.units.length)throw Error('Índice do curso incompatível.');
  if(!target.units.length)target.units.push(...parsed.units);return target;
 })().finally(()=>pending.delete(key)));
 return pending.get(key);
}
// Browser only; Node imports are fully materialized to preserve existing model/test contracts.
export async function ensureBuiltInLevel(id,level,fetcher=defaultFetcher){
 if(needsOutline(builtin(id)))await ensureOutline(id,fetcher);
 const key=`${id}:${level}`;
 const pack=courseManifest.packs[key];
 if(!pack||loaded.has(key))return builtin(id);
 if(!pending.has(key)){
  const request=(async()=>{
   const response=await fetcher(new URL(pack.file,import.meta.url));
   if(!response.ok)throw Error(`Falha ao carregar ${level} (${response.status}).`);
   const bytes=new Uint8Array(await response.arrayBuffer());
   if(bytes.byteLength!==pack.bytes)throw Error(`Pacote ${level} incompleto.`);
   // WebCrypto verifies that a cached file belongs to the matching manifest release.
   if(globalThis.crypto?.subtle){
    const digest=await crypto.subtle.digest('SHA-256',bytes);
    const got=[...new Uint8Array(digest)].map(b=>b.toString(16).padStart(2,'0')).join('');
    if(got!==pack.sha256)throw Error(`Integridade inválida para ${level}.`);
   }
   let raw=bytes;
   if(pack.encoding==='gzip'){
    if(typeof DecompressionStream!=='function')throw Error('Atualize o navegador para abrir este pacote de imersão (gzip).');
    raw=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    if(raw.byteLength!==pack.uncompressedBytes)throw Error('Tamanho descompactado inválido.');
   }
   const parsed=JSON.parse(new TextDecoder().decode(raw)),target=builtin(id);
   if(!target||parsed.schemaVersion!==1||parsed.courseId!==id||parsed.level!==level||!Array.isArray(parsed.units)||parsed.units.length!==pack.units)throw Error(`Estrutura inválida do pacote ${level}.`);
   const offsets=new Map(target.units.map((u,i)=>[u.id,i]));
   let questions=0,lessons=0;
   for(const u of parsed.units){
    const at=offsets.get(u.id),old=target.units[at];
    if(!old||old.level!==level||!Array.isArray(u.lessons)||u.lessons.length!==old.lessons.length||!u.lessons.every((l,i)=>l.id===old.lessons[i].id&&Array.isArray(l.exercises)))throw Error(`IDs incompatíveis no pacote ${level}.`);
    lessons+=u.lessons.length;questions+=u.lessons.reduce((n,l)=>n+l.exercises.length,0);
   }
   if(lessons!==pack.lessons||questions!==pack.exercises)throw Error(`Contagens incompatíveis no pacote ${level}.`);
   // Update in-place: app state/session references and all historical IDs remain stable.
   for(const u of parsed.units)target.units[offsets.get(u.id)]=u;
   loaded.add(key);
   return target;
  })();
  pending.set(key,request.finally(()=>pending.delete(key)));
 }
 return pending.get(key);
}
export async function ensureAllBuiltInLevels(id,fetcher){
 await Promise.all(Object.keys(courseManifest.packs).filter(key=>key.startsWith(`${id}:`)).map(key=>ensureBuiltInLevel(id,key.split(':')[1],fetcher)));
 return builtin(id);
}
export function allLessons(course){return course.units.flatMap(unit=>unit.lessons.map(ls=>({...ls,unitId:unit.id,unitTitle:unit.title})));}
export function normalise(value){return String(value??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}\s']/gu,' ').replace(/\s+/g,' ').trim();}
export function isCorrect(q,input){return [q.answer,...(q.aliases||[])].some(ans=>normalise(ans)===normalise(input));}
export function isCorrectForLocale(q,input,locale='en-US'){
 // Multiple-choice bank questions compare the selected option exactly, preserving tone marks and punctuation.
 if(q.exactChoice)return String(input??'')===q.answer;
 // Japonês e chinês não usam espaços: os do modelo são só ajuda de leitura.
 const same=(a,b)=>{const fmt=v=>{let text=String(v??'').normalize('NFC').toLocaleLowerCase(locale).replace(/[’‘]/g,"'");if(/^en(?:-|$)/i.test(locale))text=text.normalize('NFD').replace(/[\u0300-\u036f]/g,'');return text.replace(/[^\p{L}\p{N}\p{M}\s]/gu,' ').replace(/\s+/g,/^(?:ja|zh)(?:-|$)/i.test(locale)?'':' ').trim();};return fmt(a)===fmt(b);};
 if([q.answer,...(q.aliases||[])].some(ans=>same(ans,input)))return true;
 // Inglês digitado ou falado: I'm = I am, colour = color. Em questões de escolha a diferença pode ser o assunto, então não vale.
 if(/^fr(?:-|$)/i.test(locale)&&q.type==='speak'){const given=frenchForms(input);return [q.answer,...(q.aliases||[])].some(ans=>frenchForms(ans)===given);}
 // Ditado do francês: escrever o número com algarismos (10 minutes, 8 h) também vale; o resto continua exato.
 if(/^fr(?:-|$)/i.test(locale)&&q.type==='type'&&q.speech){const f=v=>frenchForms(v,{spoken:false}),given=f(input);return [q.answer,...(q.aliases||[])].some(ans=>f(ans)===given);}
 if(!/^en(?:-|$)/i.test(locale)||!['type','speak'].includes(q.type))return false;
 // Na fala e no ditado, número por extenso e com algarismos valem igual.
 const numbers=q.type==='speak'||Boolean(q.speech);
 const given=englishForms(input,numbers);return [q.answer,...(q.aliases||[])].some(ans=>englishForms(ans,numbers).some(f=>given.includes(f)));
}
// Francês falado: o reconhecedor de voz escreve números com algarismos (8 h, 10 minutes) e o francês
// falado de verdade solta o ne (je sais pas) e encurta tu (t'as). Só vale para questões de falar.
export function frenchForms(value,{spoken=true}={}){
 let t=' '+String(value??'').normalize('NFC').toLocaleLowerCase('fr-FR').replace(/[’‘`´]/g,"'").replace(/[-‑]/g,' ').replace(/\s+/g,' ')+' ';
 if(spoken)t=t.replace(/(?<![\p{L}'])t'(as|es|étais|avais)(?!\p{L})/gu,'tu $1').replace(/(?<![\p{L}'])n'(?=\p{L})/gu,'').replace(/(?<![\p{L}'])ne(?![\p{L}'])/gu,' ');
 for(const [word,n] of FR_NUMBER_WORDS)t=t.replace(new RegExp(`(?<![\\p{L}'])${word}(?![\\p{L}])`,'gu'),String(n));
 return t.replace(/(\d+) ?h(?:eures?)?(?![\p{L}])/gu,'$1 heures').replace(/[^\p{L}\p{N}\p{M}\s]/gu,' ').replace(/\s+/g,' ').trim();
}
const FR_NUMBER_WORDS=(()=>{const u='deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize'.split(' '),out=[];
 u.forEach((w,i)=>out.push([w,i+2]));['dix sept','dix huit','dix neuf'].forEach((w,i)=>out.push([w,17+i]));
 ['vingt','trente','quarante','cinquante','soixante'].forEach((w,i)=>{const n=20+10*i;out.push([w,n],[`${w} et un`,n+1]);u.slice(0,8).forEach((x,k)=>out.push([`${w} ${x}`,n+2+k]));});
 ['dix','onze','douze','treize','quatorze','quinze','seize','dix sept','dix huit','dix neuf'].forEach((w,k)=>{out.push([`soixante ${w}`,70+k],[`quatre vingt ${w}`,90+k]);});
 out.push(['soixante et onze',71],['quatre vingts',80],['quatre vingt',80],['quatre vingt un',81]);u.slice(0,8).forEach((x,k)=>out.push([`quatre vingt ${x}`,82+k]));
 return out.sort((a,b)=>b[0].length-a[0].length);})();

const NUMBERS='zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
export function englishForms(value,spoken=false){
 let t=String(value??'').toLowerCase().replace(/[’‘`´]/g,"'").replace(/\bcan ?not\b|\bcan't\b/g,'can not').replace(/\bwon't\b/g,'will not').replace(/\bshan't\b/g,'shall not').replace(/n't\b/g,' not').replace(/'m\b/g,' am').replace(/'re\b/g,' are').replace(/'ve\b/g,' have').replace(/'ll\b/g,' will').replace(/\blet's\b/g,'let us')
  .replace(/\b(col|fav|hon|lab|flav|rum|hum|neighb|behavi)our/g,'$1or').replace(/\b(cent|theat|met|lit)re(s?)\b/g,'$1er$2').replace(/\bgrey\b/g,'gray').replace(/\bprogramme(s?)\b/g,'program$1').replace(/\b(organ|real|recogn|apolog)is(e|es|ed|ing|ation)\b/g,'$1iz$2').replace(/\b(travel|cancel)l(ed|ing|er)/g,'$1$2');
 if(spoken)t=t.replace(/[a-z]+/g,w=>NUMBERS.includes(w)?String(NUMBERS.indexOf(w)):w);
 const is=/\b(he|she|it|that|there|here|what|where|who|how|when|everything|everyone|someone|nothing|name|this)'s\b/g,out=[];
 for(const s of [' is',' has'])for(const d of [' would',' had'])out.push(t.replace(is,`$1${s}`).replace(/\b(i|you|he|she|it|we|they|there|who)'d\b/g,`$1${d}`).replace(/[^\p{L}\p{N}\s]/gu,' ').replace(/\s+/g,' ').trim());
 return [...new Set(out)];
}

// Deslize de digitação: só acento, ou uma única letra numa resposta longa. Não vale como acerto; dá uma segunda chance.
export function nearMiss(q,input,locale='en-US'){
 if(q?.exactChoice||isCorrectForLocale(q,input,locale))return null;
 const cjk=/^(?:ja|zh)(?:-|$)/i.test(locale),clean=v=>String(v??'').normalize('NFC').toLocaleLowerCase(locale).replace(/[’‘]/g,"'").replace(/[^\p{L}\p{N}\p{M}\s]/gu,' ').replace(/\s+/g,cjk?'':' ').trim(),bare=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const given=clean(input);if(!given)return null;
 for(const answer of [q.answer,...(q.aliases||[])]){const want=clean(answer);
  if(/^\p{Script=Latin}/u.test(want)&&bare(want)===bare(given))return 'accent';
  const a=[...want],b=[...given];if(a.length<(/^(?:ja|zh|ko)/i.test(locale)?4:6)||Math.abs(a.length-b.length)>1)continue;
  let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;let x=a.length,y=b.length;while(x>i&&y>i&&a[x-1]===b[y-1]){x--;y--;}
  const swap=x-i===2&&y-i===2&&a[i]===b[i+1]&&a[i+1]===b[i];if(x-i<=1&&y-i<=1||swap)return 'typo';}
 return null;}

// O limite de 2 MB vale para cursos importados pelo estúdio. Os cursos embutidos chegam em pacotes
// por nível (cada um bem menor) e os testes os validam inteiros com um teto próprio.
export function validateCourse(data,{maxBytes=2_000_000}={}){
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Arquivo inválido.');
 if(new TextEncoder().encode(JSON.stringify(data)).byteLength>maxBytes)throw Error('Curso maior que 2 MB. Divida os materiais em pacotes menores.');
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
