## v0.62.0 — sincronização escalável (protocolo v2)

- [x] Fontes abertas por idioma (`open-media-catalog.js`): catálogo só de links com licença/condição, data de verificação e tarefas autorais; validador (https público, A1–C2, sem texto de terceiros) e página "Fontes abertas" para todos os cursos sem acervo próprio. Piloto verificado em 2026-12-16: Yle Selkouutiset (fi), 8 Sidor (sv), Gutenberg (es) e LibriVox (es/de/it/fr/en), Wolne Lektury (pl), Aozora Bunko (ja) Gutenberg (nl/cs/da/pt) Wikisource (ru) e os cursos abertos A1.HR/A2.HR (hr) Gutenberg (zh/ro), Goethe-Institut A1–A2 (de) e VideoELE A1–B2 (es). Italiano ainda sem fonte para iniciantes (Rai italiano.rai.it bloqueou a leitura automatizada).
- [ ] Ampliar o catálogo idioma a idioma (ko — KBS World bloqueou a leitura automatizada, Gutenberg só tem um dicionário — e material A1–A2 nos demais idiomas; ctext.org descartado por bloquear acesso automatizado e Wikisource ko/zh não abriu): cada fonte só entra após abrir a página e registrar a condição de uso. Transcrições completas só de material em domínio público/licença aberta; TED e institucionais (CC BY-NC-ND/sem reuso) ficam como link, por incompatibilidade com a AGPL.
- [x] Novo protocolo em blocos pequenos e estáveis (`users/{uid}/sync2`), pull incremental por cursor `rev`, escrita só dos blocos alterados e merge sem perda entre dispositivos. Ver [PROTOCOLO_SYNC_V2.md](PROTOCOLO_SYNC_V2.md).
- [x] Removidos os cortes silenciosos: 500 sessões (ao concluir lição e ao carregar/mesclar), 400 anotações, 200 dispensas, 300 vídeos; limites antigos de 180 sessões/3.000 revisões no documento principal substituídos por blocos.
- [x] Migração do v1 (legível, nunca apagado), reconciliação semanal, regras do Firestore com espelho estático e teste de Emulator preparado.
- [x] `tools/sync-v2-smoke.mjs`: 9.000 sessões, 40.000 revisões, 2.000 anotações; dois aparelhos, corrida de commit, queda de rede, migração e regras.
- [ ] Executar `tools/firebase-emulator-integration.mjs --run` (Java + emulador) e homologar com dois aparelhos reais e Firebase Spark.
- [x] Armazenamento local incremental (IndexedDB v3): ≈ 17 ms e 3 entradas por exercício com 9 mil sessões/40 mil revisões (antes ≈ 235 ms e 9,6 MB); migração do formato antigo e recuperação de falha testadas com IndexedDB simulado (`tools/incremental-store-smoke.mjs`).
- [x] Proteção das cotas gratuitas: lotes de no mínimo 10 min, consulta a cada 30 min, orçamento diário por aparelho (300 gravações/600 leituras) e teto de 100 blocos por execução.
- [ ] Homologar a persistência incremental em IndexedDB real (Chrome/Android/Windows) e medir em celular modesto.
- [ ] Rastrear blocos sujos no motor de sincronização para não reconstruir/comparar todos os blocos a cada lote.

---

## v0.60.0 — expansão multi-idioma

- [x] Espanhol (es-ES), italiano (it-IT) e alemão (de-DE), 3 unidades/9 lições/63 exercícios autorais por curso. Trilha A1 **inicial**, sem alegar cobertura integral.
- [x] Registry de packs, PWA, escolha antes do onboarding, diagnóstico por nível disponível, ortografia específica, síntese e tutor na localidade selecionada, progresso individual.
- [x] Corrigir envio direto de conclusão/dispensa que contornava o agendador de sincronização em lotes.
- [ ] Expandir e revisar os três A1; preparar suporte a escrita não latina e demais línguas/variantes; revisar limites de retenção Spark para escala. Ver [roadmap dos idiomas](ROADMAP_IDIOMAS.md).
- [ ] Revisão pedagógica e homologação física dos novos cursos; Firebase produção continua não configurado.

---

## v0.59.0 — tutor com fundamentação no material e consulta sem GPU

- [x] Quatro atalhos contextuais de consulta: explicação, exemplos, erros comuns e proposta de prática; disponíveis sem modelo.
- [x] Respostas exatas dos exemplos carregados, saudações inglesas/francesas com desambiguação, fonte por lição e resposta honesta quando não houver correspondência.
- [x] Regras e exemplos no prompt generativo; preservar tutor WebGPU e isolamento de histórico.
- [ ] Homologar o fluxo em navegadores reais, incluindo recarregamento offline; medir qualidade do modelo em questões abertas e ampliar a cobertura com revisão curricular.
- [ ] Provedores pessoais opt-in (BYOK) e avaliação de modelos adicionais; não ampliar custos ou permissões sem necessidade.

---

## v0.58.0 — tutor IA local experimental

- [x] Fluxo de ativação sob demanda, Web Worker, WebGPU, Qwen2.5 0.5B e WebLLM; verificação de integridade dos executáveis, cache e descarte.
- [x] Tutor textual integrado à navegação e à lição, modos de dúvida/conversa/correção e escopo por conta/idioma; sem XP e sem transmissão de conversa.
- [ ] Homologação física, qualidade de respostas por CEFR, aparelhos de baixa memória e fallback CPU com desempenho utilizável.
- [ ] Memória revisável local opt-in, vínculo com dificuldades e conteúdo pedagógico estruturado, provedores opcionais pessoais.
- [ ] Firebase independente Spark, homologação da sincronização real e publicação somente autorizada.

---

## v0.57.0 — conta e sincronização automática

