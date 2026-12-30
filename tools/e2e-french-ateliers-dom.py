"""Chromium DOM e2e with simulated blob modules and content; NOT HTTP CSP/SW validation."""
import json,re,os,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
R=Path(__file__).resolve().parents[1]
sources={p.name:p.read_text(encoding='utf8') for p in R.glob('*.js')}
sources['src/data.js']=sources['src/data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
sources['src/level-milestones.js']=sources['src/level-milestones.js'].replace("new URL('./content/english-milestones.json',import.meta.url)","'https://lessons.example/content/english-milestones.json'")
packs={str(p.relative_to(R)).replace('\\','/'):p.read_text(encoding='utf8') for p in (R/'content').glob('*.json')}
packs['content/english-milestones.json']=(R/'content/english-milestones.json').read_text(encoding='utf8')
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
 sel='button[data-action="'+action+'"]'+''.join('[data-'+k.replace('_','-')+'="'+str(v)+'"]' for k,v in attrs.items())
 page.locator(sel+':visible').first.click(timeout=12000)
with sync_playwright() as p:
 path=os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium')
 browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],**({'executable_path':path} if path else {}))
 try:
  page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=18000)
  click(page,'begin-zero')
  click(page,'nav',route='cursos')
  click(page,'select-course',id='fr-pt-a1')
  click(page,'begin-zero')
  click(page,'nav',route='conversar')
  expect(page.locator('#app')).to_contain_text('Converse em francês',timeout=15000)
  assert page.locator('button[data-action="fr-open"]').count()==62
  page.screenshot(path='/mnt/data/v41_french_catalog_mobile.png',full_page=False)
  click(page,'fr-level',level='C1')
  assert page.locator('button[data-action="fr-open"]').count()==7
  click(page,'fr-level',level='todos')
  click(page,'fr-open',id='premier-contact')
  expect(page.locator('blockquote[lang="fr"]')).to_contain_text('Comment vous appelez-vous')
  page.screenshot(path='/mnt/data/v41_french_conversation_mobile.png',full_page=False)
  assert not page.locator('div.speaking-feedback').count()
  page.locator('#fr-answer').fill('Bonjour, je m’appelle Élise.')
  click(page,'fr-save')
  expect(page.locator('div.speaking-feedback')).to_contain_text('Je m’appelle')
  page.locator('details.speaking-self-check summary').click()
  click(page,'fr-check',index='0')
  assert page.locator('button[data-action="fr-check"][data-index="0"]').get_attribute('aria-checked')=='true'
  click(page,'fr-next')
  expect(page.locator('#app')).to_contain_text('Turno 2 de 3')
  page.locator('#fr-answer').fill('Je viens du Brésil.')
  click(page,'fr-save')
  click(page,'fr-back')
  expect(page.locator('#app')).to_contain_text('2/3 turnos salvos')
  click(page,'nav',route='escrever')
  expect(page.locator('#app')).to_contain_text('Escreva, revise, reescreva')
  assert page.locator('button[data-action="fr-writing-open"]').count()==62
  click(page,'fr-writing-open',id='message-presentation')
  page.locator('#fr-draft').fill('Bonjour, je m’appelle Élise. Je viens du Brésil.')
  click(page,'fr-writing-save',part='draft')
  expect(page.locator('#app')).to_contain_text('2. Reescrita')
  page.locator('#fr-revision').fill('Bonjour ! Je m’appelle Élise. Je viens du Brésil et j’habite en France.')
  click(page,'fr-writing-save',part='revision')
  expect(page.locator('#app')).to_contain_text('Compare as duas versões')
  click(page,'fr-writing-check',index='1')
  page.locator('#fr-reflection').fill('Je vais vérifier les accents.')
  click(page,'fr-writing-save',part='reflection')
  click(page,'fr-writing-back')
  click(page,'fr-writing-open',id='message-presentation')
  assert 'Je viens du Brésil' in page.locator('#fr-draft').input_value()
  assert 'j’habite en France' in page.locator('#fr-revision').input_value()
  assert page.locator('button[data-action="fr-writing-check"][data-index="1"]').get_attribute('aria-checked')=='true'
  click(page,'fr-writing-back')
  with page.expect_download() as dl:
   click(page,'fr-export')
  assert dl.value.suggested_filename=='portfolio-frances-fale-facil.md'
  click(page,'nav',route='cursos')
  click(page,'select-course',id='en-pt-a1')
  click(page,'nav',route='conversar')
  expect(page.locator('#app')).to_contain_text('Conversas para a vida real',timeout=15000)
  click(page,'nav',route='escrever')
  expect(page.locator('#app')).to_contain_text('Escreva. Releia. Reescreva',timeout=15000)
  click(page,'nav',route='cursos')
  click(page,'select-course',id='fr-pt-a1')
  click(page,'nav',route='conversar')
  click(page,'fr-open',id='premier-contact')
  assert 'je m’appelle Élise' in page.locator('#fr-answer').input_value()
  assert not errors, errors
  assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 2'), 'Rolagem horizontal não esperada a 390 px'
  print('PASS Chromium DOM 390px: 60 conversas, 60 escritas, rubricas, backup simulado, inglês intacto, sem overflow')
 finally:browser.close()
