# UaiBrain Línguas v0.47.0 — Confiabilidade do progresso e sincronização independente

**Estado:** implementação local, sem deploy e sem Firebase real configurado. Base: v0.46.0.

## Alterações efetivas

1. **Histórico de revisões sem truncamento silencioso:** antes, `trimReviewsForCloud` selecionava uma parte do histórico para caber em 260 KB; agora `completeReviewsForCloud` garante a inclusão de tudo dentro do orçamento ou interrompe o envio com erro explícito. Nada é descartado do histórico local.
2. **Preservação por competência entre dispositivos:** os detalhes objetivos por questão (`type`, `correct`) de cada sessão são transmitidos nos blocos de histórico e na janela recente de 180 sessões. Antes eram omitidos, impedindo recompor estatísticas de compreensão auditiva/escrita/leitura num segundo dispositivo.
3. **Mesclagem conservadora:** se duas cópias de uma mesma sessão tiverem detalhamento diferente, a que dispõe de `details` válidos não perde a informação ao mesclar. Sem aumentar XP nem duplicar sessão.
4. **Proteção contra restauração cruzada:** backup com `ownerUid` incompatível com a conta autenticada ou já vinculada ao dispositivo é rejeitado antes de substituir o estado. Para migrar de conta, primeiro exportar backup e seguir fluxo separado de redefinição, sem transferir inadvertidamente dados de outro UID.
5. **Sincronização com persistência antes e depois:** espera fila de gravações locais antes do download remoto, salva localmente o resultado da mesclagem antes do envio e aguarda o salvamento posterior. `push()` ocupada lança erro, sem sinalizar falsa conclusão.
6. **Pré-validação sem consumir leituras remotas:** verifica localmente a cobertura do payload antes de abrir documentos no Firestore; erros de tamanho ou dados incompatíveis são explícitos. Anotações acima do limite e sessões incompatíveis não são omitidas silenciosamente.
7. **Visibilidade ao estudante:** Configurações mostra contagens locais de sessões, revisões e textos, claramente diferenciadas do estado remoto.
8. **Mantidos:** todos os módulos franceses (escuta 24/24, gramática 47/47, oficinas 24+24, seis avaliações A1–C2), cursos inglês e francês, offline-first e navegação por teclado. Sem mídia protegida redistribuída.

## Porcentagens de desenvolvimento do francês, mostradas apenas na conversa

Índice histórico **86%** (inalterado; a meta editorial de escuta já tinha atingido 24/24 na v0.46.0). Fórmula histórica: currículo base 30% (100%), produção 20% (100%), escuta 20% (100%), fonética 10% (100%), técnica 10% (60%), avaliação humana 10% (0%).

- Currículo base A1–C2: 100% estrutural, 651 exercícios curriculares (menos que os 1.333 do inglês).
- Conversação e escrita: 100% das 48 oficinas previstas.
- Mídia: 100% da meta de 24 recursos, mas vários dependem de conexões externas e atividades avançadas são autorais sobre gravações B2.
- Fonética: 100% das 24 oficinas previstas; sem verificação acústica.
- Gramática aplicada: 100% da meta original, 47 oficinas (métrica complementar).
- Avaliações integradoras: 100% da estrutura (6 níveis), sem certificação de proficiência (métrica complementar).
- Testes integrados: 60% pela convenção editorial antiga. E2E HTTP/HTTPS+SW+IndexedDB+Firebase não homologado.
- Revisão especializada por professores: 0%. Ainda não foi feita.

**Não se deve interpretar esse 86% como equivalência pedagógica certificada com o inglês.** Nenhum conteúdo novo foi criado nesta versão; ela se concentra em confiabilidade dos dados, porque uma migração com perda de desempenho seria inaceitável.

## Testes desta entrega

- 50/50 suítes Node aprovadas, incluindo nova `sync-integrity-smoke.mjs`.
- Chromium DOM simulado (390 px) aprovado: segurança de restauração A/B na UI, escuta francesa (24 recursos), seis avaliações, 47 gramáticas, 24+24 oficinas, 22 verificações de teclado, 18 ordens conteúdo-pergunta-resposta.
- 14/14 arquivos em `content/` **byte a byte idênticos** à versão anterior, incluindo currículos e manifestos.
- Teste de servidor HTTP real com Chromium: **não executável neste ambiente**, navegador retorna `ERR_BLOCKED_BY_ADMINISTRATOR` para localhost. O script reproduzível `tools/e2e-sync-backup-real.py` está incluído para execução em máquina liberada; não é considerado aprovado.
- Firestore Emulator/Authentication e sincronização real entre dois navegadores com UID A/B: **não executados**. Não há Firebase CLI instalado nesta sessão nem credenciais de projeto, e não foi realizado deploy.

## Alertas e próximos passos

- Contas Firebase continuam **não operacionais** até configurar um projeto próprio e autorizar Google/e-mail/senha no Console, executar emuladores, homologar Firestore e autorizar eventual publicação.
- Bloquear sincronização quando ultrapassa limite de 260 KB de revisões evita perda silenciosa, mas **não resolve o limite de escalabilidade**: futura migração versionada para shards de reviews deverá preservar IDs/histórico e passar por emulator tests.
- Os metadados de sessão copiados para Firestore incluem apenas tipo/acerto e não incluem respostas pessoais livres. Áudio de microfone e cursos personalizados não são sincronizados.
- O plano Spark possui cotas finitas. Testes de segurança e de escala ainda devem verificar limites e colisões.
- Próximas etapas: validar Firebase Emulator em duas contas, fazer E2E real de backup/restauração em HTTP(S), testes físicos, revisão linguística humana dos materiais C1/C2 e expandir profundidade curricular com materiais legais de áudio/vídeo.

**Rollback:** manter o ZIP v0.46.0 como cópia local. Os dados persistidos permanecem em `schemaVersion:1` e os identificadores de conteúdo não foram alterados. Antes de qualquer teste de migração, exportar o backup JSON e verificar leitura completa do arquivo.