- [x] Sincronizar após vinculação, alterações de progresso, reconexão e retomada da sessão; preservar fila local persistente.
- [x] Agrupar alterações, limitar frequência, consultar marcador remoto, tratar retentativas e conflitos concorrentes sem perda de atividades.
- [x] Executar 31 verificações de isolamento e validação no Firebase Emulator (Auth + Firestore).
- [ ] Configurar projeto Firebase Spark independente; homologar sincronização entre dois dispositivos reais e produção.
- [ ] Sincronizar plano de estudos por idioma com esquema/regras próprios, se desejado.
- [ ] Próxima frente: inferência local no navegador, sem custo de API.

---

## Nova frente v0.56.0 — plano de estudos e IA local-first

O [roadmap de evolução inspirado no FreeLingo](ROADMAP_EVOLUCAO_FREELINGO.md) detalha as próximas frentes: planejamento adaptativo, tutor IA no navegador sem custo de inferência para o mantenedor, BYOK opcional, vocabulário, FSRS, fala/escrita, jogos e validação. Nenhuma funcionalidade paga ou publicação automática.

- [x] Plano determinístico por idioma, meta de nível e cronograma redistribuído conforme progresso real; alerta de capacidade e persistência local/backup.
- [x] Correção de lapsos históricos na fila de revisão, sem modificar os resultados registrados.
- [ ] Spike de inferência local com modelo aberto validado, depois tutor contextual, voz e provedores opcionais.
- [ ] Homologar navegador/dispositivos reais e Firebase conforme pendências v0.55, preservadas abaixo.

---

## Atualização v0.54.0 — integridade de sincronização (local)

- [x] Preservar IDs das questões no detalhamento das sessões enviadas ao Firebase, inclusive em shards.
- [x] Bloquear explicitamente detalhes inválidos, IDs duplicados, mais de 200 resultados em uma sessão e mais de 500 sessões, sem truncamento remoto oculto.
- [x] Restringir Emulators a localhost HTTP, projeto demo e ativação manual; manter projeto real sem configuração no ZIP.
- [x] Criar testes puros de conflito de redações e script REST de 15 verificações de regras entre duas contas.
- [ ] **Pendente:** executar a integração REST com Emulators reais, conexão entre dois browsers, HTTPS/PWA/IndexedDB completos e testes de dispositivos físicos.
- [ ] **Pendente:** retenção escalável de históricos acima do limite local, revisão pedagógica por especialistas e validação do acervo audiovisual.
- [ ] Não publicar sem autorização expressa.

---

## v0.52.0 — auditoria do conteúdo francês (concluída localmente)

- [x] Checagem automatizada de IDs, chaves, alternativas, escutas, ordenação, pares, digitação e fala nas 93 lições.
- [x] Corrigir seis respostas-modelo/aceitação em A1, A2, C1 e C2, preservando os IDs.
- [x] Melhorar 32 explicações curtas; conservar contrastes ortográficos/acento.
- [x] Regenerar pacotes e hashes, incrementar cache do SW; executar regressão Node e DOM Chromium.
- [ ] Aplicar revisão **independente** por docentes de francês em todos os níveis, incluindo avaliação de distractores e variações naturais de resposta.
- [ ] Homologar Firebase independente/Auth/Firestore e recuperação do histórico entre dispositivos reais; não publicar sem aprovação.

## Atualização v0.51.0 — cobertura contextual francesa

- [x] Criar 13 oficinas lexicais, culturais, de literatura e de pragmática independentes de gramática, com 39 gabaritos explicados.
- [x] Associar as 13 lacunas lexical/culturais às lições originais sem alterar as 80 ligações gramaticais ou o progresso legado.
- [x] Garantir leitura antes das perguntas, produção aberta, exportação, retorno sem perda de rascunho e teclado.
- [x] Validar Node (54/54), regressão Chromium DOM simulada e integridade do currículo.
- [ ] Homologar linguagem e gabaritos por docente(s) de francês, com prioridade para C1/C2 e francofonia.
- [ ] Testar com estudantes, leitor de tela e dispositivos físicos; verificar os recursos externos de mídia.
- [ ] Homologar Firebase Auth/Firestore no Emulator e em duas contas/dispositivos, backup/restore, conflito e limites Spark. Sem deploy automático.

---

# Atualização v0.50.0 — precisão gramatical B2–C2

- **9 novas oficinas e 27 questões autorais:** passé simple, futur antérieur, ênfase, nominalização, registros, inversão formal, acordos do particípio, pontuação e homófonos. **76 oficinas e 228 questões no total**.
- **80/93 lições francesas vinculadas a reforço temático pertinente** (antes 71/93); 13 lições permanecem sem link gramatical forçado, aguardando material lexical/cultural pertinente.
- Conteúdo e explicações em português, exemplos em francês e português, alertas de transferência, revisão de respostas e propostas de produção livre; critérios de autorrevisão das oficinas C1/C2.
- Identificadores legados e chaves de progresso preservados. Inglês e os 14 pacotes JSON de currículo preservados byte a byte.
- **Firebase independente:** preparação existente preservada. Não configurado/testado contra serviço real; não realizar deploy.
- Livros CLE são referências bibliográficas, não material autorizado para redistribuição. Não foram incluídos.
- Documentos `MATRIZ_LICOES_GRAMATICA_V50.md` e `RELATORIO_AVANCO_V50.md`. Progresso em porcentagens informado na conversa, não no aplicativo.

---

# Atualização v0.49.0 — Pontes entre lições e gramática francesa

