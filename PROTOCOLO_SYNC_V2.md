# Protocolo de sincronização v2

Substitui o desenho do v1 (documento `progress/main` + 16 blocos fixos de 120 itens), que obrigava a recusar históricos
acima de 500 sessões/400 anotações e reescrevia blocos inteiros a cada alteração. O v1 continua **legível** e nunca é apagado.

## Estrutura (`users/{uid}/sync2/{chunkId}`)

| Bloco | Conteúdo | Chave de distribuição | Blocos | Limite regras |
|---|---|---|---|---|
| `ses_DDDDDD_S` | sessões (imutáveis, com `details`) | dia UTC do `timestamp` + `hash(id)%4` | 1 por dia × 4 | 600 itens |
| `rev_NNN` | revisões espaçadas | `hash(lição)%128` (exercícios da mesma lição ficam juntos) | 128 | 1.500 |
| `wri_NN` | anotações `{text,at}` | `hash(chave)%64` | 64 | 100 |
| `mst_NN` | domínio de lições | `hash(curso:lição)%16` | 16 | 1.500 |
| `wav_N` | dispensas de unidade | `hash(curso:unidade)%8` | 8 | 400 |
| `onb_0`, `vid_0` | diagnóstico por curso; vídeos assistidos | único | 1 + 1 | 200 / 2.000 |

Documento: `{schemaVersion:2, kind, items:{chave:valor}, rev:<serverTimestamp>}`. Além da contagem, o cliente recusa blocos
acima de 900 kB (limite do Firestore: 1 MiB) e registros individuais acima de 8 kB. **Nada é cortado**: se algo não cabe,
a sincronização para com mensagem explícita e o progresso local permanece intacto.

## Sincronização

1. **Pull incremental**: uma consulta `rev > cursor` (mínimo 1 leitura quando nada mudou). `rev` é guardado em microssegundos;
   o cursor só encosta no maior `rev` quando ele tem mais de 10 s (a regra usa o horário da requisição, não o do commit).
2. **Merge puro** no cliente (`foldChunks`): sessões por união de IDs (preserva o rastro por questão mais completo), revisões
   pela última tentativa, anotações pela data com cópia `recovered:` do texto perdido, domínio pelo maior valor, dispensas
   por data, diagnóstico por `at`, vídeos pelo maior valor.
3. **Escrita só do que mudou**: o cliente guarda o hash do conteúdo de cada bloco já sincronizado; blocos com hash diferente
   são gravados em transações de até 25 documentos que releem o bloco remoto e fazem a união (`mergeItems`) — dois
   aparelhos nunca sobrescrevem um ao outro.
4. **Convergência**: até 3 rodadas por sincronização; uma rodada sem mudanças escreve 0 documentos.
5. **Reconciliação completa** a cada 7 dias (e em aparelho novo): cursor e hashes são refeitos; blocos que sumiram do servidor
   são reenviados. Perder `cursor`/`hashes` só aumenta custo, nunca perde dados.
6. **Migração**: na primeira sincronização v2 e a cada 6 h (1 leitura se nada mudou) o app confere `progress/main`; se o v1
   mudou, importa `main` + blocos v1 e envia ao v2. Aparelhos antigos continuam escrevendo no v1 sem quebrar.

## Custo no plano Spark (20 mil escritas / 50 mil leituras por dia)

Um exercício concluído altera tipicamente 1 bloco de sessão, 1 de revisão e 1 de domínio = **3 gravações** por lote (lotes
com debounce de 30 s e intervalo mínimo de 2 min). Cada gravação é relida uma vez no sync seguinte (o `rev` só existe no
servidor). Estimativa para 100 lições/dia: ≈ 200 gravações e < 1.000 leituras por usuário/dia. Primeira carga de um catálogo
de 9 mil sessões + 40 mil revisões: ≈ 840 gravações (uma vez).

## Segurança

Regras (`firestore.rules`): só o dono lê/escreve; ID de bloco por padrão fixo; `kind` igual ao prefixo do ID; `schemaVersion == 2`;
campos permitidos fixos; `items` com teto por tipo; `rev == request.time`; sem exclusão. A leitura da coleção não depende do ID
do documento porque consultas por `rev` precisam ser provadas apenas pelo dono.

## Limitações conhecidas

- As regras foram verificadas **estaticamente** (espelho em `validateChunkDoc` + comparação de limites com o arquivo). O teste
  `tools/firebase-emulator-integration.mjs --run` cobre as regras v2 no Emulator real, mas depende de Java e do download do
  jar do emulador, e **não foi executado** no ambiente de desenvolvimento desta rodada.
- Sem navegador real e sem Firebase de produção: o backend `firestoreBackend` (`firebase-sync.js`) foi exercitado apenas
  contra um Firestore em memória (`tools/sync-v2-smoke.mjs`).
- O armazenamento local (IndexedDB) ainda grava o estado inteiro a cada `persist()`; com dezenas de milhares de registros isso
  precisa ser fragmentado (ver ROADMAP).
