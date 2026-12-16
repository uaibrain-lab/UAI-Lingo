# UaiBrain Línguas — proposta de design da experiência final

**Versão de trabalho:** 0.10.0 | **Público prioritário:** estudante brasileiro de inglês usando Android, iPhone e desktop. A aplicação segue separada do UaiBrain principal, sem deploy.

## Objetivo

Uma experiência de aprendizagem simples e confiável: **entender → ouvir/ler → praticar → receber feedback → revisar**. O estudante não deve precisar conhecer detalhes de hospedagem, formatos JSON, ferramentas internas, quantidade de questões construídas nem andamento do roadmap.

## Hierarquia e navegação

**Navegação principal no computador:** Início · Aprender · Praticar · Conversas reais · Músicas · Idiomas · Meu progresso. Configurações ficam no rodapé da barra lateral. **No celular:** 5 destinos fixos: Início · Aprender · Praticar · Ouvir · Progresso. Músicas e Idiomas continuam acessíveis pelo site e não precisam competir com as cinco ações primárias da navegação móvel. A autoria só aparece quando ativada deliberadamente em Configurações.

**Tela Aprender:** escolher A1, A2, B1, B2, C1 ou C2 em cartões compactos, sem lista contínua de 87 unidades; depois abrir uma unidade e sua teoria. Mostrar o progresso do aluno, não números de desenvolvimento. O nível sugerido pelo teste deve estar visível. As unidades não concluídas podem manter teoria acessível. C1/C2 não são apresentados como certificação.

**Exercícios e provas:** progresso no cabeçalho, contador junto aos botões, controles Voltar/Próxima na faixa inferior, feedback legível e alvos de toque de pelo menos 44 px. Em celulares, considerar teclado virtual, área segura do iPhone, orientação e altura dinâmica da tela. Somente a prova permite alterar respostas antes do envio; na prática, rever uma resposta não deve alterar a pontuação.

**Conteúdo externo:** vídeos e músicas identificados como originários do YouTube; somente carregar o player após ação do usuário, com fallback para assistir no YouTube. Distinguir material próprio, reprodução externa e áudio sintetizado pelo dispositivo.

## Linguagem e microtextos

- Dizer **“Escolha sua etapa”**, e não “87 unidades cadastradas”.
- Dizer **“Revisar unidade”**, e não “banco independente validado”.
- Dizer **“Seu progresso foi salvo”**, e não “IndexedDB sincronizado”.
- Dizer **“Sem conta conectada”**, e não “Firebase não configurado”.
- Quando uma capacidade não é confiável, informar de maneira simples: “O reconhecimento verifica palavras, não sua pronúncia”.
- Na experiência comum, não exibir percentuais de conclusão do projeto, versão, dados de teste, JSON, documentação técnica nem custos de infraestrutura.

## Direção visual

Reutilizar a identidade do UaiBrain: **violeta sofisticado + azul profundo**, sem obrigar a identidade final do aplicativo principal. Usar fundo escuro por padrão e oferecer tema claro. Cartões de exercícios amplos, contraste alto, títulos curtos, estados claros de erro/acerto e animações discretas. Priorizar conforto de leitura em textos longos, ao contrário de telas excessivamente fragmentadas.

Tokens básicos já presentes em `styles.css`: `--bg`, `--surface`, `--surface-2`, `--border`, `--text`, `--muted`, `--purple`, `--green`, `--red`. Na v0.10, cartões de níveis e foco do teclado utilizam esses tokens. Evitar novas cores arbitrárias em componentes futuros.

## Funcionalidades de autoria e infraestrutura

O criador local existe para elaboração dos cursos, mas não é parte da rotina de estudo: desativado por padrão, acessível por **Configurações → Recursos para criar cursos → Sim**. Informações sobre código, importação, credenciais, segurança e produção pertencem aos arquivos `README.md`, `ROADMAP.md` e relatórios, não às telas do aluno. Isso é **organização visual**, não controle de acesso; publicar um painel administrativo exige autenticação e autorização no servidor.