- Francês mantém 31 unidades, 93 lições e 651 exercícios curriculares; 8 novas oficinas complementares de gramática A1–B1 (total 67 oficinas / 201 questões / 67 propostas livres).
- Vínculos curados para 71/93 lições, sem forçar recomendações para 22 lições ainda não cobertas; matriz detalhada: `MATRIZ_LICOES_GRAMATICA_V49.md`.
- A teoria de uma lição vinculada oferece acesso a uma oficina de gramática, salvando rascunho e checklists antes de abrir; a oficina permite voltar à lição original. Nenhuma conclusão automática.
- Firebase independente continua **não configurado nem homologado**. Não efetuar deploy sem autorização.
- Os quatro livros CLE são referências de escopo linguístico, não arquivos de distribuição ou licença de reprodução.

---

## Atualização de confiabilidade v0.47.0

- [x] Falhar explicitamente se o histórico de revisões exceder o limite remoto, sem truncar.
- [x] Preservar detalhamento por competência e proteger restauração de UID divergente.
- [x] 50 testes Node, regressões Chromium DOM e 14 arquivos curriculares preservados.
- [ ] Projetar shards versionados para revisões grandes e homologar no Firestore Emulator.
- [ ] Homologar login Google/email, escrita/leitura de duas contas e sincronização real; sem deploy sem autorização.
- [ ] Executar E2E real de backup/restauração em Windows e testes em celular físico.
- [ ] Revisão por professores das produções, teorias, fontes e gabaritos.

## Atualização de confiabilidade v0.47.0

- [x] Falhar explicitamente se o histórico de revisões exceder o limite remoto, sem truncar.
- [x] Preservar detalhamento por competência e proteger restauração de UID divergente.
- [x] 50 testes Node, regressões Chromium DOM e 14 arquivos curriculares preservados.
- [ ] Projetar shards versionados para revisões grandes e homologar no Firestore Emulator.
- [ ] Homologar login Google/email, escrita/leitura de duas contas e sincronização real; sem deploy sem autorização.
- [ ] Executar E2E real de backup/restauração em Windows e testes em celular físico.
- [ ] Revisão por professores das produções, teorias, fontes e gabaritos.

## Atualização v0.46.0 — Francês: acervo de mídia na meta quantitativa

- [x] 24/24 mídias oficiais no catálogo (7 novas); 9 músicas e 15 demais materiais audiovisuais.
- [x] Conteúdo teórico autoral e três etapas de escuta por novo item; fonte original B2 separada de extensão C1/C2.
- [x] Filtragem por nível e mídia, escrita/exportação e isolamento de idiomas, testes Chromium e Node.
- [x] Índice editorial histórico 80% → **86%**, comunicar na conversa/relatório, nunca no aplicativo.
- [ ] Revisão linguística por professor, validação de links/reprodução na localização do estudante, acessibilidade e dispositivos reais.
- [ ] Homologar projeto Firebase independente, Auth e Firestore real/emulador, dados de contas, quotas, migração e conflitos; **sem deploy automático**.
- [ ] Melhorar equivalência de profundidade com inglês e a diversidade de escuta humana confirmada; contagem não significa paridade pedagógica.

---

## v0.41 — Projeto independente e mídias francesas (17/10/2026)

- [x] Separar infraestrutura Firebase no repositório; proibir integração ao UaiBrain principal.
- [x] Preparar login Google e e-mail/senha com recuperação e vinculação explícita de dados locais.
- [x] Preparar regras e blocos Firestore para progresso, sessões e anotações; preservar versões de texto conflitantes.
- [x] 6 músicas/vídeos oficiais com teoria, contraste e práticas autorais; materiais externos apenas por link.
- [ ] Projetar/criar Firebase independente, configurar authDomain e métodos, testar Emulator A/B e HTTPS.
- [ ] Validar sincronização real de dois dispositivos com conflitos, quotas e dados grandes.
- [ ] Expandir leituras/autenticidade avançadas de francês e avaliação por especialistas.
- [ ] Testar Android/iPhone, acessibilidade e pronúncia com pessoas reais.

## Atualização v0.40.0 — Francês próximo da paridade funcional

- [x] 24 diálogos de francês (72 turnos) + 24 propostas de escrita = 48 oficinas, quatro de cada tipo por nível A1–C2.
- [x] 24 exercícios autorais de fonética/linguagem oral com respostas explicadas, sem nota de pronúncia.
- [x] Atalhos 1–4, Enter, setas, Tab e Esc em seus contextos; foco, mobile e dicas de teclado; proteção da digitação.
- [x] Polimento de interface, link de acesso rápido ao conteúdo, resumo recolhível e botões por habilidade no início do francês.
- [x] 45 suítes Node e testes Chromium DOM; currículos anteriores intactos. **Índice estimado 75%, somente na conversa/relatório.**
- [ ] Igualar profundidade de conteúdo ao inglês: francês 651 questões curriculares vs. inglês 1.333, 11/24 mídias de escuta, avaliações francesas independentes, leitura extensa e projetos finais próprios.
- [ ] Revisão de professor(a), teste com alunos, acessibilidade real Android/iOS e validação integrada PWA/HTTPS/Firebase. Nenhum deploy automático.

---

## Atualização v0.39.0 — francês avançado

Entregue: +6 gravações externas da TV5MONDE (B2 na origem), com propostas editoriais B2/C1/C2 explicitamente diferenciadas, +4 oficinas de fonética, 1 gabarito corrigido, diário de escuta estruturado e exportável. **Índice editorial ponderado de 55% → 62%; comunicar somente na conversa, nunca no app.** Prioridade seguinte: diversidade de proveniência verificada das vozes, avaliação com docentes, maior escuta real C1/C2 e homologação móvel/HTTPS. Ver `RELATORIO_AVANCO_V39.md`.

---

## Atualização v0.38.0 — expansão do francês

