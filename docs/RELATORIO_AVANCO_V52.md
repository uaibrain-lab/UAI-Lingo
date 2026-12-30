# UaiBrain Línguas v0.52.0 — auditoria e correções pedagógicas do francês

**Base:** v0.51.0. **Escopo:** revisão de gabaritos e feedback curricular, sem ampliação quantitativa, sem deploy, sem modificação do UaiBrain principal.

## Entrega

1. Auditoria automatizada de **31 unidades, 93 lições e 651 exercícios curriculares** em francês, com validação por tipo (escolha, escuta, associação, ordenação, digitação e fala). O script novo `tools/french-quality-audit-smoke.mjs` também valida a estrutura das 76 oficinas gramaticais, 13 oficinas contextuais e seis avaliações integradoras. Ver `AUDITORIA_FRANCES_V52.md`.
2. **Seis correções pontuais de gabaritos/aceitação** nos itens `a1-directions-q7`, `a1-questions-q7`, `a2-y-en-q7`, `c1-inversion-q7`, `c1-subj-nuances-q7` e `c2-synonymes-q7`. Exemplo: **près** passou a exigir complemento no modelo (`près d’ici`), e tarefas que pedem inversão não aceitam mais versões sem inversão. O item de A2 sobre quantidade usa `J’en veux un peu`.
3. **32 explicações de feedback** antes excessivamente telegráficas foram reescritas manualmente. Incluem por que a resposta funciona, o contraste com outra estrutura e distinções como **où/ou** e **a/à**; não apagamos distinções por acento no validador.
4. Criados testes regressivos para os seis itens corrigidos, preservando todos os IDs de lições/exercícios. O progresso salvo permanece associado aos mesmos IDs. Aviso: respostas antigas podem continuar aparecendo no histórico; a reavaliação só vale em nova tentativa. Não houve migração automática de notas históricas.
5. Os pacotes curriculares são gerados deterministicamente a partir de `sources/fr-pt-a1.json`; o novo `course-manifest.js` reflete os hashes atualizados. Cache Service Worker incrementado para `uaibrain-linguas-v520-quality`, para não manter conteúdo antigo após a ativação natural do novo SW. **Sem `skipWaiting`/`clients.claim` forçados.**

## Métricas de desenvolvimento do francês

- **Índice editorial global histórico: 86%**, inalterado, por manter os mesmos pesos (currículo 30%; conversação/escrita 20%; mídias 20%; fonética 10%; testes integrados 10%; revisão humana 10%). Este índice NÃO é nota de proficiência ou de qualidade validada.
- **Cobertura temática:** 93/93 lições têm pelo menos uma oficina complementar (80 gramática; 13 léxico/cultura), sem garantia de suficiência.
- **Validação técnica integrada:** 60% na metodologia histórica, sem Firebase/HTTPS/PWA em ambiente integrado.
- **Revisão pedagógica humana:** 0%: ainda não submetida a especialista independente.
- Nenhuma unidade, lição ou questão adicional nesta versão.

## Limites da auditoria

- Verificações sintáticas/estruturais **não provam** que todas as alternativas são pedagogicamente unívocas, que a fala corresponde a um CEFR certificado ou que os 651 enunciados estejam livres de erros linguísticos.
- A fonte bibliográfica CLE permanece referência **não redistribuída**, e a mídia externa permanece em sites oficiais.
- Falta revisão humana por amostragem estratificada A1–C2, aplicação com estudantes, teste em dispositivos físicos e homologação Firebase próprio com duas contas.
- Restrições de custo: Firebase Spark, sem inferência paga; cuidado com cotas gratuitas.

## Comandos de verificação

```bash
node tools/build-course-packs.mjs --check
node tools/french-quality-audit-smoke.mjs --report
python tools/run-smokes-v37.py
python tools/e2e-french-pathway-dom.py
python tools/e2e-french-bilans-dom.py
```

As simulações Chromium utilizam módulos e JSON mockados; não representam teste HTTP, SW, IndexedDB ou Firestore reais. Nenhum deploy executado.
