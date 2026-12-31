// Revisão de UI/UX em navegador real (Chromium), em tamanhos de celular.
// Uso: sirva a pasta do app (ex.: python3 -m http.server 8017) e rode
//   UI_REVIEW_URL=http://127.0.0.1:8017/ node tools/ui-review.mjs
// Gera ui-review/ com fotos de tela, report.json e report.md (acessibilidade via axe-core,
// alvos de toque, rolagem lateral, sobreposição com a barra inferior, instalação PWA e offline).
// Só lê o app: usa perfis temporários do navegador e nunca toca em dados reais de ninguém.
let chromium;
try{({chromium}=await import('playwright'));}catch{({chromium}=await import('playwright-core'));}
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {createRequire} from 'node:module';

const BASE=(process.env.UI_REVIEW_URL||'http://127.0.0.1:8017/').replace(/\/?$/,'/');
const OUT=process.env.UI_REVIEW_OUT||'ui-review';
const MIN_TARGET=Number(process.env.UI_REVIEW_MIN_TARGET||44);
fs.mkdirSync(OUT,{recursive:true});

let axeSource='';
try{const require=createRequire(import.meta.url);axeSource=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');}
catch{console.warn('axe-core não encontrado: a checagem de acessibilidade será pulada.');}

const DEVICES=[
 {name:'360-escuro',viewport:{width:360,height:740},scheme:'dark'},
 {name:'360-claro',viewport:{width:360,height:740},scheme:'light'},
 {name:'412-escuro',viewport:{width:412,height:915},scheme:'dark'},
 {name:'pequeno-320',viewport:{width:320,height:568},scheme:'dark'},
 {name:'deitado-740',viewport:{width:740,height:360},scheme:'dark'},
 {name:'tablet-768',viewport:{width:768,height:1024},scheme:'dark'},
 {name:'notebook-1366',viewport:{width:1366,height:768},scheme:'dark',desktop:true},
];
const report={base:BASE,date:new Date().toISOString(),minTarget:MIN_TARGET,pwa:{},screens:[],errors:[]};

async function audit(page,label,device){
 await page.waitForTimeout(350);
 const file=`${device.name}--${label}.png`;
 await page.screenshot({path:path.join(OUT,file),fullPage:false});
 // Texto quebrado na tela: valor de programa vazando para o usuário.
 const broken=await page.evaluate(()=>{const t=document.body.innerText||'';return [...new Set(t.match(/\[object \w+\]|\bundefined\b|\bNaN\b|\$\{[^}]*\}/g)||[])];}).catch(()=>[]);
 if(broken.length)report.errors.push({device:device.name,kind:'texto-quebrado',message:`${label}: ${broken.join(', ')}`});
 const layout=await page.evaluate(min=>{
  const vw=document.documentElement.clientWidth,vh=window.innerHeight;
  const visible=el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&r.bottom>0&&r.top<vh;};
  const name=el=>(el.getAttribute('aria-label')||el.textContent||el.getAttribute('placeholder')||el.name||el.tagName).replace(/\s+/g,' ').trim().slice(0,60);
  const sel=el=>{const a=el.dataset?.action;return `${el.tagName.toLowerCase()}${el.id?'#'+el.id:''}${a?`[data-action="${a}"]`:''}${el.className&&typeof el.className==='string'?'.'+el.className.trim().split(/\s+/).slice(0,2).join('.'):''}`;};
  const interactive=[...document.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea,[role=button],[tabindex]:not([tabindex="-1"])')].filter(visible);
  const small=[];
  for(const el of interactive){
   if(el.closest('.sr-only')||el.classList.contains('skip-link'))continue;
   const r=el.getBoundingClientRect();
   // Links dentro de texto corrido são exceção aceita pela WCAG 2.5.8.
   if(el.tagName==='A'&&getComputedStyle(el).display==='inline')continue;
   if(r.width<min||r.height<min)small.push({el:sel(el),name:name(el),w:Math.round(r.width),h:Math.round(r.height)});
  }
  const overflow=[...document.querySelectorAll('body *')].filter(el=>{const r=el.getBoundingClientRect();return r.width>0&&r.right>vw+1&&getComputedStyle(el).position!=='fixed';}).slice(0,8).map(el=>({el:sel(el),right:Math.round(el.getBoundingClientRect().right)}));
  const nav=document.querySelector('.mobile-nav');let covered=[];
  if(nav&&visible(nav)){const nr=nav.getBoundingClientRect();
   covered=interactive.filter(el=>!nav.contains(el)&&!el.closest('.mobile-sheet,.more-sheet,[role=dialog]')).filter(el=>{const r=el.getBoundingClientRect();return r.bottom>nr.top+2&&r.top<nr.bottom&&document.scrollingElement.scrollHeight-window.scrollY-vh<=1;}).slice(0,6).map(el=>({el:sel(el),name:name(el)}));}
  // Texto visível com letra menor que 11 px (difícil de ler no celular).
  const tiny=[];for(const el of document.querySelectorAll('body *')){if(tiny.length>=25)break;const own=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);if(!own||!visible(el))continue;const fs=parseFloat(getComputedStyle(el).fontSize);if(fs>0&&fs<11)tiny.push({el:sel(el),size:Math.round(fs*10)/10,text:el.textContent.replace(/\s+/g,' ').trim().slice(0,40)});}
  return {scrollWidth:document.documentElement.scrollWidth,viewport:vw,overflow,small,tiny,coveredByNav:covered,title:document.title,h1:document.querySelector('h1')?.textContent?.trim()?.slice(0,80)||null,theme:document.documentElement.dataset.theme||null};
 },MIN_TARGET);
 let axe=null;
 if(axeSource){
  try{
   await page.addScriptTag({content:axeSource});
   axe=await page.evaluate(async()=>{const r=await window.axe.run(document.getElementById('confirm-dialog')||document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']},resultTypes:['violations']});
    return r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,count:v.nodes.length,targets:v.nodes.slice(0,5).map(n=>({target:n.target.join(' '),summary:(n.failureSummary||'').split('\n').slice(1,3).join(' ').slice(0,200),html:n.html.slice(0,140)}))}));});
  }catch(e){axe=[{id:'axe-error',impact:'n/a',help:String(e.message).slice(0,200),count:0,targets:[]}];}
 }
 report.screens.push({device:device.name,label,file,...layout,axe});
}

async function click(page,selector){const el=page.locator(selector).filter({visible:true}).first();if(!await el.count())return false;await el.click({timeout:4000}).catch(()=>{});await page.waitForTimeout(300);return true;}
async function go(page,route){await page.evaluate(r=>{location.hash='#/'+r;},route);await page.waitForTimeout(200);
 // O app lê a rota no carregamento; se a troca de hash não renderizar, usa o botão de navegação.
 if(!await click(page,`[data-action="nav"][data-route="${route}"]`)){await page.goto(BASE+'#/'+route,{waitUntil:'domcontentloaded'});await page.waitForSelector('#app :is(.layout,.welcome-learning,.run-wrap)',{timeout:15000}).catch(()=>{});}
}

async function answerCurrent(page){
 if(await click(page,'.choice-grid [data-action="choose"]'))return 'choice';
 const input=page.locator('.run-wrap input[type=text], .run-wrap textarea').filter({visible:true}).first();
 if(await input.count()){await input.fill('teste');return 'type';}
 if(await click(page,'[data-action="add-token"]'))return 'order';
 if(await click(page,'[data-action="match-left"]')){await click(page,'[data-action="match-right"]');return 'match';}
 return 'none';
}


