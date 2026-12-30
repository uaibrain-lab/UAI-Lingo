# UaiBrain Línguas v0.31.0 — Acervo aberto, direitos e atividades autênticas

Data: 17/10/2026. Sem deploy. Foco prioritário: inglês. Francês A1–C2 preservado.

## Entrega realizada

- Nova área **Acervo livre** no curso de inglês, carregada sob demanda e acessível pela navegação desktop e atalho da página inicial.
- **13 recursos**: cinco excertos curtos de clássicos literários, três audiolivros com páginas de direitos LibriVox, três filmes históricos mudos da Library of Congress e duas gravações musicais com indicação de domínio público no Wikimedia Commons.
- **10 questões novas** de interpretação (2 por livro), independentes dos exercícios curriculares; correção objetiva com explicações. As perguntas não criam XP, certificado nem dispensa de lições.
- Nas leituras, reprodução sintética em `en-US` normal/lenta pelo navegador; funciona se houver voz disponível e pode exigir recursos do sistema. Não substitui áudio humano.
- Roteiros autorais para as 13 obras, anotações por recurso, marcação de material consultado e backup no estado atual.
- Nenhum arquivo de música, vídeo ou audiolivro externo foi copiado, distribuído, embutido ou pré-carregado; a interface abre as páginas originais em nova guia com `noopener noreferrer`.
- Sem custo de API, sem dependências extras de execução, metadados acessíveis offline, conteúdo externo depende de internet.
- `ACERVO_LIVRE_DIREITOS_V31.md`: inventário item a item, política de licença e casos de exclusão.

## Segurança jurídica editorial

- **Não** aceitar a ausência de reclamação de direitos como prova de domínio público.
- Diferenciar direito do livro original de direitos de tradução, edição, gravador, intérprete, trilha e imagem.
- Project Gutenberg declara domínio público nos EUA para os textos citados. Os autores originais selecionados faleceram há mais de 70 anos, mas devem ser conferidos os detalhes da edição/território antes de reproduções integrais.
- LibriVox declara gravações em domínio público nos EUA, com ressalva sobre legislação de outros países.
- A coleção histórica específica da Library of Congress inclui declaração explícita de domínio público; não generalizar para a National Screening Room inteira.
- O audiobook Gutenberg nº 9551 **não foi incluído**, pois a ficha declara copyright, mesmo que o romance original esteja em domínio público. Em substituição foi linkada a versão do LibriVox.
- Os dois itens musicais têm documentação de composição/performance de domínio público nos EUA; não se fez espelhamento local.
- Níveis editoriais sugeridos não equivalem a CEFR aferido.

## Compatibilidade e limites

- Inglês preservado: 87 unidades, 192 lições, 1.333 exercícios curriculares, projetos finais e provas existentes.
- Francês preservado: 31 unidades, 93 lições, 651 exercícios, curso complementar A1–C2.
- Novos itens complementares **não** alteram o progresso/IDs existentes nem os supertestes.
- Primeiros filmes históricos são mudos. Destinam-se a descrição e inferência visual, não avaliação de listening. Para isso seguem prioritários audiolivros, conversas e palestras.
- A maioria dos textos clássicos escolhidos é avançada, portanto o acervo **não** preenche sozinho lacunas A1 ou de fala espontânea.
- Links externos sujeitos a disponibilidade e eventuais mudanças de licença.

## Validação

- **37/37 suítes automatizadas Node aprovadas**, incluindo `tools/open-archive-smoke.mjs`.
- **Chromium DOM a 390 px aprovado**, incluindo catálogo, filtro, correção, caderno, retomada, recomeço, filme mudo e segurança dos links (`tools/e2e-open-archive-dom.py`).
- Sintaxe de `app.js` e `public-domain-library.js` aprovada.
- **44 entradas de pré-cache sem arquivos faltantes.** Service Worker sem ativação forçada.
- Servidor HTTP local: sete recursos HTTP 200 e URL inexistente 404.
- Não houve teste integrado de CSP + IndexedDB + Service Worker em Chromium acessando HTTPS/HTTP real; teste físico de microfone, iOS/Android e homologação jurídica/pedagógica continuam pendentes.

## Próximos marcos recomendados

1. Adquirir/produzir gravações de **conversação espontânea autorizada** com transcrições e licenças por item, priorizando B2–C2; as gravações humanas não se confundem com TTS.
2. Expandir obras livres para artigos históricos/didáticos com direitos precisos, respeitando a jurisdição brasileira e o direito editorial.
3. Ter filmes/documentários **falados** com cadeia de direitos clara, material de legendas autorizado e compreensão auditiva com perguntas rastreáveis.
4. Revisão especializada de transcrições, critérios de proficiência e correções; validação com estudantes; teste físico e homologação de hospedagem.

**Conclusão**: biblioteca complementar real e útil, sem confundir links disponíveis com licenças de reprodução e sem alegar conclusão pedagógica C2.
