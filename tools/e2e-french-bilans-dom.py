"""Chromium DOM with mocked ES modules and JSON course packs. Not Firebase/HTTP/SW E2E."""
import json,re,os,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
R=Path(__file__).resolve().parents[1]
sources={p.name:p.read_text(encoding='utf8') for p in R.glob('*.js')}
sources['src/data.js']=sources['src/data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
sources['src/francais-bilans.js']=sources['src/francais-bilans.js'].replace("new URL('./content/french-milestones.json',import.meta.url)","'https://lessons.example/content/french-milestones.json'")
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
 browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],executable_path=shutil.which('chromium'))
 try:
  page=browser.new_page(viewport={'width':390,'height':844},accept_downloads=True,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=25000)
  click(page,'begin-zero');click(page,'nav',route='cursos');click(page,'select-course',id='fr-pt-a1')
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=20000)
  click(page,'begin-zero');click(page,'nav',route='praticar')
  expect(page.locator('#app')).to_contain_text('Seis projetos finais em francês',timeout=25000)
  assert page.locator('button[data-action="fr-bilan-open"]').count()==6
  for level in ['A1','A2','B1','B2','C1','C2']:
   click(page,'fr-bilan-open',level=level)
   assert page.locator('.reading-passage[lang="fr"] p').count()>=3
   assert page.locator('button[data-action="fr-bilan-choice"]').count()==28
   assert page.locator('button[data-action="fr-bilan-grade"]').is_disabled()
   assert page.locator('details.milestone-transcript').count()==0
   assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 2'),level
   click(page,'fr-bilan-back')
  click(page,'fr-bilan-open',level='C2')
  text=page.locator('main').inner_text()
  assert text.index('1 · Leia tudo antes de responder')<text.index('2 · Escute e interprete')<text.index('3 · Escreva')
  page.screenshot(path='/mnt/data/v45_avaliacao_frances_c2_mobile.png',full_page=False)
  # correct key C2 for whole run
  data=json.loads(packs['content/french-milestones.json']);item=data[-1]
  keys=[q['correctIndex'] for q in item['reading']+item['listening']]
  for i,key in enumerate(keys):click(page,'fr-bilan-choice',index=str(i),choice=str(key))
  assert not page.locator('button[data-action="fr-bilan-grade"]').is_disabled()
  click(page,'fr-bilan-grade')
  expect(page.locator('main')).to_contain_text('7/7 questões corretas')
  assert page.locator('details.milestone-transcript').count()==1
  assert page.locator('p.reading-feedback').count()==7
  # Persist and export writing + oral
  page.locator('#fr-bilan-writing').fill('Je soutiens une approche nuancée de l’évaluation publique. Elle doit distinguer les données de leur interprétation et rendre explicites les limites des indicateurs.')
  page.locator('#fr-bilan-oral').fill('Bonjour. Je voudrais expliquer pourquoi les chiffres ne peuvent pas remplacer entièrement notre jugement.')
  page.locator('input.fr-bilan-check-item').first.check()
  click(page,'fr-bilan-save')
  click(page,'fr-bilan-back')
  click(page,'fr-bilan-open',level='C2')
  assert 'Je soutiens une approche' in page.locator('#fr-bilan-writing').input_value()
  assert 'les chiffres' in page.locator('#fr-bilan-oral').input_value()
  assert page.locator('input.fr-bilan-check-item').first.is_checked()
  click(page,'fr-bilan-back')
  with page.expect_download() as downloading:click(page,'fr-bilan-export')
  assert downloading.value.suggested_filename=='fale-facil-portfolio-frances.md'
  click(page,'fr-bilan-open',level='C2')
  click(page,'fr-bilan-retry')
  assert page.locator('button[data-action="fr-bilan-grade"]').is_disabled()
  assert 'Je soutiens une approche' in page.locator('#fr-bilan-writing').input_value()
  click(page,'fr-bilan-back')
  # Switch to English, ensuring no French assessments leak into its catalog
  click(page,'nav',route='cursos');click(page,'select-course',id='en-pt-a1');click(page,'nav',route='praticar')
  expect(page.locator('#app')).to_contain_text('PROJETOS FINAIS',timeout=20000)
  assert page.locator('button[data-action="fr-bilan-open"]').count()==0
  assert not errors,errors
  print('PASS Chromium DOM 390px: 6 avaliações francesas, conteúdo antes de questões, 7/7 score, histórico, produção/portfólio, retry, isolamento inglês, sem overflow')
 finally:browser.close()
