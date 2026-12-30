# Auditoria de ambiguidade contextual do francês — v0.53.0

## O que esta versão comprovou

- As 93 lições e seus 651 exercícios preservaram **todos os IDs**.
- Treze questões de escolha tiveram apenas **enunciado (`prompt`) e explicação (`tip`)** modificados.
- O gabarito (`answer`), as quatro alternativas (`choices`), os tipos, os outros campos e as notas históricas não foram alterados.
- Três lições receberam ressalvas teóricas autorais em `theory.rule`: hipóteses, discurso indireto e subjuntivo.
- O inglês e os módulos de autenticação, Firebase e armazenamento foram preservados byte a byte nos arquivos de referência conferidos.

## Treze ambiguidades tratadas

| ID | Nível | Distinção explicitada |
|---|---|---|
| `a1-negation-q2` | A1 | Negação neutra × oposição de quantidade |
| `a2-futur-q1` | A2 | Futur simple × presente com valor de futuro |
| `b1-pc-imparfait-q1` | B1 | Ação pontual × ação prolongada |
| `b1-connecteurs-q2` | B1 | Consequência × oposição |
| `b1-conditionnel-q1` | B1 | Pedido polido com conditionnel × presente |
| `b1-hypothese-q2` | B1 | Consequência futura × verdade geral |
| `b1-discours-rapporte-q1` | B1 | Concordância temporal e relato ainda válido |
| `b1-cause-consequence-q2` | B1 | Causa × consequência no discurso |
| `b1-subj-vs-ind-q2` | B1 | Subjonctif × indicativo após opinião negativa |
| `c1-subj-nuances-q1` | C1 | Referente hipotético × referente conhecido |
| `c1-subj-nuances-q2` | C1 | Superlativo avaliativo × constatação factual |
| `c1-humour-ironie-q1` | C1 | Litote e contexto de enunciação |
| `c2-traduction-q2` | C2 | Prétendre/alegar × pretender/ter intenção |

## Natureza da evidência

A auditoria estrutural e as verificações de enunciados são automáticas; as escolhas editoriais acima foram revisadas pelo assistente, **não por professor independente**. Um distrator pode ser gramaticalmente admissível em outro contexto, por isso os novos enunciados explicitam a construção solicitada e não descrevem a alternativa como universalmente errada.

Nenhum capítulo ou exercício do material protegido da CLE foi reproduzido. Ele segue como referência externa para progressão e tópicos de estudo.

## Qualidade e limites

- 56/56 suítes Node após adicionar `tools/french-ambiguity-smoke.mjs`.
- Chromium DOM: 18 arranjos contexto/pergunta/opções, 6 avaliações francesas, navegação de gramática e 22 verificações de teclado.
- Pacotes de curso construídos e verificados com o gerador determinístico; inglês não foi alterado.
- **Não homologado:** Firebase real, Service Worker + IndexedDB em HTTPS integrado, dispositivos físicos, validação pedagógica por professor(a), disponibilidade das mídias externas.
- Índice histórico do francês: **86%**, sem alteração; este índice mede a produção planejada, não certificação ou avaliação humana.

## Próximos passos

1. Revisão especializada da matriz de 186 questões com arbitragem das alternativas ainda debatíveis.
2. Após receber parecer técnico, corrigir itens identificados e acrescentar casos de teste específicos por ID.
3. Homologar backup/sincronização do Firebase independente em emulador e dispositivos reais antes do deploy.