Entregues: escuta externa francesa (5 materiais com transcrição na origem), 12 oficinas de fonética autorais, interface independente de escuta e sons, persistência isolada, testes Node/Chromium e documentação. Próximos passos prioritários: diversidade regional francófona verificável, compreensão auditiva avançada C1/C2, mais oficinas graduadas, revisão por docentes e homologação em dispositivos reais. A comunicação do **percentual de desenvolvimento** será feita ao usuário na conversa, **não no aplicativo**. Ver `RELATORIO_AVANCO_V38.md`.

## Incremento v0.35 — Formatos autênticos e revisão da escuta

- [x] Quatro mídias oficiais ABC Education: entrevista de rua em Sydney (arquivo de 1961), entrevista com estudantes em Perth, relatos narrados de South Australia e Queensland; duas entrevistas e dois relatos preparados **não intercambiáveis**.
- [x] 16 novas perguntas com explicações, 12 orientações, filtro por formato, origem documentada, duração total declarada e alerta para conteúdo sensível. Acervo: **36 itens, 23 com fala humana, 92 questões de escuta**.
- [x] Autoavaliação local C1/C2 em quatro critérios (ainda não / parcialmente / com evidência), sugestões descritivas, persistência e exportação Markdown. **Sem atribuição de proficiência CEFR por algoritmo.**
- [x] Preservados inglês 87/192/1333 e francês 31/93/651; sem deploy, inferência paga ou cópia de mídia protegida.
- [ ] Diversificar além da Austrália com falas verificadas do Canadá, África, Caribe, Nova Zelândia, Irlanda, Índia etc., sem inferir sotaques pela origem institucional; obter revisão de especialistas.
- [ ] Conferir disponibilidade e áudio de cada fonte na localização do aluno, navegar com leitor de tela real, testar Android/iOS e origem HTTP/HTTPS com CSP, Service Worker, IndexedDB e Firebase.

## Incremento v0.34 — Inglês C1 e revisão formativa

- [x] Cinco atividades adicionais C1 de origem British Council, cobrindo reunião, discussão literária, argumentação, tecnologia e viagem; 20 questões autorais, explicações e documentação de direitos.
- [x] Acervo com 32 itens; 19 atividades de fala humana e 76 questões objetivas de escuta; preservação integral do francês e currículo inglês anterior.
- [x] Revisão focada nos erros, histórico de até 12 tentativas por recurso com migração de resultado anterior, formulários C1 de tese/evidências/contra-argumentação e exportação de portfólio `.md`.
- [x] UI DOM Chromium e suítes Node, teste de CSS 390px e backup por `state.writing`; sem nota artificial.
- [ ] Teste integrado HTTP(S)/CSP/Service Worker/IndexedDB/Firebase em ambiente sem bloqueio administrativo; teste real Android/iPhone, links e reprodução de áudio.
- [ ] Expansão de fala espontânea C1/C2 com maior variedade de vozes comprovadas, fontes livres para redistribuição quando necessário, timecodes e revisão pedagógica humana.
- [ ] Avaliação humana de tarefas abertas, validação com estudantes e calibração CEFR antes de qualquer alegação de certificação.

## Incremento v0.29 — Inglês em primeiro lugar

- [x] 24 desafios abertos: 12 cenários originais × 2 prompts sem respostas-modelo, com 3 critérios próprios de autorrevisão.
- [x] Resposta inicial e segunda formulação em campos independentes, sem sobrescrever as 36 falas guiadas; limpeza seletiva de revisões desatualizadas.
- [x] Gravação de voz temporária, reprodução sintetizada e ditado do navegador, todos opcionais; digitação offline disponível.
- [x] Suíte Node específica e fluxo real de DOM Chromium a 390 px; sem XP, gabarito ou diagnóstico fonético fictício.
- [x] Currículos inglês 87/192/1333 e francês 31/93/651 preservados, com 12 arquivos de conteúdo e hashes inalterados.
- [ ] Validar o aplicativo em HTTPS real com IndexedDB, CSP, SW, Firebase e microfone em Android/iPhone.
- [ ] Ampliar áudio autêntico e rubricas revisadas por professores, especialmente B2–C2.

# Roadmap após v0.28.0

**Concluído nesta etapa:** nova tentativa oral guiada em inglês (A1–C2) com comparação textual, recuperação em backup, descarte correto de versões obsoletas e testes Node + Chromium DOM. A gravação de áudio permanece temporária, sem análise de pronúncia.

**Próximas prioridades:** (1) tarefas de conversação com avaliação verificável e sem pontuação fictícia; (2) escuta autêntica, sotaques e fontes autorizadas; (3) E2E HTTP/HTTPS integrado com CSP/Service Worker/IndexedDB e testes físicos mobile; (4) auditoria pedagógica de inglês B2–C2. Francês permanece complementar sem desviar do inglês. **Não realizar deploy sem autorização.**

---

# Novidade v0.27.0 — oficinas de reescrita com observações concretas

- [x] Diagnóstico **local e descritivo** por nível A1–C2: extensão, parágrafos, frases com 36+ palavras, termos frequentes e indícios de comparação, exemplos e qualificação.
- [x] Comparador entre primeira versão e reescrita: ocorrências adicionadas/retiradas, termos novos, contagem total; preserva os dois textos, checklists e reflexões já salvos.
- [x] Carregamento sob demanda e pré-cache offline; 32 suítes Node e teste Chromium DOM a 390 px.
- [ ] **Próxima prioridade inglesa:** aprofundar instruções de produção oral e oferecer avaliação linguística confiável e auditável, sem inventar pontuações; ampliar escuta autêntica e validar qualidade curricular com docentes.
- [ ] **Homologação:** E2E com origem HTTP(S), IndexedDB, CSP e Service Worker simultaneamente; testes físicos Android/iOS e acessibilidade assistiva.
- [ ] **Francês:** conteúdo A1–C2 complementar preservado; bancos de provas independentes e revisão pedagógica continuam pendentes, sem antecipar prioridade do inglês.

