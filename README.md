# Fale Fácil

Aplicativo gratuito e de código aberto para aprender idiomas, que funciona sem internet. Antes se chamava UAI-Lingo (e, nas primeiras versões, UaiBrain Línguas); o repositório continua sendo `uaibrain-lab/UAI-Lingo`, e o progresso salvo nos aparelhos não muda com o novo nome. As seções abaixo guardam o histórico das versões com os nomes da época.

# UAI-Lingo v0.61.0 — 20 variantes de imersão (A1–C2)

> Atualização: o app tem 8 cursos. Espanhol, italiano e alemão agora são um curso só por idioma (9 lições em português seguidas do material do A1 ao C2); o progresso salvo é migrado. Os cursos importados de inglês (britânico e americano), francês, português (Brasil e Portugal), coreano, polonês, holandês, sueco, dinamarquês, finlandês, tcheco, croata e romeno foram removidos. Números de versões anteriores abaixo podem contar com eles.

Os cursos de inglês, francês e espanhol são do próprio projeto. Do [FreeLingo](https://github.com/ArtCC/freelingo) (revisão `3eb525375ca7285c8443dc1fd66bd39321332970`, AGPL-3.0) o app publicado usa só parte do vocabulário por tema de inglês e francês (palavra, pronúncia e frase de exemplo; as traduções são do projeto). Detalhes em [NOTICE.md](NOTICE.md).

- **20 variantes / 18 idiomas**, 120 pacotes de nível, 960 unidades originais + 120 unidades de revisão, 6.334 lições e 70.946 exercícios do adaptador (incluem 2.595 questões do banco original).
- 2.528 tópicos de gramática, 20.418 entradas de vocabulário, 5.917 expressões de uso. Conteúdo de imersão no idioma-alvo, com interface e instruções em português; não são traduções PT-BR inéditas nem certificações de nível.
- Os cinco cursos anteriores permanecem disponíveis, com seus 15 pacotes e identificadores intactos: total de 25 trilhas, 6.646 lições e 73.119 exercícios.
- Pacotes gzip por nível, verificáveis por SHA-256, carregados sob demanda e reutilizáveis offline por Service Worker. Navegadores recentes com suporte a DecompressionStream; nenhuma instalação de aplicativo auxiliar ou API paga.
- Diagnóstico com as questões originais, áudio mediante voz disponível no navegador, prática escrita, escuta, associações e progresso separado. Nem todas as unidades importadas têm questões independentes suficientes para superteste.
- Inglês, francês e espanhol: diagnóstico com banco próprio de 120 questões por idioma (cinco variações por nível e habilidade, para refazer o completo cinco vezes sem repetir) (estrutura, uso natural, escuta e leitura, A1–C2), em modo rápido (9) ou completo (24); as questões mudam a cada tentativa e o resultado lista os erros com a lição de cada ponto.
- Fala natural no microfone: quando a fala é uma pergunta e uma resposta, o app toca a pergunta e você diz só a resposta.
- Prática: treino “Como se fala de verdade”, com dez exercícios de fala natural das lições que você já estudou. As falas 3 e 4 de cada seção, que na lição só aparecem para leitura, entram no treino como escuta e como frase para montar.
- Desafios abertos de fala no espanhol: 128 situações sem roteiro, duas para cada uma das 64 conversas, no fim da página Conversar. As observações do texto reconhecem marcadores do espanhol (porque, pero, por ejemplo, quizás).
- Léxico e cultura no espanhol: 64 leituras originais, doze no A1 e no A2 e dez nos outros níveis (as mais novas: o Dia de Reis, dividir apartamento em Madri, as liquidações de janeiro e o trem para Sevilha; palavras que vieram dos livros, anglicismos digitais, as letras miúdas de um contrato de aluguel, “presuntamente” na imprensa, seseo e o “s” aspirado, retórica num discurso de casamento, as Fallas de Valência, realismo mágico num clube de leitura, e-mails formais na Espanha e na América Latina, atender o telefone, contêineres de reciclagem, Caminho de Santiago, menu do dia, jornada partida, fazer ponte num feriado, dois beijos ou aperto de mão, pagar a conta a medias, Natal no verão em Buenos Aires, sobremesa de domingo, farmácia espanhola, reunião de condomínio, turismo em Barcelona, ustedes ou vosotros e palavras difíceis de traduzir; inclui também rotina em Bogotá, bairros de Buenos Aires com voseo, rádio do México, gírias do Chile, humor rio-platense, arabismos e vozes indígenas), da Espanha e da América Latina: feira em Valência, metrô da Cidade do México, doze uvas do Ano-Novo, gírias chilenas, consulta no centro de saúde, Dia de Mortos em Oaxaca, reunião remota, expressões idiomáticas, divulgação científica, ironia, refranes, realismo mágico, tapas em Granada, horários de refeição, roda de mate em Buenos Aires, mensagens mexicanas, aluguel em Madri, cevicheria em Lima, tú e usted na Colômbia, o mito da siesta, recusa diplomática, spanglish, narrador pouco confiável e as várias normas cultas do espanhol.
- Lições do espanhol ligadas às oficinas de sons: as 312 lições com fala natural, do A1 ao C2 (como saudações, alfabeto, números, acentuação, voseo e ironia), mostram no guia de estudos a oficina de pronúncia relacionada, com Voltar à lição.
- Sons do espanhol: página nova no menu do espanhol com 36 oficinas de fonética, seis por nível, sobre o que mais denuncia o portunhol (jota, ll e y, ñ, b igual a v, vogais sem abrir nem nasalizar, r e rr, ceceo e seseo, h mudo, t e d sem chiado, l final, vogais átonas sem redução, s aspirado, sotaque rio-platense, homófonos e estrangeirismos), com dois exemplos para ouvir em cada.
- Lições do espanhol ligadas às oficinas: o guia de estudos de 312 das 324 lições mostra a Gramática aplicada relacionada (todas as 95 oficinas têm lição de origem; só as provas ficam de fora) e 36 lições mostram a leitura de Léxico e cultura, com ida e volta para a lição.
- Dicas do francês: 163 dicas que só repetiam a resposta (Je mets., Ils vont., Sur.) agora explicam a regra ou o uso, do A1 ao C2. Alternativas erradas sem sentido viraram erros que um aluno cometeria, no francês e no inglês, e as questões de tradução e escuta do inglês B1–C2 ganharam alternativas próximas da frase (antes algumas mostravam textos de leitura inteiros como opção).
- Dicas do inglês: em todas as 256 leituras e nos 237 diálogos, a dica mostra o trecho ou a fala que responde à pergunta; nas escutas de versão exata do B1–C2, aponta as palavras que mudam; e nas 133 falas de pronúncia, traz um ponto da própria frase que costuma pegar para quem fala português (th, -ed, s inicial, r, -ing, sílaba tônica e palavras que se juntam na fala, como “didju”).
- Teoria com mais exemplos: as 192 lições do francês têm cinco exemplos do dia a dia cada (390 novos), e as lições do inglês A2 ganharam mais 54. As 39 lições do inglês A1–A2 que pediam só “produza duas frases novas” agora trazem uma prática concreta, como contar o fim de semana com verbos irregulares, e um objetivo claro no lugar de “compreender e produzir frases sobre…”; o mesmo vale para as 29 lições “Compreender” do A1 ao C2, e as 39 lições “Analisar” e “Compreender e usar” do B1 ao C2 ganharam também um erro comum da própria lição. Nas 39 lições do A1–A2, as questões de tradução, de escuta, de digitar e de ordenar têm agora uma dica sobre a própria frase (por exemplo, por que “an hour” leva an, ou por que a cor vem antes em “a green bag”), e nenhuma lição do A1–A2 repete a mesma dica em duas questões. As dicas curtas que só davam a regra em poucas palavras (360 no francês, 49 no inglês) agora explicam o porquê com um exemplo.
- Inglês com mais de uma resposta certa: 67 traduções digitadas do A1 ao C2 e 11 frases de falar do A1 (Thanks, Let’s grab a coffee, Could you repeat that) aceitam as outras formas corretas (The bank is nearby, He goes to work by bus, I look forward to hearing from you, elevator no lugar de lift), além das contrações e da grafia britânica ou americana que já valiam.
- Francês com mais de uma resposta certa: 75 traduções digitadas do A1 ao C2 e 79 frases de falar do A1 ao C2 (Ça coûte combien, Où se trouve la gare, Je veux de l’eau) aceitam as outras formas corretas (Comment dit-on merci en français, On est quel jour aujourd’hui, Je veux ouvrir un compte, on no lugar de nous), e as questões de falar aceitam o que o reconhecedor de voz escreve com algarismos (8 h, 10 minutes, 72 ans) e o francês falado sem o ne (je sais pas) e com t’as. Nos ditados do francês e do inglês, escrever o número com algarismos (10 minutes, at 7) também vale.
- Questões sem pista: no inglês, no francês e no espanhol, a resposta certa deixou de ser quase sempre a opção mais longa (era assim em metade ou mais das questões de cultura, sons, leituras e diálogos das lições, simulado TCF, escutas reais, vídeos e músicas); agora é a mais longa em cerca de uma a cada cinco, como seria por acaso, e muitas alternativas absurdas viraram erros plausíveis. Um teste impede que a pista volte.
- Francês: 182 das 192 lições mostram a Gramática aplicada relacionada (eram 165), e os exercícios de associar explicam o que fazer. Inglês A1–A2: nas 39 lições com tradução e escuta de escolha, as alternativas erradas agora mudam só o ponto da lição (tempo verbal, pessoa, negação, horário).
- Projetos finais do espanhol: seis avaliações formativas em Praticar, uma por nível do A1 ao C2 (polideportivo, mudança em Barcelona, banco de tempo, semana de quatro dias, memória de uma praça e tradução automática). Cada uma tem texto integral, diálogo com voz sintética, 7 questões explicadas, redação, roteiro de fala e autorrevisão, salvos no aparelho e exportáveis como portfólio.
- Gramática aplicada no espanhol: 95 oficinas, dezessete no A1, dezoito no A2 e quinze nos outros níveis (as mais recentes: preposições de lugar, conocer ou saber, dois pronomes juntos, buen e gran, conectores de relato, presente regular, concordância de adjetivos, también e tampoco, llevar e traer, porque e por qué, hace calor e hace dos años, futuro perfecto, quizás e a lo mejor, quedar e quedarse, estar + particípio, conectores de causa, mientras com indicativo ou subjuntivo, deber e deber de, exclamativas, pero e sino, que galicado, concordância com coletivos e infinitivo introdutor).
- Treino “Como se fala de verdade” (Praticar): as falas extras das lições já estudadas também entram no treino, como escuta (escolher o sentido) e frase para montar.
- Inglês A1 a C2, “Como se fala de verdade”: todas as 192 lições também ganharam “Mais 2 falas do dia a dia” (384 falas novas; inglês americano no A1–B2, variedades e registros no C1–C2), como Long story short, Let’s split the bill e ttyl, gotta run.
- Francês A1 a C2, “Como se fala de verdade”: além das quatro falas de cada lição, todas as 192 lições ganharam “Mais 2 falas do dia a dia” (384 falas novas, com tradução, registro e áudio), como J’ai la flemme, Je suis à la bourre e Tu peux me filer un coup de main ?.
- Detetive de erros (Praticar): 120 frases por idioma (20 por nível), do A1 ao C2, no inglês, no francês e no espanhol, com erros comuns de quem fala português, como “I have 25 years”, “Je suis 20 ans” ou “Estoy embarazada” querendo dizer “estou envergonhada”. A pessoa escolhe a frase certa e lê por que a outra está errada. Só aparecem frases até o nível das lições já estudadas. As que a pessoa erra voltam em “Meus erros”.
- Ditado: todas as 192 lições do francês, 191 do inglês e 299 do espanhol (onde b e v, h, ll e y soam iguais) ganharam um ditado com a quarta fala de “Como se fala de verdade” (ouvir e escrever; maiúsculas e pontuação não contam; falas com números, siglas ou abreviações de mensagem ficam de fora, porque têm mais de uma escrita certa; no francês e no espanhol os acentos contam, com um aviso de “quase” antes; no inglês, I’m e I am valem igual). No francês, quando a quarta fala é resposta da prova da lição, o ditado usa uma das falas extras.
- Frase para montar: 290 lições do espanhol e 69 do inglês que não tinham exercício de montar frase ganharam um, feito com a terceira fala de “Como se fala de verdade” (ou a quarta, ou uma fala extra, quando a terceira é longa demais) (a frase nunca aparece já montada nem invertida).
- Espanhol A1 a C2, “Como se fala de verdade”: todas as 312 lições com fala natural ganharam “Mais 2 falas do dia a dia” (624 falas novas, do espanhol da Espanha), sem repetir nenhuma fala do curso.
- Simulado no formato do TCF: agora quatro provas de 76 questões originais (29 de compreensão oral, 18 de estruturas e 29 de compreensão escrita, do A1 ao C2), mais escrita e fala. A prova 4 traz avisos de estação, consultas, debates e crônicas novas. Os dois simulados no formato TCF Canada continuam com as mesmas questões das provas 1 a 3.
- Escuta real no espanhol: 45 gravações (eram 8). Entram 37 do LibriVox em domínio público, com o começo do texto conferido palavra por palavra: os capítulos I e IV do “Quijote”, “La ilustre fregona”, “El licenciado Vidriera” e “El celoso extremeño”, de Cervantes (C2), “Tres héroes”, “A los niños que lean La Edad de Oro” “Bebé y el señor don Pomposo” e “Meñique”, de José Martí, “La hormiguita”, “El lobo bobo y la zorra astuta”, “Si Dios quiere” e “Los dos caminitos”, contos populares recolhidos por Fernán Caballero, sete “Cuentos de la selva” de Horacio Quiroga, e “Los ojos verdes”, “El rayo de luna”, “El monte de las ánimas”, “Maese Pérez, el organista”, “El Miserere”, “La cruz del diablo”, “El beso”, “La promesa”, “La cueva de la mora”, “El Cristo de la calavera”, “El gnomo”, “La corza blanca”, “La rosa de pasión”, “La ajorca de oro”, “El caudillo de las manos rojas”, “Tres fechas” e “La creación”, de Bécquer.
- Simulado no formato do SIELE Global, no espanhol: três provas de 76 questões originais cada com três alternativas (38 de leitura em 60 min e 38 de escuta em 55 min, do A1 ao C1, nas tarefas da guia oficial), cada áudio tocando duas vezes, mais 2 tarefas de escrita e 5 de fala. Fica no menu Simulado SIELE, com treino por parte, prova completa com relógio e nível estimado. O formato está em simulado-exams.js e as questões em sources/simulado-siele-1.txt a -3.txt (gerador tools/build-simulado.mjs).
- Simulado no formato do Linguaskill (Cambridge), no inglês: três provas de 60 questões originais cada com três alternativas (30 de leitura e 30 de escuta, 40 min cada, do A1 ao C1, nos tipos de tarefa da prova: avisos, lacunas, texto com lacunas, leitura longa, conversas curtas e longas), cada áudio tocando duas vezes, mais o e-mail e o texto da escrita e as 5 partes da fala. Questões em sources/simulado-linguaskill-1.txt e -2.txt.
- Línguas liberadas: só aparecem no catálogo, na busca de idiomas e na primeira escolha as línguas que passaram de 75% de desenvolvimento, numa régua de 13 partes (diagnóstico, fala natural, gramática aplicada, sons, conversa, escrita, desafios, cultura, Detetive, gramática ligada, simulado oficial, áudio real e revisão didática). Hoje são inglês, francês e espanhol. Alemão, italiano, japonês, russo e chinês continuam no app, com lições e progresso salvo, mas fora da lista; quem já estudava uma delas segue vendo essa língua, marcada como em desenvolvimento, e o modo de autor mostra todas. Para liberar uma língua, mude o número dela em course-release.js.
- Conversar e Escrever no francês: 64 conversas e 64 propostas de escrita (dez conversas por nível do A1 ao C2, catorze no A1, com loja de roupas, primeira aula de francês, farmácia, um convite para o fim de semana e as escritas Ma famille e Mon week-end, com um discurso de aposentadoria, defender o estilo diante da editora e o chef que liga para a rádio no C2, a caução do aluguel, um retorno difícil a um colega e a entrevista num podcast no C1, e negociar o salário, orçamento da oficina e projeto em grupo atrasado entre as mais novas; dez escritas por nível do A1 ao C2, onde entraram um elogio irônico da reunião, um direito de resposta e um elogio do tédio no C2, uma reclamação ao mediador, um projeto de horta compartilhada e uma reflexão sobre aprender francês adulto no C1, conselhos num fórum, carro na cidade, resenha de série, carta de motivação para uma ONG, texto sobre redes sociais e reclamação de voo cancelado; as escritas novas são bilhete ao vizinho, reserva de mesa, descrição do quarto, agradecimento por uma estadia, pedido de informações sobre um quarto para alugar e “antes e agora”; as mais novas são restaurante, pedir direção na rua, chegada ao hotel, cabeleireiro, aluguel de bicicleta e achados e perdidos). Como no inglês, toda conversa tem um rumo alternativo depois da primeira resposta (croissant esgotado, trem lotado, cartão perdido, ouvinte ao vivo, a tia que toma partido), com dois turnos diferentes. Além do roteiro com lacunas, todas as propostas mostram um texto completo em francês, do tamanho esperado para o nível. Escritas mais novas: parabéns no celular, anúncio de bicicleta, pedido de folga, carta ao prefeito, discurso de despedida e crônica sobre um café de bairro. As seis mais novas: bilheteria do metrô, encomenda que não chega, oficina mecânica, cobrança suspeita no banco, defesa diante da banca e jantar de família que esquenta. As novas vão da feira e do vizinho novo ao voo cancelado, à negociação de aluguel, a uma entrevista de rádio e a um debate sobre tradução; na escrita, de lista de compras e rotina a carta de recomendação e ensaio sobre memória digital.
- Desafios abertos de fala no francês: 128 situações sem roteiro, duas para cada uma das 64 conversas, como croissant esgotado, trem cancelado, aquecimento quebrado, entrevista de estágio, mediação de projeto e um algoritmo na triagem de um hospital. As observações do texto reconhecem marcadores do francês (parce que, mais, par exemple, peut-être).
- Desafios abertos de fala no inglês: 128 situações sem roteiro, duas para cada uma das 64 conversas, como um discurso de aposentadoria improvisado, defender o estilo diante da editora, acalmar uma discussão no jantar, depósito do aluguel retido, retorno difícil a um colega, entrevista num podcast, prato esgotado, cartão bloqueado, vizinho barulhento, pedido de antibiótico sem indicação e mediação de crédito entre colegas.
- Lições do francês ligadas às oficinas de sons: o guia de estudos de todas as 192 lições, do A1 ao C2, mostra as oficinas de pronúncia relacionadas, como oi em bonsoir na lição Bonjour !, e o botão Voltar à lição traz de volta ao mesmo ponto.
- Sons do francês: 36 oficinas de fonética (eram 24) na página Escuta e sons, com 12 novas focadas no que mais engana o brasileiro: oi como /wa/, o R francês, o e final mudo, gn como nh, ç, ill, au e eau, o -ent mudo dos verbos, -tion, a ênfase no fim do grupo, liaison facultativa e homófonos como vert e verre.
- Gramática aplicada no francês: agora 100 oficinas. As quatro novas (en e y fixos como em s’en aller; verbos que enganam como tu me manques; o francês da Bélgica, da Suíça e do Quebec; feminização e grafias de 1990) ligam oito lições de vocabulário que estavam sem gramática. Só Langage littéraire e Locutions et proverbes ficam sem oficina, de propósito.
- Gramática aplicada no francês: 96 oficinas (eram 76), quinze por nível do A2 ao C1 e dezoito no A1 e no C2 (no A1 entraram il fait beau e il pleut, o imperativo e à, en, au antes de cidades e países, ligadas às lições do tempo, da sala de aula, das direções, dos países e do cartão-postal), com 17 novas focadas no francês como se fala hoje: on no lugar de nous, aller, venir e faire, elisão e ligação, en train de e venir de, depuis e pendant, negação com e sem ne, savoir ou connaître, perguntas informais, indefinidos, avant de e après avoir, j’aimerais que, le mien, se faire, pourvu que, si bien que, a fala espontânea (chais pas, t’as vu) e o ne expletivo. As lições ligadas do A1 mostram as novas oficinas no guia de estudos.
- Léxico e cultura no francês: 66 leituras, pelo menos dez por nível do A1 ao C2 (no A1 entraram os horários das lojas e as liquidações de janeiro; eram 13; no C2 entraram a dictée, a língua de um contrato de aluguel e a tradição da sátira na imprensa; no C1 entraram o condicional de prudência na imprensa e o “ne” que desaparece na fala; no B2 entraram a banca de jornal e a “une”, as fórmulas da carta formal, o passé simple nos contos, do verlan à língua formal e o caminho do bac às grandes écoles; no B1, dia de greve, entrevista de emprego e separar o lixo; no A2, água da torneira e gorjeta no restaurante, as grandes férias de agosto e a carona compartilhada; no A1, bise ou aperto de mão, horários das refeições, preços na feira, os andares de um prédio, a farmácia de plantão e o almoço de domingo em família), e agora toda lição do francês tem uma oficina de gramática ou de cultura ligada; inclui check-in em Lyon, metrô de Paris, consulta por telefone, revista de imprensa, reunião híbrida, recusa diplomática, gírias como avoir le cafard, conotação e história da língua, além de ficha de inscrição, cartão-postal, emoções do dia a dia, galette des rois, opiniões sobre um café, crítica de filme, mal-entendido marcado, regras de república, estudar para os partiels, direito à desconexão e as variações septante, nonante e dîner. Cada leitura nova aparece também na teoria da lição ligada a ela.
- Léxico e cultura no inglês: 62 leituras originais, dez por nível do A1 ao C2 e doze no A2 (as mais novas: regras num parque nacional americano e uma viagem de carro na Austrália, no A2; o inglês dos anúncios de imóveis, as letras miúdas da publicidade, uma história viral e os limites da evidência, tabloides e jornais sérios, cautela científica num comunicado de imprensa, inversão enfática num discurso de formatura, noite de mistério com deduções, o gap year, a lenda do Lago Ness, falta de luz, notícia local na voz passiva, discordar com educação, “How are you?” como cumprimento, números de telefone, sorry e a fila, Thanksgiving numa casa americana, falar do tempo no Reino Unido, passagem de trem britânica, football ou soccer, a rodada no pub, e-mail ao senhorio, conversa num evento profissional, gírias australianas e “quite good”; inclui também apartamento em Londres, Thanksgiving, podcast sobre sono, notícia falsa no grupo da família, jargão corporativo, understatement britânico e inglês da Índia), da gorjeta e do imposto que só aparece no caixa até manchetes enganosas, negociação de salário, recusas diplomáticas, trocadilhos e retórica de discursos. Cada uma traz glossário, áudio, três questões explicadas e uma produção livre.
- Lições do inglês ligadas às oficinas de sons: o guia de estudos de todas as 192 lições, do A1 ao C2, mostra a oficina de pronúncia do assunto, como o th de this na lição Perto e longe e o -ed na lição dos verbos regulares, com Voltar à lição.
- Sons do inglês: 36 oficinas de fonética no Acervo, seis por nível, sobre o que mais confunde quem fala português (th, i curto e longo, consoante final sem “i”, -s e -ed, schwa, letras mudas, can e can’t, formas fracas, ligação, T americano, gonna, elisão, sotaques). Cada uma explica antes de perguntar e toca dois exemplos com a voz do navegador; a resposta fica no aparelho e entra no backup.
- Lições do inglês ligadas às oficinas: o guia de estudos de todas as 192 lições mostra a Gramática aplicada relacionada (todas as 90 oficinas têm lição de origem), e 60 lições mostram uma leitura de Léxico e cultura; toda lição do inglês tem pelo menos uma oficina ligada.
- Gramática aplicada no inglês: 95 oficinas, quinze por nível e vinte no A2 (as mais recentes: was e were, pedidos educados com could you e would you mind, passado irregular, present continuous para compromissos marcados, because, so, but e although; this e that, have got, must e don’t have to, would rather e had better, as if e lest; antes delas: in, on e at para lugar, I’d like, advérbios de modo, enjoy + -ing, myself e each other, os sentidos de get, be e get used to, stop e remember com -ing ou to, was going to, admit e deny, Had I known e not in the least; antes vieram plurais irregulares, imperativo e let’s, advérbios de frequência, listen to e wait for, just, already e yet, say ou tell, so ou such, phrasal verbs separáveis, condicionais mistas, want you to, be supposed to, adjetivos compostos, albeit, the more… the more e quite, rather e fairly; antes vieram can, presente contínuo, in/on/at, will ou going to, some e any, for e since, used to, question tags, make ou do, wish, have something done, although e despite, orações de particípio, passiva impessoal, unless e as long as, passado irreal, whatever e fronting), do to be com idade e fome às condicionais, voz passiva, inversão, atenuação acadêmica e subjuntivo formal. Cada uma traz teoria em português, comparação com o português, o erro mais comum de brasileiros, dois exemplos com áudio, três questões corrigidas e uma produção livre (no C1 e no C2, com critérios de autorrevisão). Antes a página existia só no francês.
- Conversar e Escrever no inglês: agora 64 conversas e 64 propostas de escrita (dez conversas por nível do A1 ao C2, catorze no A2, catorze escritas no A2 com dicas para a visita de uma amiga e pedido de informações sobre um curso, com alugar uma bicicleta, visitar um apartamento para alugar, marcar uma consulta e contar o fim de semana, e as escritas sobre uma mochila esquecida no trem e a primeira semana num curso, cada uma com rumo alternativo; as mais novas são o discurso de aposentadoria, a conversa com a editora e a discussão no jantar no C2, o depósito do aluguel, o retorno difícil a um colega e a entrevista num podcast no C1, e no B2 negociar o salário, um orçamento de oficina alto demais, conflito num trabalho em grupo, comprar uma camiseta, um colega novo, onde fica o banheiro, trocar uma compra, vizinho barulhento, encomenda que não chegou, planejar uma viagem, mala extraviada e dividir as tarefas da casa) e 60 propostas de escrita (dez por nível do A1 ao C2, com uma coluna satírica sobre reuniões, uma resposta a uma crítica pública e um ensaio pessoal sobre um lugar no C2; com uma reclamação formal ao órgão regulador, uma proposta de horta comunitária e uma reflexão sobre aprender inglês adulto entre as mais novas do C1; no B2; as mais novas são carta de apresentação para uma vaga, carta ao jornal sobre turismo, relato de um evento, reclamar de uma compra on-line, resenhar uma série, morar sozinho ou dividir apartamento, falar da família, o que você come, combinar o fim de semana, agradecer uma hospedagem, ensinar uma receita e convidar para uma viagem), cada uma com um texto modelo completo, do tamanho pedido e com parágrafos (sete por nível; as seis mais novas são cartão-postal, avaliação de um café, pedido de carta de recomendação, relatório de incidente, resumo para congresso e resenha crítica). As seis conversas mais novas são supermercado, matrícula na academia, pedido de reembolso, divisão de tarefas numa reunião, mal-entendido numa videochamada e debate ao vivo no rádio. As novas conversas incluem check-in no hotel, ônibus errado, cabeleireiro, achados e perdidos, consulta médica, aluguel de carro, entrevista de emprego, vizinho barulhento, perguntas depois de uma palestra, pedido de prazo, painel sobre calor nas cidades e uma crise de imagem, cada uma com rumo alternativo.
- Conversar e Escrever no inglês: 24 conversas guiadas do A1 ao C2, cada uma com um rumo alternativo depois da primeira fala. As 12 novas usam o inglês americano do dia a dia (restaurante, vizinho novo, farmácia, colega de quarto, cartão bloqueado, reclamação no hotel, aumento do aluguel, retorno difícil a um colega, defender um projeto, explicar um diagnóstico, podcast e mediação de conflito). A escrita guiada também passou de 12 para 24 propostas (resposta a um convite, perfil, fim de semana, anúncio de quarto, aviso aos vizinhos, conselhos de viagem, reclamação formal, post de opinião, carta de motivação, ata de reunião, ensaio e homenagem), cada uma com plano, critérios e texto modelo.
- Conversar e Escrever no espanhol: 64 conversas guiadas e 64 escritas (doze conversas no A1, onze no A2 e no B1 e dez nos outros níveis, com o metrô, um aniversário, uma alergia no restaurante e o proprietário entre as novas, com defender o estilo diante da editora, uma crise diante da imprensa e recusar a contraproposta para ficar no C2, um mal-entendido com o cliente, a reunião de condomínio e o convidado de podcast no C1, e negociar o salário, orçamento da oficina e trabalho em grupo atrasado entre as mais novas; dez escritas do A1 ao B2, com conselhos num fórum, carro na cidade, reclamação de compra, carta de apresentação, redes sociais e voo cancelado entre as mais novas; as escritas mais novas são família, o que você come, combinar o fim de semana, agradecer uma estadia, procurar um quarto e “antes e agora”; as mais novas são chegada ao hostal, perguntar o caminho, um colega novo na aula, cabeleireira, aluguel de bicicleta e marcar consulta), todas com um rumo alternativo depois da primeira resposta, como no inglês e no francês (sete por nível; as seis mais novas são frutaria do mercado, pacote nos Correios, cadastro na prefeitura, vazamento e seguradora, revisão de prova e o cunhado na ceia de Natal) e 60 propostas de escrita do A1 ao C2 (dez por nível), com uma crônica de um lugar que mudou, uma resenha de teatro e uma carta aberta à prefeita no C2, com uma reclamação ao serviço de consumo, uma horta comunitária e um post sobre aprender espanhol adulto entre as novas do C1; as escritas mais novas são bilhete para a colega de apartamento, cancelar uma consulta, a caldeira quebrada, conselho num fórum, pedido de bolsa e uma coluna de humor sobre áudios longos (entre as conversas anteriores estão táxi em Barajas, achados e perdidos em Atocha, oficina mecânica, a caução que não volta, perguntas depois de uma palestra, entrevista no rádio e um brinde de casamento). As 12 novas usam o espanhol falado da Espanha (bar de tapas, farmácia, marcar com um amigo, cartão bloqueado, vizinho barulhento, mudança, turismo no bairro, defender um projeto, explicar um diagnóstico, tertúlia e mediação de conflito), cada uma com três turnos, tradução e as expressões que a resposta deve ter. A escrita guiada também dobrou, de 12 para 24 propostas (mensagem para um amigo, anúncio de quarto, aviso para os vizinhos, reclamação de uma compra, carta de motivação, ata de reunião, ensaio e homenagem), cada uma com plano, critérios e um texto modelo com tradução.
- Palavras no espanhol: 95 temas autorais do A1 ao C2 (os mais novos: no B2, dividir apartamento, relações pessoais, imprevistos de viagem e compras on-line; no C1 e no C2, verbos para relatar falas, contratos e reclamações, trabalho e conflitos, latinismos, registro literário e ironia do dia a dia; ser ou estar quando muda o sentido e os particípios irregulares do pretérito perfecto no A2, por ou para, subjuntivo do dia a dia me lo, se lo e indefinido ou imperfecto no B1; acentos que mudam o sentido (tú/tu, sí/si) e ir a ou futuro no A2; o básico do A1, com cumprimentos, família, cores, dias e meses, comida, roupas, corpo, casa, cidade, rotina e clima; do A2, com compras, médico e farmácia, viagem e hotel e tempo livre; do B1, com sentimentos, trabalho, notícias e conselhos; meio ambiente, tecnologia, hipóteses (si tuviera, yo que tú) e expressões com partes do corpo e com animais no B2, política e instituições da Espanha no C1 e matizes do registro culto no C2; além de sobrevivência, celular e internet, opinar e debater, expressões idiomáticas, números, bar e restaurante, pronúncia, verbos irregulares no presente e no passado, falsos amigos, expressões de conversa, estação e aeroporto, telefone, aluguel, expressões com hacer/tener/echar/dar, gírias da Espanha, e-mails de trabalho, saúde, artigos científicos e conectores do registro culto).
- Palavras no inglês e no francês: temas autorais além dos temas do curso, com frase de exemplo e áudio, do A1 ao C2 (79 no inglês, entre eles, no A2, regras e avisos, dar opinião, e-mails curtos, emoções e roupas no provador, e também anamnese, exame físico, prescrição, comunicação delicada, estatística de artigos médicos e, no C2, eufemismos, conotação, dados e tendências e inglês jurídico; 76 no francês, entre eles, no A1 e no A2, farmácia, emoções, roupas no provador, correio e banco, hotel, formulários, padaria e feira, primeiro dia numa cidade francesa e abreviações de mensagens, e, no C1 e no C2, trabalho na França, debate público, expressões com comida e registro elevado). Vão de sobrevivência, números, restaurante, aeroporto e telefone, passando por verbos irregulares, in/on/at, for/since/ago, à/en/au, c’est ou il est, passé composé com être, subjonctif do dia a dia, used to e get used to, os pronomes y e en, present perfect ou past simple, imparfait ou passé composé, will ou going to, futur proche ou futur simple, hipóteses e desejos (if I were you, si j’avais), expressões com partes do corpo e com animais, medidas americanas (milhas, libras, Fahrenheit), phrasal verbs do trabalho, phrasal verbs, gírias, falsos amigos e pares de pronúncia, o -ed do passado e a liaison (com IPA), até a conversa do dia a dia (quando você não entende, as muletas da fala como like, genre e o sea, pedir desculpas, agradecer, consolar e animar), a vida prática (casa, banco, carro, táxi e carro de aplicativo, compras, emergências, bichos, academia, cozinha, festas e balada, futebol), trabalho e estudo (home office, e-mails, entrevista, reuniões, faculdade, burocracia), saúde e medicina (dentista e oftalmologista, do exame ao plantão e à saúde mental), variações regionais (britânico x americano; Bélgica, Suíça e Quebec), gírias da internet e verlan, artigos científicos e registro culto. Vários desses temas também estão no espanhol.
- Fala natural: as 192 lições do A1 ao C2 de inglês as 192 do A1 ao C2 de francês e 310 do A1 ao C2 de espanhol (variante da Espanha; inclui as 63 lições de frases prontas e ortografia; só as provas ficam sem a seção) mostram como o ponto é dito no dia a dia (contrações, queda do *ne*, *on*, gírias marcadas por registro) e terminam com três exercícios dessas falas.
- O protocolo de nuvem permanece o existente: sincronização automática enquanto dentro de seus limites conservadores; a expansão do teto de 500 sessões e 400 anotações é a próxima etapa de escalabilidade.
- Código e conteúdo importado: [LICENSE](LICENSE), [NOTICE](NOTICE.md) e [especificação técnica](docs/ROADMAP_IDIOMAS.md).
- Rebuild: `npm run build:packs` (Node e Python 3, sem dependências pagas). Revalidação: `npm run check:packs` e `npm run test:immersion`.

---

# UaiBrain Línguas v0.60.0 — Espanhol, Italiano e Alemão

- Três novos cursos introdutórios A1 com conteúdos autorais: 9 lições, 3 unidades e 63 exercícios cada. Total: 5 idiomas, 312 lições e 2.173 exercícios disponíveis, preservando integralmente inglês/francês. Novos cursos **não cobrem todo o A1**.
- Catálogo antes do onboarding, conteúdo e dados de estudo separados por idioma, diagnóstico inicial, plano e revisão. Áudio com locale selecionado, preferência por vozes locais e alternativa textual; consulta e tutor local integrados. Progresso individual e XP do idioma na página de estatísticas; cabeçalho ainda mostra XP global.
- Sem inferência paga, sem novos serviços. Eliminados dois envios de progresso diretos que contornavam a sincronização automática agendada, preservando o agrupamento e a proteção de conta.
- [Roadmap de idiomas](docs/ROADMAP_IDIOMAS.md) baseado na cobertura de 20 variantes do FreeLingo, sem copiar código/material. Testes: 68/68 suites Node; 15 packs verificados. Homologação em dispositivo real e revisão docente pendentes.

---

# UaiBrain Línguas v0.59.0 — tutor com material do curso

- Consulta imediata, sem WebGPU e sem transferir pesos: explicação, exemplos, erros comuns e proposta de prática da lição. Traduções exatas de exemplos disponíveis e saudações EN/FR com distinção de contexto; fontes indicadas por lição e respostas desconhecidas explicitamente reconhecidas.
- A IA generativa continua opcional e local. Perguntas cobertas pelo material recebem resposta determinística; perguntas abertas, conversação e correção usam o motor somente após ativação. O prompt inclui regra e exemplos da lição, com limites de tamanho. Nada é enviado ao Firebase, e não há XP automático.
- O conteúdo de outros níveis só é pesquisado se já tiver sido carregado no navegador. Não é um dicionário completo nem revisão docente. Veja [relatório v0.59](docs/RELATORIO_AVANCO_V59.md).

---

# UaiBrain Línguas v0.58.0 — Tutor IA local experimental

- Tutor no menu e nas lições: dúvidas, conversação e correção de texto em contexto de idioma/nível/tema. A IA não altera XP ou domínio.
- Qwen2.5 0.5B Instruct (Apache-2.0; quantização q4f32_1) e WebLLM 0.2.79 em Web Worker/WebGPU. Sem API de inferência, chaves, servidores ou funções pagas. Na primeira ativação, transferência automática estimada em 310 MB de arquivos externos; cache reutilizável, cancelamento e opção de liberar espaço. O navegador pode remover o cache.
- Runtime JS e biblioteca WASM fixados por SHA-256; revisão do modelo e URLs fixadas. Sem download ao abrir o curso, nem instalação de programas. Em dispositivos sem WebGPU/memória, atividades regulares continuam disponíveis.
- Conversas em memória, isoladas por idioma/conta e descartadas ao sair; não vão para Firebase, backup ou serviços de IA. Modelo pequeno e experimental, pode errar. O acesso e download dependem de disponibilidade dos distribuidores públicos.
- Testes: `npm run test:tutor`; `npm run test:tutor:browser` (opcional, Playwright e navegador com WebGPU). Consulte [relatório v0.58](docs/RELATORIO_AVANCO_V58.md). Nenhum deploy.

---

# UaiBrain Línguas v0.57.0 — sincronização automática local-first

- Após entrar e vincular os dados uma vez, o progresso é salvo no dispositivo e sincronizado automaticamente quando a página está ativa e online; alterações offline são retomadas na próxima conexão/sessão.
- Envio em lotes (30 s após a última alteração, com limite de espera de 120 s durante estudo contínuo e intervalo mínimo de 120 s entre operações). A consulta sem alterações é feita a cada 5 minutos; se o marcador remoto não mudou, basta uma leitura.
- Conflitos preservam sessões e redações, novas atividades não são sobrescritas por uma resposta atrasada. Erros transitórios usam espera progressiva; quota suspende as tentativas por uma hora; erros permanentes exigem ação.
- Indicador em Configurações e botão de sincronização manual como contingência. Nenhum serviço pago ou backend novo; Firebase Spark continua previsto, sujeito às quotas compartilhadas.
- O plano de estudos e preferências continuam locais/no backup. Não há sincronização com o navegador fechado; o progresso pendente permanece no dispositivo.
- `npm run test:auto-sync`: agendador e integração simulada com a aplicação. As 31 verificações Auth + Firestore do Emulator também foram executadas com sucesso. Firebase de produção permanece desconfigurado; nenhum deploy. Veja [relatório v0.57](docs/RELATORIO_AVANCO_V57.md).

---

# UaiBrain Línguas v0.56.0 — plano de estudos personalizado

- Na página inicial, **Meu plano de estudos**: escolha meta por nível, 4/8/12/16 semanas, frequência e minutos diários. O calendário usa as lições do curso, atualiza as pendências e alerta quando o objetivo não cabe no tempo disponível.
- A agenda usa o progresso existente, sem marcar lições como concluídas nem contornar desbloqueios; o plano fica no dispositivo e no backup JSON.
- Revisão: exercícios que já foram errados voltam na data programada, não por erro histórico permanente. Os lapsos continuam preservados.
- Nova direção: [roadmap completo de evolução](docs/ROADMAP_EVOLUCAO_FREELINGO.md) inspirado no FreeLingo, com IA executada no navegador como eixo prioritário, sem instalação manual, sem custo de inferência para o mantenedor. **IA generativa ainda não implementada nesta versão**.
- Teste: `npm run test:study-plan`. Nenhum deploy e nenhuma alteração no currículo, regras ou configuração do Firebase.

---

# UaiBrain Línguas v0.55.0 — validação técnica integrada (parcial)

- Corrigida a gravação do ID de cada questão nas sessões concluídas, permitindo análise de desempenho por item. Na sincronização com clientes antigos, a versão com mais IDs é preservada.
- Regras Firestore reforçadas: proibição de exclusão do progresso principal, validações de tipos e limites de mapas; Emulators restritos a 127.0.0.1.
- 31 verificações REST Auth/Firestore preparadas; **não executadas neste ambiente** por indisponibilidade do Firebase CLI/Emulators.
- Para executar localmente no Windows (Java 25, Node 20+), instale conscientemente `firebase-tools@15` e rode `powershell -ExecutionPolicy Bypass -File .\tools\validar-firebase-local.ps1`. Veja `VALIDACAO_INTEGRADA_V55.md`.
- Zero deploy; Firebase produção permanece desconfigurado. O acervo CLE nos quatro níveis permanece base de consulta curricular, sem redistribuição dos PDFs.

---

> **v0.54.0:** modo seguro de testes Firebase via localhost, preservação de IDs de perguntas nas sessões enviadas e falha explícita para registros incompatíveis. Consulte `RELATORIO_AVANCO_V54.md` e `FIREBASE_INDEPENDENTE_V41.md`. Nenhum deploy autorizado.

# Atualização v0.52.0 — auditoria pedagógica do francês

- Corrigidos **6 itens curriculares** que aceitavam respostas fora da exigência do enunciado ou traziam modelos pouco naturais (IDs preservados). Ampliação autoral de **32 explicações** de resposta.
- Nova suíte `node tools/french-quality-audit-smoke.mjs`: inspeciona estruturalmente **651 exercícios**, oficinas de gramática e cultura e seis avaliações; preserva diferenças essenciais de acento (`ou/où`, `a/à`). Ver `AUDITORIA_FRANCES_V52.md`.
- Source of truth `sources/fr-pt-a1.json` e pacotes determinísticos atualizados. Service Worker com cache v0.52, para a nova versão não ficar presa ao cache da v0.51.
- **Progresso do francês permanece 86% no índice editorial histórico**, 93/93 vínculos temáticos; homologação pedagógica humana e Firebase real **pendentes**. O índice de desenvolvimento aparece na conversa, não na interface.
- **Sem deploy, sem migração automática de notas antigas e sem alterações no UaiBrain principal.** Confira `RELATORIO_AVANCO_V52.md`.

---

# Atualização v0.51.0 — Léxico e cultura em contexto (francês)

- **13 oficinas autorais** de compreensão lexical/cultural, com **39 questões** explicadas, 13 produções livres, textos originais e glossários; ligadas diretamente às 13 lições antes sem apoio específico. A matriz agora associa **80/93 lições a gramática** e **13/93 a reforços lexicais/culturais**, totalizando **93/93 com um reforço pertinente**, sem misturar os tipos nem atribuir nível CEFR.
- A nova rota **Léxico e cultura** tem filtros e acesso contextual pela teoria da lição; conteúdo → pergunta → alternativas → escrita. Acessível no desktop e via botão na jornada no celular. Teclas 1–4/Enter/Escape/Tab disponíveis sem interceptar campos de texto.
- Progresso e respostas salvos com chave `frculture51:*` no `state.writing`; exportação Markdown; rascunho da lição preservado no retorno; não concede XP ou conclusão de aula.
- **Offline-first:** metadados + módulo cultural incluídos no pré-cache v0.51.0. Mídias externas continuam exigindo conexão. Projeto Firebase próprio continua **não configurado/não homologado** e não houve deploy.
- Todos os materiais novos são autorais; livros CLE e mídias protegidas não foram incluídos. Revisão por especialistas ainda pendente.
- Testes: 54/54 suítes Node, Chromium DOM da nova trilha e regressões históricas aprovadas; JSON curricular preservado. Relatórios: `RELATORIO_AVANCO_V51.md` e `MATRIZ_LICOES_REFORCOS_V51.md`.
- **Percentual global histórico de desenvolvimento do francês continua 86%**, comunicado somente na conversa e em documentação, nunca exibido como percentual de desenvolvimento dentro do aplicativo.

---

# Atualização v0.50.0 — precisão gramatical B2–C2

- **9 novas oficinas e 27 questões autorais:** passé simple, futur antérieur, ênfase, nominalização, registros, inversão formal, acordos do particípio, pontuação e homófonos. **76 oficinas e 228 questões no total**.
- **80/93 lições francesas vinculadas a reforço temático pertinente** (antes 71/93); 13 lições permanecem sem link gramatical forçado, aguardando material lexical/cultural pertinente.
- Conteúdo e explicações em português, exemplos em francês e português, alertas de transferência, revisão de respostas e propostas de produção livre; critérios de autorrevisão das oficinas C1/C2.
- Identificadores legados e chaves de progresso preservados. Inglês e os 14 pacotes JSON de currículo preservados byte a byte.
- **Firebase independente:** preparação existente preservada. Não configurado/testado contra serviço real; não realizar deploy.
- Livros CLE são referências bibliográficas, não material autorizado para redistribuição. Não foram incluídos.
- Documentos `MATRIZ_LICOES_GRAMATICA_V50.md` e `RELATORIO_AVANCO_V50.md`. Progresso em porcentagens informado na conversa, não no aplicativo.

---

# Atualização v0.49.0 — Pontes entre lições e gramática francesa

- Francês mantém 31 unidades, 93 lições e 651 exercícios curriculares; 8 novas oficinas complementares de gramática A1–B1 (total 67 oficinas / 201 questões / 67 propostas livres).
- Vínculos curados para 71/93 lições, sem forçar recomendações para 22 lições ainda não cobertas; matriz detalhada: `MATRIZ_LICOES_GRAMATICA_V49.md`.
- A teoria de uma lição vinculada oferece acesso a uma oficina de gramática, salvando rascunho e checklists antes de abrir; a oficina permite voltar à lição original. Nenhuma conclusão automática.
- Firebase independente continua **não configurado nem homologado**. Não efetuar deploy sem autorização.
- Os quatro livros CLE são referências de escopo linguístico, não arquivos de distribuição ou licença de reprodução.

---

# UaiBrain Línguas v0.48.0 — aprofundamento teórico/prático do francês

**Quatro referências CLE disponíveis para consulta**, de débutant ao perfectionnement B2–C2, agora fundamentam uma matriz de temas e lacunas. Adicionadas 12 oficinas autorais A1–B1 (36 questões, 12 produções), totalizando 59 oficinas de gramática. Leia `MATRIZ_CLE_GRAMATICA_V48.md` e `RELATORIO_AVANCO_V48.md` para escopo e pendências. PDFs e exercícios das obras não são redistribuídos. Código preparado para Firebase próprio, **sem deploy, sem homologação Firebase real**. O progresso global histórico estimado do francês permanece 86% e é apresentado na conversa/relatório, não na interface.

---

> v0.47.0: sincronização mais segura, preservação do histórico de competências, bloqueio de truncamento de revisões e de restauração cruzada. Detalhes em `RELATORIO_AVANCO_V47.md`. Sem deploy ou homologação Firebase.

> v0.47.0: sincronização mais segura, preservação do histórico de competências, bloqueio de truncamento de revisões e de restauração cruzada. Detalhes em `RELATORIO_AVANCO_V47.md`. Sem deploy ou homologação Firebase.

# UaiBrain Línguas v0.46.0 — Escuta francesa com 24 materiais

**Novidade:** sete atividades externas com fontes TV5MONDE verificadas, três clipes musicais e quatro vídeos, acompanhadas de teoria autoral, três escutas orientadas e filtros por tipo de mídia. **24/24 materiais** na meta editorial e **9 com música**. Fontes B2 usadas em extensão C1/C2 mantêm identificação original; material externo requer internet e não é redistribuído. Documentos: `FONTES_FRANCES_V46.md` e `RELATORIO_AVANCO_V46.md`.

**Progresso do francês:** índice histórico estimado **80% → 86%**, exclusivamente na conversa e nos relatórios, nunca na interface. Percentual de produção planejada, não qualidade certificada. O Firebase independente ainda precisa ser configurado e testado; não houve deploy nem alterações no UaiBrain principal. Faça backup em Configurações antes de trocar de origem/domínio.

---

# UaiBrain Línguas v0.41.0 — Firebase independente, progresso e multimídia francesa

**Decisão de produto:** aplicativo separado do UaiBrain principal, com projeto Firebase próprio a configurar. Esta entrega não cria projeto externo, não contém credenciais e **não executa deploy**. Continua utilizável offline em modo visitante. Regras, autenticação Google/e-mail e sincronização por conta estão preparadas no código, mas só ficam operacionais após configurar e homologar o Firebase independente. O progresso antigo em outro domínio deve ser exportado e restaurado por backup; o IndexedDB não migra automaticamente entre origens. Consulte `FIREBASE_INDEPENDENTE_V41.md`.

**Francês:** agora há **17 atividades externas de escuta, música e vídeo**, incluindo seis novas atividades musicais oficiais da TV5MONDE com teoria autoral, contrastes e exercícios guiados A1–B1; acervo de inglês e estruturas de ambos os currículos não foram modificados. As fontes ficam hospedadas em seus provedores e exigem conexão; não copiar gravações, letras nem transcrições. Consulte `FONTES_MUSICA_FRANCES_V41.md`.

**Progresso editorial do francês:** de **75% para 80%** (estimado, não certificado). Percentuais são apresentados na conversa/relatório, **não na interface**. A homologação com professor, testes móveis físicos, Firebase Emulator e domínio HTTPS real continuam pendentes. Os 651 exercícios curriculares continuam preservados; nenhuma alegação de equivalência pedagógica ao inglês com 1.333 exercícios.

**Backup:** antes de ativar login ou mudar de conta, use Configurações → Baixar meus dados (.json). O modo visitante mantém seus dados locais; após login, vincule expressamente os dados ao UID. Trocas de conta com dados vinculados exigem exportar backup e redefinir os dados locais para evitar mistura de usuários. A sincronização manual conserva até 500 sessões atuais e 400 respostas/anotações por perfil, com divisão em documentos; confrontos textuais são exportáveis com prefixo `recovered:`. Cursos próprios importados ficam somente no dispositivo. Limitações e passos de configuração documentados.

**Windows:** extraia o ZIP inteiro, faça backup dos estudos e execute `iniciar-site.bat` para testar em `http://127.0.0.1:8017`. Nenhum deploy foi realizado.

---

# UaiBrain Línguas v0.40.0 — Oficinas francesas completas e navegação por teclado

**Novo:** 24 conversas guiadas (72 turnos), 24 oficinas de escrita e 24 oficinas de fonética para francês A1–C2. Os 11 materiais oficiais de escuta são preservados. As oficinas são autorais, com exemplos e autorrevisão, sem nota automática de competência linguística.

**Teclado:** 1–4 escolhem a alternativa nas telas compatíveis; Enter verifica/continua apenas quando o botão correspondente está habilitado; setas movem foco entre alternativas; Tab percorre controles; Escape fecha a confirmação. A digitação em campos de texto não é capturada. Há pistas na interface e link "Pular para conteúdo".

**Visual:** textos mais fáceis de ler, estados selecionados e foco visível, navegação direta por habilidade no início do francês, orientação introdutória mais compacta e melhorias móveis.

**Progresso de desenvolvimento do francês: 62% → 75% (estimativa editorial).** A porcentagem aparece **na conversa e no relatório**, não no app. Saiba o que está pendente antes de interpretar esse valor: `RELATORIO_AVANCO_V40.md`.

**Preservação:** inglês 87/192/1.333 e francês 31/93/651, pacotes curriculares idênticos; nenhuma publicação ou integração ao UaiBrain principal. No Windows, faça backup, extraia o ZIP completo e execute `iniciar-site.bat` (http://127.0.0.1:8017).

---

# UaiBrain Línguas v0.39.0 — Francês avançado e escuta francófona

**Novidades:** o catálogo francês reúne 11 materiais oficiais de escuta (6 novos, com fonte B2 identificada corretamente mesmo quando a tarefa editorial é C1/C2) e 16 oficinas conceituais de fonética. O diário avançado permite registrar **hipótese → evidência → limites** e exportar essas anotações em Markdown. Corrigido o gabarito de *je + aime → j’aime*. As novas mídias permanecem na TV5MONDE, sem redistribuição; internet é necessária para acessá-las. As respostas locais e o currículo do inglês continuam preservados.

**O índice de desenvolvimento do francês aparece apenas nos relatórios/conversa, nunca no aplicativo.** Estimativa atual: **62%**, mediante pesos e metas explicitados em `RELATORIO_AVANCO_V39.md`.

**Sem deploy** e sem IA paga. Testes completos no relatório. Consulte `FONTES_FRANCES_V39.md`.

---

# UaiBrain Línguas v0.38.0 — Escuta e sons do francês

Novidade: ao selecionar o francês, acesse **Escuta e sons** pelo menu lateral (ou **Escutar** no celular). O novo acervo tem **5 atividades autênticas externas** com três propostas originais de escuta por atividade e **12 oficinas de fonética** com explicação → questão → opções. As gravações e transcrições ficam na TV5MONDE e exigem conexão; o curso não copia nem redistribui mídia protegida. As atividades autorais e as anotações permanecem disponíveis offline após a instalação do cache. A fala sintetizada `fr-FR` depende do navegador e não avalia pronúncia.

Mantenha um backup do progresso antes de atualizar. No Windows, extraia o ZIP completo, execute `iniciar-site.bat` e abra `http://127.0.0.1:8017`. **Nenhum deploy autorizado ou realizado.** Consulte `RELATORIO_AVANCO_V38.md` e `FONTES_FRANCES_V38.md`.

---

# UaiBrain Línguas v0.37.1 — Texto/áudio antes da pergunta

Corrige a ordem dos exercícios de interpretação e escuta: **material primeiro, depois pergunta e alternativas**, nas lições, revisões e avaliações, em todos os idiomas onde esses formatos existem. Questões simples não mudam. O inglês e o francês mantêm o currículo, as respostas e o progresso.

**Validado localmente:** 43/43 suítes Node, regressões Chromium DOM incluindo 18 arranjos em 390 px, 100 scripts JS/MJS válidos e currículos preservados. **Sem deploy**. Detalhes: `RELATORIO_AVANCO_V37_1.md`.

**No Windows:** faça backup, extraia todos os arquivos e execute `iniciar-site.bat`; acesse `http://127.0.0.1:8017`. A nova versão usa identificador próprio de cache, mas não força atualização de abas anteriores.

---

# UaiBrain Línguas v0.37.0 — Primeiras oficinas francesas A1–C2

O francês deixa de ter apenas aulas e exercícios curriculares: agora oferece **12 conversas guiadas (36 turnos)** e **12 propostas de escrita com reescrita**, duas por nível de A1 a C2. O conteúdo é autoral, mantido em português para as orientações e francês para as respostas. Em **Idiomas**, selecione Francês; no menu, abra **Conversar** ou **Escrever**. A voz `fr-FR` do navegador é sintética; o ditado é opcional e não mede pronúncia. Rascunhos, respostas e autorrevisões entram no backup JSON e podem ser exportados para portfólio Markdown, sem nota automática.

**Início local Windows:** primeiro exporte o backup de estudos; extraia o ZIP e execute `iniciar-site.bat`. Acesse `http://127.0.0.1:8017` (não use `file://`). Nenhum deploy foi realizado. O inglês anterior, seus materiais e ambos os currículos estão preservados.

**Testes:** `python tools/run-smokes-v37.py`, `python tools/e2e-french-ateliers-dom.py`, `node tools/build-course-packs.mjs --check`. Evidências e limites: `RELATORIO_AVANCO_V37.md` e `MATRIZ_HOMOLOGACAO_FRANCES.md`. A dificuldade editorial ainda não equivale a certificação CEFR/DELF/DALF, e não há homologação real de HTTPS/CSP/SW/IndexedDB/Firebase, navegador móvel, voz ou microfone.

---

# UaiBrain Línguas v0.36.0 — escuta internacional e agenda voluntária

A partir da v0.35, o **Acervo e escuta** passa a reunir **40 materiais**, com **27 gravações de fala humana** e **108 questões autorais de escuta**. A v0.36 acrescenta quatro fontes oficiais British Council com relatos e entrevistas em diferentes contextos internacionais, sem inferir sotaques individuais nem redistribuir áudio, vídeo ou transcrições protegidos. A duração desconhecida é declarada como tal.

Na página da atividade, use **Programar próxima escuta** e **Concluí uma nova escuta**. O acervo oferece filtro **Só reescutas pendentes**. Esta agenda de intervalos locais 1/3/7/14 dias não envia notificações, não fornece notas automáticas nem altera XP/SRS. Dados entram no backup de progresso e no portfólio Markdown.

**Windows:** exporte backup em Configurações, extraia o ZIP por completo, execute `iniciar-site.bat` e abra `http://127.0.0.1:8017`. Com internet é possível abrir as mídias nos provedores; os conteúdos locais ficam offline depois da instalação do cache. **Sem deploy**.

**Testes locais:** `python tools/run-smokes-v36.py`, `python tools/e2e-open-archive-dom.py`, `node tools/build-course-packs.mjs --check`. A fonte e direitos estão em `FONTES_INTERNACIONAIS_V36.md`; entrega e limites em `RELATORIO_AVANCO_V36.md`.

---

# UaiBrain Línguas v0.35.0 — vozes regionais e autoavaliação de escuta

**Projeto independente, inglês prioritário e francês A1–C2 integralmente preservado.** O acervo reúne **36 materiais**, sendo **23 com fala humana**, **92 questões objetivas de escuta** e dez questões literárias. A v0.35 acrescenta quatro gravações verificadas da ABC Education (entrevistas de rua, entrevista guiada e narrativas pessoais de regiões australianas), 16 perguntas autorais e 12 atividades pré/durante/pós, com identificação clara do tipo de fala. Há também autorrevisão em quatro critérios e exportação de portfólio (.md), sem nota artificial nem inferência de sotaque.

**Windows:** faça backup do seu progresso, extraia o ZIP inteiro e execute `iniciar-site.bat`. Acesse `http://127.0.0.1:8017` (não `file://`). No curso de inglês, abra **Acervo e escuta** e combine os filtros de nível, origem e **formato de fala**. As mídias externas são abertas na fonte e exigem conexão; o site funciona offline para conteúdos locais após a instalação do cache. **Não publicar sem autorização.**

**Testes:** `python tools/run-smokes-v35.py`, `python tools/e2e-open-archive-dom.py`, `node tools/build-course-packs.mjs --check`. Chromium DOM valida navegação e formulários com módulos simulados, **não** combina HTTP+HTTPS+CSP+Service Worker+IndexedDB+Firebase nem substitui ensaios móveis reais. Direitos de terceiros e proveniência: `FONTES_REGIONAIS_V35.md`; detalhes da entrega e limitações: `RELATORIO_AVANCO_V35.md`.

---

# UaiBrain Línguas v0.29.0 — desafios abertos de expressão oral

**Inglês continua prioritário; francês completo A1–C2 é complementar.** A nova experiência em **Conversar** permite registrar duas formulações de uma resposta, receber indicadores objetivos do texto e praticar novamente sem apagar a primeira tentativa. Não há nota automática de pronúncia, fluência ou gramática, nem API paga. A v0.29 acrescenta 24 desafios de fala autorais (2 em cada um dos 12 cenários) com resposta livre, gravação temporária, ditado opcional, critérios de autorrevisão e uma segunda formulação. Veja `RELATORIO_AVANCO_V29.md` para testes e limitações.

A nova área funciona offline depois da instalação do Service Worker; texto do aluno é salvo localmente e no backup JSON, enquanto gravações de áudio são apenas temporárias. A versão conserva os IDs de cursos, lições e exercícios.

**Windows:** extraia o ZIP e execute `iniciar-site.bat`; abra `http://127.0.0.1:8017`. Exporte um backup antes de atualizar. **Nenhum deploy foi realizado.**

---

# UaiBrain Línguas v0.27.0 — revisão guiada da produção escrita em inglês

**Prioridade: consolidação pedagógica do inglês. Francês A1–C2 permanece complementar e inalterado.** A v0.27 aprofunda as 12 oficinas autorais de escrita, adicionando um painel offline de observações verificáveis (extensão, parágrafos, frases longas, termos frequentes e sinais explícitos de comparação, exemplos e cautela argumentativa). Após salvar uma reescrita, o estudante vê um comparativo de ocorrências de palavras adicionadas e retiradas, sem alegar que isso representa uma melhoria de proficiência.

## Como experimentar

Extraia o pacote e execute `iniciar-site.bat`; abra `http://127.0.0.1:8017` (não funciona corretamente em `file://`). Selecione **Escrever → B2 → Trabalho remoto**. Salve uma primeira versão e depois a reescrita. Os novos painéis aparecem **após salvar**, permanecem locais e funcionam offline após a instalação do cache. O feedback de linguagem permanece exclusivamente descritivo: não corrige gramática nem verifica evidências ou atribui notas CEFR.

## Componentes da versão

- `writing-feedback.js`: análise determinística limitada a 5.500 caracteres, sem API, sem nuvem, sem parâmetros enviados a terceiros.
- `app.js` e `styles.css`: apresentam observações e comparação de versões, inclusive em telas estreitas; o módulo é carregado apenas na aba Escrever.
- `sw.js`: `uaibrain-linguas-v27a-writing-diagnostics`, pré-cache do módulo; preserva o ciclo natural do Service Worker (sem atualização forçada de abas abertas).
- `tools/writing-feedback-smoke.mjs`: valida observações, limites, alterações, persistência e cache.
- `tools/e2e-writing-feedback-dom.py`: Chromium real com módulos/pacotes simulados em memória; verifica B2, persistência, retorno à oficina e viewport 390 px. **Não homologa CSP, IndexedDB nem Service Worker sobre HTTP real**.

**Validação desta versão:** 32/32 suítes Node concluídas; Chromium DOM aprovado; pacotes do currículo reproduzidos pelo gerador sem alteração. O inglês conserva 87 unidades, 192 lições e 1.333 atividades curriculares; o francês conserva 31 unidades, 93 lições e 651 exercícios. Níveis CEFR de ambos são conteúdo curricular, não certificação. **Nenhum deploy foi realizado.**

---

# UaiBrain Línguas v0.26.0 — leitura comparativa avançada

**Inglês prioritário; francês A1–C2 complementar.** Esta versão adiciona seis textos B complementares, 18 novas questões comparativas B2–C2 e caderno de evidências/síntese com persistência local. As 87 unidades e 192 lições do inglês e o currículo francês enviado pelo usuário estão inalterados. Para a implementação e os testes, veja `RELATORIO_AVANCO_V26.md`. **Nenhum deploy.**

## Começar

Extraia o ZIP no Windows e execute `iniciar-site.bat` (Python instalado). Abra `http://127.0.0.1:8017`. O projeto exige HTTP(S), não `file://`. Em **Praticar → Entenda além das palavras → Ler e interpretar**, os novos contrapontos aparecem abaixo do Texto A. O material fica offline após o cache ser instalado.

---

# UaiBrain Línguas v0.25.0 — pacotes determinísticos e francês completo

**Importante:** Inglês continua sendo o produto principal e a prioridade de refinamento. O francês enviado pelo usuário contém **A1–C2**, não somente A1; a v0.23–v0.24 disponibilizava apenas a primeira faixa por escolha de implementação. Esta versão restaura **todo o conteúdo original** (31 unidades / 93 lições / 651 exercícios), preservando o ID histórico `fr-pt-a1` e sem alegar certificação ou revisão pedagógica.

## Como iniciar

No Windows, extraia o ZIP e execute `iniciar-site.bat` (Python 3 instalado). Abra `http://127.0.0.1:8017`. **Não abrir diretamente via `file://`**, pois os novos pacotes são carregados por `fetch`. Não houve deploy.

## Arquitetura v0.25

- `sources/fr-pt-a1.json`: arquivo-fonte francês A1–C2 integral, fornecido pelo usuário.
- `data-source.js`: estrutura de origem do inglês, preservada para o build e testes Node.
- `tools/build-course-packs.mjs`: gerador determinístico que mantém IDs e exercícios sem mudanças e cria 12 arquivos JSON (um por nível de cada idioma) e `course-manifest.js`.
- `course-manifest.js`: metadados leves com todas as 118 unidades, sem carregar os exercícios das faixas ainda não visitadas, e hashes SHA-256 dos pacotes.
- `data.js`: no navegador, usa manifesto + `ensureBuiltInLevel` com `fetch`, conferindo hash/tamanho, IDs, níveis e contagens antes de integrar as lições; testes Node continuam usando a fonte original.
- `sw.js`: inglês A1–C2 e francês A1 disponíveis no pré-cache offline após instalação; francês A2–C2 carregados e armazenados em cache sob demanda depois da primeira visita online. Sem `skipWaiting`/`clients.claim`.
- `firebase.json`: exclui fontes usadas só pelo build da publicação futura. A aplicação original UaiBrain/Firebase NÃO foi alterada.

Para gerar ou verificar os pacotes (Node 22+): `node tools/build-course-packs.mjs` ou `node tools/build-course-packs.mjs --check`. Depois execute `node tools/course-packs-smoke.mjs`.

## v0.29 — Desafios abertos de fala em inglês

- Em **Conversar**, expanda **Desafios abertos** depois da grade de conversas; os 24 prompts têm situação em inglês, tarefa em português, três critérios de autorrevisão e nenhuma resposta única ou gabarito embutido.
- Você pode falar antes de escrever, usar ditado do navegador quando disponível ou digitar; uma gravação temporária permite ouvir a própria voz, sem upload ou backup do áudio.
- Primeira resposta, checklist e reformulação textual são salvos localmente em chaves individuais `speaking:open:<courseId>:<scenarioId>:<0|1>:<answer|retry|checks>` e entram no backup. Editar a primeira resposta invalida apenas a segunda versão e checklist do mesmo desafio; outros cenários continuam intactos.
- Análise de conectores e comparação lexical **não** medem correção gramatical, fluência, pronúncia, adequação argumentativa ou nível CEFR. Não há XP automático por autorrevisão. O francês permanece integral A1–C2, complementar e sem oficinas inglesas exibidas enquanto ativo.
- Execute `node tools/open-speaking-smoke.mjs` para o teste sem navegador e `python tools/e2e-open-speaking-dom.py` para o teste DOM com Chromium, se o Playwright Python estiver disponível.

## Limitações e garantias

- O francês dispõe de conteúdo A1–C2, porém supertestes e nivelamento ainda reutilizam algumas perguntas de prática e **não constituem certificação CEFR**.
- O curso de francês não foi revisado por professor(a), e não foi homologado no celular. Voz/ditado em fr-FR dependem do navegador.
- O teste Chromium `tools/e2e-packs-dom.py` usa DOM real, porém simula respostas dos pacotes na memória porque o navegador desta execução bloqueia localhost; portanto **não valida HTTP + IndexedDB + SW + CSP em conjunto**.
- O inglês mantém 87 unidades, 192 lições, 1.333 atividades e avaliações independentes por unidade. A conclusão pedagógica até C2 exige revisão especializada, escuta autêntica, tarefas extensas e avaliações de produção oral e escrita.
- Custo operacional previsto R$0 dentro das cotas do Firebase Spark; nenhum serviço pago e nenhum deploy autorizado.

---

# UaiBrain Línguas v0.24.0 — versão independente (estabilização e E2E)

Site gratuito e offline-first, preparado para futura integração ao UaiBrain **sem alterar a aplicação principal**. O currículo piloto de inglês abrange A1–C2. O **inglês permanece prioridade**; francês agora está disponível de A1 a C2 como complemento opcional (nas versões 0.23–0.24 somente A1 era exibido) (6 unidades, 18 aulas e 126 atividades). Laboratórios avançados e mídia curada continuam exclusivos do inglês por enquanto.


## Novidades v0.24 — carregamento sob demanda e testes de navegador

- **Histórico v0.24:** inglês prioritário com 87 unidades, 192 aulas e 1.333 exercícios. Naquela versão, francês ainda aparecia somente como prévia A1; a v0.25 corrigiu a limitação.
- **Módulos opcionais sob demanda:** Conversar, Escrever e Leituras críticas (na aba Praticar) passam a carregar quando abertos, usando `import()` e mantendo os módulos no cache offline. O grafo JS de partida passou de 38 para 35 módulos (redução de 58.936 bytes de fonte de módulos importados inicialmente). O conteúdo principal do inglês ainda carrega no início; a divisão por nível em JSON continua pendente.
- **Snapshot de progresso otimizado:** sessões, rascunhos e preferências preservam snapshots próprios em gravações enfileiradas; cursos locais volumosos só são clonados após mudança de revisão. O IndexedDB v2 e os backups mantêm o formato anterior.
- **Acessibilidade multi-idioma:** transcrições de diálogos e passagens seguem `course().locale` em `lang`; rótulos permanecem em português. Removido atributo `lang` duplicado.
- **Teste de navegador real:** `tools/e2e-dom.py` usa Chromium e DOM real, com módulos ES via Blob e armazenamento de fallback simulado devido ao bloqueio da rede local neste ambiente. Testa inglês, francês, espanhol importado e recusado, oficinas lazy, questões, leitor de tela (`lang`) e viewport móvel. **Não substitui** o teste E2E HTTP/Firebase/IndexedDB.
- **Testes:** 28/28 suítes smoke de Node, 41/41 verificações de sintaxe JS e teste E2E Chromium DOM passaram. Leia `RELATORIO_AVANCO_V24.md` para evidências e pendências.

Opcionalmente, com Python Playwright instalado, execute `python tools/e2e-dom.py`. Para validar HTTP real, continue utilizando `npm run test:e2e` após instalar o Playwright Node e iniciar o servidor. Não há deploy.

## Histórico v0.23 — inglês prioritário, francês A1 e estabilização (substituído pela v0.25)

- **Inglês:** seis novas leituras autorais B2–C2, com 24 questões inéditas, interpretação, feedback e síntese escrita armazenada localmente. São atividades complementares, sem alterar as 87 unidades, 192 lições e 1.333 exercícios anteriores.
- **Francês (naquela versão, prévia A1):** eram exibidos somente 6 unidades, 18 lições e 126 exercícios, apesar de o arquivo recebido conter A1–C2. **Na v0.25, os 31/93/651 já estão acessíveis.** Não misturar progresso entre os cursos. Conversação guiada, músicas, vídeos e oficina de escrita em inglês são ocultados ao estudar francês até que existam bibliotecas francófonas revisadas.
- **Importação:** valida nível CEFR por unidade, estrutura teórica por lição, IDs duplicados, formas de exercícios e tamanho total. Arquivos individuais de curso: máximo de 1,5 MB; validação do objeto: 2 MB. Backups: máximo de 15 MB. O editor permite preparar a teoria antes de exportar.
- **Acessibilidade:** menus e comandos continuam em português (`lang=pt-BR`); exemplos, passagens e frases do idioma estudado usam atributo `lang` do curso (`fr-FR` ou `en-US`) para leitores de tela. Uma interface em português inteira marcada como francesa seria um erro.
- **Armazenamento:** migração IndexedDB v1→v2, armazenando cursos personalizados em `courses` e progresso em `kv`. Alterações em lições são persistidas separadamente; mudanças no progresso não precisam regravar os cursos. O backup JSON permanece consolidado e compatível. Fallback localStorage sinaliza falha, sem prometer espaço ilimitado.
- **Firebase:** CSP por cabeçalho (`firebase.json`), somente serviços/fontes necessárias, sem reescrita global `**→index.html`; a navegação utiliza `#`. No Firestore, as revisões enviadas têm orçamento de bytes e o documento total não ultrapassa o limite conservador de 780 KB no cliente. Histórico local completo é mantido. **Regras, login e CSP requerem teste no Firebase Emulator/Hosting antes de qualquer publicação.**
- **Service Worker:** cache versionado; atualização aguardará o fechamento das páginas antigas (sem `skipWaiting`/`clients.claim`); arquivos JS/CSS do aplicativo usam a cópia correspondente ao cache do cliente, evitando misturar módulos de versões diferentes. Arquivos ausentes devem retornar 404, nunca o HTML principal.

### Verificação

Os 25 testes simulados anteriores e `tools/hardening-smoke.mjs` foram aprovados. Há também `tools/e2e-real.mjs` para validação com Playwright **ainda não executada com sucesso neste ambiente**; é um teste opcional que exige instalar as dependências de desenvolvimento. A versão roda normalmente sem npm. Para os testes E2E, use um segundo terminal com `python -m http.server 8017`, e então:

```powershell
npm install
npx playwright install chromium
npm run test:e2e
```

**Atenção:** o Chromium disponível no ambiente de construção não conseguiu carregar a página local; nenhum teste físico Android/iPhone foi realizado. Segurança em produção, microfone, autenticação Firebase e intercâmbio de versões do Service Worker devem ser homologados.

### Dívida técnica ainda aberta

- Conteúdo do inglês distribuído por dezenas de módulos estáticos. A etapa de separar em pacotes JSON por nível com `import()` sob demanda ainda não foi implementada.
- `app.js` tem trechos grandes e deverá ser segmentado em controladores por tela, mantendo os testes de regressão.
- XP e gabaritos no cliente são manipuláveis; não se deve emitir certificado ou classificação competitiva de alto valor com a arquitetura atual.
- Sincronização gratuita limita sessões remotas a 180 e usa seleção de revisões por recência. Para grandes históricos será necessário migrar para documentos paginados por usuário/curso sem exceder cotas Spark.

## Executar no Windows

1. Extraia o ZIP para `D:\Downloads\uaibrain-linguas-v0.24.0` (ou outra pasta).
2. Com Python 3 disponível, execute `iniciar-site.bat`; alternativa: `python -m http.server 8017 --bind 127.0.0.1` dentro da pasta.
3. No computador, abra `http://127.0.0.1:8017`.
4. **Antes de atualizar, exporte um backup do progresso em Configurações.** Para preservar IndexedDB, continue usando o mesmo endereço, porta e navegador. Nunca abra por `file://`.

No celular, o endereço `127.0.0.1` se refere ao celular, não ao PC. Testes de microfone precisam de HTTPS ou origem segura compatível. A validação real em Android e iOS está pendente. YouTube exige internet; exercícios embutidos, progresso e PWA operam localmente após carregamento.

## Novidades v0.22 — laboratório de escrita e reescrita

- Nova aba **Escrever** no menu lateral e na navegação móvel, com 12 propostas autorais em inglês (2 por nível A1, A2, B1, B2, C1, C2). Em outros idiomas, as propostas específicas não são exibidas.
- Cada proposta apresenta uma situação, gênero textual, missão, roteiro de planejamento com quatro etapas, quatro perguntas de autorrevisão e um exemplo que pode ser aberto sob demanda.
- Fluxo de **primeira versão → reescrita → comparação**. O aplicativo preserva as duas versões separadamente, a reflexão e o checklist; tudo é salvo localmente em `state.writing`, exportado no backup JSON e recuperado ao restaurá-lo.
- Indicadores transparentes: contagem de palavras, quantidade aproximada de parágrafos e faixa de extensão sugerida. Nenhuma dessas métricas significa qualidade linguística, correção gramatical ou domínio CEFR. Não há uso de IA paga.
- Layout responsivo com campos de digitação acessíveis, alvos de toque e comparação em colunas no desktop ou empilhada no celular. A **homologação em celulares reais permanece pendente**.
- Novo teste `tools/writing-lab-smoke.mjs` com conteúdo, validação dos dados, persistência, backup e simulação de interface. Cache PWA atualizado em v0.23; o Service Worker não ativa novas versões enquanto ainda houver clientes controlados pela versão anterior.
- **Curso preservado:** 87 unidades, 192 lições, 1.333 atividades curriculares, 11 vídeos com avaliação, 12 cenários de conversa. As 12 propostas novas são práticas complementares, não 12 lições novas.

## Novidades v0.21 — laboratório de escuta autêntica

- **3 palestras verificadas do TED** adicionadas à videoteca (B2, C1, C2), com vídeos de canal oficial, links para transcrições no TED e **12 perguntas autorais** com gabarito e explicação. O catálogo passou de 8 para **11 vídeos**, preservando os vídeos antigos e os IDs de progresso.
- **Roteiro de escuta em três momentos** em cada vídeo: hipótese antes de ouvir, registro de evidências durante a escuta e síntese após assistir. Os campos ficam na chave `listening:<youtubeId>:<etapa>` de `state.writing`, sem gravações nem cópia de transcrições de terceiros. São incluídos no backup JSON local.
- **Correção legível**: após submeter as questões de um vídeo ou música, a interface mostra a alternativa que o aluno marcou, a esperada e uma explicação. Nada é revelado antes do envio.
- A biblioteca de vídeos continua exigindo internet, e os vídeos são carregados **somente após toque**. Caso o player bloqueie incorporação, existe o link oficial. As perguntas e o roteiro podem ser lidos offline, mas não comprovam escuta sem o vídeo.
- **Não existe nota de fluência, reconhecimento fonético confiável ou certificação C2**. As respostas abertas continuam sendo autorrevisão sem avaliação automática.

Veja `FONTES_VERIFICADAS_V21.md` para a proveniência de cada fonte nova.

## Recursos incluídos

- **87 unidades**, organizadas de A1 a C2, **192 lições** e **1.333 atividades de prática** (conteúdo inicial). Todas as 87 unidades têm pelo menos duas aulas; isso é **apenas cobertura estrutural mínima**, não comprovação de proficiência C2.
- 87 bancos de supertestes independentes das questões usadas em aula, com 4 questões por lição; nivelamento inicial curto (autoavaliação + 9 perguntas), teoria antes das atividades, revisão, XP, progresso offline e portfólio de escrita.
- **Desde v0.19:** aba **Conversar** com 12 cenários A1–C2, 36 turnos autorais, texto/microfone opcional, síntese de voz, exemplos para comparação e retomada de respostas locais. A atividade não concede XP nem infere fluência. O arquivo `conversation-practice.js` contém a biblioteca e critérios de revisão.
- **Novidade v0.20:** as 12 conversas têm agora duas direções possíveis após o primeiro turno; as falas alternativas são autorais, escritas no arquivo `conversation-branches.js`. Mudanças de percurso preservam a primeira resposta, mas exigem confirmar a limpeza das respostas dependentes.
- **Nova autorrevisão da fala:** checklist de três critérios por turno, com critérios diferentes em cada nível de A1 a C2. É um instrumento de reflexão, não uma pontuação automática ou correção linguística.
- **Gravação privada da voz:** permite gravar e ouvir a própria fala usando MediaRecorder quando disponível. O áudio permanece somente como Blob temporário na página e é apagado ao sair do turno. **Não vai para IndexedDB, backup, Firebase ou outros servidores.** Já a transcrição de voz (quando disponível) ainda pode depender do serviço do navegador.
- Conteúdo v0.18 preservado: `capstone-labs.js` contém 17 oficinas de B1 a C2, 119 atividades e 68 questões próprias de avaliação, com leitura e diálogos distintos da prática.
- Interface voltada ao estudante, navegação por nível, contador e barra inferior de questões, recurso de autoria oculto por padrão, áudio sintetizado pelo dispositivo, microfone quando disponível, vídeos e músicas incorporados sem cópia de mídia protegida.
- `firebase.json` e regras de Firestore incluídos para futura homologação, **sem deploy** e sem exigência de infraestrutura paga. A configuração de contas e sincronização ainda exige testes de segurança antes de publicação.

## Testes

Com Node.js 22 ou superior:

```powershell
Get-ChildItem tools\*smoke.mjs | ForEach-Object {
  node $_.FullName
  if ($LASTEXITCODE -ne 0) { throw "Falhou: $($_.Name)" }
}
```

**24 suítes de testes automatizados passaram**, incluindo `tools/conversation-smoke.mjs` e `tools/conversation-branches-smoke.mjs`: contagens, IDs, gabaritos, testes independentes, todas as faixas A1–C2, backup de progresso anterior e itens offline. Os arquivos podem ser servidos pelo servidor HTTP local, conforme a checagem de distribuição. Ainda **não existe** validação visual em Android/iPhone nem certificação pedagógica.

## Conversação guiada (v0.20)

- Em **Conversar**, filtre A1–C2, escolha uma situação e responda a três turnos com escrita, ditado ou gravação local. Ouça a fala do interlocutor e, após salvar a resposta, compare-a a um exemplo autoral e a pistas lexicais.
- Respostas, escolhas de caminho e checklists ficam em `state.writing`, guardadas no dispositivo e incluídas no **backup JSON**; para retomá-las, use o mesmo navegador/origem ou restaure o backup. **Não são sincronizadas pelo Firestore atual.**
- O reconhecimento de fala (`SpeechRecognition`, quando disponível) pode depender de internet e de serviços do fabricante do navegador. **O texto digitado e o curso offline não dependem disso.** Microfone requer permissão e contexto seguro (HTTPS ou localhost em aparelho compatível).
- Os áudios dos interlocutores são **voz sintetizada localmente pelo navegador**, não gravações humanas. Não há análise de pronúncia, conversação gerada dinamicamente ou pontuação CEFR.
- Em telas pequenas, as ações de avançar ficam próximas da resposta; a interface foi implementada como responsiva, mas não homologada em Android/iPhone reais.

Leia também `MATRIZ_CONVERSACAO.md` para os cenários e as limitações pedagógicas.

Leia `ROADMAP.md`, `CURRICULO_INGLES_A1_C2.md`, `DESIGN_PRODUTO.md`, `PROXIMO_IDIOMA_FRANCES.md`, `RELATORIO_AVANCO_V18.md` e `RELATORIO_AVANCO_V19.md`.

### Atualização sem perda de progresso

Antes de atualizar, exporte o backup. Se conservar o mesmo endereço `http://127.0.0.1:8017` e o mesmo navegador, o armazenamento local continua acessível. O novo percurso é optativo; conversas já respondidas mantêm o roteiro original. Ao trocar para outro percurso depois de avançar, uma confirmação explica que apenas os turnos seguintes serão apagados, mantendo a primeira resposta. A gravação local não integra o backup, mesmo quando o texto é preservado.

### Importação de cursos

Para importar JSON, cada unidade precisa definir `level` (`A1`, `A2`, `B1`, `B2`, `C1` ou `C2`) e cada lição precisa ter `theory` com `concept`, `rule`, `examples` (source/target), `mistake` e `practice` não vazios. Limite de arquivo: 1,5 MB; limite serializado do curso validado: 2 MB. O estúdio permite editar teoria antes de exportar.

## v0.30.0 — Projetos finais integradores e auditoria estrutural

**Inglês continua prioritário.** Na aba **Praticar**, a seção **Projetos finais · A1–C2** apresenta seis cenários originais, com dificuldade crescente. Cada nível possui um texto de leitura, um diálogo para escuta via voz sintetizada, **4 questões de leitura + 3 de escuta**, uma proposta de redação, uma tarefa de apresentação oral (roteiro/transcrição digitado) e checklist de autorrevisão. São **42 questões objetivas e 12 propostas de produção livre**, complementares às 1.333 atividades curriculares e independentes dos supertestes por unidade.

O gabarito e a transcrição do diálogo **não aparecem antes da correção**. Resultados por competência e histórico das últimas dez tentativas objetivas ficam salvos localmente. Textos e checklists entram no backup já existente. Existe exportação de **portfólio Markdown** para encaminhamento voluntário a um professor, com espaço para comentários humanos. Não há avaliação automática de pronúncia, certificação, atribuição de XP ou alteração de desbloqueios.

Uma auditoria automatizada percorreu todos os pacotes curriculares (inglês **87 unidades, 192 lições, 1.333 exercícios**; francês **31 unidades, 93 lições, 651 exercícios**). Corrigiu-se uma associação ambígua do verbo `to be` na origem (`data-source.js`) e os 12 pacotes determinísticos foram regerados, preservando os identificadores históricos. Integridade estrutural não equivale a revisão linguística por especialistas.

**Como testar:** `node tools/level-milestones-smoke.mjs`, `node tools/content-quality-smoke.mjs`, `node tools/build-course-packs.mjs --check`, `python tools/e2e-milestones-dom.py` (Chromium/Playwright Python instalado) ou `python tools/run-regression.py`. O último executa as suítes Node isoladamente. O teste DOM usa carregamento simulado de módulos e não cobre CSP, HTTP, IndexedDB ou Service Worker integrados. Os recursos HTTP foram testados separadamente; Chromium com localhost continua bloqueado pelo ambiente.

**Arquivos:** `content/english-milestones.json` (dados carregados quando necessários), `level-milestones.js` (validação, correção e exportação), `MATRIZ_HOMOLOGACAO_INGLES.md` (critérios pendentes). O Service Worker mantém o pacote no pré-cache. No Firebase Hosting, ele fica dentro de `content/`, não de `sources/`, que é ignorada pelo deploy. **Não houve deploy.**


## v0.31.0 — Acervo livre de obras clássicas e mídias de instituições

A aba **Acervo livre** (inglês) reúne 13 recursos com fontes e informações de direitos: cinco trechos de obras clássicas, três audiolivros externos, três filmes mudos históricos e duas gravações musicais externas. As leituras incluem **dez perguntas novas** com correção objetiva; os demais itens oferecem roteiros de observação/escuta e anotações salvas em `state.writing`, incluídas no backup existente. A interface carrega `public-domain-library.js` sob demanda e funciona offline para metadados, leituras e anotações; abrir mídias externas exige internet. Não redistribuímos filmes, áudios, letras nem traduções recentes.

Confira `ACERVO_LIVRE_DIREITOS_V31.md` antes de acrescentar conteúdo. O acervo registra direitos nos EUA e destaca que a legislação de outros países precisa ser analisada antes de qualquer redistribuição. Não usar ausência de reclamações como prova de domínio público. O inglês mantém prioridade; francês e IDs das aulas/provas continuam intactos.

## v0.32.0 — Escuta autêntica NASA com transcrição oficial

A aba **Acervo livre** inclui seis episódios do catálogo de podcasts da NASA sobre observação da Terra, colaboração espacial e decisões de equipes de controle. O aluno pode ouvir o áudio na página oficial, responder a 4 perguntas por episódio e manter um diário de escuta com hipóteses, evidências e síntese. São 24 perguntas novas além das dez questões literárias da v0.31. O catálogo total contém 19 recursos. Nenhum áudio/transcrição externa é incorporado ao ZIP; a reprodução externa exige internet.

A curadoria e ressalvas jurídicas constam em `FONTES_AUDIO_NASA_V32.md`. As gravações podem conter componentes de terceiros; não assumir que tudo que está em um site da NASA é automaticamente reutilizável. **A transcrição fica acessível na mesma página do player**; o estudante é orientado a não consultá-la antes de responder. A avaliação é formativa, sem XP/certificado.

Testes: `node tools/nasa-listening-smoke.mjs`, `node tools/open-archive-smoke.mjs`, `python tools/e2e-open-archive-dom.py`, `python tools/run-regression.py`.

## v0.33.0 — Escuta cotidiana e origens diversas

A aba anteriormente chamada **Acervo livre** é apresentada como **Acervo e escuta**, porque algumas fontes externas têm conteúdo protegido por direitos autorais. Foram adicionados oito materiais externos de VOA, ABC Education e British Council com 32 perguntas autorais e diário de escuta. Com isso, há 27 materiais, sendo 14 com fala humana (56 perguntas). Filtros por origem **não** afirmam a variedade efetiva de cada falante. O arquivo `FONTES_COTIDIANAS_V33.md` relaciona os oito links, o enquadramento jurídico e as condições de uso. `RELATORIO_AVANCO_V33.md` registra testes e limites.

Para validar: `python tools/run-smokes-v33.py` (39 suítes), `python tools/e2e-open-archive-dom.py` (Chromium DOM; não é um teste HTTP/CSP), `node --check app.js` e verificar os links externos de origem quando conectado à internet. Não execute deploy sem autorização explícita.

## Versão 0.42.0 — Gramática aplicada ao francês (17/10/2026)

- Nova rota **Gramática aplicada** para francês, com 16 oficinas A1–B2, 48 questões e 16 tarefas autorais de escrita, teoria/contraste com português e feedback contextual.
- Material original referenciado apenas pela abordagem didática dos livros enviados; **os PDFs e seus exercícios não são distribuídos**. Consultar `REFERENCIAS_GRAMATICA_V42.md`.
- Progresso destas atividades no backup local e na infraestrutura de notas da sincronização manual, sem criar novos dados pessoais fora do fluxo do aplicativo.
- Teste de contrato: `node tools/french-grammar-smoke.mjs`; navegador DOM: `python tools/e2e-french-grammar-dom.py`; regressão: `python tools/run-smokes-v37.py`.
- Produto separado do UaiBrain principal, Firebase real pendente e **nenhuma publicação realizada**.

---

## v0.43.0 — Gramática francesa C1/C2 (17/10/2026)

Adicionadas **19 oficinas originais avançadas** (8 C1 e 11 C2) com 57 questões, 38 exemplos, 19 produções e 57 critérios recolhíveis de autorrevisão. A Gramática aplicada possui agora **35 oficinas A1–C2 e 105 questões**. Os volumes de gramática fornecidos pelo usuário foram consultados somente como referências didáticas; nenhuma reprodução de texto, páginas ou questões faz parte desta entrega.

O curso mantém login independente preparado, progresso local/backup e o modelo de sincronização manual pré-existente. **Firebase real não foi configurado nem homologado**; os dados não migram automaticamente entre domínios. Não houve deploy. Leia `RELATORIO_AVANCO_V43.md` e `REFERENCIAS_GRAMATICA_V43.md`.

**Progresso editorial francês nesta versão:** gramática aplicada 100% da meta numérica de 32 oficinas (35 entregues); índice global histórico permanece **80%**, pois a gramática não integrava seus pesos anteriores. É um indicador de execução, não certificação pedagógica.

---

## v0.44.0 — Perfectionnement francês e revisão de erros

Adicionadas 12 oficinas autorais B2–C2 baseadas em lacunas gramaticais frequentes (não em reprodução do livro de 2019 enviado). O catálogo totaliza **47 oficinas, 141 questões objetivas e 47 produções**. O botão **Revisar erros** filtra oficinas com respostas incorretas já verificadas, sem apagar dados. Os exercícios, a teoria e os exemplos novos estão disponíveis offline via pré-cache. Consulte `RELATORIO_AVANCO_V44.md` e `REFERENCIAS_GRAMATICA_V44.md`.

**Avanço do francês:** índice histórico **80%**, sem alteração de fórmula (gramática avaliada à parte). Percentagens de desenvolvimento somente na conversa ou relatórios, nunca em telas do aplicativo. **Não houve deploy.** O Firebase dedicado segue pendente de configuração e testes reais.

## v0.45.0 — projetos finais de francês A1–C2

O francês ganhou seis projetos finais formativos em **Praticar**: leitura integral antes da pergunta, diálogo com voz sintética, 42 questões explicadas, redação, registro de produção oral, autorrevisão e portfólio exportável. O histórico e os rascunhos são preservados por idioma no progresso local, backup e mecanismo de sincronização manual previamente preparado. Os novos conteúdos entram no pré-cache offline da aplicação.

Não são provas DELF/DALF nem certificações CEFR; os textos e áudios sintetizados são criações do aplicativo, e a avaliação escrita/oral exige professor. Consulte `RELATORIO_AVANCO_V45.md`. O Firebase exclusivo do UaiBrain Línguas ainda precisa ser configurado e homologado; **não publicar sem autorização explícita**.

## v0.48.0 — Progressão de gramática a partir dos quatro volumes de referência CLE

Nova ampliação **autoral**, principalmente A1–B1: 12 oficinas, 36 questões, 12 produções livres e teoria com contraste português/francês; total 59 oficinas gramaticais. Os materiais protegidos de referência não são distribuídos com o produto. Consulte `MATRIZ_CLE_GRAMATICA_V48.md` para a matriz bibliográfica, temas ensinados e lacunas que permanecem. Compatibilidade local: esquema e IDs legados preservados; o Service Worker tem versão atualizada e inclui `francais-grammaire-fondamentaux.js`. Sem deploy e sem homologação Firebase real.


## v0.53.0 — revisão contextual do francês

Treze enunciados ambíguos contextualizados, três nuances teóricas adicionadas sem mudar IDs/gabaritos/alternativas. Consulte `AUDITORIA_AMBIGUIDADE_FR_V53.md` e `MATRIZ_REVISAO_ALTERNATIVAS_FR_V53.md`. Sem deploy; índices do francês somente nos relatórios/conversa, não no aplicativo.
