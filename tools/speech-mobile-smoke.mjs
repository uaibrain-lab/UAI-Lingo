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
// Áudio gravado: com arquivo para a frase, toca o MP3 (funciona sem voz no aparelho e com o iPhone no silencioso).
{const {audioKey}=await import('../src/audio-key.js');const {loadAudioIndex,audioFile,speakConversation,unlockAudioFiles}=await import('../src/speech.js');
 const plays=[];let failNext=false;globalThis.Audio=class{constructor(){this.src='';this.muted=false;}setAttribute(){}pause(){plays.push('pause:'+this.src.slice(-20));}play(){plays.push(this.src);if(failNext){failNext=false;return Promise.reject(Object.assign(Error('x'),{name:'NotAllowedError'}));}setTimeout(()=>this.onended?.(),5);return Promise.resolve();}};
 const k1=audioKey('Good morning','en-US'),k2=audioKey('Bonjour','fr-FR');
 await loadAudioIndex(async url=>{assert.match(url,/\/audio\/index\.json$/);return {ok:true,json:async()=>({en:[k1],fr:[k2],es:[]})};});
 assert.match(audioFile(' Good   morning ','en-GB'),new RegExp(`/audio/en/${k1}\\.mp3$`),'mesma chave com espaços e variante do idioma');assert.equal(audioFile('Hello there','en-US'),null);
 log.length=0;speak('Good morning','en-US');assert.ok(plays.at(-1).endsWith(k1+'.mp3'));assert.ok(!log.includes('speak:Good morning'),'não usa a voz do aparelho quando há arquivo');
 log.length=0;speak('Hello there','en-US');assert.ok(log.includes('speak:Hello there'),'sem arquivo: voz do aparelho');
 failNext=true;log.length=0;speak('Good morning','en-US');await new Promise(r=>setTimeout(r,5));assert.ok(log.includes('speak:Good morning'),'arquivo falhou: cai para a voz do aparelho');
 plays.length=0;speakConversation([{speaker:'A',text:'Good morning'},{speaker:'B',text:'Good morning'}],'en-US');await new Promise(r=>setTimeout(r,450));assert.equal(plays.filter(x=>x.endsWith('.mp3')).length,2,'diálogo inteiro pelos arquivos');
 assert.equal(unlockAudioFiles(),true);assert.equal(unlockAudioFiles(),false);
 const sw=(await import('node:fs')).readFileSync(new URL('../sw.js',import.meta.url),'utf8');assert.match(sw,/status:206/);assert.match(sw,/AUDIO_CACHE='fale-facil-audio-v1'/);
 const exam=(await import('node:fs')).readFileSync(new URL('../src/screens/lesson.js',import.meta.url),'utf8');assert.doesNotMatch(exam,/navegador compatível/);}
console.log('speech mobile ok');
// A versão nova do app tem de nascer com os arquivos novos: a instalação ignora a cópia guardada pelo navegador,
// o site manda conferir scripts a cada visita e a CSP aceita o som mudo (data:) que libera o áudio no iPhone.
{const fs=await import('node:fs');const sw=fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8'),fb=fs.readFileSync(new URL('../firebase.json',import.meta.url),'utf8');
 if(!sw.includes("cache.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))"))throw Error('instalação do service worker deve usar cache reload');
 if(!/"source": "\*\*\/\*\.@\(js\|mjs\|css\|json\|webmanifest\)"[\s\S]{0,120}"no-cache"/.test(fb))throw Error('scripts devem ter Cache-Control no-cache');
 if((fb.match(/media-src 'self' data: blob:/g)||[]).length!==2)throw Error('CSP deve permitir data: em media-src');
 console.log('PASS atualização sem cópia velha e som mudo liberado pela CSP');}
// Som em todo exercício: a resposta no idioma toca ao corrigir e tem um ♫; tocar numa palavra ou par também soa.
{const fs=await import('node:fs');const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8'),les=fs.readFileSync(new URL('../src/screens/lesson.js',import.meta.url),'utf8'),col=fs.readFileSync(new URL('../tools/collect-speech.mjs',import.meta.url),'utf8');
 for(const [ok,what] of [[/function targetAnswer\(q\)/.test(app),'targetAnswer'],[app.includes("if(q.type!=='speak'&&lsGet('uai-autoplay')!=='0')sayTarget(targetAnswer(q));"),'toca ao corrigir'],[app.includes("action==='hear-answer'"),'botão ouvir resposta'],[app.includes('sayTarget(currentQ().tokens?.[i])'),'som ao montar'],[app.includes('sayTarget(currentQ().pairs?.[run.matchLeft]?.[0])'),'som ao associar'],[les.includes('data-action="hear-answer"'),'♫ na correção'],[col.includes("['order','type','speak'].includes(o.type)"),'respostas gravadas'],[col.includes('content/vocab/'),'palavras por tema gravadas']])if(!ok)throw Error('falta: '+what);
 console.log('PASS som em todos os tipos de exercício');}
