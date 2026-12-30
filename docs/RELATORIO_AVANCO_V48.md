# UaiBrain Línguas v0.48.0 — Os quatro volumes CLE como matriz teórico-prática

**Base:** projeto independente v0.47.0. **Estado:** implementação local concluída, sem Firebase remoto homologado e **sem deploy**.

## Decisão pedagógica

O conjunto de referências agora cobre *Débutant*, *Intermédiaire*, *Avancé* e *Perfectionnement B2–C2*. Elas servem como **matriz bibliográfica de assuntos**, não como licença de redistribuição, fonte de exercício copiado ou substituto da revisão por professor. A comparação do índice de tópicos com o código revelou desequilíbrio: as 47 oficinas anteriores incluíam apenas quatro por nível A1, A2 e B1, mas doze em C1 e quinze em C2. Os temas mais básicos exigem uma base mais densa.

Nesta entrega foram criadas **12 oficinas originais A1–B1**, com 36 questões contextualizadas e 12 tarefas de produção livre. Cada oficina inclui objetivos, teoria com exemplos, contraste português/francês, erro frequente e explicações de gabarito. Não há páginas, atividades ou exemplos extraídos da expressão dos livros; nenhuma cópia dos quatro PDFs é incluída no projeto ou no ZIP.

### Novas oficinas

- **A1 (4):** possessivos e acordo com o nome, perguntas com est-ce que/inversão, demonstrativos, conjugação regular de -er.
- **A2 (4):** partitivos e quantidade, verbos pronominais, objeto direto/indireto, comparação e superlativo.
- **B1 (4):** dont/ce qui/ce que, hipótese si + imparfait/conditionnel, perguntas indiretas, conectores de causa/consequência/contraste.

### Contagens auditadas

| Nível | v0.47.0 | v0.48.0 |
|---|---:|---:|
| A1 | 4 | 8 |
| A2 | 4 | 8 |
| B1 | 4 | 8 |
| B2 | 8 | 8 |
| C1 | 12 | 12 |
| C2 | 15 | 15 |
| **Total** | **47** | **59** |

**141 → 177 questões objetivas** e **47 → 59 propostas de produção livre**; todos os identificadores anteriores continuam válidos. Os exercícios novos são **complementares**, não aumentam o contador principal de 651 exercícios curriculares do francês; o inglês mantém 1.333 exercícios curriculares.

## Transparência sobre a conclusão do francês

A fórmula histórica da produção planejada permanece: currículo estrutural (30%), oficinas de conversação/escrita (20%), escuta/mídias (20%), fonética (10%), validação integrada (10%) e avaliação humana (10%). Resultado: **86%** inalterados. Não houve avanço comprovado nos critérios últimos de testes integrados nem de revisão por professor. A antiga meta de gramática aplicada de 32 oficinas já foi superada; isso não corresponde a domínio de todos os subtópicos dos quatro livros.

A matriz `MATRIZ_CLE_GRAMATICA_V48.md` expõe os núcleos abordados e as lacunas para orientar a próxima edição: irregularidades verbais, imperativo, preposições de localização para iniciantes, complementos pronominais compostos, tempos e registros e produção escrita avaliada. Uma porcentagem de cobertura bibliográfica só deverá ser publicada após mapear os tópicos com critérios verificáveis, diferenciando presença, teoria, prática e homologação; não inventar uma equivalência com quantidade de páginas ou exercícios do livro.

## Compatibilidade e integridade

- O novo arquivo `francais-grammaire-fondamentaux.js` é importado pelo catálogo de gramática; usa o mesmo formato anterior sem nova migração do estado.
- Chaves de progresso `frgrammar42:{id}:attempt` e `frgrammar42:{id}:production` são mantidas. O backup e os shards existentes continuam compatíveis.
- `sw.js` passa ao cache `uaibrain-linguas-v480-cle-foundations` e inclui o novo JS no pré-cache; mídia externa não foi copiada.
- Todos os **14 arquivos** de `content/` têm SHA-256 idênticos à v0.47.0.
- As demais interfaces de escrita, escuta, avaliações e login foram preservadas; nenhum projeto Firebase foi criado, alterado nem publicado.

## Regressão executada

- **51/51** suítes Node aprovadas, incluindo teste adicional de 12 oficinas, 36 gabaritos, persistência e offline.
- **116/116** scripts JS/MJS passam em `node --check`.
- **60/60** recursos do pré-cache presentes.
- Chromium DOM (390 px) para gramática A1 nova, B2 antiga e C1/C2; seleção/correção/salvamento/reabertura de produção, exportação, revisão de erros e isolamento de idioma.
- Chromium DOM: **22 verificações** de teclado, **18 arranjos** conteúdo→pergunta→alternativas e **seis avaliações integradoras francesas** aprovados.
- O Chromium com módulos Blob **não é** homologação integrada de HTTP(S), Service Worker, IndexedDB e Firebase, nem demonstra desempenho em aparelho físico.

## Restrições de direitos autorais

A CLE International é detentora dos direitos dos manuais. A indicação de licença privada encontrada no arquivo de perfectionnement não autoriza o público em geral a redistribuir a obra. Os materiais bibliográficos foram usados para identificar assuntos; os exercícios e textos distribuídos no UaiBrain foram formulados independentemente. Não distribuir PDF, imagens, letras, faixas, transcrições, gabaritos ou capítulos protegidos sem licença específica.

## Pendências para próxima versão

1. Expandir o mapa de cobertura até o nível de objetivos mensuráveis e confrontá-lo com **cada lição** do currículo francês já existente.
2. Incorporar remediação a partir de erros de lições/avaliações em vez de exigir navegação manual ao catálogo.
3. Revisão de qualidade linguística por docente habilitado e evidências de correção das atividades.
4. Firebase Emulator real com duas contas, sincronização de conflito e limites Spark, seguida de teste HTTP(S)/Service Worker/IndexedDB e aparelhos móveis físicos.

**Rollback:** exportar backup JSON antes de substituir o site local. A v0.47.0 continua como pacote de retorno. Nenhum deploy executado.
