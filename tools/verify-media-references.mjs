// Opt-in live media reference check, not used at runtime or during the offline tests.
// Node 24+ supports --use-env-proxy in restricted network environments.
// Usage: node --use-env-proxy tools/verify-media-references.mjs --lang es,it --limit 10
//        node --use-env-proxy tools/verify-media-references.mjs --id es-podcast-easy-28,ja-shun-podcast-intro
// HTTP success verifies a reference, not playback in every country/device.
// Uncertain responses (e.g. 403, 429) are reported, never used to delete content.
import {mediaCatalog,mediaPlayback,validateMediaCatalog} from '../src/open-media-catalog.js';

const args=process.argv.slice(2);
const option=name=>{const i=args.indexOf(name);return i<0?null:args[i+1];};
const ids=option('--id')?.split(','),langs=option('--lang')?.split(',');
const limit=option('--limit')===null?Infinity:Number(option('--limit'));
const entries=mediaCatalog.filter(e=>(!ids||ids.includes(e.id))&&(!langs||langs.includes(e.lang))).slice(0,limit);
const errors=validateMediaCatalog();
if(errors.length||!entries.length||(ids&&ids.some(id=>!mediaCatalog.some(e=>e.id===id)))) {
 console.error(errors.length?errors.join('\n'):'No entries matched or unknown ID(s).');
 process.exit(1);
}
const headers={'User-Agent':'UAI-Lingo-Media-Reference-Check/1.0'};
const request=(url,method='GET')=>fetch(url,{method,redirect:'follow',headers,signal:AbortSignal.timeout(20000)});
const status=(r,label)=>({status:r.status===404||r.status===410?'unavailable':'inconclusive',detail:label+' HTTP '+r.status});
const verified=detail=>({status:'verified',detail});
async function verify(e){
 const p=mediaPlayback(e);
 if(p?.provider==='youtube'){
  const u='https://www.youtube.com/oembed?'+new URLSearchParams({url:e.url,format:'json'});
  const r=await request(u);if(!r.ok)return status(r,'oEmbed');
  const d=await r.json();
  if(d.type!=='video'||!d.title||!d.author_name||!String(d.html).includes('https://www.youtube.com/embed/'+p.videoId))
   return {status:'inconclusive',detail:'oEmbed missing expected title, publisher or iframe'};
  return verified('oEmbed: '+d.author_name+' — '+d.title);
 }
 if(p?.provider==='fireside'||p?.provider==='podbean'){
  const source=await request(e.url);
  if(!source.ok)return status(source,'Episode page');
  const html=await source.text(),token=e.playback.episodeId;
  const host=p.provider==='fireside'?'player.fireside.fm/v3/':'www.podbean.com/player-v2/';
  if(!html.includes(token)||!html.includes(host))return {status:'inconclusive',detail:'Publisher page no longer references the expected player'};
  const r=await request(p.src,'HEAD');if(!r.ok)return status(r,'Embed');
  if(r.headers.get('x-frame-options')||/frame-ancestors\s+(?:'none'|'self')\s*(?:;|$)/i.test(r.headers.get('content-security-policy')||''))
   return {status:'inconclusive',detail:'Check provider framing restrictions'};
  return verified('Publisher embed HTTP '+r.status);
 }
 if(p?.provider==='wikimedia'){
  const r=await request(p.src,'HEAD');if(!r.ok)return status(r,'Original media');
  const t=r.headers.get('content-type')||'';
  if(!/^(?:audio\/|video\/|application\/ogg)/.test(t))return {status:'inconclusive',detail:'Unexpected media type: '+t};
  return verified('Original media: '+t);
 }
 let r=await request(e.url,'HEAD');
 if([403,405,501].includes(r.status)){r=await request(e.url);await r.body?.cancel();}
 return r.ok?verified('Public source HTTP '+r.status+' (not individual playback)'):status(r,'Public source');
}
const results=[];
for(let offset=0;offset<entries.length;offset+=3){
 const batch=entries.slice(offset,offset+3);
 await Promise.all(batch.map(async e=>{
  let result;
  try{result=await verify(e);}catch(err){result={status:'inconclusive',detail:String(err.message||err)};}
  const row={id:e.id,lang:e.lang,...result};results.push(row);
  console.log(JSON.stringify(row));
 }));
}
const counts=Object.fromEntries(['verified','unavailable','inconclusive'].map(k=>[k,results.filter(r=>r.status===k).length]));
console.log(JSON.stringify({checked:entries.length,...counts}));
if(counts.unavailable||counts.inconclusive)process.exitCode=2;
