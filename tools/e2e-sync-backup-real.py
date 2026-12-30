#!/usr/bin/env python3
"""Local HTTP + real Chromium persistence and UI backup test (no Firebase credentials)."""
import subprocess, time, json, socket, tempfile, pathlib
from playwright.sync_api import sync_playwright
root=pathlib.Path(__file__).resolve().parents[1]
port=8139
server=subprocess.Popen(['python','-m','http.server',str(port),'--bind','127.0.0.1','--directory',str(root)],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(40):
        try:
            with socket.create_connection(('127.0.0.1',port),timeout=.2):break
        except OSError:time.sleep(.1)
    else:raise RuntimeError('HTTP local não iniciou')
    with sync_playwright() as p:
        browser=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage'])
        ctx=browser.new_context(viewport={'width':390,'height':844},accept_downloads=True)
        page=ctx.new_page()
        errors=[]
        page.on('pageerror',lambda err:errors.append(str(err)))
        page.goto(f'http://127.0.0.1:{port}/',wait_until='domcontentloaded')
        page.locator('button[data-action="nav"][data-route="ajustes"]:visible').first.wait_for(timeout=12000)
        payload={'id':'e2e-v47-fr','courseId':'fr-pt-a1','lessonId':'fr-a1-01','correct':3,'total':4,'xp':45,'mode':'lesson','timestamp':1760000000000}
        page.evaluate('''async (item)=>{const m=await import('./src/store.js');const s=await m.load();s.sessions.push(item);s.writing['francais38:fr-pt-a1:listen:e2e:evidence']='Une preuve linguistique vérifiable.';s.writingUpdatedAt['francais38:fr-pt-a1:listen:e2e:evidence']=1760000000100;await m.save(s);}''',payload)
        page.reload(wait_until='domcontentloaded')
        page.locator('button[data-action="nav"][data-route="ajustes"]:visible').first.click()
        page.get_by_text('Seus dados e backup').wait_for(timeout=12000)
        assert '1 sessões' in page.locator('.settings-grid').inner_text() or '1 sessão' in page.locator('.settings-grid').inner_text()
        with page.expect_download(timeout=10000) as item:
            page.locator('button[data-action="export-backup"]').click()
        download=item.value
        path=pathlib.Path(tempfile.mkdtemp())/download.suggested_filename
        download.save_as(path)
        original=json.loads(path.read_text('utf-8'))
        assert any(s['id']=='e2e-v47-fr' for s in original['sessions'])
        assert original['writing']['francais38:fr-pt-a1:listen:e2e:evidence']=='Une preuve linguistique vérifiable.'
        page.locator('button[data-action="reset"]').click()
        page.locator('button[data-action="accept-confirm"]').click()
        page.wait_for_timeout(350)
        page.locator('button[data-action="nav"][data-route="ajustes"]:visible').first.click()
        page.locator('#backup-file').set_input_files(str(path))
        page.locator('button[data-action="accept-confirm"]').click()
        page.wait_for_timeout(650)
        page.reload(wait_until='domcontentloaded')
        page.locator('button[data-action="nav"][data-route="ajustes"]:visible').first.wait_for(timeout=12000)
        restored=page.evaluate('''async()=>await (await import('./src/store.js')).load()''')
        assert any(s['id']=='e2e-v47-fr' for s in restored['sessions'])
        assert restored['writing']['francais38:fr-pt-a1:listen:e2e:evidence']=='Une preuve linguistique vérifiable.'
        # Import de UID diferente deve ser bloqueado antes de exibir a caixa de confirmação.
        owned={**original,'ownerUid':'OtherUid123'}
        original_local={**original,'ownerUid':'LocalUid123'}
        page.evaluate('''async (state)=>{const m=await import('./src/store.js');await m.save(state);}''',original_local)
        page.reload(wait_until='domcontentloaded')
        page.locator('button[data-action="nav"][data-route="ajustes"]:visible').first.click()
        foreign=path.parent/'different-account.json';foreign.write_text(json.dumps(owned),encoding='utf-8')
        page.locator('#backup-file').set_input_files(str(foreign))
        assert page.locator('#confirm-dialog').count()==0,'cross-account restore must stop without prompt'
        assert 'outra conta' in page.locator('#toast').inner_text().lower()
        assert page.evaluate('''async()=> (await (await import('./src/store.js')).load()).ownerUid''')=='LocalUid123'
        assert not errors,errors
        assert page.evaluate('''()=>document.documentElement.scrollWidth <= window.innerWidth+5''')
        print('PASS Chromium real HTTP: IndexedDB -> download JSON -> reset -> restore -> reload; cross-account backup rejected; 390px no overflow')
        browser.close()
finally:
    server.terminate()
    try:server.wait(timeout=3)
    except subprocess.TimeoutExpired:server.kill()
