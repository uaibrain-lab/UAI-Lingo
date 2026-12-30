# Protocolo de sincronização v2

Substitui o desenho do v1 (documento `progress/main` + 16 blocos fixos de 120 itens), que obrigava a recusar históricos
acima de 500 sessões/400 anotações e reescrevia blocos inteiros a cada alteração. O v1 continua **legível** e nunca é apagado.

## Estrutura (`users/{uid}/sync2/{chunkId}`)

| Bloco | Conteúdo | Chave de distribuição | Blocos | Limite regras |
|---|---|---|---|---|
| `ses_DDDDDD_S` | sessões (imutáveis, com `details`) | dia UTC do `timestamp` + `hash(id)%4`; desde 23/12/2026 o dia é o início da quinzena | 1 por dia × 4 | 600 itens |
| `rev_NNN` | revisões espaçadas | `hash(lição)%128` (exercícios da mesma lição ficam juntos; cartões de vocabulário dividem 4 blocos por curso) | 128 | 1.500 |
| `wri_NN` | anotações `{text,at}` | `hash(chave)%64`; caracteres (`chr:`) dividem 4 blocos por idioma | 64 | 100 |
| `mst_NN` | domínio de lições | `hash(curso:lição)%16` | 16 | 1.500 |
| `wav_N` | dispensas de unidade | `hash(curso:unidade)%8` | 8 | 400 |
| `onb_0`, `vid_0` | diagnóstico por curso; vídeos assistidos | único | 1 + 1 | 200 / 2.000 |
| `day_XXXXXXXX` | arquivo de mudanças de um aparelho (chaves `tipo\|chave`) | aparelho | 1 por aparelho | 2.000 |

Documento: `{schemaVersion:2, kind, items:{chave:valor}, rev:<serverTimestamp>}`. Além da contagem, o cliente recusa blocos
acima de 900 kB (limite do Firestore: 1 MiB) e registros individuais acima de 8 kB. **Nada é cortado**: se algo não cabe,
a sincronização para com mensagem explícita e o progresso local permanece intacto.

## Sincronização

1. **Pull incremental**: uma consulta `rev > cursor` (mínimo 1 leitura quando nada mudou). `rev` é guardado em microssegundos;
   o cursor só encosta no maior `rev` quando ele tem mais de 10 s (a regra usa o horário da requisição, não o do commit).
2. **Merge puro** no cliente (`foldChunks`): sessões por união de IDs (preserva o rastro por questão mais completo), revisões
   pela última tentativa, anotações pela data com cópia `recovered:` do texto perdido, domínio pelo maior valor, dispensas
   por data, diagnóstico por `at`, vídeos pelo maior valor.
3. **Arquivo de mudanças** (caso comum): tudo o que o aparelho mudou desde a última consolidação vai em um só documento,
   `day_<aparelho>`, que só ele escreve: 1 gravação por lote, sem reler. Os outros aparelhos leem esse documento pela mesma
   consulta incremental. A cada 3 dias, se passar de 1.200 registros ou 250 kB, ou se houver registro com data antiga
   (backup importado), as mudanças vão para os blocos definitivos (item seguinte) e o arquivo recomeça. O identificador do
   aparelho fica fora do estado e do backup.
   **Consolidação, escrita só do que mudou**: o cliente guarda o hash do conteúdo de cada bloco já sincronizado; blocos com hash diferente
   são gravados em transações de até 25 documentos que releem o bloco remoto e fazem a união (`mergeItems`) — dois
   aparelhos nunca sobrescrevem um ao outro.
4. **Convergência**: até 3 rodadas por sincronização; uma rodada sem mudanças escreve 0 documentos.
5. **Conferência semanal**: relê só os blocos alterados desde a conferência anterior e compara a contagem de blocos
   (`getCountFromServer`, 1 leitura). A releitura completa só acontece em aparelho novo, sem metadados ou se a contagem
   não bater. Perder `cursor`/`hashes` só aumenta custo, nunca perde dados.
   Se o bloco remoto tem itens a mais e o local não acrescenta nada, guarda-se o hash local: ele não fica pendente.
