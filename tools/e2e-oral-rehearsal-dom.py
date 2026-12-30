"""Chromium DOM interaction with simulated modules and course-pack fetch.
NOT a replacement for origin-based IndexedDB, CSP, HTTPS or Service Worker E2E.
"""
import json,re,os,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
R=Path(__file__).resolve().parents[1]
sources={p.name:p.read_text(encoding='utf8') for p in R.glob('*.js')}
sources['src/data.js']=sources['src/data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
packs={str(p.relative_to(R)).replace('\\','/'):p.read_text(encoding='utf8') for p in (R/'content').glob('*.json')}
html=(R/'index.html').read_text(encoding='utf8')
html=re.sub(r'<script[^>]*>.*?</script>','',html,flags=re.S)
html=re.sub(r'<script[^>]*/?>','',html)
html=re.sub(r'<link[^>]*>','',html)
html=html.replace('</head>','<style>'+(R/'styles.css').read_text(encoding='utf8')+'</style></head>')
bootstrap=r'''(payload) => {
 const {sources,packs}=payload;const urls=Object.create(null);
 function urlFor(name){
  if(urls[name])return urls[name];
  if(typeof sources[name]!=='string')throw Error('Missing module '+name);
  const source=sources[name].replace(/from\s+(['"])\.\/([^'"\n]+)\1/g,(full,quote,next)=>`from '${urlFor(next)}'`)
  .replace(/import\(\s*(['"])\.\/([^'"\n]+)\1\s*\)/g,(full,quote,next)=>`import('${urlFor(next)}')`);
  return urls[name]=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
 }
 const local=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,String(v)),removeItem:k=>local.delete(k)}});
 window.UAIBRAIN_FIREBASE_CONFIG=null;
 window.fetch=request=>{const key=new URL(String(request)).pathname.slice(1);return Promise.resolve(key in packs?new Response(packs[key],{status:200,headers:{'Content-Type':'application/json'}}):new Response('missing',{status:404}));};
 return import(urlFor('src/app.js')).then(()=>true);
}'''
def click(page,action,**attrs):
 sel='button[data-action="'+action+'"]'+''.join('[data-'+k.replace('_','-')+'="'+v+'"]' for k,v in attrs.items())
 page.locator(sel+':visible').first.click(timeout=12000)
with sync_playwright() as p:
 path=os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium')
 browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],**({'executable_path':path} if path else {}))
 try:
  page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=15000)
  click(page,'begin-zero');click(page,'nav',route='conversar')
  expect(page.locator('#app')).to_contain_text('Conversas para a vida real',timeout=10000)
  click(page,'speaking-filter',level='B2');click(page,'speaking-open',id='policy-b2')
  expect(page.locator('#app')).to_contain_text('Turno 1 de 3',timeout=8000)
  initial='I believe a hybrid schedule would work because colleagues need time to collaborate.'
  page.locator('#speaking-text').fill(initial)
  click(page,'speaking-save')
  expect(page.locator('#app')).to_contain_text('Segunda tentativa: diga de outro jeito',timeout=8000)
  assert page.locator('.oral-observations span').count()==2
  retry='I would support hybrid work. However, collaboration should have scheduled sessions, for example a weekly meeting.'
  page.locator('#speaking-retry').fill(retry)
  click(page,'speaking-save-retry')
  expect(page.locator('#app')).to_contain_text('Termos acrescentados:',timeout=8000)
  assert page.locator('#speaking-retry').input_value()==retry
  # Retornar à oficina preserva ambas as versões no progresso de escrita.
  click(page,'speaking-back');click(page,'speaking-open',id='policy-b2');click(page,'speaking-prev')
  expect(page.locator('#app')).to_contain_text('Segunda tentativa: diga de outro jeito',timeout=8000)
  assert page.locator('#speaking-retry').input_value()==retry
  assert page.locator('#speaking-text').input_value()==initial
  # Editar primeira versão deve invalidar a segunda para não comparar textos desalinhados.
  click(page,'speaking-edit')
  page.locator('#speaking-text').fill('A different first response is possible because the team needs flexibility.')
  click(page,'speaking-save')
  assert page.locator('#speaking-retry').input_value()==''
  assert page.locator('.oral-comparison').count()==0
  assert page.evaluate('document.documentElement.scrollWidth')<=400
  assert not errors,errors
  print('PASS Chromium DOM: B2 oral draft, local cues, retry, text comparison, persistence, invalidation and 390px; simulated modules/packs.')
 finally:browser.close()
