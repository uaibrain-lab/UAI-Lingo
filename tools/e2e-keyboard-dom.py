"""Chromium DOM: keyboard shortcuts with actual key presses; blob modules, not HTTP/CSP/SW E2E."""
import json,re,os,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
sources={p.name:p.read_text(encoding='utf8') for p in ROOT.glob('*.js')}
sources['src/data.js']=sources['src/data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
sources['src/level-milestones.js']=sources['src/level-milestones.js'].replace("new URL('./content/english-milestones.json',import.meta.url)","'https://lessons.example/content/english-milestones.json'")
sources['src/app.js']+='''\nwindow.__keyboardHarness={
 async show(q,code){
  await ensureBuiltInLevel(code,'A1');state.settings.courseId=code;exam=null;theoryLessonId=null;
  run={mode:'review',lessonId:null,items:[q],index:0,correct:0,results:[],answer:null,order:[],matched:[],matchLeft:null,feedback:null,showTranscript:false,manualRecording:false};
  render();
 },
 async sound(){
  await ensureBuiltInLevel('fr-pt-a1','A1');state.settings.courseId='fr-pt-a1';run=null;exam=null;page='acervo';
  await loadOptional('acervo');frSoundId='elision';frSoundChoice=null;render();
 },
 isRunFeedback(){return !!run?.feedback},isFinished(){return !!run?.finished}
};'''
packs={str(p.relative_to(ROOT)).replace('\\','/'):p.read_text(encoding='utf8') for p in (ROOT/'content').glob('*.json')}
packs['content/english-milestones.json']=(ROOT/'content/english-milestones.json').read_text(encoding='utf8')
html=(ROOT/'index.html').read_text(encoding='utf8')
html=re.sub(r'<script[^>]*>.*?</script>','',html,flags=re.S)
html=re.sub(r'<script[^>]*/?>','',html)
html=re.sub(r'<link[^>]*>','',html)
html=html.replace('</head>','<style>'+(ROOT/'styles.css').read_text(encoding='utf8')+'</style></head>')
bootstrap=r'''(payload)=>{
 const {sources,packs}=payload,urls=Object.create(null);
 function urlFor(n){if(urls[n])return urls[n];if(!(n in sources))throw Error(n);const source=sources[n]
  .replace(/from\s+(['"])\.\/([^'"\n]+)\1/g,(m,q,v)=>`from '${urlFor(v)}'`)
  .replace(/import\(\s*(['"])\.\/([^'"\n]+)\1\s*\)/g,(m,q,v)=>`import('${urlFor(v)}')`);
  return urls[n]=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));}
 const records=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>records.get(k)||null,setItem:(k,v)=>records.set(k,String(v)),removeItem:k=>records.delete(k)}});
 window.UAIBRAIN_FIREBASE_CONFIG=null;
 window.fetch=request=>{const key=new URL(String(request)).pathname.slice(1);return Promise.resolve(key in packs?new Response(packs[key],{status:200,headers:{'Content-Type':'application/json'}}):new Response('missing',{status:404}));};
 return import(urlFor('src/app.js')).then(()=>true);
}'''
def samples(code):
 p=json.loads((ROOT/'content'/f'{code}-a1.json').read_text(encoding='utf8'))
 arr=[q for u in p['units'] for l in u['lessons'] for q in l['exercises']]
 return {t:next(q for q in arr if q['type']==t) for t in ('choice','type')}
with sync_playwright() as p:
 binary=os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('chromium-browser')
 browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],**({'executable_path':binary} if binary else {}))
 try:
  page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=15000)
  checks=0
  for code in ('en-pt-a1','fr-pt-a1'):
   q=samples(code)['choice'];page.evaluate('([q,c])=>window.__keyboardHarness.show(q,c)',[q,code]);
   assert page.locator('button.choice').count()>=4
   page.locator('body').focus();page.keyboard.press('1')
   assert page.locator('button.choice.selected').count()==1,(code,'numeric choice')
   assert page.locator('button[data-action="check-answer"]:not([disabled])').count()==1
   page.keyboard.press('Enter')
   assert page.evaluate('window.__keyboardHarness.isRunFeedback()'),(code,'Enter grade')
   page.keyboard.press('Enter')
   assert page.evaluate('window.__keyboardHarness.isFinished()'),(code,'Enter continue')
   checks+=3
   # Escape may close a confirmation without accepting its destructive action.
   page.evaluate('([q,c])=>window.__keyboardHarness.show(q,c)',[q,code]);page.locator('[data-action="leave-run"]').click()
   assert page.locator('#confirm-dialog').count()==1
   page.keyboard.press('Escape')
   assert page.locator('#confirm-dialog').count()==0
   assert page.locator('button.choice').count()>=4
   checks+=2
   # Native arrows move focus across choices without selecting them.
   page.locator('button.choice').first.focus();page.keyboard.press('ArrowDown')
   assert page.locator('button.choice').nth(1).evaluate('(el)=>document.activeElement===el')
   assert page.locator('button.choice.selected').count()==0
   page.keyboard.press('Enter')
   assert page.locator('button.choice.selected').count()==1
   page.keyboard.press('Enter')
   assert page.evaluate('window.__keyboardHarness.isRunFeedback()')
   checks+=3
   # Short answer field: Shift+Enter keeps a newline; Enter checks the answer (no need to scroll to Verificar).
   qtype=samples(code)['type'];page.evaluate('([q,c])=>window.__keyboardHarness.show(q,c)',[qtype,code]);
   area=page.locator('#answer-input');area.fill('bonjour');area.press('Shift+Enter')
   assert '\n' in area.input_value(),(code,'Shift+Enter in textarea')
   assert not page.evaluate('window.__keyboardHarness.isRunFeedback()')
   area.press('Enter')
   assert page.evaluate('window.__keyboardHarness.isRunFeedback()'),(code,'Enter checks the typed answer')
   checks+=3
  page.evaluate('window.__keyboardHarness.sound()');page.locator('body').focus();page.keyboard.press('1')
  assert page.locator('button[data-action="fr-sound-choice"].selected').count()==1
  page.keyboard.press('Enter');assert page.locator('.reading-feedback').count()==1
  checks+=2
  assert page.locator('.skip-link').count()==1
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+2'), 'Horizontal overflow on phone width'
  assert not errors,errors
  print(f'PASS Chromium DOM teclado: {checks} assertions on en/fr, key 1–4, Enter, arrows, Esc, writing protection, sound and no overflow')
 finally:browser.close()
