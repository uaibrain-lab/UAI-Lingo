# Entrega v0.39.0 — Francês: escuta francófona e análise crítica

**Data:** 17/10/2026 · **Base:** v0.38.0 · **Deploy:** não realizado.

## Entregas

- Seis novas atividades de escuta humana em fontes externas oficiais, com propostas de interpretação autorais e metadados separados: **nível original B2 da TV5MONDE** e **nível editorial da tarefa no UaiBrain** (B2/C1/C2).
- Total francês agora: **11 escutas** com link externo, **16 oficinas conceituais de fonética**, **12 roteiros de conversação**, **12 oficinas de escrita**, mais currículo de **31 unidades / 93 lições / 651 exercícios** preservado.
- Quatro exercícios de fonética novos: /ø/ versus /œ/, oralidade e nasalidade (bon/bonne), acento de grupo rítmico, e schwa variável.
- Correção de um **gabarito incorreto herdado** na oficina `elision` (`je + aime` = `j’aime`, alternativa índice 0). Houve teste de regressão dedicado.
- Diário de escuta com campos opcionais **hipótese → evidência → limites**, salvos com chaves `francais38:fr-pt-a1:listen:...` no mesmo backup local. O prefixo foi mantido para compatibilidade.
- Exportação do diário francês para Markdown, apenas com respostas do estudante e URLs oficiais, sem incluir mídia, transcrição ou exercícios de terceiros.
- UI diferencia fonte B2 da tarefa editorial avançada. Inglês, currículo francês, XP, SRS, sync e Firebase não alterados.
- Mesma organização: **conteúdo → pergunta/propostas de análise → respostas**, inclusive em telas pequenas.

## Progresso editorial do francês — comunicado SOMENTE na conversa, nunca no aplicativo

Metodologia congelada desde v0.38: currículo 30%, oficinas 20%, escuta 20%, fonética 10%, homologação técnica 10%, revisão docente 10%.

| Dimensão | v0.38 | v0.39 | Peso |
|---|---:|---:|---:|
| Currículo básico | 100% | 100% | 30% |
| Conversação + escrita | 24/48 = 50% | 24/48 = 50% | 20% |
| Materiais de escuta | 5/24 ≈ 21% | 11/24 ≈ 46% | 20% |
| Oficinas de fonética | 12/24 = 50% | 16/24 ≈ 67% | 10% |
| Homologação técnica (5 marcos) | 3/5 = 60% | 3/5 = 60% | 10% |
| Revisão por professor(a) | 0% | 0% | 10% |
| **Índice ponderado estimado** | **55%** | **62%** | **100%** |

Índice de avanço **editorial/engenharia**, não medida validada de qualidade do curso ou de competência do estudante. Os marcos, sobretudo a homologação pedagógica, não são intercambiáveis com quantidade de exercícios.

## Verificações

- 44 suítes Node: aprovadas.
- Pacotes curriculares: 13 artefatos determinísticos, zero modificações.
- Navegador DOM (módulos e fetch de pacotes simulados): francês escuta, oficinas de conversa/escrita, ordem conteúdo–pergunta–opções, acervo inglês: aprovados em viewport 390 px. Ver relatório externo para execução final.
- HTTP real/CSP/Service Worker/IndexedDB/Firebase: teste não concluído devido ao bloqueio local `net::ERR_BLOCKED_BY_ADMINISTRATOR` ao acessar localhost. Nada disso foi homologado aqui.
- Ausentes: uso real em Android/iOS, reprodução real de cada fonte, variação de TTS, leitores de tela, professor(a) de francês, calibração C1/C2 e direitos de eventual redistribuição.

## Arquivos relevantes

`francais-escuta.js`, `app.js`, `tools/french-listening-smoke.mjs`, `tools/e2e-french-listening-dom.py`, `sw.js`, `package.json`, `FONTES_FRANCES_V39.md`, `README.md`, `ROADMAP.md`.
