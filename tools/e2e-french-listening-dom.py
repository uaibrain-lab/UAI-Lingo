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
  page=browser.new_page(viewport={'width':390,'height':844},accept_downloads=True,reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=18000)
  click(page,'begin-zero')
  click(page,'nav',route='cursos')
  click(page,'select-course',id='fr-pt-a1')
  click(page,'begin-zero')
  click(page,'nav',route='acervo')
  expect(page.locator('#app')).to_contain_text('Ouça com atenção',timeout=20000)
  assert page.locator('[data-action="fr-listen-open"]').count()==24
  assert page.locator('[data-action="fr-sound-open"]').count()==36
  click(page,'fr-listen-open',id='tv5-angele-balance')
  expect(page.locator('#app')).to_contain_text('Imperativo e linguagem de posicionamento')
  expect(page.locator('#app')).to_contain_text('Contraste:')
  assert page.locator('a[href="https://apprendre.tv5monde.com/fr/exercice/6191"]').count()==1
  click(page,'fr-listen-back')
  assert page.locator('.mobile-nav [data-route="acervo"]').count()==1
  click(page,'fr-library-level',level='C2')
  assert page.locator('[data-action="fr-listen-open"]').count()==2
  assert page.locator('[data-action="fr-sound-open"]').count()==4
  click(page,'fr-library-level',level='C1')
  assert page.locator('[data-action="fr-listen-open"]').count()==2
  click(page,'fr-listen-open',id='tv5-rdc-perspectives')
  expect(page.locator('#app')).to_contain_text('sem reclassificar a fonte')
  page.locator('#fr-listening-notes').fill('Synthèse avec prudence.')
  page.locator('#fr-listening-hypothesis').fill('Première impression.')
  page.locator('#fr-listening-evidence').fill('Une affirmation identifiée dans l’entretien.')
  page.locator('#fr-listening-limits').fill('La source seule ne suffit pas.')
  click(page,'fr-listen-save')
  click(page,'fr-listen-back')
  click(page,'fr-listen-open',id='tv5-rdc-perspectives')
  assert 'Première impression' in page.locator('#fr-listening-hypothesis').input_value()
  assert 'affirmation identifiée' in page.locator('#fr-listening-evidence').input_value()
  assert 'ne suffit pas' in page.locator('#fr-listening-limits').input_value()
  with page.expect_download() as d:
   click(page,'fr-listen-export')
  assert d.value.suggested_filename=='diario-escuta-frances-fale-facil.md'

  click(page,'fr-listen-back')
  click(page,'fr-library-level',level='todos')
  click(page,'fr-library-media',kind='musica')
  assert page.locator('[data-action="fr-listen-open"]').count()==9
  click(page,'fr-library-level',level='B1')
  assert page.locator('[data-action="fr-listen-open"]').count()>=2
  click(page,'fr-listen-open',id='tv5-pendant-24h')
  expect(page.locator('#app')).to_contain_text('Ponto de vista e marcas de contraste')
  assert page.locator('a[href="https://apprendre.tv5monde.com/fr/exercices/b1-intermediaire/grand-corps-malade-suzane-pendant-24h"]').count()==1
  page.locator('#fr-listening-notes').fill('J’ai distingué la perspective sonore des images.')
  click(page,'fr-listen-save')
  click(page,'fr-listen-back')
  click(page,'fr-library-media',kind='video')
  assert page.locator('[data-action="fr-listen-open"]').count()==2
  click(page,'fr-library-level',level='C2')
  assert page.locator('[data-action="fr-listen-open"]').count()==2
  click(page,'fr-listen-open',id='tv5-ecologie-origines')
  expect(page.locator('#app')).to_contain_text('fonte: B2')
  expect(page.locator('#app')).to_contain_text('Narrativa histórica, modalização e contra-argumento')
  page.locator('#fr-listening-notes').fill('Analyse historique avec nuance.')
  page.locator('#fr-listening-hypothesis').fill('Une chronologie interprétative.')
  click(page,'fr-listen-save')
  click(page,'fr-listen-back')
  click(page,'fr-library-media',kind='todos')
  click(page,'fr-library-level',level='todos')
  click(page,'fr-listen-open',id='tv5-luxembourg')
  expect(page.locator('#app')).to_contain_text('Línguas em Luxemburgo')
  assert page.locator('a[href="https://apprendre.tv5monde.com/fr/exercice/17202"]').get_attribute('rel')=='noopener noreferrer'
  page.locator('#fr-listening-notes').fill('Plusieurs langues sont utilisées au Luxembourg.')
  click(page,'fr-listen-save')
  click(page,'fr-listen-done')
  expect(page.locator('#app')).to_contain_text('Revisão registrada neste dispositivo')
  click(page,'fr-listen-back')
  expect(page.locator('#app')).to_contain_text('✓ Revisada')
  click(page,'fr-sound-open',id='u-ou')
  expect(page.locator('#app')).to_contain_text('Vogais /y/ e /u/')
  assert page.locator('fieldset.reading-question').count()==1
  click(page,'fr-sound-choice',choice='0')
  click(page,'fr-sound-grade')
  expect(page.locator('#app')).to_contain_text('Resposta correta')
  click(page,'fr-sound-back')
  click(page,'nav',route='cursos')
  click(page,'select-course',id='en-pt-a1')
  page.set_viewport_size({'width':1280,'height':800})
  if page.locator('button[data-action="begin-zero"]').count():click(page,'begin-zero')
  click(page,'nav',route='acervo')
  expect(page.locator('#app')).to_contain_text('obras livres e links externos',timeout=15000)
  click(page,'nav',route='cursos')
  click(page,'select-course',id='fr-pt-a1')
  page.set_viewport_size({'width':390,'height':844})
  if page.locator('button[data-action="begin-zero"]').count():click(page,'begin-zero')
  click(page,'nav',route='acervo')
  click(page,'fr-listen-open',id='tv5-luxembourg')
  assert 'Plusieurs langues' in page.locator('#fr-listening-notes').input_value()
  click(page,'fr-listen-back')
  click(page,'fr-sound-open',id='u-ou')
  expect(page.locator('#app')).to_contain_text('Resposta correta')
  assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
  assert not errors,errors
  print('PASS Chromium DOM francês 390px: acervo 24/36, filtros de tipo/nível, link seguro, salvamento, resposta, troca de idiomas, sem overflow.')
 finally:
  browser.close()
