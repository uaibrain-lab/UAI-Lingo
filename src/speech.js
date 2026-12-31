import {audioKey,audioLang} from './audio-key.js';
let activeRecognition=null;
let activeRecorder=null;
let activeStream=null;
// Prefer installed voices; fall back only to another voice of the same language.
export function matchingVoices(voices,lang){
 const wanted=String(lang).toLowerCase().replaceAll('_','-'),base=wanted.split('-')[0];
 return (Array.isArray(voices)?voices:[]).filter(v=>{const code=String(v.lang||'').toLowerCase().replaceAll('_','-');return code.split('-')[0]===base;}).sort((a,b)=>{
  const score=v=>(v.localService===true?2:0)+(String(v.lang).toLowerCase().replaceAll('_','-')===wanted?1:0);return score(b)-score(a);
 });
}
// Navegadores entregam a lista de vozes aos poucos; vazia significa "ainda não sei", não "não tem".
export function voiceStatus(lang){if(!('speechSynthesis' in window))return 'missing';const list=speechSynthesis.getVoices?.()||[];return !list.length?'unknown':matchingVoices(list,lang).length?'ok':'missing';}
let speechWatch=null,onSilent=null;
export function onSpeechSilent(callback){onSilent=callback;}
function watch(utter){clearTimeout(speechWatch);const done=()=>clearTimeout(speechWatch);utter.onstart=done;utter.onerror=e=>{done();if(e?.error&&!['interrupted','canceled'].includes(e.error))onSilent?.(e.error);};speechWatch=setTimeout(()=>onSilent?.('silent'),5000);speechWatch?.unref?.();}
function ttsSpeak(text,lang='en-US',rate=.88){
 if(!('speechSynthesis' in window))throw Error('Seu navegador não oferece leitura de voz.');
 const utter=new SpeechSynthesisUtterance(text);utter.lang=lang;utter.rate=rate;utter.pitch=1;
 const list=speechSynthesis.getVoices(),choice=matchingVoices(list,lang)[0];if(list.length&&!choice)throw Error('Seu aparelho não tem voz neste idioma. Leia o texto escrito.');if(choice)utter.voice=choice;
 watch(utter);say(utter);return utter;
}
// Celular. Três problemas reais, um em cada linha abaixo:
// 1) o Chrome do Android às vezes engole a fala pedida logo depois de cancel() (o app cancela ao trocar de questão):
//    fala na hora e, se em 700 ms ela não começou, pede de novo uma vez;
// 2) o iPhone só libera a voz quando a primeira fala sai dentro de um toque: por isso nunca adiar a fala com setTimeout;
// 3) o iPhone descarta a fala se ninguém guarda referência a ela antes de terminar.
let lastUtter=null,speechUnlocked=false,retryTimer=null;
function say(utter){
 lastUtter=utter;clearTimeout(retryTimer);
 if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel();
 try{speechSynthesis.resume?.();}catch{}
 let started=false;const prev=utter.onstart;utter.onstart=e=>{started=true;prev?.(e);};
 speechSynthesis.speak(utter);
 retryTimer=setTimeout(()=>{if(!started&&lastUtter===utter&&!speechSynthesis.speaking){try{speechSynthesis.cancel();speechSynthesis.speak(utter);}catch{}}},700);retryTimer?.unref?.();
}
// Chamado no primeiro toque (touchend/click/tecla, que são os gestos que o iPhone aceita): uma fala muda libera a voz
// para as falas automáticas que vêm depois, como o áudio da primeira questão.
export function unlockSpeech(){
 if(speechUnlocked||typeof window==='undefined'||!('speechSynthesis' in window))return false;speechUnlocked=true;
 try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.rate=1;u.lang='en-US';speechSynthesis.speak(u);}catch{}
 return true;
}
// Sequência de falas com pausa natural e vozes distintas quando disponíveis.
// Não usa IA paga nem produz arquivo MP3; a qualidade depende das vozes instaladas.
function ttsConversation(turns,lang='en-US',rate=.86){
 if(!('speechSynthesis' in window))throw Error('Seu aparelho não tem voz para ler em voz alta.');
 const list=speechSynthesis.getVoices(),matched=matchingVoices(list,lang);if(list.length&&!matched.length)throw Error('Seu aparelho não tem voz neste idioma. Leia o diálogo escrito.');
 const installed=matched.filter(v=>v.localService===true),all=installed.length?installed:matched;
 const labels=[...new Set(turns.map(x=>x.speaker))];
 const voices=labels.map((_,i)=>all[i%Math.max(1,all.length)]||null);
 const play=i=>{if(i>=turns.length)return;const turn=turns[i];
  const utter=new SpeechSynthesisUtterance(turn.text);utter.lang=lang;utter.rate=rate;
  const voice=voices[labels.indexOf(turn.speaker)];if(voice)utter.voice=voice;
  utter.onend=()=>play(i+1);if(i===0)say(utter);else{lastUtter=utter;speechSynthesis.speak(utter);}
 };
 play(0);
}
export function canRecognize(){return Boolean(window.SpeechRecognition||window.webkitSpeechRecognition);}
export function startRecognition(lang,onResult,onError,onEnd){
 stopRecognition();const Cls=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Cls){onError('O ditado não funciona aqui. Grave a sua voz ou digite.');return false;}
 const r=new Cls();activeRecognition=r;r.lang=lang;r.continuous=false;r.interimResults=false;r.maxAlternatives=3;
 r.onresult=e=>{const alternatives=Array.from(e.results[0]).map(x=>x.transcript);onResult(alternatives);};
 r.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed')onError('Microfone negado. Verifique a permissão do site.');else if(e.error==='no-speech')onError('Não detectei voz. Tente em local silencioso.');else if(e.error==='network')onError('Reconhecimento depende da rede neste navegador. Você pode digitar ou gravar.');else onError('Não deu para entender a fala: '+e.error);};
 r.onend=()=>{if(activeRecognition===r)activeRecognition=null;onEnd();};
 try{r.start();return true;}catch(e){onError(e.message||'Falha ao iniciar');return false;}
}
export function stopRecognition(){if(activeRecognition){try{activeRecognition.abort();}catch{}activeRecognition=null;}}
export async function startRecording(onStop){
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)throw Error('Este navegador não grava áudio.');
 stopRecording();const stream=await navigator.mediaDevices.getUserMedia({audio:true});activeStream=stream;
 let mime=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(m=>MediaRecorder.isTypeSupported?.(m));
 const rec=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);activeRecorder=rec;const chunks=[];
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
 rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(activeStream===stream)activeStream=null;if(chunks.length){const url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||'audio/webm'}));onStop(url);}};
 rec.start();return true;
}
export function stopRecording(){if(activeRecorder&&activeRecorder.state!=='inactive')activeRecorder.stop();activeRecorder=null;if(activeStream){activeStream.getTracks().forEach(t=>t.stop());activeStream=null;}}
export function cleanupSpeech(){clearTimeout(speechWatch);stopRecognition();stopRecording();stopFile();if('speechSynthesis' in window)speechSynthesis.cancel();}

