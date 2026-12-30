# Relatório técnico — UaiBrain Línguas v0.14.0

**Escopo:** aprofundamento do inglês, portfólio de escrita e manutenção offline. Projeto separado do UaiBrain principal. Nenhuma publicação realizada.

## Implementação

### Oficinas de compreensão e produção

Criado `skill-labs.js` e integrado ao `data.js`, sem renomear lições existentes. Oito unidades ganharam uma lição contextualizada:

| Nível | Unidades | Temas |
|---|---|---|
| A1 | u20 | Orientações de trajeto e confirmação |
| A2 | u30 | E-mails para remarcar compromissos |
| B1 | u66, u68 | Debate respeitoso; fatos e inferências em notícias |
| B2 | u73, u74 | Argumentação com limites; estrutura de palestras |
| C1 | u78 | Ironia, significado literal e contexto |
| C2 | u85 | Síntese entre fontes e limites metodológicos |

Cada oficina inclui uma teoria contextualizada com três exemplos traduzidos, um texto de compreensão, diálogo narrável, questões interpretativas, digitação e exercício de fala (com alternativa do navegador). Total: **8 lições novas e 56 atividades de prática**.

Foram acrescentadas **32 questões de prova independentes** (quatro por oficina) com novos textos e diálogos, separadas dos estímulos da prática. As avaliações das demais lições permanecem inalteradas.

### Portfólio de escrita

Criado `writing-rubrics.js` com quatro verificações de autorrevisão por nível CEFR (A1–C2). O guia de teoria apresenta checklist, contador de palavras e salvamento do rascunho com as seleções. Os dados são locais e continuam compatíveis com backup e sincronização do campo `writing`. **A marcação é feita pelo aluno**: não existe pontuação ou correção linguística automática.

### Compatibilidade

Preservados IDs antigos, unidades, exames, curso, progresso local e editor de criação. Cache PWA atualizado para `uaibrain-linguas-v14a`, incluindo os módulos novos. O projeto continua estático e independente, sem API paga.

## Métricas verificadas

- 87 unidades e **139 lições**;
- **962 atividades** de prática;
- 87/87 unidades com conteúdo inicial e 87/87 com bancos independentes de provas;
- 34/87 unidades com ao menos duas lições (39,1%). Não usar essa proporção como taxa de aprendizado ou conclusão pedagógica;
- **Proficiência e profundidade curricular até C2: ainda não homologadas**.

## Testes automatizados

Dezesseis suítes (`tools/*smoke.mjs`) incluindo duas novas: `depth-writing-smoke.mjs` (32 questões, bancos independentes, gabaritos, rubricas e progresso) e `writing-rubric-ui-smoke.mjs` (salvar e restaurar um roteiro C2 pela interface). Testes antigos adaptados para verificar suas lições originais sem reprovar a expansão do curso; novas lições têm teste próprio.

**Pendentes:** validação visual em navegadores e aparelhos reais; áudio/microfone com permissões no celular; revisão editorial e pedagógica; segurança multiusuário e publicação.

## Roadmap seguinte

Ver `ROADMAP.md`. Prioridade: aprofundar mais unidades, leitura e escuta longa, avaliação de produções e homologação mobile. Francês é o próximo idioma, mas ainda não foi lançado.
