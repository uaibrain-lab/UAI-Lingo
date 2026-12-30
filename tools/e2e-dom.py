"""Real Chromium DOM smoke without network: bundle the existing ES modules into Blob URLs.

Works even when localhost/data: navigation is blocked by the sandbox. This is a
real DOM/browser-interaction test, NOT a test of HTTP, CSP, Service Worker, or real
IndexedDB/origin persistence. For those run tools/e2e-real.mjs on a real server.

Requirements: Python Playwright and Chromium; no npm dependencies needed for app.
"""
from __future__ import annotations
import json
import re
import os
import shutil
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
sources = {p.name:p.read_text(encoding='utf-8') for p in ROOT.glob('*.js')}
# Fetches through an opaque Blob origin cannot read packaged JSON; mock only the packs.
sources['src/data.js']=sources['src/data.js'].replace('new URL(pack.file,import.meta.url)',"new URL(pack.file,'https://lessons.example/')")
sources['src/level-milestones.js']=sources['src/level-milestones.js'].replace("new URL('./content/english-milestones.json',import.meta.url)","'https://lessons.example/content/english-milestones.json'")
packs={str(p.relative_to(ROOT)).replace('\\','/'):p.read_text(encoding='utf-8') for p in (ROOT/'content').glob('*.json')}

html = (ROOT/'index.html').read_text(encoding='utf-8')
html = re.sub(r'<script[^>]*>.*?</script>', '', html, flags=re.S)
html = re.sub(r'<script[^>]*/?>', '', html)
html = re.sub(r'<link[^>]*>', '', html)
html = html.replace('</head>', '<style>'+ (ROOT/'styles.css').read_text(encoding='utf-8') +'</style></head>')

# Module mapping: rewrite static local imports to Blob URLs with a true ES-module
# graph. Dynamic Firebase imports aren't executed in offline mode.
bootstrap = r'''(payload) => {
  const {sources,packs}=payload;
  const urls = Object.create(null);
  function moduleUrl(name){
    if(urls[name])return urls[name];
    if(typeof sources[name]!== 'string')throw Error('Missing module: '+name);
    const rewritten = sources[name].replace(/from\s+(['"])\.\/([^'"\n]+)\1/g,
      (whole, quote, name) => `from '${moduleUrl(name)}'`)
      .replace(/import\(\s*(['"])\.\/([^'"\n]+)\1\s*\)/g,
      (whole, quote, name) => `import('${moduleUrl(name)}')`);
    const url=URL.createObjectURL(new Blob([rewritten], {type:'text/javascript'}));
    urls[name]=url;return url;
  }
  window.UAIBRAIN_FIREBASE_CONFIG = null;
  window.fetch=request=>{const path=new URL(String(request)).pathname.slice(1);return Promise.resolve(path in packs?new Response(packs[path],{status:200,headers:{'Content-Type':'application/json'}}):new Response('missing',{status:404}));};
  // Opaque about:blank origins cannot use real IndexedDB/localStorage. Provide a
  // localStorage-compatible in-memory fallback for UI flow without masking it.
  const records = new Map();
  Object.defineProperty(window,'localStorage', {configurable:true,value:{
    getItem(key){return records.get(key)||null},setItem(key,value){records.set(key,String(value))},
    removeItem(key){records.delete(key)},clear(){records.clear()}
  }});
  window.__e2e_module_urls=urls;
  window.__e2eStorage=records;
  return import(moduleUrl('src/app.js')).then(()=>true);
}'''

def click_action(page, action, **attrs):
    selector='button[data-action="'+action+'"]'
    for k, v in attrs.items():
        selector += '[data-'+k.replace('_','-')+'="'+v+'"]'
    page.locator(selector+':visible').first.click(timeout=10_000)

