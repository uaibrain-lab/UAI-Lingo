# UaiBrain Línguas — v0.43.0 — Francês avançado

**Base:** ZIP v0.42.0 fornecido na conversa. **Data:** 17/10/2026. **Estado:** implementação e regressão locais; sem deploy. **Produto independente do UaiBrain principal**.

## Entrega funcional

- Nova biblioteca `francais-grammaire-avance.js` com 19 oficinas C1/C2 originais, 57 questões, 38 exemplos contextualizados, 19 tarefas abertas e 57 critérios de autorrevisão.
- Total de gramática aplicada: 35 oficinas A1–C2, 105 questões, 70 exemplos e 35 produções livres. A meta editorial histórica de 32 oficinas foi atingida/superada; isso não é homologação do conteúdo.
- Filtro por A1, A2, B1, B2, C1, C2; conteúdo → perguntas → produção; critérios em bloco recolhível, sem correção automática nem nota de proficiência.
- Exportação Markdown inclui critérios de autorrevisão das produções avançadas. TTS fr-FR condicional ao navegador.
- Mantidas **as chaves legadas** `frgrammar42:<id>:attempt|production` sob o estado de escrita, com backup e a estrutura já preparada para sincronização manual. A versão Firebase real continua **não homologada**.
- Novo módulo incluído no pré-cache offline, com atualização natural de SW (`uaibrain-linguas-v430-french-advanced-grammar`). Multimídia externa continua online e não foi copiada.

## Referências e copyright

O terceiro PDF enviado, de Michèle Boularès e Jean-Louis Frérot, é utilizado somente como referência de organização temática. Nenhuma página, texto, atividade ou imagem do livro está distribuída. Leia `REFERENCIAS_GRAMATICA_V43.md`.

## Indicadores transparentes do francês

| Indicador | v0.42.0 | v0.43.0 | Critério |
|---|---:|---:|---|
| Currículo A1–C2 estrutural | 100% | 100% | 31 unidades, 93 lições, 651 exercícios curriculares mantidos |
| Conversação e escrita | 100% | 100% | 24+24 oficinas de produção |
| Escuta, música e vídeo | 71% | 71% | 17/24 materiais-meta editoriais |
| Fonética | 100% | 100% | 24/24 oficinas |
| Gramática aplicada (dimensão separada) | 50% | **100%** | 35 oficinas/32 meta; indicador limitado a 100%, não certifica qualidade |
| Validação técnica integrada | 60% | 60% | Critério histórico 3/5; sem Firebase real ou celulares físicos |
| Revisão docente externa | 0% | 0% | Nenhuma homologação por professor(a) |
| **Índice global histórico comparável** | **80%** | **80%** | Ponderação antiga exclui gramática; não inflar o índice sem revisar base |

A cobertura dos assuntos ainda não equivale à profundidade necessária para uma certificação C2. Qualidade de exemplos e distractores requer revisão profissional independente.

## Validações

- 47/47 suítes Node (filtro, modelo, compatibilidade, pré-cache e regressões).
- Chromium DOM simulado a 390 px: 35 oficinas, filtro C1=8 / C2=11, teoria → perguntas → escrita, correção, autorrevisão, exportação, persistência e isolamento inglês/francês aprovados.
- Navegação por teclado: 22 verificações Chromium; 24 conversas + 24 escritas: testes Chromium aprovados.
- 13 artefatos curriculares gerados preservados (`node tools/build-course-packs.mjs --check`); 12 pacotes de níveis e manifesto sem mudanças.
- Sintaxe dos módulos JS/MJS e pré-cache inspecionados no fechamento do pacote.
- **Não homologados:** HTTPS+CSP+Service Worker+IndexedDB de ponta a ponta, Firebase Auth/Firestore Emulators, sincronização real de dois usuários/dispositivos, Android/iPhone físico, conformidade docente da gramática.

## Trabalho prioritário futuro

1. Revisão linguística independente, com correção específica de gabaritos, plausibilidade de alternativas, exemplos, uso de registros e alinhamento CEFR.
2. Avaliações francesas mais independentes (não reutilizar questões de treino), prática com fala humana e escuta C1/C2 diversa e licitamente vinculada.
3. Projeto Firebase independente: configurar manualmente credenciais e regras, validar emuladores e migração controlada do progresso antes de autenticação real em produção.
4. E2E em HTTPS real e dispositivos físicos, testes de acessibilidade com teclado e leitores de tela.

**Custo pretendido R$0, condicionado às cotas Firebase Spark; sem deploy.**
