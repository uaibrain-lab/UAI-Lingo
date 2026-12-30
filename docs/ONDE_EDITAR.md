# Onde editar cada coisa (desde 30/12/2026)

Os módulos JavaScript saíram da raiz e agora ficam em `src/`. Na raiz ficam só `index.html`, `sw.js`,
`firebase-config.js`, `styles.css`, `manifest.webmanifest`, ícones e páginas estáticas. Os nomes dos arquivos
não mudaram: `diagnostic-bank.js` virou `src/diagnostic-bank.js`, e assim por diante.

## Conteúdo dos cursos

| O quê | Onde |
|---|---|
| Fontes de texto dos cursos (lições, exercícios, simulados, TCF) | `sources/` (não mudou) |
| Pacotes gerados que o app baixa (níveis, vocabulário, escuta, fala, oficinas) | `content/` (não mudou) |
| Geradores | `tools/build-*.mjs` e `tools/build-*.py` (não mudaram de lugar) |
| Índice gerado dos pacotes | `src/course-manifest.js` (o gerador já escreve aqui) |
| Inglês, curso base | `src/data-source.js`, `src/course-stage-2.js`, `src/final-english-units.js`, `src/english-*.js`, `src/independent-*.js`, `src/advanced-content.js`, `src/deepening-content.js` |
| Francês | `src/francais-*.js` (`src/francais-a1.js` lê `sources/fr-pt-a1.json`) |
| Espanhol | `src/spanish-*.js` |
| Diagnóstico | `src/diagnostic-bank.js`, `src/placement.js` |
| Oficinas e laboratórios | `src/applied-labs.js`, `src/mastery-labs.js`, `src/capstone-labs.js`, `src/context-labs.js`, `src/skill-labs.js` |
| Escrita e fala | `src/writing-lab.js`, `src/writing-rubrics.js`, `src/writing-feedback.js`, `src/speaking-challenges.js`, `src/oral-rehearsal.js` |
| Detetive de erros | `src/error-detective.js` |
| Escuta, vídeos, músicas e acervo | `src/open-media-catalog.js`, `src/youtube-library.js`, `src/music-library.js`, `src/public-domain-library.js`, `src/*-listening.js`, `src/listening-*.js` |
| Simulados | `src/simulado-exams.js`, `src/simulado.js`, `src/tcf.js` |
| Projetos finais por nível | `src/level-milestones.js`, `src/francais-bilans.js`, `src/spanish-bilans.js` |
| Quais idiomas aparecem para todos | `src/course-release.js` |

## Interface (canal de UI/UX)

`src/app.js` (estado, rotas e ações), `src/screens/` (telas: `home.js` Início/Praticar/Progresso/Palavras/Idiomas, `lesson.js` lição/revisão/diagnóstico, `settings.js` Ajustes, `studio.js` Estúdio, `media.js` fontes, leituras e catálogos), `styles.css`, `index.html`, `src/keyboard-navigation.js`, `src/speech.js`, `src/fala.js`,
`src/character-lab.js`, `src/tutor*.js`, `src/store.js`, `src/study-plan.js`, sincronização em `src/*sync*.js`.

## Regras que continuam valendo

- Títulos, ordem e IDs de unidades e lições não mudam.
- Dentro de `src/`, os imports entre módulos continuam `./nome.js`. Para dados fora de `src/`, use `../`:
  `new URL('../content/x.json', import.meta.url)` e `import ... from '../sources/x.js'`.
- Nos testes (`tools/`), os módulos ficam em `../src/nome.js`.
- Arquivo novo que o app precisa sem internet: entra na lista `SHELL` de `sw.js` como `./src/nome.js`.
- Módulo novo importado de forma fixa por `src/app.js`: rode `node tools/preload-list.mjs` para atualizar o
  `index.html`.
- Versão do cache: `uaibrain-linguas-v676-natural-20261226-rN` em `sw.js` e em 18 testes; para subir, troque o
  número nos dois lugares (por exemplo com `grep -rl` e `sed`). O nome do cache não muda de prefixo, para quem já
  tem o app instalado receber a atualização.
- Testes: `python3 tools/run-smokes-v37.py` (todos precisam passar) e o CI.
- Quem ainda está com a versão antiga recebe a nova normalmente: o `sw.js` entrega os módulos de `src/` mesmo se
  uma página antiga pedir o endereço antigo. O workflow "Atualização da versão antiga" testa isso num Chromium.

- Uma tela em `src/screens/` importa de `../app.js` o estado e as funções que usa; `src/app.js` exporta essa lista
  no fim do arquivo. Os testes que procuram trechos do código usam `tools/app-source.mjs` (app.js + telas).
