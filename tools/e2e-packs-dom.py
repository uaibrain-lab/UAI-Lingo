"""Real Chromium DOM flow with in-memory JSON responses, for restricted CI.
Does NOT validate real HTTP, Service Worker, CSP, or origin persistence.
"""
from pathlib import Path
import json,re,os,shutil
from playwright.sync_api import sync_playwright,expect
R=Path(__file__).resolve().parents[1]
sources={p.name:p.read_text(encoding='utf-8') for p in R.glob('*.js')}
sources['src/data.js']=sources['src/data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
packs={str(p.relative_to(R)).replace('\\','/'):p.read_text(encoding='utf-8') for p in (R/'content').glob('*.json')}
html=(R/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<script[^>]*>.*?</script>','',html,flags=re.S)
html=re.sub(r'<script[^>]*/?>','',html)
html=re.sub(r'<link[^>]*>','',html)
html=html.replace('</head>','<style>'+ (R/'styles.css').read_text(encoding='utf-8') +'</style></head>')
bootstrap=r'''(payload) => {
 const {sources,packs}=payload;
 const urls=Object.create(null), requests=[];
 function urlFor(name){
  if(urls[name])return urls[name];
  if(typeof sources[name]!=='string')throw Error('Missing JS module: '+name);
  const source=sources[name].replace(/from\s+(['"])\.\/([^'"\n]+)\1/g,(full,quote,next)=>`from '${urlFor(next)}'`)
   .replace(/import\(\s*(['"])\.\/([^'"\n]+)\1\s*\)/g,(full,quote,next)=>`import('${urlFor(next)}')`);
  return urls[name]=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
 }
 const local=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{
  getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,String(v)),removeItem:k=>local.delete(k)
 }});
 window.UAIBRAIN_FIREBASE_CONFIG=null;
 window.fetch=(request)=>{
  const key=new URL(String(request)).pathname.slice(1);requests.push(key);
  return Promise.resolve(key in packs?new Response(packs[key],{status:200,headers:{'Content-Type':'application/json'}}):new Response('missing',{status:404}));
 };
 window.__packRequests=requests;
 return import(urlFor('src/app.js')).then(()=>true);
}'''
def click(page, action,**attrs):
 sel='button[data-action="'+action+'"]'+''.join('[data-'+key.replace('_','-')+'="'+val+'"]' for key,val in attrs.items())
 page.locator(sel+':visible').first.click(timeout=10000)
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],**({'executable_path':os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium')} if (os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium')) else {}))
 try:
  page=b.new_page(viewport={'width':1280,'height':900},reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=15000)
  assert 'Inglês' in page.locator('body').inner_text()
  assert page.evaluate('window.__packRequests.includes("content/en-pt-a1-a1.json")')
  assert not page.evaluate('window.__packRequests.includes("content/en-pt-a1-c2.json")')
  click(page,'begin-zero')
  click(page,'nav',route='cursos')
  click(page,'select-course',id='fr-pt-a1')
  expect(page.locator('#app')).to_contain_text('A1–C2',timeout=12000)
  click(page,'begin-zero')
  click(page,'nav',route='aprender')
  expect(page.locator('#app')).to_contain_text('Premiers contacts',timeout=12000)
  # French C2 should load ONLY upon selecting the level.
  assert not page.evaluate('window.__packRequests.includes("content/fr-pt-a1-c2.json")')
  click(page,'learn-level',level='C2')
  expect(page.locator('#app')).to_contain_text('C2',timeout=12000)
  page.wait_for_function('window.__packRequests.includes("content/fr-pt-a1-c2.json")',timeout=9000)
  # The course displays a C2 title; use the first lesson from that band.
  page.locator('#unit-c2-u1').evaluate('(el)=>el.open=true')
  click(page,'read-theory')
  assert page.locator('[lang="fr-FR"]').count()>0
  assert page.locator('h1').first.inner_text().strip()
  click(page,'close-theory')
  # French B1 fetch and display without reloading English packs.
  click(page,'learn-level',level='B1')
  page.wait_for_function('window.__packRequests.includes("content/fr-pt-a1-b1.json")',timeout=9000)
  assert page.locator('#app').inner_text().find('B1')>=0
  # After different lessons, choosing placement allows any level, not only A1.
  click(page,'begin-placement')
  expect(page.locator('#app')).to_contain_text('B1',timeout=6000)
  # Check 390 px without horizontal scroll.
  page.set_viewport_size({'width':390,'height':844})
  assert page.evaluate('document.documentElement.scrollWidth')<=400
  assert not errors,errors
  print('PASS Chromium real DOM: English-only initial A1 fetch, French full A1/C2 and B1 lazy levels, fr-FR theory, level picker and 390px viewport; no JS errors.')
 finally:b.close()
