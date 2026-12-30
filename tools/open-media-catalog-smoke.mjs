import fs from 'node:fs';
import {mediaCatalog,mediaPlayback,validateMediaCatalog,validateMediaEntry,mediaForLang,filterMediaForLang,courseLang,MEDIA_LANGS,MEDIA_KINDS} from '../src/open-media-catalog.js';
import {courseManifest} from '../src/course-manifest.js';
const ok=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1);}};
ok(validateMediaCatalog().length===0,'catálogo válido: '+validateMediaCatalog().join('; '));
ok(mediaCatalog.length>=295,'catálogo multimídia expandido');
for(const lang of MEDIA_LANGS)ok(mediaForLang(lang).length>0,'cobertura '+lang);
for(const lang of MEDIA_LANGS.filter(l=>!['en','fr'].includes(l)))ok(mediaForLang(lang).some(e=>['audio','video','music','podcast'].includes(e.kind)),'mídia autêntica em '+lang);
// Cobertura funcional da rodada 2: música ou vídeo nos idiomas novos, além de áudio localizado.
for(const lang of ['cs','da','fi','hr','ja','nl','pl','pt','ro','ru','sv','de','it','zh'])
 ok(mediaForLang(lang).length>=4,'mínimo de quatro fontes em '+lang);
for(const lang of ['cs','da','fi','nl','pl','pt','ro'])
 ok(mediaForLang(lang).some(e=>e.kind==='music'),'música selecionada em '+lang);
for(const lang of ['cs','fi','hr','ja','nl','pl','ru','sv','de','it','zh'])
 ok(mediaForLang(lang).some(e=>e.kind==='video'),'vídeo selecionado em '+lang);
