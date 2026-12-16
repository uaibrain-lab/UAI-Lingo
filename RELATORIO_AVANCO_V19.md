# Relatório de desenvolvimento — v0.19.0

## Entrega verificada

- Código derivado da base v0.18.0, sem alterar IDs antigos ou as 87 unidades / 192 lições / 1.333 atividades anteriores.
- Criado `conversation-practice.js` com 12 oficinas de conversação contextualizadas, duas por nível A1–C2, 36 turnos de resposta, exemplos e dicas.
- Nova aba **Conversar** no menu desktop e mobile, com filtro por nível, áudio sintetizado, digitação ou reconhecimento de voz opcional, indicador de progresso, navegação anterior/próxima, revisão e retomada.
- Respostas individuais persistidas em `state.writing`/IndexedDB (ou fallback localStorage). A exportação JSON existente inclui as respostas. Não é uma sincronização remota.
- Feedback de pistas lexicais e exemplos de formulação, sem considerar a conversa uma prova de pronúncia ou proficiência.
- Novos estilos responsivos e cache PWA atualizado para o novo módulo.

## Métricas

| Métrica | Valor |
|---|---:|
| Unidades com conteúdo inicial | 87/87 (100% estrutural) |
| Unidades com banco independente de prova | 87/87 (100% estrutural) |
| Unidades com ≥2 lições | 87/87 (100% estrutural) |
| Lições de inglês | 192 (inalterado) |
| Atividades de prática anteriores | 1.333 (inalterado) |
| Cenários adicionais de conversação | 12 |
| Turnos livres adicionais | 36 |
| Cobertura dos cenários por nível | A1–C2, 2 por nível |
| Domínio pedagógico/certificação C2 | Não mensurável/pendente |

## Validação e limitações

- **21 suítes distintas de testes automatizados aprovadas** (20 legadas e uma nova); a suíte de conversa cobre estrutura de dados, filtros, fluxo de respostas, revisão, salvamento, retomada, ditado simulado, ausência de XP fictício e cache.
- Teste visual do Chromium headless bloqueado/sem conclusão no ambiente. Testes físicos do microfone, reprodução das vozes e layout em celulares reais não realizados.
- A narração é sintética; o reconhecimento de voz é de terceiros no navegador e pode usar rede. A detecção de expressões não analisa pronúncia, semântica completa ou gramática.
- Conteúdos de cursos permanecem gratuitos sem API de inferência paga; online é exigido para mídias do YouTube e, conforme navegador, para ditado.
- Nenhum deploy, nenhuma modificação no UaiBrain principal e nenhuma antecipação do francês.

## Próximas etapas

1. Recrutar revisores para auditoria linguística e testes de percurso nos seis níveis.
2. Validar interface e voz em Android/iPhone; corrigir problemas de teclado, permissão e áreas seguras.
3. Ampliar os diálogos para percursos ramificados, escuta humana licenciada e feedback mais rico (sem alegar análise que o código não faz).
4. Aprofundar textos, escrita e avaliações reais de B2–C2.
5. Homologar regras Firestore, sincronização, privacidade e cotas Spark antes de publicar/integrar.
6. Francês será o segundo curso quando o inglês estiver consolidado.
