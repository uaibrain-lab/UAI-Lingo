# UaiBrain Línguas — Relatório de avanço v0.24.0

**Escopo:** estabilização técnica e testes de uso real em Chromium. O inglês continua sendo a prioridade; o francês A1 permanece complementar. Nenhum deploy e nenhuma alteração no UaiBrain principal.

## Entregas implementadas

1. **Oficinas de inglês sob demanda:** quatro módulos de conteúdo e regras (`writing-lab.js`, `conversation-practice.js`, `conversation-branches.js`, `advanced-readings.js`) deixam de fazer parte do grafo estático de inicialização. As rotas Escrever, Conversar e Praticar carregam os respectivos módulos com `import()` na primeira visita, exibem um estado intermediário e compartilham a Promise para impedir carregamento duplicado. Os arquivos permanecem no precache do Service Worker para que as oficinas sejam acessíveis offline após a instalação inicial.
2. **Persistência com snapshots estáveis:** criado `persistence-snapshot.js`. O progresso, rascunhos e sessões são clonados a cada solicitação de gravação para que gravações enfileiradas não recebam mutações posteriores. O conteúdo volumoso de cursos importados é clonado apenas quando sua revisão muda (criação, edição, importação, restauração, exclusão). O IndexedDB v2 mantém `kv` e `courses` em stores separados, sem mudar o formato do backup. Não há debounce nem promessa de redução no número de transações; o ganho específico é evitar clonagem reiterada de cursos.
3. **Francês e acessibilidade:** texto de leitura identificado pelo idioma ativo e transcrições de diálogos marcadas com `lang` dinâmico. Removida duplicação do atributo `lang` na área de redação. Os menus permanecem em português (`html lang=pt-BR`), enquanto trechos de aprendizagem são marcados `en-US` / `fr-FR` / idioma importado.
4. **Exemplo de importação corrigido:** `exemplos/espanhol-minicurso.json` agora contém `unit.level=A1` e teoria estruturada, compatível com o validador rígido de v0.23. É um arquivo de teste de arquitetura, **não** um novo curso lançado.
5. **Testes E2E com Chromium real:** novo `tools/e2e-dom.py` executa interações com DOM real, sem rede, alimentando módulos ES por `Blob URL` porque a política deste ambiente bloqueia navegação a `http://localhost` ou `data:`. O fluxo passa por inglês, oficinas carregadas sob demanda, entrada/saída de questão em francês, alteração de idioma, importação rejeitada e aceita de um terceiro idioma, idioma da teoria e viewport de 390 px. Para ambientes normais, `tools/e2e-real.mjs` continua como teste HTTP opcional.

## Números verificados

| Indicador técnico | v0.23.0 | v0.24.0 |
|---|---:|---:|
| Módulos JavaScript no grafo estático do `app.js` | 38 | 35 |
| Bytes de fonte JavaScript no grafo estático | 1.014.980 | 956.044 |
| Redução de bytes no grafo inicial | — | 58.936 (-5,8%) |
| Arquivos JS que deixaram de executar na partida | 0 | 4 (três importações de tela) |
| Suítes Node smoke | 26 | 28 aprovadas |
| Verificação de sintaxe JS | — | 41/41 arquivos |
| Navegação real Chromium sem servidor | Não homologada | E2E DOM passou |

**Interpretação das métricas:** o tamanho medido é a soma dos arquivos JS alcançáveis pelo grafo de `import` estático; não é medida de tráfego, nem benchmark de inicialização. O precache offline ainda busca todos os módulos, e a base do currículo inglês ainda carrega no início. Portanto, o carregamento por nível e a migração para JSON ainda não estão concluídos.

## Cobertura curricular preservada

- Inglês A1–C2: 87 unidades, 192 lições, 1.333 atividades curriculares, 87 unidades com provas separadas da prática; 12 cenários de conversação, 12 propostas de escrita e seis leituras críticas adicionais.
- Francês: prévia A1, seis unidades, 18 lições e 126 exercícios do arquivo fornecido pelo usuário; atividades de mídia avançadas em inglês não aparecem como conteúdo francês.
- O curso de inglês não é certificado ou validado pedagogicamente até C2. A meta estrutural de duas aulas por unidade não significa suficiência do ensino.

## Validação e limites

- **Passaram:** teste HTTP simples com 12 arquivos 200 e script inexistente 404; 28/28 suítes de regressão Node; teste de snapshots volumosos e concorrência de gravações; sintaxe de 41 módulos; E2E com DOM real em Chromium; troca entre inglês/francês; resposta a questão francesa; importação inválida e válida de curso espanhol de teste; isolamento do progresso e idioma marcado para acessibilidade; viewport 390 px sem overflow.
- **Não testados nesta execução:** E2E de navegação com Chromium sobre HTTP, `IndexedDB` real da origem HTTP, Service Worker sob múltiplas abas, headers CSP reais de Firebase Hosting, Firebase Emulator, rede/YouTube, microfone físico e iPhone/Android. O E2E Chromium usa fallback `localStorage` em memória em página com origem opaca; essa simulação não substitui o teste real de persistência no navegador normal.
- `app.js` continua com trechos extensos; grande parte do currículo ainda é gerada por módulos ES de conteúdo sobrepostos. Próxima etapa deve consolidar arquivos de conteúdo em pacotes JSON por nível, com gerador e manifesto versionado, sem perder IDs antigos.
- XP e gabaritos continuam manipuláveis no cliente. Nenhum certificado de proficiência é concedido.

## Como testar no Windows

1. Extrair o ZIP completo e executar `iniciar-site.bat` na pasta (Python instalado) ou `python -m http.server 8017 --bind 127.0.0.1`.
2. Abrir `http://127.0.0.1:8017`, exportar backup antes de migrar, manter endereço e navegador para preservar o IndexedDB.
3. Rodar `Get-ChildItem tools\*smoke.mjs | ForEach-Object { node $_.FullName; if ($LASTEXITCODE -ne 0) { throw $_.Name } }` com Node 22+.
4. Para o E2E em Chromium DOM: instalar Python Playwright (`python -m pip install playwright` e `python -m playwright install chromium`) e rodar `python tools/e2e-dom.py`. `UAIBRAIN_CHROMIUM_PATH` permite selecionar um executável alternativo. Isso não valida HTTP/CSP.
5. Para o E2E HTTP, configurar o Playwright do Node conforme README e rodar `npm run test:e2e` com o servidor local ativo, **em uma máquina sem bloqueio de navegação local**. Verificar regras Firebase no Emulator e CSP no Hosting Emulator antes de considerar qualquer publicação.

**Publicação:** nenhuma. O Firebase Spark deve continuar com custo R$ 0 respeitando suas cotas; não há serviços pagos ou IA externa de inferência nesta versão.
