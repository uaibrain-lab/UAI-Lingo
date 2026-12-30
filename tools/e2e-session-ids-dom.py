#!/usr/bin/env python3
"""Chromium real DOM in-memory harness: complete French lesson and inspect question trace.
Does NOT test HTTP, SW, remote Firebase or real IndexedDB.
"""
import json,re,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright,expect
R=Path(__file__).resolve().parents[1]
sources={p.name:p.read_text(encoding='utf8') for p in R.glob('*.js')}
sources['src/data.js']=sources['src/data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
sources['src/level-milestones.js']=sources['src/level-milestones.js'].replace("new URL('./content/english-milestones.json',import.meta.url)","'https://lessons.example/content/english-milestones.json'")
sources['src/francais-bilans.js']=sources['src/francais-bilans.js'].replace("new URL('./content/french-milestones.json',import.meta.url)","'https://lessons.example/content/french-milestones.json'")
sources['src/app.js']+='''\nwindow.__traceHarness={
 async finish(){
  const courseData=await (await import('./src/data.js')).ensureBuiltInLevel('fr-pt-a1','A1');
  const q=course().units[0].lessons[0].exercises[0];
  state.settings.courseId='fr-pt-a1';
  run={mode:'lesson',lessonId:course().units[0].lessons[0].id,items:[q],index:0,correct:1,
       results:[{id:q.id,type:q.type,correct:true}],answer:null,order:[],matched:[],matchLeft:null,
       feedback:{correct:true},micBusy:false,hadMatchError:false,showTranscript:false};
  await moveNext();await saveQueue;
  return {expected:q.id,sessions:state.sessions,ownerUid:state.ownerUid};
 }
};'''
packs={str(x.relative_to(R)).replace('\\','/'):x.read_text(encoding='utf8') for x in (R/'content').glob('*.json')}
html=(R/'index.html').read_text(encoding='utf8')
html=re.sub(r'<script[^>]*>.*?</script>','',html,flags=re.S)
html=re.sub(r'<script[^>]*/?>','',html)
html=re.sub(r'<link[^>]*>','',html)
html=html.replace('</head>','<style>'+(R/'styles.css').read_text(encoding='utf8')+'</style></head>')
boot=r'''(payload)=>{
 const {sources,packs}=payload,urls=Object.create(null);
 function urlFor(name){if(urls[name])return urls[name];const source=sources[name];if(!source)throw Error('Missing '+name);
  const rew=source.replace(/from\s+(['"])\.\/([^'"\n]+)\1/g,(m,q,n)=>`from '${urlFor(n)}'`)
   .replace(/import\(\s*(['"])\.\/([^'"\n]+)\1\s*\)/g,(m,q,n)=>`import('${urlFor(n)}')`);
  return urls[name]=URL.createObjectURL(new Blob([rew],{type:'text/javascript'}));}
 const m=new Map();Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem:k=>m.get(k)||null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}});
 window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG=null;
 window.fetch=req=>{const key=new URL(String(req)).pathname.slice(1);return Promise.resolve(key in packs?new Response(packs[key],{status:200,headers:{'Content-Type':'application/json'}}):new Response('missing',{status:404}));};
 return import(urlFor('src/app.js')).then(()=>true);
}'''
with sync_playwright() as p:
 browser=p.chromium.launch(headless=True,executable_path=shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
 try:
  page=browser.new_page(viewport={'width':390,'height':844})
  errs=[];page.on('pageerror',lambda e:errs.append(str(e)))
  page.set_content(html,wait_until='domcontentloaded')
  page.evaluate(boot,{'sources':sources,'packs':packs})
  expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=25000)
  data=page.evaluate('async()=>window.__traceHarness.finish()')
  assert len(data['sessions'])==1,data
  detail=data['sessions'][0]['details']
  assert len(detail)==1 and detail[0]['id']==data['expected'],data
  assert detail[0]['correct'] is True
  assert not errs,errs
  print('PASS Chromium DOM: concluir lição francesa registra ID real da pergunta e preserva detalhes no progresso local; sem Firebase/HTTP.')
 finally:browser.close()
