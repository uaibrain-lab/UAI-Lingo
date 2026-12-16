# Relatório técnico — UaiBrain Línguas v0.25.0

**Situação:** desenvolvimento local concluído, sem deploy. **Prioridade do produto:** inglês. **Francês:** complemento opcional com todo o conteúdo originalmente fornecido.

## Correção do escopo do francês

O arquivo enviado `fr-pt-a1.json` não era somente A1; era um curso A1–C2 completo em termos de materiais declarados. Nas versões anteriores, o aplicativo usou somente as seis unidades de A1 por uma decisão incorreta de publicação. Na v0.25.0, o arquivo-fonte integral foi incorporado sem alteração em `sources/fr-pt-a1.json`. O ID original `fr-pt-a1` foi preservado para manter o histórico de progresso, apesar do sufixo.

| Nível francês | Unidades | Lições | Exercícios |
|---|---:|---:|---:|
| A1 | 6 | 18 | 126 |
| A2 | 6 | 18 | 126 |
| B1 | 6 | 18 | 126 |
| B2 | 5 | 15 | 105 |
| C1 | 4 | 12 | 84 |
| C2 | 4 | 12 | 84 |
| **Total** | **31** | **93** | **651** |

As unidades incluem teoria, exemplos, exercícios e conteúdos desde o A1 até C2. Não há garantia de equivalência com um currículo CEFR auditado. As provas do francês ainda reutilizam questões da prática; não há certificação nem revisão por professor(a). O reconhecimento de fala e a síntese fr-FR dependem do navegador.

## Inglês permanece a prioridade

- Inglês: 87 unidades, 192 lições, 1.333 atividades práticas, com avaliações independentes por unidade.
- A consolidação curricular, ampliação da escuta autêntica, refinamento da escrita e fala, revisão de distratores e testes móveis continuam na frente da expansão do francês.

## Arquitetura e desempenho

- `tools/build-course-packs.mjs` produz 12 pacotes JSON determinísticos por nível e `course-manifest.js`, com identificação e integridade SHA-256.
- Conteúdo do inglês: **1,718,840 bytes** (1678.6 KiB) dividido em seis faixas.
- Conteúdo do francês: **246,203 bytes** (240.4 KiB) dividido em seis faixas.
- O manifesto mantém unidades e lições visíveis na navegação enquanto os exercícios do nível escolhido são carregados sob demanda no navegador. IDs anteriores são preservados.
- Runtime confere tamanho, hash (quando WebCrypto está disponível), integridade de IDs e contagens antes de ativar a faixa carregada.
- Service Worker guarda os seis pacotes de inglês e o A1 francês no pré-cache; o francês A2–C2 é baixado e guardado quando necessário. Antes da primeira visita com conexão, essas faixas não estão disponíveis offline.
- Os módulos de transformação e o JSON-fonte usados apenas pelo build foram excluídos da lista de arquivos da futura publicação Firebase Hosting para reduzir transferências. Não houve deploy nem alteração no UaiBrain principal.

## Testes e limites

- **29 de 29 suítes** de regressão Node aprovadas, incluindo uma suíte nova específica de integridade dos 12 pacotes e dos seis níveis do francês.
- **74 verificações de sintaxe JS** aprovadas.
- **13 artefatos de build** (manifesto + pacotes) confirmados determinísticos por `--check`.
- **37 arquivos** do pré-cache localmente existentes.
- **12 recursos** HTTP retornaram 200 e um conteúdo inexistente retornou 404.
- **Chromium DOM real em memória**: navegação inglês→francês, carregamento seletivo das faixas B1 e C2, teoria identificada como `lang=fr-FR`, 390 px sem transbordamento e sem erros JavaScript. O teste injetou respostas JSON de arquivos locais; não houve navegação HTTP no Chromium porque a política do ambiente bloqueia `localhost`.
- **Pendentes:** validação de HTTP/CSP/Service Worker/IndexedDB no Chromium ao mesmo tempo, testes Android/iPhone e permissão real de microfone, pedagogia supervisionada por professores, validade dos exames.

## Procedimento de teste no Windows

1. Extraia o ZIP para uma pasta própria.
2. Faça backup JSON de seu progresso antes de substituir uma versão antiga e mantenha a mesma origem de acesso.
3. Execute `iniciar-site.bat` (exige Python 3); acesse `http://127.0.0.1:8017`. Não use `file://`.
4. Selecione *Idiomas → Francês* e escolha qualquer faixa de A1 a C2. A1 está no pré-cache offline; os níveis superiores ficam disponíveis offline depois da primeira visita online com o Service Worker ativo.
5. Com Node.js 22+, rode `node tools/build-course-packs.mjs --check` e `node tools/course-packs-smoke.mjs` para verificar fontes e integridade.

**Publicação:** proibida sem autorização explícita. Nenhum serviço pago foi ligado.
