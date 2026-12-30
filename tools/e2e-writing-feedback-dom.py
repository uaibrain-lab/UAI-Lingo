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
  click(page,'begin-zero');click(page,'nav',route='escrever')
  expect(page.locator('#app')).to_contain_text('Escreva. Releia. Reescreva.',timeout=10000)
  click(page,'writing-filter',level='B2');click(page,'writing-open',id='b2-remote')
  draft='Remote work can save commuting time but team collaboration can suffer. I think remote work is useful. Remote work improves access. We should examine the trade-offs of remote work carefully.'
  page.locator('#writing-first').fill(draft)
  click(page,'writing-save-draft')
  expect(page.locator('#app')).to_contain_text('O que observar na sua escrita',timeout=8000)
  expect(page.locator('#app')).to_contain_text('Termos frequentes')
  assert page.locator('#writing-second').count()==1
  revision='Remote work can save commuting time, but it may affect informal collaboration. However, hybrid schedules could protect opportunities to mentor colleagues. For example, teams might organize regular in-person meetings while keeping focused tasks remote.\n\nIn conclusion, organizations should review employee needs before adopting a policy.'
  page.locator('#writing-second').fill(revision)
  click(page,'writing-save-revision')
  expect(page.locator('#app')).to_contain_text('O que mudou entre as versões?',timeout=8000)
  expect(page.locator('#app')).to_contain_text('Palavras novas que apareceram na reescrita')
  assert page.locator('.writing-diff-stats span').count()==4
  # User-generated text must be escaped (rendered as text inside textarea, no DOM elements).
  click(page,'writing-back');click(page,'writing-open',id='b2-remote')
  assert page.locator('#writing-second').input_value()==revision
  assert page.locator('#writing-first').input_value()==draft
  assert page.evaluate('document.documentElement.scrollWidth')<=400
  assert not errors,errors
  print('PASS Chromium DOM: English B2 writing analysis, repeated terms, saved rewording, revision delta, restore and 390px viewport; simulated modules/packs.')
 finally:browser.close()
