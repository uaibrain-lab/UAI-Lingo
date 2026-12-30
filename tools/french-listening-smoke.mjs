import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {frenchListening,frenchSounds,frenchListeningById,frenchSoundById,frenchStudyKey,frenchListeningPortfolioMarkdown,validateFrenchExtension} from '../src/francais-escuta.js';
import {blank,sanitizeState} from '../src/store.js';
assert.equal(validateFrenchExtension(),true);
assert.equal(frenchListening.length,24);
assert.equal(frenchSounds.length,36);
assert.ok(frenchListening.every(x=>x.source.startsWith('https://apprendre.tv5monde.com/fr/')));
assert.equal(frenchListening.filter(x=>x.mediaType==='musica').length,9);
assert.ok(frenchListening.filter(x=>x.mediaType==='musica').every(x=>x.theory?.explain.length>70&&x.theory?.practice.length>50));
for(const item of frenchListening){assert.equal(frenchListeningById(item.id),item);assert.equal(item.prompts.length,3);}
for(const item of frenchSounds){assert.equal(frenchSoundById(item.id),item);assert.equal(new Set(item.choices).size,4);assert.ok(item.choices[item.answer]);assert.ok(item.content.length>45);}
assert.equal(frenchListeningById('unknown'),null);
assert.equal(frenchSoundById('elision').answer,0,'je + aime = j’aime (regressão de gabarito)');
assert.equal(frenchListeningById('tv5-rdc-perspectives').sourceLevel,'B2');
assert.equal(frenchListeningById('tv5-rdc-perspectives').level,'C1');
assert.equal(frenchListeningById('tv5-francafrique-debate').level,'C2');
assert.equal(frenchListening.filter(x=>x.sourceLevel==='B2').length,10);
const newIds=['tv5-joyce-liaison-a2','tv5-gael-nasales','tv5-pendant-24h','tv5-tunisie-ia','tv5-mangrove-nigeria','tv5-ia-education-debat','tv5-ecologie-origines'];
for(const id of newIds){const x=frenchListeningById(id);assert.ok(x,`Falta material ${id}`);assert.ok(x.theory?.explain.length>120&&x.theory?.practice.length>60);assert.ok(x.prompts.every(p=>p.length>85));}
assert.equal(frenchListeningById('tv5-ecologie-origines').sourceLevel,'B2');
assert.equal(frenchListeningById('tv5-ecologie-origines').level,'C2');
assert.equal(frenchListeningById('tv5-gael-nasales').sourceLevel,'A2');
assert.equal(frenchListeningById('tv5-gael-nasales').level,'B1');

for(const item of frenchListening)if(item.sourceLevel==='B2'){
 assert.match(item.source,/^https:\/\/apprendre\.tv5monde\.com\/fr\/exercices\/b2-avance\//);
 assert.ok(item.prompts.every(x=>x.length>60));
}

let state=blank();
state.writing[frenchStudyKey('listen','tv5-luxembourg','notes')]='On parle de plusieurs langues.';
state.writing[frenchStudyKey('listen','tv5-luxembourg','done')]='1760000000000';
state.writing[frenchStudyKey('sound','u-ou','answer')]='0';
state.writing['speaking:en-pt-a1:coffee-a1']='English content preserved';
state=sanitizeState(JSON.parse(JSON.stringify(state)));
assert.match(state.writing[frenchStudyKey('listen','tv5-luxembourg','notes')],/plusieurs langues/);
assert.equal(state.writing[frenchStudyKey('sound','u-ou','answer')],'0');
assert.equal(state.writing['speaking:en-pt-a1:coffee-a1'],'English content preserved');
state.writing[frenchStudyKey('listen','tv5-rdc-perspectives','hypothesis')]='Une première hypothèse.';
state.writing[frenchStudyKey('listen','tv5-rdc-perspectives','evidence')]='Un propos attribué à un intervenant.';
state.writing[frenchStudyKey('listen','tv5-rdc-perspectives','limits')]='Une source ne suffit pas.';
const portfolio=frenchListeningPortfolioMarkdown(state.writing);
assert.match(portfolio,/Une première hypothèse/);
assert.match(portfolio,/tv5monde\.com/);
assert.match(portfolio,/Une source ne suffit pas/);
assert.doesNotMatch(portfolio,/English content preserved/);

const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');
assert.match(app,/renderFrenchArchive/);
assert.match(app,/import\('\.\/francais-escuta\.js'\)/);
assert.match(app,/fr-listen-open/);assert.match(app,/fr-library-media/);assert.match(app,/fr-listen-export/);assert.match(app,/fr-listening-\$\{field\}/);assert.match(app,/hypothesis','evidence','limits/);
assert.match(app,/fr-sound-grade/);
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/francais-escuta\.js/);
assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r485/);
assert.doesNotMatch(sw,/clients\.claim\(|addEventListener\('install'[^\n]*skipWaiting\(/);
console.log('PASS 24 materiais oficiais (9 musicais), 36 oficinas de sons, fonte/tarefa explícitas, gabarito e persistência.');
