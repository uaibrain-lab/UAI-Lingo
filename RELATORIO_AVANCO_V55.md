# UaiBrain Línguas v0.55.0 — rastreabilidade e validação técnica integrada

**Origem:** v0.54.0. Nenhuma alteração curricular. Nenhum deploy.

## Implementações

- Correção de sessão no `app.js`: `run.results` conserva ID da questão na escrita local, não só tipo/acerto.
- `mergeProgress` agora privilegia o histórico com IDs mais informativos quando a mesma sessão existe em versões novas e antigas. Mantém formato antigo legível; não inventa IDs históricos.
- Regras Firestore reforçadas contra deleção remota da raiz e excesso de chaves em mapas; emuladores vinculados a loopback.
- Teste REST no Auth/Firestore Emulator expandido de 15 para **31 casos**, ainda **não executados** por falta de binários, com script PowerShell de execução local.
- Teste Chromium DOM de conclusão de lição francesa registra ID da pergunta; 59 suítes Node passaram, incluindo teste de merge. 

## Indicadores

- Desenvolvimento francês **86%** na metodologia histórica (inalterado); trata-se de metas editoriais, não de proficiência C2 comprovada.
- Validação técnica integrada histórica **60%** (inalterada): execução real Auth/Firestore/HTTPS+SW+IndexedDB continua pendente.
- Revisão independente de professores **0%**.
- A coleção CLE, do Débutant ao Perfectionnement, permanece referência teórica; o código e acervo publicado não copiam os PDFs.

Ver `VALIDACAO_INTEGRADA_V55.md` e relatório externo para comandos e limitações.
