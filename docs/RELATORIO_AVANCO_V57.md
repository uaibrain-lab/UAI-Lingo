# v0.57.0 — conta e sincronização automática (local-first)

## Implementado

- Fila persistente de progresso pendente, vinculada ao UID. O login e a vinculação inicial são as únicas ações necessárias; contas diferentes não recebem o progresso de outro usuário.
- Envio automático transacional quando a página está ativa e online: debounce de 30 s, espera máxima de 120 s em estudo contínuo, intervalo mínimo de 120 s entre operações automáticas.
- Consulta periódica de mudanças remotas a cada 5 minutos durante uso, com leitura do marcador monotônico do documento principal. Se mudou, consulta os blocos; se não mudou, uma leitura. Dados de progresso continuam usando o esquema já previsto.
- Reconexão e próxima abertura retomam a fila. A página oculta ou fechada não faz polling; não se promete envio em background com o navegador fechado.
- Salvamento local precede envio; merge de progresso e redações preserva edições/sessões concorrentes; respostas de uma conta antiga são invalidadas ao trocar perfil. Falhas não limpam a pendência.
- Retentativas com backoff, pausa de uma hora em falta de quota e pausa em falhas permanentes. Indicador de status/última sincronização e botão manual de contingência.
- Sem novas funções, serviços, APIs pagas, chaves ou recursos de produção. A arquitetura visa Spark, não capacidade ilimitada; as quotas são compartilhadas por todos os usuários. Plano de estudos e preferências permanecem locais e no backup.

## Evidência

- `npm run test:auto-sync`: agendador com relógio simulado, metadados, marcador remoto, retentativas, isolamento de sessão e merge concorrente; integração da aplicação com transporte simulado, incluindo estudo offline, reconexão, envio automático, edição de outro idioma durante envio, reenvio e logout.
- Auth + Firestore Emulators reais: 31/31 verificações REST de regras, validação de dados e isolamento entre contas. Comando:
  `firebase emulators:exec --only auth,firestore --project demo-uaibrain-linguas "node tools/firebase-emulator-integration.mjs --run"`.
- `npm run check:packs`: 13 artefatos determinísticos verificados, sem diferenças.
- `npm run test:smokes`: 63/63 suítes aprovadas.

## Pendências reais

Projeto Firebase de produção permanece desconfigurado. Ainda é necessário criar/configurar o projeto independente Spark, autorizar domínio e provedores de login, publicar regras e homologar o aplicativo em dois dispositivos reais. Nenhum deploy efetuado. O teste do aplicativo usa um transporte simulado; não equivale à homologação fim a fim com Firebase em produção. Próximo eixo funcional: IA local no navegador.