// Percorre a lição inteira, fotografando cada tipo de questão uma vez (e o teclado aberto em questões de digitar).
async function questionKind(page){return page.evaluate(()=>{const m=document.querySelector('.run-main');if(!m)return document.querySelector('.finish-wrap')?'finish':'none';
 if(m.querySelector('.speak-card'))return 'fala';if(m.querySelector('.match-columns'))return 'associar';if(m.querySelector('.token-bank'))return 'ordenar';
 if(m.querySelector('.answer-input,input[type=text]'))return m.querySelector('.audio-player')?'ouvir-digitar':'digitar';
 if(m.querySelector('.choice-grid'))return m.querySelector('.audio-player')?'ouvir-escolher':'escolher';return 'outro';});}
// Respostas vistas no retorno de cada questão, para a segunda tentativa concluir a lição de verdade.
const answerMemo=new Map();
async function rememberAnswer(page){
 const r=await page.evaluate(()=>{const prompt=document.querySelector('.run-main h1')?.textContent?.trim()||'';
  const right=document.querySelector('.choice.is-right > span:nth-child(2)')?.textContent?.trim();
  const p=document.querySelector('.feedback-message p')?.textContent||'';const m=p.match(/Resposta esperada: (.+?)(?: \(|\. |\.$)/);
  const strong=document.querySelector('.feedback-message .feedback-answer')?.textContent?.trim();
  return {prompt,answer:right||strong||(m?m[1].trim():null)};}).catch(()=>null);
 if(r?.prompt&&r.answer&&!answerMemo.has(r.prompt))answerMemo.set(r.prompt,r.answer);
}
async function passLesson(page,device){
 // Na tela final da primeira tentativa: "Tentar de novo" e responder com o que foi aprendido.
 const dbg=report.passDebug={memo:answerMemo.size,steps:[]};
 if(!await click(page,'[data-action="finish-again"]')){dbg.noAgain=true;return false;}
 await page.waitForTimeout(400);
 for(let step=0;step<40;step++){
  const kind=await questionKind(page);if(kind==='finish'||kind==='none'){dbg.end=kind;break;}
  const prompt=await page.evaluate(()=>document.querySelector('.run-main h1')?.textContent?.trim()||'');const ans=answerMemo.get(prompt);dbg.steps.push(`${kind}:${ans?'sim':'não'}`);
  if(kind==='fala'){await click(page,'[data-action="skip-speak"]');continue;}
  else if(kind==='associar'){for(let guard=0;guard<30;guard++){const lefts=page.locator('[data-action="match-left"]:not([disabled]):not(.matched)');if(!await lefts.count()||await questionKind(page)!=='associar')break;const rc=await page.locator('[data-action="match-right"]:not([disabled]):not(.matched)').count();let ok=false;for(let r=0;r<rc&&!ok;r++){const before=await page.locator('.match-cell.matched').count();await lefts.first().click().catch(()=>{});await page.locator('[data-action="match-right"]:not([disabled]):not(.matched)').nth(r).click().catch(()=>{});await page.waitForTimeout(300);ok=(await page.locator('.match-cell.matched').count())>before||await questionKind(page)!=='associar';}if(!ok)break;}}
  else if(kind==='ordenar'){const words=(ans||'').replace(/[.!?,]/g,' ').split(/\s+/).filter(Boolean);for(const w of words){const t=page.locator('.token-bank [data-action="add-token"]:not([disabled])').filter({hasText:new RegExp('^\\s*'+w.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[.!?,]?\\s*$','i')}).first();if(await t.count())await t.click().catch(()=>{});}
   for(let i=0;i<12;i++){if(!await click(page,'.token-bank [data-action="add-token"]:not([disabled])'))break;}}
  else if(kind==='digitar'||kind==='ouvir-digitar'){await page.locator('.run-main .answer-input, .run-main input[type=text]').first().fill(ans||'test').catch(()=>{});}
  else{const c=ans?page.locator('.choice-grid [data-action="choose"]').filter({hasText:ans}).first():null;if(c&&await c.count())await c.click().catch(()=>{});else await click(page,'.choice-grid [data-action="choose"]');}
  await click(page,'[data-action="check-answer"]:not([disabled])');
  if(await page.locator('[data-action="next-question"]').filter({visible:true}).count()){await rememberAnswer(page);await click(page,'[data-action="next-question"]');}
  else if(!await click(page,'.run-footer .btn.primary:not([disabled])'))break;
 }
 if(await questionKind(page)==='finish'){await audit(page,'12c-licao-concluida',device);report.lessonPassed=await page.evaluate(()=>document.querySelector('.finish-wrap h1')?.textContent||'');return true;}
 return false;
}

async function playLesson(page,device,tag=''){
 const seen=new Set(['escolher']);let n=0;
 for(let step=0;step<40;step++){
  const kind=await questionKind(page);
  if(kind==='finish'||kind==='none')break;
  const first=!seen.has(kind);seen.add(kind);
  if(first)await audit(page,`${tag}10-questao-${kind}`,device);
  if(kind==='fala'){await click(page,'[data-action="skip-speak"]');}
  else if(kind==='associar'){// Tenta cada par até a associação ficar marcada como feita.
   for(let guard=0;guard<30;guard++){
    const lefts=page.locator('[data-action="match-left"]:not([disabled]):not(.matched)');if(!await lefts.count())break;
    const rights=page.locator('[data-action="match-right"]:not([disabled]):not(.matched)');const rc=await rights.count();let paired=false;
    for(let r=0;r<rc&&!paired;r++){const before=await page.locator('.match-cell.matched').count();
     await page.locator('[data-action="match-left"]:not([disabled]):not(.matched)').first().click().catch(()=>{});
     await page.locator('[data-action="match-right"]:not([disabled]):not(.matched)').nth(r).click().catch(()=>{});await page.waitForTimeout(500);
     paired=(await page.locator('.match-cell.matched').count())>before||await questionKind(page)!=='associar';}
    if(!paired||await questionKind(page)!=='associar')break;}
  }
  else if(kind==='ordenar'){for(let i=0;i<12;i++){if(!await click(page,'.token-bank [data-action="add-token"]:not([disabled])'))break;}}
  else if(kind==='digitar'||kind==='ouvir-digitar'){const input=page.locator('.run-main .answer-input, .run-main input[type=text]').first();await input.click().catch(()=>{});await input.fill('test').catch(()=>{});
   if(first){// Teclado virtual aberto: a área visível encolhe (interactive-widget=resizes-content).
    const vp=page.viewportSize();await page.setViewportSize({width:vp.width,height:Math.round(vp.height*0.55)});await page.waitForTimeout(250);
    await page.locator('.run-main .answer-input, .run-main input[type=text]').first().focus().catch(()=>{});await page.waitForTimeout(200);
    const ok=await page.evaluate(()=>{const b=document.querySelector('[data-action="check-answer"]');if(!b)return null;const r=b.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight;});
    // O campo em foco precisa ficar visível acima do rodapé (fixo ou não).
    const fieldOk=await page.evaluate(()=>{const f=document.querySelector('.run-main .answer-input, .run-main input[type=text]');if(!f)return null;const r=f.getBoundingClientRect(),foot=document.querySelector('.run-footer');const ft=foot&&getComputedStyle(foot).position==='fixed'?foot.getBoundingClientRect().top:innerHeight;return r.top>=0&&r.top+Math.min(r.height,48)<=ft;});
    report.keyboard=report.keyboard||[];report.keyboard.push({device:device.name,kind,checkVisible:ok,fieldVisible:fieldOk});
    await audit(page,`${tag}10b-teclado-aberto-${kind}`,device);
    // Enter no campo de resposta corrige direto (sem precisar rolar até Verificar).
    const ta=page.locator('.run-main textarea.answer-input').first();if(await ta.count()){await ta.focus().catch(()=>{});await page.keyboard.press('Enter');await page.waitForTimeout(300);report.keyboard[report.keyboard.length-1].enterChecks=(await page.locator('[data-action="next-question"]').filter({visible:true}).count())>0;}
    await page.setViewportSize(vp);await page.waitForTimeout(150);}}
  else await click(page,'.choice-grid [data-action="choose"]');
  await click(page,'[data-action="check-answer"]:not([disabled])');
  if(await page.locator('[data-action="next-question"]').filter({visible:true}).count()){
   await rememberAnswer(page);
   if(first||n<2){await audit(page,`${tag}11-feedback-${kind}-${n}`,device);n++;}
   await click(page,'[data-action="next-question"]');
  }else if(await questionKind(page)===kind&&!await click(page,'.run-footer .btn.primary:not([disabled])'))break;
 }
 if(tag){if(await questionKind(page)==='finish')await audit(page,`${tag}12-fim`,device);return await questionKind(page)==='finish';}
 if(await questionKind(page)==='finish'){await audit(page,'12-licao-fim',device);await page.evaluate(()=>window.scrollTo(0,document.scrollingElement.scrollHeight));await audit(page,'12b-licao-fim-rolado',device);
  if(device.name==='360-escuro'&&await passLesson(page,device)){await click(page,'[data-action="finish-return"]')||await click(page,'[data-action="finish-next"]');
   // Com uma lição concluída: Palavras com cartões e treino de erros em Praticar.
   await go(page,'palavras');await audit(page,'14p-palavras-com-licao',device);
   if(await click(page,'[data-action="cards-start"]')){await audit(page,'14q-cartao',device);await page.locator('.flash.flash-tap .card-word, .flash.flash-tap .card-meaning').first().click().catch(()=>{});await page.waitForTimeout(150);report.cardTap=report.cardTap||{};report.cardTap[device.name]=(await page.locator('[data-action="card-yes"]').count())>0;if((await page.locator('[data-action="card-yes"]').count())>0||await click(page,'[data-action="card-show"]'))await audit(page,'14r-cartao-verso',device);await click(page,'[data-action="card-yes"]');await audit(page,'14s-cartao-seguinte',device);await click(page,'[data-action="cards-close"]');}
   await go(page,'praticar');if(await click(page,'[data-action="start-drill"]')){await page.waitForTimeout(500);await audit(page,'14t-treino-erros',device);await click(page,'[data-action="leave-run"], .run-back');await click(page,'[data-action="accept-confirm"]');}
   // Detetive de erros: frases com um erro para achar.
   await go(page,'praticar');if(await click(page,'[data-action="start-drill"][data-id="detetive"]')){await page.waitForTimeout(500);await audit(page,'14u-detetive',device);await click(page,'[data-action="leave-run"], .run-back');await click(page,'[data-action="accept-confirm"]');}}}
 else{await click(page,'[data-action="leave-run"], .run-back');await click(page,'[data-action="accept-confirm"]');}
}

// Fluxos extras (só em uma tela, para o CI continuar rápido).
async function freshContext(device){
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'uai-ui-'));
 const context=await chromium.launchPersistentContext(profile,{headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage'],viewport:device.viewport,deviceScaleFactor:device.desktop?1:2,isMobile:!device.desktop,hasTouch:!device.desktop,colorScheme:device.scheme,locale:'pt-BR'});
 const page=context.pages()[0]||await context.newPage();
 page.on('pageerror',e=>report.errors.push({device:device.name,kind:'pageerror',message:String(e.message).slice(0,300)}));
 await page.goto(BASE,{waitUntil:'domcontentloaded',timeout:20000});await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:20000});
 return {context,page};
}
async function runExtras(device){
 // 1. Diagnóstico completo até o resultado.
 let {context,page}=await freshContext(device);
 try{
  await click(page,'[data-action="select-course"][data-id="en-pt-a1"]');
  if(device.scheme==='light'){await go(page,'ajustes');await page.selectOption('#theme-input','light').catch(()=>{});await click(page,'[data-action="save-settings"]');await go(page,'inicio');}
  if(await click(page,'[data-action="begin-placement"]')&&await click(page,'[data-action="placement-start"]')){
   await page.waitForTimeout(800);
   for(let i=0;i<40;i++){
    if(!await page.locator('.exam-page [data-action="exam-submit"]').count())break;
    if(!await click(page,'[data-action="exam-choice"]')){const inp=page.locator('.exam-main input[type=text], .exam-main textarea').first();if(await inp.count())await inp.fill('test').catch(()=>{});else await click(page,'[data-action="exam-add-token"]');}
    if(!await click(page,'[data-action="exam-submit"]:not([disabled])'))break;
    await page.waitForTimeout(250);
   }
   await audit(page,'20-diagnostico-resultado',device);
   await page.evaluate(()=>window.scrollTo(0,document.scrollingElement.scrollHeight/2));await audit(page,'20b-diagnostico-resultado-meio',device);
   await page.evaluate(()=>window.scrollTo(0,document.scrollingElement.scrollHeight));await audit(page,'20c-diagnostico-resultado-fim',device);
   await click(page,'[data-action="finish-exam"]');
  }
  // 2. Praticar e revisão.
  await go(page,'praticar');await audit(page,'21-praticar-depois-do-teste',device);
  if(await click(page,'.practice-main [data-action="start-review"]')){await page.waitForTimeout(500);await audit(page,'21b-revisao',device);await click(page,'[data-action="leave-run"], .run-back');await click(page,'[data-action="accept-confirm"]');}
  // 3. Palavras e cartões.
  await go(page,'palavras');await audit(page,'22-palavras',device);
  if(await click(page,'[data-action="cards-start"]')){await audit(page,'22b-cartao',device);if(await click(page,'[data-action="card-show"]'))await audit(page,'22c-cartao-verso',device);await click(page,'[data-action="cards-close"]');}
  // 4. Tutor (sem ativar a IA, que baixaria o modelo).
  await go(page,'tutor');await audit(page,'23-tutor',device);
  if(await click(page,'[data-action="tutor-guide"]'))await audit(page,'23b-tutor-resposta',device);
  // 5. Aviso de nova versão: serve um sw.js alterado e pede atualização.
  // A busca do sw.js pelo navegador não passa por page.route, então a cópia servida é alterada no disco e restaurada logo depois.
  const swFile=process.env.UI_REVIEW_APP_DIR?path.join(process.env.UI_REVIEW_APP_DIR,'sw.js'):null;
  if(swFile&&fs.existsSync(swFile)){
   const original=fs.readFileSync(swFile,'utf8');
   try{
    // O aviso só aparece numa página já controlada pelo service worker (como no uso real).
    await page.evaluate(()=>navigator.serviceWorker.ready).catch(()=>{});
    await page.reload({waitUntil:'domcontentloaded'});await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:15000});
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:10000}).catch(()=>{});
    fs.writeFileSync(swFile,original+'\n// ui-review: versão simulada\n');
    await page.evaluate(async()=>{const reg=await navigator.serviceWorker.getRegistration();await reg?.update();}).catch(()=>{});
    const banner=await page.waitForSelector('#update-banner',{timeout:20000}).then(()=>true).catch(()=>false);
    report.pwa.updateBanner=banner?'aparece':'não apareceu';
    await audit(page,'24-aviso-nova-versao',device);
    if(banner){await Promise.all([page.waitForEvent('load',{timeout:15000}).catch(()=>{}),click(page,'#update-banner [data-action="pwa-update"]')]);
     await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:15000}).catch(()=>{});
     report.pwa.afterUpdate=await page.evaluate(async()=>({caches:await caches.keys(),banner:!!document.getElementById('update-banner')}));
     await audit(page,'24b-depois-de-atualizar',device);}
   }finally{fs.writeFileSync(swFile,original);}
  }
 }catch(e){report.errors.push({device:device.name,kind:'harness',message:'extras: '+String(e.stack||e).slice(0,400)});}
 finally{await context.close();}
 // 7. Sem internet, abrir um nível de francês que ainda não foi baixado (pacotes A2–C2 vêm sob demanda).
 if(device.scheme==='dark'){({context,page}=await freshContext(device));
 try{
  await click(page,'[data-action="select-course"][data-id="fr-pt-a1"]');await click(page,'[data-action="begin-zero"]');
  // Garante que a página já está sob o service worker antes de cortar a rede.
  await page.evaluate(()=>navigator.serviceWorker.ready).catch(()=>{});await page.reload({waitUntil:'domcontentloaded'});await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:15000});
  await context.setOffline(true);
  await go(page,'aprender');
  if(await click(page,'[data-action="learn-level"][data-level="B1"]')){await page.waitForTimeout(800);await audit(page,'26-offline-nivel-nao-baixado',device);
   if(await click(page,'#app [data-action="level-load-back"]')){await page.waitForTimeout(600);await audit(page,'26b-offline-voltou-ao-nivel-baixado',device);}}
  await go(page,'escuta');await page.waitForTimeout(1500);await audit(page,'27-offline-atividade-nao-baixada',device);
  report.offlineLevel=await page.evaluate(()=>({toast:document.getElementById('toast')?.textContent||'',h1:document.querySelector('h1')?.textContent||''}));
 }catch(e){report.errors.push({device:device.name,kind:'harness',message:'offline-nivel: '+String(e.stack||e).slice(0,400)});}
 finally{await context.close();}}
 // 8. Baixar o curso de francês em Ajustes e depois usar sem internet (nível B1 e Escuta real).
 if(device.scheme==='dark'){({context,page}=await freshContext(device));
 try{
  await click(page,'[data-action="select-course"][data-id="fr-pt-a1"]');await click(page,'[data-action="begin-zero"]');
  await page.evaluate(()=>navigator.serviceWorker.ready).catch(()=>{});await page.reload({waitUntil:'domcontentloaded'});await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:15000});
  await go(page,'ajustes');
  // Todos os grupos de Ajustes abertos, para conferir o espaçamento entre campos, textos e botões.
  await page.evaluate(()=>document.querySelectorAll('details.settings-group').forEach(d=>d.open=true));await audit(page,'27-ajustes-aberto',device);
  await page.evaluate(()=>document.querySelectorAll('details.settings-group').forEach(d=>d.open=false));
  await click(page,'details[data-settings="offline"] > summary');
  if(await click(page,'[data-action="offline-download"]')){
   await page.waitForFunction(()=>/Pronto|Não foi possível/.test(document.getElementById('offline-status')?.textContent||''),null,{timeout:120000}).catch(()=>{});
   report.offlineDownload=await page.evaluate(()=>document.getElementById('offline-status')?.textContent||'');
   await audit(page,'28-curso-baixado',device);
   await context.setOffline(true);
   await go(page,'aprender');
   if(await click(page,'[data-action="learn-level"][data-level="B1"]')){await page.waitForTimeout(800);await audit(page,'28b-offline-b1-baixado',device);}
   await go(page,'escuta');await page.waitForTimeout(1500);await audit(page,'28c-offline-escuta-baixada',device);
  }
 }catch(e){report.errors.push({device:device.name,kind:'harness',message:'curso-baixado: '+String(e.stack||e).slice(0,400)});}
 finally{await context.close();}}
 // 9. Uma lição de francês inteira (teclado de acentos, exemplos em francês) e uma de japonês (escrita própria).
 if(device.scheme==='dark'){for(const [id,name] of [['fr-pt-a1','360-frances'],[null,'360-japones']]){({context,page}=await freshContext(device));
  try{const dev={...device,name};
   if(id)await click(page,`[data-action="select-course"][data-id="${id}"]`);else{const ja=page.locator('[data-action="select-course"]').filter({hasText:/Japon/i}).first();if(!await ja.count()){(report.notes=report.notes||[]).push('japonês fora do catálogo enquanto não passa de 75% (course-release.js)');continue;}await ja.click();await page.waitForTimeout(400);}
   await click(page,'[data-action="begin-zero"]');await go(page,'inicio');
   if(await click(page,'[data-action="start-lesson"]')){await audit(page,'40-teoria',dev);if(await click(page,'[data-action="theory-to-practice"]')){await audit(page,'41-exercicio',dev);await playLesson(page,dev);}}
  }catch(e){report.errors.push({device:name,kind:'harness',message:'lição: '+String(e.stack||e).slice(0,300)});}
  finally{await context.close();}}}
 // 6. Caracteres num curso com escrita própria (japonês, se houver).
 ({context,page}=await freshContext(device));
 try{
  const ja=page.locator('[data-action="select-course"]').filter({hasText:/Japon/i}).first();
  if(await ja.count()){await ja.click();await page.waitForTimeout(400);await click(page,'[data-action="begin-zero"]');
   await go(page,'caracteres');await page.waitForTimeout(1200);await audit(page,'25-caracteres',device);
   if(await click(page,'#app [data-action="chr-train"]')){await page.waitForTimeout(600);await audit(page,'25b-caracteres-pratica',device);await click(page,'#app [data-action="chr-train-exit"]');await page.waitForTimeout(300);}
   if(await click(page,'#app [data-action="chr-open"]')){await page.waitForTimeout(800);await audit(page,'25c-caractere-detalhe',device);}}
 }catch(e){report.errors.push({device:device.name,kind:'harness',message:'caracteres: '+String(e.stack||e).slice(0,400)});}
 finally{await context.close();}
}