with sync_playwright() as p:
    browser=p.chromium.launch(headless=True, args=['--no-sandbox','--disable-dev-shm-usage'], **({'executable_path':os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('chromium-browser')} if (os.getenv('UAIBRAIN_CHROMIUM_PATH') or shutil.which('chromium') or shutil.which('chromium-browser')) else {}))
    try:
        page=browser.new_page(viewport={'width':1280,'height':900}, reduced_motion='reduce')
        errors=[]
        page.on('pageerror',lambda e:errors.append(str(e)))
        page.set_content(html,wait_until='domcontentloaded')
        page.evaluate(bootstrap,{'sources':sources,'packs':packs})
        expect(page.locator('#app')).to_contain_text('BOAS-VINDAS',timeout=15_000)
        assert 'Inglês' in page.locator('body').inner_text(), 'English should be default course'
        click_action(page,'begin-zero')
        expect(page.locator('#app')).to_contain_text('Primeiros contatos')
        click_action(page,'read-theory')
        expect(page.locator('[lang="en-US"]').first).to_be_visible()
        # Language-tagged sources in bilingual explanations.
        assert page.locator('[lang="pt-BR"]').count()>0
        click_action(page,'close-theory')
        # Real DOM navigation into dynamically imported workshops.
        click_action(page,'nav',route='escrever')
        expect(page.locator('#app')).to_contain_text('Escreva. Releia. Reescreva.', timeout=12_000)
        click_action(page,'writing-open')
        expect(page.locator('#writing-first')).to_be_visible()
        page.locator('#writing-first').fill('Hello, I am Ana and I enjoy learning English at home.')
        click_action(page,'writing-save-draft')
        expect(page.locator('#writing-second')).to_be_visible()
        click_action(page,'writing-back')
        click_action(page,'nav',route='conversar')
        expect(page.locator('#app')).to_contain_text('Conversar',timeout=12_000)
        click_action(page,'nav',route='praticar')
        expect(page.locator('#app')).to_contain_text('LEITURA CRÍTICA',timeout=12_000)
        click_action(page,'nav',route='cursos')
        expect(page.locator('#app')).to_contain_text('Francês')
        click_action(page,'select-course',id='fr-pt-a1')
        assert page.locator('html').get_attribute('lang')=='pt-BR'
        click_action(page,'nav',route='aprender')
        if page.locator('button[data-action="begin-zero"]').count():click_action(page,'begin-zero')
        expect(page.locator('#app')).to_contain_text('Premiers contacts')
        click_action(page,'read-theory')
        assert page.locator('[lang="fr-FR"]').count()>0, 'French must be language-tagged'
        click_action(page,'theory-to-practice')
        expect(page.locator('#app')).to_contain_text('Como se diz')
        click_action(page,'choose',value='Bonjour')
        click_action(page,'check-answer')
        expect(page.locator('#app')).to_contain_text('Continuar')
        click_action(page,'leave-run')
        expect(page.locator('#confirm-dialog')).to_be_visible()
        click_action(page,'accept-confirm')

        # Content and enrollment remain isolated.
        click_action(page,'nav',route='cursos')
        click_action(page,'select-course',id='en-pt-a1')
        click_action(page,'nav',route='aprender')
        expect(page.locator('#app')).to_contain_text('Primeiros contatos')
        # A genuinely different imported language, not simply switching bundled courses.
        click_action(page,'nav',route='ajustes')
        page.locator('details.creator-preferences').evaluate('(el)=>el.open=true')
        page.locator('#author-mode-input').select_option('on')
        click_action(page,'save-settings')
        click_action(page,'nav',route='estudio')
        bad=json.dumps({'id':'course-bad','title':'Bad','language':'Espanhol','locale':'es-ES',
                        'units':[{'id':'x','title':'Wrong','lessons':[]}]},ensure_ascii=False)
        page.locator('#course-file').set_input_files({'name':'bad.json', 'mimeType':'application/json', 'buffer':bad.encode()})
        expect(page.locator('#toast')).to_contain_text('level entre A1 e C2')
        assert page.locator('.studio-course-grid .studio-card').count()==0, 'invalid course must not import'
        page.locator('#course-file').set_input_files(ROOT/'exemplos/espanhol-minicurso.json')
        expect(page.locator('.studio-course-grid')).to_contain_text('Espanhol — mini exemplo')
        click_action(page,'nav',route='cursos')
        click_action(page,'select-course',id='es-pt-piloto')
        click_action(page,'nav',route='aprender')
        if page.locator('button[data-action="begin-zero"]').count():click_action(page,'begin-zero')
        expect(page.locator('#app')).to_contain_text('Saudações')
        click_action(page,'read-theory')
        assert page.locator('[lang="es-ES"]').count()>0, 'Imported Spanish source must be language-tagged'
        click_action(page,'close-theory')
        click_action(page,'nav',route='cursos')
        click_action(page,'select-course',id='en-pt-a1')
        click_action(page,'nav',route='aprender')
        expect(page.locator('#app')).to_contain_text('Primeiros contatos')
        page.wait_for_function("window.__e2eStorage.has('uaibrain-linguas-local')",timeout=5_000)
        saved=json.loads(page.evaluate("window.__e2eStorage.get('uaibrain-linguas-local')"))
        assert len(saved['customCourses'])==1 and saved['customCourses'][0]['id']=='es-pt-piloto'
        assert saved['settings']['courseId']=='en-pt-a1'
        page.set_viewport_size({'width':390,'height':844})
        width=page.evaluate('document.documentElement.scrollWidth')
        assert width<=399,f'Mobile horizontal overflow: {width}px'
        assert not errors,'Browser JS errors: '+str(errors)
        print('PASS real Chromium DOM: English/French/Spanish; valid/rejected JSON import; English writing, conversation and reading lazy routes; French quiz; local fallback save; locale tags; 390px viewport; no page errors.')
    finally:
        browser.close()
