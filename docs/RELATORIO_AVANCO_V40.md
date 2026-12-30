# UaiBrain Línguas v0.40.0 — Paridade das oficinas francesas, interface e teclado

**Data:** 17/10/2026  
**Base:** versão v0.39.0 recebida anteriormente  
**Publicação:** nenhuma; nenhuma mudança no aplicativo principal UaiBrain  
**Objetivo:** continuar a aproximar a experiência de francês da de inglês, preservando os cursos e dados históricos.

## 1. O que foi efetivamente implementado

### Ampliação autoral do francês

- Conversação guiada A1–C2: de **12 para 24 cenários**, de 36 para **72 turnos**, com **4 cenários por nível**. Os novos contextos incluem café, biblioteca, farmácia, casa compartilhada, voluntariado, imprevisto cultural, mobilidade, jornalismo, acessibilidade, pesquisa, ética algorítmica e patrimônio. Cada cenário mantém 3 estímulos, orientações e possíveis respostas autorais.
- Escrita A1–C2: de **12 para 24 propostas**, **4 por nível**; cada tarefa inclui situação, objetivo, três passos de planejamento, três critérios de autorrevisão e um modelo ilustrativo. A primeira versão, a reescrita e a reflexão mantêm chaves persistentes anteriores.
- **Total de oficinas produtivas (conversa + escrita): 48**, atingindo a meta editorial de quantidade usada no acompanhamento. Não significa que as oficinas tenham sido homologadas quanto à adequação CEFR.
- Fonética: de **16 para 24 oficinas autorais**. As 8 novas trabalham letras finais, elisão de artigos, vogais nasais, liaison de pronomes, /s/ e /z/, inversão em perguntas, liaison de adjetivos e fronteiras prosódicas. Questões objetivas trazem gabaritos e explicações e não se apresentam como medida de pronúncia.
- Escuta externa: **11 fontes** preservadas. Não foram copiadas nem redistribuídas mídias de terceiros. A disponibilidade dos áudios depende do provedor e de internet. A classificação regional refere-se ao tema/local da fonte, não a um suposto detector de sotaques.

### Polimento visual e experiência do aluno

- Hierarquia de cartões, legibilidade de passagens, limites de largura de leitura, contraste de estados selecionados, áreas clicáveis, foco visível e bordas/coerência entre os temas claro e escuro.
- Melhoria responsiva para 390 px, com proteção contra rolagem horizontal e controles mais legíveis. Respeito à preferência de movimento reduzido.
- Introdução do catálogo francês mais objetiva, com ressalvas de metodologia em `<details>` recolhível; o aluno vê primeiro o que fazer.
- Acesso por habilidade (conversar, escrever, escutar/pronunciar) na página inicial do francês; o botão complementar da capa passa a abrir a escuta.
- Link “Pular para conteúdo principal” quando navegado pelo teclado; os componentes de lições e avaliações usam `id="main"`.
- **A ordem conteúdo → pergunta → alternativas introduzida na v0.37.1 foi preservada.**
- Nenhum gráfico ou porcentagem de **desenvolvimento do produto** foi colocado no aplicativo (somente será comunicado nas conversas/relatórios). O progresso **de aprendizagem do estudante**, já existente no app, é independente.

### Navegação por teclado

- **1, 2, 3 ou 4** selecionam alternativas nas lições, testes e exercícios objetivos de fonética, onde houver 4 opções. Após seleção via número, o foco vai para Verificar/Próxima, sem ativar essa ação sozinho.
- **Enter** verifica uma resposta já escolhida ou avança após feedback; nas avaliações, só avança depois de haver resposta. Não transmite ou avança uma questão ainda incompleta.
- **Setas** movem o foco entre alternativas de um mesmo conjunto, sem escolher automaticamente.
- **Tab/Shift+Tab** usam navegação nativa entre botões e campos.
- **Escape** cancela o modal de confirmação aberto, sem executar a ação destrutiva. O foco anterior é restaurado quando possível.
- Com o foco em **input/textarea/select/contenteditable**, atalhos globais não interrompem a digitação. Ctrl+Enter da resposta de texto em lição continua disponível conforme fluxo anterior. Teclas com composição IME, modificadores e repetição não acionam shortcuts globais.
- Atalhos são apresentados em pistas visíveis nas áreas aplicáveis. Módulo separado e cacheado: `keyboard-navigation.js`.

