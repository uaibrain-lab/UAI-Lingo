# Relatório de avanço — UaiBrain Línguas v0.22.0

**Escopo:** desenvolvimento local a partir da v0.21.0, sem deploy ou alterações no UaiBrain principal.

## Entregas

1. Nova aba **Escrever**, disponível no menu lateral e barra inferior móvel, com **12 oficinas autorais**: duas por nível de A1 a C2. Inclui produção cotidiana, argumentação, mediação, análise retórica e síntese crítica.
2. Fluxo: orientação → primeira versão → reescrita → comparação → reflexão. Cada atividade contém roteiro com quatro etapas e quatro critérios de autorrevisão; os modelos são mostrados apenas se o aluno abrir a seção.
3. Primeira versão, revisão, checklist e reflexão guardados separadamente em chaves `composition:<id>:<parte>` dentro de `state.writing`. Passam pelo fluxo de sanitização e backup local sem alteração do esquema de armazenamento.
4. Indicadores **não avaliativos** de número de palavras, parágrafos aproximados e extensão recomendada, sem supostas notas automáticas de gramática/CEFR.
5. `writing-lab.js` novo, integração no `app.js`, estilos responsivos, atualização do cache PWA para v22a e novos testes `tools/writing-lab-smoke.mjs`.

## Indicadores

| Métrica | v0.21 | v0.22 |
|---|---:|---:|
| Unidades com material inicial | 87 | 87 |
| Lições com teoria | 192 | 192 |
| Atividades curriculares | 1.333 | 1.333 |
| Provas próprias por unidade | 87 | 87 |
| Cenários de conversação | 12 | 12 |
| Vídeos avaliativos | 11 | 11 |
| Oficinas adicionais de escrita | 0 | **12** |
| Suítes automatizadas | 23 | **24** |

**Percentual de cobertura estrutural:** 87/87 unidades (100%). **Percentual de conclusão pedagógica:** indeterminado, sem homologação externa. Não confundir as métricas.

## Verificações e limitações

- 24 testes Node de regressão e fluxo, incluindo simulação da interface do laboratório de escrita.
- Resposta HTTP 200 para `index.html`, `app.js`, `writing-lab.js`, `styles.css` e `sw.js`.
- `node --check` para scripts modificados; novo módulo presente no cache offline.
- O navegador Chromium deste ambiente não concluiu a captura visual. **Testes físicos em Android e iPhone permanecem pendentes**, incluindo foco de teclado, áreas seguras, PWA, áudio e microfone.
- Indicadores de estrutura do texto não são correção gramatical e checklists dependem da análise do estudante.
- Transcrições e conteúdo externo dependem de conexão quando usados. Nenhum vídeo, áudio ou letra protegida é copiado para o ZIP.
- A configuração Firebase incluída continua dependente de homologação antes de qualquer publicação.

## Próximas prioridades

1. Ampliar tarefas de escrita para todos os objetivos CEFR e calibrar rubricas com revisores qualificados.
2. Incluir mais diálogos espontâneos e escuta com diferentes sotaques usando fontes verificadas e permissões apropriadas.
3. Avaliar leitura e escuta em tarefas mais extensas e integrar resultados às recomendações pedagógicas.
4. Homologar a interface móvel, teclado e microfone em aparelhos reais, e validar acessibilidade.
5. Homologar Firebase Auth/Firestore e sincronização, sem custos pagos e sem deploy até autorização.
6. Somente depois consolidar o francês como próximo idioma; preservar a separação entre cursos.