// Teclado no computador: Tab percorre a página com foco visível e "Pular para conteúdo" aparece primeiro.
async function runKeyboard(){
 const device={name:'computador-1280',viewport:{width:1280,height:800},scheme:'dark'};
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'uai-ui-'));
 const context=await chromium.launchPersistentContext(profile,{headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage'],viewport:device.viewport,deviceScaleFactor:1,locale:'pt-BR',colorScheme:'dark'});
 const page=context.pages()[0]||await context.newPage();
 page.on('pageerror',e=>report.errors.push({device:device.name,kind:'pageerror',message:String(e.message).slice(0,300)}));
 const stops=[];
 try{
  // Primeira abertura numa rede lenta: foto da tela de carregamento.
  const cdp=await context.newCDPSession(page);await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:400,downloadThroughput:50*1024,uploadThroughput:20*1024});
  await page.goto(BASE,{waitUntil:'commit'});await page.waitForTimeout(1500);
  await page.screenshot({path:path.join(OUT,`${device.name}--29-carregando-rede-lenta.png`)}).catch(()=>{});
  report.slowBoot=await page.evaluate(()=>document.querySelector('#app')?.textContent?.trim()?.slice(0,80)||'').catch(()=>'');
  await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:0,downloadThroughput:-1,uploadThroughput:-1});
  await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:60000});
  await click(page,'[data-action="select-course"][data-id="en-pt-a1"]');await click(page,'[data-action="begin-zero"]');await go(page,'inicio');
  // Recarrega para o Tab começar do topo da página, como na primeira visita.
  await page.reload({waitUntil:'domcontentloaded'});await page.waitForSelector('#app .layout',{timeout:15000});
  for(let i=1;i<=18;i++){
   await page.keyboard.press('Tab');await page.waitForTimeout(80);
   const f=await page.evaluate(()=>{const el=document.activeElement;if(!el||el===document.body)return null;const cs=getComputedStyle(el),r=el.getBoundingClientRect();
    const ring=(cs.outlineStyle!=='none'&&parseFloat(cs.outlineWidth)>0)||/rgb/.test(cs.boxShadow)&&cs.boxShadow!=='none';
    return {name:(el.getAttribute('aria-label')||el.textContent||'').replace(/\s+/g,' ').trim().slice(0,40),tag:el.tagName.toLowerCase(),ring,inView:r.top>=0&&r.bottom<=innerHeight};});
   stops.push(f);
   if(i===1||i===2||i===17)await audit(page,`30-teclado-tab-${i}`,device);
  }
  // Exercício pelo teclado: número escolhe, Enter verifica.
  await go(page,'inicio');
  if(await click(page,'[data-action="start-lesson"]')&&await click(page,'[data-action="theory-to-practice"]')){
   await page.keyboard.press('1');await page.waitForTimeout(150);await page.keyboard.press('Enter');await page.waitForTimeout(300);
   report.keyboardRun=await page.evaluate(()=>({feedback:!!document.querySelector('[data-action="next-question"]'),focus:document.activeElement?.dataset?.action||document.activeElement?.tagName}));
   await audit(page,'31-teclado-exercicio',device);
  }
 }catch(e){report.errors.push({device:device.name,kind:'harness',message:'teclado: '+String(e.stack||e).slice(0,400)});}
 finally{report.tabStops=stops;await context.close();}
}

