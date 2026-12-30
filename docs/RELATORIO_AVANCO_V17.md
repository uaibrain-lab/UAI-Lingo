# Relatório de desenvolvimento — UaiBrain Línguas v0.17.0

**Estado:** implementação local, sem deploy. Inglês continua como prioridade; francês será o próximo curso, depois da consolidação do inglês. O projeto permanece separado do UaiBrain principal.

## Objetivo e entrega

Aprofundar unidades A2–C2 ainda limitadas a uma aula, criando um segundo momento de ensino por unidade, **sem usar o mesmo texto ou diálogo para treinar e examinar**. As 12 oficinas foram integradas a `context-labs.js`, novo módulo importado pelo catálogo de cursos em `data.js`.

- 12 novas aulas com teoria, três exemplos traduzidos, alertas de erros comuns e tarefa escrita aberta.
- 84 novas atividades práticas (24 questões de interpretação de leitura, 24 de diálogos, 12 conceituais, 12 digitadas e 12 de fala).
- 48 questões inéditas para supertestes (24 leitura, 24 diálogo), mais 24 entradas correspondentes de avaliação curta/nivelamento de unidade. **As questões curtas reutilizam parte do banco novo de prova, não são mais 24 questões inéditas.**
- Os materiais das 12 provas são distintos dos textos e diálogos das respectivas aulas. As avaliações permanecem objetivas, sem atribuição fictícia de nota CEFR à escrita ou à fala.
- Nenhum ID preexistente de unidade, lição ou exercício foi alterado.

### Unidades aprofundadas

| Nível | Unidades | Tópicos |
|---|---|---|
| A2 | u26, u27, u29, u31 | Arranjos futuros; regras e permissões; opiniões fundamentadas; integração narrativa A2 |
| B1 | u34, u41 | Hipóteses no presente; orações relativas e referências em notícias |
| B2 | u43, u44 | Condicionais mistas; discurso relatado e grau de certeza |
| C1 | u38, u46 | Modalidade e compromisso do autor; negociações condicionadas |
| C2 | u47, u48 | Variação dialetal sem estigma; síntese ética de fontes divergentes |

## Medição do progresso

| Indicador | v0.16.0 | v0.17.0 |
|---|---:|---:|
| Unidades no currículo A1–C2 | 87 | 87 |
| Unidades com ao menos uma aula | 87 | 87 |
| Unidades com prova independente | 87 | 87 |
| Lições com teoria | 163 | **175** |
| Atividades práticas | 1.130 | **1.214** |
| Unidades com pelo menos duas lições | 58/87 (66,7%) | **70/87 (80,5%)** |
| Unidades com apenas uma lição | 29 | **17** |
| Suítes automatizadas | 18 | **19** |

| Nível | Com pelo menos 2 lições | Total | Cobertura estrutural mínima |
|---|---:|---:|---:|
| A1 | 16 | 16 | 100% |
| A2 | 15 | 15 | 100% |
| B1 | 11 | 14 | 78,6% |
| B2 | 10 | 14 | 71,4% |
| C1 | 9 | 14 | 64,3% |
| C2 | 9 | 14 | 64,3% |
| **Total** | **70** | **87** | **80,5%** |

**Interpretação:** 80,5% é a proporção de unidades que receberam uma segunda lição. A medida não representa 80,5% de conclusão pedagógica e não comprova proficiência C2. A cobertura de unidades e bancos de avaliação (100%) também é apenas estrutural. A adequação do currículo ao CEFR, a calibração das questões e a proficiência real dos estudantes continuam não validadas.

## Testes, compatibilidade e limitações

- **19 suítes de testes automatizados** aprovadas, incluindo `tools/context-labs-smoke.mjs` e as 18 suítes de regressão.
- Testado: contagem de 87 unidades/175 aulas/1.214 atividades, gabaritos dentro das alternativas, perguntas sem IDs duplicados, materiais independentes na prova, nota de aprovação/reprovação, recomendações de revisão e progresso legado.
- Dispensas antigas permanecem atribuídas às lições que de fato cobriam. Uma aula nova não aparece automaticamente concluída.
- `sw.js` atualizado para `uaibrain-linguas-v17a` e inclusão de `context-labs.js` no cache do aplicativo offline.
- Áudio sintetizado e microfone dependem das capacidades do navegador. Os materiais de vídeo e música do YouTube precisam de internet.
- **Não homologado:** interação visual real em Android e iPhone, teclado virtual, permissões de microfone, reprodução de mídia e avaliação pedagógica por especialistas.

## Próximas prioridades

1. Aprofundar as **17 unidades de B1–C2 com uma única aula**, produzindo novas fontes e exercícios com complexidade progressiva.
2. Expandir os materiais avançados para leitura longa, escuta autêntica, debate e escrita de síntese, muito além de questões objetivas.
3. Validar questões e feedback com revisão editorial e testes com alunos; rever avaliações de escrita e fala sem depender de APIs pagas.
4. Homologar a experiência mobile, áudio, microfone, PWA e offline; revisar Firestore Rules e limites Spark antes de eventual integração.
5. Iniciar francês apenas depois da consolidação do inglês; nunca publicar sem autorização explícita.
