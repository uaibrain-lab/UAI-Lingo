# UaiBrain Línguas v0.50.0 — precisão avançada e percurso francês

**Data:** 17/10/2026. **Base:** v0.49.0. **Execução:** alterações locais; nenhuma publicação.

## Entrega

- **9 novas oficinas autorais** (5 B2, 1 C1, 3 C2); total **76 oficinas**, **228 perguntas objetivas** e **76 propostas livres**. Novas oficinas com **27 questões**, respostas explicadas, teoria contextualizada, exemplos bilíngues, cuidados com transferência do português e produções abertas. Oficinas C1/C2 com 3 critérios de autorrevisão.
- Assuntos: passé simple, futur antérieur, foco c’est… qui/que, nominalização, registros de língua, inversão nas perguntas, concordância de particípio composto, pontuação e homófonos. Aulas e respostas são inteiramente originais.
- **9 novas lições curriculares vinculadas** à oficina pertinente: a matriz passa de **71/93** para **80/93 (86,0%)**, com **94** links curados e **13** lacunas identificadas. 13 lições demandam trabalho lexical/cultural/estilístico e não receberam vínculos gramaticais indiscriminados.
- Novos IDs prefixados `precision-`; os 67 IDs e o namespace `frgrammar42` anteriores permanecem. Nenhuma conclusão curricular automática. O conteúdo antigo, as aulas do inglês, os fluxos de teclado e as regras de tela não foram alterados.

## Percentuais (somente na conversa)

| Dimensão | v0.49.0 | v0.50.0 | Critério |
|---|---:|---:|---|
| Estimativa histórica global de desenvolvimento do francês | 86% | **86%** | Mesma ponderação editorial; não mede qualidade certificada |
| Lições com ligação temática de gramática | 71/93 = 76,3% | **80/93 = 86,0%** | Ao menos uma oficina tematicamente pertinente |
| Homologação pedagógica independente | 0% | **0%** | Nenhum professor homologou os gabaritos |
| Validação técnica integrada | 60% | **60%** | Não realizada homologação SW/IndexedDB/Firebase real |

Currículo francês existente: **31 unidades, 93 lições, 651 exercícios**; inglês existente: **87 unidades, 192 lições, 1.333 exercícios**. Amostras não certificam nível CEFR.

## Testes executados

- **53/53 suítes Node aprovadas** (`python tools/run-smokes-v37.py`). Nova suíte `french-precision-smoke.mjs` cobre nove módulos, gabaritos, vínculos pertinentes e chaves legadas.
- **121/121 arquivos JS/MJS** válidos com `node --check`.
- **62/62 recursos de pré-cache** encontrados; cache versionado para v0.50.0, incluindo `francais-grammaire-precision.js`.
- **14/14 arquivos JSON curriculares/de dados** idênticos à v0.49.0 por SHA-256.
- **Chromium simulado 390 px:** catálogo de gramática, oficina C2 nova, correção, rascunho, reabertura, exportação, alternância inglês/francês e ausência de overflow. Regressão dos vínculos lição→oficina→lição aprovada.
- **Chromium DOM:** seis avaliações de francês, 22 verificações de teclado e 18 combinações conteúdo→pergunta→alternativas aprovadas.

Limites: os testes Chromium carregam módulos simulados. **Sem testes end-to-end reais de Firebase, HTTPS/Service Worker/IndexedDB combinados, dispositivos físicos ou links de mídia atualizados.** Não foram feitas alterações em credenciais, contas externas, Firestore Rules ou deploy.

## Direitos autorais e fontes

Referência de escopo pedagógico: os volumes *Grammaire progressive du français* (CLE), débutant, intermédiaire, avancé e perfectionnement B2–C2. **Não se incluem os PDFs nem se copiam textos, ilustrações ou exercícios**. Novos exemplos e atividades são de autoria própria para o aplicativo.

## Próximos passos

1. Planejar recursos não gramaticais para as 13 lições: lexicologia, collocations, falsos cognatos, cultura francófona, gêneros de fala, literatura, ironia e neologismos.
2. Revisar com um professor os exemplos e gabaritos existentes e avaliar o contraste A1–C2 em tarefas abertas.
3. Homologar Firebase independente no Emulator com duas contas, conflitos, histórico grande e backups; preservar política de custo R$0 e não publicar sem aprovação explícita.
