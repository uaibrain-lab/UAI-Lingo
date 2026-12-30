# Relatório técnico — UaiBrain Línguas 0.8.0

**Escopo:** aprofundamento do inglês e correções de experiência do aluno, preservando o site standalone. Nenhuma mudança no UaiBrain principal ou deploy.

## Entregas

- Adicionadas oito lições B1–C2 distribuídas entre oito unidades: u65, u69, u70, u75, u76, u79, u84, u87.
- Total atualizado: **87 unidades**, **131 lições**, **906 atividades**. Mudança desde v0.7.0: +8 lições, +56 atividades.
- Cada lição adicional inclui teoria com três exemplos, atividades de interpretação, diálogo, escrita e prática oral; provas correspondentes com textos e conversas diferentes dos usados na aula.
- Implementada entrada com autoavaliação CEFR A1–C2, seguida de um único diagnóstico com **nove itens distribuídos por três faixas próximas**, permitindo iniciar na unidade recomendada sem contar unidades anteriores como concluídas.
- Adicionados botões de retorno em avaliações (respostas editáveis) e revisão de questões já corrigidas em sessões (sem modificar pontuação).
- Contador e ação seguinte fixos na área visível; barra superior com progresso.
- Corrigido progresso herdado: novas aulas não são marcadas como dominadas por dispensas antigas, mas o acesso de quem recebeu dispensa permanece.

## Indicadores e limitações

| Métrica | Resultado |
|---|---|
| Cobertura do roteiro curricular | 87/87 = **100% estrutural** |
| Lições com teoria e exercícios | 131 |
| Atividades internas | 906 |
| Unidades que ganharam uma segunda aula nesta etapa | 8/87 = **9,2% das unidades** |
| Conclusão pedagógica validada A1–C2 | **Não mensurada; ainda pendente** |

A cobertura estrutural não demonstra fluência, domínio de pronúncia ou suficiência de C2. O teste rápido fornece apenas um ponto de partida provisório e não é exame de proficiência.

## Verificações

- Oito testes automatizados executados por Node.js e aprovados (veja `tools/`).
- Syntax check dos módulos JS aprovado; arquivos servidos por HTTP local.
- **Pendente:** verificação visual em aparelho real. Tentativa de screenshot com Chromium headless bloqueou/expirou. Sem testes físicos de microfone e reprodução de mídia em Android/iOS. Não apresentar essa versão como homologada para produção.
- Nenhum deploy realizado, Firebase não alterado.

## Próximos passos

1. QA real de celular e acessibilidade, corrigindo sobreposição por teclado e barras de navegação.
2. Avaliações verdadeiramente inéditas para todas as 87 unidades, com rubricas separadas por competência.
3. Aprofundar as 79 unidades restantes sem segunda aula nova nesta etapa e validar o conteúdo C1–C2.
4. Melhorar áudio natural, fala e escrita com critérios verificáveis dentro da política de custo zero.
