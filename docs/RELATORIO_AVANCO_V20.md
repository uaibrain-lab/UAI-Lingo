# Relatório técnico — UaiBrain Línguas v0.20.0

Data: 16/10/2026 (ciclo de desenvolvimento). **Sem deploy e sem alteração do UaiBrain principal.**

## Entregas desta versão

1. Implementado `conversation-branches.js` com 12 situações alternativas. O primeiro turno permanece igual; o segundo e terceiro são modificados conforme a escolha (24 falas alternativas com tarefas, dicas, exemplos e focos linguísticos próprios). O percurso original permanece disponível.
2. UI com escolha explícita após a primeira resposta, indicadores de ramo e aviso de confirmação antes de apagar respostas dependentes. Rota salva na chave `speaking:branch:<curso>:<situação>`; dados anteriores continuam válidos sem migração destrutiva.
3. Autorrevisão por nível (A1–C2): 3 critérios por turno, apresentados após o aluno responder e guardados em `speaking:review:<curso>:<situação>`. Nenhum acerto automático, XP ou certificação é produzido.
4. Captura de áudio do aluno com MediaRecorder: gravação e reescuta locais, sem backend e sem envio. O Blob é revogado ao sair do turno, não entra no backup. A captura de texto com SpeechRecognition continua opcional e depende do navegador.
5. Novo estilo para opções de percurso, checklist e reprodução em telas estreitas. Atualizado service worker v20 para incluir o novo arquivo sem quebrar o cache offline.

## Métricas

| Indicador | v0.19 | v0.20 |
|---|---:|---:|
| Unidades de inglês com conteúdo inicial | 87/87 | 87/87 |
| Unidades com ≥2 lições | 87/87 | 87/87 |
| Lições | 192 | 192 |
| Atividades de prática no currículo | 1.333 | 1.333 |
| Conversações | 12 | 12 |
| Respostas possíveis para o percurso base | 36 | 36 |
| Falas alternativas de interlocutor | 0 | 24 |
| Rubricas de autorrevisão por nível | 0 | 6 |
| Suítes automatizadas de testes | 21 | 22 |

*As métricas representam a estrutura do curso, não seu percentual de conclusão pedagógica ou proficiência efetiva.*

## Validação

- 22 suítes automatizadas executadas, incluindo nova `conversation-branches-smoke.mjs`, confirmando persistência de percurso, autorrevisão, reversibilidade, retomada, gravação temporária e cache.
- Compatibilidade verificada com conversas já respondidas e com o estado existente.
- Checagem sintática dos módulos e distribuição local servida por HTTP.
- **Pendentes**: revisão profissional de inglês dos roteiros, interação real com microfone/alto-falante em Android e iPhone e verificação visual nesses dispositivos.

## Próximos passos recomendados

1. Testar o fluxo de voz e gravação em navegadores mobile reais, especialmente iOS e permissões de microfone.
2. Desenvolver tarefas de escuta com falas humanas autorizadas, transcrições verificadas, e compreensão de inferências.
3. Criar materiais mais extensos de B2–C2 e rubricas de escrita/conversação validadas com professores, antes de anunciar o curso como concluído.
4. Homologar isolamento entre contas e sincronização Firestore sem custos no Spark.
5. Após consolidar inglês, iniciar francês como segundo idioma e integrar ao UaiBrain somente com autorização.

**Limitação central:** roteiros ramificados continuam pré-escritos, não respondem livremente ao conteúdo semântico das falas. Checklists não são notas e a gravação não oferece avaliação fonética.
