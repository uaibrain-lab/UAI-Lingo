// Índice editorial: metadados curados, sem consulta à API do YouTube.
// A atribuição de níveis é uma sugestão pedagógica, NÃO um selo do criador.
// Apenas IDs de vídeos: a reprodução é feita exclusivamente pelo player oficial.
const commonPrompts = [
  'Resuma em inglês, com suas palavras, o que foi discutido.',
  'Anote duas expressões novas e tente empregá-las em frases originais.',
  'Que opinião ou intenção você identificou? Que pistas de entonação ajudaram?'
];
import {verifiedVideos} from './video-assessments.js';
// Apenas vídeos de canais oficiais com referências documentadas da conversa.
export const curatedVideos = Object.freeze(verifiedVideos.map(v=>({...v,verified:true})));
export const levels=['A1','A2','B1','B2','C1','C2'];
export function parseYouTubeId(raw){
 const input=String(raw??'').trim();
 if(/^[A-Za-z0-9_-]{11}$/.test(input))return input;
 let url;try{url=new URL(input);}catch{return null;}
 const host=url.hostname.toLowerCase().replace(/^www\./,'').replace(/^m\./,'');
 if(host==='youtu.be')return /^[A-Za-z0-9_-]{11}$/.test(url.pathname.slice(1))?url.pathname.slice(1):null;
 if(!['youtube.com','youtube-nocookie.com','music.youtube.com'].includes(host))return null;
 const path=url.pathname;
 const id=path==='/watch'?url.searchParams.get('v'):path.match(/^\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})(?:\/)?$/)?.[1];
 return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:null;
}
export function normalizeVideo(source){
 if(!source||typeof source!=='object')throw Error('Vídeo inválido.');
 const videoId=parseYouTubeId(source.videoId||source.url||'');
 if(!videoId)throw Error('Use um link do YouTube ou ID válido de 11 caracteres.');
 const title=String(source.title||'').trim().slice(0,130);
 const channel=String(source.channel||'Criador do vídeo').trim().slice(0,90);
 const level=String(source.level||'A2');
 if(!title)throw Error('Informe um título para o vídeo.');
 if(!levels.includes(level))throw Error('O nível deve ser A1, A2, B1, B2, C1 ou C2.');
 const prompts=Array.isArray(source.prompts)?source.prompts.filter(x=>typeof x==='string').slice(0,5).map(x=>x.trim().slice(0,280)).filter(Boolean):commonPrompts;
 return {id:`personal-${videoId}`,videoId,title,channel,level,topic:String(source.topic||'Conversação').slice(0,75),duration:'',startSeconds:0,objective:String(source.objective||'Ouça a conversa e pratique compreensão auditiva.').slice(0,400),prompts:prompts.length?prompts:[...commonPrompts],custom:true};
}
export function embedUrl(video){
 const id=parseYouTubeId(video?.videoId||'');if(!id)throw Error('Identificador inválido.');
 const start=Math.max(0,Math.min(86400,Math.trunc(Number(video?.startSeconds)||0)));
 return `https://www.youtube-nocookie.com/embed/${id}?rel=0&playsinline=1&cc_load_policy=1${start?`&start=${start}`:''}`;
}
export function watchUrl(video){
 const id=parseYouTubeId(video?.videoId||'');return id?`https://www.youtube.com/watch?v=${id}`:null;
}
