# Expansão de idiomas — UAI-Lingo v0.61

**Mudança de estratégia autorizada em 16/12/2026:** o código e o conteúdo reutilizado passam a AGPL-3.0; o material do FreeLingo não precisa ser recriado. O projeto incorpora as 20 variantes, sem sobrescrever as 5 trilhas anteriores em português.

| Variantes de imersão | Localidades | Cobertura de dados |
|---|---|---|
| Inglês, Português | en-US, en-GB, pt-BR, pt-PT | A1–C2 |
| Francês, Espanhol, Italiano, Alemão | fr-FR, es-ES, it-IT, de-DE | A1–C2 |
| Holandês, Sueco, Dinamarquês, Finlandês | nl-NL, sv-SE, da-DK, fi-FI | A1–C2 |
| Polonês, Tcheco, Croata, Romeno | pl-PL, cs-CZ, hr-HR, ro-RO | A1–C2 |
| Japonês, Mandarim simplificado, Coreano, Russo | ja-JP, zh-CN, ko-KR, ru-RU | A1–C2 |

O conversor determinístico usa 648 arquivos originais conferidos por SHA Git, 960 unidades curriculares, 2.528 tópicos gramaticais, 1.986 conjuntos de vocabulário (20.418 entradas), 703 categorias de frases (5.917 expressões), 2.595 questões originais. Produz 6.334 lições e 70.946 exercícios, inclusive revisões e treino adicional. O currículo mantém as competências/associações originais, as anotações, exemplos, definições, registro/romanização e IDs estáveis. A escolha de imersão não equivale a curso bilíngue em PT-BR ou material revisto por profissional.

## Próximos passos

- Cobertura funcional: 20 seleções, 120 pacotes A1–C2, diagnóstico com banco real, progresso, prática e cache sob demanda; preservar os 15 pacotes anteriores.
- Idioma de apoio PT-BR opcional e gradual, sem inventar traduções nem bloquear os cursos de imersão. IA local opcional; manter instruções explícitas sobre limitações.
- Escalar o protocolo de replicação automático sem cobrança. **O limite atual de 500 sessões e 400 anotações permanece**; não descartar histórico, migrar shards com segurança e controlar leituras/escritas Spark. Revisão e teste de regras Firebase de produção antes de deploy.
- Homologação física do navegador, TTS/microfone por variante e escrita com IMEs. Supertestes independentes e revisão didática de todos os níveis/idiomas.
- Fonte e créditos: [NOTICE](../NOTICE.md). Build sem acesso à internet: `npm run build:packs`.

---

## Histórico v0.60 (antes da autorização AGPL)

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

## Validação v0.61 — 16/12/2026

70/70 suítes Node aprovadas. Suítes novas verificam todos os hashes dos 120 packs gzip, contagens e IDs globais, banco diagnóstico real em diferentes níveis, correspondência de opções exatas e caracteres, progresso por idioma, leitura preguiçosa no caminho de navegador e rejeição de pacote adulterado. O teste dos handlers reais em DOM mínimo completa a primeira lição de cada variante com pontuação máxima e valida locale de áudio simulado e histórico separado. Build reproduzível (`npm run check:packs`) sem divergências; nenhuma modificação dos 15 packs históricos. Não equivale a homologação de voz, IME, revisão pedagógica ou Firebase de produção.
