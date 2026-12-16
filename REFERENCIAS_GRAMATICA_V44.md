# Referência bibliográfica — UaiBrain Línguas v0.44.0

## Livro consultado

Grégoire, Maïa; Kostucki, Alina. **Grammaire progressive du français — niveau perfectionnement B2–C2**, CLE International/Sejer, 2019, ISBN 978-209-038209-9. PDF de 292 páginas fornecido pelo usuário para consulta privada.

A estrutura temática descrita pelo livro inclui sete grupos: **lugar, momento, nome, pronome, tempos do verbo, modos do verbo e discurso**. O prefácio também descreve o objetivo de identificar **erros persistentes** em estudantes avançados e de praticar a língua em situações contextualizadas. Esses são os aspectos metodológicos que inspiraram a criação do novo conjunto.

**Restrição legal explícita:** a cópia enviada contém indicação de autorização da CLE International para uso privado por professores do Institut français de Milan. Isso **não** concede ao UaiBrain Línguas direitos de redistribuir páginas, fotografias, textos, exercícios, respostas, exemplos ou adaptações derivadas da expressão do livro. Não houve inclusão do PDF, sua capa ou imagens no pacote, nem incorporação dos exercícios do livro. Os textos, exemplos, situações, questões e produções distribuídos no arquivo `francais-grammaire-perfectionnement.js` foram elaborados para este aplicativo e não reproduzem trechos do manual.

## Escopo próprio produzido

São **12 oficinas originais B2–C2** (4 de cada nível) com 36 questões de múltipla escolha e justificativas, 24 pares de exemplos contextualizados, 12 tarefas de escrita, 36 critérios de autorrevisão, teoria orientada à função comunicativa e indicação de erros frequentes na transferência português → francês.

Assuntos tratados:

- B2: preposições de lugar e mudança de perspectiva; retomada de lugares/origens com `y`/`en`; duração com `depuis`/`pendant`/`en`; artigos após expressões de quantidade e negação.
- C1: cronologia indireta (`la veille`/`le lendemain`); voz passiva e atribuição de agentes; pronomes relativos compostos; conjunções temporais com indicativo ou subjuntivo.
- C2: hipótese contrafactual; escopo da negação e da restrição; concessão e qualificação de argumentos; causalidade, conectores e limites da evidência.

A exposição do livro *não* determina que uma atividade original corresponda ao CEFR C1/C2. Esses rótulos são editoriais e ainda dependem de avaliação externa de professores, diversidade de itens, aplicação com estudantes e calibração de desempenho.

## Uso e preservação

- As oficinas são carregadas com `francais-grammaire.js` e pré-cacheadas para consulta offline.
- IDs originais preservados; novas chaves mantêm o namespace histórico `frgrammar42:<id>:attempt|production` usado no armazenamento local e no mecanismo já preparado para sincronização manual.
- O novo filtro `Revisar erros` calcula pendências a partir das respostas já verificadas e **não altera nem elimina o progresso**.
- A sincronização real de Firebase Auth/Firestore continua dependente de um projeto independente configurado e de testes Emulator e entre dispositivos.
