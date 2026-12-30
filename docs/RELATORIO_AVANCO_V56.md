# v0.56.0 — calendário de estudo e primeira etapa do roadmap FreeLingo

## Avanços integrados
- Meu plano na home: meta de nível, 4/8/12/16 semanas, 3/5/7 dias, 15–60 minutos. O algoritmo redistribui pendências em ordem, reserva tempo estimado para revisão e informa explicitamente quando o prazo não comporta tudo.
- A agenda respeita o diagnóstico inicial, a conclusão real e os bloqueios atuais; cada lição elegível abre a teoria existente. Preferências separadas por curso em settings.studyPlans, persistidas localmente e incluídas no JSON de backup. Não altera regras ou documentos Firestore.
- A fila de revisão passa a usar vencimento e ordenar pela data vencida. Lapsos não são apagados; erros ainda não corrigidos são contados por idioma. Treino rápido voluntário continua disponível.
- Service Worker versionado e dois módulos novos pré-cacheados. Sem novos serviços, custos, credenciais ou conteúdo curricular. Nenhum deploy.
- Roadmap completo de IA no navegador e demais funcionalidades inspiradas no FreeLingo, em implementação autoral.

## Evidências
- `npm run test:study-plan`: 2/2 (motor e fluxo de handlers/renderização DOM mínimo). Criação, capacidade, datas, prazo expirado, conclusão, preservação de IDs, backup, isolamento EN/FR, abertura de lição e fila de revisão.
- `python tools/run-smokes-v37.py`: 61/61 suítes Node. Atualizadas expectativas de versão do cache sem remover outras verificações.
- `node --check app.js` e `git diff --check`: aprovados.
- Não foi possível executar Chromium real: a instalação local não contém o executável do browser. Testes de interface acima usam DOM mínimo, não são homologação visual, HTTP/PWA/IndexedDB nem Firebase real.
- O tutor LLM, reconhecimento Whisper, voz Kokoro e FSRS ainda não foram implementados. Próxima prioridade: spike de inferência real WebGPU e medição do primeiro carregamento em hardware compatível.

Nenhuma alegação de proficiência certificada, revisão docente, validação física ou lançamento. Pendências v0.55 continuam válidas.
