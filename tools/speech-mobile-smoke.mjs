// Voz no celular: depois de cancel(), a fala nova espera um instante; a fila é retomada; o 1º toque libera a voz.
import assert from 'node:assert/strict';
const log=[];let speaking=false;
globalThis.window=globalThis;
globalThis.SpeechSynthesisUtterance=class{constructor(t){this.text=t;this.volume=1;}};
globalThis.speechSynthesis={get speaking(){return speaking;},pending:false,getVoices:()=>[{lang:'en-US',localService:true}],cancel(){log.push('cancel');speaking=false;},resume(){log.push('resume');},speak(u){log.push('speak:'+u.text);speaking=true;}};
const {speak,unlockSpeech}=await import('../src/speech.js');
speak('hello','en-US');assert.deepEqual(log,['resume','cancel','speak:hello']);
log.length=0;speak('again','en-US');// ainda falando: cancela e só fala depois de um instante
assert.deepEqual(log,['resume','cancel']);await new Promise(r=>setTimeout(r,120));assert.deepEqual(log.at(-1),'speak:again');
log.length=0;speaking=false;unlockSpeech();unlockSpeech();assert.deepEqual(log,['speak: '],'libera uma vez só, em silêncio');
console.log('speech mobile ok');
