# UaiBrain Línguas v0.51.0 — oficinas de léxico e cultura francesa

**Base:** v0.50.0. **Tipo:** patch local, sem deploy. **Projeto:** aplicativo independente do UaiBrain principal.

## 1. Escopo implementado

- 13 oficinas autorais contextuais para 13 lições francesas sem reforço gramatical diretamente adequado, completando a matriz **80 reforços gramaticais + 13 contextuais = 93/93 lições com ao menos um recurso temático**.
- 39 questões de leitura/interpretação, todas com quatro alternativas, resposta específica, gabarito e explicação. 13 tarefas de produção escrita e 39 orientações de autorrevisão. Glossário de três termos por texto (39 entradas didáticas).
- Metadados compactos em `francais-culture-parcours.js`; textos carregados sob demanda em `francais-lexique-culture.js`, incluídos no pré-cache PWA.
- Nova seção **Léxico e cultura** (desktop e atalho na jornada do francês, sem adicionar outro ícone à barra móvel já ocupada). Filtros por nível e categoria: cotidiano, profissional, léxico, pragmática, cultura e literatura.
- Nas lições relevantes, botão contextual para abrir a oficina e retornar à teoria. **Preservação dos rascunhos e critérios** da lição ao navegar; escrita contextual salva em `state.writing` sob prefixo `frculture51:` e compartilhada pelo backup e pela sincronização manual preparada no código.
- Ordem pedagógica: **texto contextual → perguntas → escrita e autorrevisão**; teclas 1–4, Enter, Esc, Tab e setas entre alternativas, sem capturar digitação em campos de texto.
- Correção por critérios somente das questões fechadas; escrita livre sem nota e sem certificação CEFR. Resultados independentes de XP e conclusão de lições.

### Distribuição das 13 oficinas

| Nível | Quantidade | Foco |
|---|---:|---|
| A1 | 1 | Tempo e previsão meteorológica |
| A2 | 2 | Comunicação na consulta e rotina profissional |
| B1 | 0 | Sem lacunas não gramaticais na matriz anterior |
| B2 | 1 | Expressões idiomáticas em contexto |
| C1 | 6 | Collocations, falsos cognatos, ironia, mediação, francofonia e literatura |
| C2 | 3 | Precisão lexical, provérbios e mudança linguística |

Os textos da oficina são **autorais e ficcionais**, sem reprodução das obras CLE, letras de músicas, diálogos externos ou transcrições protegidas. Os quatro livros CLE seguem somente como referência pedagógica geral de gramática. A oficina de francofonia enfatiza a diversidade e exige fontes explícitas para afirmações sobre populações reais.

## 2. Indicadores — apenas para o relatório e a conversa

| Área | v0.50.0 | v0.51.0 | Critério |
|---|---:|---:|---|
| Índice global histórico estimado do francês | 86% | **86%** | Ponderação original: currículo 30%, oficinas 20%, mídias 20%, fonética 10%, testes integrados 10%, homologação humana 10% |
| Ligações temáticas de gramática | 80/93 (86,0%) | **80/93 (86,0%)** | Reforço gramatical pertinente, sem inflação artificial |
| Ligações lexicais/culturais | 0/93 | **13/93 (14,0%)** | Apenas as lacunas realmente não gramaticais |
| Cobertura combinada por algum reforço | 80/93 (86,0%) | **93/93 (100%)** | Pelo menos um recurso contextual ou gramatical; não significa proficiência ou suficiência didática |
| Validação técnica integrada | 60% | 60% | Firebase/HTTP/PWA integrados não homologados |
| Homologação pedagógica humana | 0% | 0% | Pendente revisão independente por professor/a |

Francês: currículo preservado com **31 unidades, 93 lições e 651 exercícios curriculares**; 76 oficinas gramaticais com 228 questões adicionais; 13 oficinas contextuais com 39 questões novas; 24 mídias externas de escuta mantidas. Inglês: currículo preservado com **87 unidades, 192 lições e 1.333 exercícios**. Os módulos possuem modalidades diferentes; totais brutos não devem ser tratados como prova de equivalência de níveis.

## 3. Testes e integridade

- **54/54 suítes Node** aprovadas via `python tools/run-smokes-v37.py`. Nova suíte `french-culture-smoke.mjs` confere as 13 ligações, 39 gabaritos, persistência de chaves e respeito aos 80 vínculos gramaticais anteriores.
- **Chromium DOM 390 px, com módulos e pacotes simulados:** nova oficina A1, retorno à lição com rascunho/critério, correção, recuperação e exportação de Markdown, oficina C2, teclas 1–4/Enter, navegação inglês/francês, sem overflow.
- Regressões Chromium DOM antigas: oficinas gramaticais e ponte curricular, seis avaliações A1–C2, 22 verificações de teclado e 18 variações de ordem conteúdo/pergunta/alternativas.
- **17/17 arquivos JSON não-package** da v0.50.0 preservados byte a byte; `package.json` atualizado para 0.51.0.
- Prefixos de armazenamento legados de gramática, bilans e cursos preservados; nenhum `state.schemaVersion` modificado.
- Service Worker `uaibrain-linguas-v510-culture`, sem `skipWaiting()` ou `clients.claim()` forçados. As duas novas dependências JS estão no SHELL e as mídias externas permanecem somente nos sites oficiais.

## 4. Limites e próximos passos

1. **Homologação pedagógica humana não iniciada.** Validar estruturas de contraste com português, gabaritos, vocabulário, interpretação literária e adequação das atividades à faixa CEFR.
2. **Firebase independente ainda não configurado nem testado em duas contas/dispositivos.** Preparação de login e sincronização manual permanece; ninguém deve presumir que os dados estão sincronizados até ver a confirmação real. Não publicar sem autorização.
3. Testar origem HTTPS, Service Worker real, IndexedDB e backup/restauração real no mesmo navegador/entre dispositivos; testes Chromium atuais usam pacotes simulados.
4. Testar leitor de tela e celulares físicos; confirmar disponibilidade dos 24 recursos audiovisuais externos e licenças de cada fonte.
5. Em entregas futuras, ampliar profundidade e exemplos graduados, não apenas a contagem de módulos.

**Nenhum deploy foi executado, nenhuma conta externa foi utilizada e o UaiBrain principal não foi alterado.**