ok(mediaForLang('ko').length>=5,'coreano com vídeos, música e podcast');
for(const kind of ['music','podcast'])ok(MEDIA_KINDS.includes(kind)&&mediaCatalog.some(e=>e.kind===kind),'categoria '+kind);
// todo locale dos cursos mapeia para um idioma suportado
for(const c of Object.values(courseManifest.courses))ok(MEDIA_LANGS.includes(courseLang(c.locale)),'idioma suportado: '+c.locale);
// pilotos verificados
for(const l of ['fi','sv','es','de','it','pl','ja','nl','cs','da','pt','ru','hr','zh','ro'])ok(mediaForLang(l).length>0,'piloto '+l);
ok(mediaCatalog.some(e=>e.lang==='es'&&e.levels.includes('A1'))&&mediaCatalog.some(e=>e.lang==='de'&&e.levels.includes('A1')),'iniciante es/de');
// validador rejeita casos ruins
const base=mediaCatalog[0];const bad=(patch,why)=>ok(validateMediaEntry({...base,...patch}).length>0,'deve rejeitar: '+why);
bad({url:'http://yle.fi/x'},'http');bad({url:'https://localhost/x'},'localhost');bad({url:'javascript:alert(1)'},'js url');
bad({levels:['A0']},'nível');bad({licenseClass:'livre'},'classe');bad({license:''},'sem licença');bad({verifiedAt:'ontem'},'data');
bad({prompts:['curto']},'prompts');bad({text:'transcrição copiada'},'texto embutido');bad({lang:'xx'},'idioma');bad({note:'x'.repeat(401)},'nota longa');
ok(validateMediaCatalog([base,base]).some(e=>/duplicado/.test(e)),'id duplicado');
const song=mediaCatalog.find(e=>e.kind==='music');
const vid=new URL(song.url).searchParams.get('v');
ok(validateMediaCatalog([song,{...song,id:'duplicate-url',title:'Outro título',url:`https://youtu.be/${vid}?si=x`}]).some(e=>/URL\/mídia duplicada/.test(e)),'mesmo vídeo com URL diferente');
ok(validateMediaCatalog([song,{...song,id:'duplicate-title',title:song.title.toUpperCase(),url:'https://example.org/other'}]).some(e=>/título duplicado/.test(e)),'título normalizado');
const invisibleTitle=song.title.slice(0,2)+'\u200B\u202A'+song.title.slice(2)+'\u202C';
ok(validateMediaCatalog([song,{...song,id:'duplicate-invisible-title',title:invisibleTitle,url:'https://example.org/other'}]).some(e=>/título duplicado/.test(e)),'título normalizado ignora formatação invisível');
ok(validateMediaCatalog([song,{...song,id:'other-language',lang:song.lang==='es'?'it':'es'}]).length===0,'fontes compartilhadas entre idiomas permitidas');
// sem declaração de reuso => link-only
for(const e of mediaCatalog)if(/Sem declaração/.test(e.license))ok(e.licenseClass==='link-only','link-only quando sem reuso: '+e.id);
// Player metadata is explicitly verified; URLs cannot be arbitrary iframe/media sources.
const players=mediaCatalog.filter(mediaPlayback);
ok(players.length>=219,'219 players verificados');
const youtube=players.find(e=>e.playback.provider==='youtube'),native=players.find(e=>e.playback.provider==='wikimedia');
const invalidPlayback=(e,patch)=>ok(validateMediaEntry({...e,...patch}).some(x=>x.includes('player inválido')),'rejeita metadata insegura');
invalidPlayback(youtube,{playback:{provider:'youtube',videoId:'bad'}});
invalidPlayback(youtube,{playback:{provider:'youtube',videoId:'X2XWBcd5jn0'}});
invalidPlayback(youtube,{url:'https://evil.example/watch?v='+youtube.playback.videoId});
invalidPlayback(native,{playback:{...native.playback,url:'https://evil.example/audio.ogg'}});
invalidPlayback(native,{licenseClass:'link-only'});
invalidPlayback(native,{playback:{...native.playback,format:'video'}});
invalidPlayback(native,{playback:{...native.playback,url:native.playback.url.replace(/\.ogg$/,'.oga')}});
ok(fs.readFileSync(new URL('../firebase.json',import.meta.url),'utf8').includes("media-src 'self' blob: https://upload.wikimedia.org https://archive.org https://*.archive.org https://www.gutenberg.org;"),'CSP autoriza só os acervos de mídia usados');
const fireside=players.find(e=>e.playback.provider==='fireside'),podbean=players.find(e=>e.playback.provider==='podbean');
ok(players.filter(e=>e.playback.provider==='fireside').length>=4,'quatro podcasts Fireside');
ok(players.filter(e=>e.playback.provider==='podbean').length>=3,'três podcasts Podbean');
ok(players.some(e=>e.kind==='podcast'&&e.playback.provider==='youtube'),'podcasts com player do YouTube');
for(const e of [fireside,podbean]){
 ok(mediaPlayback(e).format==='audio-iframe','formato oficial de áudio');
 invalidPlayback(e,{kind:'music'});
 invalidPlayback(e,{url:'https://evil.example/123'});
 invalidPlayback(e,{playback:{...e.playback,episodeId:'<script>'}});
 invalidPlayback(e,{lang:'de'});
}
invalidPlayback(fireside,{url:'https://www.easyspanish.fm/28?redirect=https://evil.example'});
invalidPlayback(podbean,{url:'https://www.swedishlinguist.com/contact/'});
ok(validateMediaCatalog([fireside,{...fireside,id:'same-podcast-player',title:'Título alternativo',url:'https://www.easyspanish.fm/100'}]).some(e=>/player\/mídia duplicado/.test(e)),'mesmo player não pode ser atribuído a duas entradas');
const csp=JSON.parse(fs.readFileSync(new URL('../firebase.json',import.meta.url),'utf8')).hosting.headers[0].headers.find(h=>h.key==='Content-Security-Policy').value;
ok(csp.includes('frame-src https://www.google.com/recaptcha/ https://recaptcha.google.com/recaptcha/ https://www.youtube-nocookie.com https://www.youtube.com https://embed.ted.com https://player.fireside.fm https://www.podbean.com;'),'CSP: só os players autorizados e o reCAPTCHA do App Check');
// Os cursos de imersão en/fr também usam as fontes compartilhadas.
for(const lang of ['en','fr'])ok(mediaForLang(lang).length>=7&&mediaForLang(lang).some(e=>e.kind==='podcast'),'fontes de imersão '+lang);
for(const lang of ['cs','da','fi','hr','nl','pl','pt','ru','de']){
 ok(mediaForLang(lang).length>=13,'expansão rodada 5 '+lang);
 const expected=mediaForLang(lang).filter(e=>e.kind==='video'&&e.levels.includes('A2'));
 ok(JSON.stringify(filterMediaForLang(lang,{kind:'video',level:'A2'}))===JSON.stringify(expected),'filtros combinados '+lang);
 ok(filterMediaForLang(lang,{kind:'music',level:'C2'}).length===0,'filtro sem resultados '+lang);
}
const apple=mediaCatalog.find(e=>e.id==='cs-slowczech-353');
ok(!!apple,'episódio específico slowczech');
ok(validateMediaCatalog([apple,{...apple,id:'duplicate-apple-storefront',title:'Different localized title',url:apple.url.replace('/ie/podcast/','/us/podcast/').replace('353-6-czech-things-youll-eventually-need-at-home','other-title') }]).some(e=>/URL\/mídia duplicada/.test(e)),'Apple Podcasts: ignora tradução e storefront na deduplicação');
// Rodada 6: cobertura mínima global, com novas mídias de imersão e fontes específicas.
// Baseline dos idiomas já publicados; novos idiomas entram primeiro pela validação geral.
for(const lang of ['en','fr','es','it','de','cs','da','fi','hr','ja','ko','nl','pl','pt','ro','ru','sv','zh'])ok(mediaForLang(lang).length>=14,'cobertura mínima de 14 fontes em '+lang);
for(const [lang,min] of Object.entries({ro:20,zh:18,ja:20,it:19,ko:18,en:15,fr:16,es:17,de:17})){
 const items=mediaForLang(lang);
 ok(items.length>=min,'expansão rodada 6 '+lang);
 for(const kind of ['music','video','podcast'])ok(items.some(e=>e.kind===kind),'categoria '+kind+' '+lang);
 ok(items.some(e=>e.levels.includes('A1')||e.levels.includes('A2'))&&items.some(e=>e.levels.includes('B2')||e.levels.includes('C1')),'níveis variados '+lang);
}
for(const id of ['it-easy-248','it-easy-247']){
 const entry=mediaCatalog.find(e=>e.id===id);
 ok(mediaPlayback(entry)?.provider==='fireside','player oficial italiano '+id);
}
const restricted=mediaCatalog.find(e=>e.id==='fr-innerfrench-08');
ok(restricted?.licenseClass==='link-only'&&!mediaPlayback(restricted),'Apple Podcasts sem iframe');
// integração
const app=fs.readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
ok(app.includes("music:'Música',podcast:'Podcast'"),'categorias na página de fontes');
ok(/renderSources/.test(app)&&/fontes:renderSources/.test(app)&&app.includes("'fontes'"),'página fontes ligada no app');
ok(fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8').includes('./src/open-media-catalog.js'),'precache do catálogo');
console.log('open-media-catalog-smoke OK',mediaCatalog.length,'entradas');
