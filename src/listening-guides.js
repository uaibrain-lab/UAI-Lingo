// Guias autorais de escuta: a transcrição permanece exclusivamente no fornecedor original.
export function getListeningGuide(video){
 const generic={before:'Antes de assistir, anote uma hipótese sobre o tema e uma pergunta que espera responder.',evidence:'Durante a escuta, encontre um fato e uma inferência. Depois confira ambos na transcrição oficial, se disponível.',after:'Escreva 3–5 frases com suas palavras. O que você entendeu e qual dúvida permanece?'};
 const guide=video?.listeningGuide||generic;
 return {before:String(guide.before||generic.before),evidence:String(guide.evidence||generic.evidence),after:String(guide.after||generic.after)};
}
export function noteKey(video,stage){
 if(!video||!/^[A-Za-z0-9_-]{11}$/.test(video.videoId)||!['before','evidence','after'].includes(stage))throw Error('Chave de estudo inválida.');
 return `listening:${video.videoId}:${stage}`;
}
export function sanitizeListeningNote(value){return String(value??'').trim().slice(0,2500)}
