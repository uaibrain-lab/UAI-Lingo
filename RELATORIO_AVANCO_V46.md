# UaiBrain Línguas v0.46.0 — escuta francesa autêntica e guias pedagógicos

**Situação:** implementação local concluída em 17/10/2026, sem deploy. UaiBrain Línguas continua um projeto independente do UaiBrain principal, preparado para Firebase próprio; o Firebase real não foi habilitado nem homologado.

## Entregas

- Sete atividades autorais novas usando links oficiais da TV5MONDE: três clipes musicais, duas reportagens, uma entrevista e um documentário.
- Acervo francês: **17 → 24 materiais de escuta/mídia**; músicas com atividades: **6 → 9**; demais audiovisuais: **11 → 15**.
- As sete atividades possuem três passagens orientadas de compreensão e um guia teórico específico (conceito, explicação, contraste e aplicação). Analisam elisão, liaison, nasalidade, perspectiva narrativa, causalidade, atribuição de fontes e modalização.
- Filtros combinados por **nível A1–C2** e por **tipo de mídia** (todas/músicas/vídeos e entrevistas); controles acessíveis com teclado.
- Material C1/C2 usa fontes originalmente classificadas como B2 e explicita essa diferença. Uma atividade B1 usa fonte A2; o nível da tarefa não é certificação do vídeo ou do aluno.
- As sete fontes são links externos. **Não** há cópia, redistribuição nem hospedagem de mídia, clipe, letra, transcrição ou exercício de terceiros. Mídia requer internet; guias autorais, questionários existentes e registros escritos permanecem disponíveis offline após o cache.
- Diário de escuta, hipóteses, evidências e limites salvam nas mesmas chaves estáveis anteriores (`francais38:fr-pt-a1:listen:<id>:<campo>`), sem migração ou exclusão de progresso; exportação Markdown preservada.

## Indicadores franceses (somente na conversa/relatório)

Índice histórico ponderado: **80% → 86%** (estimativa quantitativa, não conclusão pedagógica certificada). Mesma fórmula: currículo-base 30%, produção 20%, escuta/mídia 20%, fonética 10%, homologação técnica 10%, revisão humana 10%. Na v0.46: 30 + 20 + 20 + 10 + 6 + 0 = **86**.

| Área | v0.45 | v0.46 | Limite de interpretação |
|---|---:|---:|---|
| Currículo-base estrutural A1–C2 | 100% | 100% | 31 unidades, 93 lições e 651 exercícios, não equivalência com inglês (1.333) |
| Conversação/escrita, meta anterior | 100% | 100% | 48 oficinas; tarefas abertas sem correção docente |
| Escuta/mídia, meta editorial de 24 materiais | 71% | **100% (24/24)** | Meta quantitativa; materiais externos e níveis diversos |
| Fonética, meta editorial anterior | 100% | 100% | 24 atividades; sem medição acústica da fala |
| Gramática aplicada, métrica extra | 100% | 100% | 47 oficinas; falta revisão especializada |
| Avaliações integradoras, métrica extra | 100% | 100% | Seis níveis com avaliações formativas, não certificados |
| Validação técnica integrada | 60% | 60% | Firebase, HTTPS/SW, celular físico pendentes |
| Revisão pedagógica humana | 0% | 0% | Revisão por professores ainda não executada |

## Integridade e testes

- Regressão Node: **49/49 suítes aprovadas**.
- Chromium DOM 390px com mocks: catálogo de 24 mídias, filtros por formato e nível, nova música B1 e documentário C2, teoria, link externo seguro, diário salvo/reaberto, exportação, troca francês↔inglês e ausência de overflow. **Não equivale a reprodução real do vídeo**.
- Regressões Chromium separadas: seis avaliações francesas, 47 oficinas gramaticais, 24 oficinas de conversação e 24 de escrita, 22 verificações de teclado e 18 disposições conteúdo→pergunta→alternativas.
- **14/14 arquivos de conteúdo (`content/`) byte a byte idênticos à v0.45.0**, incluindo os currículos e os dois manifestos de projetos finais. Configuração Firebase, sincronização, conta e armazenamento de progresso existentes sem alterações.
- Service Worker atualizado de `v450-french-bilans` para `v460-authentic-fr` para versionar o cache; preserva modelo de ativação natural e cache sob demanda.
- Testes pendentes: reprodução real das sete mídias em ambiente do estudante, Firebase Emulator/real com duas contas, HTTP(S)/Service Worker/IndexedDB completos, testes Android/iPhone físicos, leitor de tela e validação linguística por professor.

## Política legal e financeira

Fontes em `FONTES_FRANCES_V46.md`. Nenhuma mídia protegida foi incorporada ao ZIP. O uso de links oficiais não implica licença de redistribuição. Meta de custo operacional R$0/Spark, sem serviços pagos de IA, sem nova dependência externa e sem deploy.

## Próximo passo

Revisar os 24 materiais com usuários e docentes; ampliar a profundidade das leituras e qualidade dos gabaritos C1/C2; homologar o projeto Firebase independente e a migração dos registros locais entre dispositivos sem mistura de contas. Distinguir sempre meta de produção de qualidade pedagógica.
