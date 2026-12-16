"""Browser smoke: real UI, service-worker reload offline, no model request or WebGPU required."""
from pathlib import Path
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import threading, functools, shutil
from playwright.sync_api import sync_playwright, expect
ROOT=Path(__file__).resolve().parent.parent
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}'
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--disable-webgpu'])
    context=browser.new_context(viewport={'width':412,'height':850})
    # Explicitly disable navigator.gpu so the non-generative path is exercised.
    context.add_init_script("Object.defineProperty(navigator,'gpu',{value:undefined,configurable:true});")
    external=[]
    context.on('request',lambda r: external.append(r.url) if not r.url.startswith(url) else None)
    page=context.new_page()
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.goto(url+'/#/tutor')
    expect(page.get_by_role('heading',name='Tutor IA',exact=True)).to_be_visible(timeout=30000)
    expect(page.get_by_text('IA generativa indisponível neste dispositivo.')).to_be_visible()
    page.get_by_role('button',name='Explicar esta lição').click()
    expect(page.locator('.tutor-message.assistant p').last).to_contain_text('Good morning')
    page.locator('#tutor-input').fill('Como digo bom dia em inglês? Responda em uma frase.')
    page.get_by_role('button',name='Enviar',exact=True).click()
    expect(page.locator('.tutor-message.assistant p').last).to_have_text('Good morning.')
    expect(page.locator('.tutor-source').last).to_have_text('Lição: Diga olá')
    page.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    page.reload()
    page.wait_for_function('!!navigator.serviceWorker.controller')
    context.set_offline(True)
    page.reload()
    expect(page.get_by_role('heading',name='Tutor IA',exact=True)).to_be_visible(timeout=30000)
    page.get_by_role('button',name='Ver exemplos').click()
    expect(page.locator('.tutor-message.assistant p').last).to_contain_text('Good morning, Ana.')
    page.locator('#tutor-input').fill('Como digo boa noite em inglês?')
    page.get_by_role('button',name='Enviar',exact=True).click()
    expect(page.locator('.tutor-message.assistant p').last).to_contain_text('Good evening (ao chegar/cumprimentar); Good night')
    page.locator('#tutor-input').fill('Como digo abacaxi interestelar em inglês?')
    page.get_by_role('button',name='Enviar',exact=True).click()
    expect(page.locator('.tutor-message.assistant p').last).to_contain_text('Não encontrei')
    assert not any('huggingface' in u or 'web-llm' in u or 'binary-mlc' in u for u in external),external
    assert not errors,errors
    browser.close()
server.shutdown()
print('PASS mobile Chromium no WebGPU; real online UI, PWA offline reload, course response, source label, unknown query, zero model downloads')
