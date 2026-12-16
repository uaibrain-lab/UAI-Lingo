# UaiBrain Línguas — Relatório de desenvolvimento v0.16.0

**Entrega:** continuação da plataforma independente de idiomas; inglês permanece prioritário e francês será o segundo idioma. **Nenhum deploy** e nenhuma alteração no UaiBrain principal.

## Resultado da versão

A v0.16.0 aprofunda **12 unidades que ainda tinham apenas uma lição**, criando oficinas autorais com teoria, frases traduzidas, erros comuns, prática contextualizada e tarefas de produção. Cada oficina inclui **sete exercícios**: dois de leitura, dois de diálogo, uma verificação conceitual, uma resposta digitada e uma atividade de fala compatível com os recursos do navegador. Cada lição também tem **quatro questões inéditas de superteste** (duas de leitura, duas de escuta de diálogo), além de dois itens para o banco de avaliação reduzida por unidade. O nivelamento inicial global continua com nove questões e autoavaliação, sem exigir todas as unidades.

### Tópicos acrescentados

| Nível | Unidades | Novas oficinas |
|---|---|---|
| A1 | u22 | Resolver situações cotidianas e confirmar instruções |
| A2 | u25, u28 | Planos futuros e decisões; condicionais reais |
| B1 | u33, u42, u52 | Present perfect versus past simple; voz passiva e agentes; opinião fundamentada |
| B2 | u36, u54 | Coesão argumentativa; concessão e contra-argumento |
| C1 | u37, u58 | Inversão enfática; pragmática e ironia |
| C2 | u40, u63 | Síntese crítica de fontes; retórica, pressupostos e enquadramento |

**Os textos e diálogos de avaliação são diferentes dos usados na prática.** As perguntas abertas de produção escrita continuam sem nota automática, pois correção confiável de redação e fluência demanda validação adicional.

## Indicadores comparativos

| Indicador | v0.15.0 | v0.16.0 |
|---|---:|---:|
| Unidades no currículo | 87 | 87 |
| Unidades com material inicial | 87 | 87 |
| Unidades com supertestes independentes | 87 | 87 |
| Lições com teoria | 151 | **163** |
| Atividades de prática | 1.046 | **1.130** |
| Novas questões independentes nesta entrega | — | **48** |
| Unidades com pelo menos duas lições | 46 (52,9%) | **58 (66,7%)** |
| Unidades com apenas uma lição | 41 | **29** |
| Suítes de testes automatizados | 17 | **18** |

### Profundidade estrutural por nível

| Nível | Unidades com ≥2 lições | Total de unidades | Percentual |
|---|---:|---:|---:|
| A1 | 16 | 16 | 100,0% |
| A2 | 11 | 15 | 73,3% |
| B1 | 9 | 14 | 64,3% |
| B2 | 8 | 14 | 57,1% |
| C1 | 7 | 14 | 50,0% |
| C2 | 7 | 14 | 50,0% |
| **Total** | **58** | **87** | **66,7%** |

**Interpretação:** 100% de cobertura estrutural das unidades e exames **não** significa curso pedagogicamente completo. O indicador de 66,7% mede apenas unidades com duas ou mais lições. Não existe porcentagem validada de conclusão pedagógica ou garantia de que os materiais produzam proficiência C2.

## Qualidade e compatibilidade

- 18 de 18 suítes automatizadas passaram, inclusive o novo `tools/mastery-labs-smoke.mjs`.
- A nova suíte verificou unicidade de IDs de exercícios e avaliações, distribuição em seis níveis, presença de gabaritos, alternativas distintas, teoria, estímulos diferentes nas provas, aprovação e reprovação, recomendações de revisão e preservação de dispensas antigas.
- A migração **não modifica os IDs antigos** nem marca as oficinas novas como concluídas quando uma dispensa antiga abrange somente uma lição anterior.
- Cache de PWA atualizado para `uaibrain-linguas-v16a` incluindo `mastery-labs.js`.
- Os vídeos e músicas do YouTube continuam exigindo internet; demais arquivos do shell permanecem disponíveis para cache. A reprodução de voz e o reconhecimento dependem do navegador/dispositivo.
- O aplicativo foi verificado como site estático; **testes físicos de microfone, reprodução de mídia e interface no Chrome Android/Safari iOS permanecem pendentes**. Testes automatizados Node.js não substituem essa homologação.

## Próximo roteiro

1. Aprofundar as 29 unidades ainda com uma lição, com especial prioridade a B2–C2.
2. Aumentar extensão e diversidade dos textos, vozes e gêneros; validar fontes reais e direitos de uso para vídeos/áudios.
3. Implementar feedback robusto para textos livres e expressão oral sem inventar notas de pronúncia.
4. Revisar distratores, gramática e progressão por nível com especialistas e estudantes reais.
5. Testar interface, teclado, barra de navegação, áudio, microfone e offline em Android e iOS reais.
6. Auditar segurança do Firestore e integrar ao UaiBrain somente após autorização.
7. Depois de consolidado o inglês, iniciar **francês** usando a arquitetura multi-idiomas já prevista.

## Publicação e custos

Projeto estático preparado para Firebase Hosting, visando plano Spark com custo zero dentro das cotas; não há serviços pagos de IA. **Não foi realizado deploy** e o Firebase do UaiBrain principal não foi alterado.
