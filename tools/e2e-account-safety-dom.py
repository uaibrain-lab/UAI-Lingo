"""Chromium DOM/Blob mock (NOT HTTP, IndexedDB real, Firebase or Service Worker)."""
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import re,shutil
r=Path(__file__).resolve().parents[1]
sources={f.name:f.read_text('utf-8') for f in r.glob('*.js')}
sources['data.js']=sources['data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
packs={str(f.relative_to(r)).replace('\\','/'):f.read_text('utf-8') for f in (r/'content').glob('*.json')}
h=(r/'index.html').read_text('utf-8')
h=re.sub(r'<script[^>]*>.*?</script>','',h,flags=re.S)
h=re.sub(r'<script[^>]*/?>','',h)
h=re.sub(r'<link[^>]*>','',h)
h=h.replace('</head>','<style>'+(r/'styles.css').read_text('utf-8')+'</style></head>')
bootstrap=r'''(payload) => {
 const {sources,packs}=payload;const urls=Object.create(null);
 function urlFor(name){if(urls[name])return urls[name];if(typeof sources[name]!=='string')throw Error('missing '+name);
 const source=sources[name].replace(/from\s+(['"])\.\/([^'"\n]+)\1/g,(full,quote,next)=>`from '${urlFor(next)}'`).replace(/import\(\s*(['"])\.\/([^'"\n]+)\1\s*\)/g,(full,quote,next)=>`import('${urlFor(next)}')`);
 return urls[name]=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));}
 const local=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,String(v)),removeItem:k=>local.delete(k)}});
 window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG=null;
 window.fetch=request=>{const key=new URL(String(request)).pathname.slice(1);return Promise.resolve(key in packs?new Response(packs[key],{status:200,headers:{'Content-Type':'application/json'}}):new Response('missing',{status:404}));};
 return import(urlFor('app.js')).then(()=>true);
}'''
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path=shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 try:
  page=b.new_page(viewport={'width':390,'height':844})
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(h,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BEM-VINDO',timeout=15000)
  page.locator('button[data-action="begin-zero"]').first.click()
  page.locator('button[data-action="nav"][data-route="ajustes"]:visible').first.click()
  expect(page.locator('#app')).to_contain_text('Resumo dos dados deste dispositivo')
  first={'schemaVersion':1,'sessions':[{'id':'a','lessonId':'l','courseId':'fr-pt-a1','timestamp':100,'total':2,'correct':1,'xp':25,'mode':'lesson'}], 'ownerUid':'UidAa55','writing':{'fr:writing:c2':'Mon argument en français.'}}
  page.locator('#backup-file').set_input_files({'name':'backupA.json','mimeType':'application/json','buffer':__import__('json').dumps(first).encode()})
  expect(page.locator('#confirm-dialog')).to_contain_text('Restaurar backup?')
  page.locator('button[data-action="accept-confirm"]').click()
  if page.locator('button[data-action="begin-zero"]').count():page.locator('button[data-action="begin-zero"]').first.click()
  page.locator('button[data-action="nav"][data-route="ajustes"]:visible').first.click()
  expect(page.locator('#app')).to_contain_text('1 sessões')
  second={**first,'ownerUid':'UidBb55','writing':{'fr:writing:c2':'Autre utilisateur.'}}
  page.locator('#backup-file').set_input_files({'name':'backupB.json','mimeType':'application/json','buffer':__import__('json').dumps(second).encode()})
  assert page.locator('#confirm-dialog').count()==0
  expect(page.locator('#toast')).to_contain_text('outra conta')
  expect(page.locator('#app')).to_contain_text('1 sessões')
  assert not errors,errors
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth+1')
  print('PASS Chromium DOM 390px: settings totals, first account backup accepted, different account backup refused, no UI overflow')
 finally:b.close()