---

# Novidade v0.26.0 — síntese crítica entre fontes

- [x] Inglês B2–C2: seis contrapontos autorais com três questões comparativas cada (18), áudio sintético e cadernos de evidência.
- [x] Verificação literal de citações das duas fontes, contador de palavras, preservação no backup local e retomar/refazer sem mexer nos supertestes.
- [x] Suítes de Node, DOM simulado, Chromium DOM em viewport móvel, testes de pacotes e HTTP.
- [ ] **Pendente:** correção linguística e semântica da síntese, áudio humano/autêntico, avaliação por professor e validação completa HTTPS + SW + CSP + IndexedDB + Firebase.

---

# UaiBrain Línguas v0.25.0 — pacotes determinísticos e francês completo

**Importante:** Inglês continua sendo o produto principal e a prioridade de refinamento. O francês enviado pelo usuário contém **A1–C2**, não somente A1; a v0.23–v0.24 disponibilizava apenas a primeira faixa por escolha de implementação. Esta versão restaura **todo o conteúdo original** (31 unidades / 93 lições / 651 exercícios), preservando o ID histórico `fr-pt-a1` e sem alegar certificação ou revisão pedagógica.

## Como iniciar

No Windows, extraia o ZIP e execute `iniciar-site.bat` (Python 3 instalado). Abra `http://127.0.0.1:8017`. **Não abrir diretamente via `file://`**, pois os novos pacotes são carregados por `fetch`. Não houve deploy.

## Arquitetura v0.25

- `sources/fr-pt-a1.json`: arquivo-fonte francês A1–C2 integral, fornecido pelo usuário.
- `data-source.js`: estrutura de origem do inglês, preservada para o build e testes Node.
- `tools/build-course-packs.mjs`: gerador determinístico que mantém IDs e exercícios sem mudanças e cria 12 arquivos JSON (um por nível de cada idioma) e `course-manifest.js`.
- `course-manifest.js`: metadados leves com todas as 118 unidades, sem carregar os exercícios das faixas ainda não visitadas, e hashes SHA-256 dos pacotes.
- `data.js`: no navegador, usa manifesto + `ensureBuiltInLevel` com `fetch`, conferindo hash/tamanho, IDs, níveis e contagens antes de integrar as lições; testes Node continuam usando a fonte original.
- `sw.js`: inglês A1–C2 e francês A1 disponíveis no pré-cache offline após instalação; francês A2–C2 carregados e armazenados em cache sob demanda depois da primeira visita online. Sem `skipWaiting`/`clients.claim`.
- `firebase.json`: exclui fontes usadas só pelo build da publicação futura. A aplicação original UaiBrain/Firebase NÃO foi alterada.

Para gerar ou verificar os pacotes (Node 22+): `node tools/build-course-packs.mjs` ou `node tools/build-course-packs.mjs --check`. Depois execute `node tools/course-packs-smoke.mjs`.

## Limitações e garantias

- O francês dispõe de conteúdo A1–C2, porém supertestes e nivelamento ainda reutilizam algumas perguntas de prática e **não constituem certificação CEFR**.
- O curso de francês não foi revisado por professor(a), e não foi homologado no celular. Voz/ditado em fr-FR dependem do navegador.
- O teste Chromium `tools/e2e-packs-dom.py` usa DOM real, porém simula respostas dos pacotes na memória porque o navegador desta execução bloqueia localhost; portanto **não valida HTTP + IndexedDB + SW + CSP em conjunto**.
- O inglês mantém 87 unidades, 192 lições, 1.333 atividades e avaliações independentes por unidade. A conclusão pedagógica até C2 exige revisão especializada, escuta autêntica, tarefas extensas e avaliações de produção oral e escrita.
- Custo operacional previsto R$0 dentro das cotas do Firebase Spark; nenhum serviço pago e nenhum deploy autorizado.

---

# Roadmap — UaiBrain Línguas após v0.24.0

## Estabilização v0.24 (inglês prioritário; francês complementar)

- [x] Carregamento sob demanda de Conversar, Escrever e Leituras críticas, preservando os arquivos no cache offline.
- [x] Snapshot de persistência sem re-clonar cursos locais volumosos em ações de progresso; edição de cursos força nova versão e mantém a ordem das gravações.
- [x] Corrigida a marcação `lang` de diálogos, passagens e exemplos, sem mudar o idioma dos menus.
- [x] Corrigido arquivo de importação espanhol usado apenas como fixture de teste: teoria e nível CEFR obrigatórios.
- [x] E2E com DOM Chromium real e módulos locais por Blob: inglês, francês e terceiro curso importado; teste objetivo do layout 390px. Navegação HTTP bloqueada neste ambiente.
- [x] 28 suítes smoke Node passaram; 41 arquivos JS com sintaxe válida.
- [ ] Testar E2E HTTP com Playwright, IndexedDB e CSP/Firebase no Emulator. Este item **não** é cumprido pelo teste via Blob.
- [x] v0.25: consolidar currículo do inglês em JSON por nível, gerador determinístico e manifesto de hash. IDs antigos preservados; validação em HTTP+SW real ainda pendente.
- [ ] Validar microfone, TTS e PWA em Android/iPhone e em dispositivos reais.

## Concluído como base funcional (não como proficiência certificada)

