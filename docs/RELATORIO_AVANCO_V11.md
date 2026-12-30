# Relatório de desenvolvimento — UaiBrain Línguas v0.11.0

Data: 16/10/2026. Escopo: projeto independente; nenhuma modificação ou deploy no UaiBrain principal.

## Entregas implementadas

- **Novo banco autoral de supertestes A1:** 6 unidades, 18 lições, 72 questões de avaliação independentes da prática. Cada lição tem dois itens de leitura e dois de compreensão de diálogo. O nivelamento tem uma questão de cada modalidade por lição disponível no banco.
- **Busca de lições por tema:** campo na jornada, pesquisa sem depender do nível atualmente selecionado e filtra as aulas relevantes. Mantém o filtro A1–C2 ao limpar a pesquisa. Mensagem amigável quando não há resultados.
- **Preparação para francês como próximo curso:** `isCorrectForLocale` leva em conta o idioma, preservando acentos distintivos em francês. Títulos principais do diagnóstico usam o idioma ativo. Plano específico em `PROXIMO_IDIOMA_FRANCES.md`.
- **Compatibilidade:** IDs de curso, unidade, lições e perguntas antigas preservados. Nenhuma dispensa ou conclusão automática adicionada ao progresso existente. Cache PWA versionado e atualizado para os novos módulos.
- **Produto para o aluno:** busca e níveis visíveis; dados de engenharia permanecem nos relatórios e não na jornada comum.

## Métricas verificáveis

| Indicador | v0.10.0 | v0.11.0 |
|---|---:|---:|
| Unidades com algum conteúdo | 87/87 | 87/87 |
| Lições com teoria | 131 | 131 |
| Atividades de prática | 906 | 906 |
| Unidades com provas independentes | 47/87 (54,0%) | **53/87 (60,9%)** |
| Unidades sem provas independentes | 40 | **34** |
| Novas questões de superteste independentes desta versão | — | **72** |
| Suítes automatizadas | 10 | **11** |

**Interpretação correta:** 100% de *cobertura estrutural* significa apenas que as 87 unidades planejadas possuem conteúdo inicial. Nem essa métrica nem 60,9% de avaliações independentes medem proficiência real C2 ou porcentagem de validação pedagógica.

## Verificações executadas

- **11/11 suítes** de Node.js passaram: conteúdo, progresso, diagnóstico, navegação, banco A1, independência das avaliações, busca, comparação sensível a diacríticos, vídeos e músicas.
- O servidor HTTP local retornou HTTP 200 para `index.html` e `independent-a1.js`.
- Tentativa de captura Chromium headless **não concluiu** (timeout). A UI ainda não foi validada visualmente no Android e iPhone; áudio/microfone, teclado virtual e YouTube também exigem validação real.
- Firebase Auth/Firestore continuam opcionais/experimentais. Não há garantia de operação pública segura sem testes de regras e sincronização.

## Prioridades seguintes

1. Bancos independentes para as 34 unidades restantes: 6 A1, 6 A2, 4 B1, 6 B2, 6 C1 e 6 C2.
2. Ampliar a profundidade de aulas avançadas, atualmente insuficiente para uma trajetória validada até C2.
3. Rúbricas e revisão de escrita e fala, sem confundir reconhecimento de palavras com pronúncia.
4. Validar interface e mídia em aparelhos reais; melhorar respostas com teclados abertos e navegação assistiva.
5. Auditoria de Firestore, backup e segurança antes de qualquer deploy.
6. Quando o inglês estiver consolidado, começar francês no mesmo motor, com conteúdo e progresso independentes.
