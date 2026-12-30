# UaiBrain Línguas v0.54.0 — integridade de histórico e pré-homologação Firebase

**Origem:** pacote v0.53.0. **Escopo:** Firebase independente, sem deploy; conteúdo dos cursos inalterado.

## Implementação

- Serialização única das sessões para o documento principal e os oito shards (`serializeCloudSession`). Preserva `details[].id` juntamente com `type` e `correct`; não modifica os identificadores de sessões ou perguntas.
- A transferência é interrompida (sem iniciar uma escrita parcial) quando há mais de 500 sessões no estado, IDs de sessão duplicados, detalhes inválidos ou mais de 200 detalhes por sessão. A mesma verificação protege `cloudPayload` e `sessionShards`.
- Modo opt-in de Firebase Auth/Firestore Emulators, restrito a HTTP no loopback e a projeto `demo-*`; configuração desabilitada por padrão, sem credenciais reais.
- Script de integração REST com **15 verificações planejadas**, cobrindo criação de contas descartáveis A/B, acesso próprio e cruzado, schema inválido, documento com campo extra, shards permitidos e proibidos e exclusão bloqueada.
- Teste de protocolo local: duas cópias de progresso, conflitos de redação recuperáveis, gravação de ID de questão e erros que deixam o estado original inalterado.
- Atualização do cache offline do shell e documentação de execução segura do Emulator no arquivo `FIREBASE_INDEPENDENTE_V41.md`.

## Validação e limites

- **58/58** suítes Node `tools/*smoke.mjs` aprovadas e `node tools/build-course-packs.mjs --check` sem alterações. **130/130** scripts JS/MJS válidos. **66/66** entradas do shell offline existentes. **22/22** arquivos críticos de conteúdo e aplicação idênticos à v0.53.0.
- Chromium DOM simulado: painel de conta e backup, seis avaliações francesas, 22 verificações de teclado e 18 arranjos contexto/pergunta/resposta.
- **Não homologado:** testes REST reais Auth/Firestore Emulator, HTTPS + Service Worker + IndexedDB, contas Google reais, múltiplos dispositivos e testes físicos. Falta o Firebase CLI ativo com portas 8080/9099 para executar `node tools/firebase-emulator-integration.mjs --run`.
- Preservado o limite local já existente de 500 sessões e 400 escritos. A arquitetura de shards não equivale a histórico ilimitado; desenho de arquivamento remoto e estratégia de exclusão de dados precisam ser definidos antes de lançamento público.
- Os identificadores das questões continuam no histórico quando disponíveis. Registros remotos anteriores sem `details[].id` continuam utilizáveis; não é possível recuperar IDs que nunca foram armazenados.

## Progresso do francês (para informar na conversa)

Estimativa editorial histórica **86%**, inalterada. A estrutura (31 unidades, 93 lições, 651 exercícios) e as metas quantitativas das oficinas/mídias continuam atendidas; as revisões pedagógicas humanas e os testes completos no Firebase ainda não foram concluídos. Este índice não é proficiência CEFR nem percentual de qualidade aferida.

## Próxima etapa

Executar as 15 verificações com Auth/Firestore Emulators em Windows, testar conflitos simultâneos por duas abas/contas e recuperação após reconexão. Em paralelo, continuar revisão pedagógica dos exercícios de escolha franceses usando a matriz editorial v0.53.0.

**Não houve deploy.**
