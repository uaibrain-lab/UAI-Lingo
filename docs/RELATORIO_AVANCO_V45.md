# UaiBrain Línguas v0.45.0 — avaliações integradoras do francês

Data: 17/10/2026. Desenvolvimento local, sem deploy.

## Mudança principal

O francês passa a contar com seis avaliações formativas independentes (A1, A2, B1, B2, C1, C2), diretamente na aba **Praticar**, aproximando a cobertura funcional dos projetos finais de inglês.

- Seis leituras autorais, com progressão aproximada de 161 a 370 palavras por texto.
- Seis diálogos originais (6–8 falas), reproduzidos por **síntese de voz do dispositivo**; não substituem gravações humanas autênticas nem certificação de compreensão oral.
- 42 questões objetivas originais: 24 de leitura e 18 de escuta. Cada questão tem gabarito e explicação em português.
- Doze propostas de produção: seis redações e seis tarefas de fala. Para estas últimas, o aplicativo armazena somente uma transcrição ou roteiro, nunca gravações.
- Checklist de autorrevisão, feedback após correção, histórico de até 10 tentativas objetivas por nível, refazer sem perder o histórico e exportação do portfólio em Markdown.
- Exercícios desenhados na sequência conteúdo primeiro → pergunta → opções. A transcrição dos diálogos não é exibida antes de corrigir.
- Correção de isolamento do carregamento opcional: `praticar` e `acervo` agora usam chaves distintas por curso, assim como `conversar` e `escrever`. Trocar francês/inglês não compartilha acidentalmente o módulo opcional.
- Arquivos adicionados: `francais-bilans.js`, `content/french-milestones.json`, `tools/french-bilans-smoke.mjs`, `tools/e2e-french-bilans-dom.py`.
- Cache offline versionado; os dois recursos novos estão no pré-cache da aplicação.

## Qualidade e conteúdo

Os textos tratam de: visita à biblioteca (A1), jardim comunitário (A2), biblioteca de objetos (B1), flexibilidade de horários (B2), ética e arquivo histórico (C1) e limites de indicadores públicos (C2). Cada nível explora vocabulário, interpretação, precisão gramatical e complexidade argumentativa progressivos. **São textos e questões novos, não transcrições dos livros enviados**, que seguem apenas como referência de progressão gramatical. Não foram copiados áudios, canções, vídeos, exercícios ou capítulos protegidos.

A qualidade editorial foi checada por testes de integridade e coerência interna, mas ainda não há parecer de professor de francês sobre cada gabarito, gradação de dificuldade ou alinhamento CEFR. A pontuação objetiva não deve ser usada para certificar nível.

## Preservação e sincronização

- 13 arquivos de pacotes curriculares/conteúdo anteriores comparados com v0.44.0: **13/13 idênticos**.
- Respostas ficam em chaves `milestone:fr-pt-a1:<nível>:<parte>` (`objective`, `history`, `writing`, `oral`, `checks`) dentro de `state.writing` e são elegíveis para o backup e os shards da sincronização manual já existentes.
- Registros em inglês permanecem em `milestone:en-pt-a1:...`.
- `Firebase` segue **sem configuração real** e sem homologação entre dispositivos. Não alegar continuidade remota já operacional.
- Offline: módulos e textos das avaliações são pré-cacheados; leitura e questões independem de internet depois do cache. Síntese de voz requer suporte do navegador/dispositivo e uma voz francesa instalada ou disponibilizada localmente.

## Validação realizada

- Regressão Node: 49/49 suítes aprovadas.
- Teste de navegador Chromium DOM com módulos simulados, 390 px: seis avaliações acessadas, 7/7 C2 com gabarito do pacote, transcrição liberada após correção, gravação de redação/roteiro/checklist, reabertura, exportação e isolamento entre francês e inglês; sem overflow horizontal.
- Regressão de gramática francesa existente: aprovada.
- Regressão de atalhos: 22 verificações aprovadas.
- Regressão de conteúdo→pergunta→alternativas: 18 disposições aprovadas.
- Testes Firebase real, HTTPS/Service Worker/IndexedDB completos, múltiplos dispositivos físicos e professor de francês: **pendentes**.

## Indicadores de desenvolvimento do francês (somente na conversa)

Índice histórico geral permanece **80%**, por manter a metodologia combinada: 30% currículo-base, 20% produção escrita/oral, 20% mídia/escuta, 10% fonética, 10% validação integrada, 10% revisão pedagógica humana. Isto é uma **estimativa de produção planejada**, não de qualidade garantida.

| Dimensão | Estimativa |
| --- | ---: |
| Currículo-base A1–C2 (estrutura) | 100% |
| Conversação e escrita (meta editorial anterior) | 100% |
| Escuta, músicas e vídeos autênticos (meta histórica) | 71% |
| Fonética (meta editorial anterior) | 100% |
| Gramática aplicada (meta quantitativa anterior) | 100% |
| **Avaliações integradoras formativas — nova métrica estrutural** | **100% (6/6 níveis)** |
| Validação técnica integrada (marcos anteriores) | 60% |
| Homologação pedagógica humana | 0% |

A dimensão de avaliações não integra a fórmula histórica, por isso os 80% não sobem automaticamente. A cobertura quantitativa A1–C2 não prova adequação de nível ou qualidade de ensino.

## Próximas prioridades

1. Mais mídia autêntica em francês com origens e permissões verificadas, diversidade de vozes e exercícios próprios (sem redistribuir conteúdo protegido).
2. Melhorar os materiais teóricos, correção por especialistas e calibração das avaliações.
3. Configurar projeto Firebase **independente** do UaiBrain, homologar regras de segurança, login e sincronização com dois dispositivos sem misturar contas e mantendo o Spark.
4. Testes físicos, acessibilidade de leitor de tela, funcionamento integrado offline/online, migração de dados e recuperação de backup.

Nenhum deploy foi executado; UaiBrain principal não foi modificado.
