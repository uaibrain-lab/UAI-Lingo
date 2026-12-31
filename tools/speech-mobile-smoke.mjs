// Voz no celular: fala sai na hora (o iPhone exige que seja no toque); se o Chrome do Android a engolir, pede de novo uma vez.
import assert from 'node:assert/strict';
const log=[];let speaking=false,swallow=false,last=null;
globalThis.window=globalThis;
globalThis.SpeechSynthesisUtterance=class{constructor(t){this.text=t;this.volume=1;}};
globalThis.speechSynthesis={get speaking(){return speaking;},pending:false,paused:false,getVoices:()=>[{lang:'en-US',localService:true}],cancel(){log.push('cancel');speaking=false;},resume(){log.push('resume');},
 speak(u){log.push('speak:'+u.text);last=u;if(swallow){swallow=false;return;}speaking=true;setTimeout(()=>u.onstart?.({}),5);}};
const {speak,unlockSpeech}=await import('../src/speech.js');
speak('hello','en-US');assert.deepEqual(log,['resume','speak:hello'],'fala na hora, sem esperar');
await new Promise(r=>setTimeout(r,20));log.length=0;speak('again','en-US');assert.deepEqual(log,['cancel','resume','speak:again'],'corta a anterior e fala na hora');
// Android engoliu a fala: pede de novo depois de 700 ms, uma vez só.
await new Promise(r=>setTimeout(r,20));speaking=false;log.length=0;swallow=true;speak('lost','en-US');await new Promise(r=>setTimeout(r,800));
assert.deepEqual(log.filter(x=>x.startsWith('speak')),['speak:lost','speak:lost']);
// A fala que começou não é repetida.
log.length=0;speaking=false;speak('ok','en-US');await new Promise(r=>setTimeout(r,800));assert.deepEqual(log.filter(x=>x.startsWith('speak')),['speak:ok']);
log.length=0;speaking=false;assert.equal(unlockSpeech(),true);assert.equal(unlockSpeech(),false);assert.deepEqual(log,['speak: '],'libera uma vez só, em silêncio');assert.equal(last.volume,0);
const app=(await import('node:fs')).readFileSync(new URL('../src/app.js',import.meta.url),'utf8');assert.match(app,/kinds=\['touchend','click','keydown'\]/);assert.doesNotMatch(app,/\['pointerdown','touchend','keydown'\]/);
console.log('speech mobile ok');
