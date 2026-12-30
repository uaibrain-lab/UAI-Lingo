# Entrega UaiBrain Línguas v0.37.0 — Primeiras oficinas de francês

**Data:** 17/10/2026  
**Base:** ZIP completo v0.36.0, sem merge externo  
**Publicação:** não realizada  
**Escopo:** expansão do curso francês A1–C2, sem modificar currículo e oficinas do inglês. 

## Implementado

1. **12 oficinas autorais de interação em francês**, duas por nível de A1 a C2 e três turnos por oficina (36 turnos). Situações: recepção, padaria, trem, convite, moradia, entrevista de estágio, mobilidade, trabalho remoto, método de pesquisa, mediação, ética e interpretação literária. Cada fala possui desafio, dica e exemplo em francês. Traduções dos comandos em português.
2. **12 oficinas autorais de escrita**, duas por nível. Cada oficina possui gênero, contexto, tarefa, planejamento de três passos, roteiro ilustrativo, rascunho, reescrita, três critérios observáveis para autorrevisão e reflexão. Comparação lado a lado das versões; **não corrige gramática nem certifica CEFR**.
3. **Navegação nativa no francês:** as abas Conversar e Escrever agora aparecem em desktop e celular quando o francês está selecionado. Filtros por níveis A1–C2. O curso inglês mantém oficinas e dados originais, sem confusão entre módulos opcionais ao alternar idiomas. A navegação mobile em inglês mantém um atalho para Idiomas.
4. **Escuta auxiliar sintética fr-FR e ditado opcional:** a Web Speech API disponível no dispositivo pode sintetizar a fala francesa, ler a produção e transcrever palavras ditadas, mas isso **não é escuta autêntica, medição de pronúncia, correção, nem garantia offline**. Resposta digitada está sempre disponível; nenhum áudio é gravado/salvo pelos ateliers.
5. **Persistência e backup:** textos e checklists são armazenados em `state.writing` com prefixo `fratelier:fr-pt-a1:` e entram no backup já existente. Resposta anterior e reescrita permanecem visíveis quando a oficina é reaberta. Nenhum XP gerado por autoavaliação. Há exportação local de portfólio Markdown **apenas com respostas francesas**, para entregar a um(a) professor(a).
6. **Direitos e operação:** tarefas criadas especificamente para esta versão; não há áudio de terceiros nem inferência paga. `francais-ateliers.js` está em carregamento sob demanda e no pré-cache do Service Worker. O cache anterior não é ativado à força.

## Métricas e compatibilidade

| Indicador | v0.36.0 | v0.37.0 |
|---|---:|---:|
| Unidades francesas | 31 | 31 (intactas) |
| Lições francesas | 93 | 93 (intactas) |
| Exercícios curriculares franceses | 651 | 651 (intactos) |
| Oficinas francesas de conversação | 0 | **12 (36 turnos)** |
| Oficinas francesas de escrita | 0 | **12** |
| Unidades/lições/exercícios ingleses | 87/192/1.333 | 87/192/1.333 (intactos) |
| Acervo de escuta em inglês | 40 materiais, 108 questões | intacto |

## Evidências técnicas

- `node tools/french-ateliers-smoke.mjs`: valida conteúdo 12+12, representatividade dos seis níveis, três turnos, três critérios, chaves persistidas, exportação sem inglês, fluxo DOM simulado e ida/volta entre cursos.
- `python tools/run-smokes-v37.py`: regressão completa incluindo a nova suíte.
- `python tools/e2e-french-ateliers-dom.py`: Chromium DOM real a 390 px com módulos simulados, filtros, resposta e rubrica, rascunho/reescrita/reflexão, reabertura, troca de idioma e layout.
- `python tools/e2e-open-archive-dom.py` e `python tools/e2e-packs-dom.py`: regressão independente do acervo inglês e dos pacotes de conteúdo de francês.
- `node tools/build-course-packs.mjs --check`: conteúdo serializado determinístico, sem alterações.
- Verificação de sintaxe dos JS/MJS, recursos do pré-cache e SHA-256 de `content/*.json`, `content/english-milestones.json` e manifesto contra a v0.36.0.

Os testes DOM utilizam módulos carregados por Blob e respostas de fetch simuladas. **Não validam** o ciclo integrado HTTPS/CSP/Service Worker/IndexedDB/Firebase, a reprodução física de TTS ou microfone no Android/iPhone, nem avaliação docente.

## Próximas etapas sugeridas

1. Escuta francesa com gravações humanas autorizadas, transcrições oficiais, gêneros e variedades francófonas com proveniência explícita (França, Québec, Bélgica, países africanos francófonos sem atribuir sotaque arbitrário).
2. Sequências fonéticas com pares mínimos e grafia, deixando claro quando o áudio é TTS e evitando dar nota falsa.
3. Produção aberta mais extensa e avaliação humana por nível; piloto real com estudantes.
4. Homologação HTTPS/Service Worker/IndexedDB/Speech API e aparelhos reais antes de publicação.

**Nenhum deploy, integração ao UaiBrain principal ou alteração dos IDs do currículo foi executado.**
