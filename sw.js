// Keep this list in sync with the generated course manifest; see tools/build-course-packs.mjs.
const CACHE='uaibrain-linguas-v676-natural-20261226-r477';
// Higher-level French packs are cached on demand to preserve English-first install speed.
// Módulo de caracteres (kana, kanji, hanzi): baixado sob demanda e mantido offline depois.
const CHARACTER_ASSETS=/\/(?:content\/(?:(?:chars|pt|en|vocab|tcf|simulado|real|oficinas|fala)\/|outline-)[a-z0-9-]+\.json|open-media-catalog\.js|tcf\.js|simulado\.js|escuta-real\.js|oficinas\.js|fala\.js|vendor\/hanzi-writer\.esm\.js|character-(?:lab|data|art)\.js)$/;
const OPTIONAL_FRENCH_LEVELS=['a2','b1','b2','c1','c2'];
const SHELL=[
 './','./index.html','./privacidade.html','./styles.css','./app.js','./data.js','./course-validate.js','./course-manifest.js',
 './keyboard-navigation.js','./learning.js','./store.js','./persistence-snapshot.js','./speech.js','./placement.js','./diagnostic-bank.js',
 './curriculum.js','./study-plan.js','./review-queue.js','./auto-sync.js','./tutor.js','./tutor-course.js','./tutor-assets.js','./tutor-worker.js','./francais-culture-parcours.js','./english-parcours.js','./english-sons.js','./francais-sons-parcours.js','./english-sons-parcours.js','./spanish-sons-parcours.js','./spanish-sons.js','./spanish-parcours.js','./francais-lexique-culture.js','./firebase-config.js','./firebase-sync.js','./firebase-emulator-mode.js','./account-sync-model.js','./sync-v2-model.js','./sync-v2-engine.js','./open-media-catalog.js','./skills.js',
 './assessment-feedback.js','./error-detective.js','./lesson-search.js','./writing-rubrics.js','./francais-grammaire-parcours.js',
 './youtube-library.js','./music-library.js','./video-assessments.js',
 './listening-guides.js','./listening-review.js','./regional-listening.js','./international-listening.js','./writing-lab.js','./advanced-readings.js','./contrast-readings.js',
 './francais-ateliers.js','./francais-escuta.js','./francais-grammaire.js','./english-grammar.js','./english-culture.js','./spanish-grammar.js','./spanish-culture.js','./simulado-exams.js','./course-release.js','./francais-defis.js','./spanish-defis.js','./francais-grammaire-fondamentaux.js','./francais-grammaire-pontes.js','./francais-grammaire-avance.js','./francais-grammaire-perfectionnement.js','./francais-grammaire-precision.js','./francais-grammaire-pratique.js','./conversation-practice.js','./conversation-branches.js','./oral-rehearsal.js','./speaking-challenges.js','./writing-feedback.js',
 './theory-pt.js','./word-bank.js','./level-milestones.js','./content/english-milestones.json','./francais-bilans.js','./content/french-milestones.json','./spanish-bilans.js','./content/spanish-milestones.json','./public-domain-library.js','./nasa-listening.js','./everyday-listening.js',
 './icon.svg','./icon-192.png','./icon-512.png','./icon-maskable-192.png','./icon-maskable-512.png','./apple-touch-icon.png','./manifest.webmanifest',
 './content/en-pt-a1-a1.json','./content/en-pt-a1-a2.json','./content/en-pt-a1-b1.json',
 './content/en-pt-a1-b2.json','./content/en-pt-a1-c1.json','./content/en-pt-a1-c2.json',
 './content/fr-pt-a1-a1.json',
];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)));});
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
self.addEventListener('message',event=>{if(event.data&&event.data.type==='SKIP_WAITING')self.skipWaiting();});
