# Relatório técnico — UaiBrain Línguas v0.13.0

**Data:** 16 de outubro de 2026  
**Base:** v0.12.0  
**Publicação:** não realizada; módulo independente, sem alterações no UaiBrain principal.

## Resumo executivo

A versão 0.13.0 conclui o trabalho de **separar as provas da prática nas 87 unidades do curso de inglês**. O desenvolvimento não acrescentou novos níveis nem mudou a quantidade de lições; reforçou a integridade da avaliação, mantendo IDs, histórico, nivelamento, supertestes, navegação e possibilidade de estudo offline.

## Novidades implementadas

| Nível | Novas unidades avaliadas | Novos cenários originais | Novas questões |
|---|---:|---:|---:|
| A2 | 6 | 18 | 72 |
| B1 | 4 | 4 | 16 |
| B2 | 6 | 6 | 24 |
| C1 | 6 | 6 | 24 |
| C2 | 6 | 6 | 24 |
| **Total** | **28** | **40** | **160** |

Cada cenário possui um texto autoral, um diálogo escrito para narração pelo dispositivo e quatro perguntas objetivas: duas de leitura e duas de escuta. As avaliações apresentam quatro alternativas por questão e não repetem textos/diálogos das aulas. Em A2, cada uma das três lições de uma unidade recebe cenário próprio. O superteste usa quatro itens por lição e a verificação por unidade usa dois. O nivelamento inicial rápido (nove questões após a autoavaliação) permanece inalterado.

## Percentuais do curso

| Indicador | v0.12.0 | v0.13.0 |
|---|---:|---:|
| Unidades com conteúdo inicial | 87/87 (100%) | **87/87 (100%)** |
| Unidades com provas independentes | 59/87 (67,8%) | **87/87 (100%)** |
| Lições com teoria | 131 | 131 |
| Exercícios de prática | 906 | 906 |
| Questões novas desta etapa | — | **160** |
| Conclusão pedagógica validada até C2 | Não aferida | **Não aferida** |

**Atenção:** 100% representa a existência de conteúdo e de provas distintas da prática, não um curso completo até C2. Faltam muito mais materiais por lição, tarefas autênticas longas, escrita e fala avaliadas com critérios robustos, validação CEFR e testes com estudantes reais. Não existe porcentagem confiável de conclusão pedagógica neste momento.

## Integridade e regressão

- **14/14 suítes automáticas passaram**, incluindo uma suíte nova de cobertura integral de avaliações independentes.
- Checagens: 40 cenários únicos, 40 passagens distintas, 40 diálogos distintos, 160 questões de múltipla escolha com respostas e alternativas distintas, IDs estáveis e ausência de reaproveitamento de textos de treinamento nas novas provas.
- Testes de resultado aprovado/reprovado, revisão após erros, verificação por unidade e manutenção das dispensas e do progresso persistido.
- O cache de arquivos offline foi versionado, incluindo o novo módulo `independent-complete.js`.
- Não foi executada auditoria humana dos enunciados e distratores nem aferição externa de nível CEFR; resultados automáticos não substituem isso.

## Limitações conhecidas

1. Não houve homologação visual de Android/iPhone, de teclado virtual e de uso real do microfone.
2. As vozes de diálogo dependem das capacidades de síntese de voz do dispositivo e não equivalem a gravações humanas naturais com sotaques diversos.
3. As provas objetivas, especialmente C1–C2, ainda são muito curtas para medir compreensão sofisticada e não aferem produção escrita ou oral espontânea.
4. Firebase Auth/Firestore continua opcional e necessita validação de regras de segurança, isolamento de usuários e uso gratuito de cotas antes da publicação.
5. O site é gratuito para o usuário e foi mantido sem dependências de inferência paga. Não houve deploy.

## Próximo foco

Com a cobertura de avaliações independentes concluída, priorizar **profundidade real de ensino**: mais aulas por unidade, materiais orais e escritos extensos, atividades autorais de escrita e expressão oral, rubricas de avaliação, acessibilidade e validação com estudantes. O segundo idioma planejado continua sendo **francês**, depois de consolidar o inglês.
