import assert from 'node:assert/strict';
import fs from 'node:fs';
import {isCorrectForLocale} from '../data.js';
const app=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
// Japonês e chinês: espaço do modelo é opcional; nos demais idiomas ele conta.
const q={answer:'わたし は がくせい です。'};
assert.ok(isCorrectForLocale(q,'わたしはがくせいです','ja-JP'));assert.ok(!isCorrectForLocale(q,'わたしわがくせいです','ja-JP'));
assert.ok(isCorrectForLocale({answer:'私 は 学生 です'},'私 は 学生 です','ja-JP'));assert.ok(!isCorrectForLocale({answer:'I am here'},'Iamhere','en-US'));
assert.ok(!isCorrectForLocale({answer:'가방이 있어요'},'가방이있어요','ko-KR'));
// Repetição de erro não pode mudar nota, XP nem agenda de revisão.
assert.match(app,/if\(!q\.retry\)\{if\(correct\)run\.correct\+\+;state\.reviews=recordReview/);assert.match(app,/total:runTotal\(\)/);
// A prova não recebe teclado com as letras da resposta.
const exam=app.slice(app.indexOf('function renderExam('),app.indexOf('function renderRun()'));assert.ok(!/\$\{[^}]*typeKeys\(q\)/.test(exam.slice(0,exam.indexOf('function makeRun'))));
assert.match(app,/function savedRun\(\)/);assert.match(app,/addEventListener\('popstate'/);
console.log('usability-smoke ok');
// Foco e anúncio: a tela é redesenhada inteira, então isto não pode sumir.
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(html,/id="sr-live"[^>]*aria-live/);
assert.match(app,/renderPage\(\);syncLayer\(\);settleFocus\(token\)/);assert.match(app,/back\.inert=true/);assert.match(app,/back\.inert=false/);
