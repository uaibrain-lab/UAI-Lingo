// Atualização de verdade num Chromium: quem tem a versão antiga instalada (módulos na raiz) recebe a nova
// (módulos em src/), sem perder o progresso, e o app continua abrindo sem internet.
// Uso (o CI faz isto): sirva UPGRADE_LINK (um link simbólico) e rode
//   UPGRADE_URL=http://127.0.0.1:8019/ UPGRADE_LINK=/tmp/site UPGRADE_OLD=/tmp/old UPGRADE_NEW=. node tools/upgrade-review.mjs
// Só usa um perfil temporário do navegador.
let chromium;
try{({chromium}=await import('playwright'));}catch{({chromium}=await import('playwright-core'));}
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const URL_=(process.env.UPGRADE_URL||'http://127.0.0.1:8019/').replace(/\/?$/,'/');
const LINK=process.env.UPGRADE_LINK,OLD=path.resolve(process.env.UPGRADE_OLD||''),NEW=path.resolve(process.env.UPGRADE_NEW||'.');
const OUT=process.env.UPGRADE_OUT||'ui-review';
if(!LINK||!process.env.UPGRADE_OLD){console.log('Não iniciado: defina UPGRADE_LINK e UPGRADE_OLD.');process.exit(0);}
const point=dir=>{fs.rmSync(LINK,{force:true});fs.symlinkSync(dir,LINK);};
const checks=[];const ok=(name,pass,info='')=>{checks.push({name,pass:!!pass,info});console.log((pass?'PASS ':'FAIL ')+name+(info?' — '+info:''));};
const APP='#app :is(.layout,.picker,.welcome-learning)';