## 2. Progresso do desenvolvimento do francês (estimativa editorial)

| Dimensão | v0.39.0 | v0.40.0 | Critério |
|---|---:|---:|---|
| Currículo A1–C2 (cobertura estrutural) | 100% | **100%** | 31 unidades, 93 lições, 651 exercícios curriculares preservados |
| Conversação e escrita | 50% | **100%** | 48 oficinas/48 metas quantitativas; sem revisão humana |
| Escuta autêntica | 46% | **46%** | 11 fontes/24 meta editorial; mídias externas exigem internet |
| Fonética/teoria da pronúncia | 67% | **100%** | 24 oficinas/24 meta editorial; sem avaliação acústica |
| Validação técnica integrada | 60% | **60%** | Três de cinco etapas; testes simulados não substituem homologação HTTP/HTTPS+PWA+Firebase e dispositivos reais |
| Revisão pedagógica especializada | 0% | **0%** | Nenhum parecer de professor/linguista homologando o curso |

Pesos do índice mantidos desde v0.38: currículo 30%, oficinas 20%, escuta 20%, fonética 10%, validação técnica 10%, revisão humana 10%. **Cálculo: 30 + 20 + (11/24×20) + 10 + (3/5×10) + 0 = 75,17% ≈ 75%.** Comparação: **62% → 75% (+13 pontos percentuais arredondados)**. Não se trata de certificado CEFR, avaliação da qualidade didática nem de quantidade suficiente para C2. Concluir uma meta editorial de quantidade não torna o ensino completo.

O inglês continua contendo **87 unidades / 192 lições / 1.333 exercícios**, enquanto o francês contém **31 / 93 / 651**. A diferença de quantidade absoluta continua relevante, mas não é uma equivalência direta de qualidade; são necessárias mais lições, leituras extensas, escuta e avaliações independentes em francês para chegar ao objetivo de paridade plena.

## 3. Regressão e integridade

- **45/45 suítes Node**, incluindo `tools/keyboard-navigation-smoke.mjs` (política de atalhos, segurança ao digitar, confirmação, integração no cache).
- Chromium DOM simulado, viewport 390 px: fluxo de **24 conversas + 24 escritas**, histórico de escrita e isolamento en/fr; acervo de 11 escutas + 24 fonéticas; **22 verificações reais de teclas** (fr/en, Enter, 1–4, setas, Escape e proteção do textarea); **18 layouts conteúdo/pergunta/alternativas** em lições, avaliações e revisão, sem rolagem horizontal. Também passaram a regressão dos níveis A1/C2 carregados sob demanda, acervo inglês e análise de escrita.
- `node tools/build-course-packs.mjs --check`: **13 artefatos determinísticos verificados**, zero mudanças.
- **15 arquivos de currículo e manifesto comparados por SHA-256** com a v0.39.0: idênticos. IDs e progresso legado são preservados; não há reset automático das respostas.
- **52 entradas do pré-cache presentes** na árvore. O nome do cache muda para `uaibrain-linguas-v400-french-parity-keyboard`; SW continua sem `skipWaiting` ou `clients.claim`.
- Testes de Chromium usam scripts por Blob para contornar bloqueio de localhost; **não homologam** rede, CSP, Service Worker, IndexedDB e Firebase funcionando juntos. Testes reais Android/iPhone, teclado físico/virtual e leitores de tela continuam pendentes.

## 4. Limites e próximos incrementos, sem trocar de prioridade

1. Desenvolver bancos de avaliação franceses independentes das questões de prática, por nível e habilidade, com distratores revisados. Não confundir resultado de múltipla escolha com avaliação CEFR.
2. Ampliar escuta humana com mais materiais autenticados (meta editorial 24), diversidade de situações francófonas e transcrição verificável, preservando os direitos autorais.
3. Aumentar profundidade curricular do francês além das 651 práticas existentes, incluindo leituras longas, mediação, escrita e tarefas orais C1/C2, sem gerar conteúdo repetitivo para inflar números.
4. Homologar por professor(a) de francês; calibrar rubricas, respostas, qualidade dos distratores e distribuição por nível. Avaliar produção oral e escrita com método humano verificável.
5. Validar PWA e teclado em navegador real com HTTP/HTTPS, CSP, IndexedDB, Service Worker, Firebase e testes físicos mobile. Sem autorização de deploy, nenhuma publicação.

**Sem alterações nas fontes do inglês, sem uso de IA paga, sem deploy.**