// Volta por todas as telas que o fluxo principal não abre, em inglês e francês.
async function runTour(device,courseId,tag){
 const {context,page}=await freshContext(device);const seen=[];
 try{await click(page,`[data-action="select-course"][data-id="${courseId}"]`);await click(page,'[data-action="begin-zero"]');
  if(device.scheme==='light'){await go(page,'ajustes');await page.selectOption('#theme-input','light').catch(()=>{});await click(page,'[data-action="save-settings"]');}
  for(const r of ['conversar','escrever','gramatica','cultura','videos','musicas','acervo','fontes','tcf','escuta','fala','estudio']){
   if(r==='estudio'){await go(page,'ajustes');await page.evaluate(()=>document.querySelectorAll('details').forEach(d=>d.open=true));await page.selectOption('#author-mode-input','on').catch(()=>{});await click(page,'[data-action="save-settings"]');}
   await go(page,r);await page.waitForTimeout(900);
   const info=await page.evaluate(()=>({h1:(document.querySelector('#app h1')?.textContent||'').trim().slice(0,60),hash:location.hash,stuck:/Preparando|Carregando/.test(document.querySelector('#app')?.textContent||'')}));
   seen.push({route:r,...info});await audit(page,`60-${tag}-${r}`,device);}
  // Filtro que fica fora da tela no celular: escolher o último e conferir que ele continua à vista.
  // Por dentro (inglês): Conversar, Escrever e um item da Escuta real.
  if(tag==='en'){for(const [route,open,back] of [['conversar','speaking-open','speaking-back'],['escrever','writing-open','writing-back'],['escuta','real-open','real-list']]){
   await go(page,route);await page.waitForTimeout(500);if(!await click(page,`[data-action="${open}"]`))continue;await page.waitForTimeout(700);
   await audit(page,`63-${tag}-${route}-oficina`,device);await page.evaluate(()=>window.scrollTo(0,document.scrollingElement.scrollHeight*0.5));await audit(page,`63b-${tag}-${route}-oficina-meio`,device);
   if(back)await click(page,`[data-action="${back}"]`);}}
  // Por dentro de uma cena da Fala de verdade e de um tema de vocabulário (inglês e francês, celular e tablet).
  if(tag==='en'||tag==='fr'||tag==='fr-tablet'){
   await go(page,'fala');await page.waitForTimeout(500);
   if(await click(page,'[data-action="fala-open"]')){await page.waitForTimeout(700);await audit(page,`64-${tag}-fala-cena`,device);
    await page.evaluate(()=>window.scrollTo(0,document.scrollingElement.scrollHeight*0.5));await audit(page,`64b-${tag}-fala-cena-meio`,device);await click(page,'[data-action="fala-list"]');}
   await go(page,'palavras');await page.waitForTimeout(900);
   if(await click(page,'[data-action="vocab-open"]')){await page.waitForTimeout(700);await audit(page,`65-${tag}-vocab-tema`,device);}}
  // Por dentro de uma oficina (francês): Gramática, Cultura, Conversar e Escrever.
  if(tag.startsWith('fr')){for(const [route,open,back] of [['gramatica','grammar-open','grammar-back'],['cultura','culture-open','culture-back'],['conversar','fr-open',null],['escrever','fr-writing-open',null]]){
   await go(page,route);await page.waitForTimeout(500);if(!await click(page,`[data-action="${open}"]`))continue;await page.waitForTimeout(600);
   await audit(page,`63-${tag}-${route}-oficina`,device);
   if(route==='conversar'){report.stickyBar=report.stickyBar||{};report.stickyBar[tag]=await page.evaluate(()=>{const b=document.querySelector('.speaking-actions'),n=document.querySelector('.mobile-nav');const r=b?.getBoundingClientRect(),q=n?.getBoundingClientRect();const cs=b&&getComputedStyle(b);return {bar:r&&[Math.round(r.top),Math.round(r.bottom)],nav:q&&[Math.round(q.top),Math.round(q.bottom)],vh:innerHeight,pos:cs?.position,bottom:cs?.bottom,overflowParents:(()=>{const out=[];let e=b?.parentElement;while(e&&e!==document.body){const o=getComputedStyle(e);if(o.overflow!=='visible'||o.overflowY!=='visible')out.push(e.className.slice(0,30)+':'+o.overflowY);e=e.parentElement;}return out;})()};});}await page.evaluate(()=>window.scrollTo(0,document.scrollingElement.scrollHeight*0.5));await audit(page,`63b-${tag}-${route}-oficina-meio`,device);
   if(back)await click(page,`[data-action="${back}"]`);}}
  // Simulado do TCF no celular: abertura da parte, primeira questão escolhida e saída.
  if(tag.startsWith('fr')){await go(page,'tcf');await page.waitForTimeout(700);
   if(await click(page,'[data-action="tcf-start"]')){await page.waitForTimeout(600);await audit(page,`62-${tag}-tcf-parte`,device);
    if(await click(page,'[data-action="tcf-section"]')){await page.waitForTimeout(800);await audit(page,`62b-${tag}-tcf-questao`,device);
     if(await click(page,'[data-action="tcf-pick"]')){await audit(page,`62c-${tag}-tcf-escolhida`,device);}
     report.tcf=report.tcf||{};report.tcf[tag]=await page.evaluate(()=>({timer:/\d+:\d{2}/.test(document.querySelector('#app')?.textContent||''),next:!!document.querySelector('[data-action="tcf-next"]'),leave:!!document.querySelector('[data-action="tcf-leave"]')}));}
    if(await click(page,'[data-action="tcf-leave"]')){await page.waitForTimeout(400);await audit(page,`62d-${tag}-tcf-sair`,device);await click(page,'[data-action="accept-confirm"]');}}}
  if(tag==='fr'){await go(page,'cultura');await page.waitForTimeout(600);const last=page.locator('[data-action="culture-kind"]').last();
   if(await last.count()){await last.click().catch(()=>{});await page.waitForTimeout(500);
    report.filterReveal=await page.evaluate(()=>{const row=document.querySelector('[aria-label="Filtrar tipo de conteúdo"]');const b=row?.querySelector('[aria-pressed="true"]');if(!row||!b)return null;const r=row.getBoundingClientRect(),q=b.getBoundingClientRect();return {scrolls:row.scrollWidth>row.clientWidth,visible:q.left>=r.left-1&&q.right<=r.right+1,label:b.textContent.trim()};});
    await audit(page,`61-${tag}-filtro-escolhido`,device);}}
 }catch(e){report.errors.push({device:device.name,kind:'harness',message:'tour: '+String(e.stack||e).slice(0,400)});}
 finally{report.tour=report.tour||{};report.tour[tag]=seen;await context.close();}
}

