/** Indicadores descritivos de revisão: processamento local, sem IA e sem notas CEFR. */
const STOP=new Set(('a an the and or but to of in on for with from by at as is are was were be been being it its this that these those i you he she we they me my your our their his her not no do does did have has had will would should shall can could may might very more most much many some any into out over under up down so if then than who which what when where how about after before also such just there here all one two three first second people things way other because through between only same each them there who get got make made take use used like').split(/\s+/));
const TOKENS=/[\p{L}\p{N}]+(?:[’'-][\p{L}\p{N}]+)*/gu;
const MAX=5500;
const trimInput=s=>String(s??'').slice(0,MAX);
export function tokensOf(value){return (trimInput(value).match(TOKENS)||[]).map(x=>x.toLocaleLowerCase('en'));}
function words(value){return (trimInput(value).match(TOKENS)||[]);}
function paragraphs(value){return trimInput(value).trim().split(/\n\s*\n/).filter(x=>x.trim());}
function sentences(value){return trimInput(value).split(/(?<=[.!?])(?:\s+|$)|\n+/u).map(v=>v.trim()).filter(Boolean);}
function frequentTerms(ts){const freq=new Map();for(const w of ts){if(w.length<5||STOP.has(w)||/^\d+$/.test(w))continue;freq.set(w,(freq.get(w)||0)+1);}return [...freq].filter(([w,n])=>n>=3).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,3).map(([word,count])=>({word,count}));}
const MARKERS={
 comparison:/\b(?:however|although|whereas|while|nevertheless|nonetheless|on the other hand|in contrast|despite|yet)\b/i,
 example:/\b(?:for example|for instance|such as|to illustrate|consider the case|one example)\b/i,
 qualification:/\b(?:may|might|could|perhaps|possibly|in some cases|under certain conditions|to some extent|likely|appears to|suggests that)\b/i,
 conclusion:/\b(?:in conclusion|to conclude|ultimately|therefore|for these reasons|in summary|i recommend|we recommend)\b/i
};
export function analyzeComposition(task,text){
 if(!task||!['A1','A2','B1','B2','C1','C2'].includes(task.level))throw Error('Oficina sem nível válido.');
 const raw=trimInput(text),ts=tokensOf(raw),ps=paragraphs(raw),ss=sentences(raw);
 const long=ss.map((sentence,index)=>({index:index+1,words:words(sentence).length,excerpt:sentence.slice(0,115)})).filter(s=>s.words>=36).slice(0,3);
 const recurring=frequentTerms(ts);
 const signals=Object.fromEntries(Object.entries(MARKERS).map(([k,re])=>[k,re.test(raw)]));
 const observations=[];
 if(ts.length<task.min)observations.push(`Extensão: ${ts.length} palavras, abaixo da faixa sugerida de ${task.min}–${task.max}. Retome os pontos do roteiro antes de acrescentar frases.`);
 else if(ts.length>task.max)observations.push(`Extensão: ${ts.length} palavras, acima da faixa sugerida de ${task.min}–${task.max}. Verifique se há trechos redundantes.`);
 else observations.push(`Extensão: ${ts.length} palavras dentro da faixa sugerida. Isso não mede correção ou qualidade.`);
 if(task.level!=='A1'){
  observations.push(ps.length<2?'O texto não tem separações de parágrafo em branco. Experimente organizar ideias em blocos se isso ajudar o leitor.':`Foram detectados ${ps.length} blocos de parágrafo. Confira se cada bloco desenvolve uma ideia.`);
 }
 if(long.length)observations.push(`${long.length} frase(s) com pelo menos 36 palavras identificada(s). Revise a legibilidade; uma frase longa pode estar correta.`);
 if(recurring.length)observations.push(`Termos frequentes: ${recurring.map(x=>`${x.word} (${x.count}×)`).join(', ')}. Verifique se as repetições são intencionais ou necessárias.`);
 if(['B1','B2','C1','C2'].includes(task.level)&&!signals.example)observations.push('Não identifiquei expressões explícitas como “for example” ou “such as”. Considere se algum argumento precisa de exemplo concreto.');
 if(['B2','C1','C2'].includes(task.level)&&!signals.comparison)observations.push('Não identifiquei marcadores como “however”, “although” ou “whereas”. Verifique se posições diferentes estão claramente conectadas.');
 if(['C1','C2'].includes(task.level)&&!signals.qualification)observations.push('Não identifiquei expressões como “may”, “might” ou “to some extent”. Verifique se sua redação explicita incertezas quando necessário.');
 return {words:ts.length,paragraphs:ps.length,sentences:ss.length,longSentences:long,recurring,signals,observations:observations.slice(0,7)};
}
export function compareCompositions(draft,revision){
 const before=tokensOf(draft),after=tokensOf(revision);
 const a=new Map(),b=new Map();for(const w of before)a.set(w,(a.get(w)||0)+1);for(const w of after)b.set(w,(b.get(w)||0)+1);
 const retained=[...b].reduce((s,[w,n])=>s+Math.min(n,a.get(w)||0),0);
 const newlyAdded=[...b].filter(([w])=>!a.has(w)&&w.length>=5&&!STOP.has(w)).sort((x,y)=>y[1]-x[1]||x[0].localeCompare(y[0])).slice(0,6).map(([w])=>w);
 return {firstWords:before.length,revisedWords:after.length,wordDelta:after.length-before.length,added:Math.max(0,after.length-retained),removed:Math.max(0,before.length-retained),newTerms:newlyAdded,unchanged:trimInput(draft).trim()===trimInput(revision).trim()};
}
