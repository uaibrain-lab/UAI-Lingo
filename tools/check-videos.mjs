// Confere, pelo oEmbed público do YouTube (sem chave), se cada vídeo e música do app existe e aceita ser
// incorporado. Roda no CI (precisa de internet) e escreve um relatório em Markdown na saída padrão.
// 200 = toca no app; 401/403 = o dono não deixa tocar fora do YouTube; 404/400 = vídeo removido ou privado.
import {curatedVideos,parseYouTubeId} from '../src/youtube-library.js';
import {curatedSongs} from '../src/music-library.js';
const cat=await import('../src/open-media-catalog.js').catch(()=>({}));
const items=[...curatedVideos.map(v=>({id:v.videoId,title:v.title,where:'Conversas reais'})),...curatedSongs.map(s=>({id:s.videoId||parseYouTubeId(s.url||''),title:s.title,where:'Músicas'}))];
for(const m of (cat.mediaCatalog||[])){const id=parseYouTubeId(m?.videoId||m?.url||m?.src||'');if(id)items.push({id,title:m.title,where:'Fontes abertas'});}
const seen=new Map();for(const it of items)if(it.id&&!seen.has(it.id))seen.set(it.id,it);
const bad=[];let ok=0;
for(const it of seen.values()){
 let code=0;try{const r=await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent('https://www.youtube.com/watch?v='+it.id)}`,{signal:AbortSignal.timeout(10000)});code=r.status;}catch{code=-1;}
 if(code===200)ok++;else bad.push({...it,code});
}
console.log(`## Vídeos e músicas do YouTube\n\n${ok} de ${seen.size} tocam no app.\n`);
console.log(bad.length?bad.map(b=>`- ${b.code===401||b.code===403?'não deixa incorporar':b.code===-1?'sem resposta':'removido ou privado'} (${b.code}): ${b.where} · ${b.title} · ${b.id}`).join('\n'):'- todos tocam');
