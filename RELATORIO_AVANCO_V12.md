# UaiBrain Línguas — Relatório técnico v0.12.0

Data: 16/10/2026. Branch autônoma: não integrada nem publicada no UaiBrain.

## Resumo executivo

Esta entrega melhora a **validade dos supertestes iniciais** e a utilidade pedagógica da tela de resultados. As seis unidades A1 que ainda não tinham banco próprio (`u7` a `u12`) passam a ter provas baseadas em materiais inéditos, separados da prática; a cobertura independente sobe de 53 para 59 de 87 unidades. O aluno recebe um plano de revisão específico para erros observados, em vez de ver apenas o percentual de acertos.

## Implementações concluídas

1. `independent-a1-next.js`: 18 cenários de avaliação, cada um com 1 passagem, 1 diálogo e 4 questões; 72 itens autorais com alternativas e respostas verificáveis pelo próprio contexto. Cobre artigos, adjetivos, demonstrativos, casa, posição, presente simples, frequência, presente contínuo, capacidades, posse e saúde. IDs estáveis, sem sobrescrever as lições existentes.
2. `assessment-feedback.js`: priorização de até 3 lições por erros/total, identificação da habilidade associada (leitura, escuta etc.) e recomendações claras. Funções puras e sem API externa.
3. `app.js` e `styles.css`: resumo com plano personalizado; exibição do raciocínio sugerido para revisar a questão e botão para abrir a teoria. Não revela respostas antes da conclusão da prova. Design móvel adapta botões e cards.
4. `data.js`: novo banco conectado ao curso já existente sem modificar identificadores anteriores ou zerar progresso.
5. `sw.js`: atualização do namespace de cache e inclusão dos novos módulos para uso offline.

## Indicadores auditáveis

| Indicador | v0.11.0 | v0.12.0 |
|---|---:|---:|
| Unidades com conteúdo inicial | 87/87 | 87/87 |
| Lições com teoria | 131 | 131 |
| Atividades práticas | 906 | 906 |
| Unidades com avaliação independente | 53/87 (60,9%) | **59/87 (67,8%)** |
| Unidades sem avaliação independente | 34 | **28** |
| Novos itens de prova independente nesta etapa | — | 72 |
| Novas fontes textuais de prova | — | 18 passagens + 18 diálogos |
| Suítes automatizadas | 11 | **13** |

Estas métricas são *cobertura de implementação*, não porcentagem de conclusão pedagógica nem evidência de proficiência C2. O nível avançado continua com lacunas de profundidade, avaliação oral e escrita e validação por especialistas.

## Testes executados

- 13 suítes Node.js incluindo regressão do conteúdo, resultados, seleção de nível, navegação, progresso, comparador de francês, vídeos, músicas, banco independente novo e interação da tela de revisão.
- Verificação de 72 IDs únicos, 18 passagens e 18 diálogos distintos, alternativas diferentes, gabarito presente, divisão equilibrada por lição e critérios de aprovação/reprovação.
- Fluxo completo de superteste de `u7` com respostas incorretas: tela de revisão, plano priorizado e retorno ao guia teórico.
- Validação sintática JS e resposta HTTP 200 do servidor local.
- **Não homologado:** renderização visual pelo Chromium neste ambiente, toque e teclado virtual em aparelhos reais, reprodução de voz/microfone em Android/iOS. A tentativa do navegador headless não concluiu. Não afirmar que estes requisitos foram validados.

## Próximas prioridades

1. Bancos independentes das **6 unidades A2**, depois **4 B1**, **6 B2**, **6 C1** e **6 C2**.
2. Aprofundar lições B1–C2: textos extensos, diálogos autênticos, escrita estruturada, inferência, pragmática e debate; preparar rubricas de avaliação humana para produção escrita e oral.
3. Testar celulares reais em HTTPS, barra inferior, teclado e consentimento de microfone.
4. Validar regras de segurança e sincronização Firebase antes de expor contas reais; confirmar disponibilidade dos vídeos usados.
5. Após consolidar inglês: iniciar **francês** como segundo idioma, com conteúdo original, sotaques e avaliação de acentos distintivos.

**Política:** custo operacional pretendido R$ 0 dentro das cotas; não houve deploy nem modificação no UaiBrain principal.
