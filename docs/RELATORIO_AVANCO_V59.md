# v0.59.0 — tutor fundamentado no material

## Entregue
- Recuperada a v0.58 local (tutor WebGPU), cuja árvore ainda não havia sido publicada na branch de desenvolvimento.
- A interface permite usar o material curricular imediatamente, sem GPU, sem ativação e sem baixar os ~310 MB do modelo. Explicação, exemplos, erro comum e prática são lidos da teoria selecionada.
- Respostas determinísticas para traduções de exemplos exatos dos materiais carregados e saudações EN/FR. O caso 'Como digo bom dia em inglês?' retorna 'Good morning.'; 'boa noite' diferencia chegada e despedida. A origem aparece por lição. Sem correspondência, a consulta não inventa resposta. A IA só gera se for ativada e a consulta não cobrir a pergunta, ou nos modos livres.
- O prompt do modelo recebe regra e exemplos limitados da lição. Conteúdo não concede XP, não grava o chat, não sincroniza histórico nem gera chamadas de API.
- A busca deliberadamente não carrega todos os packs nem usa associações arbitrárias do gabarito como traduções. É consulta limitada, não dicionário universal. Cursos personalizados são tratados como material fornecido pelo usuário, não como fatos revisados externamente.

## Validação
- Smoke da consulta: casos EN/FR, fontes, desambiguação, desconhecido, preservação de acentos, ações, contexto, sem GPU.
- Smoke dos handlers reais com DOM mínimo: EN/FR, retorno à lição, HTML escapado, limpeza e nenhuma mutação de progresso.
- Regressão curricular: 13 artefatos determinísticos, 0 alterações.
- O teste de navegador real para reabrir o PWA offline foi preparado, mas não pôde executar neste ambiente: o wrapper Chromium está presente, o binário real está ausente. O resultado da inferência real da v0.58 está preservado no relatório anterior; não foi repetido nesta rodada.

## A seguir
- Executar E2E físico e teste de desligar/reabrir o navegador mantendo a IA em cache; benchmark de modelo maior e dispositivos modestos.
- Integrar provedor pessoal opt-in, com proteção de chaves, escopo explícito, sem custo de infraestrutura ao mantenedor.
- Firebase Spark real, integração de duas contas/dispositivos e deploy permanecem pendentes. Sem deploy nesta rodada.
