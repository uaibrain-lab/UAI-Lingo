# UaiBrain Línguas v0.21.0 — relatório de desenvolvimento

**Data:** 16/10/2026. **Situação:** implementação local; nenhum deploy; UaiBrain principal inalterado.

## Entregas

1. Três vídeos de fontes oficiais TED adicionados à videoteca para B2, C1 e C2. Links verificados para vídeo e transcrição no próprio TED; 12 perguntas autorais (4 por vídeo), com alternativas distintas e explicações por questão.
2. Introduzido `listening-guides.js` com roteiro em três etapas para TODOS os vídeos: hipótese prévia, coleta de evidências, síntese pós-escuta. Nas três novas palestras há roteiros específicos.
3. Campos de anotação persistidos em `state.writing`, salvos manualmente ou ao corrigir o teste/marcar como assistido, incluídos no backup JSON. Progresso anterior e identificadores de vídeo antigos não mudaram.
4. Resultado de compreensão agora preserva visualmente a alternativa marcada pelo aluno e realça a esperada, com explicação — evitando que todas as alternativas pareçam desmarcadas após a correção. Aplica-se também às seis músicas.
5. Atualizados `sw.js`, inicializador e testes de regressão para a nova versão. Consentimento de player e uso offline da interface foram preservados.

## Métricas

| Indicador | v0.20.0 | v0.21.0 |
|---|---:|---:|
| Unidades do currículo | 87 | 87 |
| Lições com teoria | 192 | 192 |
| Atividades práticas curriculares | 1.333 | 1.333 |
| Unidades com prova independente | 87 | 87 |
| Conversações guiadas | 12 | 12 |
| Vídeos curados com perguntas | 8 | **11** |
| Questões de compreensão em vídeo | 24 | **36** |
| Canções com perguntas | 6 | 6 |
| Suítes automatizadas | 22 | **23** |

**Observação:** 100% da cobertura estrutural mínima das unidades continua alcançada. Nenhuma porcentagem de conclusão pedagógica ou proficiência C2 pode ser afirmada a partir dessa métrica.

## Validações

- Novos vídeos verificados contra fontes oficiais TED/YouTube e URLs de transcrições. Questões validadas estruturalmente com gabarito completo, alternativas distintas e posição de resposta não fixa.
- Suíte própria verifica roteiro, persistência, avaliação, revisão visual, proteção de links e cache offline.
- Suítes antigas continuam disponíveis na pasta `tools`.
- Servidor local HTTP, importações JavaScript e integridade ZIP verificados.
- **Pendente:** visual em navegador real e gravação/microfone em aparelhos Android/iPhone, presença de legendas em cada região, estabilidade futura dos vídeos, auditoria pedagógica por professor.

## Próximas prioridades

1. Expandir escuta além de palestras: diálogos espontâneos, sotaques diferentes, fala rápida, regionalismos e transcrições licenciadas.
2. Avaliação humana ou mecanismos de feedback de escrita e fala com rubricas calibradas; não apresentar correção heurística como certificação.
3. Produção longa e independente B2–C2 e revisão de distratores/teoria.
4. Testes reais de responsividade, teclado, player, permissão de microfone e armazenamento em dispositivos móveis.
5. Homologar Firebase Spark e proteção de dados antes da integração com UaiBrain. Francês permanece o segundo curso, não iniciado.