// Botão Voltar do celular (gesto do Android): páginas, teoria, exercício e diálogo de confirmação.
async function runBack(device){
 const {context,page}=await freshContext(device);const steps=[];
 const where=()=>page.evaluate(()=>({hash:location.hash,current:document.querySelector('[data-action="nav"][aria-current="page"]')?.dataset.route||null,theory:!!document.querySelector('.theory-dock, .theory-actions'),run:!!document.querySelector('.run-wrap'),confirm:!!document.getElementById('confirm-dialog'),inApp:location.origin===origin}));
 const back=async label=>{await page.goBack({timeout:3000}).catch(()=>{});await page.waitForTimeout(500);const w=await where();steps.push({label,...w});await audit(page,'50-voltar-'+label,device);return w;};
 try{
  await click(page,'[data-action="select-course"][data-id="en-pt-a1"]');await click(page,'[data-action="begin-zero"]');
  await click(page,'[data-action="nav"][data-route="aprender"]');await click(page,'[data-action="nav"][data-route="praticar"]');
  await back('pagina');
  await click(page,'[data-action="nav"][data-route="inicio"]');
  if(await click(page,'[data-action="start-lesson"]')){await back('teoria');
   if(await click(page,'[data-action="start-lesson"]')&&await click(page,'[data-action="theory-to-practice"]')){
    await click(page,'.choice-grid [data-action="choose"]');await click(page,'[data-action="check-answer"]:not([disabled])');
    const w=await back('exercicio');
    if(w.confirm)await back('confirmacao');
   }}
 }catch(e){report.errors.push({device:device.name,kind:'harness',message:'voltar: '+String(e.stack||e).slice(0,400)});}
 finally{report.back=steps;await context.close();}
}

