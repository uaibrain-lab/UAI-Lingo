# UaiBrain Línguas v0.33.0 — Escuta cotidiana e diversidade de fontes

## Entrega implementada

- Oito novas atividades de áudio/vídeo externos com transcrição acessível na origem: duas VOA (A1), três ABC Education (A2/B1/B2) e três British Council (A2/B1/B2).
- 32 questões autorais com quatro alternativas, gabaritos e explicações, oito acertos por posição de resposta; três atividades de estudo por item e diário de escuta com hipótese, evidências e síntese.
- Acervo passa de **19 para 27 materiais**, com 14 atividades de fala humana (6 NASA anteriores + 8 novas), 56 questões de escuta e 10 questões de literatura.
- Filtro pela **origem do material**, cuidadosamente distinto de 'sotaque do falante'. O título da aba mudou para **Acervo e escuta**, para não sugerir incorretamente que links para vídeos com copyright pertencem ao domínio público.
- Validador com lista estrita de domínios HTTPS, sem incorporação/download das mídias; referências de direitos específicas por instituição.
- Novo módulo `everyday-listening.js` carregado sob demanda através de `public-domain-library.js` e incluído no pré-cache PWA.
- Todos os módulos curriculares, 87 unidades / 192 lições de inglês e 31 unidades / 93 lições de francês, e progresso histórico preservados.

## Testes realizados

- **39/39 suítes Node aprovadas**, incluindo a nova `tools/everyday-listening-smoke.mjs`.
- **Chromium DOM** (`tools/e2e-open-archive-dom.py`): acervo de 27 recursos, filtros, seleção ABC, quatro questões, recuperação de notas, exercícios da NASA, layout de 390 px aprovado.
- Sintaxe JS, integridade do cache e acesso HTTP via `curl` conferidos separadamente.
- **Bloqueio do Chromium por administrador em localhost**: teste real conjunto navegador + HTTP + CSP + IndexedDB + SW **não aprovado/não concluído**, apesar de o servidor responder HTTP 200 ao cliente de terminal.
- Não executamos gravação/reprodução completa em celulares reais, nem avaliação pedagógica humana, nem redistribuição de mídia.

## Direito autoral

O app guarda somente ligações, metadados e atividades originais. Gravações, imagens, transcrições e exercícios dos fornecedores permanecem hospedados e protegidos conforme seus próprios termos. Consultar `FONTES_COTIDIANAS_V33.md` antes de republicar o aplicativo e antes de permitir que usuários importem URLs externas.

## Próximas lacunas

1. Escuta com fontes multilíngues de **C1–C2** e maior amplitude de sotaques (sem afirmar origem de voz não verificada).
2. Transcrição e minutagem verificadas para cada trecho, e teste real de reprodução móvel e acessibilidade.
3. Revisão pedagógica/linguística humana e pilotagem com estudantes.
4. E2E HTTPS integrado com Firestore/CSP/Service Worker e validação de versões de cache.

**Sem deploy; sem serviços pagos; UaiBrain principal não modificado.**
