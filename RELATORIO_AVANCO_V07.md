# Relatório de avanço — UaiBrain Línguas v0.7.0

Data: 16/10/2026. Base: v0.6.0. Publicação: não realizada.

## Evolução numérica (verificada no código)

| Indicador | v0.6.0 | v0.7.0 | Evolução |
|---|---:|---:|---:|
| Unidades com conteúdo inicial | 64 | **87** | +23 |
| Lições | 100 | **123** | +23 |
| Exercícios internos | 689 | **850** | +161 |
| Perguntas de prova independentes nas novas unidades | 0 | **92** | +92 |
| Mapa curricular preenchido | 73,6% | **100,0%** | +26,4 p.p. |
| Unidades com exames inéditos | 0 | **23** | 26,4% do total |

| Nível | Disponíveis / previstas | Cobertura estrutural |
|---|---:|---:|
| A1 | 16/16 | 100% |
| A2 | 15/15 | 100% |
| B1 | 14/14 | 100% |
| B2 | 14/14 | 100% |
| C1 | 14/14 | 100% |
| C2 | 14/14 | 100% |
| **Total** | **87/87** | **100%** |

## Como interpretar os números

**100% mede apenas se cada unidade tem material inicial. Não é a porcentagem de inglês ensinado, nem da formação de um aluno C2.** Muitas unidades, sobretudo B1–C2, ainda têm só uma aula com sete exercícios. Os textos e diálogos são originais e úteis para prática, mas não constituem por si um curso completo de proficiência avançada.

A medição de **26,4%** é a proporção de unidades com banco de avaliação independente da prática: 23/87. Não mede qualidade integral dessas provas. A homologação pedagógica externa formal continua em **0/87**; isso significa que nenhuma unidade foi auditada externamente, não que a qualidade pedagógica seja nula. Um percentual geral de conclusão pedagógica **não é estimável honestamente agora**.

## Alterações de arquitetura e qualidade

1. Novo módulo `final-english-units.js` com 23 unidades completas **na estrutura técnica**, conteúdo original e provas inéditas.
2. `learning.js` usa bancos independentes onde disponíveis; não recorre silenciosamente a perguntas treinadas quando o banco novo é inválido.
3. `app.js` exibe alternativas embaralhadas sem trocas durante a questão e revela as correções somente após a conclusão da prova.
4. O texto da interface passou a dizer “critério do teste atingido”, evitando o uso indevido de “domínio” ou “C2 certificado”.
5. Cache offline incrementado para incluir os novos scripts e invalidar a versão anterior.
6. IDs anteriores preservados para continuidade dos progressos existentes.

## Testes e ressalvas

**Aprovadas sete suítes** (`app-smoke`, `comprehension-smoke`, `final-curriculum-smoke`, `learning-smoke`, `music-smoke`, `smoke`, `youtube-smoke`). Testes cobrem contagem, mapeamento B1–C2, integridade de alternativas, não reutilização de textos em provas novas, fluxos simulados de navegação e persistência.

HTTP 200 local confirmado. **Não foi possível concluir o teste visual em Chromium**, e não houve teste físico de microfone/reprodução em Android/iOS. Nenhum deploy, integração ou chamada de API paga foi feito. A reprodução de vídeos/músicas de terceiros depende da disponibilidade na plataforma.

## Próximo ciclo recomendado

Expandir primeiro a profundidade de A1–A2 e substituir seus testes reaproveitados, enquanto se constrói uma matriz por competência para cada unidade. Avançar B1–C2 com leitura longa, escuta autêntica, produção oral/escrita revisada e avaliação externa — sem aumentar contagem por exercícios artificiais ou prometer equivalência à fluência nativa.
