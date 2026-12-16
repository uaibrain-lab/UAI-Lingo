# Relatório de avanço — UaiBrain Línguas v0.6.0

**Data do pacote:** 16/10/2026. **Base:** standalone v0.5.0. **Publicação:** nenhuma.

## Resumo quantitativo verificado no código

| Nível | Unidades com conteúdo inicial | Unidades previstas | Cobertura estrutural |
|---|---:|---:|---:|
| A1 | 16 | 16 | 100,0% |
| A2 | 15 | 15 | 100,0% |
| B1 | 9 | 14 | 64,3% |
| B2 | 8 | 14 | 57,1% |
| C1 | 8 | 14 | 57,1% |
| C2 | 8 | 14 | 57,1% |
| **Total** | **64** | **87** | **73,6%** |

- **Faltam 23 unidades sem material inicial.**
- Existem **100 lições**, **689 atividades** internas e **64 avaliações de unidade/nivelamento** disponíveis.
- Foram acrescentadas 16 unidades originais B1–C2 nesta entrega.
- Foram incluídos **oito vídeos** com 24 perguntas contextuais, **seis músicas** com 18 perguntas e **42 questões externas** com gabarito/explicação.
- Foram mantidos os identificadores anteriores de lições para preservar o progresso salvo.

## O que significa 73,6%?

**73,6% = unidades que já têm pelo menos uma lição com exercícios ÷ 87 unidades previstas.**

Esta **não é a porcentagem de conclusão pedagógica**. Ter uma unidade inicial não garante domínio de leitura, escuta, fala e escrita, nem alinhamento à dificuldade do CEFR. Até o momento, **0 das 87 unidades passou por homologação pedagógica externa formal** (0% nesse critério estrito de auditoria); isso não significa que o conteúdo disponível tenha qualidade nula. Não há base honesta para afirmar, por exemplo, “curso 74% pronto para formar falantes C2”.

## Exemplos de mídia autêntica e metodologia

| Tipo / nível | Fonte selecionada | Base de verificação |
|---|---|---|
| Diálogo A1 | VOA — Lesson 1: Welcome! | https://learningenglish.voanews.com/a/lets-learn-english-lesson-one/3111026.html |
| Diálogo A2 | VOA — Where Is the Gym? | https://learningenglish.voanews.com/a/lets-learn-english-lesson-6-where-is-the-gym/3225958.html |
| Debate C2 | TED — Do schools kill creativity? | https://www.ted.com/talks/sir_ken_robinson_do_schools_kill_creativity?view=transcript |
| Música A1 | Louis Armstrong — What a Wonderful World | https://www.youtube.com/watch?v=CaCSuzR4DwM |
| Música A2 | The Beatles — Here Comes the Sun | https://www.thebeatles.com/here-comes-sun |
| Música B1 | Bill Withers — Lean on Me | https://nmaahc.si.edu/about/news/statement-passing-soul-legend-and-songwriter-bill-withers |
| Música B2 | John Lennon — Imagine | https://www.johnlennon.com/news/imagine-all-the-people-living-life-in-peace/ |
| Música C1 | Simon & Garfunkel — Scarborough Fair/Canticle | https://simonandgarfunkel.com/music/parsley-sage-rosemary-and-thyme/ |
| Música C2 | Simon & Garfunkel — The Sound of Silence | https://simonandgarfunkel.com/track/the-sound-of-silence-9/ |

Foram consultadas descrições e, quando disponíveis, transcrições/letras publicadas em fontes oficiais para criar *perguntas autorais sobre o contexto*. **Nenhum texto de letra é copiado no pacote.** Não há extração automática ou distribuição de letras/legendas protegidas; gravações permanecem no player oficial. Não é possível garantir disponibilidade e incorporação de cada vídeo sem teste em navegador real.

## Métodos de avaliação

- Perguntas fechadas com gabarito, justificativa e ordenação visual variada das opções.
- Respostas discursivas e notas são armazenadas, mas não recebem nota fictícia.
- Testes de vídeo/música **não liberam unidades automaticamente**; são treinamento complementar.
- Nivelamento e superteste de unidade anteriores preservados.

## Testes executados

Passaram: `app-smoke.mjs`, `comprehension-smoke.mjs`, `learning-smoke.mjs`, `music-smoke.mjs`, `smoke.mjs` e `youtube-smoke.mjs`. Cobrem navegação e persistência simulada, integridade de dados, media quiz e fluxos principais. **Ainda falta testar navegador gráfico, player real, microfone e áudio em celulares físicos.**

## Próxima entrega

Priorizar as **23 unidades restantes**, aprofundar A1–C2 com conteúdos independentes da prática e iniciar revisões de qualidade por nível. Acompanhar separadamente “cobertura de unidades” e “homologação pedagógica” nas próximas versões. Ver `ROADMAP.md`.
