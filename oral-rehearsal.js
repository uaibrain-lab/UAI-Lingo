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
const STOP_EN=new Set('a an and are as at be but by do for from had has have he her his i if in is it its me my of on or our she so that the their them there they this to was we were what when where which who will with would you your'.split(' '));
const STOP_FR=new Set('alors avec avoir cette comme dans elle elles être fait leur mais nous pour quand sans sont tous vous votre très aussi bien'.split(' '));
const tidy=v=>String(v??'').trim().slice(0,1000);
const tokens=v=>tidy(v).toLocaleLowerCase('en').match(/[\p{L}]+(?:[’'-][\p{L}]+)*/gu)||[];
// Marcadores do francês, para os desafios abertos do curso de francês.
const sequencesFr={
 reason:/(?:parce qu|\bcar\b|\bdonc\b|\bc’est pourquoi\b|\bc'est pourquoi\b|\bpar conséquent\b|\bpuisqu)/i,
 contrast:/(?:\bmais\b|\bcependant\b|\bpourtant\b|\bbien qu|\bpar contre\b|\ben revanche\b|\btoutefois\b)/i,
 example:/(?:\bpar exemple\b|\bcomme\b|\bnotamment\b)/i,
 caution:/(?:\bpeut-être\b|\bil semble\b|\bil se peut\b|\bpourrait\b|\bpourraient\b|\bsans doute\b|\bdans une certaine mesure\b)/i,
 question:/\?/,
};
// Marcadores do espanhol, para os desafios abertos do curso de espanhol.
const sequencesEs={
 reason:/(?:\bporque\b|\bya que\b|\bpor eso\b|\basí que\b|\bpor lo tanto\b|\bpuesto que\b)/i,
 contrast:/(?:\bpero\b|\bsin embargo\b|\baunque\b|\ben cambio\b|\bno obstante\b)/i,
 example:/(?:\bpor ejemplo\b|\bcomo\b|\bsobre todo\b)/i,
 caution:/(?:\bquizás?(?![a-záéíóúñ])|\btal vez\b|\bpuede que\b|\bparece que\b|\bpodría\b|\ba lo mejor\b)/i,
 question:/\?/,
};
const STOP_ES=new Set('para pero como este esta esto porque cuando donde sobre todo todos también muy bien hasta desde entre'.split(' '));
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
export function oralObservations(level,text,lang='en'){
 if(!LEVELS.includes(level))throw Error('Nível oral inválido');
 const draft=tidy(text),items=tokens(draft),fr=lang==='fr',es=lang==='es',patterns=fr?sequencesFr:es?sequencesEs:sequences,STOP=fr?STOP_FR:es?STOP_ES:STOP_EN;
 const signals=Object.fromEntries(Object.entries(patterns).map(([k,pattern])=>[k,pattern.test(draft)]));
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
