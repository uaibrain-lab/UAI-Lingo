// Oficina oral local: indicadores do TEXTO registrado, não da qualidade acústica.
// O aluno pode escrever ou ditar e salvar uma segunda formulação sem substituir a primeira.
// Nenhuma nota, API, upload de voz, certificação CEFR ou diagnóstico gramatical.
const LEVELS=['A1','A2','B1','B2','C1','C2'];
export const oralFocus=Object.freeze({
 A1:'Tente uma resposta curta e completa; confira se cumprimentou, respondeu ou agradeceu conforme a situação.',
 A2:'Tente ligar duas informações, explicar um motivo ou fazer uma pergunta de acompanhamento.',
 B1:'Organize acontecimentos e inclua um motivo, consequência ou próximo passo.',
 B2:'Formule uma posição, considere uma objeção e explique como a avaliaria.',
 C1:'Experimente qualificar sua posição, reformular uma ideia ou propor um compromisso.',
 C2:'Experimente reconhecer pressupostos, ponderar consequências e limitar generalizações.'
});
const STOP=new Set('a an and are as at be but by do for from had has have he her his i if in is it its me my of on or our she so that the their them there they this to was we were what when where which who will with would you your'.split(' '));
const tidy=v=>String(v??'').trim().slice(0,1000);
const tokens=v=>tidy(v).toLocaleLowerCase('en').match(/[\p{L}]+(?:[’'-][\p{L}]+)*/gu)||[];
const sequences={
 reason:/\b(?:because|since|as a result|therefore|consequently)\b/i,
 contrast:/\b(?:but|however|although|whereas|nevertheless|on the other hand)\b/i,
 example:/\b(?:for example|for instance|such as)\b/i,
 caution:/\b(?:might|may|could|perhaps|arguably|it seems|to some extent)\b/i,
 question:/\?/,
};
export function oralRetryKey(courseId,scenarioId,turn){
 if(![courseId,scenarioId].every(v=>typeof v==='string'&&/^[a-z0-9-]{1,75}$/i.test(v))||!Number.isInteger(turn)||turn<0||turn>9)throw Error('Identificador inválido para a segunda tentativa');
 return `speaking:retry:${courseId}:${scenarioId}:${turn}`;
}
export function oralObservations(level,text){
 if(!LEVELS.includes(level))throw Error('Nível oral inválido');
 const draft=tidy(text),items=tokens(draft);
 const signals=Object.fromEntries(Object.entries(sequences).map(([k,pattern])=>[k,pattern.test(draft)]));
 const counts=new Map();for(const item of items){if(item.length>=4&&!STOP.has(item))counts.set(item,(counts.get(item)||0)+1);}
 const recurring=[...counts.entries()].filter(([_,count])=>count>=3).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([word,count])=>({word,count}));
 const observed=Object.entries(signals).filter(([,v])=>v).map(([key])=>({reason:'motivo ou consequência',contrast:'contraste',example:'exemplificação',caution:'cautela ou possibilidade',question:'pergunta'}[key]));
 return {words:items.length,characters:draft.length,signals,observed,recurring,focus:oralFocus[level],note:'Indicadores do texto registrado; não medem pronúncia, fluência, precisão gramatical ou se a resposta atende à tarefa.'};
}
export function oralComparison(original,retry){
 const a=tokens(original),b=tokens(retry),aSet=new Set(a),bSet=new Set(b);
 const added=[...bSet].filter(x=>!aSet.has(x)).slice(0,8);
 const removed=[...aSet].filter(x=>!bSet.has(x)).slice(0,8);
 return {originalWords:a.length,retryWords:b.length,changed:a.join(' ')!==b.join(' '),added,removed,note:'Diferenças de palavras entre os textos; não indicam melhora ou piora na expressão oral.'};
}