// Áudio gravado (MP3 em audio/, feito com voz neural livre no CI): toca em qualquer navegador, inclusive no iPhone
// com o botão de silencioso ligado ou sem voz instalada. Só quando a frase não tem arquivo, usa a voz do aparelho.
const AUDIO_BASE=new URL('../audio/',import.meta.url);
let audioIndex=null,indexPending=null,player=null,fileTicket=0;
export function loadAudioIndex(fetcher=globalThis.fetch){
 if(audioIndex||indexPending||!fetcher)return indexPending;
 indexPending=Promise.resolve().then(()=>fetcher(new URL('index.json',AUDIO_BASE).href)).then(r=>r&&r.ok?r.json():{}).then(j=>{audioIndex=Object.fromEntries(['en','fr','es'].map(l=>[l,new Set(Array.isArray(j?.[l])?j[l]:[])]));}).catch(()=>{audioIndex=null;}).finally(()=>{indexPending=null;});
 return indexPending;
}
export function audioFile(text,lang){const l=audioLang(lang),key=audioKey(text,l);return audioIndex?.[l]?.has(key)?new URL(`${l}/${key}.mp3`,AUDIO_BASE).href:null;}
function getPlayer(){if(player||typeof Audio==='undefined')return player;player=new Audio();player.preload='auto';try{player.setAttribute('playsinline','');player.preservesPitch=true;}catch{}return player;}
function stopFile(){fileTicket++;try{player?.pause();}catch{}}
// Toca uma lista de arquivos em sequência no mesmo elemento de áudio (o iPhone libera o elemento depois do 1º toque).
function playFiles(srcs,rate,onFail){
 const p=getPlayer();if(!p||!srcs.length)return false;
 if('speechSynthesis' in globalThis)try{speechSynthesis.cancel();}catch{}
 const ticket=++fileTicket;let i=0;
 const next=()=>{if(ticket!==fileTicket)return;if(i>=srcs.length){p.onended=null;return;}
  p.onended=()=>{i++;if(i<srcs.length)setTimeout(next,i?350:0);};p.onerror=()=>{if(ticket===fileTicket)onFail?.();};
  p.muted=false;p.src=srcs[i];p.playbackRate=Math.max(.6,Math.min(1.2,rate/.9));
  const r=p.play();if(r?.catch)r.catch(e=>{if(ticket===fileTicket&&e?.name!=='AbortError')onFail?.();});};
 next();return true;
}
export function speak(text,lang='en-US',rate=.88){
 const src=audioFile(text,lang);
 if(src&&playFiles([src],rate,()=>{try{ttsSpeak(text,lang,rate);}catch{onSilent?.('missing');}}))return {src};
 stopFile();if(!audioIndex)loadAudioIndex();
 return ttsSpeak(text,lang,rate);
}
export function speakConversation(turns,lang='en-US',rate=.86){
 const srcs=(turns||[]).map(t=>audioFile(t?.text,lang));
 if(srcs.length&&srcs.every(Boolean)&&playFiles(srcs,rate,()=>{try{ttsConversation(turns,lang,rate);}catch{onSilent?.('missing');}}))return;
 stopFile();if(!audioIndex)loadAudioIndex();
 return ttsConversation(turns,lang,rate);
}
// Primeiro toque: além da voz do aparelho, libera o elemento de áudio (som mudo de 0,1 s) para o iPhone tocar os arquivos depois.
const SILENT='data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4LjI5LjEwMAAAAAAAAAAAAAAA//tQwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAACAAABIADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDA//////////////////////////////////////////////8AAAAATGF2YzU4LjU0AAAAAAAAAAAAAAAAJAAAAAAAAAAAASDs90hvAAAAAAAAAAAAAAAAAAAA//tQxAADwAABpAAAACAAADSAAAAETEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
let fileUnlocked=false;
export function unlockAudioFiles(){if(fileUnlocked)return false;const p=getPlayer();if(!p)return false;fileUnlocked=true;try{p.muted=true;p.src=SILENT;const r=p.play();const done=()=>{try{if(p.src===SILENT)p.pause();p.muted=false;}catch{}};r?.then?r.then(done,done):done();}catch{}return true;}
