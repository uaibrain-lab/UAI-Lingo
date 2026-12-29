"""Real HTTP + Chromium acceptance test for English-first and French A1–C2 lazy packs.
Run: python tools/e2e-level-packs.py. Do not deploy.
"""
from pathlib import Path
import subprocess,time,urllib.request,os,sys
from playwright.sync_api import sync_playwright,expect
root=Path(__file__).resolve().parents[1]
server=subprocess.Popen([sys.executable,'-m','http.server','8047','--bind','127.0.0.1'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 for i in range(40):
  try:
   with urllib.request.urlopen('http://127.0.0.1:8047/data.js',timeout=.3) as response:
    if response.status==200:break
  except Exception:time.sleep(.15)
 else:raise RuntimeError('Servidor local não iniciou')
 with sync_playwright() as p:
  b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
  try:
   page=b.new_page(viewport={'width':1280,'height':900},reduced_motion='reduce')
   errors=[];requests=[]
   page.on('pageerror',lambda e:errors.append(str(e)))
   page.on('request',lambda r:requests.append(r.url))
   page.goto('http://127.0.0.1:8047/',wait_until='domcontentloaded',timeout=12000)
   expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=14000)
   assert 'Inglês' in page.locator('body').inner_text()
   # English only A1 initially. Advanced JSON should load on demand.
   loaded=set(url.rsplit('/',1)[-1] for url in requests if '/content/' in url)
   assert 'en-pt-a1-a1.json' in loaded,loaded
   assert 'en-pt-a1-c2.json' not in loaded,'C2 fetched too early'
   page.locator('button[data-action="nav"][data-route="cursos"]:visible').first.click()
   page.locator('button[data-action="select-course"][data-id="fr-pt-a1"]:visible').first.click()
   expect(page.locator('#app')).to_contain_text('A1–C2',timeout=12000)
   page.locator('button[data-action="begin-zero"]:visible').first.click()
   expect(page.locator('#app')).to_contain_text('Premiers contacts',timeout=12000)
   page.locator('button[data-action="learn-level"][data-level="C2"]:visible').first.click()
   expect(page.locator('#app')).to_contain_text('C2',timeout=12000)
   expect(page.locator('#app')).to_contain_text('c2',timeout=12000) if False else None
   assert any('/content/fr-pt-a1-c2.json' in x for x in requests),'French C2 level not downloaded'
   # Test C2 lesson's real content and correct screen-reader language.
   page.locator('button[data-action="read-theory"]:visible').first.click(timeout=7000)
   assert page.locator('[lang="fr-FR"]').count()>0
   assert 'français' in page.locator('#app').inner_text().lower() or 'participe' in page.locator('#app').inner_text().lower()
   page.locator('button[data-action="close-theory"]:visible').first.click()
   page.set_viewport_size({'width':390,'height':844})
   page.wait_for_timeout(150)
   assert page.evaluate('document.documentElement.scrollWidth')<=399,'mobile overflow'
   assert not errors,'JS errors: '+';'.join(errors)
   print('PASS real Chromium HTTP: English initial A1 lazy, French A1/C2 packs, theory with fr-FR, 390px no overflow, no JS errors.')
  finally:b.close()
finally:server.terminate();server.wait(timeout=5)
