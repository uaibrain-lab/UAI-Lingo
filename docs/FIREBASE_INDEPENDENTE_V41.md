> **Atualização v0.57:** a sincronização deixa de depender do botão manual depois do vínculo inicial. Funciona automaticamente com a página ativa e online, retoma pendências locais ao reconectar e usa limites de frequência para economizar quota. O botão fica como contingência. As 31 verificações de regras Auth + Firestore passaram nos Emulators locais. O documento histórico abaixo mantém as instruções de configuração; produção ainda não configurada.

# Firebase independente — UaiBrain Línguas v0.41.0

O curso deixa de ser integrado ao UaiBrain. **Nunca** utilizar credenciais ou projeto Firebase do UaiBrain principal. Os arquivos não incluem segredos, identidade real do projeto nem deploy. Crie um projeto **separado** no Console Firebase no plano Spark, crie app Web, habilite Authentication (Google + E-mail/senha), crie Firestore, copie a configuração pública Web para `firebase-config.js` no lugar de `null` (variável `UAIBRAIN_LINGUAS_FIREBASE_CONFIG`) e configure os domínios autorizados. A configuração do SDK não substitui as regras de segurança.

Regras em `firestore.rules`: `users/{uid}/progress/main`, `users/{uid}/writing/shard_0..7` e `users/{uid}/sessions/shard_0..7`, acesso somente pelo usuário autenticado. Não há leitura global nem permissão anônima de dados. **Revisar e rodar Emulator antes de qualquer publicação**; este pacote não recebeu credenciais reais. O projeto público antigo `uaibrain.web.app` não deve ser usado para o curso.

## Fluxo e segurança dos dados
- Modo visitante continua local em IndexedDB; funcionalidades educacionais locais são offline-first.
- Login com Google ou e-mail/senha. O usuário deve vincular conscientemente os dados anteriores da máquina antes de sua primeira sincronização. Dados marcados com UID de outra conta são bloqueados para evitar vazamento cruzado. Exportar o backup antes de migrar.
- Acesso manual a **Sincronizar agora**; na retomada de sessão é feito download apenas quando o UID local já corresponde ao UID autenticado. Dados escritos fora da rede permanecem salvos localmente até sincronização explícita; não prometer sincronização em tempo real nesta versão.
- Sessões recentes (compatibilidade), revisões, domínio, vídeos assistidos e progresso estruturado seguem no documento principal; até 500 sessões ficam também distribuídas em oito blocos para evitar truncamento remoto do histórico corrente. Anotações e reescritas são divididas em oito documentos com limites conservadores; versões conflitantes são preservadas no backup com prefixo `recovered:` em vez de sobrescrever.
- Não transmitir senhas, gravações de microfone, cursos pessoais importados ou material protegido. Os cursos autorais personalizados continuam locais/exportáveis; armazenamento remoto deles exigiria análise separada de tamanho e direitos.
- Não se pode garantir custo R$0 para crescimento ilimitado; o plano Spark bloqueia excedentes das cotas ao invés de cobrar automaticamente. Revisar quotas de leituras/escritas.

## Comandos apenas locais (sem deploy)
```
cd D:\Downloads\uaibrain-linguas-v0.41.0
npm install
npx firebase-tools emulators:start --only firestore,auth --project demo-uaibrain-linguas
```
Requer Node, Java e o Firebase CLI. Rode os testes do pacote e valide login em projeto de teste separado. Não execute `firebase deploy` sem autorização explícita.

## Pendências obrigatórias de homologação
1. Validar regras no Emulator com usuários A/B, tentativas de leitura cruzada, documents inválidos, restauração de backup e colisões simultâneas.
2. E2E HTTPS/CSP/ServiceWorker/IndexedDB em navegador real e migração entre dois dispositivos.
3. Recuperação de acesso à conta e cotas do Spark; testes Android/iOS.
4. Definir ID/domínio de um novo projeto Firebase do curso — **não criar apontamento para UaiBrain**.

## Migração entre domínios
O IndexedDB é isolado por origem. Mudar de `localhost` ou de um domínio anterior para o novo domínio **não transporta o progresso automaticamente**. Antes de migrar: baixe o backup JSON na origem antiga, confirme a integridade do arquivo, abra o novo domínio HTTPS, restaure o arquivo e vincule-o à conta. Não apague os dados originais até validar a recuperação.

O usuário que sair de uma conta mantém os dados no navegador local; em computadores compartilhados isso **não é equivalente a criptografia ou privacidade local**. Use dispositivo confiável, exporte o backup e redefina os dados locais ao trocar de usuário. A troca direta para UID diferente fica bloqueada.

## v0.54.0 — configuração segura de testes com Emulators (somente local)

A conexão com Emulators está **desativada por padrão**. Para usar a nova infraestrutura de testes em uma cópia local, inicie os Emulators do projeto fictício `demo-uaibrain-linguas` (sem nenhuma conta real), mantenha `firebase-config.js` fora de qualquer commit publicado e use uma porta local para servir a interface. O SDK aceita somente HTTP `localhost`/`127.0.0.1` e exige um `projectId` iniciado por `demo-` quando o modo de teste é ligado. Não configure projetos reais para esses testes.

1. No Windows com Node e Java 21, a partir da pasta do projeto, execute `npx firebase-tools emulators:start --only firestore,auth --project demo-uaibrain-linguas` (o Firebase CLI precisa estar disponível/instalado localmente).
2. Em outro terminal, execute `node tools/firebase-emulator-integration.mjs --run`. O script usa apenas `127.0.0.1:8080/9099` e não faz chamadas a projetos reais: cria **duas contas descartáveis** no Auth Emulator e tenta leituras/escritas permitidas e proibidas pelas regras. Não o execute contra o Firebase de produção. Todas as 15 verificações precisam passar para liberar a homologação da camada de regras.
3. Para testar a UI com a configuração de teste, somente nesta cópia local, altere a linha `UAIBRAIN_LINGUAS_FIREBASE_CONFIG = null` para a configuração pública fictícia `{apiKey:'fake-local-key', authDomain:'demo-uaibrain-linguas.firebaseapp.com', projectId:'demo-uaibrain-linguas', appId:'1:000000000000:web:localtest'}` e `UAIBRAIN_LINGUAS_FIREBASE_EMULATORS = null` para `{enabled:true,authPort:9099,firestorePort:8080}`. Abra `http://127.0.0.1:8017/` após iniciar `python -m http.server 8017` na pasta. O servidor HTTP simples não aplica o CSP de produção; para homologar o Hosting/CSP é preciso uma etapa de testes distinta.
4. Teste em dois perfis separados do navegador: A não pode ler/gravar B e vice-versa. Verifique conflitos de redação, sessões, backup e restauração. Termine restaurando as duas configurações em `firebase-config.js` para `null`.

**Limites declarados:** A v0.54.0 mantém o histórico local recente de até 500 sessões e até 400 entradas de escrita, com até 200 resultados por sessão. Não promete retenção ilimitada. Documentos de sessões preservam agora o identificador de cada pergunta (`details[].id`), quando presente, e bloqueiam tipos de resultado não reconhecidos, duplicação de sessão e registros que excedam o limite em vez de reduzir silenciosamente o conjunto enviado. Até que os Emulators sejam realmente executados, estes fluxos são somente **implementados, com testes puros e estáticos aprovados**, não homologados no backend.

O arquivo `firebase.json` continua configurado para produção e contém CSP restritiva. **Não modificar CSP de produção para permitir HTTP em localhost**, nem fazer deploy da configuração de teste. A homologação de conexão real com dois dispositivos e a validação das cotas Spark seguem pendentes.