- [x] Site estático PWA, offline-first, gratuito, não integrado ao UaiBrain principal, sem deploy.
- [x] Navegação mobile-first por nível, teoria, leitura, áudio, exercícios de fala e escrita, avaliação de unidade e correção de respostas objetivas.
- [x] Nivelamento curto com autoavaliação A1–C2, superteste por unidade, progresso e revisão.
- [x] Estrutura curricular de inglês: 87/87 unidades com material inicial e banco de avaliações próprio.
- [x] **v0.18:** segunda lição nas 17 últimas unidades (B1–C2): 87/87 unidades têm ao menos duas lições, 192 lições no total e 1.333 atividades práticas.
- [x] **v0.19:** 12 oficinas de conversação A1–C2, com 36 turnos, possibilidade de ditar ou digitar, respostas e feedback comparativo sem pontuação fictícia, persistidos localmente e incluídos no backup.
- [x] **v0.20:** 12 bifurcações editoriais nos diálogos (alternativa para os dois turnos finais de cada situação), checklist de autorrevisão A1–C2 e gravação local temporária via MediaRecorder. Caminho e checklist entram no backup, áudio não.
- [x] **24 suítes automatizadas de regressão**, incluindo fluxo de conversa, ditado simulado, persistência e progresso anterior.

- [x] **v0.21:** três palestras oficiais TED B2–C2 com 12 questões autorais, guia de escuta e correção que preserva as opções escolhidas; total de 11 vídeos com avaliação e link de transcrição. Sem reprodução offline de mídia externa.

- [x] **v0.22:** laboratório próprio de escrita: 12 propostas autorais A1–C2, planejamento, primeira versão, reescrita, comparação, rubricas para autoavaliação e armazenamento offline. Não atribui notas fictícias.

## Ainda indispensável para um curso de inglês realmente completo até C2

1. [ ] **Profundidade pedagógica além de duas aulas:** expandir progressivamente as 87 unidades com mais tarefas contextualizadas, materiais extensos, vocabulário produtivo, revisões e objetivos CEFR específicos por habilidade. A meta mínima de duas aulas não garante domínio do nível.
2. [ ] **Escuta autêntica:** ampliar material autêntico com transcrições verificadas, direitos de uso e diversidade de sotaques; ainda são poucas fontes e o YouTube depende de internet. Manter conteúdo alternativo offline.
3. [ ] **Fala e interação avançadas:** ampliar os 36 turnos guiados para diálogos ramificados, apresentações e mediação, com rubricas por nível e eventual avaliação humana. Ainda não há transcrição confiável em todos os navegadores nem avaliação fonética; não apresentar exemplos e detecção lexical como fluência certificada.
4. [ ] **Escrita avançada:** as 12 oficinas com reescrita estão implementadas, mas ainda faltam mais tarefas por unidade, feedback linguístico validado, tarefas com referências verificadas e correção humana para calibração.
5. [ ] **Calibração e auditoria das provas:** revisão linguística de cada resposta e distrator, balanceamento por habilidade, verificação de dificuldade e reavaliação de limites de aprovação e nivelamento.
6. [ ] **Acessibilidade e uso real no celular:** testes Android/iPhone com teclado virtual, barra fixa, orientação, zoom, leitor de tela, PWA, microfone, escuta sintetizada e player do YouTube.
7. [ ] **Segurança/contas e operação gratuita:** homologação das regras do Firestore, isolamento de usuários, sincronização offline e cotas do Spark antes de qualquer publicação.
8. [ ] **Francês:** próximo curso após consolidação e revisão do inglês; manter trilhas, progresso e fonética separados.
9. [ ] **Integração final ao UaiBrain:** apenas depois de validação e autorização expressa; não publicar sem aprovação.

## Métricas sem confusão

| Indicador | Estado |
|---|---|
| Cobertura de unidades com material inicial | 87/87 = 100% |
| Cobertura de unidades com provas próprias | 87/87 = 100% |
| Cobertura de unidades com ≥2 lições | 87/87 = 100% |
| Lições no curso | 192 |
| Diálogos guiados / turnos | 12 / 36 |
| Atividades de prática | 1.333 |
| Oficinas adicionais de escrita | 12 (duas por nível) |
| Comparação de primeira versão e reescrita | Implementada localmente |
| Certificação pedagógica CEFR A1–C2 | Não realizada |
| Testes reais em iPhone/Android | Pendentes |

**100% de cobertura estrutural mínima não significa curso 100% pedagógica ou linguisticamente validado.**

## Pendências específicas v0.22

- [ ] Testar consentimento e permissão do microfone em Android Chrome e iPhone Safari (HTTPS), interrupção, repetição, teclado virtual e barra móvel.
- [ ] Homologar os campos de escrita, o foco de teclado, o layout de comparação e a preservação do texto ao usar Voltar no Android/iOS.
- [ ] Melhorar sincronização de rascunhos e diálogos sem sobrescrever respostas em mais de um dispositivo; **nesta versão, somente armazenamento/backup local**.
- [ ] Expandir gravações autênticas e exercícios com transcrições oficiais verificadas, com falas do cotidiano além de palestras TED. Voz sintética não equivale a diálogo real.
- [ ] Revisar linguisticamente os 12 roteiros e critérios de autorrevisão com especialistas.

## Critérios de aceite para a próxima fase

- [ ] Testar reprodução e gravação pelo navegador em Android Chrome e Safari iOS via HTTPS, inclusive negar permissão e rotacionar a tela.
- [ ] Incluir material auditivo autêntico autorizado e legendas/transcrições revisadas nas tarefas que comprovam compreensão, e não somente ditado.
- [ ] Introduzir interação mais livre e rubricas calibradas com avaliadores humanos; o botão de checklist não substitui verificação externa de habilidades.
- [ ] Revisar todos os enredos alternativos e seus exemplos com professor qualificado.

## Entrega v0.30.0 — Integração e fechamento das lacunas mensuráveis

