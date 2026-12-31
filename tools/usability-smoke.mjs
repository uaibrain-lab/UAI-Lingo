import assert from 'node:assert/strict';
import {appSource} from './app-source.mjs';
import fs from 'node:fs';
import {isCorrectForLocale,nearMiss} from '../src/data.js';
const app=appSource();
// Japonês e chinês: espaço do modelo é opcional; nos demais idiomas ele conta.
const q={answer:'わたし は がくせい です。'};
assert.ok(isCorrectForLocale(q,'わたしはがくせいです','ja-JP'));assert.ok(!isCorrectForLocale(q,'わたしわがくせいです','ja-JP'));
assert.ok(isCorrectForLocale({answer:'私 は 学生 です'},'私 は 学生 です','ja-JP'));assert.ok(!isCorrectForLocale({answer:'I am here'},'Iamhere','en-US'));
assert.ok(!isCorrectForLocale({answer:'가방이 있어요'},'가방이있어요','ko-KR'));
// Repetição de erro não pode mudar nota, XP nem agenda de revisão.
assert.match(app,/if\(!q\.retry\)\{if\(correct\)\{run\.correct\+\+;[^]*?state\.reviews=recordReview/);assert.match(app,/total:runTotal\(\)/);
// Praticar: revisão e treino livre; a lista completa de exercícios fica recolhida, e cada unidade traz a sua prática.
assert.match(app,/<h2>Exercícios<\/h2>/);assert.match(app,/PRACTICE_GROUPS/);assert.doesNotMatch(app,/Mais para praticar|<summary>Todos os exercícios/);assert.match(app,/finishPractice\(run\.lessonId\)/);
// Cada unidade traz uma gravação real (história, TED, entrevista), vídeo ou música do nível; Praticar mostra as do nível e os podcasts.
assert.match(app,/function unitMedia\(u\)/);assert.match(app,/action==='path-real'/);assert.match(app,/Para ouvir no seu nível/);assert.match(app,/Histórias, palestras TED e entrevistas/);assert.match(app,/\['fontes','Podcasts e mais'/);assert.match(app,/unitPractice\(u\)/);
// A prova não recebe teclado com as letras da resposta.
const exam=app.slice(app.indexOf('function renderExam('),app.indexOf('function renderRun()'));assert.ok(!/\$\{[^}]*typeKeys\(q\)/.test(exam.slice(0,exam.indexOf('function makeRun'))));
assert.match(app,/function savedRun\(\)/);assert.match(app,/addEventListener\('popstate'/);
console.log('usability-smoke ok');
// Foco e anúncio: a tela é redesenhada inteira, então isto não pode sumir.
const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');assert.match(html,/id="sr-live"[^>]*aria-live/);
assert.match(app,/renderPage\(\);decorateFeedback\([^;]*\);syncLayer\(\);settleFocus\(token\)/);assert.match(app,/back\.inert=true/);assert.match(app,/back\.inert=false/);
// Deslizes de digitação: segunda chance, nunca acerto automático.
const nm=(a,b,l)=>nearMiss({answer:a},b,l);
assert.equal(nm('Je suis étudiant.','je suis etudiant','fr-FR'),'accent');assert.equal(nm('I am a student.','I am a studant','en-US'),'typo');assert.equal(nm('student','stduent','en-US'),'typo');
assert.equal(nm('cat','car','en-US'),null);assert.equal(nm('I like tea.','I love tea.','en-US'),null);assert.equal(nm('わたしはがくせいです','わたしわがくせいです','ja-JP'),'typo');assert.equal(nm('水','氷','ja-JP'),null);assert.equal(nm('hello','hello','en-US'),null);
assert.equal(nm('가방이 있어요','카방이 있어요','ko-KR'),'typo');
assert.ok(!exam.slice(0,exam.indexOf('function makeRun')).includes('nearMiss('));
