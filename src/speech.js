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
function watch(utter){clearTimeout(speechWatch);const done=()=>clearTimeout(speechWatch);utter.onstart=done;utter.onerror=done;speechWatch=setTimeout(()=>onSilent?.(),5000);}
export function speak(text,lang='en-US',rate=.88){
 if(!('speechSynthesis' in window))throw Error('Seu navegador não oferece leitura de voz.');
 const utter=new SpeechSynthesisUtterance(text);utter.lang=lang;utter.rate=rate;utter.pitch=1;
 const list=speechSynthesis.getVoices(),choice=matchingVoices(list,lang)[0];if(list.length&&!choice)throw Error('Seu aparelho não tem voz neste idioma. Leia o texto escrito.');if(choice)utter.voice=choice;
 watch(utter);say(utter);return utter;
}
// Celular: o Chrome do Android às vezes engole uma fala pedida logo depois de cancel(), e fica em pausa
// depois de trocar de aba; o Safari do iPhone só libera a voz depois de uma fala feita dentro de um toque.
let lastUtter=null,speechUnlocked=false;
function say(utter){
 lastUtter=utter;// guarda a referência: sem ela o iPhone pode descartar a fala antes de terminar
 try{speechSynthesis.resume?.();}catch{}
 const busy=speechSynthesis.speaking||speechSynthesis.pending;speechSynthesis.cancel();
 if(busy)setTimeout(()=>{if(lastUtter===utter)speechSynthesis.speak(utter);},90);else speechSynthesis.speak(utter);
}
export function unlockSpeech(){
 if(speechUnlocked||typeof window==='undefined'||!('speechSynthesis' in window))return;speechUnlocked=true;
 try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;u.rate=10;speechSynthesis.speak(u);}catch{}
}
// Sequência de falas com pausa natural e vozes distintas quando disponíveis.
// Não usa IA paga nem produz arquivo MP3; a qualidade depende das vozes instaladas.
export function speakConversation(turns,lang='en-US',rate=.86){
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
export function cleanupSpeech(){clearTimeout(speechWatch);stopRecognition();stopRecording();if('speechSynthesis' in window)speechSynthesis.cancel();}
