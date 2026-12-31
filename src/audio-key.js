// Nome do arquivo de áudio gravado para uma frase: o mesmo no app e na ferramenta que grava (tools/collect-speech.mjs).
export const normSpeech=text=>String(text??'').normalize('NFC').replace(/\s+/g,' ').trim();
const fnv=(text,seed)=>{let h=seed>>>0;for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(16).padStart(8,'0');};
export const audioLang=lang=>String(lang||'').slice(0,2).toLowerCase();
export function audioKey(text,lang){const t=audioLang(lang)+'|'+normSpeech(text);return fnv(t,2166136261)+fnv(t,0x9747b28c);}
