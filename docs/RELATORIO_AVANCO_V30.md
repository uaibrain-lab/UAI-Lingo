# Relatório de avanço v0.30.0 — conclusão pedagógica parcial do inglês

**Data:** 17/10/2026 · **Publicação:** NÃO realizada · **Prioridade:** inglês A1–C2 · **Francês:** preservado, complementar.

## Resumo da entrega

Em vez de aumentar o número de aulas para melhorar indicadores superficiais, esta entrega acrescenta uma **etapa integradora por faixa CEFR**. O aluno pode praticar leitura, escuta, escrita e produção oral em uma tarefa única, acompanhar correção objetiva e exportar o trabalho para um professor. As questões e passagens são autorais e não repetem os bancos das unidades.

- **6 projetos finais** (A1, A2, B1, B2, C1, C2), cada um com texto original, diálogo e duas atividades de produção livre.
- **42 questões objetivas novas** (24 de leitura e 18 de escuta), todas com quatro alternativas, uma correta e explicação.
- **12 propostas abertas** (6 escritas e 6 orais); checklists por nível; não há nota automática de gramática, fluência ou pronúncia.
- **Transcrição oculta até a correção** para não transformar tarefa auditiva em leitura antes da tentativa.
- **Correção por competência:** leitura em 4 itens, escuta em 3; histórico limitado às dez últimas tentativas; nada é convertido em grau CEFR nem libera lições.
- **Portfólio humano exportável (.md)** com textos e rubricas, histórico objetivo e espaço para avaliação humana. Áudio permanece fora do backup.
- **Auditoria estrutural integral** de 1.333 questões inglesas e 651 francesas, incluindo alternativas duplicadas, ausência de gabarito, IDs repetidos e formato de teoria, diálogo e leitura.
- **Correção de defeito real** no exercício `tobe-q2`: associação ambígua com duas opções idênticas “are”. Agora são frases completas com traduções distintas; IDs e outras 1.332 questões foram preservados.
- Serviço opcional resiliente: se o pacote integrador estiver temporariamente indisponível, as revisões antigas continuam acessíveis.

## Métricas verificáveis

| Indicador | v0.29 | v0.30 |
| --- | ---: | ---: |
| Inglês: unidades | 87 | 87 |
| Inglês: lições | 192 | 192 |
| Inglês: exercícios curriculares | 1.333 | 1.333 |
| Francês: unidades / lições / exercícios | 31 / 93 / 651 | 31 / 93 / 651 |
| Projetos finais integradores por nível | 0 | 6 |
| Questões integradoras objetivas adicionais | 0 | 42 |
| Propostas integradoras abertas adicionais | 0 | 12 |
| Suítes Node de regressão | 34 | **36** |

**Não calcular porcentagem de conclusão pedagógica a partir desses totais.** Os seis exames integradores não validam CEFR, e a escala de 7 itens objetivos é pequena demais para classificação de proficiência.

## Testes executados

- 36/36 suítes Node em processos isolados: **aprovadas**.
- `node tools/build-course-packs.mjs --check`: 12 pacotes e manifesto sem alterações pendentes.
- `node tools/level-milestones-smoke.mjs`: dados, gabaritos, persistência, histórico e portfólio Markdown.
- `node tools/content-quality-smoke.mjs`: 1.984 itens curriculares estruturados analisados, de inglês e francês.
- `python tools/e2e-milestones-dom.py`: Chromium real com módulos e recursos simulados em memória, incluindo viewport de 390 px, correção, ocultação de transcrição, edição e recuperação de respostas.
- Teste HTTP local: recursos principais retornaram 200 e um arquivo ausente retornou 404.
- Chromium sobre `http://127.0.0.1` **NÃO foi possível** (`ERR_BLOCKED_BY_ADMINISTRATOR`); CSP, IndexedDB, Service Worker e Firebase não foram homologados de ponta a ponta.
- Sem teste real em microfone Android/iOS nem parecer de docente.

## Arquitetura e integridade

- Dados editoriais dos projetos: `content/english-milestones.json`, sob pasta publicada. O pacote está incluído no cache offline, sem inferência paga nem download de áudio protegido.
- Módulo de validação e correção: `level-milestones.js`, carregado sob demanda junto com os laboratórios de prática.
- Portfólio salvo em `state.writing`, com chaves `milestone:en-pt-a1:<level>:<part>` que passam no sanitizador. Backup e migração anteriores continuam reconhecendo o novo conteúdo sem mudança de schema.
- Service Worker: cache `uaibrain-linguas-v30a-integrated-milestones`, ativação conservadora, sem `skipWaiting()`/`clients.claim()`.
- O gerador `tools/build-course-packs.mjs` regeu o pacote A1 inglês a partir de `data-source.js`; manteve identificadores. O francês não foi modificado.
- **Sem deploy nem modificações no UaiBrain principal.** Firebase Spark permanece a restrição de custo, mas cotas e segurança dependem de homologação.

## Ainda impede declarar curso concluído

1. Revisão docente de todas as aulas, distratores e tarefas abertas e calibração por habilidade e nível.
2. Fontes autênticas autorizadas e transcritas com diferentes sotaques; voz sintetizada não comprova compreensão de fala humana.
3. Avaliação oral real e redações corrigidas por especialistas, com amostras e consistência entre avaliadores.
4. Pilotos com estudantes, acessibilidade assistiva e homologação de Android/iOS.
5. Testes integrados HTTPS com CSP, Service Worker, IndexedDB e sincronização Firestore.

Leia `MATRIZ_HOMOLOGACAO_INGLES.md` antes de planejar qualquer publicação ou afirmar domínio C2.
