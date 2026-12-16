# UaiBrain Línguas v0.38.0 — Escuta e fonética francesas

**Data:** 17/10/2026. **Base:** v0.37.1. **Publicação:** não realizada.

## Conteúdo implementado

- Acervo de francês independente, acessível por **Escuta e sons** no menu lateral e **Escutar** na navegação móvel; não modifica as 40 entradas do catálogo inglês.
- Cinco atividades externas da TV5MONDE com áudio/vídeo e transcrição no site de origem; três comandos autorais de antes/durante/depois por atividade; anotações e marcação voluntária de escuta revisada.
- Doze oficinas de fonética/fala escrita, de A1 a C2, com conteúdo explicativo antes da pergunta e alternativas, feedback pedagógico e síntese `fr-FR` opcional de palavras e frases. Cobrem /y/-/u/, vogais, nasalidade, elisão, h aspirado, liaison, ne informal, entonação, enchaînement e variação linguística. As oficinas **não avaliam pronúncia real**.
- Persistência no campo `state.writing` com prefixo exclusivo francês, sem novas rotas de sincronização, sem inferência paga e incluída no backup existente.
- Arquivos curriculares originais, IDs, XP e cronograma SRS mantidos; todas as funções de estudo local disponíveis offline após cache, exceto reprodução de mídia externa.

## Principais arquivos

- Novo `francais-escuta.js`: cinco materiais com links oficiais, 12 oficinas autorais, validadores e chaves.
- `app.js`: renderização e eventos de francês em acervo existente, com navegação isolada por curso e sanitização de texto.
- `sw.js`: versão cache `uaibrain-linguas-v380-french-listening`, arquivo adicionado à lista de 51 recursos.
- `tools/french-listening-smoke.mjs` e `tools/e2e-french-listening-dom.py`.
- `FONTES_FRANCES_V38.md`, `README.md`, `ROADMAP.md` e o relatório.

## Validações executadas

- 44/44 suítes Node via `python tools/run-smokes-v37.py` (43 anteriores + 1 nova).
- Chromium DOM com módulos e pacotes simulados a 390 px: 5 links, 12 oficinas, filtro, link externo seguro, anotações persistidas, revisão, resposta fonética, isolamento francês/inglês, sem overflow e sem erros JS.
- Regressão Chromium DOM existente: oficinas francesas; ordem conteúdo-pergunta-alternativas (18 arranjos); catálogo inglês com 40 materiais.
- Pacotes determinísticos: 13 artefatos conferidos, zero alterações.
- 15 arquivos-fontes/conteúdo/manifestações curriculares byte a byte iguais à v0.37.1.
- 51/51 itens do pré-cache existentes. Arquivos JS/MJS passam `node --check`.

## Não homologado

- Áudio e transcrição externa reproduzidos integralmente na execução do usuário, acesso geográfico, qualidade de TTS, funcionamento de microfone, navegador físico Android/iOS, leitor de tela e navegação por teclado completa.
- Testes integrados HTTP + HTTPS/CSP + Service Worker + IndexedDB + Firebase (restrição do ambiente).
- Validação com docentes nativos/de francês, análise de direitos para qualquer redistribuição, correspondência empírica dos níveis ao CEFR/DELF/DALF.

**Sem deploy.**
