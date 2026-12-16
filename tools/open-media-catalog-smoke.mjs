import fs from 'node:fs';
import {mediaCatalog,validateMediaCatalog,validateMediaEntry,mediaForLang,courseLang,MEDIA_LANGS} from '../open-media-catalog.js';
import {courseManifest} from '../course-manifest.js';
const ok=(c,m)=>{if(!c){console.error('FAIL',m);process.exit(1);}};
ok(validateMediaCatalog().length===0,'catálogo válido: '+validateMediaCatalog().join('; '));
ok(mediaCatalog.length>=21,'catálogo piloto presente');
// todo locale dos cursos mapeia para um idioma suportado
for(const c of Object.values(courseManifest.courses))ok(MEDIA_LANGS.includes(courseLang(c.locale)),'idioma suportado: '+c.locale);
// pilotos verificados
for(const l of ['fi','sv','es','de','it','pl','ja','nl','cs','da','pt','ru','hr','zh','ro'])ok(mediaForLang(l).length>0,'piloto '+l);
ok(mediaCatalog.some(e=>e.lang==='es'&&e.levels.includes('A1'))&&mediaCatalog.some(e=>e.lang==='de'&&e.levels.includes('A1')),'iniciante es/de');
// validador rejeita casos ruins
const base=mediaCatalog[0];const bad=(patch,why)=>ok(validateMediaEntry({...base,...patch}).length>0,'deve rejeitar: '+why);
bad({url:'http://yle.fi/x'},'http');bad({url:'https://localhost/x'},'localhost');bad({url:'javascript:alert(1)'},'js url');
bad({levels:['A0']},'nível');bad({licenseClass:'livre'},'classe');bad({license:''},'sem licença');bad({verifiedAt:'ontem'},'data');
bad({prompts:['curto']},'prompts');bad({text:'transcrição copiada'},'texto embutido');bad({lang:'xx'},'idioma');bad({note:'x'.repeat(401)},'nota longa');
ok(validateMediaCatalog([base,base]).some(e=>/duplicado/.test(e)),'id duplicado');
// sem declaração de reuso => link-only
for(const e of mediaCatalog)if(/Sem declaração/.test(e.license))ok(e.licenseClass==='link-only','link-only quando sem reuso: '+e.id);
// integração
const app=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
ok(/renderSources/.test(app)&&/fontes:renderSources/.test(app)&&app.includes("'fontes'"),'página fontes ligada no app');
ok(fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8').includes('./open-media-catalog.js'),'precache do catálogo');
console.log('open-media-catalog-smoke OK',mediaCatalog.length,'entradas');