- [x] Seis projetos finais formativos independentes, de A1 a C2, com 42 itens de leitura e escuta, tarefas abertas e checklists específicos.
- [x] Corrigir gabarito depois de concluir, com transcrição da escuta oculta até a submissão; separar leitura de escuta e não emitir um resultado CEFR.
- [x] Portfólio exportável para avaliação humana e histórico de dez tentativas; preservar progresso, notas antigas e IDs de francês.
- [x] Inspecionar estruturalmente todos os 1.333 exercícios ingleses e 651 franceses; reparar atividade ambígua de associação do verbo `to be` na fonte e no pacote.
- [x] Mantê-los offline por pré-cache, sem impedir a prática existente quando o pacote opcional estiver indisponível.
- [x] Automação Node e teste DOM Chromium, sem alegar validação HTTPS ou iPhone/Android.
- [ ] Revisão pedagógica humana e calibração com estudantes reais **(imprescindíveis antes de declarar conclusão C2)**.
- [ ] Diversidade de áudio humano autorizado, expressões espontâneas e fala avaliadas por especialista.
- [ ] E2E real em HTTPS com CSP, IndexedDB, Service Worker e Firestore, mais testes físicos.

Consulte `MATRIZ_HOMOLOGACAO_INGLES.md` para critérios verificáveis de homologação e `RELATORIO_AVANCO_V30.md` para esta entrega.


## Avanço v0.31.0 — Fontes e escuta autêntica com direitos documentados

- [x] Primeira curadoria pública: 13 itens com fonte/licença/status de distribuição, por nível e modalidade.
- [x] Cinco microtrechos literários com 10 perguntas independentes e salvamento de respostas.
- [x] Links externos para três audiolivros do LibriVox, três filmes mudos do acervo da Library of Congress e duas performances com licença registrada no Commons.
- [x] Proteção contra URL não HTTPS / domínios não permitidos no validador editorial.
- [x] Página lazy-loaded e pré-cache offline dos metadados; nenhum áudio/vídeo de terceiros incluso.
- [x] Testes de conteúdo, direitos, backup e interface mobile simulada.
- [ ] Revisão jurídica das obras/gravações em todos os países de lançamento e sistema de monitoramento de links alterados.
- [ ] Ampliar áudios de conversação espontânea com direitos de gravação e transcrições acessíveis (prioridade inglês B2–C2).
- [ ] Filmes com falas realmente liberadas (o catálogo atual de filmes é mudo) e tarefas com timecodes/transcrição verificada.
- [ ] Revisão pedagógica e física em dispositivos móveis.

## Avanço v0.32.0 — Conversas humanas acessíveis por fonte oficial

- [x] Seis podcasts oficiais NASA de B1–C2, com transcrições oficiais verificadas no conteúdo textual das páginas de origem.
- [x] 24 perguntas autorais objetivas, correção e explicações; alternativas balanceadas.
- [x] Diário de escuta em três etapas, persistência e backup; IDs dos cursos preservados.
- [x] Testes Node e Chromium DOM, sem redistribuir áudio/vídeo/transcrição.
- [ ] Checar reprodução real em cada sistema/navegador, duração e timecodes exatos de cada segmento.
- [ ] Diversificar sotaques e situações cotidianas fora do universo NASA/inglês norte-americano.
- [ ] Revisão pedagógica com professor e alunos-piloto, E2E HTTPS real e homologação mobile.

## Avanço v0.33.0 — Situações cotidianas e origens diversas

- [x] Oito fontes de A1–B2 (VOA, ABC Education, British Council) com links e referências de direitos verificáveis.
- [x] 32 perguntas independentes, respostas balanceadas, diário de escuta offline/backup e filtros pela origem.
- [x] Diferenciar páginas em domínio público dos links para conteúdo sob copyright: não incorporar mídias de terceiros.
- [x] 39 suítes Node e E2E DOM no Chromium aprovados; francês e cursos intactos.
- [ ] Introduzir fontes com transcrição e vozes verificadas de C1/C2 e fora da América do Norte/Austrália.
- [ ] Homologação HTTPS/CSP/SW/IndexedDB de ponta a ponta e reprodução física Android/iOS.
- [ ] Revisão por professor e verificação de áudio real e minutagens para todas as fontes.


## Avanço v0.36.0 — Diversidade de contextos e agenda de escuta

- [x] Adicionar quatro fontes oficiais do British Council, com 16 questões autorais (Hong Kong, Barcelona, Cornualha, entrevistas multiculturais no Reino Unido).
- [x] Distinguir contexto/nacionalidade declarada de identificação fonética de sotaque; não inventar duração, data de gravação ou perfil dos falantes.
- [x] Agenda local voluntária de reescuta, intervalos 1/3/7/14 dias, filtro de itens vencidos e exportação para portfólio.
- [x] Manter pré-cache dos exercícios próprios; mídia/transcrição protegida acessível por link oficial.
- [ ] Ampliar efetivamente a variedade de falas naturais não roteirizadas de África, Ásia e América Latina, com classificação de vozes baseada em metadados explícitos ou validação humana.
- [ ] Testar reescuta e Service Worker com IndexedDB real/HTTPS e aparelho Android/iPhone.
- [ ] Avaliar retenção real com alunos, revisão humana, direitos e sensibilidade de nível CEFR.


## Avanço v0.37.0 — Francês em conversação e escrita (novo foco)

- [x] Abrir abas Conversar e Escrever no curso francês, preservando navegação inglesa independente e acesso a Idiomas no mobile.
- [x] Doze conversas A1–C2 (36 turnos), com estímulo, tarefa, dica, exemplo de resposta e checklist formativo.
- [x] Doze propostas de escrita A1–C2 (gênero, planejamento, rascunho, reescrita, comparação e reflexão).
- [x] Respostas francesas persistidas em chaves específicas, backup original e portfólio Markdown sem misturar textos do inglês.
- [x] Síntese de voz `fr-FR` e ditado opcional sem pontuação de pronúncia ou API paga.
- [x] Novos testes Node e Chromium DOM 390 px, regressão dos pacotes e inglês.
- [ ] Elaborar curadoria de escuta humana francófona de origem comprovável, com direitos analisados.
- [ ] Revisar linguisticamente os 24 exercícios abertos e os 651 exercícios curriculares com professor(a).
- [ ] Validar correspondência real entre dificuldade e níveis, com avaliação humana e estudantes.
- [ ] Homologar em HTTPS, Service Worker, IndexedDB e Android/iOS reais; sem deploy até autorização.


