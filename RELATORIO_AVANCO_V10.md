# Relatório de avanço — UaiBrain Línguas v0.10.0

**Data:** 16/10/2026 | **Origem:** v0.9.0 | **Publicação:** nenhuma | **Projeto UaiBrain principal:** sem alterações.

## Entregas

**Experiência do aluno:** trilha filtrada por A1–C2, seis cartões de navegação, indicação do ponto de partida; criador local de cursos oculto por padrão e acessível via preferências; textos técnicos retirados das telas comuns; melhor apresentação de escolhas e alvos de toque; estado de foco visível e opções de movimento reduzido. Mantida barra de ações fixa nas provas e atividades.

**Conteúdo:** módulo `independent-advanced.js` com 8 novos contextos exclusivos para provas, cada um com 1 texto (2 perguntas) e 1 diálogo (2 perguntas). Unidades `u41`, `u42`, `u35`–`u40` (2 B1, 2 B2, 2 C1, 2 C2). Os textos e conversas da avaliação não reutilizam o estímulo das atividades práticas. Quatro itens por superteste e dois usados na triagem por unidade, com gabarito de múltipla escolha no motor existente. **Não equivale a avaliação CEFR completa.**

**Preservação:** IDs de unidades e lições, estado local de progresso, sistema de revisão e contratos do Firebase foram mantidos. O modo de autoria é somente uma configuração de interface, não um controle de segurança.

## Métricas

| Indicador | v0.9.0 | v0.10.0 |
|---|---:|---:|
| Unidades com algum conteúdo | 87 | 87 |
| Lições | 131 | 131 |
| Exercícios de prática | 906 | 906 |
| Unidades com prova independente | 39 | **47** |
| Cobertura de provas independentes | 44,8% | **54,0%** |
| Unidades ainda sem prova independente | 48 | **40** |
| Questões do conjunto de supertestes independentes | 188 | **220** |
| Testes automatizados | 9 | **10** |

**Importante:** 100% de cobertura de tópicos e 54,0% de provas independentes não significam conclusão do aprendizado ou prontidão C2; a suficiência pedagógica ainda não foi medida.

## Testes e limites

- 10/10 suítes Node.js aprovadas: motor, curso, persistência, avaliação, nivelamento, biblioteca, menus e nova cobertura independente.
- Checagem sintática dos JS concluída; servidor local respondeu HTTP 200.
- Tentativa de captura pelo Chromium terminou sem screenshot (DBus/bloqueio de ambiente). Portanto layout visual, teclado móvel, leitores de tela, player externo e microfone em aparelhos reais **não estão homologados**.
- Sem deploy, sem custos externos ativados.

Consulte `DESIGN_PRODUTO.md` e `ROADMAP.md` para a direção da experiência final e pendências.