point(OLD);
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'upgrade-'));
const context=await chromium.launchPersistentContext(profile,{headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage'],viewport:{width:360,height:740},deviceScaleFactor:2,isMobile:true,hasTouch:true,locale:'pt-BR'});
const page=context.pages()[0]||await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(String(e.message||e)));context.on('serviceworker',w=>console.log('service worker:',w.url()));
try{
 // 1. Versão antiga: escolhe o idioma, começa do zero e fica controlada pelo service worker.
 await page.goto(URL_,{waitUntil:'domcontentloaded'});await page.waitForSelector(APP,{timeout:30000});
 await page.locator('[data-action="select-course"]').first().click().catch(()=>{});
 await page.waitForTimeout(800);
 await page.locator('[data-action="begin-zero"]').first().click().catch(()=>{});
 await page.waitForTimeout(800);
 await page.evaluate(()=>navigator.serviceWorker.ready);
 await page.reload({waitUntil:'domcontentloaded'});await page.waitForSelector(APP,{timeout:30000});
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:15000});
 const oldCaches=await page.evaluate(()=>caches.keys());
 const oldShell=await page.evaluate(()=>[...document.querySelectorAll('script[type=module]')].map(s=>s.getAttribute('src')).join(','));
 ok('versão antiga instalada (módulos na raiz)',/\.\/app\.js/.test(oldShell),oldShell+' · '+oldCaches.join(','));
 const pickedOld=await page.evaluate(()=>localStorage.getItem('uai-picked'));

 // 2. Publica a nova versão no mesmo endereço e pede a atualização, como o navegador faz.
 point(NEW);
 // Confere, fora do navegador, que todos os arquivos que o service worker novo pré-carrega existem no servidor.
 {const sw=fs.readFileSync(path.join(NEW,'sw.js'),'utf8'),list=[...sw.match(/const SHELL=\[([\s\S]*?)\];/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]);const bad=[];
  for(const f of list){const r=await fetch(new URL(f,URL_)).catch(e=>({ok:false,status:String(e)}));if(!r.ok)bad.push(f+':'+r.status);}
  ok('arquivos do pré-carregamento existem',!bad.length,bad.slice(0,8).join(', '));}
 await page.evaluate(()=>{window.__sw=[];navigator.serviceWorker.getRegistration().then(reg=>{reg.addEventListener('updatefound',()=>{const w=reg.installing;window.__sw.push('updatefound');w?.addEventListener('statechange',()=>window.__sw.push(w.state));});});});
 await page.waitForTimeout(300);
 {const r=await fetch(new URL('sw.js',URL_));const t=await r.text();console.log('sw.js no servidor:',r.status,r.headers.get('last-modified'),(t.match(/const CACHE='[^']+'/)||[''])[0]);}
 // Como na vida real: abrir o app de novo faz o navegador procurar a versão nova.
 await page.reload({waitUntil:'domcontentloaded'});await page.waitForSelector(APP,{timeout:30000});
 await page.evaluate(()=>{window.__sw=[];navigator.serviceWorker.getRegistration().then(reg=>{reg.addEventListener('updatefound',()=>{const w=reg.installing;window.__sw.push('updatefound');w?.addEventListener('statechange',()=>window.__sw.push(w.state));});});});
 const upd=await page.evaluate(async()=>{try{const reg=await navigator.serviceWorker.getRegistration();const r=await reg?.update();return 'ok '+(r?.installing?.state||'')+'/'+(r?.waiting?.state||'');}catch(e){return String(e);}});
 console.log('update():',upd);
 const banner=await page.waitForSelector('#update-banner',{timeout:45000}).then(()=>true).catch(()=>false);
 const swState=await page.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration();const sw=await fetch('./sw.js',{cache:'no-store'}).then(r=>r.text()).catch(e=>String(e));return {installing:reg?.installing?.state||null,waiting:reg?.waiting?.state||null,active:reg?.active?.scriptURL||null,cacheLine:(sw.match(/const CACHE='[^']+'/)||[''])[0]};});
 console.log('estado do service worker:',JSON.stringify(swState));
 console.log('eventos do service worker:',JSON.stringify(await page.evaluate(()=>window.__sw)));
 ok('aviso de nova versão aparece',banner);
 // Antes de trocar: a página antiga ainda aberta pede um módulo no endereço antigo e recebe o de src/.
 if(banner){await Promise.all([page.waitForEvent('load',{timeout:20000}).catch(()=>{}),page.click('#update-banner [data-action="pwa-update"]')]);}
 else await page.reload({waitUntil:'domcontentloaded'});
 await page.waitForSelector(APP,{timeout:30000});
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:15000}).catch(()=>{});
 const after=await page.evaluate(async()=>({caches:await caches.keys(),src:[...document.querySelectorAll('script[type=module]')].map(s=>s.getAttribute('src')).join(','),picked:localStorage.getItem('uai-picked'),picker:!!document.querySelector('#app .picker'),nav:!!document.querySelector('[data-route="praticar"]')}));
 ok('nova versão no ar (módulos em src/)',/\.\/src\/app\.js/.test(after.src),after.src);
 ok('cache antigo apagado, só o novo fica',after.caches.length===1&&!oldCaches.includes(after.caches[0]),after.caches.join(','));
 ok('progresso mantido (idioma escolhido continua escolhido)',after.picked===pickedOld&&!after.picker&&after.nav,`picked=${after.picked}`);
 const legacy=await page.evaluate(async()=>{const r=await fetch('./tcf.js');return {status:r.status,type:r.headers.get('content-type'),url:r.url,js:/export|import/.test(await r.text())};});
 ok('endereço antigo de um módulo ainda funciona',legacy.status===200&&legacy.js,JSON.stringify(legacy));

 // 3. Sem internet: abre, navega e carrega uma tela que baixa um módulo sob demanda.
 await context.setOffline(true);
 await page.reload({waitUntil:'domcontentloaded'});
 const offlineOk=await page.waitForSelector(APP,{timeout:20000}).then(()=>true).catch(()=>false);
 ok('abre sem internet depois de atualizar',offlineOk);
 for(const route of ['aprender','praticar','progresso']){
  await page.locator(`.mobile-nav [data-action="nav"][data-route="${route}"]`).first().click({timeout:5000}).catch(()=>{});
  await page.waitForTimeout(700);
  const seen=await page.evaluate(r=>({shown:document.querySelector(`[data-route="${r}"][aria-current="page"]`)!==null,crumb:document.querySelector('.crumb strong')?.textContent||'',h1:document.querySelector('h1')?.textContent?.slice(0,80)||'',boot:document.querySelector('#app .boot')?.textContent||'',hash:location.hash}),route);
  ok(`sem internet: ${route} abre`,seen.shown,JSON.stringify(seen));
 }
 const legacyOffline=await page.evaluate(async()=>{try{const r=await fetch('./store.js');return r.status;}catch(e){return String(e);}});
 ok('sem internet: endereço antigo de módulo vem do cache novo',legacyOffline===200,String(legacyOffline));
 await context.setOffline(false);
 ok('sem erros do navegador',!errors.length,errors.slice(0,3).join(' | '));
}catch(e){ok('roteiro de atualização terminou',false,String(e?.message||e));}
finally{await context.close();fs.rmSync(profile,{recursive:true,force:true});}
fs.mkdirSync(OUT,{recursive:true});
fs.writeFileSync(path.join(OUT,'upgrade.md'),['## Atualização da versão antiga','',...checks.map(c=>`- ${c.pass?'✅':'❌'} ${c.name}${c.info?` — ${c.info}`:''}`),''].join('\n'));
process.exit(checks.every(c=>c.pass)?0:1);
