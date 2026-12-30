"""Run actual Chromium DOM interactions with mocked ESM packs. NOT Firebase/HTTP/PWA integration."""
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
  page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded');page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=20000)
  click(page,'begin-zero');click(page,'nav',route='cursos');click(page,'select-course',id='fr-pt-a1')
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=15000)
  click(page,'begin-zero')
  page.locator('#unit-a1-u2 summary').click()
  click(page,'read-theory',id='a1-etre')
  expect(page.locator('.french-lesson-grammar')).to_contain_text('Être e a apresentação',timeout=15000)
  assert page.locator('button[data-action="lesson-grammar-open"]').count()==1
  # Fill without pressing Save; navigating to the optional workshop preserves both data fields.
  essay='Je suis étudiante à Lille. Mon ami est professeur et nous sommes contents de travailler ensemble.'
  page.locator('#essay-draft').fill(essay)
  page.locator('.essay-rubric').first.check()
  page.screenshot(path='/mnt/data/v49_theory_grammar_mobile.png',full_page=True)
  click(page,'lesson-grammar-open',id='etre-identite')
  expect(page.locator('.grammar-detail')).to_contain_text('Être e a apresentação',timeout=20000)
  expect(page.locator('.grammar-detail')).to_contain_text('Voltar à lição')
  assert page.locator('button[data-action="grammar-grade"]').is_disabled()
  for i,c in enumerate((0,1,2)):click(page,'grammar-choice',index=str(i),choice=str(c))
  click(page,'grammar-grade')
  expect(page.locator('.grammar-score')).to_contain_text('3 de 3 respostas corretas')
  click(page,'grammar-return-lesson')
  expect(page.locator('.study-page')).to_contain_text('Être e a apresentação',timeout=16000)
  assert page.locator('#essay-draft').input_value()==essay
  assert page.locator('.essay-rubric').first.is_checked()
  expect(page.locator('.french-lesson-grammar')).to_contain_text('Questões já verificadas')
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
  click(page,'close-theory')
  page.locator('#unit-a1-u2 summary').click()
  click(page,'read-theory',id='a1-avoir')
  expect(page.locator('.french-lesson-grammar')).to_contain_text('Avoir: idade, posse e sensações')
  click(page,'close-theory')
  page.locator('#unit-a1-u6 summary').click()
  click(page,'read-theory',id='a1-temps')
  expect(page.locator('.french-lesson-grammar')).to_contain_text('Il fait beau, il pleut')
  click(page,'close-theory')
  click(page,'nav',route='cursos');click(page,'select-course',id='en-pt-a1')
  click(page,'nav',route='aprender')
  page.locator('#unit-u2 summary').click()
  click(page,'read-theory',id='tobe')
  assert page.locator('.french-lesson-grammar').count()==0
  assert not errors,errors
  print('PASS Chromium 390px: link A1, retorno, preservação de rascunho e rubrica, avaliação, ponte avoir, lacuna explícita, inglês isolado, sem overflow.')
 finally:browser.close()