async function runDevice(device){
 // Perfil persistente temporário: o Chrome só avalia a instalação do PWA fora do modo anônimo.
 const profile=fs.mkdtempSync(path.join(os.tmpdir(),'uai-ui-'));
 const context=await chromium.launchPersistentContext(profile,{headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage'],viewport:device.viewport,deviceScaleFactor:device.desktop?1:2,isMobile:!device.desktop,hasTouch:!device.desktop,colorScheme:device.scheme,locale:'pt-BR',reducedMotion:'no-preference'});
 const browser=context;
 const page=context.pages()[0]||await context.newPage();
 page.on('pageerror',e=>report.errors.push({device:device.name,kind:'pageerror',message:String(e.message).slice(0,300)}));
 page.on('console',m=>{if(m.type()==='error')report.errors.push({device:device.name,kind:'console',message:m.text().slice(0,300)});});
 // Endereço de cada resposta com erro, para saber o que falhou (o console só diz o código).
 page.on('response',r=>{if(r.status()>=400)report.errors.push({device:device.name,kind:'http',message:`${r.status()} ${r.url().replace(BASE,'').slice(0,200)}`});});
 try{
  let bytes=0,requests=0;const onResp=async r=>{requests++;try{const b=await r.body();bytes+=b.length;}catch{}};page.on('response',onResp);
  const t0=Date.now();
  await page.goto(BASE,{waitUntil:'domcontentloaded',timeout:20000});
  await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:20000});
  const firstView=Date.now()-t0;page.off('response',onResp);
  report.perf=report.perf||[];report.perf.push({device:device.name,firstViewMs:firstView,requests,kb:Math.round(bytes/1024)});
  // Segunda visita (service worker e cache já prontos).
  const t1=Date.now();await page.reload({waitUntil:'domcontentloaded'});await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:20000});report.perf.at(-1).repeatViewMs=Date.now()-t1;
  await audit(page,'00-escolha-idioma',device);
  await click(page,'[data-action="select-course"][data-id="en-pt-a1"]');
  await audit(page,'01-boas-vindas',device);
  if(device.name==='360-escuro'){
   // Diagnóstico a partir da tela de boas-vindas, numa aba nova com o mesmo perfil vazio.
   if(await click(page,'[data-action="begin-placement"]')){await audit(page,'02-diagnostico-escolha',device);
    if(await click(page,'[data-action="placement-start"]')){await page.waitForTimeout(800);await audit(page,'03-diagnostico-questao',device);
     if(await click(page,'[data-action="exam-choice"]'))await audit(page,'03b-diagnostico-respondida',device);
     await click(page,'[data-action="cancel-exam"]');await click(page,'[data-action="accept-confirm"]');}}
   await page.goto(BASE,{waitUntil:'domcontentloaded'});await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:20000});
  }
  await click(page,'[data-action="begin-zero"]');
  if(device.scheme==='light'){await go(page,'ajustes');await page.selectOption('#theme-input','light').catch(()=>{});await click(page,'[data-action="save-settings"]');await go(page,'inicio');}
  await audit(page,'04-inicio',device);
  // 'Começar do zero' leva a Aprender; a tela Início de verdade também entra na revisão.
  await go(page,'inicio');await page.waitForTimeout(400);await audit(page,'04b-inicio-tela',device);await page.evaluate(()=>window.scrollTo(0,document.scrollingElement.scrollHeight*0.55));await audit(page,'04c-inicio-meio',device);await go(page,'aprender');
  await click(page,'[data-action="more-toggle"]');
  await audit(page,'05-menu-mais',device);
  await click(page,'[data-action="more-toggle"]');
  await go(page,'aprender');await audit(page,'06-aprender',device);
  if(device.name==='360-escuro'||device.name==='notebook-1366'){// Buscar lição: digitar e ver resultados.
   if(await click(page,'[data-action="learn-tools"]')){const inp=page.locator('#lesson-search-input');if(await inp.count()){await inp.pressSequentially('clima',{delay:40}).catch(()=>{});await page.waitForTimeout(500);
    report.search=report.search||{};report.search[device.name]=await page.evaluate(()=>({value:document.getElementById('lesson-search-input')?.value,focus:document.activeElement?.id,hint:(document.getElementById('lesson-search-hint')?.textContent||'').trim().slice(0,80)}));
    await audit(page,'06b-buscar-licao',device);await click(page,'[data-action="clear-lesson-search"]');}}}
  await go(page,'inicio');
  if(await click(page,'[data-action="start-lesson"]')){
   await audit(page,'07-licao-teoria',device);
   await page.evaluate(()=>window.scrollTo(0,document.scrollingElement.scrollHeight));await audit(page,'08-licao-teoria-fim',device);
   if(await click(page,'[data-action="theory-to-practice"]')){
    await audit(page,'09-exercicio',device);
    await playLesson(page,device);
   }
  }
  for(const [route,label] of [['praticar','13-praticar'],['progresso','13b-progresso'],['ajustes','14-ajustes'],['cursos','15-idiomas'],['plano','16-plano']]){await go(page,route);await audit(page,label,device);}
  // Lista de exercícios do Praticar (fica abaixo da dobra no celular).
  await go(page,'praticar');await page.evaluate(()=>document.querySelector('.practice-more')?.scrollIntoView({block:'start'}));await audit(page,'13c-praticar-exercicios',device);
  if(device.name==='360-claro'||device.name==='360-escuro'){// Projeto final A1: texto de leitura nos dois temas.
   await go(page,'praticar');if(await click(page,'[data-action="milestone-open"]')){await page.waitForTimeout(400);await audit(page,'13c-projeto-final',device);
    if(await page.locator('.reading-passage').count()){await page.locator('.reading-passage').first().scrollIntoViewIfNeeded().catch(()=>{});await page.evaluate(()=>window.scrollBy(0,-60));await audit(page,'13d-projeto-final-texto',device);}}}
  if(device.name==='360-escuro'||device.name==='360-claro'){// Cada grupo de Ajustes aberto.
   await go(page,'ajustes');for(const id of ['perfil','som','conta','offline','dados']){const sum=page.locator(`details[data-settings="${id}"] > summary`).first();if(!await sum.count())continue;
    await page.evaluate(i=>{document.querySelectorAll('details[data-settings]').forEach(d=>{if(d.dataset.settings!==i&&d.open)d.open=false;});},id);
    if(!await page.locator(`details[data-settings="${id}"][open]`).count())await sum.click().catch(()=>{});await page.waitForTimeout(300);await sum.scrollIntoViewIfNeeded().catch(()=>{});
    await page.evaluate(()=>window.scrollBy(0,-80));await audit(page,`14c-ajustes-${id}`,device);}}
  if(device.name==='360-escuro'||device.name==='notebook-1366'){// Plano salvo em ter, qui e sáb: o calendário mostra só esses dias.
   await page.selectOption('#plan-days','3b').catch(()=>{});if(await click(page,'[data-action="plan-save"]')){await page.waitForTimeout(900);report.planScrolled=report.planScrolled||{};report.planScrolled[device.name]=await page.evaluate(()=>{const c=document.querySelector('.study-plan-calendar');if(!c)return null;const r=c.getBoundingClientRect();return r.top>=0&&r.top<innerHeight*.5;});await audit(page,'16b-plano-calendario',device);
    report.planDays=report.planDays||{};report.planDays[device.name]=await page.evaluate(()=>[...document.querySelectorAll('.study-plan-day > div > strong')].slice(0,6).map(t=>t.textContent.trim()));}}
  if(device.name==='360-escuro'){
   // PWA: manifesto, instalabilidade e recarga sem internet.
   const cdp=await context.newCDPSession(page);
   try{report.pwa.installabilityErrors=(await cdp.send('Page.getInstallabilityErrors')).installabilityErrors;}catch(e){report.pwa.installabilityErrors=[{errorId:'cdp-error',message:e.message}];}
   try{const m=await cdp.send('Page.getAppManifest');report.pwa.manifestErrors=m.errors;report.pwa.manifestUrl=m.url;}catch{}
   const sw=await page.evaluate(async()=>{const reg=await navigator.serviceWorker?.ready;return {controlled:!!navigator.serviceWorker?.controller,scope:reg?.scope||null,active:reg?.active?.state||null,caches:await caches.keys()};}).catch(e=>({error:e.message}));
   report.pwa.serviceWorker=sw;
   if(!sw.controlled){await page.reload({waitUntil:'domcontentloaded'});await page.waitForTimeout(800);}
   await context.setOffline(true);
   try{await page.reload({waitUntil:'domcontentloaded',timeout:15000});await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:15000});report.pwa.offlineReload='ok';report.pwa.offlineBanner=await page.evaluate(()=>({onLine:navigator.onLine,faixa:document.body.classList.contains('is-offline')}));await audit(page,'17-offline-inicio',device);
    await go(page,'aprender');await audit(page,'18-offline-aprender',device);
    await go(page,'inicio');if(await click(page,'[data-action="start-lesson"]')&&await click(page,'[data-action="theory-to-practice"]')){await audit(page,'19-offline-exercicio',device);await click(page,'[data-action="leave-run"], .run-back');await click(page,'[data-action="accept-confirm"]');}}
   catch(e){report.pwa.offlineReload='falhou: '+e.message.slice(0,200);await page.screenshot({path:path.join(OUT,`${device.name}--17-offline-falha.png`)}).catch(()=>{});}
   await context.setOffline(false);
   // Revisão espaçada: cinco dias depois, as questões da lição concluída vencem.
   try{await page.clock.setFixedTime(new Date(Date.now()+5*864e5));await page.reload({waitUntil:'domcontentloaded'});await page.waitForSelector('#app :is(.layout,.welcome-learning,.picker)',{timeout:15000});
    await go(page,'inicio');const dueBtn=page.locator('[data-action="start-review"]').filter({visible:true}).first();
    report.review={button:await dueBtn.textContent({timeout:2000}).catch(()=>null)};await audit(page,'40-revisao-inicio',device);
    await go(page,'praticar');await audit(page,'40b-revisao-praticar',device);await go(page,'inicio');
    if(await click(page,'[data-action="start-review"]')){await page.waitForTimeout(400);report.review.kind=await questionKind(page);await audit(page,'41-revisao-questao',device);
     report.review.finished=await playLesson(page,device,'42-revisao-');}
   }catch(e){report.errors.push({device:device.name,kind:'harness',message:'revisão: '+String(e.stack||e).slice(0,400)});}
   // Backup: baixar os dados, restaurar o mesmo arquivo e conferir que nada se perdeu.
   try{const exportOnce=async()=>{await go(page,'ajustes');await page.evaluate(()=>{const b=document.querySelector('[data-action="export-backup"]');const d=b?.closest('details');if(d)d.open=true;b?.scrollIntoView({block:'center'});});
     const [dl]=await Promise.all([page.waitForEvent('download',{timeout:8000}),page.locator('[data-action="export-backup"]').filter({visible:true}).first().click()]);
     const file=path.join(os.tmpdir(),'uai-backup-'+Date.now()+'.json');await dl.saveAs(file);const d=JSON.parse(fs.readFileSync(file,'utf8'));
     return {file,name:dl.suggestedFilename(),sessions:d.sessions?.length||0,reviews:Object.keys(d.reviews||{}).length,mastery:Object.keys(d.mastery||{}).length};};
    const before=await exportOnce();await audit(page,'44-ajustes-backup',device);
    await page.setInputFiles('#backup-file',before.file);await page.waitForTimeout(500);await audit(page,'45-restaurar-confirmar',device);
    await click(page,'[data-action="accept-confirm"]');await page.waitForTimeout(800);await audit(page,'46-restaurado',device);
    const after=await exportOnce();delete before.file;delete after.file;report.backup={before,after,same:before.sessions===after.sessions&&before.reviews===after.reviews&&before.mastery===after.mastery};
   }catch(e){report.errors.push({device:device.name,kind:'harness',message:'backup: '+String(e.stack||e).slice(0,400)});}
  }
 }catch(e){report.errors.push({device:device.name,kind:'harness',message:String(e.stack||e).slice(0,500)});await page.screenshot({path:path.join(OUT,`${device.name}--erro.png`)}).catch(()=>{});}
 finally{await browser.close();}
}

