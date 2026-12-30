# v0.58.0 — Tutor IA local experimental

## Entregue
- Menu Tutor IA responsivo, acessível antes de concluir onboarding; atalho diretamente na teoria da lição.
- Três modos: explicar dúvida em português com exemplos, conversar no idioma estudado, corrigir texto sem pontuação fictícia. Contexto limitado ao idioma, nível, tema e últimos turnos; nenhuma informação de conta, XP ou progresso enviada ao modelo. Transcrição em memória, descartada ao sair, trocar conta/curso ou limpar; não sincroniza nem integra backup. Saída tratada como texto.
- WebLLM 0.2.79 executado em Web Worker com Qwen2.5 0.5B Instruct q4f32_1 em WebGPU (contexto limitado a 2048, resposta até 256 tokens). A primeira ativação faz download automático estimado em 310 MB, verificando WebGPU e integridade SHA-256 do JS e WASM. Modelo com revisão imutável; pesos não redistribuídos no repositório/hosting. CacheStorage para os artefatos, reutilizável se não removido pelo navegador. Cancelamento termina o worker; liberação de espaço remove somente as entradas do tutor.
- Não existe endpoint de geração, servidor, dependência de conta de IA, função Firebase, chave do mantenedor ou cobrança por token. Os distribuidores públicos podem limitar ou alterar acesso; não se promete disponibilidade ilimitada. Se indisponível, as atividades tradicionais funcionam.
- CSP permite a importação blob do JS previamente verificado e compilação WASM (`wasm-unsafe-eval`, não `unsafe-eval` JS); conexões para as origens dos artefatos públicos. Não se ampliaram permissões de microfone/câmera/geolocalização.

## Dependências e procedência
- WebLLM, Apache-2.0: https://github.com/mlc-ai/web-llm/tree/v0.2.79
- Qwen2.5-0.5B-Instruct, Apache-2.0: https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct
- Quantização pública fixada: https://huggingface.co/mlc-ai/Qwen2.5-0.5B-Instruct-q4f32_1-MLC/tree/8e6ec5f417c7d0e1414703ef619b8a24686e3ab0
- Biblioteca de modelo compilada por MLC: repositório https://github.com/mlc-ai/binary-mlc-llm-libs, revisão b8abdcc3cf23f1ad9ad72c865377d246961ffdc4, versão v0_2_48. Hashes executáveis em tutor-assets.js, aferidos nos artefatos efetivamente baixados. Pesos estão fixados por revisão; não há verificação SHA-256 individual de cada shard nesta versão.

## Validação
- `npm run test:tutor`: contratos do controlador, histórico limitado, contexto por conta/curso, interrupção, erros, incompatibilidade, verificação criptográfica e limpeza seletiva do cache.
- `npm run test:smokes`: 64/64.
- `npm run check:packs`: 13 artefatos verificados, sem mudanças.
- Chromium em viewport móvel: interface carregada corretamente, WebGPU por software detectado; runtime, biblioteca e pesos reais carregados e modelo inicializado. Navegador do ambiente restrito não podia acessar diretamente o CDN; os mesmos arquivos públicos foram baixados via HTTPS e entregues como fixtures de transporte no teste, sem mock de motor inferencial. Não é validação do CDN no dispositivo do usuário.
- **Inferência real aprovada:** com o motor acima, enviamos “Como digo bom dia em inglês? Responda em uma frase.” e o Qwen retornou “Good day, how are you?”. A resposta foi efetivamente gerada no navegador com os pesos quantizados, não simulada. **Qualidade pedagógica parcial:** a tradução direta esperada era “Good morning”; o modelo acrescentou outra pergunta. O pequeno modelo ainda não deve ser usado como árbitro de gabarito; aprimorar contexto/qualidade e avaliar modelos melhores.

## Pendências
- Medir qualidade, velocidade, memória, bateria e compatibilidade em dispositivos reais, em particular Android/Windows e Safari; melhorar seleção de modelos conforme testes. Modelo de 0,5B pode gerar respostas incorretas, portanto tutor experimental e não avaliação oficial.
- Provar ciclo completo de uso offline após fechar/reabrir (o teste reproduzível inclui desconectar após inicialização; execução original usou transporte de arquivos locais e rede externa inacessível), validar CSP/CORS em hospedagem de produção e recuperação de cache desalojado; pré-checagem de espaço e fallback CPU útil. Acrescentar provedores pessoais opt-in, fala, memória editável e aprofundamento pedagógico. Firebase de produção continua independente e não configurado; nenhum deploy.