6. **Migração**: na primeira sincronização v2 e a cada 6 h (1 leitura se nada mudou) o app confere `progress/main`; se o v1
   mudou, importa `main` + blocos v1 e envia ao v2. Aparelhos antigos continuam escrevendo no v1 sem quebrar.

## Custo no plano Spark (20 mil escritas / 50 mil leituras por dia)

As cotas do Spark valem para o **projeto inteiro**, somando todos os usuários. Por isso a nuvem funciona como ponte entre
aparelhos e backup, em lotes: debounce de 1 min, intervalo mínimo de 10 min entre envios e consulta de mudanças a cada 30 min.
Um lote típico custa **1 gravação e 1 a 2 leituras**. Simulação (`tools/sync-quota-smoke.mjs`, não medida em produção) de
12 lotes por dia, incluindo a consolidação: ≈ 19 gravações e ≈ 30 leituras por dia e por aparelho.

Proteções no cliente (`V2_POLICY`): orçamento por aparelho e por dia UTC de **300 gravações e 600 leituras**; ao esgotar, a
sincronização falha como cota e o agendador espera 1 h, enquanto o app segue 100 % funcional offline. No máximo **100 blocos**
por execução: um backlog grande (ex.: 840 blocos de um histórico gigante) é enviado ao longo de alguns dias, sem estourar o dia.
Se o projeto passar de algumas centenas de usuários ativos, será preciso acompanhar o uso no console do Firebase e revisar o plano.

## Segurança

Regras (`firestore.rules`): só o dono lê/escreve; ID de bloco por padrão fixo; `kind` igual ao prefixo do ID; `schemaVersion == 2`;
campos permitidos fixos; `items` com teto por tipo; `rev == request.time`. Exclusão só pelo dono, usada apenas em “Excluir conta” (`deleteAccount`); a sincronização nunca apaga. A leitura da coleção não depende do ID
do documento porque consultas por `rev` precisam ser provadas apenas pelo dono.

## Limitações conhecidas

- As regras foram verificadas **estaticamente** (espelho em `validateChunkDoc` + comparação de limites com o arquivo). O teste
  `tools/firebase-emulator-integration.mjs --run` cobre as regras v2 no Emulator real, mas depende de Java e do download do
  jar do emulador, e **não foi executado** no ambiente de desenvolvimento desta rodada.
- Sem navegador real e sem Firebase de produção: o backend `firestoreBackend` (`firebase-sync.js`) foi exercitado apenas
  contra um Firestore em memória (`tools/sync-v2-smoke.mjs`).
- O armazenamento local passou a ser incremental (IndexedDB v3, ver abaixo), mas só foi exercitado com um IndexedDB simulado.
  O motor ainda reconstrói e compara todos os blocos a cada sincronização (≈ 0,3 s com 60 mil itens neste servidor), o que é
  aceitável a cada 10 min, mas pode ser reduzido com rastreamento de blocos sujos.

## Armazenamento local (IndexedDB v3)

`sessions`, `reviews`, `mastery`, `writing` e `watched` são stores por chave; `kv` guarda só o restante (configurações,
dispensas, diagnóstico). `prepareSave()` compara o estado com uma cópia-sombra em memória (identidade, depois valor) e grava
apenas as entradas alteradas, na mesma transação; remoções também. Medido neste servidor com 9 mil sessões + 40 mil revisões:
≈ 17 ms e 3 entradas por exercício (antes ≈ 235 ms e 9,6 MB). Estado no formato antigo é lido e migrado na primeira gravação;
se uma gravação falha, o estado vai ao `localStorage` e a gravação seguinte reescreve tudo. A detecção de alterações para a
nuvem deixou de serializar o histórico.
