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
  click(page,'nav',route='praticar')
  expect(page.locator('#app')).to_contain_text('PROJETOS FINAIS',timeout=15000)
  assert page.locator('button[data-action="milestone-open"]').count()==6
  click(page,'milestone-open',level='B2')
  expect(page.locator('#app')).to_contain_text('The quiet costs of a digital service')
  assert page.locator('article.reading-passage[lang="en"]').count()==1
  assert page.locator('details.milestone-transcript').count()==0,'Transcript must be hidden before submitting'
  assert page.locator('button[data-action="milestone-grade"]').is_disabled()
  content=json.loads(packs['content/english-milestones.json'])
  b2=next(x for x in content if x['level']=='B2')
  for i,q in enumerate(b2['reading']+b2['listening']):click(page,'milestone-choice',index=i,choice=q['correctIndex'])
  click(page,'milestone-grade')
  expect(page.locator('#app')).to_contain_text('7/7 acertos objetivos')
  assert page.locator('details.milestone-transcript').count()==1
  assert page.locator('button[data-action="milestone-choice"]:not([disabled])').count()==0
  page.locator('#milestone-writing').fill('I would keep the online process, but I would improve the ways older people can request assistance. ' * 15)
  page.locator('#milestone-oral').fill('I recommend measuring who can enter the service, and I would invite residents to comment on the pilot.')
  page.locator('.milestone-check-item').first.check()
  click(page,'milestone-save-production')
  assert 'I would keep' in page.locator('#milestone-writing').input_value()
  assert page.locator('.milestone-check-item').first.is_checked()
  click(page,'milestone-back')
  expect(page.locator('.milestone-catalog')).to_contain_text('Leitura 4/4 · Escuta 3/3')
  click(page,'milestone-open',level='B2')
  assert 'I would keep' in page.locator('#milestone-writing').input_value()
  assert page.locator('#milestone-oral').input_value().startswith('I recommend')
  click(page,'milestone-retry')
  assert page.locator('details.milestone-transcript').count()==0
  assert page.locator('#milestone-writing').input_value().startswith('I would keep')
  click(page,'milestone-back')
  click(page,'milestone-open',level='C2')
  expect(page.locator('#app')).to_contain_text('The annotation nobody signed')
  assert page.locator('details.milestone-transcript').count()==0
  assert page.evaluate('document.documentElement.scrollWidth')<=400
  assert not errors,errors
  print('PASS Chromium DOM v0.30: six levels, 7/7 grade, transcript secrecy, saved writing/oral/checks, retry preserves portfolio, C2 390px.')
 finally:browser.close()
