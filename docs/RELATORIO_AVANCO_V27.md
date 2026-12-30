# UaiBrain Línguas v0.27.0 — relatório de avanço

**Data:** 17/10/2026  
**Base:** v0.26.0  
**Foco:** produção autoral escrita em inglês, aprimoramento qualitativo em vez de expansão de contagens.  
**Publicação:** nenhuma. UaiBrain principal não alterado.

## Entrega implementada

1. **Análise descritiva offline (`writing-feedback.js`)**, executada apenas após salvar um texto nas 12 oficinas de escrita A1–C2. Detecta número de palavras, divisão em parágrafos, frases com pelo menos 36 palavras, palavras frequentes e presença ou ausência literal de certos marcadores em inglês (`however`, `whereas`, `for example`, `may`, `might`, etc.). Os avisos são **convites à revisão**, e não diagnósticos de erro. Processa até 5.500 caracteres por texto; não usa serviços pagos nem envia redações para a nuvem.
2. **Comparativo de versões:** ao salvar a reescrita, informa palavras na versão original e na atual, ocorrências de palavras adicionadas/retiradas (independente de ordem), termos novos e ausência de mudança quando o texto é idêntico. Não afirma melhora linguística.
3. **Interface:** observa os elementos visíveis em um painel único, localiza amostras de frases longas, mantém os critérios manuais e a reflexão existentes. Novo comparativo responsivo sem rolagem horizontal em 390 px. O conteúdo escrito pelo usuário é escapado antes de entrar no HTML.
4. **Infraestrutura:** módulo carregado sob demanda junto da oficina de escrita; arquivo incluído no Service Worker offline (`uaibrain-linguas-v27a-writing-diagnostics`) sem `skipWaiting` nem `clients.claim`. IDs de cursos, lições, exercícios e chaves persistidas permanecem iguais à v0.26.

## Métricas

| Indicador | v0.26.0 | v0.27.0 |
|---|---:|---:|
| Unidades de inglês | 87 | 87 |
| Lições de inglês | 192 | 192 |
| Atividades curriculares de inglês | 1.333 | 1.333 |
| Oficinas de escrita do inglês | 12 | 12, agora com diagnóstico estrutural |
| Unidades de francês | 31 | 31 |
| Lições/exercícios de francês | 93 / 651 | 93 / 651 |
| Suítes smoke Node | 31 | **32** |

As 87 unidades inglesas possuem pelo menos duas lições e avaliações independentes, mas isso **não demonstra proficiência C2, nem suficiência pedagógica**. O francês é adicional e **não** foi novamente revisado por profissional. Os bancos franceses de superteste ainda reutilizam questões de prática.

## Validação

- **32/32 suítes Node concluídas e aprovadas**, incluindo a nova `tools/writing-feedback-smoke.mjs`. Os testes cobrem compatibilidade com progresso e conteúdo anteriores.
- **Chromium DOM com viewport de 390 px aprovado** (`tools/e2e-writing-feedback-dom.py`). Fluxo efetivo: entrar na aba Escrever, escolher B2, digitar e salvar primeira versão, visualizar observações e repetições, salvar reescrita, conferir diferenças, fechar e recuperar textos. Módulos e pacotes foram simulados por `Blob`/interceptação de `fetch` para contornar a restrição do ambiente: **não** é um E2E de HTTP + CSP + Service Worker + IndexedDB reais.
- `node tools/build-course-packs.mjs --check`: 13 artefatos determinísticos verificados; nenhum pacote de curso alterado.
- **Sintaxe:** 45 arquivos `.js` e 34 `.mjs` passaram em `node --check`. **Pré-cache:** 40 caminhos esperados existem. **HTTP local:** 9 recursos obtiveram 200 e arquivo inexistente retornou 404. **ZIP:** 140 arquivos, CRC válido.
- **Limite conhecido do navegador:** o Chromium neste ambiente devolve `net::ERR_BLOCKED_BY_ADMINISTRATOR` ao acessar `127.0.0.1`; por isso o E2E de interface aprovado utiliza os módulos reais com a rede de pacotes simulada em memória. Não confundir o teste de HTTP por Python com a navegação Chromium completa.

## Limites e prioridades seguintes

**O que a nova análise NÃO faz:** correção sintática, precisão de vocabulário, interpretação semântica, avaliação factual de exemplos, detecção de plágio, avaliação de coesão argumentativa nem notas CEFR. Sinais superficiais podem gerar alertas que não se aplicam a textos bons; a ferramenta deixa isso explícito.

**Próximos trabalhos:** aperfeiçoar a prática oral para permitir respostas mais independentes e feedback responsável; incorporar material de escuta autêntica e revisão docente; executar E2E com HTTP(S) real, CSP, cache, IndexedDB e testes físicos em celulares. O francês permanece complementar. O custo de infraestrutura previsto continua R$0 dentro das cotas Spark. **Não realizar deploy sem autorização expressa.**
