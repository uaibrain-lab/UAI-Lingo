# Relatório de desenvolvimento — UaiBrain Línguas v0.9.0

**Data:** 16/10/2026 | **Distribuição:** ZIP local, sem deploy | **Integração UaiBrain:** não realizada

## Objetivo desta versão

Fortalecer a credibilidade dos supertestes e tornar o progresso por competência mensurável sem fingir avaliação de pronúncia nem certificação C2.

## Entregas verificáveis

1. **16 unidades com provas inéditas** (`u19`–`u34`): novo banco com 16 passagens autorais e 16 diálogos autorais, cada qual com 2 questões objetivas. Total: **64 novas questões de avaliação** distintas das perguntas da prática. Cada unidade passa a ter 4 questões de superteste e 2 de nivelamento retiradas do banco independente. Os enunciados e as respostas foram criados diretamente para os contextos fornecidos.
2. **Cobertura de provas próprias:** eram 23/87 unidades com banco independente; agora são **39/87 (44,8%)**. Restam **48** sem banco independente. As 39 unidades abrangem **188 questões** de superteste, contando os bancos criados em versões anteriores.
3. **Indicadores por competência:** dados futuros de cada questão concluída são agrupados em compreensão escrita, compreensão auditiva, escrita/construção, vocabulário/associação e reconhecimento de palavras faladas. Exibidos na tela Progresso, com numerador, denominador e taxa de acerto. Não se inventa histórico por habilidade onde não existem dados.
4. **Compatibilidade:** 87 unidades, 131 lições e 906 atividades práticas permanecem no mesmo endereço lógico e com os IDs anteriores. A adição de questões de prova não altera o status das lições concluídas nem concede pontos retroativos.
5. **Offline:** cache PWA versionado, com os dois novos módulos incluídos. Site independente, sem chamadas a inferência paga.

## Métricas

| Indicador | Resultado |
|---|---:|
| Cobertura estrutural de tópicos A1–C2 | 87/87 (100%) |
| Lições com teoria | 131 |
| Atividades de treinamento | 906 |
| Unidades com banco independente de provas | **39/87 (44,8%)** |
| Unidades ainda sem banco independente | **48** |
| Questões dos supertestes independentes | **188** |
| Novas questões independentes na v0.9.0 | **64** |
| Proficiência pedagógica validada até C2 | **Não medida** |

**Atenção:** 100% de cobertura estrutural e 44,8% com banco de provas próprio NÃO significam 100% ou 44,8% de conclusão pedagógica. Ainda faltam profundidade, abrangência de tarefas de fala/escrita, calibração de exames e revisão por especialistas.

## Validação executada

- **9/9 suítes de Node.js aprovadas** (incluindo `tools/foundations-skills-smoke.mjs` novo).
- Integridade dos 64 novos itens: alternativa correta entre 4 distintas, identificação única, estímulo de leitura/diálogo presente, material não copiado das questões de prática e avaliação com regras de aprovação.
- Regressão de navegação, onboarding, nivelamento, teoria, cursos, mídias e progresso aprovada.
- Arquivos HTML/CSS/JS e service worker responderam via servidor HTTP local com 200.
- **Não homologado:** teste visual e de acessibilidade em celular físico, Web Speech API real e reprodução externa do YouTube. Chromium local apresentou erro de ambiente/DBus, sem captura visual confiável. Não afirmar que foi homologado.

## Trabalho prioritário seguinte

1. Bancos de supertestes independentes para as **48 unidades restantes** (A1/A2 legadas e B1–C2).
2. Inserir mais lições progressivas e teoria aplicada nas unidades ainda rasas; provas com apenas 4 itens por aula não são suficientes para atestar domínio.
3. Exames separados por compreensão oral, leitura, produção escrita e expressão oral, com rubricas e critérios que não dependam exclusivamente de escolha múltipla.
4. Testes reais em Android e iOS, incluindo teclado virtual, safe area, microfone, áudio e acessibilidade.
5. Revisão linguística e pedagógica; auditoria de Firebase Auth/Firestore antes de qualquer publicação.

**Sem deploy, sem alterações no projeto UaiBrain principal, sem assinatura ou serviços pagos.**
