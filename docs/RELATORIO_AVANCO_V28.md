# UaiBrain Línguas v0.28.0 — Ciclo de segunda tentativa na conversação

**Escopo:** aprofundamento da expressão oral em inglês; francês A1–C2 permanece complementar, sem expansão nesta versão. **Sem deploy**, sem IA paga, sem alteração do UaiBrain principal.

## Implementação

- `oral-rehearsal.js` adiciona pistas de revisão por nível A1–C2, indicadores determinísticos do **texto registrado** e comparação entre a resposta inicial e a segunda formulação. Não interpreta áudio nem emite notas de gramática, pronúncia, fluência, coerência ou CEFR.
- `app.js`: a conversa apresenta a segunda tentativa após o aluno salvar a primeira resposta; os dois textos ficam em chaves diferentes (`speaking:en-pt-a1:<scenarioId>` e `speaking:retry:<courseId>:<scenarioId>:<turn>`). O aluno pode voltar e editar sem apagar outras respostas. Editar o texto-base invalida apenas a segunda tentativa correspondente; mudar o rumo limpa as tentativas dos turnos afetados; reiniciar conversa limpa os registros daquela conversa.
- Gravação opcional pelo `MediaRecorder` permanece temporária, sem upload e sem inclusão em backup; a transcrição digitada ou ditada é texto, não comprovação de fala produzida. A gravação temporária não substitui o treino presencial nem um avaliador humano.
- `styles.css`: painel responsivo e teclado acessível, `lang="en"` nos campos. `sw.js`: novo cache com o módulo adicional, sem `skipWaiting` e sem `clients.claim`. Módulo carregado apenas ao abrir a aba Conversar, mas incluído no pré-cache offline.
- Mantidos os pacotes determinísticos de níveis, os IDs anteriores de cursos e lições, os supertestes e a persistência. Não foi acrescentada pontuação XP pela segunda tentativa.

## Validações

- 33/33 suítes Node smoke aprovadas, incluindo `tools/oral-rehearsal-smoke.mjs`.
- Chromium DOM: `tools/e2e-oral-rehearsal-dom.py` testou B2, salvamento, reabertura, comparação, invalidação ao editar e viewport de 390 px. Também passaram os testes `e2e-writing-feedback-dom.py` e `e2e-packs-dom.py`.
- `node tools/build-course-packs.mjs --check`: 13 artefatos determinísticos verificados, sem modificação (manifesto e 12 pacotes). Currículos preservados: inglês 87 unidades / 192 lições / 1.333 práticas; francês 31 / 93 / 651.
- **Limitação E2E:** as verificações Chromium carregam os módulos e pacotes simulando as respostas em memória. Não homologam a integração HTTP/HTTPS de IndexedDB, CSP, Service Worker, Firebase nem microfone em Android/iOS reais.

## Próximo trabalho

1. Provas orais observáveis: fluxos de escuta e resposta aberta com avaliação humana ou feedback estritamente justificado por evidências, sem IA paga.
2. Ampliar entrevistas naturais de inglês e análise de compreensão avançada, mantendo licenças e transcrições verificadas.
3. Corrigir as limitações de teste HTTP + CSP + SW + IndexedDB em Chromium, Android e iPhone.
4. Revisão especializada CEFR, principalmente B2/C1/C2. Francês permanece secundário.

**Como abrir:** extraia o ZIP no Windows, execute `iniciar-site.bat` e acesse `http://127.0.0.1:8017`. Exporte backup antes da atualização, mantenha a mesma origem/browser para preservar o progresso local. **Nenhum deploy foi realizado.**
