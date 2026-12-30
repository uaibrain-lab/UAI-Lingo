# UaiBrain Línguas v0.53.0 — consistência contextual do francês

**Base:** v0.52.0. **Escopo:** melhoria editorial de enunciados, explicações e nuances gramaticais, sem deploy e sem alterações na infraestrutura.

## Implementação

- Treze perguntas de escolha foram recontextualizadas para reduzir leituras com múltiplas respostas linguisticamente defensáveis. Os respectivos `prompt` e `tip` receberam explicações sobre contexto e modo/tempo/valor discursivo. Não houve troca de respostas ou alternativas.
- Três trechos de teoria de lição foram ampliados com ressalvas sobre usos alternativos pertinentes; todos os exemplos são autorais.
- Novo teste automatizado `tools/french-ambiguity-smoke.mjs` protege os treze gabaritos, os enunciados, os contrastes teóricos, os IDs curriculares e o cache.
- Matriz documental das 186 questões de múltipla escolha para futura revisão por docentes, sem simular homologação.
- Curso principal francês preservado: **31 unidades, 93 lições, 651 exercícios**. Oficinas: 76 de gramática e 13 de léxico/cultura. Inglês preservado.
- Pacotes dos níveis franceses afetados reconstruídos deterministicamente, manifesto atualizado e cache offline v530-context. Nenhuma migração de progresso necessária; dados antigos permanecem vinculados aos mesmos IDs.

## Qualidade/validação

- **56/56 suítes Node** aprovadas.
- Chromium DOM: **18/18** disposições de contexto/pergunta/respostas, **6 avaliações francesas**, **22 verificações de teclado** e navegação móvel entre gramática/lições, todos aprovados.
- Construção determinística `node tools/build-course-packs.mjs --check` sem diferenças.
- Comparação com o ZIP v0.52.0: **13 mudanças exclusivamente em prompt/tip**, 3 ampliações exclusivas de `theory.rule`, mesmo conjunto de IDs, mesmas respostas e alternativas. Nove arquivos de conteúdo/infraestrutura críticos comparados byte a byte permanecem idênticos.

## Progresso histórico do francês

- Global histórico: **86%**. Currículo e metas editoriais anteriores continuam completos quantitativamente; validação integrada em 60% e revisão humana em 0%. A porcentagem NÃO expressa qualidade linguística certificada.
- A matriz curricular mantém **93/93 lições com reforço temático**, sendo 80 associações gramaticais pertinentes e 13 culturais/lexicais.
- Os 13 ajustes melhoram clareza sem aumentar artificialmente os percentuais.

## Restrições e próximas prioridades

- Não há parecer de professor(a), e heurísticas não detectam todas as ambiguidades semânticas. A matriz de 186 itens é um roteiro pendente de revisão, não certificação.
- Testes Chromium executados com módulos mockados: não homologam HTTPS, SW, IndexedDB, Firebase ou contas reais.
- Firebase segue independente do UaiBrain principal e não foi publicado; não há dependências pagas novas.
- Próxima entrega recomendada: auditoria especializada das alternativas restantes e homologação de sincronização multi-dispositivo no Firebase Emulator.

## Comandos de teste

```bash
node tools/build-course-packs.mjs --check
node tools/french-ambiguity-smoke.mjs
node tools/french-quality-audit-smoke.mjs
python tools/run-smokes-v37.py
python tools/e2e-context-first-dom.py
python tools/e2e-french-pathway-dom.py
python tools/e2e-french-bilans-dom.py
python tools/e2e-keyboard-dom.py
```

**Não houve deploy.**
