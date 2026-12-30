# UaiBrain Línguas v0.49.0 — integração do francês com gramática aplicada

**Data:** 17/10/2026. **Tipo:** evolução local sem deploy. **Origem:** ZIP completo v0.48.0.

## Objetivo e impacto

Transformar a gramática aplicada em complemento direto da trilha curricular, sem fazer o aluno procurar manualmente oficinas isoladas e sem conceder progresso indevido.

- **93 lições francesas examinadas, 71 vinculadas (76,3%)**, 22 sem vínculo diretamente pertinente, 85 ligações no total com 49 oficinas distintas.
- **8 novas oficinas autorais A1–B1**, com 24 questões explicadas, 16 pares de exemplos bilíngues e 8 produções livres. Total: **67 oficinas, 201 questões, 67 produções**.
- Assuntos novos: **avoir e expressões, números e compras, horas e frequência, preposições de lugar e direções, modais + infinitivo, imperativo, gérondif e introdução à passiva**.
- A lição apresenta apenas oficinas que se relacionam com seu assunto; o aluno pode entrar e **retornar à teoria da mesma lição**. O rascunho e o checklist são salvos antes da transição, sem marcar nenhuma lição como concluída.
- Indicador de oficina verificada: consulta o progresso anterior no namespace `frgrammar42`, sem mudar chaves ou formato. Respostas anteriores preservadas.
- Recomendações deliberadamente ausentes para assuntos sem conexão gramatical útil; não há recomendação artificial para alcançar 100%.

## Percentuais de desenvolvimento do francês (na conversa, não no aplicativo)

| Indicador | v0.48 | v0.49 | Método |
|---|---:|---:|---|
| Índice global **histórico** de desenvolvimento | 86% | **86%** | Pesos anteriores: currículo 30%, oficinas 20%, audiovisual 20%, fonética 10%, validação técnica 10%, revisão docente 10%. Como a fórmula não inclui profundidade, não foi inflada. |
| Lições com reforço gramatical tematicamente vinculado | Não auditado | **71/93 = 76,3%** | Contagem de lições com ao menos 1 módulo curado. Não é índice de qualidade ou de domínio linguístico. |
| Oficinas gramaticais existentes | 59 | **67** | Quantidade não equivale à cobertura integral dos livros. |
| Questões gramaticais autorais | 177 | **201** | Questões complementares, distintas dos 651 exercícios curriculares. |
| Homologação pedagógica por professor | 0% | **0%** | Ainda não realizada. |

**Conteúdo anterior preservado:** inglês 1.333 exercícios; francês 651 exercícios curriculares e 93 lições; oficinas preexistentes mantêm IDs e armazenamento. **Firebase real:** ainda sem configuração/homologação.

## Referências didáticas e direitos autorais

A coleção CLE *Grammaire progressive du français* (débutant, intermédiaire, avancé, perfectionnement B2–C2) é utilizada como referência de organização de temas, práticas e dificuldades, não como licença para copiar. Todos os textos e questões acrescentados são originais. Nenhum PDF, imagem, transcrição de livro ou exercício da CLE foi distribuído no site. A matriz (`MATRIZ_LICOES_GRAMATICA_V49.md`) registra os vínculos e as 22 lacunas prioritárias.

## Testes e limites

- **52/52 suítes Node aprovadas** (`python tools/run-smokes-v37.py`).
- **119/119 arquivos `.js`/`.mjs` com sintaxe válida**.
- **61/61 recursos do pré-cache existentes**, incluindo os módulos novos.
- **14/14 artefatos curriculares/de conteúdo JSON comparados com a v0.48.0 sem nenhuma alteração de hash**.
- **Chromium DOM a 390 px**: link lição→oficina→lição, salvamento de rascunho não confirmado manualmente, checklist, correção da oficina e isolamento de inglês — aprovado.
- **Chromium DOM**: teclado (22 verificações), contexto antes da pergunta (18 disposições), avaliações francesas A1–C2 (6), oficinas de escrita/conversação e acervo audiovisual — aprovados.
- **Não homologados**: HTTPS integrado, Service Worker real em ciclo de atualização, IndexedDB end-to-end, Firebase Auth/Firestore com dois usuários e dispositivos físicos. Os testes DOM simulam o carregamento dos módulos; **não equivalem a produção**.

## Pendências seguintes

1. Resolver com material autoral as 22 lições sem oficina específica, somente quando um reforço gramatical fizer sentido; para conteúdo lexical/literário, desenvolver recursos do tipo correto, sem forçar gramática.
2. Auditar cada tópico dos quatro volumes quanto a explicação, prática, produção e revisão, separadamente de quantidade de oficinas.
3. Homologar Firebase independente no Emulator (regras, contas, dois clientes, conflitos e histórico grande) antes de configurar domínio ou realizar qualquer publicação.
4. Submeter amostras e depois gabaritos completos à revisão por docente de francês; verificar novamente links de fontes e licenças de mídia.

**Nenhum deploy. Nenhuma mudança no UaiBrain principal.**
