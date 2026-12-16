# UaiBrain Línguas v0.35.0 — entrega técnica

**Data:** 17/10/2026 | **Prioridade:** inglês C1/C2 e autorrevisão | **Deploy:** não realizado | **Custo pretendido:** R$0, sem inferência paga.

## Mudanças de conteúdo

- Quatro atividades oficiais ABC Education, sendo **duas com fala de entrevista** (uma de rua e outra entrevista guiada) e **duas narrativas pessoais preparadas**. Nenhuma narrativa preparada é rotulada como fala espontânea.
- 16 questões autorais (4 por gravação), 12 tarefas de preparação/escuta/síntese, gabaritos balanceados e explicações; 36 itens totais de acervo, 23 com fala humana, 92 questões de escuta (mais dez literárias).
- Etiquetas de **formato de fala**, **participantes/contexto conhecido**, **duração total indicada na fonte** e **origem editorial**. Em material sensível, alerta antes da abertura externa. Não há detecção automática de sotaque, inferência de nacionalidade nem timecodes improvisados.
- Fontes e ressalvas: `FONTES_REGIONAIS_V35.md`. Material audiovisual externo permanece somente por URL; sem transcrição, vídeo, áudio ou embeds copiados/distribuídos.

## Mudanças funcionais

1. Filtro adicional do acervo por **entrevistas de rua**, **entrevista guiada**, **relato preparado** e **sem formato declarado**, combinado com filtros de tipo, nível e origem.
2. Novo módulo `regional-listening.js`, importado somente pela tela de acervo; adicionado ao pré-cache `sw.js` para funcionar offline **apenas no conteúdo local** (mídia externa exige internet).
3. Extensão das tarefas abertas avançadas a C2, preservando campos C1 anteriores. Quatro critérios de autoavaliação por evidência, cada um marcado como *ainda não*, *parcialmente* ou *com evidência*; sugestões de revisão geradas por regras fixas, sem análise de texto e sem nota.
4. Persistência da rubrica em `state.writing[archive:${id}:rubric]` com lista fechada de chaves/valores, sanitização do estado, backup/retomada e exportação de portfólio Markdown. O botão de autoavaliação captura os textos ainda não salvos antes de renderizar, evitando perda de rascunhos.
5. `sw.js`: nova versão de cache `uaibrain-linguas-v35a-regional-reflection`. Sem `skipWaiting` nem `clients.claim`.

## Compatibilidade

- Inglês: **87 unidades, 192 lições, 1.333 exercícios curriculares** inalterados; francês: **31 unidades, 93 lições, 651 exercícios** inalterados; 14/14 JSONs/manifestos do currículo com hash igual à v0.34.0.
- Sem modificação do UaiBrain principal, sem nova permissão, sem API externa/inferência paga, sem pontuação XP artificial e sem deploy.

## Validação automática

- **41/41 suítes Node**, incluindo a suíte nova `tools/regional-listening-smoke.mjs` para esquema editorial, fontes, questões, persistência, proteção da rubrica e exportação; comando `python tools/run-smokes-v35.py`.
- **7/7 testes Chromium DOM** com módulos e recursos simulados. O teste `tools/e2e-open-archive-dom.py` cobre os 36 cards, os três novos filtros de formato, os novos casos C1 e C2, aviso sensível, rascunhos, rubrica preservada e exportação; viewport de 390px.
- **13/13 pacotes do currículo verificados** com `node tools/build-course-packs.mjs --check`, sem regenerar conteúdo.
- **96/96 arquivos JS/MJS** passaram por `node --check`; **49/49 entradas do pré-cache** válidas (uma aponta para a raiz `./`); **14/14 JSONs e manifesto** de currículo preservados byte a byte.
- Servidor HTTP local: `/`, `/app.js`, `/sw.js`, `/regional-listening.js` e `/listening-review.js` responderam HTTP 200; recurso inexistente retornou HTTP 404. A leitura simples dos recursos **não constitui** homologação de CSP/Service Worker/IndexedDB/Firebase.

## Limites honestos

Níveis CEFR dos materiais são editoriais; C2 não equivale a proficiência certificada. A rubrica representa somente a **percepção do próprio estudante**. O navegador de teste DOM não cobre em conjunto origem real HTTP/HTTPS, CSP, Service Worker, IndexedDB, sincronização Firebase ou reprodução da mídia externa. Bloqueios administrativos a Chromium em localhost já foram observados; testes físicos móveis, acessibilidade e validação humana continuam pendentes. Não prometer disponibilidade da fonte em todos os países.
