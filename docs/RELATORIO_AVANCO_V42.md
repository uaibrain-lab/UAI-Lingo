# UaiBrain Línguas — entrega v0.42.0

**Data:** 17/10/2026  
**Base:** v0.41.0  
**Produto:** independente do UaiBrain principal  
**Publicação:** não realizada  
**Custos pretendidos:** R$0/Spark, sujeito às cotas; nenhuma API de IA paga

## Objetivo entregue

Foram utilizados como **referência bibliográfica de progressão**, sem reprodução, os dois PDFs de gramática enviados na conversa. A nova área **Gramática aplicada** reúne:

- 16 oficinas originais, quatro por nível editorial A1, A2, B1 e B2;
- 16 explicações contextualizadas + 32 exemplos em francês com tradução auxiliar;
- 16 blocos de atenção a interferências da língua portuguesa;
- 48 perguntas objetivas autorais com alternativas, gabarito e explicação;
- 16 tarefas abertas de produção escrita;
- reprodução sintetizada opcional dos exemplos com `fr-FR` (dependente de suporte do navegador);
- histórico simples da última correção, opção de refazer, salvamento de texto e exportação `.md` por oficina;
- navegação por toque, mouse e controles nativos de teclado Tab, Shift+Tab e Enter, com foco restaurado após selecionar alternativas.

A seção é disponível somente com o francês ativo, aparece no menu lateral e móvel, abre sob demanda e possui pré-cache offline. **Nenhum dos PDFs acompanha o aplicativo**, e nenhuma questão foi copiada deles.

## Integridade e dados

- Todos os 13 artefatos determinísticos (12 pacotes de níveis e manifesto), inclusive os 651 exercícios franceses e 1.333 ingleses, preservados byte a byte em comparação com a v0.41.0.
- As novas oficinas são atividades **complementares**, não contabilizadas como alterações aos 651 exercícios franceses existentes.
- Respostas são armazenadas em chaves `frgrammar42:<id>:attempt` e `frgrammar42:<id>:production` sob `state.writing` e passam pelo backup normal, pelo armazenamento local e pela modelagem de oito blocos de notas da sincronização **manual** já existente.
- O sincronismo real entre dispositivos, as regras do Firestore e a autenticação não foram homologados: não há configuração Firebase real no pacote. `firebase-config.js` mantém o valor nulo por padrão. Não houve teste em Firebase Emulator.
- 17 materiais externos de áudio/vídeo/música do francês da v0.41.0 foram preservados sem baixar ou incluir mídias protegidas. Não foram adicionados novos links nesta entrega.

## Indicadores transparentes do francês

| Dimensão | V0.41 | V0.42 | Interpretação |
|---|---:|---:|---|
| Estrutura curricular A1–C2 | 100% | 100% | 31 unidades, 93 lições, 651 exercícios |
| Conversação e escrita | 100% | 100% | 24+24 oficinas |
| Escuta/música/vídeo | 71% | 71% | 17/24 recursos-meta |
| Fonética e teoria dos sons | 100% | 100% | 24/24 oficinas |
| Validação técnica integrada | 60% | 60% | 3/5 etapas editoriais anteriores, não Firestore real |
| Homologação pedagógica externa | 0% | 0% | Nenhum professor contratado |
| **Nova dimensão: gramática aplicada** | Não medida | **50%** | 16/32 oficinas de referência editorial planejadas, com expansão C1–C2 e revisões contextualizadas pendentes |

**Índice global histórico comparável: 80%** (arredondado, mesmo peso e mesmo critério da v0.41.0). Não o elevamos porque as dimensões históricas não receberam incremento. **A nova dimensão gramatical de 50% não está no cálculo de 80%.** Uma futura revisão da metodologia poderá incorporar profundidade de gramática, avaliações independentes e uso real de infraestrutura, mostrando claramente a mudança de base; não é uma nota de proficiência.

Os índices editoriais NÃO são certificações ou garantias de qualidade pedagógica. Comparação de volume: 651 exercícios curriculares franceses frente a 1.333 do inglês, além das atividades complementares dos dois idiomas. Esta relação quantitativa não mede equivalência entre currículos.

## Testes executados

- **47/47 suítes Node**: regressão existente e `tools/french-grammar-smoke.mjs`.
- **108/108 arquivos JS/MJS** passaram em `node --check`.
- **54/54 recursos do pré-cache** existem no diretório de entrega.
- `node tools/build-course-packs.mjs --check`: **13 artefatos preservados; 0 diferenças**.
- Chromium DOM 390px **aprovado** para nova gramática, filtros, perguntas, explicações, escrita, persistência, exportação, alternância de idioma e viewport sem overflow.
- Chromium DOM anteriores aprovados: 17 recursos franceses / 24 oficinas de sons, 24 conversas / 24 escritas e 22 verificações de teclado.
- Os testes Chromium dependem de **módulos simulados / dados JSON**, não representam navegador HTTPS+CSP+Service Worker+IndexedDB+Firebase integrado e não incluem Android/iPhone físico.
- As 48 questões foram verificadas por testes estruturais e revisão de autoria, mas **não homologadas por docente francófono**.

## Pendências prioritárias

1. Correção pedagógica de exemplos/gabaritos por profissionais de francês; iniciar amostra de estudo com alunos.
2. Aprofundar A1–C2, com ênfase em B2–C2, competência escrita e coerência da gramática aplicada; a meta de 32 oficinas é editorial e revisável.
3. Completar diversidade de escuta autêntica e recursos audiovisuais com direitos devidamente verificados.
4. Criar projeto Firebase **independente** do UaiBrain principal, configurar Auth e Firestore, testar regras no Emulator, validar dois usuários e sincronização multi-dispositivo com backup/rollback.
5. Testes móveis físicos e de acessibilidade (incluindo leitores de tela).

**Deploy não autorizado e não realizado.**
