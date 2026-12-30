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
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=15000)
  click(page,'begin-zero')
  click(page,'nav',route='inicio')
  click(page,'nav',route='acervo')
  expect(page.locator('#app')).to_contain_text('Acervo de estudo',timeout=15000)
  assert page.locator('button[data-action="archive-open"]').count()==40
  click(page,'archive-open',id='alice-bank')
  expect(page.locator('#app')).to_contain_text('Alice’s Adventures')
  assert page.locator('blockquote.archive-excerpt[lang="en"]').count()==1
  assert page.locator('button[data-action="archive-grade"]').is_disabled()
  click(page,'archive-choice',index=0,choice=0)
  click(page,'archive-choice',index=1,choice=1)
  click(page,'archive-grade')
  expect(page.locator('#app')).to_contain_text('2 de 2 questões')
  page.locator('#archive-notes').fill('I identified boredom in the opening scene.')
  click(page,'archive-save')
  click(page,'archive-mark')
  assert 'I identified boredom' in page.locator('#archive-notes').input_value()
  click(page,'archive-back')
  expect(page.locator('#app')).to_contain_text('✓ Consultado')
  click(page,'archive-open',id='alice-bank')
  assert 'I identified boredom' in page.locator('#archive-notes').input_value()
  expect(page.locator('#app')).to_contain_text('2 de 2 questões')
  click(page,'archive-retry')
  assert page.locator('button[data-action="archive-grade"]').is_disabled()
  click(page,'archive-back')
  click(page,'archive-kind',kind='film')
  assert page.locator('button[data-action="archive-open"]').count()==3
  click(page,'archive-open',id='loc-market')
  expect(page.locator('#app')).to_contain_text('Filme mudo')
  assert page.locator('.archive-external').get_attribute('target')=='_blank'
  assert page.locator('.archive-external').get_attribute('rel')=='noopener noreferrer'
  click(page,'archive-back')
  click(page,'archive-kind',kind='spoken')
  assert page.locator('button[data-action="archive-open"]').count()==27
  click(page,'archive-open',id='nasa-crew-seven')
  expect(page.locator('#app')).to_contain_text('Gravação real, com transcrição conferida')
  assert page.locator('.archive-external').get_attribute('href').startswith('https://www.nasa.gov/podcasts/')
  page.locator('#archive-before').fill('I expect an international crew.')
  page.locator('#archive-evidence').fill('Four agencies are mentioned.')
  page.locator('#archive-summary').fill('This is an international mission to the ISS.')
  click(page,'archive-choice',index=0,choice=1)
  # First answer may be wrong; it still must persist drafts during rerender.
  assert 'international crew' in page.locator('#archive-before').input_value()
  assert 'Four agencies' in page.locator('#archive-evidence').input_value()
  for i in range(1,4):click(page,'archive-choice',index=i,choice=0)
  click(page,'archive-grade')
  expect(page.locator('#app')).to_contain_text('4 questões')
  click(page,'archive-save')
  click(page,'archive-back')
  click(page,'archive-open',id='nasa-crew-seven')
  assert 'international crew' in page.locator('#archive-before').input_value()
  assert 'This is an international' in page.locator('#archive-summary').input_value()
  click(page,'archive-back')
  click(page,'archive-region',region='Austrália')
  assert page.locator('button[data-action="archive-open"]').count()==2
  click(page,'archive-open',id='abc-friends')
  assert page.locator('fieldset.reading-question').count()==4
  assert page.locator('.archive-external').get_attribute('href').startswith('https://www.abc.net.au/')
  page.locator('#archive-before').fill('I expect Australian greetings')
  click(page,'archive-choice',index=0,choice=2)
  assert 'Australian greetings' in page.locator('#archive-before').input_value()
  for i in range(1,4):click(page,'archive-choice',index=i,choice=(2+i)%4)
  click(page,'archive-grade')
  click(page,'archive-save')
  click(page,'archive-back')
  click(page,'archive-open',id='abc-friends')
  assert 'Australian greetings' in page.locator('#archive-before').input_value()
  # C1: respostas, reflexão livre, histórico e nova tentativa só para as questões erradas.
  click(page,'archive-back')
  click(page,'archive-level',level='C1')
  click(page,'archive-region',region='todos')
  click(page,'archive-open',id='bc-project-meeting')
  assert page.locator('fieldset.reading-question').count()==4
  assert page.locator('#archive-claim').count()==1
  page.locator('#archive-claim').fill('The meeting seeks agreement about responsibilities.')
  page.locator('#archive-limits').fill('John has not yet secured a reduction of targets.')
  page.locator('#archive-transfer').fill('A comparable project would benefit from backup owners.')
  for i in range(4):
   click(page,'archive-choice',index=i,choice=i if i else 1)
  click(page,'archive-grade')
  expect(page.locator('#app')).to_contain_text('3 de 4 questões corretas')
  assert page.locator('button[data-action="archive-retry-errors"]').count()==1
  assert 'meeting seeks agreement' in page.locator('#archive-claim').input_value()
  click(page,'archive-retry-errors')
  assert page.locator('fieldset.reading-question').count()==1
  assert page.locator('button[data-action="archive-grade"]').is_disabled()
  click(page,'archive-choice',index=0,choice=0)
  click(page,'archive-grade')
  expect(page.locator('#app')).to_contain_text('1 de 1 questão correta')
  click(page,'archive-back')
  click(page,'archive-open',id='bc-project-meeting')
  assert 'meeting seeks agreement' in page.locator('#archive-claim').input_value()
  page.locator('details.archive-history summary').click()
  expect(page.locator('details.archive-history')).to_contain_text('3/4')
  expect(page.locator('details.archive-history')).to_contain_text('1/1')
  with page.expect_download(timeout=10000) as download_event:
   click(page,'archive-export')
  exported=download_event.value
  assert exported.suggested_filename=='fale-facil-escuta-bc-project-meeting.md'

  # v35: distinguir fala espontânea, entrevista guiada e depoimento preparado.
  click(page,'archive-back')
  click(page,'archive-level',level='todos')
  click(page,'archive-kind',kind='spoken')
  click(page,'archive-mode',mode='street-interviews')
  assert page.locator('button[data-action="archive-open"]').count()==1
  click(page,'archive-open',id='abc-sydney-voxpop')
  expect(page.locator('.archive-provenance')).to_contain_text('Entrevistas de rua')
  expect(page.locator('.archive-provenance')).to_contain_text('4:17')
  expect(page.locator('.archive-provenance')).to_contain_text('1961')
  assert page.locator('#archive-claim').count()==1
  assert page.locator('.archive-rubric-item').count()==4
  page.locator('#archive-claim').fill('People disagree about accents and status.')
  page.locator('#archive-limits').fill('A limited sample of street interviews does not prove a general rule.')
  click(page,'archive-rubric',criterion='idea',stage=2)
  click(page,'archive-rubric',criterion='evidence',stage=1)
  assert page.locator('button[data-criterion="idea"][data-stage="2"]').get_attribute('aria-pressed')=='true'
  assert 'People disagree' in page.locator('#archive-claim').input_value()
  click(page,'archive-back')
  click(page,'archive-open',id='abc-sydney-voxpop')
  assert page.locator('button[data-criterion="idea"][data-stage="2"]').get_attribute('aria-pressed')=='true'
  assert 'limited sample' in page.locator('#archive-limits').input_value()
  with page.expect_download(timeout=10000) as download_event:
   click(page,'archive-export')
  assert download_event.value.suggested_filename=='fale-facil-escuta-abc-sydney-voxpop.md'
  click(page,'archive-back')
  click(page,'archive-mode',mode='guided-interview')
  assert page.locator('button[data-action="archive-open"]').count()==4
  click(page,'archive-open',id='abc-perth-student-interview')
  expect(page.locator('.archive-content-note')).to_contain_text('Tema sensível')
  click(page,'archive-back')
  click(page,'archive-mode',mode='prepared-story')
  assert page.locator('button[data-action="archive-open"]').count()==3
  click(page,'archive-open',id='abc-townsville-bilingual')
  assert page.locator('#archive-claim').count()==1
  assert page.locator('.archive-rubric-item').count()==4
  assert page.locator('#archive-evidence').count()==1
  # v36: áudio de 4 regiões/contextos, duração honesta e agenda local voluntária.
  click(page,'archive-back')
  click(page,'archive-mode',mode='todos')
  assert page.locator('button[data-action="archive-open"]').count()==27
  click(page,'archive-open',id='bc-global-english-voices')
  expect(page.locator('.archive-provenance')).to_contain_text('não informada')
  expect(page.locator('.archive-provenance')).to_contain_text('Malásia')
  assert page.locator('fieldset.reading-question').count()==4
  assert page.locator('button[data-action="archive-relisten-start"]').count()==1
  click(page,'archive-relisten-start')
  expect(page.locator('.archive-review-plan')).to_contain_text('Próxima reescuta')
  page.locator('#archive-summary').fill('Global English has different local experiences.')
  click(page,'archive-back')
  click(page,'archive-open',id='bc-global-english-voices')
  assert 'Global English has different' in page.locator('#archive-summary').input_value()
  assert page.locator('button[data-action="archive-relisten-done"]').count()==1
  with page.expect_download(timeout=10000) as download_event:
   click(page,'archive-export')
  assert download_event.value.suggested_filename=='fale-facil-escuta-bc-global-english-voices.md'
  click(page,'archive-back')
  click(page,'archive-due-only')
  assert page.locator('button[data-action="archive-open"]').count()==0
  # Apenas no navegador de teste: avançar o relógio local em 24 horas.
  page.evaluate('window.__dateNowV36 = Date.now; Date.now = () => window.__dateNowV36() + 86_500_000')
  click(page,'archive-due-only')
  click(page,'archive-due-only')
  assert page.locator('button[data-action="archive-open"]').count()==1
  click(page,'archive-open',id='bc-global-english-voices')
  expect(page.locator('.archive-review-plan')).to_contain_text('Reescuta pendente')
  click(page,'archive-relisten-done')
  expect(page.locator('.archive-review-plan')).to_contain_text('Próxima reescuta')
  click(page,'archive-relisten-cancel')
  expect(page.locator('.archive-review-plan')).to_contain_text('Sem revisão programada')
  page.evaluate('Date.now = window.__dateNowV36')
  assert page.evaluate('document.documentElement.scrollWidth')<=401
  assert not errors,errors
  print('PASS Chromium DOM archive: 40 cards, 5 C1 + 4 ABC + 4 international sources, error-only retry, history, critical reflections, 390px.')
 finally:browser.close()
