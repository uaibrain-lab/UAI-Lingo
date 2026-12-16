# UaiBrain Línguas v0.55.0 — protocolo de validação integrada

## Estado comprovado nesta entrega

- **Rastreabilidade:** `markResult` registra `id`, `type` e `correct`; `moveNext` agora preserva todos os três no histórico. Uma mesclagem posterior com um cliente antigo não apaga IDs já gravados. Testes Node e conclusão real de lição em Chromium DOM aprovados.
- **Banco:** o arquivo `firestore.rules` passou pelas verificações estruturais locais, mas ainda exige execução no **Firestore Emulator real** antes de publicação. A exclusão do documento principal está bloqueada para todos, inclusive o titular, como proteção contra apagamento inadvertido.
- **31 cenários REST de autorização, limites e isolamento** estão em `tools/firebase-emulator-integration.mjs`; testes foram escritos, não homologados. As portas 9099 e 8080 estão restritas ao loopback no `firebase.json`, e o projeto tem ID obrigatoriamente `demo-uaibrain-linguas`.
- **Navegador:** Chromium DOM sem HTTP real confirma conclusão de sessão, backup, seis avaliações francesas e proteção dos atalhos de teclado. Não comprova Service Worker, CSP, IndexedDB em origem HTTP real, OAuth ou sync remoto.

## Como executar os 31 cenários reais no Windows

1. Extraia o ZIP integral em uma pasta nova e mantenha um backup de qualquer progresso real fora dessa pasta.
2. Instale Node.js 20 ou superior e Java 21. Na pasta da versão extraída, execute `npm install --no-save firebase-tools@15`. Essa instalação é **local**, sem serviços pagos, mas requer internet e pode instalar dependências de desenvolvimento.
3. Em um PowerShell dentro da pasta extraída, execute:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\tools\validar-firebase-local.ps1
   ```

   O script falha se não encontrar Firebase CLI local, Node ou Java; usa `emulators:exec` para subir e encerrar Auth/Firestore; **não** usa `deploy`. Não precisa de projeto Firebase real.
4. Guarde a saída integral de PASS/FAIL e o código de saída. Sem 31 PASS e sem testes de dois perfis no browser real, a integração não está homologada.

## Próximo estágio de homologação

- Executar os 31 REST com Firebase Auth e Firestore locais.
- Testar duas janelas/navegadores **reais** com contas A/B: criar conta, entrar/sair, progresso francês e inglês, conflitos de texto, reconexão após offline, negação cross-user e isolamento após logout.
- Testar HTTPS e Service Worker + IndexedDB conjuntamente numa origem de ensaio, atualizar de v0.54 para v0.55 sem perder dados e comprovar backup/restauração.
- Revisar custo e limites no plano Spark e segurança de criação de contas antes de deploy autorizado.

## CLE e validade pedagógica

Mantidos os quatro volumes *Grammaire progressive du français* da CLE como base bibliográfica (Débutant, Intermédiaire, Avancé, Perfectionnement B2–C2). A matriz `MATRIZ_CLE_GRAMATICA_V48.md` mapeia assuntos e lacunas, mas não substitui a revisão página a página. Nenhuma página nem exercício do PDF foi incorporado. Esta versão não modifica os 651 exercícios franceses nem os 1.333 ingleses; validação técnica e chancela de qualidade linguística são etapas separadas.

## Limitações

Neste ambiente, a obtenção do Firebase CLI falhou por indisponibilidade do registro npm (`EAI_AGAIN`) e a execução HTTP do Chromium foi bloqueada por política (`ERR_BLOCKED_BY_ADMINISTRATOR`). Não trate os 31 testes como aprovados, tampouco use uma implementação falsa de servidor para reproduzir o Firebase real. O cache offline contém o novo JS, mas seu upgrade não foi homologado em navegador HTTP real.

**Sem deploy.** As configurações Firebase de produção permanecem `null`.
