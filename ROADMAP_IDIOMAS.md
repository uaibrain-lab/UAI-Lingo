# Expansão de idiomas — UAI-Lingo

O catálogo de referência do [FreeLingo](https://github.com/ArtCC/freelingo#study-languages) declara 20 variantes de estudo (18 idiomas, contando duas variantes de inglês e duas de português). A referência foi usada **somente para identificar a cobertura de idiomas**. Currículo, exemplos, questões, explicações, áudio e código do UAI-Lingo são próprios; não foram transplantados conteúdos AGPL.

## Cobertura implementada

| Trilha | Localidade | Estado | Unidades | Lições | Exercícios |
|---|---|---|---:|---:|---:|
| Inglês | en-US | A1–C2 existente | 87 | 192 | 1.333 |
| Francês | fr-FR | A1–C2 existente | 31 | 93 | 651 |
| Espanhol | es-ES | A1 inicial, em expansão | 3 | 9 | 63 |
| Italiano | it-IT | A1 inicial, em expansão | 3 | 9 | 63 |
| Alemão | de-DE | A1 inicial, em expansão | 3 | 9 | 63 |

As trilhas novas não são níveis A1 completos. A conclusão é de conteúdo disponibilizado e não uma certificação; ainda faltam revisão profissional e homologação física de áudio e microfone.

## Expansão proposta

A ordem é uma decisão de engenharia/produto revisável: espanhol, italiano e alemão são entradas de baixo risco técnico e permitem validar ortografia e fluxo multi-idioma antes de ampliar a complexidade.

1. **Completar o A1 das três trilhas**: ampliar vocabulário, gramática, compreensão textual, escuta, produção, oficinas e bancos independentes de avaliação. Expandir A2–C2 progressivamente com critérios próprios por língua, em vez de traduzir unidades de inglês.
2. **Escrita não latina**: japonês (ja-JP), mandarim simplificado (zh-CN), coreano (ko-KR) e russo (ru-RU). Implementar suporte a segmentação de palavras, IME, transliteração opcional e contrastes de ortografia/tons/alfabetos antes de habilitar cada curso. A transliteração não deve substituir a escrita original.
3. **Outras línguas europeias**: holandês (nl-NL), sueco (sv-SE), dinamarquês (da-DK), finlandês (fi-FI), polonês (pl-PL), tcheco (cs-CZ), croata (hr-HR) e romeno (ro-RO).
4. **Variantes e idioma nativo**: inglês britânico (en-GB), português europeu (pt-PT) e português brasileiro como idioma-alvo (pt-BR). Antes de oferecer português para estrangeiros, separar idioma da interface, idioma nativo do aluno e idioma estudado; não reaproveitar traduções em PT-BR como se fossem material para um estrangeiro. Variantes precisam de IDs, áudio e progressos próprios, sem duplicar automaticamente o histórico de en-US.
5. **Escala sem cobrança**: antes de habilitar todas as variantes, revisar limites atuais de sessões, revisões e anotações do protocolo Spark, com shards/limites e migração sem perda. Sem aumentar a frequência de sincronização nem exigir Blaze. Otimizar seleção de packs e cache conforme crescerem.

## Portão de entrada de cada idioma

- Material de teoria e prática autoral, com explicações em português brasileiro nesta fase; IDs estáveis e pares bilíngues.
- Pack determinístico, hash e download inicial ou sob demanda conforme tamanho; PWA offline para texto já armazenado.
- Áudio Web Speech na localidade adequada (preferir voz instalada), transcrição e alternativa de digitação; não prometer áudio/reconhecimento offline em todos os dispositivos.
- Onboarding, diagnóstico **somente dos níveis publicados**, plano, revisão, estatísticas e tutor coerentes com idioma ativo.
- Regras de correção que não apagam diferenças de sentido da escrita, testes de UI/isolamento, validação de sincronização. Mostrar claramente os limites de cobertura.
- Material revisado por falante/profissional antes de considerar nível completo. Só mostrar como disponível quando houver lições reais, não cards vazios.

## Validação técnica da v0.60

- 68/68 suítes Node aprovadas, três cursos validados, 27 lições / 189 exercícios novos; 16 artefatos determinísticos (15 packs), sem alteração dos 12 packs preexistentes.
- Teste do registry no caminho de navegador, com carregamento preguiçoso real dos JSON locais e hashes.
- Teste de handlers reais em DOM mínimo: escolha de idioma antes do onboarding, primeira lição 7/7 em cada idioma, áudio com locale correto (motor de voz simulado), tutor sem GPU, progresso/XP/revisões isolados.
- Teste com transporte Firebase simulado: concluída lição espanhola durante sincronização em andamento, sem envio paralelo; próximo lote retém sessão e progresso.
- Sem navegador físico neste ambiente (wrapper Chromium presente sem executável real); E2E visual, voz real, Firebase Spark de produção e revisão didática permanecem pendentes.
