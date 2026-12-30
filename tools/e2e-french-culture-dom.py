"""Chromium DOM simulation (ESM modules mocked); NOT HTTP/Firebase E2E."""
import re,shutil,os
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
R=Path(__file__).resolve().parents[1]
sources={p.name:p.read_text(encoding='utf8') for p in R.glob('*.js')}
sources['src/data.js']=sources['src/data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
sources['src/level-milestones.js']=sources['src/level-milestones.js'].replace("new URL('./content/english-milestones.json',import.meta.url)","'https://lessons.example/content/english-milestones.json'")
packs={str(p.relative_to(R)).replace('\\','/'):p.read_text(encoding='utf8') for p in (R/'content').glob('*.json')}
html=(R/'index.html').read_text(encoding='utf8')
html=re.sub(r'<script[^>]*>.*?</script>','',html,flags=re.S)
html=re.sub(r'<script[^>]*/?>','',html)
html=re.sub(r'<link[^>]*>','',html)
html=html.replace('</head>','<style>'+(R/'styles.css').read_text(encoding='utf8')+'</style></head>')
bootstrap=r'''(payload) => {
 const {sources,packs}=payload; const urls=Object.create(null);
 function urlFor(name){if(urls[name])return urls[name];if(typeof sources[name]!=='string')throw Error('Missing module '+name);
 const source=sources[name].replace(/from\s+(['"])\.\/([^'"\n]+)\1/g,(all,q,next)=>`from '${urlFor(next)}'`)
  .replace(/import\(\s*(['"])\.\/([^'"\n]+)\1\s*\)/g,(all,q,next)=>`import('${urlFor(next)}')`);
 return urls[name]=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));}
 const local=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>local.get(k)||null,setItem:(k,v)=>local.set(k,String(v)),removeItem:k=>local.delete(k)}});
 window.UAIBRAIN_FIREBASE_CONFIG=null;
 window.fetch=req=>{const key=new URL(String(req)).pathname.slice(1);return Promise.resolve(key in packs?new Response(packs[key],{status:200,headers:{'Content-Type':'application/json'}}):new Response('missing',{status:404}));};
 return import(urlFor('src/app.js')).then(()=>true);
}'''
def click(page,action,**attrs):
 sel='button[data-action="'+action+'"]'+''.join('[data-'+k.replace('_','-')+'="'+str(v)+'"]' for k,v in attrs.items())
 page.locator(sel+':visible').first.click(timeout=17000)
with sync_playwright() as p:
 path=os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium')
 browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],**({'executable_path':path} if path else {}))
 try:
  page=browser.new_page(viewport={'width':390,'height':844},accept_downloads=True,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded');page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=20000)
  click(page,'begin-zero');click(page,'nav',route='cursos');click(page,'select-course',id='fr-pt-a1')
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=15000)
  click(page,'begin-zero')
  assert page.locator('button[data-route="cultura"]:visible').count()>=1
  # Pedagogical link for the first unlinked French lesson A1.
  page.locator('#unit-a1-u6 summary').click()
  click(page,'read-theory',id='a1-temps')
  expect(page.locator('aside[aria-label="Oficina de léxico ou cultura relacionada"]')).to_contain_text('A previsão e o que vestir')
  expect(page.locator('aside[aria-label="Oficinas de gramática relacionadas"]')).to_contain_text('Il fait beau, il pleut')
  essay='Il fait beau aujourd’hui, mais demain il va pleuvoir. Je prends mon manteau.'
  page.locator('#essay-draft').fill(essay);page.locator('.essay-rubric').first.check()
  click(page,'lesson-culture-open',id='meteo-quotidienne')
  expect(page.locator('.culture-detail')).to_contain_text('A previsão e o que vestir',timeout=20000)
  first=page.locator('.culture-detail').inner_text()
  assert first.index('1. Leia antes de responder')<first.index('2. Agora responda')<first.index('3. Escreva e revise')
  assert page.locator('.culture-glossary dt').count()==3
  assert page.locator('button[data-action="culture-grade"]').is_disabled()
  # Unsaved free writing is preserved when a multiple-choice selection rerenders.
  answer='Aujourd’hui, il y a du vent. Demain, il fera froid. Je conseille de prendre un manteau et un parapluie.'
  page.locator('#culture-production-text').fill(answer)
  for i,j in enumerate([1,2,0]):click(page,'culture-choice',index=str(i),choice=str(j))
  assert page.locator('#culture-production-text').input_value()==answer
  click(page,'culture-grade')
  expect(page.locator('.grammar-score')).to_contain_text('3/3 réponses') if False else expect(page.locator('.grammar-score')).to_contain_text('3/3 respostas corretas')
  page.screenshot(path='/mnt/data/v51_lexico_frances_mobile.png',full_page=True)
  click(page,'culture-save')
  with page.expect_download() as d:click(page,'culture-export')
  assert d.value.suggested_filename=='frances-cultura-meteo-quotidienne.md'
  click(page,'culture-return-lesson')
  expect(page.locator('.study-page')).to_contain_text('Il fait beau')
  assert page.locator('#essay-draft').input_value()==essay
  assert page.locator('.essay-rubric').first.is_checked()
  click(page,'close-theory')
  # All 64 cards (including higher levels) and persistence after navigation.
  click(page,'nav',route='cultura')
  expect(page.locator('#app')).to_contain_text('Palavras em contexto. Sentido de verdade.',timeout=17000)
  assert page.locator('button[data-action="culture-open"]').count()==64
  click(page,'culture-level',level='C2')
  assert page.locator('button[data-action="culture-open"]').count()==3
  click(page,'culture-open',id='nuances-lexicales')
  for key in ('1','3','2'):page.keyboard.press(key)
  page.keyboard.press('Enter')
  expect(page.locator('.grammar-score')).to_contain_text('3/3 respostas corretas')
  page.locator('#culture-production-text').fill('Les résultats suggèrent un progrès, sans pour autant le démontrer. Nous devrons vérifier les données.')
  click(page,'culture-save')
  click(page,'culture-back');click(page,'culture-open',id='nuances-lexicales')
  assert 'Les résultats suggèrent un progrès' in page.locator('#culture-production-text').input_value()
  assert page.locator('.reading-feedback').count()==3
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
  click(page,'culture-back')
  click(page,'nav',route='cursos');click(page,'select-course',id='en-pt-a1')
  if page.locator('button[data-action="begin-zero"]').count():click(page,'begin-zero')
  assert page.locator('button[data-route="cultura"]:visible').count()==0
  click(page,'nav',route='aprender')
  page.locator('#unit-u2 summary').click();click(page,'read-theory',id='tobe')
  assert page.locator('aside[aria-label="Oficina de léxico ou cultura relacionada"]').count()==0
  assert not errors, errors
  print('PASS Chromium 390px: 64 módulos, leitura antes da pergunta, correção, rascunho, exportação, retorno à lição, persistência A1/C2, inglês isolado, sem overflow.')
 finally: browser.close()
