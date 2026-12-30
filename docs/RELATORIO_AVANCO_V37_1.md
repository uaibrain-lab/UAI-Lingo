# UaiBrain Línguas v0.37.1 — Conteúdo antes da pergunta

**Data:** 17/10/2026. **Base:** v0.37.0. **Status:** correção local; sem deploy.

## Motivo

Em exercícios com texto ou áudio, a tela exibia a pergunta antes do material de interpretação. Isso induzia leitura ou escuta orientada à caça da resposta e obrigava o aluno a voltar para cima para reler o enunciado antes de escolher.

## Mudança implementada

- **Antes:** pergunta → texto/áudio → alternativas.
- **Agora:** texto/áudio → pergunta → alternativas.
- Aplicado em **Aprender, exercícios de lição e revisão**, nos tipos `read`, `dialogue` e `listen`, e em **supertestes e diagnóstico** que usem os mesmos tipos.
- Em revisão de questões já respondidas, material textual e transcrições de diálogo/escuta vêm **antes** do enunciado, facilitando conferência contextual. Transcrições de diálogos seguem ocultas durante provas e não foram introduzidas nelas.
- Exercícios sem material anterior (múltipla escolha simples, escrita, ordenação, fala, associação) continuam com o enunciado em primeiro lugar.
- Espaçamento ajustado para aproximar visualmente enunciado e alternativas nas telas estreitas.
- Sem alterar alternativas, gabarito, feedback, dados do usuário, progresso, XP, cursos, direitos dos materiais ou gravações.

## Arquivos alterados

- `app.js`: ordem dos elementos em `renderRun`, `renderExam` e `renderRunReview`.
- `styles.css`: apresentação do enunciado após o conteúdo.
- `sw.js`: identificador de cache novo `uaibrain-linguas-v371-context-first` para distribuição futura sem forçar ativação do service worker.
- `tools/*smoke.mjs`: atualização dos testes que exigem identificar a versão atual do cache.
- `tools/e2e-context-first-dom.py`: regressão visual nova com Chromium DOM em 390 px.
- `README.md`, `ROADMAP.md`: documentação.

## Validação efetivamente executada

- **43/43** suítes Node: `python tools/run-smokes-v37.py`.
- **18/18** layouts testados no Chromium DOM: inglês (leitura, diálogo, escuta, escolha simples) e francês (escuta, escolha simples) em lição, prova e revisão; sem overflow em 390 px ou erros de execução.
- Regressão `python tools/e2e-dom.py`: inglês, francês, espanhol de exemplo e navegação aprovados.
- Regressão `python tools/e2e-french-ateliers-dom.py`: conversação, escrita e persistência simulada aprovados.
- `node tools/build-course-packs.mjs --check`: **13** artefatos determinísticos verificados, **0** mudanças.
- **16** arquivos de conteúdo/manifestações/fontes idênticos à v0.37.0 (comparação byte a byte).
- **100/100** arquivos JS/MJS passaram em `node --check`.
- **50/50** recursos do pré-cache encontrados.

## Limitações

O Chromium de testes utiliza módulos e pacotes locais simulados no navegador por restrição de rede deste ambiente. **Não** homologa conjuntamente HTTP/HTTPS, CSP, Service Worker, IndexedDB e Firebase; também não substitui testes físicos Android/iPhone, mídia externa ou TTS real. A publicação depende de autorização explícita. O curso inglês e o francês permanecem sem certificação de proficiência humana.

## Uso

Extraia o ZIP completo, salve antes um backup do seu progresso e execute `iniciar-site.bat` no Windows, acessando `http://127.0.0.1:8017` (não abra via `file://`). Para evitar cache de uma versão anterior durante testes locais, encerre abas antigas antes de iniciar uma nova sessão; não há ativação forçada do Service Worker.
