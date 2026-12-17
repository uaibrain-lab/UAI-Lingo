# UAI-Lingo — evolução local-first inspirada no FreeLingo

**Objetivo:** curso A1–C2 com tutor inteligente, revisão adaptativa e prática completa, sem custo operacional de IA ou infraestrutura para o mantenedor. O FreeLingo (https://github.com/ArtCC/freelingo) é referência funcional, não base de código. Manter o UAI-Lingo independente e o conteúdo/IDs atuais. O FreeLingo declara AGPL-3.0: não transplantar código, prompts, conteúdo, mascote ou assets sem verificar licenças e obrigações; implementar soluções autorais a partir de requisitos.

## Contrato inegociável de custo, segurança e experiência

- Firebase exclusivamente Spark para hospedagem, autenticação e sincronização existentes; sem Blaze, Cloud Functions/Run pagos, cartões de cobrança ou atualizações automáticas de plano. Continuar modo visitante e progresso no dispositivo mesmo se quota esgotar. Nenhum deploy sem autorização explícita.
- IA principal no navegador via WebGPU, com Web Worker e fallback WASM somente onde o modelo/runtime suportar e apresentar desempenho utilizável. Sem instalar servidor ou escolher modelo obrigatoriamente. Downloads automáticos sob demanda ao abrir tutor, com tamanho estimado, aviso para rede móvel e opção para cancelar/excluir; cache local por modelo/versão e verificação de integridade. Não transferir modelos pesados em todo acesso ao curso. Distribuição por origem externa compatível com licença, CORS, integridade, disponibilidade e termos; não gastar franquia Firebase com pesos pesados. Uma primeira transferência é inevitável; cache pode ser removido pelo navegador.
- Se não couber no hardware: explicar claramente, preservar trilha e conversa guiada; oferecer provedor online gratuito opcional com limite rígido, API pessoal (BYOK), ou endpoint pessoal Ollama/compatível. **Nenhuma compra, cota paga, fallback cobrável ou segredo do mantenedor no cliente.** Assinatura de chatbot não equivale a crédito de API. Não pedir credencial de conta ou senha.
- Chaves pessoais somente sob controle do usuário, nunca em logs, código, Firestore, analytics, backup ou histórico de chat. Testar CORS/HTTPS e isolamento; quando provedor exigir backend, usar endpoint mantido pelo próprio usuário, não um relay central faturável. Nunca enviar chave ao destino diferente do provedor explicitamente escolhido.
- IA não avalia proficiência certificada nem substitui professor. Correção com evidências e incerteza; aluno pode contestar. Não remover conteúdo autoral nem conceder progresso/XP a respostas geradas.
- A interface deve continuar com a identidade atual, responsiva, sem indicadores de engenharia ou propaganda. Controles da IA aparecem no contexto; detalhes avançados em ajustes.

## Expansão de idiomas (v0.60)

- [x] Espanhol, italiano e alemão selecionáveis, com material A1 inicial autoral, exercícios, revisão, tutor, áudio e progresso separado. Sem declarar cobertura integral do A1.
- [ ] Completar A1 e ampliar níveis; preparar mandarim, japonês, coreano e russo (escritas/IME), outras línguas europeias e variantes regionais.
- [ ] Separar idioma nativo/interface para português como língua estrangeira e revisar retenção/sincronização Spark antes de escalar. Veja [roadmap de idiomas](ROADMAP_IDIOMAS.md).

## Fase 1 — jornada e revisão (v0.56)

- [x] Plano de estudos determinístico por idioma: meta até nível, 4/8/12/16 semanas, 3/5/7 dias, minutos disponíveis; cronograma a partir do diagnóstico, respeitando ordem, IDs e desbloqueios existentes.
- [x] Replanejar automaticamente o que falta a cada dia/atividade; alertar quando a meta não cabe no prazo; não esconder lições nem marcar automaticamente como concluídas.
- [x] Preferências locais com backup, sem novas operações no Firebase; integração na home, abertura das lições do calendário e pré-cache dos módulos.
- [x] Corrigir fila de revisão que tratava lapsos históricos como vencimento permanente; ordenar por vencimento, manter lapsos e separar erros ainda não corrigidos por curso.
- [ ] Homologação física Android/iOS e sincronização opcional dos planos após projetar retenção/conflitos e regras Spark; preferências do plano atualmente só locais/backup.
- [ ] Teste adaptativo: banco por nível/competência, escalonamento após respostas, alternativa “não sei”, limite adaptativo de itens, recomendações por lacuna; preservar banco independente de supertestes e não converter sugestão a certificado. Relacionar competências curriculares e evidências, sem inferir fluência a partir de poucas questões.
- [ ] Plano integrado à revisão, prática oral, escrita, acervo e avaliações: reservar sessões/checkpoints por competência, rascunhos e agenda semanal editável, escolher dias específicos, indicar estimativas, autoajustar disponibilidade sem avançar nível artificialmente.

## Fase 2 — IA local navegador (prioridade estratégica imediata após v0.56)

- [ ] Spike funcional com WebLLM/Transformers.js ou runtime equivalente: pin de versões, modelos pequenos multilíngues quantizados (avaliar licenças de runtime, pesos e arquivos; não pressupor que “open weights” é open source), Worker isolado, CSP mínima e verificação de WebGPU/memória. v0.58: modelo real inicializado e geração real comprovada em Chromium com GPU por software e transporte de arquivos públicos via fixture. Falta repetir com rede explicitamente desligada após recarregar do cache e homologar GPU física.
- [ ] Benchmark EN/FR: qualidade de instruções em português, resposta em idioma-alvo, primeira resposta, tokens/s, RAM, VRAM, tamanho/cache, cancelamento, erros de GPU, aquecimento e bateria; incluir tablet Android SM-P613, celular modesto, PC Windows e iOS/Safari. Escolher automaticamente só entre modelos testados; não presumir capacidade pelo user-agent.
- [ ] Carregamento progressivo quando realmente suportado, pré-checagem de espaço, indicador de progresso e recuperação de interrupções, armazenamento persistente quando permitido, limpar modelo e fallback sem gerar cobranças. Não carregar pesos ao iniciar uma aula convencional.
- [ ] Contrato universal independente do runtime: geração/streaming, cancelamento, idioma, contexto da lição, orçamento de tokens, validação de saída estruturada e erros explícitos. Configuração avançada opcional de modelo/provedor, sem envio de dados pelo padrão.
- [x] v0.58 — tutor textual experimental: diálogo com o estudante no seu nível, explicação em português, exemplos contextualizados e feedback de erro. Contexto mínimo pela lição, nível e idioma; conversa com limite de tamanho apenas na memória da sessão, descartável e isolada por conta/idioma. Memória persistente opt-in e qualidade pedagógica ainda pendentes.
- [x] v0.58: atalho de pergunta na teoria da lição, com contexto de idioma, nível e título, sem XP/desbloqueio.
- [x] v0.59: tutor com consulta determinística ao material da lição, fonte explícita, traduções exatas e atalhos de exemplos/erro/prática; não exige WebGPU nem modelo. Regras e exemplos passam a fundamentar o prompt local.
- [ ] Vincular dificuldades detectadas, oficinas, vocabulário mais amplo e feedback em respostas abertas; aprofundar qualidade e continuidade entre atividades.
- [ ] Provedores extras: Firebase AI Logic/Spark (somente modelos/cotas elegíveis, App Check, limite por usuário), Cloudflare Workers AI Free (limite rígido), BYOK dos provedores compatíveis e Ollama/servidor pessoal. Verificar termos, CSP e CORS; manter sem modo pago no projeto. Indicar quando texto/áudio sai do dispositivo e qual provedor recebe.

## Fase 3 — vocabulário, flashcards e recursos

- [ ] Extrair vocabulário dos materiais autorais por idioma/nível/tema, deduplicar com contexto, variantes, gênero/plural, flexões e sentido; permitir busca e salvar palavra na lição/leitura/conversação.
- [ ] Dicionário/fraseário offline com pronúncia, traduções e exemplos autorais contextualizados; filtros por função comunicativa (viagem, compras, saúde, trabalho, vida social, estudos). Possibilidade de glossário pessoal e importação/exportação.
- [ ] Flashcards propriamente ditos, reversíveis e com áudio opcional, criação manual/automática controlada e fila por curso. Adotar FSRS com implementação/dependências licenciadas verificadas, eventos de revisão, notas Again/Hard/Good/Easy, migração preservando IDs e histórico legado, sem inventar eventos. Limites de revisão configuráveis pelo estudante, não monetização.
- [ ] Biblioteca pessoal de gramática: favoritos, busca de teoria/exemplos, práticas curtas com histórico e recomendações, revisão de erros, expansão do inglês onde faltar referência independente. Reutilizar as 76 oficinas francesas existentes e seus vínculos em vez de duplicá-las.
- [ ] Sessões de leitura/escuta suplementar por nível e assunto (curadas primeiro, geradas opcionalmente com IA). Manter fontes de mídias verificadas, transcrição só quando permitida, não reproduzir material protegido.

## Fase 4 — fala e escrita inteligentes

- [ ] Captura de voz e reconhecimento local via Whisper/Transformers.js onde viável, diferenciando transcrição de avaliação de pronúncia. Fallback para Web Speech, gravação local e texto. Consentimento explícito para enviar áudio a serviço externo.
- [ ] Voz natural local via Kokoro/runtime compatível com navegador; testar suporte inglês/francês, selecionar voz por idioma, velocidade, interrupção, descarte de áudio. Preservar síntese nativa como alternativa.
- [ ] Conversação com voz em turnos, depois experiência contínua com VAD, estados de escuta/pensando/falando, interrupção e retomada, latência mensurada. Nunca escutar microfone fora de sessão autorizada.
- [ ] Situações de role-play (cotidiano, viagem, serviços, amizade, trabalho, estudos e saúde como comunicação linguística), objetivo claro e feedback final; reutilizar cenários ramificados existentes e criar novos autorais, sem restringir a prática a um caminho.
- [ ] Feedback de escrita por IA: correção fundamentada, trechos problemáticos, explicação em português, reformulação, registro formal/informal, comparação entre versões, preservar original e permitir aceitar/recusar sugestões. Não emitir notas CEFR fictícias.
- [ ] Pronúncia: transcrição não comprova fonética; somente adicionar avaliação acústica após validação com falantes/docentes, sotaques, tolerância a variantes e transparência de limites.
- [ ] Conteúdo extra sob demanda a partir de competências fixas, com validação de schema/gabarito, segurança, indicação de conteúdo IA e revisão; nunca substituir a trilha estruturada ou alimentar prova certificadora.

## Fase 5 — jogos, progresso e retenção

- [ ] Modo Detetive de erros (localizar e corrigir o trecho incorreto com justificativa).
- [ ] Modo Ordenar frases e Pares de vocabulário, reaproveitando o motor existente order/match em vez de duplicar o código; sessões independentes e aleatorização reproduzível.
- [ ] Jogos de contextualização, velocidade opcional, desafios baseados nas dificuldades e níveis; acessibilidade, sem penalizar resposta lenta ou bloquear estudo.
- [ ] Painel de competências (gramática, léxico, compreensão, escrita, fala); hoje, últimos sete dias, metas, revisão vencida, histórico por idioma e pontos claramente distintos de domínio.
- [ ] Relatório semanal/retrospectiva e conquistas por constância e domínio demonstrado, sem contagem duplicada de XP nem recompensar respostas geradas por IA. Testes finais de nível formativos com justificativas e indicação de conteúdo a revisar; não vender certificação.
- [ ] Isolamento de planos e progresso por idioma/variante, interface/nativo/idioma-alvo independentes, alternância sem perda de sessão. Expansão gradual após revisão pedagógica do inglês/francês; adaptar autores/apoio PT-BR, não importar bancos AGPL/protegidos diretamente.

## Fase 6 — estabilidade e publicação

- [ ] Homologar HTTPS/PWA, Service Worker, cache de modelo, CSP, IndexedDB, backup/restore, acessibilidade e aparelhos reais; testes de perda de conexão e falta de espaço durante inferência.
- [x] v0.57: sincronização automática local-first após vínculo, com envio agrupado, retomada offline, consulta econômica por marcador remoto, isolamento por conta e retentativas limitadas. Testes do agendador e da aplicação com transporte simulado; 31 verificações de regras Auth + Firestore executadas no Emulator.
- [ ] Homologar em dois dispositivos reais, configurar projeto independente Spark e revisar retenção escalável de histórico. Nunca armazenar pesos ou áudio desnecessário no Firestore. Alertar e preservar progresso local na falta de quota.
- [ ] Revisão pedagógica independente das 285 lições EN/FR (1.984 atividades curriculares), das atividades IA e dos novos materiais; não usar contagens como validação de eficácia.
- [ ] Telemetria somente opcional e minimizada/local, se útil; evitar sistemas de marketing, cobrança, Stripe/RevenueCat, assinaturas, Redis, PostgreSQL e infraestrutura Docker central do FreeLingo. Não são requisitos do UAI-Lingo.
- [ ] Publicar somente após autorização, com revisão de licenças, testes comprovados e documentação de limites.

## Referências funcionais (leitura, não incorporação de código)

- [Planejamento determinístico](https://github.com/ArtCC/freelingo/blob/main/backend/app/services/study_plan_generator.py)
- [Avaliação adaptativa](https://github.com/ArtCC/freelingo/blob/main/backend/app/services/assessment.py)
- [Flashcards SM-2](https://github.com/ArtCC/freelingo/blob/main/backend/app/services/flashcard_sm2.py) (UAI-Lingo optará por estudar FSRS)
- [Recursos curriculares](https://github.com/ArtCC/freelingo/blob/main/specs/learning-resources.instructions.md)
- [Biblioteca gramatical](https://github.com/ArtCC/freelingo/blob/main/specs/grammar-practice.instructions.md)
- [Conversação por voz](https://github.com/ArtCC/freelingo/blob/main/specs/voice-conversation.instructions.md)
- [Situações](https://github.com/ArtCC/freelingo/blob/main/specs/situations.instructions.md)
- [Jogos](https://github.com/ArtCC/freelingo/blob/main/specs/games.instructions.md)
- [Geração/avaliação de lições](https://github.com/ArtCC/freelingo/blob/main/backend/app/services/lesson_generator.py)
- [Memória](https://github.com/ArtCC/freelingo/blob/main/specs/memories.instructions.md)

**Regra de progresso:** marcar item concluído apenas quando integrado no fluxo do aluno e verificado por teste apropriado. Diferenciar teste puro, DOM simulado, navegador real, dispositivo físico e produção. A conclusão de uma rodada não significa homologação do produto.