## Correção v0.37.1 — Ordem pedagógica do material

- [x] Exibir texto/áudio **antes** do enunciado e alternativas nos exercícios de leitura, diálogo e escuta, em lições e avaliações.
- [x] Exibir contexto antes da pergunta na revisão, com transcrições de áudio disponíveis somente após a resposta.
- [x] Preservar a ordem usual para exercícios sem contexto separado; manter gabaritos e estado local.
- [x] Validar layouts em 390 px, regressões do inglês/francês e integridade dos currículos.
- [ ] Homologar em navegador real sob HTTP(S), Service Worker e IndexedDB; validar experiência física mobile antes de deploy autorizado.

## Atualização v0.42.0 — francês

- [x] Gramática aplicada A1–B2: 16 oficinas de teoria autoral, 48 questões e 16 produções livres.
- [x] Nova página responsiva, navegação por teclado nativa, foco preservado, áudio TTS opcional, registro, backup e exportação.
- [x] Bibliografia de referência e barreira de copyright (não distribuir PDFs).
- [ ] Expandir gramática para C1–C2 e lacunas A1–B2 (meta editorial provisória 32 oficinas no total).
- [ ] Auditoria pedagógica com professor(a) e testes em alunos; verificar correção de exemplos/alternativas.
- [ ] Completar materiais de áudio, músicas e vídeos autorizados e fontes orais diversas, sem republicar mídia protegida.
- [ ] Configurar projeto Firebase do Línguas com Auth/Firestore e homologar regras no Emulator, concorrência, recuperação e migração de origem.
- [ ] Verificar HTTPS + CSP + SW + IndexedDB + Firebase em navegador e dispositivos reais.

**Indicadores v0.42:** índice histórico 80% (inalterado e não abrange gramática); gramática aplicada 16/32 = 50%, nova dimensão não ponderada. Sem deploy.

## Atualização v0.43.0 — gramática francesa avançada

- Entregues: 19 oficinas C1/C2 originais (35 no total), temas de argumentação, modalização, discurso indireto, referência, hipótese e coesão; 57 questões e 19 exercícios livres com critérios de autorrevisão.
- Próximo gargalo: revisão humana de francês, equivalência real de conteúdo/audiovisual e avaliações C1/C2 independentes.
- Infraestrutura: Firebase próprio permanece não configurado; exige testes de regras, Auth, migração e dois dispositivos antes de deploy.
- **Nunca publicar o projeto sem autorização do usuário; UaiBrain principal permanece separado.**

## Atualização v0.44.0 — francês B2–C2 Perfectionnement

- [x] 12 oficinas autorais adicionais sobre dificuldades de gramática e discurso, com 36 questões e 12 produções livres (47 oficinas no total).
- [x] Filtro `Revisar erros (N)`, por oficina e compatível com o filtro de nível; sem reescrever as respostas anteriores.
- [x] 48 suítes Node aprovadas, E2E DOM de oficina C2 e revisão de erros em viewport móvel, pré-cache e hashes curriculares íntegros.
- [ ] Revisão linguística independente, calibragem CEFR e avaliação com estudantes reais.
- [ ] Novos materiais de escuta/vídeo avançado, com curadoria de fontes e direitos documentados.
- [ ] Homologar Firebase independente com Emulator/UIDs/conflitos e integração HTTPS/SW/IndexedDB, sem deploy até aprovação.

**Indicador histórico do francês: 80% (inalterado; não contempla a gramática nas ponderações).**

### v0.45.0 — avaliações independentes de francês
- [x] Seis projetos finais autorais de A1 a C2, equivalentes funcionais aos projetos finais ingleses.
- [x] Leitura, diálogo sintético, 42 questões objetivas com feedback, 12 tarefas abertas e portfólio exportável.
- [x] Histórico por nível e isolamento de progresso inglês/francês.
- [x] Corrigido cache de módulos opcionais por idioma (`praticar`, `acervo`).
- [ ] Homologação pedagógica humana, audições com falantes nativos, mídia real com direitos verificados.
- [ ] Firebase independente: configuração, Security Rules em Emulator, login e sincronização em dois dispositivos.
- [ ] Homologação real HTTP/PWA/IndexedDB e celulares físicos.

### v0.48.0 — matriz de quatro volumes CLE (17/10/2026)
- [x] Inventário das quatro referências bibliográficas por núcleo gramatical, sem redistribuir páginas ou exercícios.
- [x] 12 oficinas originais complementares A1–B1; 36 questões, 12 redações livres, todas integradas ao catálogo existente.
- [x] Teste próprio de novos IDs, chaves de progresso, backup e pré-cache offline.
- [ ] Cobertura de todos os subtópicos do currículo; o plano anterior de 32 oficinas quantitativas não garante cobertura exaustiva.
- [ ] Validação pedagógica de professores, integração Firebase/IndexedDB/Service Worker real, testes em dispositivos físicos.


## Após v0.53.0

- Revisar com professor(a) as 186 questões de escolha listadas na matriz v53 e adjudicar ambiguidade por nível.
- Validar Firebase independente com contas isoladas e histórico de revisões longo, sem publicar.
- Homologar offline-first, Service Worker e IndexedDB em HTTPS e dispositivos físicos.
