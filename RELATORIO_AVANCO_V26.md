# UaiBrain Línguas v0.26.0 — leitura comparativa e síntese fundamentada

Data: 17/10/2026. Status: implementação local; **sem deploy**. Inglês segue prioritário. Francês A1–C2 permanece opcional e sem ampliação pedagógica nesta entrega.

## Entrega pedagógica

A biblioteca de seis leituras críticas autorais de B2–C2 agora oferece um **segundo texto independente** para cada caso, mostrando tensões e alternativas a uma análise inicial. São seis novos textos ficcionais em inglês (sem atribuição a autores ou pesquisas reais), 18 novas questões de interpretação **entre fontes** e seis cadernos de evidência/síntese. O aluno deve:

1. Ler o texto A e responder às quatro questões existentes, caso queira.
2. Ler/escutar o contraponto B e responder às três perguntas que cruzam as perspectivas.
3. Selecionar uma citação literal de cada texto e redigir uma síntese própria em inglês.
4. Salvar, reler e refazer somente a comparação quando desejar.

Os assuntos são políticas de transporte, trabalho remoto, comunicação de previsões, seleção de testemunhos históricos, tradução de ambiguidades e mediação de consensos. Nos níveis C1/C2, as perguntas destacam limites metodológicos, distinção entre inferência e fato e implicações retóricas.

**Transparência:** a ferramenta de citação só detecta se a sequência informada (18–320 caracteres) realmente aparece no texto correspondente. O contador de palavras e as mensagens orientadoras não julgam a veracidade, correção gramatical, força do argumento ou nível CEFR. A nota 0–3 corresponde apenas àquelas três questões objetivas; ela **não altera provas oficiais do aplicativo, supertestes, XP ou desbloqueios**.

## Mudanças técnicas

- **Novo:** `contrast-readings.js`: seis fontes B e avaliação independente (18 itens), validação de questões, verificação literal de citações e observações não punitivas de síntese.
- **Atualizado:** `app.js`: carregamento dinâmico em conjunto com `advanced-readings.js` somente ao abrir Praticar; novos controles para ouvir fonte B, responder, conferir, refazer e salvar três campos no `state.writing`. Os textos são exibidos com `lang="en"`; dados do aluno escapados antes de exibir. A atividade não aparece durante estudo do francês.
- **Atualizado:** `styles.css`: componentes responsivos de comparação e campos legíveis no celular.
- **Atualizado:** `sw.js`: `uaibrain-linguas-v26a-paired-english`, pré-cache do módulo e respeito ao ciclo natural de ativação; não foi adicionado `skipWaiting` nem `clients.claim`.
- **Novos testes:** `tools/paired-reading-smoke.mjs`, `tools/paired-reading-ui-smoke.mjs`, `tools/e2e-paired-dom.py`.
- **Contagens do currículo preservadas:** 87 unidades / 192 lições / 1.333 exercícios originais em inglês; 31 unidades / 93 lições / 651 exercícios em francês; 12 pacotes por nível gerados e verificados, sem alteração de IDs.

As notas são salvas nas chaves `advanced-reading:<id>:contrast`, `advanced-reading:<id>:evidence-a`, `advanced-reading:<id>:evidence-b` e `advanced-reading:<id>:synthesis`, incluídas no backup padrão. Nada é enviado para serviço de IA pago. O envio ou recuperação dessas notas por sincronização entre dispositivos **não foi homologado**.

## Validação realizada

| Verificação | Evidência |
|---|---|
| Node regressão | **31/31 suítes smoke aprovadas**, incluindo 2 novas |
| Questões comparativas | 18 IDs únicos, gabaritos e alternativas distintas |
| Evidências e backup | Checagem de trecho A/B, limites de entrada, serialização/restauração de progresso |
| UI funcional simulada | Respostas, nota objetiva, salvar/reabrir, refazer, isolamento inglês/francês |
| Chromium real (DOM) | Comparação, notas, restauração e largura de 390 px; respostas dos pacotes simuladas em memória |
| Conteúdo por nível | `node tools/build-course-packs.mjs --check`: 12 pacotes idênticos à fonte |
| Sintaxe JS | **77 arquivos** verificados, sem erros |
| Service Worker | **38 arquivos** referenciados no pré-cache, todos existentes |
| HTTP local | 12 arquivos principais com HTTP 200; script ausente HTTP 404 |
| CSP | Configuração presente em `firebase.json`, sem teste em Hosting real |

## Limitações honestas

- Teste Chromium usou DOM real e módulos em memória, **não** validou integração simultânea entre HTTP, IndexedDB real, atualização do SW, CSP, Firebase Auth e Firestore. Testes físicos Android/iPhone pendentes.
- Os textos são **criações ficcionais editoriais**, não entrevistas/gravações de falantes nativos nem fontes jornalísticas verificadas.
- A síntese escrita não recebe correção linguística ou semântica automática; verificar que uma citação ocorre num texto não prova que a interpretação seja válida.
- A marcação A1–C2 é organizacional, não certificação de proficiência.
- Revisão por professores, calibração dos distratores, áudio autêntico e habilidades de fala aberta continuam pendentes.

## Prioridades seguintes

1. Validar o ciclo completo navegador HTTPS/Hosting Emulator + CSP + IndexedDB + Service Worker, especialmente migração de versão com aba antiga aberta.
2. Aprofundar o **inglês**, com tarefas de produção escrita e oral avaliadas por critérios pedagógicos, revisão humana e material autêntico com transcrição verificável.
3. Testar microfone e navegação em Android/iPhone reais.
4. Preservar francês A1–C2 como curso secundário, sem desviar o foco do inglês.

Operação planejada sem custos recorrentes (dentro das cotas disponíveis). Nenhuma publicação ou mudança no UaiBrain principal foi realizada.
