# UaiBrain Línguas — v0.44.0 — Francês Perfectionnement e revisão de erros

**Data:** 17/10/2026. **Base:** ZIP v0.43.0. **Estado:** funcionalidade local implementada e testada; sem deploy; produto separado do UaiBrain principal.

## Entrega

- **12 oficinas inéditas de gramática francesa** (4 B2, 4 C1, 4 C2) com teoria própria, contraste com o português, erros comuns, 24 exemplos bilíngues, 36 questões objetivas autorais, 12 tarefas de produção livre e 36 critérios de autorrevisão.
- **Total atual de gramática aplicada: 47 oficinas / 141 questões / 47 tarefas abertas**, com cobertura por nível A1 4, A2 4, B1 4, B2 8, C1 12 e C2 15.
- A interface tem botão **“Revisar erros (N)”**, que filtra oficinas verificadas com pelo menos uma incorreção e sinaliza quantas perguntas precisam de revisão. Pode ser combinado com nível CEFR editorial e fornece estado vazio explicativo. Não se apaga nem se reescreve o registro para consultar as pendências.
- Atualizado o pré-cache de PWA para `uaibrain-linguas-v440-french-perfectionnement`; o motor de atualização natural é preservado, sem `skipWaiting` forçado.
- **Sem alteração do conteúdo curricular existente:** inglês 87 unidades/192 lições/1.333 exercícios e francês 31 unidades/93 lições/651 exercícios permanecem preservados, assim como identificadores das antigas 35 oficinas.

## Fonte e direitos

Consultado o PDF de 2019 de Grégoire/Kostucki para tópicos e organização pedagógica, **sem reprodução de páginas, questões ou trechos**. O aviso de licença no arquivo fornecido refere-se a uso privado no Institut français de Milan e não autoriza publicação pelo projeto. Consulte `REFERENCIAS_GRAMATICA_V44.md`.

## Progresso francês — apenas relatório/conversa

| Dimensão | v0.43.0 | v0.44.0 | Base |
|---|---:|---:|---|
| Currículo estrutural A1–C2 | 100% | 100% | 31 unidades, 93 lições, 651 exercícios |
| Conversação e escrita | 100% | 100% | 48 oficinas de produção |
| Escuta, músicas e vídeos | 71% | 71% | 17 de 24 fontes-meta |
| Fonética | 100% | 100% | 24 de 24 oficinas-meta |
| Gramática aplicada, meta quantitativa | 100% | 100% | 47/32 oficinas; indicador limitado a 100% |
| Validação técnica integrada (histórica) | 60% | 60% | 3 de 5 eixos; Firebase real e testes físicos não homologados |
| Homologação pedagógica humana | 0% | 0% | Nenhuma avaliação docente externa |
| **Índice global histórico ponderado** | **80%** | **80%** | 30% currículo, 20% oficinas, 20% escuta, 10% fonética, 10% validação, 10% homologação; **gramática não integra esta fórmula** |

Os 80% são uma estimativa **de realização do plano editorial histórico**, e não de equivalência demonstrada ao inglês nem de competência C2. A nova profundidade gramatical é registrada separadamente.

## Evidências de regressão

- **48/48 suítes Node passaram** (`python tools/run-smokes-v37.py`), incluindo `tools/french-perfectionnement-smoke.mjs`.
- **Chromium DOM, 390 px:** filtros B2/C1/C2 e revisão de erros; oficina nova C2; correção 3/3; salvamento, recuperação e exportação; conteúdo antes das perguntas; isolamento do inglês; sem overflow.
- **Chromium DOM adicional:** 22 verificações de teclado (1–4, Enter, setas, Esc e proteção de escrita); 24 oficinas de conversação e 24 de escrita; 18 arranjos de contexto/pergunta/alternativas.
- **14/14 artefatos curriculares idênticos** à v0.43.0 (13 arquivos JSON sob content/ mais manifesto); `node tools/build-course-packs.mjs --check` verificou 13 artefatos determinísticos sem mudanças.
- **56/56 recursos do pré-cache existem**; sintaxe de arquivos JS/MJS inspecionada com `node --check`.
- ZIP testado quanto a integridade e ausência de caminhos externos.

## Não homologado / pendente

- Avaliação docente de correção linguística, itens de múltipla escolha, profundidade e correspondência de nível C1/C2.
- Firebase Auth/Firestore com projeto independente real, regras no Emulator, sincronização e conflito em dois dispositivos, migração entre origens.
- Navegação real em HTTPS com CSP, Service Worker e IndexedDB no mesmo navegador e Android/iPhone físicos.
- Auditoria da licença de cada mídia externa (não redistribuí-las), diversidade do francês falado e avaliação independente de compreensão oral avançada.

**Sem deploy autorizado ou executado. Custo-alvo R$0 sob cotas Spark.**
