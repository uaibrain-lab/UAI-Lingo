# UaiBrain Línguas v0.34.0 — entrega técnica

**Data:** 17/10/2026 | **Escopo:** aprofundar inglês e revisão da escuta | **Deploy:** nenhum | **Custo operacional previsto:** R$0 dentro do uso gratuito e sem inferência paga.

## O que mudou

1. Cinco materiais didáticos de áudio C1 do British Council com URLs e transcrições oficiais; 20 questões autorais com quatro alternativas, gabaritos e explicações, e três tarefas pré/durante/pós-escuta por material. São recursos externos por link, sem cópia dos direitos de terceiros. Arquivo de referência: `FONTES_C1_V34.md`.
2. Acervo de **32 recursos**: cinco leituras curtas, três audiolivros externos, três filmes históricos mudos, duas gravações musicais externas e 19 atividades com fala humana (seis NASA, oito cotidianas prévias, cinco C1). Total de **76 questões objetivas de escuta** e dez de interpretação literária. Não confundir a classificação do material com sotaque individual.
3. Revisão dirigida: depois da correção, o aluno pode refazer somente os itens em que errou; acertos prévios não são computados indevidamente como novos acertos. O resumo mostra a quantidade **efetivamente revisada**. Também existe retentativa completa.
4. Histórico local de até 12 tentativas por atividade, preservando os resultados das versões anteriores no primeiro retorno/revisão. Armazenamento em `state.writing` e backup padrão, sem pontuação CEFR, XP ou alteração da repetição espaçada do curso.
5. Três campos opcionais em inglês para análise crítica de escutas C1: tese, evidências/limitações e transferência/contra-argumento. O botão **Exportar atividade (.md)** gera um portfólio textual para revisão humana. Não há avaliação automática de gramática, argumentação ou oralidade.
6. Ajustes móveis de revisão e foco, captura de campos ao voltar/abrir outra aba do site e cache de versão `uaibrain-linguas-v34a-critical-listening`, sem `skipWaiting` nem `clients.claim`.

## Continuidade e compatibilidade

- Curso inglês: **87 unidades / 192 lições / 1.333 exercícios curriculares**.
- Curso francês: **31 unidades / 93 lições / 651 exercícios**; todos os pacotes permanecem no repositório e não houve alteração de suas perguntas ou IDs.
- Não foram adicionados endpoints, cobranças, modelos de IA em nuvem, serviços externos ou permissões de microfone.
- Arquivos principais alterados: `everyday-listening.js`, `app.js`, `styles.css`, `sw.js`, `package.json`, testes, documentação. Novo módulo `listening-review.js` e nova suíte `tools/listening-review-smoke.mjs`.

## Evidência e limites

**40/40 suítes Node aprovadas** (`python tools/run-smokes-v34.py`), **94 arquivos JavaScript/MJS com sintaxe válida**, **47/47 recursos de pré-cache presentes**, **13/13 arquivos JSON/manifesto com SHA-256 idêntico à v0.33.0** e verificação determinística dos pacotes sem diferenças. **Oito fluxos DOM Chromium aprovados**, incluindo acervo a 390px, revisão parcial, exportação de `.md`, inglês/francês/espanhol, projetos finais, escrita, fala e leitura. O navegador usa módulos Blob em memória; não valida o conjunto CSP + HTTP + Service Worker + IndexedDB + Firebase. A entrega HTTP local respondeu 200 para `/`, `app.js`, `sw.js`, `everyday-listening.js` e `listening-review.js`, e 404 para caminho ausente. Uma tentativa de Chromium real para `http://127.0.0.1:8047/` foi **bloqueada** (`net::ERR_BLOCKED_BY_ADMINISTRATOR`), embora o servidor local pudesse responder fora do navegador. Não houve teste físico em Android/iOS nem certificação/revisão profissional de proficiência.

**Permanecem necessários:** teste integrado HTTPS, acessibilidade assistiva, escuta com fala espontânea C1/C2 e vozes de proveniência confirmada, minutagem revisada, avaliação humana de produção e verificação de disponibilidade/reprodução de cada áudio na origem.

**Sem deploy**, sem modificação do UaiBrain principal e sem material protegido de terceiros redistribuído.
