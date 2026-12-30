# UaiBrain Línguas v0.36.0 — Contextos internacionais e reescuta espaçada

**Data:** 17/10/2026 · **Branch:** desenvolvimento local, sem deploy · **Prioridade:** inglês · **Francês:** intacto · **Custo operacional adicional:** nenhum serviço de inferência/API pago.

## Alterações implementadas

1. Quatro gravações oficiais adicionais do British Council, com quatro perguntas autorais cada (16 questões), instruções de preparação, escuta e análise posterior. Referências exatas e ressalvas de licença/proveniência em `FONTES_INTERNACIONAIS_V36.md`.
2. Materiais com experiências de Hong Kong, Barcelona, Cornualha e estudantes apresentados como oriundos de Itália, Venezuela, Rússia e Malásia. A origem dos fatos ou a nacionalidade declarada não são um detector de sotaque. Há entrevistas guiadas e depoimento pessoal; nenhum destes recursos é proclamado como amostra representativa de variedades nacionais.
3. Atributo editorial `duration: 'não informada'` quando não foi possível verificar a duração na página; o validador aceita somente minutos:segundos válidos ou a indicação explícita de ausência. A data de transmissão e a publicação também não foram inventadas.
4. Nova agenda de reescuta **opt-in**: programar retorno, marcar uma reescuta como feita, visualizar prazo e eliminar o agendamento. Intervalos crescentes de 1, 3, 7 e 14 dias após cada confirmação. Ao abrir a página de acervo, filtro mostra somente revisões vencidas, com contagem dos itens. É planejamento local, não teste de habilidade ou lembrete push.
5. A agenda usa uma string JSON limitada em `state.writing['archive:<id>:relisten']`. Reaproveita backup/exportação do estado e complementa o portfólio Markdown com a data planejada; `readArchiveReListen()` rejeita payloads inválidos e não executa dados. Nenhuma migração do esquema ou alteração de progresso principal.
6. `international-listening.js` importado exclusivamente pelo catálogo lazy-loaded `public-domain-library.js`; módulos e shell pré-cacheados na versão `uaibrain-linguas-v36a-global-relisten`. Sem `skipWaiting`, `clients.claim`, inferência remota, mídia redistribuída ou deploy.

## Métricas conferidas

- Total de **40 materiais** do acervo: 5 literatura, 3 audiolivros, 3 filmes históricos, 2 músicas, **27 atividades com fala humana** (6 NASA + 8 v33 + 5 v34 + 4 v35 + 4 v36).
- **108 questões objetivas de escuta** (92 antes + 16 agora) e 10 perguntas literárias. Uma resposta em cada posição de gabarito para cada gravação desta versão.
- **Currículo inglês preservado:** 87 unidades / 192 lições / 1.333 atividades. **Francês preservado:** 31 unidades / 93 lições / 651 atividades. Os arquivos curriculares devem permanecer byte a byte idênticos à v0.35.0.

## Verificação

- `python tools/run-smokes-v36.py` inclui a nova suíte `tools/international-listening-smoke.mjs` (estrutura da fonte, integridade de questões, saneamento da agenda, calendário, exportação, backup, cache e regressões).
- `python tools/e2e-open-archive-dom.py` navega no Chromium a 390 px, incluindo o catálogo internacional, ausência de duração inventada, agendamento, retomada, exportação, vencimento simulado e cancelamento; **usa módulos e curso simulados em memória, não integração HTTP real**.
- `node tools/build-course-packs.mjs --check` confere os 13 pacotes curriculares existentes sem reescrevê-los.
- Validar hashes dos 13 JSON e do manifesto do currículo com a v0.35, sintaxe de JS/MJS, entradas do precache e integridade do ZIP antes da entrega.

## Aceite pendente

- Reprodução real da mídia externa em cada navegador/região; confirmar som, voz, legendas/transcrição, direitos e disponibilidade geográfica.
- Testes físicos em Android Chrome/iPhone Safari com zoom, teclado, leitor de tela, microfone e uso de PWA offline.
- E2E HTTPS real com cabeçalhos CSP, ciclo de Service Worker/IndexedDB, restauração e sincronização Firestore; alguns testes locais em Chromium foram bloqueados por política de ambiente.
- Revisão por professor de todas as questões e critérios, amostra de estudantes e calibração CEFR/variedade oral. **Um rótulo editorial C1/C2 não certifica proficiência.**

Nenhuma modificação foi feita no UaiBrain principal e nenhuma publicação está autorizada nesta entrega.
