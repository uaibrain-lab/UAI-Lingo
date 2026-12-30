"""Chromium DOM with mocked ES modules and JSON course packs. Not Firebase/HTTP/SW E2E."""
import json,re,os,shutil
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
 page.locator(sel+':visible').first.click(timeout=14000)
with sync_playwright() as p:
 path=os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium')
 browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],**({'executable_path':path} if path else {}))
 try:
  page=browser.new_page(viewport={'width':390,'height':844},accept_downloads=True,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=20000)
  click(page,'begin-zero')
  click(page,'nav',route='cursos');click(page,'select-course',id='fr-pt-a1')
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=15000)
  click(page,'begin-zero')
  click(page,'nav',route='gramatica')
  expect(page.locator('#app')).to_contain_text('Entenda a regra. Use em contexto.',timeout=20000)
  assert page.locator('button[data-action="grammar-open"]').count()==93
  click(page,'grammar-level',level='B2')
  assert page.locator('button[data-action="grammar-open"]').count()==13
  click(page,'grammar-open',id='subjonctif-necessite')
  text=page.locator('#app').inner_text()
  assert text.index('1. Entenda a ideia')<text.index('2. Pratique o que aprendeu')<text.index('3. Faça sozinho')
  assert page.locator('.grammar-examples [lang="fr"]').count()==2
  page.screenshot(path='/mnt/data/v42_gramatica_mobile.png',full_page=True)
  assert page.locator('button[data-action="grammar-grade"]').is_disabled()
  click(page,'grammar-choice',index='0',choice='1')
  click(page,'grammar-choice',index='1',choice='3')
  click(page,'grammar-choice',index='2',choice='0')
  assert not page.locator('button[data-action="grammar-grade"]').is_disabled()
  click(page,'grammar-grade')
  expect(page.locator('#app')).to_contain_text('3 de 3 respostas corretas')
  assert page.locator('p.reading-feedback').count()==3
  page.locator('#grammar-production-text').fill('Il faut que nous soyons attentifs. Bien qu’il soit tard, nous continuons le travail.')
  click(page,'grammar-save')
  click(page,'grammar-back')
  click(page,'grammar-open',id='subjonctif-necessite')
  assert 'nous soyons attentifs' in page.locator('#grammar-production-text').input_value()
  expect(page.locator('#app')).to_contain_text('3 de 3 respostas corretas')
  with page.expect_download() as d:click(page,'grammar-export')
  assert d.value.suggested_filename=='gramatica-subjonctif-necessite.md'
  click(page,'grammar-retry')
  assert page.locator('button[data-action="grammar-grade"]').is_disabled()
  click(page,'grammar-back')
  # Filtro de revisão identifica somente questões incorretas verificadas.
  click(page,'grammar-open',id='subjonctif-necessite')
  click(page,'grammar-choice',index='0',choice='0')
  click(page,'grammar-choice',index='1',choice='3')
  click(page,'grammar-choice',index='2',choice='0')
  click(page,'grammar-grade')
  click(page,'grammar-back')
  click(page,'grammar-mistakes')
  assert page.locator('button[data-action="grammar-open"]').count()==1
  expect(page.locator('.grammar-tile-state')).to_contain_text('1 para revisar')
  click(page,'grammar-mistakes')
  # Nova trilha A1: questão autoral, feedback e retomada de produção salva.
  click(page,'grammar-level',level='A1')
  assert page.locator('button[data-action="grammar-open"]').count()==12
  click(page,'grammar-open',id='fondations-possessifs')
  assert 'Possessivos no diálogo' in page.locator('#app').inner_text()
  detail=page.locator('#app').inner_text()
  assert detail.index('1. Entenda a ideia')<detail.index('2. Pratique o que aprendeu')
  click(page,'grammar-choice',index='0',choice='1')
  click(page,'grammar-choice',index='1',choice='3')
  click(page,'grammar-choice',index='2',choice='0')
  click(page,'grammar-grade')
  expect(page.locator('#app')).to_contain_text('3 de 3 respostas corretas')
  page.locator('#grammar-production-text').fill('Mon amie arrive demain. Ma maison est grande et mes livres sont nouveaux.')
  click(page,'grammar-save')
  click(page,'grammar-back')
  click(page,'grammar-open',id='fondations-possessifs')
  assert 'Mon amie arrive demain.' in page.locator('#grammar-production-text').input_value()
  click(page,'grammar-back')
  # Conteúdo avançado: filtro, gabarito completo, autorrevisão, persistência e exportação.
  click(page,'grammar-level',level='C1')
  assert page.locator('button[data-action="grammar-open"]').count()==13
  click(page,'grammar-open',id='articles-interpretacao')
  assert page.locator('details.grammar-review li').count()==3
  page.screenshot(path='/mnt/data/v43_frances_c1_mobile.png',full_page=False)
  assert page.locator('button[data-action="grammar-grade"]').is_disabled()
  for i in range(3):click(page,'grammar-choice',index=str(i),choice=str(i))
  click(page,'grammar-grade')
  expect(page.locator('#app')).to_contain_text('3 de 3 respostas corretas')
  page.locator('#grammar-production-text').fill('Je propose une mesure. La mesure bénéficiera aux bibliothèques. Cette décision pourrait améliorer les services.')
  click(page,'grammar-save')
  click(page,'grammar-back')
  click(page,'grammar-open',id='articles-interpretacao')
  assert 'Je propose une mesure' in page.locator('#grammar-production-text').input_value()
  with page.expect_download() as d:click(page,'grammar-export')
  assert d.value.suggested_filename=='gramatica-articles-interpretacao.md'
  click(page,'grammar-back')
  click(page,'grammar-level',level='C2')
  assert page.locator('button[data-action="grammar-open"]').count()==18
  click(page,'grammar-open',id='concession-graduada')
  assert page.locator('details.grammar-review li').count()==3
  assert page.locator('#grammar-production-text').get_attribute('lang')=='fr'
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
  click(page,'grammar-back')
  # Oficina inédita C2: conteúdo autoral, correção, portfólio e isolamento de progresso.
  click(page,'grammar-open',id='perfectionnement-cause-synthese')
  assert page.locator('.grammar-examples [lang="fr"]').count()==2
  assert page.locator('details.grammar-review li').count()==3
  assert 'Causa, consequência e prova' in page.locator('h1').all_inner_texts()[-1]
  page.screenshot(path='/mnt/data/v44_frances_perfectionnement_mobile.png',full_page=False)
  for i,answer in enumerate([1,2,3]):click(page,'grammar-choice',index=str(i),choice=str(answer))
  click(page,'grammar-grade')
  expect(page.locator('#app')).to_contain_text('3 de 3 respostas corretas')
  page.locator('#grammar-production-text').fill('Les résultats montrent une association. Nous ne connaissons pas encore la cause. Une étude contrôlée pourrait apporter des éléments complémentaires.')
  click(page,'grammar-save')
  click(page,'grammar-back')
  click(page,'grammar-open',id='perfectionnement-cause-synthese')
  assert 'Nous ne connaissons pas encore la cause' in page.locator('#grammar-production-text').input_value()
  with page.expect_download() as d:click(page,'grammar-export')
  assert d.value.suggested_filename=='gramatica-perfectionnement-cause-synthese.md'
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
  click(page,'grammar-back')
  # Oficina inédita C2: concordância, correção, rubrica e persistência.
  click(page,'grammar-open',id='precision-accord-participe')
  assert 'Acordo do particípio' in page.locator('#app').inner_text()
  assert page.locator('details.grammar-review li').count()==3
  for i,c in enumerate([1,2,3]):click(page,'grammar-choice',index=str(i),choice=str(c))
  click(page,'grammar-grade')
  expect(page.locator('#app')).to_contain_text('3 de 3 respostas corretas')
  page.locator('#grammar-production-text').fill('Les lettres que nous avons écrites montrent une autre solution. Nous avons pris une décision argumentée.')
  click(page,'grammar-save')
  click(page,'grammar-back')
  click(page,'grammar-open',id='precision-accord-participe')
  assert 'nous avons écrites' in page.locator('#grammar-production-text').input_value()
  with page.expect_download() as d:click(page,'grammar-export')
  assert d.value.suggested_filename=='gramatica-precision-accord-participe.md'
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
  click(page,'grammar-back')
  click(page,'nav',route='cursos');click(page,'select-course',id='en-pt-a1')
  if page.locator('button[data-action="begin-zero"]').count():click(page,'begin-zero')
  assert page.locator('button[data-route="gramatica"]:visible').count()==0
  click(page,'nav',route='conversar')
  expect(page.locator('#app')).to_contain_text('Conversas para a vida real',timeout=20000)
  click(page,'nav',route='cursos');click(page,'select-course',id='fr-pt-a1')
  if page.locator('button[data-action="begin-zero"]').count():click(page,'begin-zero')
  click(page,'nav',route='gramatica')
  click(page,'grammar-level',level='B2')
  click(page,'grammar-open',id='subjonctif-necessite')
  assert 'nous soyons attentifs' in page.locator('#grammar-production-text').input_value()
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
  assert not errors,errors
  print('PASS Chromium DOM 390px: 93 oficinas, filtro de erros e nova C2, B2, teoria antes de questão, correção, escrita/backup, export, revisão, isolamento inglês/francês e sem overflow.')
 finally:browser.close()
