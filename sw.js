// Keep this list in sync with the generated course manifest; see tools/build-course-packs.mjs.
const CACHE='uaibrain-linguas-v676-natural-20261226-r543';
const AUDIO_CACHE='fale-facil-audio-v1';
// Higher-level French packs are cached on demand to preserve English-first install speed.
// Módulo de caracteres (kana, kanji, hanzi): baixado sob demanda e mantido offline depois.
const CHARACTER_ASSETS=/\/(?:content\/(?:(?:chars|pt|en|vocab|tcf|simulado|real|oficinas|fala)\/|outline-)[a-z0-9-]+\.json|open-media-catalog\.js|tcf\.js|simulado\.js|escuta-real\.js|oficinas\.js|fala\.js|vendor\/hanzi-writer\.esm\.js|character-(?:lab|data|art)\.js)$/;
const OPTIONAL_FRENCH_LEVELS=['a2','b1','b2','c1','c2'];
const SHELL=[
 './','./index.html','./privacidade.html','./styles.css','./src/app.js','./src/screens/home.js','./src/screens/lesson.js','./src/screens/settings.js','./src/screens/studio.js','./src/screens/media.js','./src/rewards.js','./src/tutor-cloud.js','./src/ai-feedback.js','./src/audio-key.js','./src/firebase-shared.js','./src/data.js','./src/course-validate.js','./src/course-manifest.js',
 './src/keyboard-navigation.js','./src/learning.js','./src/store.js','./src/persistence-snapshot.js','./src/speech.js','./src/placement.js','./src/diagnostic-bank.js',
 './src/curriculum.js','./src/study-plan.js','./src/review-queue.js','./src/auto-sync.js','./src/tutor.js','./src/tutor-course.js','./src/tutor-assets.js','./src/tutor-worker.js','./src/francais-culture-parcours.js','./src/english-parcours.js','./src/english-sons.js','./src/francais-sons-parcours.js','./src/english-sons-parcours.js','./src/spanish-sons-parcours.js','./src/spanish-sons.js','./src/spanish-parcours.js','./src/francais-lexique-culture.js','./firebase-config.js','./src/firebase-sync.js','./src/firebase-emulator-mode.js','./src/account-sync-model.js','./src/sync-v2-model.js','./src/sync-v2-engine.js','./src/open-media-catalog.js','./src/skills.js',
 './src/assessment-feedback.js','./src/error-detective.js','./src/lesson-search.js','./src/writing-rubrics.js','./src/francais-grammaire-parcours.js',
 './src/youtube-library.js','./src/music-library.js','./src/video-assessments.js',
 './src/listening-guides.js','./src/listening-review.js','./src/regional-listening.js','./src/international-listening.js','./src/writing-lab.js','./src/advanced-readings.js','./src/contrast-readings.js',
 './src/francais-ateliers.js','./src/francais-escuta.js','./src/francais-grammaire.js','./src/english-grammar.js','./src/english-culture.js','./src/spanish-grammar.js','./src/spanish-culture.js','./src/simulado-exams.js','./src/course-release.js','./src/francais-defis.js','./src/spanish-defis.js','./src/francais-grammaire-fondamentaux.js','./src/francais-grammaire-pontes.js','./src/francais-grammaire-avance.js','./src/francais-grammaire-perfectionnement.js','./src/francais-grammaire-precision.js','./src/francais-grammaire-pratique.js','./src/conversation-practice.js','./src/conversation-branches.js','./src/oral-rehearsal.js','./src/speaking-challenges.js','./src/writing-feedback.js',
 './src/theory-pt.js','./src/word-bank.js','./src/level-milestones.js','./content/english-milestones.json','./src/francais-bilans.js','./content/french-milestones.json','./src/spanish-bilans.js','./content/spanish-milestones.json','./src/public-domain-library.js','./src/nasa-listening.js','./src/everyday-listening.js',
 './icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-192.png','./icon-maskable-512.png','./apple-touch-icon.png','./manifest.webmanifest',
 './content/en-pt-a1-a1.json','./content/en-pt-a1-a2.json','./content/en-pt-a1-b1.json',
 './content/en-pt-a1-b2.json','./content/en-pt-a1-c1.json','./content/en-pt-a1-c2.json',
 './content/fr-pt-a1-a1.json',
];
// Instala buscando cada arquivo direto no site (cache:'reload'): sem isso o navegador podia entregar a cópia
// antiga guardada por até 1 hora, e a versão nova nascia com arquivos da anterior (aconteceu no iPhone em 31/12).
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('uaibrain-linguas-')&&key!==CACHE).map(key=>caches.delete(key)))));});
// Cache-first static assets: the active client keeps a consistent version until all tabs close.
// Navigation uses shell from the active cache. New SW activates naturally, no forced activation.
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 const url=new URL(req.url);
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const path=url.pathname.replace(/\/+/g,'/');
  if(req.mode==='navigate'&&/\/privacidade(?:\.html)?$/.test(path)){const page=await cache.match('./privacidade.html');if(page)return page;}
  if(req.mode==='navigate'){
   const index=await cache.match('./index.html');
   return index||fetch(req);
  }
  // Até 30/12/2026 os módulos ficavam na raiz; desde então ficam em src/. Uma página da versão antiga ainda aberta
  // pede o endereço antigo: entrega o arquivo novo (inclusive sem internet). O endereço da resposta é o de src/,
  // então os imports relativos dentro dele continuam certos.
  const rel=path.slice(new URL(self.registration.scope).pathname.length);
  if(/^[a-z0-9-]+\.js$/.test(rel)&&rel!=='sw.js'&&rel!=='firebase-config.js'){
   const moved=new URL('./src/'+rel,self.registration.scope).href;
   const hit=await cache.match(moved);if(hit)return hit;
   try{const r=await fetch(moved);if(r.ok)return r;}catch{}
  }
  // Áudio gravado (audio/xx/<chave>.mp3): guardado à parte, num cache que não some a cada versão, na 1ª vez que toca.
  // O Safari pede o áudio em trechos (cabeçalho Range): a resposta precisa ser 206 com o trecho, senão não toca.
  if(/\/audio\/(?:en|fr|es)\/[0-9a-f]{16}\.mp3$/.test(path)){
   const audio=await caches.open(AUDIO_CACHE),key=url.origin+url.pathname;let hit=await audio.match(key);
   if(!hit){try{const r=await fetch(key);if(!r.ok)return r;await audio.put(key,r.clone()).catch(()=>{});hit=r;}catch{return new Response('',{status:503,statusText:'Offline'});}}
   const range=req.headers.get('range');if(!range)return hit;
   const buf=await hit.clone().arrayBuffer(),size=buf.byteLength,m=/bytes=(\d*)-(\d*)/.exec(range)||[];
   let start=m[1]?Number(m[1]):Math.max(0,size-Number(m[2]||0)),end=m[1]&&m[2]?Number(m[2]):size-1;end=Math.min(end,size-1);
   if(!(start<=end))return new Response('',{status:416,headers:{'Content-Range':`bytes */${size}`}});
   return new Response(buf.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'}});
  }
  // A lista das frases gravadas muda quando entra conteúdo novo: busca na rede primeiro, e usa a cópia sem internet.
  if(/\/audio\/index\.json$/.test(path)){
   try{const r=await fetch(req,{cache:'no-cache'});if(r.ok){await cache.put(req,r.clone()).catch(()=>{});return r;}}catch{}
   return (await cache.match(req))||new Response('{}',{headers:{'Content-Type':'application/json'}});
  }
  const cached=await cache.match(req);
  if(cached)return cached;
  // Missing scripts never receive HTML from a catch-all rewrite.
  try{
  const response=await fetch(req);
  // French A2–C2 packs are only downloaded when opened, then persist for offline reuse.
  if(response.ok && (/\/content\/(?:[a-z]{2,3}-pt-a1|fl-[a-z]{2,3}-[a-z]{2})-(?:a1|a2|b1|b2|c1|c2)\.json(?:\.gz)?$/.test(path)||CHARACTER_ASSETS.test(path))){
   await cache.put(req,response.clone()).catch(()=>{});
  }
  return response;
 }catch(error){
  // Offline e fora do cache: devolve um erro claro em vez de uma exceção sem tratamento.
  if(req.mode==='navigate'){const index=await cache.match('./index.html');if(index)return index;}
  return new Response('Conteúdo indisponível offline. Conecte-se uma vez para baixá-lo.',{status:503,statusText:'Offline',headers:{'Content-Type':'text/plain; charset=utf-8'}});
 }
 })());
});

// O app avisa o usuário e só então pede a troca de versão, para não interromper uma lição em andamento.
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting();if(event.data&&event.data.type==='VERSION')event.ports?.[0]?.postMessage({cache:CACHE});});
