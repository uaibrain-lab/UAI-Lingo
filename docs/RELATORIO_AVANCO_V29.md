# UaiBrain Línguas v0.29.0 — Desafios abertos de expressão oral

**Data:** 17/10/2026. **Escopo:** consolidar o curso de inglês A1–C2. Francês A1–C2 preservado como complementar. Sem deploy.

## Mudanças reais

1. `speaking-challenges.js`: **24 prompts autorais de resposta aberta**, dois por cada um dos 12 cenários já existentes, nos seis níveis A1–C2. Cada prompt tem situação em inglês, objetivo explicado em português e três critérios de revisão; não há resposta-modelo escondida nem gabarito.
2. `app.js`: nova seção recolhível **Desafios abertos** dentro da aba **Conversar**, com filtro por nível, percurso entre as duas situações, áudio TTS, fala digitada ou ditada, gravação local temporária, revisão e reformulação. Desafio complementar: não altera provas, XP, nivelamento ou a trilha principal.
3. Persistência: `speaking:open:<curso>:<cenário>:<variante>:<tipo>`, com tipos `answer`, `retry`, `checks`. Os textos e checklists seguem o backup habitual e as regras existentes de sanitização; áudio fica em URL temporária e não é enviado. A mudança do primeiro texto remove só sua segunda versão e checklist.
4. `styles.css`: seção recolhível, interface responsiva e campos de idioma inglês para leitor de tela. `sw.js` precacheia o novo módulo e usa cache v29 sem `skipWaiting`/`clients.claim`. Módulo carregado sob demanda apenas em Conversar.

## Testes e resultados

- **34/34 suítes Node aprovadas**, incluindo `tools/open-speaking-smoke.mjs`.
- **Chromium DOM real**, usando módulos e dados carregados em memória: `tools/e2e-open-speaking-dom.py` passou em viewport 390px com resposta inicial, checklist, segunda tentativa, alternância de cenário, retorno, invalidação de comparação e abertura dos diálogos legados.
- `node tools/build-course-packs.mjs --check`: manifesto e 12 pacotes originais idênticos. Conteúdo preservado: inglês **87 unidades / 192 lições / 1.333 atividades**, francês **31 / 93 / 651**.
- Verificação de JavaScript, manifestos de cache, servidor HTTP e integridade ZIP: ver seção final do relatório externo.

## Limitações

O reconhecimento de fala e a TTS variam por navegador e podem exigir conexão. A gravação depende de `MediaRecorder` e permissão de microfone e **não** é incluída no backup. As heurísticas examinam **somente o texto registrado**, não a gravação. Checklists são autorrelato, não certificação CEFR. A versão não possui avaliação de pronúncia, fluência ou gramática nem correção automática de respostas abertas. Os E2E de DOM via Blob não substituem a homologação integrada de HTTP, CSP, IndexedDB, SW e Firebase. Testes físicos Android/iPhone seguem pendentes.

**Sem deploy e sem serviços pagos.** Mantido o fluxo local `iniciar-site.bat` / `http://127.0.0.1:8017`.