for(const d of DEVICES)await runDevice(d);
await runTour(DEVICES[0],'en-pt-a1','en');
await runTour(DEVICES[0],'fr-pt-a1','fr');
await runTour(DEVICES[1],'fr-pt-a1','fr-claro');
await runTour(DEVICES.find(d=>d.name==='tablet-768'),'fr-pt-a1','fr-tablet');
await runTour(DEVICES.find(d=>d.name==='deitado-740'),'fr-pt-a1','fr-deitado');
await runTour(DEVICES.find(d=>d.name==='notebook-1366'),'fr-pt-a1','fr-notebook');
await runBack(DEVICES[0]);
await runExtras(DEVICES[0]);
await runKeyboard();
await runExtras(DEVICES[1]);

// Resumo legível.
const lines=[`# Revisão de UI — ${report.date}`,'',`Base: ${BASE}`,'','## PWA',
 `- Erros de instalabilidade: ${JSON.stringify(report.pwa.installabilityErrors||[])}`,
 `- Erros do manifesto: ${JSON.stringify(report.pwa.manifestErrors||[])}`,
 `- Service worker: ${JSON.stringify(report.pwa.serviceWorker||{})}`,
 `- Recarga offline: ${report.pwa.offlineReload||'não testada'}${report.pwa.offlineBanner?` · navigator.onLine ${report.pwa.offlineBanner.onLine} · faixa "sem internet" ${report.pwa.offlineBanner.faixa?'sim':report.pwa.offlineBanner.onLine?'não (o Chrome de teste diz que está online)':'**não**'}`:''}`,
 `- Aviso de nova versão: ${report.pwa.updateBanner||'não testado'}${report.pwa.afterUpdate?' · depois de atualizar: '+JSON.stringify(report.pwa.afterUpdate):''}`,'','## Telas'];
