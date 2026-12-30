# Complemento v0.35 — Evidências de escuta regional e autorrevisão

| Item | Cobertura verificada | Limite |
|---|---|---|
| Fala em entrevistas | Sydney vox pop (arquivo 1961), Perth alunos (2025) | Não inferir sotaque individual; não equiparar todo o acervo a espontâneo |
| Relatos preparados | Mount Gambier e Townsville (ABC Education) | Não usar como equivalentes de diálogo livre |
| Correção objetiva | 4 materiais, 16 perguntas, posições do gabarito distribuídas | Avalia os itens apenas, não a proficiência |
| Produção aberta C1/C2 | 3 campos livres e 4 critérios declarativos de autoavaliação | Exige revisão humana para correção linguística |
| Direitos de terceiros | Links para fonte oficial; mídia e transcrição não copiadas | Disponibilidade e direitos de redistribuição não homologados |
| Regressão | 41 suítes Node, 7 DOM Chromium, currículo byte a byte | Sem validação conjunta HTTP/HTTPS + CSP + SW + IDB + Firebase |

# Matriz de homologação pedagógica — Inglês A1–C2

**Status em 17/10/2026: currículo estrutural implementado; homologação NÃO concluída.**

Este documento evita confundir cobertura de exercícios com ensino suficiente para atingir o nível. A atividade integradora por nível da v0.30 fornece **evidências formativas limitadas**; sua correção automática só cobre respostas fechadas. Escrita, interação e pronúncia precisam de revisão humana.

## Evidências já disponíveis

| Nível | Unidade curricular | Atividade integradora v0.30 | Evidência aberta | Lacuna crítica |
| --- | --- | --- | --- | --- |
| A1 | 16 unidades | Biblioteca comunitária (leitura, diálogo, 7 itens) | Mensagem e pedido educado | Fluência básica oral testada em humano |
| A2 | 15 unidades | Mudança de planos e reserva | E-mail e relato de solução | Escuta cotidiana com voz humana |
| B1 | 14 unidades | Debate sobre jardim comunitário | Opinião e mediação de interesses | Coesão e espontaneidade avaliadas por docente |
| B2 | 14 unidades | Acesso a um serviço digital | Briefing equilibrado e contraposição | Argumentação complexa calibrada externamente |
| C1 | 14 unidades | Comunicação de riscos e previsões | Orientação pública e entrevista | Registro, precisão e nuances sob avaliação humana |
| C2 | 14 unidades | Manuscrito e tradução ambígua | Nota crítica e defesa editorial | Interpretação de subtexto e desempenho comparável a critérios oficiais |

## Rubrica para avaliador humano (não implementada como nota automática)

Cada dimensão pode ser observada numa escala **0–3**: 0 = evidência ausente; 1 = emergente; 2 = adequada à tarefa; 3 = consistente, independente e refinada. **Essa escala não corresponde a pontuação oficial CEFR e não gera certificado.**

1. **Realização da tarefa:** responde ao propósito, considera informações relevantes, não introduz conclusões sem apoio.
2. **Clareza e coesão:** estrutura compreensível, progressão de ideias e transições adequadas ao nível.
3. **Linguagem e registro:** variedade, precisão lexical/gramatical e adequação ao público; distinga erros que impedem compreensão de variações aceitáveis.
4. **Interação e fala:** inteligibilidade, capacidade de reformular, responder e sustentar uma posição; ouvir **gravação real** ou observar sessão humana antes de avaliar.

O relatório exportado pelo aplicativo inclui espaços para comentários humanos por nível. Audio não é armazenado no portfólio; o usuário precisa gravá-lo/partilhá-lo externamente, com consentimento, se desejar avaliação humana.

## Critérios de aceite ainda não cumpridos

- [ ] Auditoria editorial integral de **192 lições**, **1.333 exercícios de prática** e bancos independentes: conteúdo, alternativas, erros sutis, calibragem e adequação ao nível. A auditoria automatizada verificou integridade estrutural; **não** provou correção linguística.
- [ ] Revisão linguística independente dos **6 projetos finais**, **42 itens objetivos** e **12 tarefas abertas**.
- [ ] Teste de escuta com gravações humanas autorizadas, sotaques distintos, transcrições verificadas e avaliação de compreensão sem leitura prévia.
- [ ] Amostra humana para calibração das tarefas escritas e orais; critérios de consistência entre avaliadores.
- [ ] Piloto longitudinal com alunos reais: retenção, tempo necessário por unidade, taxa de abandono e progressão por habilidade.
- [ ] Testes físicos em Android/iOS com microfone, leitores de tela, PWA, modo offline e teclados virtuais.
- [ ] Testes integrados em HTTPS de CSP, Service Worker, IndexedDB e sincronização Firestore, incluindo migração e troca de versão.
- [ ] Comprovar requisitos de segurança e consumo de cota zero no Firebase Spark antes de publicar.

## Registro de aprovação

| Item | Responsável | Evidência / data | Situação |
| --- | --- | --- | --- |
| Integridade automática do currículo | Suítes Node | v0.30 / 17-10-2026 | Aprovada tecnicamente |
| E2E DOM projetos finais | Chromium simulado | v0.30 / 17-10-2026 | Aprovado parcialmente |
| Revisão linguística especializada | A designar | — | Não iniciada |
| Calibração de avaliação | A designar | — | Pendente |
| Homologação mobile/HTTPS | A designar | — | Pendente |
| Publicação | Depende de autorização explícita | — | Proibida nesta entrega |

**A v0.30 aumenta a evidência de aprendizagem disponível; não conclui ou certifica o inglês até C2.**


## v0.34 — verificação adicional pendente

- Cinco recursos C1 do British Council ligados por URL; confirmar periodicidade e reprodução real por região/dispositivo, não apenas conteúdo textual verificado.
- Aprovar avaliação da produção C1/C2 com examinadores humanos; histórico de acertos objetivos e extensão textual não equivalem a proficiência.
- Testar as três respostas críticas e exportação em leitor de tela, touch mobile e backup/restauração com IndexedDB real.
- Exercitar atualização de Service Worker com abas abertas e offline depois do cache, mantendo versões anteriores sem perda de dados.


## Evidência v0.36 — escuta internacional e reescuta

| Verificação | Evidência | Limite |
|---|---|---|
| Quatro novas fontes verificadas | Links oficiais British Council, com transcrições na origem e 16 perguntas autorais | Região/nacionalidade declarada não equivale a sotaque verificado |
| Metadados honestos | Duração não informada quando ausente; data de transmissão não inferida | Reprodução externa e timecodes não homologados |
| Retenção autogerenciada | Agenda local 1/3/7/14 dias, filtro de vencidas, backup/exportação | Não são notificações automáticas nem comprovação de aprendizagem |
| Regressão | Suites Node, Chromium DOM, packs e hashes (ver relatório v36) | Pendente teste físico + integração real CSP/SW/IndexedDB/Firebase |
