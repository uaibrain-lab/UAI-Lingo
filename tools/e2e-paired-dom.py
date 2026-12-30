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
  page=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=15000)
  click(page,'begin-zero');click(page,'nav',route='praticar')
  expect(page.locator('#app')).to_contain_text('Entenda além das palavras',timeout=10000)
  click(page,'reading-open',id='b2-transport')
  expect(page.locator('#app')).to_contain_text('Uma segunda perspectiva',timeout=10000)
  assert page.locator('[lang="en"]').count()>=2
  # exact answers from the authored complement, all three questions
  for idx,option in enumerate([1,2,1]):
   page.locator('button[data-action="contrast-answer"][data-index="'+str(idx)+'"][data-choice="'+str(option)+'"]').click()
  click(page,'contrast-grade')
  expect(page.locator('#app')).to_contain_text('3/3 respostas corretas na comparação')
  page.locator('#contrast-evidence-a').fill('The department defended its decision, arguing that a limited fleet should serve the greatest number of passengers.')
  page.locator('#contrast-evidence-b').fill('A crowded route can carry hundreds of passengers during a single shift')
  page.locator('#contrast-synthesis').fill('The first reading highlights the disadvantages concealed by averages, whereas the second weighs those concerns against finite resources. Both would publish waiting times. A sensible policy needs a minimum standard for essential trips, as well as public monitoring and periodic review.')
  click(page,'contrast-save-notes')
  expect(page.locator('#app')).to_contain_text('Trecho A: Localizado',timeout=9000)
  expect(page.locator('#app')).to_contain_text('Trecho B: Localizado',timeout=9000)
  click(page,'reading-back');click(page,'reading-open',id='b2-transport')
  expect(page.locator('#app')).to_contain_text('3/3 respostas corretas na comparação')
  assert 'sensible policy' in page.locator('#contrast-synthesis').input_value()
  assert page.evaluate('document.documentElement.scrollWidth')<=400
  assert not errors,errors
  print('PASS Chromium DOM: English paired passages, 3 graded cross-source questions, verified quotes, saved synthesis, restore after reopening and mobile viewport 390px. Simulated pack fetch; no HTTP/SW/CSP validation.')
 finally:b.close()
