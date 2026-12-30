# Relatório técnico — UaiBrain Línguas v0.15.0

**16 de outubro de 2026 · Projeto independente · Sem deploy**

## Entrega efetiva

- **12 oficinas aplicadas autorais** nas unidades `u19`, `u21` (A1), `u23`, `u24` (A2), `u32`, `u49` (B1), `u35`, `u55` (B2), `u45`, `u59` (C1), `u39`, `u64` (C2). As unidades selecionadas tinham uma lição; agora têm duas.
- Cada oficina apresenta três exemplos traduzidos, explicação gramatical/conceitual, erro típico e tarefa de escrita contextualizada; traz 2 perguntas de leitura sobre um texto original, 2 perguntas de interpretação sobre diálogo narrável, 1 questão de conceito/gramática, 1 escrita curta e 1 leitura em voz alta.
- **84 atividades adicionais de prática** (12 × 7), com **48 questões independentes** de avaliação (12 × 4), além de 24 itens de nivelamento correspondentes às novas aulas (12 × 2), disponíveis nos bancos de unidade. Os estímulos de prova não repetem os da prática.
- Botão **Ouvir devagar** para diálogos no modo de treino, a uma velocidade sintetizada menor (`rate = 0.68`), com repetição em velocidade padrão (`0.83`). Nas avaliações, mantém-se a reprodução normal e a transcrição oculta.
- IDs anteriores preservados; a conclusão de aulas novas depende de realizá-las ou passar por um novo superteste, mesmo quando exista uma dispensa anterior da unidade. Não houve migração destrutiva.
- Preparação para francês permanece, sem disponibilizar um curso parcialmente criado ao estudante.

## Indicadores mensuráveis

| Indicador | v0.14.0 | v0.15.0 | Observação |
|---|---:|---:|---|
| Unidades com material inicial | 87/87 | 87/87 | Cobertura estrutural: 100% |
| Unidades com prova própria | 87/87 | 87/87 | Questões distintas da prática em todas as unidades |
| Lições com teoria e prática | 139 | **151** | +12 |
| Atividades práticas | 962 | **1.046** | +84, exclui provas |
| Unidades com ≥2 lições | 34/87 (39,1%) | **46/87 (52,9%)** | +12 unidades aprofundadas |
| Unidades com apenas uma lição | 53 | **41** | Próxima frente de aprofundamento |
| Suítes automatizadas | 16 | **17** | Suítes de regressão e nova suíte de conteúdo |

**A conclusão pedagógica real até C2 ainda não pode ser quantificada com credibilidade.** A cobertura da estrutura não é equivalente a domínio linguístico, suficiência de horas de estudo ou certificação de proficiência.

## Testes e limites

- Teste `applied-labs-smoke.mjs`: cobertura de seis níveis, IDs únicos, exemplos, leitura e diálogos, respostas válidas, prova com conteúdo diferente da prática, aprovação/reprovação, recomendações de revisão, cache offline e manutenção do progresso antigo.
- As **17 suítes Node.js** passaram. Testar a interface em navegador e celular real (Android/iOS) ainda é necessário antes do deploy, especialmente com teclado virtual, permissão de microfone e síntese de fala.
- Os textos são autorais e as vozes são geradas pelo mecanismo do navegador, não gravações humanas. Nem produção escrita complexa nem pronúncia recebem uma nota automática válida.
- Não foram realizadas publicação, ativação de cobrança nem alterações no UaiBrain principal.

## Decisões para v0.16.0

1. Avançar nas **41 unidades** que ainda contam com apenas uma lição, criando oficinas com textos e diálogos originais e provas inéditas. Priorizar B1–C2 sem deixar de consolidar A1/A2.
2. Evoluir da escuta sintética para áudios autênticos autorizados, com perguntas verificadas por transcrições e sem copiar material protegido.
3. Desenvolver produção escrita comparada e rubricas com critérios e exemplos, sem atribuir notas fictícias.
4. Homologar PWA e navegação em dispositivos reais via HTTPS, testar acessibilidade e Firebase Rules antes de qualquer integração.
5. Após consolidar inglês, iniciar **francês** com currículo e identidade de conteúdo próprios.