## Planejamento de telas da próxima iteração

1. **Home adaptativa:** mostrar “retomar minha lição”, sugestão de revisão e uma ação de escuta real — sem três painéis concorrendo por atenção.
2. **Trilha A1–C2:** melhorar a representação de módulos e subcompetências, com filtros por nível e busca de tópicos.
3. **Teoria:** introduzir exemplos com áudio, resumos e exercícios de verificação de entendimento antes da prática longa.
4. **Escuta/Leitura:** modo de concentração, velocidade e repetição, transcrição apenas em treinos, fontes identificadas.
5. **Resultados:** explicar erros, sugerir uma lição de revisão; diferenciar pontos, acertos e domínio comprovado.
6. **Perfil/conta:** fluxo de login somente após segurança e sincronização serem homologadas.

## Critérios de aceitação de UI antes de lançamento

- Teste real no Chrome Android e Safari iOS, em pelo menos dois tamanhos de tela e orientação retrato/paisagem.
- Com teclado aberto, botão de verificar não fica inacessível nem encobre o campo de resposta.
- Barra de navegação não sobrepõe modais ou lições.
- Teste de leitor de tela e operação com teclado; contraste e foco visível; respeito ao movimento reduzido.
- O aluno comum não vê “estúdio”, “Firebase”, “banco de provas”, “JSON” ou percentuais de engenharia na navegação.
- Nenhuma tela afirma que o aluno atingiu C2 com base em quatro perguntas objetivas.

**Status:** diretriz de produto em implantação. Não é uma homologação de design mobile.

## Evolução v0.11.0 — busca temática e expansão controlada

A trilha agora oferece um campo de busca no início, com resultados cruzando níveis. Enquanto o aluno pesquisa, não precisa mudar A1–C2 manualmente. Ao limpar a busca, retorna à navegação por nível. Unidades correspondentes se expandem e mostram aulas relacionadas; a teoria continua acessível mesmo quando a prática está bloqueada.

Os indicadores de cobertura curricular, quantidade de bancos de prova, relatórios de testes e preparação do francês permanecem **fora** da experiência comum de estudo. O próximo idioma aparecerá na interface somente quando seu conteúdo tiver sido desenvolvido e validado.


## v0.14 — Portfólio voltado ao estudante

O estudante vê uma atividade autoral dentro da própria teoria, com campo de escrita, contador de palavras e checklist de autorrevisão por nível. O painel nunca exibe percentuais de construção do curso nem apresenta checklist como avaliação automática. Os dados de autorrevisão são privados no progresso do aluno e acompanham o backup.


## v0.15 — Escuta ajustável sem poluir a interface

Na prática com diálogos, dois botões compactos oferecem reprodução normal e lenta. O controle utiliza a síntese de voz disponível no dispositivo; não requer serviço pago. A transcrição permanece como apoio opcional apenas no treino. Em supertestes, continua oculta. O restante das informações técnicas (versão, contagem de unidades, cache, planejamento editorial) fica restrito aos relatórios, não às telas de estudo.


## v0.16 — Continuidade do produto educacional

Novas oficinas aparecem nas respectivas unidades sem criar navegação paralela, abas técnicas ou indicadores editoriais visíveis ao estudante. A prática mantém escuta normal/lenta, o botão de retorno e feedback por habilidade. Os novos supertestes não mostram transcrição durante a prova. A homologação visual em dispositivos físicos segue obrigatória antes de publicação.

## Nota de produto v0.18.0

Os marcos de desenvolvimento (porcentagem de unidades cobertas, número de suítes de testes, identificadores internos, sincronização e roadmap) permanecem somente nos relatórios e ferramentas de autoria. A jornada do estudante apresenta teoria, aulas, desafios, resultados e sugestões de revisão. O curso francês não deve aparecer como curso jogável enquanto não houver conteúdo revisado.
