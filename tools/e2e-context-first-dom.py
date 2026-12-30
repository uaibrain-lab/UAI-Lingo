"""v0.37.1: Chromium DOM regression for context -> question -> answer.
Blob module harness bypasses unavailable localhost; does NOT test HTTP/CSP/SW/IndexedDB.
"""
import json,os,re,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
ROOT=Path(__file__).resolve().parents[1]
sources={p.name:p.read_text(encoding='utf-8') for p in ROOT.glob('*.js')}
sources['src/data.js']=sources['src/data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
sources['src/level-milestones.js']=sources['src/level-milestones.js'].replace("new URL('./content/english-milestones.json',import.meta.url)","'https://lessons.example/content/english-milestones.json'")
sources['src/app.js']+='''
window.__layoutHarness={
 render(q,kind,lang){
  state.settings.courseId=lang;
  if(kind==='exam'){
   exam={kind:'skip',unitIndex:0,questions:[q],index:0,answer:null,order:[],stage:'question',results:[]};
   return renderExam();
  }
  exam=null;
  run={mode:'review',lessonId:null,items:[q],index:0,correct:0,results:[],answer:null,order:[],matched:[],matchLeft:null,feedback:null,showTranscript:false,manualRecording:false};
  if(kind==='review'){
   run.reviewIndex=0;run.index=1;run.results=[{correct:false}];
  }
  return kind==='review'?renderRunReview():renderRun();
 }
};'''
packs={str(p.relative_to(ROOT)).replace('\\','/'):p.read_text(encoding='utf8') for p in (ROOT/'content').glob('*.json')}
html=(ROOT/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<script[^>]*>.*?</script>','',html,flags=re.S)
html=re.sub(r'<script[^>]*/?>','',html)
html=re.sub(r'<link[^>]*>','',html)
html=html.replace('</head>','<style>'+(ROOT/'styles.css').read_text(encoding='utf8')+'</style></head>')
bootstrap=r'''(payload)=>{
 const {sources,packs}=payload,urls=Object.create(null);
 function moduleUrl(name){
  if(urls[name])return urls[name];
  if(typeof sources[name]!=='string')throw Error('Missing module '+name);
  const rewritten=sources[name].replace(/from\s+(['"])\.\/([^'"\n]+)\1/g,(m,q,n)=>`from '${moduleUrl(n)}'`)
   .replace(/import\(\s*(['"])\.\/([^'"\n]+)\1\s*\)/g,(m,q,n)=>`import('${moduleUrl(n)}')`);
  return urls[name]=URL.createObjectURL(new Blob([rewritten],{type:'text/javascript'}));
 }
 const records=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>records.get(k)||null,setItem:(k,v)=>records.set(k,String(v)),removeItem:k=>records.delete(k)}});
 window.UAIBRAIN_FIREBASE_CONFIG=null;
 window.fetch=request=>{const key=new URL(String(request)).pathname.slice(1);return Promise.resolve(key in packs?new Response(packs[key],{status:200,headers:{'Content-Type':'application/json'}}):new Response('missing',{status:404}));};
 return import(moduleUrl('src/app.js')).then(()=>true);
}'''
def samples(code):
 data=json.loads((ROOT/'content'/f'{code}-a1.json').read_text(encoding='utf-8'))
 exercises=[q for u in data['units'] for l in u['lessons'] for q in l['exercises']]
 return {kind:next(q for q in exercises if q['type']==kind) for kind in ('choice','listen', 'read','dialogue') if any(q['type']==kind for q in exercises)}
with sync_playwright() as p:
 binary=os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('chromium-browser')
 browser=p.chromium.launch(headless=True,args=['--no-sandbox','--disable-dev-shm-usage'],**({'executable_path':binary} if binary else {}))
 try:
  page=browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
  errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(bootstrap,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=18000)
  checks=0
  for code in ('en-pt-a1','fr-pt-a1'):
   for typ,q in samples(code).items():
    for mode in ('lesson','exam','review'):
     data=page.evaluate('''({q,mode,code})=>{
       document.querySelector('#app').innerHTML=window.__layoutHarness.render(q,mode,code);
       const main=document.querySelector('#app .run-main,#app .exam-main');
       const h1=main.querySelector('h1'),choices=main.querySelector('.choice-grid');
       const ctx=main.querySelector('.reading-passage,.audio-player,.transcript');
       return {headings:main.querySelectorAll('h1').length,
        prompt:h1?.textContent,
        contextBefore:!!ctx&&(ctx.compareDocumentPosition(h1)&Node.DOCUMENT_POSITION_FOLLOWING)!==0,
        contextPresent:!!ctx,
        choicesAfter:!choices||(h1.compareDocumentPosition(choices)&Node.DOCUMENT_POSITION_FOLLOWING)!==0,
        options:choices?.querySelectorAll('button.choice').length||0,
        overflow:document.documentElement.scrollWidth>innerWidth+2
       };
     }''',{'q':q,'mode':mode,'code':code})
     assert data['headings']==1,(code,typ,mode,data)
     assert data['prompt']==q['prompt'],(code,typ,mode,data)
     if typ in ('read','dialogue','listen'):
      assert data['contextPresent'] and data['contextBefore'],(code,typ,mode,data)
     else:
      assert not data['contextPresent'],(code,typ,mode,data)
     assert data['choicesAfter'],(code,typ,mode,data)
     if mode!='review': assert data['options']==4,(code,typ,mode,data)
     assert not data['overflow'],(code,typ,mode,data)
     checks+=1
  assert not errors,errors
  print(f'PASS Chromium DOM 390px: {checks} context/question/options layouts (lesson, exam, review; en/fr), no overflow, no JS errors.')
 finally:browser.close()