const axeTotals={};
for(const s of report.screens){
 lines.push('',`### ${s.device} · ${s.label}`,`Foto: ${s.file} · tema ${s.theme} · h1: ${s.h1||'—'} · aba: ${s.title||'—'}`);
 if(s.scrollWidth>s.viewport+1)lines.push(`- **Rolagem lateral**: ${s.scrollWidth}px em ${s.viewport}px. ${JSON.stringify(s.overflow)}`);
 if(s.coveredByNav.length)lines.push(`- **Encoberto pela barra inferior**: ${JSON.stringify(s.coveredByNav)}`);
 if(s.small.length)lines.push(`- Alvos < ${MIN_TARGET}px (${s.small.length}): ${s.small.slice(0,8).map(x=>`${x.el} "${x.name}" ${x.w}×${x.h}`).join('; ')}`);
 for(const v of s.axe||[]){axeTotals[v.id]=(axeTotals[v.id]||0)+v.count;lines.push(`- axe ${v.impact} ${v.id} (${v.count}): ${v.help} → ${v.targets.slice(0,3).map(t=>t.target).join(' | ')}`);}
}
lines.push('','## Teclado (computador)',...(report.tabStops||[]).map((t,i)=>`- Tab ${i+1}: ${t?`${t.tag} "${t.name}" ${t.ring?'com foco visível':'**sem foco visível**'}${t.inView?'':' (fora da tela)'}`:'nada'}`),`- Exercício: ${JSON.stringify(report.keyboardRun||{})}`);
lines.push('','## Segunda tentativa da lição',`- ${report.lessonPassed||'não concluída'} ${JSON.stringify(report.passDebug||{})}`);
lines.push('','## Desempenho (primeira tela)',...(report.perf||[]).map(p=>`- ${p.device}: 1ª visita ${p.firstViewMs} ms, ${p.requests} pedidos, ${p.kb} KB · 2ª visita ${p.repeatViewMs} ms`));
lines.push('','## Revisão espaçada (+5 dias)',report.review?`- botão: ${(report.review.button||'nenhum').trim()} · primeira questão: ${report.review.kind||'-'} · concluída: ${report.review.finished?'sim':'não'}`:'- não rodou');
lines.push('','## Outras telas',...Object.entries(report.tour||{}).flatMap(([k,v])=>v.map(x=>`- ${k} ${x.route}: ${x.hash} · ${x.h1||'(sem título)'}${x.stuck?' · AINDA CARREGANDO':''}`)));
lines.push('','## Filtro escolhido à vista (celular)',`- ${JSON.stringify(report.filterReveal||'não rodou')}`);
lines.push('','## Barra fixa da conversa (celular)',`- ${JSON.stringify(report.stickyBar||'não rodou')}`);
lines.push('','## Buscar lição',`- ${JSON.stringify(report.search||'não rodou')}`);
lines.push('','## Simulado TCF',`- ${JSON.stringify(report.tcf||'não rodou')}`);
lines.push('','## Backup e restauração',`- ${JSON.stringify(report.backup||'não rodou')}`);
lines.push('','## Plano ter, qui e sáb',`- ${JSON.stringify(report.planDays||{})} · calendário à vista: ${JSON.stringify(report.planScrolled||{})}`);
lines.push('','## Botão Voltar do celular',...(report.back||[]).map(b=>`- ${b.label}: página ${b.current||'-'} · teoria ${b.theory?'aberta':'fechada'} · exercício ${b.run?'aberto':'fechado'} · confirmação ${b.confirm?'sim':'não'} · no app ${b.inApp?'sim':'NÃO'}`));
lines.push('','## Baixar curso para uso offline',`- ${report.offlineDownload||'não testado'}`);
lines.push('','## Sem internet, nível não baixado',`- ${JSON.stringify(report.offlineLevel||{})}`);
{const seen=new Map();for(const sc of report.screens||[])for(const t of sc.tiny||[]){const k=t.el+' '+t.size;if(!seen.has(k))seen.set(k,{...t,where:`${sc.device} · ${sc.label}`});}
 lines.push('','## Texto pequeno (menos de 11 px)',...([...seen.values()].slice(0,40).map(t=>`- ${t.size}px \`${t.el}\` “${t.text}” (${t.where})`)),seen.size?'':'- nenhum');}
lines.push('','## Cartão: tocar vira',...Object.entries(report.cardTap||{}).map(([d,v])=>`- ${d}: ${v?'sim':'**não**'}`));
lines.push('','## Teclado aberto',...(report.keyboard||[]).map(k=>`- ${k.device} ${k.kind}: campo ${k.fieldVisible?'visível':'**encoberto**'} · botão Verificar ${k.checkVisible?'visível':'abaixo (rolar)'}${k.enterChecks===undefined?'':k.enterChecks?' · Enter corrige':' · **Enter não corrige**'}`));
lines.push('','## Totais axe',...Object.entries(axeTotals).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`- ${k}: ${v}`));
lines.push('','## Erros do navegador',...(report.errors.length?report.errors.map(e=>`- ${e.device} ${e.kind}: ${e.message}`):['- nenhum']));
fs.writeFileSync(path.join(OUT,'report.json'),JSON.stringify(report,null,1));
fs.writeFileSync(path.join(OUT,'report.md'),lines.join('\n')+'\n');
console.log(lines.join('\n'));
if(report.errors.some(e=>e.kind==='harness'))process.exitCode=1;
