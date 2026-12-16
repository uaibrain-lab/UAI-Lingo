# UaiBrain Línguas v0.32.0 — Escuta humana com fonte/transcrição verificáveis

O inglês permanece prioridade e o francês continua integral, sem alteração dos pacotes A1–C2. Esta versão não altera IDs curriculares, nivelamento ou XP.

## Implementado

- Seis episódios externos oficiais da NASA, B1 (2), B2 (2), C1 (1), C2 (1), com 24 perguntas originais (4 por episódio) e explicações, e referências de trechos/interlocutores a ouvir.
- Diários de escuta com hipótese inicial, evidências ouvidas e síntese própria, incluídos no backup local.
- Questões de escuta agora corrigíveis pelo mesmo componente já usado nos trechos literários.
- Catálogo de 19 itens: cinco literários, três audiolivros, três filmes mudos, duas músicas e seis episódios de fala humana.
- Proteções: links oficiais HTTPS, sem download/espelhamento de áudio/transcrições; avisos sobre direitos e a existência da transcrição na página de origem; armazenamento offline apenas das atividades e notas.
- Alternativas corretas balanceadas entre posições A, B, C e D (6 em cada).

## Testes

- `python tools/run-regression.py`: 38/38 suítes Node (inclui `nasa-listening-smoke.mjs`).
- `python tools/e2e-open-archive-dom.py`: Chromium DOM, acervo 19 itens, áudio NASA, salvamento das três etapas e recuperação após navegação, viewport de 390 px.
- Sintaxe JavaScript, integridade de pré-cache e recursos HTTP verificados antes do ZIP.

## Limites

- Não se comprovou que cada gravação permanece acessível ou audível no Brasil em todos os aparelhos; transcrição e áudio estão hospedados externamente pela NASA.
- A avaliação observa respostas sobre conteúdo contextualizado, não proficiência real CEFR nem o áudio produzido pelo estudante.
- O material audiovisual NASA pode conter música e imagens de terceiros com condições próprias. Sem mídia incluída na distribuição.
- Homologação HTTP+Service Worker+CSP+IndexedDB com Chromium e teste físico Android/iOS ainda necessários.
- A cobertura estrutural do inglês (87 unidades/192 lições/1.333 atividades de prática) está intacta; revisão pedagógica humana continua necessária.

Ver `FONTES_AUDIO_NASA_V32.md` para a curadoria e política de direitos; nenhum deploy foi realizado.
