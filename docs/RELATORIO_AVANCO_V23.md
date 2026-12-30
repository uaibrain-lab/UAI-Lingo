# Relatório de desenvolvimento — UaiBrain Línguas v0.23.0

Data: 17/10/2026. **Sem deploy e sem modificação do UaiBrain principal.**

## Entrega funcional

### Inglês — prioridade
- Mantido o currículo autoral existente: **87 unidades A1–C2, 192 lições, 1.333 exercícios** e bancos de avaliações independentes.
- Inclusos **6 laboratórios adicionais de leitura crítica B2–C2**, com textos inéditos, **24 questões objetivas com correção e explicações**, campo de síntese e salvamento local. As novas questões são complementares, não substituem as lições ou validam proficiência C2.
- Portfólios de escrita, conversação, vídeos e música de inglês preservados.

### Francês — complemento opcional
- Importado do JSON fornecido pelo usuário **somente o A1**: **6 unidades, 18 lições e 126 exercícios**, com teoria e prática, síntese de voz e reconhecimento (conforme suporte do navegador) em `fr-FR`.
- O inglês continua o curso padrão, com progresso de ambos separado. Os menus de mídia e produção de inglês não são mostrados quando francês está selecionado.
- A versão completa do material recebido possuía outros níveis, mas eles **não foram disponibilizados nem homologados**. O A1 também requer revisão pedagógica.

## Correções realizadas após a auditoria

| Problema relatado | Alteração | Resultado / limite |
|---|---|---|
| Validação permissiva na importação | `validateCourse` exige nível CEFR por unidade, teoria estruturada com exemplos, IDs únicos e limites | Casos inválidos rejeitados em teste Node; arquivo importado limitado a 1,5 MB, objeto validado a 2 MB |
| Idioma dos leitores de tela | UI mantida em português (`pt-BR`); trechos de estudo e exemplos com `lang` do curso | Corrigido em componentes principais; auditoria WCAG integral pendente |
| Conteúdo complementar em inglês enquanto francês está ativo | Menus ingleses ocultos no modo francês; áudio/microfone das lições seguem `course().locale` | Inglês e francês isolados; não há videoteca ou conversação francófona autoral ainda |
| CSP ausente | Política HTTP em `firebase.json` com fontes limitadas, sem scripts inline/eval e frame YouTube restrito | Implementado para Firebase Hosting; não testado em deploy real |
| Reescrita genérica servia HTML a scripts ausentes | Removida regra catch-all, rotas mantidas por hash | HTTP local retorna 404 para arquivo inexistente; cabeçalhos Hosting ainda pendem homologação |
| Cache forçava ativação em sessões abertas | Removidos `skipWaiting` e `clients.claim`; recursos servidos do cache da versão ativa | Regressão de estrutura passou; atualização multiaba real pendente |
| Curso importado regravado a cada alteração no progresso | IndexedDB schema v2 com store `courses` separada de `kv`, escrita do curso somente quando editado | Implementado; migração em navegador real com dados antigos pendente de E2E |
| Reviews ilimitados no documento Firestore | Orçamento de ~260 KB para revisões remotas, tamanho total conservador de 780 KB; preserva reviews locais | Testado para muitos reviews simulados; arquitetura paginada para cloud ainda pendente |
| XP manipulável e gabaritos no cliente | Sem modificação enganosa: continua sem certificação nem ranking antifraude confiável | Risco aberto, exigirá validação em origem confiável |
| Módulos estáticos e app monolítico | Plano de organização por nível e importação sob demanda escrito no roadmap | **Não implementado** neste lote; exige refatoração e regressão adicionais |
| Falta E2E real | Script opcional `tools/e2e-real.mjs` e dependência de desenvolvimento declarada | Chromium do ambiente travou; script Playwright não foi executado com sucesso aqui |

## Testes e medições

- **26/26 suítes `*smoke.mjs` passaram**, incluindo a nova suíte de endurecimento.
- Verificações adicionais: análise de sintaxe JavaScript, 46 itens do precache existentes, HTTP 200 no aplicativo e no módulo de francês, 404 em recurso JS inexistente.
- Tentativa de validação visual via Chromium: **não concluída**. Testes de microfone, teclado e acessibilidade em aparelhos Android/iPhone: **pendentes**.
- A cobertura estrutural anterior do inglês permanece alta, mas **não existe porcentagem defensável de conclusão pedagógica até C2**.

## Roadmap resumido

**P0 — antes de publicar:** homologar CSP Firebase/Firestore/Auth, migração IndexedDB e Service Worker multiaba em navegador real; acessibilidade por leitor de tela; funcionamento no Android/iPhone; testes de restore de backups com cursos legados.

**P1 — arquitetura:** migrar conteúdo inglês sobreposto para pacotes JSON por nível, script de build reprodutível, hashes/versionamento e carregamento sob demanda; modularizar `app.js`; configurar E2E no CI/local.

**P2 — inglês prioritário:** leitura e escuta extensivas, conversação natural, feedback de escrita/fala com rubricas confiáveis, testes independentes, revisão de linguista/professor e calibração CEFR.

**P3 — francês:** revisar A1, adicionar conversas, músicas e vídeos franceses próprios e depois expandir níveis A2–C2.

## Como executar

No Windows, extraia o ZIP em `D:\Downloads`, abra a pasta e execute `iniciar-site.bat`. Outra opção é `python -m http.server 8017` e navegar para `http://127.0.0.1:8017`.

Para E2E opcional, após instalar Node.js e as dependências indicadas no README, execute `npm run test:e2e` com o site local aberto. O funcionamento normal do site **não depende de npm**.

Antes de trocar a versão atual, **exporte seu backup**. Para preservar IndexedDB, use a mesma origem, navegador e porta. Não houve deploy.
