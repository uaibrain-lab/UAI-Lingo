// Francês B2: como o ponto de cada lição aparece em conversas, reuniões, rádio e debates na França,
// com o registro marcado. Mesmo formato de natural-fr-a1.js.
import {NATURAL_FR_B2_MORE} from './natural-fr-b2-more.js';
const L=(fr,pt,note,reg='informal')=>({source:fr,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
export const NATURAL_FR_B2={
 'b2-concession':{intro:'Na fala, a concessão vem com quand même, n’empêche que e même si, mais do que bien que (que soa escrito).',lines:[
  L('C’est cher, mais bon, ça vaut quand même le coup.','É caro, mas enfim, vale a pena mesmo assim.','Mais bon aceita o lado ruim, e quand même (mesmo assim) volta ao lado bom.'),
  L('N’empêche qu’il avait raison.','Mesmo assim, ele tinha razão.','N’empêche que (mesmo assim) concede e insiste: n’empêche qu’il avait raison. Sozinho, n’empêche ! também funciona.'),
  L('Même s’il pleut, on y va.','Mesmo que chova, a gente vai.','Même si + indicativo.'),
  L('Bien qu’il soit tard, je vais l’appeler.','Embora seja tarde, vou ligar para ele.','Bien que + subjuntivo, mais formal.','neutro')],
  quiz:Q('Qual frase soa mais natural numa conversa?','Il fait froid, mais on sort quand même.',['Bien qu’il fasse froid, nous sortirons néanmoins.','Il fait froid, malgré on sort.','Même s’il fasse froid, on sort.'],'Na conversa, quand même é a concessão mais comum. Même si pede indicativo.')},
 'b2-but-cause':{intro:'Finalidade e causa na fala: pour que, histoire de (só para), vu que, comme ça.',lines:[
  L('Je te le dis pour que tu sois au courant.','Te digo isso para você ficar sabendo.','Pour que + subjuntivo. Être au courant = estar a par.'),
  L('On est sortis, histoire de prendre l’air.','A gente saiu, só para tomar um ar.','Histoire de + infinitivo é “só para”, informal: histoire de prendre l’air (só para tomar um ar).'),
  L('Vu que t’es là, aide-moi un peu.','Já que você está aqui, me ajuda um pouco.','Vu que = já que.'),
  L('Note-le, comme ça tu l’oublies pas.','Anota, assim você não esquece.','Comme ça = assim.')],
  quiz:Q('Como dizer “a gente saiu só para espairecer”?','On est sortis, histoire de se changer les idées.',['On est sortis, histoire pour changer les idées.','On est sortis afin que se changer les idées.','On est sortis, l’histoire de changer idées.'],'Histoire de + infinitivo é “só para”: histoire de se changer les idées (espairecer).')},
 'b2-nuance':{intro:'Nuançar na fala: Certes…, mais…; C’est vrai que…, après…; Disons que… (digamos que).',lines:[
  L('C’est vrai que c’est pratique, après, c’est pas donné.','É verdade que é prático; por outro lado, não é barato.','Na fala, après pode ser “por outro lado”. C’est pas donné é “não é barato”.'),
  L('Disons que c’est pas mon truc.','Digamos que não é a minha praia.','C’est pas mon truc é “não é a minha praia”. Disons que suaviza a recusa.'),
  L('Certes, il a des défauts, mais il bosse bien.','É certo que ele tem defeitos, mas trabalha bem.','Certes… mais = concessão.','neutro'),
  L('Ça dépend comment on voit les choses.','Depende de como a gente vê as coisas.','Relativiza.')],
  quiz:Q('Como dizer “digamos que não é a minha praia”?','Disons que c’est pas mon truc.',['Disons que c’est pas ma plage.','Dis que ce n’est pas mon truc à moi.','Disons c’est pas mon truc.'],'Pas mon truc = não é minha praia. Disons que = digamos que.')},
 'b2-passe-simple':{intro:'O passé simple quase não existe na fala: aparece em livros, contos e no rádio. Reconhecer é essencial; na conversa, use o passé composé.',lines:[
  L('Il était une fois une princesse qui vécut seule.','Era uma vez uma princesa que viveu sozinha.','Vécut = passé simple de vivre, só em narrativa escrita.','neutro'),
  L('Il ouvrit la porte et partit.','Ele abriu a porta e partiu.','Ouvrit e partit são passé simple, tempo dos livros. Na fala seria il a ouvert la porte et il est parti.','neutro'),
  L('Il a ouvert la porte et il est parti.','Ele abriu a porta e foi embora.','A mesma frase na fala: passé composé.'),
  L('Victor Hugo naquit en 1802.','Victor Hugo nasceu em 1802.','Biografias usam passé simple.','neutro')],
  quiz:Q('Na conversa, como contar “ele chegou e sentou”?','Il est arrivé et il s’est assis.',['Il arriva et il s’assit.','Il arrivait et il s’asseyait.','Il est arriva et s’assit.'],'O passé simple é literário. Na fala, use o passé composé.')},
 'b2-conditionnel-passe':{intro:'Arrependimentos na fala: J’aurais dû…, T’aurais pu me le dire !, J’aurais bien aimé…',lines:[
  L('J’aurais dû t’écouter.','Eu devia ter te ouvido.','J’aurais dû + infinitivo = eu deveria ter. Expressa arrependimento: j’aurais dû t’écouter.'),
  L('T’aurais pu me prévenir !','Você podia ter me avisado!','T’aurais pu = tu aurais pu, dito rápido. O condicional passado de pouvoir expressa crítica: você podia ter me avisado.'),
  L('J’aurais bien aimé venir.','Eu teria gostado muito de ir.','Lamento educado.','neutro'),
  L('À ta place, j’aurais refusé.','No seu lugar, eu teria recusado.','Conselho sobre o passado.')],
  quiz:Q('Como reclamar: “você podia ter me avisado!”?','T’aurais pu me prévenir !',['Tu pourrais m’avoir prévenu hier !','T’as pu me prévenir !','Tu aurais pouvoir me prévenir !'],'T’aurais pu (tu aurais pu) + infinitivo reclama do passado: você podia ter… Na fala, tu vira t’.')},
 'b2-futur-anterieur':{intro:'O futuro anterior na fala: Quand j’aurai fini, je t’appelle; Il aura oublié (deve ter esquecido).',lines:[
  L('Je t’appelle dès que j’aurai fini.','Te ligo assim que terminar.','Ação concluída antes de outra no futuro.'),
  L('Il aura encore oublié.','Ele deve ter esquecido de novo.','O futur antérieur também supõe algo do passado: il aura encore oublié (ele deve ter esquecido de novo).'),
  L('D’ici vendredi, j’aurai tout rendu.','Até sexta, terei entregado tudo.','D’ici = daqui até.','neutro'),
  L('Tu verras, dans un an, t’auras oublié.','Você vai ver, daqui a um ano já terá esquecido.','Consolo comum.')],
  quiz:Q('Um amigo não apareceu. Como supor “ele deve ter esquecido”?','Il aura oublié.',['Il oubliera.','Il aurait oublier.','Il a été oublié.'],'O futuro anterior também expressa suposição sobre o passado.')},
 'b2-mise-en-relief':{intro:'A ênfase é muito francesa: C’est moi qui…, Ce qui m’énerve, c’est…, Moi, je…',lines:[
  L('Ce qui m’énerve, c’est qu’il ment.','O que me irrita é que ele mente.','Ce qui…, c’est que… destaca o que irrita: ce qui m’énerve, c’est qu’il ment.'),
  L('C’est toi qui l’as dit !','Foi você que disse!','C’est toi qui l’as dit ! C’est… qui destaca quem fez a ação, e o verbo concorda com toi.'),
  L('Moi, je trouve ça génial.','Eu, pessoalmente, acho isso genial.','Pronome tônico no início.'),
  L('Ce que je veux, c’est dormir.','O que eu quero é dormir.','Ce que…, c’est…')],
  quiz:Q('Como enfatizar: “o que eu quero é viajar”?','Ce que je veux, c’est voyager.',['Ce qui je veux, c’est voyager.','Ce que je veux, il est voyager.','Que je veux, c’est voyager.'],'Ce que (objeto)…, c’est… é a estrutura de ênfase.')},
 'b2-nominalisation':{intro:'A nominalização é típica de manchetes e reuniões: la mise en place, la prise de décision, la hausse des prix.',lines:[
  L('Hausse des prix : les Français inquiets.','Alta dos preços: os franceses preocupados.','Manchetes usam substantivos em vez de verbos e cortam o verbo être: Hausse des prix.','neutro'),
  L('La mise en place prendra du temps.','A implantação vai levar tempo.','La mise en place é a implantação de um projeto ou sistema. Prendre du temps é levar tempo.','neutro'),
  L('Après discussion, on a décidé d’attendre.','Depois de conversar, decidimos esperar.','Après + substantivo.'),
  L('La prise de décision est trop lente.','A tomada de decisão é lenta demais.','Prise de décision.','neutro')],
  quiz:Q('Como seria a manchete para “os preços subiram”?','Hausse des prix',['Les prix montés','Montée prixs','Prix haussant'],'Manchetes nominalizam: hausse des prix = alta dos preços.')},
 'b2-participes':{intro:'Particípios aparecem em textos e anúncios: Ayant terminé…, Une fois arrivé…, Vu la situation…',lines:[
  L('Une fois arrivé, envoie-moi un message.','Quando chegar, me manda uma mensagem.','Une fois + particípio é “assim que”: une fois arrivé (assim que chegar). Arrivé concorda com quem chega.'),
  L('Vu la situation, on annule.','Dada a situação, a gente cancela.','Vu + nome é “dada, considerando”: vu la situation. Antes do nome, vu não concorda.'),
  L('Ayant raté le train, il est venu en voiture.','Tendo perdido o trem, ele veio de carro.','Formal, mais escrito.','neutro'),
  L('Les billets achetés ne sont pas remboursés.','Os ingressos comprados não são reembolsados.','Particípio como adjetivo.','neutro')],
  quiz:Q('Como dizer “quando chegar, me liga” usando une fois?','Une fois arrivé, appelle-moi.',['Une fois arrivant, appelle-moi.','Une fois que arrivé, appelle-moi.','Un fois arrivé, appelle-moi.'],'Une fois + particípio passado = depois de/quando.')},
 'b2-actualite':{intro:'Falar de atualidades: T’as vu ce qui se passe ?, Ça fait polémique, D’après les médias…',lines:[
  L('T’as vu ce qui se passe en ce moment ?','Você viu o que está acontecendo agora?','T’as vu… ? abre conversa sobre uma notícia. Ce qui se passe = o que está acontecendo.'),
  L('Ça fait polémique.','Isso está gerando polêmica.','Faire polémique = gerar polêmica, causar controvérsia: ça fait polémique.'),
  L('D’après les médias, rien n’est confirmé.','Segundo a mídia, nada está confirmado.','D’après = segundo.','neutro'),
  L('J’ai entendu ça à la radio ce matin.','Ouvi isso no rádio hoje de manhã.','À la radio.')],
  quiz:Q('Como dizer “isso está gerando polêmica”?','Ça fait polémique.',['Ça fait une polémie.','Ça crée polémiquement.','C’est polémiqué.'],'Faire polémique é gerar polêmica: ça fait polémique. Une polémique é feminino.')},
 'b2-registres':{intro:'O francês muda muito de registro: soutenu (formal), courant (neutro), familier (informal). Ex.: Je ne sais pas / Je sais pas / Chais pas.',lines:[
  L('Je ne sais pas.','Não sei.','Je ne sais pas, com o ne, é o registro cuidado, do escrito ou de uma situação formal.','neutro'),
  L('J’sais pas.','Sei lá.','Na fala familiar, cai o ne e o e de je: j’sais pas, que soa “chê pa”.','gíria'),
  L('Il bosse comme un dingue.','Ele trabalha feito louco.','Familier: bosser, dingue.','gíria'),
  L('Il travaille énormément.','Ele trabalha muitíssimo.','Énormément é “muitíssimo”, registro neutro. Familiar: il bosse grave.','neutro')],
  quiz:Q('Qual destas frases é do registro familiar (informal)?','J’ai pas de thunes.',['Je n’ai pas d’argent.','Je ne dispose pas de fonds.','Je suis démuni.'],'Thunes = grana, e a queda do ne marcam o registro familiar.')},
 'b2-expressions':{intro:'Expressões imagéticas do dia a dia: avoir le cafard (estar pra baixo), poser un lapin (dar bolo), coûter les yeux de la tête.',lines:[
  L('Il m’a posé un lapin.','Ele me deu um bolo.','Poser un lapin à quelqu’un é marcar e não aparecer: dar o bolo.'),
  L('J’ai le cafard.','Tô pra baixo.','Avoir le cafard é estar pra baixo, melancólico. Un cafard também é uma barata.'),
  L('Ça coûte les yeux de la tête.','Custa os olhos da cara.','Mesma imagem que em português.'),
  L('Il pleut des cordes.','Está chovendo canivetes.','Pleuvoir des cordes.')],
  quiz:Q('O que significa “Elle m’a posé un lapin”?','Ela me deu um bolo, não apareceu.',['Ela me deu um coelho.','Ela me fez uma pergunta.','Ela me deu um presente.'],'Poser un lapin à quelqu’un é marcar e não aparecer: dar o bolo.')},
 'b2-essai':{intro:'O ensaio é escrito, mas na prova oral os mesmos marcadores aparecem: Tout d’abord…, D’une part… d’autre part…, En somme…',lines:[
  L('Tout d’abord, posons le problème.','Antes de tudo, vamos colocar o problema.','Tout d’abord abre a argumentação. Posons é o imperativo de nous: posons le problème (vamos colocar o problema).','neutro'),
  L('D’une part, c’est utile ; d’autre part, c’est coûteux.','Por um lado é útil; por outro, é caro.','D’une part… d’autre part… opõe dois lados. Coûteux é caro, no registro cuidado.','neutro'),
  L('En somme, les avantages l’emportent.','Em suma, as vantagens prevalecem.','L’emporter = prevalecer.','neutro'),
  L('Bref, pour moi c’est clair.','Enfim, para mim está claro.','Versão falada da conclusão.')],
  quiz:Q('Como dizer “em suma, as vantagens prevalecem”?','En somme, les avantages l’emportent.',['En somme, les avantages emportent.','En sommet, les avantages gagnent.','En somme, les avantages gagnent.'],'En somme resume; l’emporter é prevalecer, vencer: les avantages l’emportent.')},
 'b2-synthese':{intro:'Reformular na fala: Autrement dit…, En gros…, Si je résume…, Ce que tu veux dire, c’est que…',lines:[
  L('Autrement dit, on recommence tout.','Em outras palavras, começamos tudo de novo.','Autrement dit é “ou seja, em outras palavras”, e reformula o que veio antes.','neutro'),
  L('En gros, c’est trop cher.','Basicamente, é caro demais.','En gros = basicamente, resumindo, na fala: en gros, c’est trop cher.'),
  L('Si je résume, on part lundi.','Resumindo, a gente sai na segunda.','Si je résume = resumindo.'),
  L('Ce que tu veux dire, c’est que t’es pas d’accord ?','O que você quer dizer é que não concorda?','Reformula para confirmar.')],
  quiz:Q('Como reformular: “em outras palavras, não temos dinheiro”?','Autrement dit, on n’a pas d’argent.',['Autrement dire, on n’a pas d’argent.','Dit autrement que, on a pas argent.','Autre mot, on n’a pas d’argent.'],'Autrement dit reformula. Na negação, de substitui de l’: on n’a pas d’argent.')},
 'b2-debat-oral':{intro:'Tomar a palavra: Je peux me permettre ?, Si je peux me permettre…, Laisse-moi finir !, Je rebondis sur ce que tu dis.',lines:[
  L('Si je peux me permettre…','Se me permite…','Si je peux me permettre… é uma entrada educada antes de discordar ou corrigir alguém.','neutro'),
  L('Laisse-moi finir !','Me deixa terminar!','Laisse-moi finir ! é o pedido para não ser interrompido. Formal: Permettez-moi de terminer.'),
  L('Je rebondis sur ce que tu viens de dire.','Aproveito o que você acabou de dizer.','Rebondir sur = retomar a ideia.','neutro'),
  L('Là, on tourne en rond.','Aí a gente está andando em círculos.','Tourner en rond = não avançar.')],
  quiz:Q('Alguém interrompe você num debate. O que diz?','Laisse-moi finir !',['Laisse-moi terminer de finir !','Me laisse finir !','Laisse-me finir !'],'No imperativo afirmativo, o pronome vem depois: laisse-moi.')},
 'b2-temps-simultaneite':{intro:'Simultaneidade na fala: pendant que, au moment où, dès que, alors que (enquanto, sendo que).',lines:[
  L('Dès que j’arrive, je t’appelle.','Assim que eu chegar, te ligo.','Dès que = assim que. Na fala, com o presente: dès que j’arrive, je t’appelle.'),
  L('Pendant que tu cuisines, je mets la table.','Enquanto você cozinha, eu ponho a mesa.','Pendant que (enquanto) pede indicativo. Mettre la table é pôr a mesa.'),
  L('Il est parti au moment où je suis arrivé.','Ele saiu no momento em que eu cheguei.','Au moment où.','neutro'),
  L('Il se plaint alors qu’il a tout.','Ele reclama sendo que tem tudo.','Alors que = sendo que (contraste).')],
  quiz:Q('Como dizer “ele reclama, sendo que tem tudo”?','Il se plaint alors qu’il a tout.',['Il se plaint pendant qu’il a tout.','Il se plaint dès qu’il a tout.','Il se plaint alors qu’il ait tout.'],'Alors que = sendo que, quando na verdade (contraste), com indicativo.')},
 'b2-condition':{intro:'Condições na fala: à moins que, pourvu que, à condition de, sauf si.',lines:[
  L('On y va, sauf s’il pleut.','A gente vai, a menos que chova.','Sauf si (exceto se) pede indicativo: sauf s’il pleut. Si vira s’ antes de il.'),
  L('Je viens, à condition de partir tôt.','Eu vou, desde que a gente saia cedo.','À condition de + infinitivo quando o sujeito é o mesmo; com outro sujeito: à condition qu’on parte tôt.'),
  L('Pourvu qu’il fasse beau demain !','Tomara que faça sol amanhã!','Pourvu que = tomara que.'),
  L('À moins que tu préfères rester ?','A menos que você prefira ficar?','À moins que + subjuntivo.','neutro')],
  quiz:Q('Qual condição é a mais comum na fala: “a gente vai, a menos que chova”?','On y va, sauf s’il pleut.',['On y va, sauf qu’il pleuve.','On y va, à moins qu’il pleut.','On y va, sauf il pleut.'],'Sauf si + indicativo é a forma falada. À moins que pede subjuntivo.')},
 'b2-consequence':{intro:'Consequência na fala: du coup, tellement… que, si bien que, résultat :',lines:[
  L('J’étais tellement crevé que je me suis endormi.','Eu estava tão morto que caí no sono.','Tellement + adjetivo + que = tão… que: tellement crevé que… S’endormir é pegar no sono.'),
  L('Résultat : on a raté le train.','Resultado: perdemos o trem.','Résultat : no começo da frase anuncia a consequência, como “resultado:” em português.'),
  L('Il a plu toute la journée, du coup on est restés.','Choveu o dia inteiro, então a gente ficou.','Du coup = por isso.'),
  L('Il a menti, si bien que personne ne le croit.','Ele mentiu, de modo que ninguém acredita nele.','Si bien que, mais formal.','neutro')],
  quiz:Q('Como dizer “eu estava tão cansado que dormi no sofá”?','J’étais tellement fatigué que j’ai dormi sur le canapé.',['J’étais si fatigué de que j’ai dormi sur le canapé.','J’étais tant fatigué que dormi sur le canapé.','J’étais tellement de fatigué qu’ai dormi.'],'Tellement + adjetivo + que = tão… que. O imparfait descreve o estado (j’étais), e o passé composé traz o fato.')},
 'b2-relatifs-composes':{intro:'Lequel, auquel, duquel soam formais; na fala aparecem em frases fixas: C’est pour ça que…, La raison pour laquelle…',lines:[
  L('C’est la raison pour laquelle je suis parti.','É o motivo pelo qual eu saí.','Depois de preposição, o relativo é lequel e concorda: la raison pour laquelle (feminino).','neutro'),
  L('Le projet auquel je pense est risqué.','O projeto em que estou pensando é arriscado.','Penser à + lequel vira auquel: le projet auquel je pense = o projeto em que estou pensando.','neutro'),
  L('Lequel tu préfères ?','Qual você prefere?','Lequel como pergunta, bem falado.'),
  L('C’est le film dont tout le monde parle.','É o filme de que todo mundo fala.','Na fala, dont é mais comum que duquel.')],
  quiz:Q('Na loja, duas camisas. Como perguntar “qual você prefere?”','Laquelle tu préfères ?',['Lequel chemise tu préfères ?','Quelle tu préfères laquelle ?','Laquelle que tu préfères ?'],'Lequel concorda com a coisa: chemise é feminino, então laquelle. Para dois sapatos: lesquelles.')},
 'b2-negation-complexe':{intro:'Negações complexas na fala: ni l’un ni l’autre, pas du tout, sans que, plus jamais.',lines:[
  L('Ni l’un ni l’autre.','Nem um nem outro.','Ni l’un ni l’autre = nem um nem outro. Com verbo, o ne volta: je n’aime ni l’un ni l’autre.'),
  L('Pas du tout !','De jeito nenhum!','Pas du tout ! ou Absolument pas ! = de jeito nenhum.'),
  L('Il est parti sans que je le voie.','Ele saiu sem que eu visse.','Sans que + subjuntivo.','neutro'),
  L('Plus jamais ça !','Nunca mais!','Expressão de quem não repete algo ruim.')],
  quiz:Q('Perguntam se você prefere chá ou café, e você não quer nenhum. O que diz?','Ni l’un ni l’autre.',['Ni un ni deux.','Pas l’un pas l’autre.','Ni le un ni le autre.'],'Ni l’un ni l’autre = nem um nem outro. Com feminino: ni l’une ni l’autre.')},
 'b2-se-faire':{intro:'Se faire e se laisser na fala: Je me suis fait avoir (fui enganado), Il s’est fait virer (foi demitido), Laisse-toi aller.',lines:[
  L('Je me suis fait avoir.','Fui enganado.','Se faire avoir é cair num golpe, ser enganado: je me suis fait avoir.','gíria'),
  L('Il s’est fait virer.','Ele foi demitido.','Se faire virer é ser demitido, informal. Virer é mandar embora; neutro: être licencié.','gíria'),
  L('Je me suis fait couper les cheveux.','Cortei o cabelo (no salão).','Se faire + infinitivo = mandar fazer.'),
  L('Laisse-toi aller, profite !','Se solta, aproveita!','Se laisser aller = relaxar.')],
  quiz:Q('O que significa “Il s’est fait virer”?','Ele foi demitido.',['Ele se virou sozinho.','Ele mudou de direção.','Ele foi promovido.'],'Se faire virer é ser demitido, informal. Se faire + infinitivo mostra o que aconteceu com o sujeito.')},
 'b2-reunion':{intro:'Conduzir uma reunião: On fait un tour de table ?, On passe au point suivant, On fait le point (balanço).',lines:[
  L('On fait un tour de table ?','Vamos fazer uma rodada para todos falarem?','Un tour de table é quando cada pessoa fala na sua vez, comum no começo de reuniões.','neutro'),
  L('On passe au point suivant.','Vamos ao próximo ponto.','On passe au point suivant muda de assunto na reunião: vamos ao próximo item da pauta.','neutro'),
  L('Faisons le point.','Vamos fazer um balanço.','Faire le point = avaliar a situação.','neutro'),
  L('On en reparle la semaine prochaine.','A gente volta a isso na semana que vem.','Adiar o assunto.')],
  quiz:Q('Como propor “vamos fazer um balanço da situação”?','Faisons le point.',['Faisons le pont.','Faisons un point final.','Mettons le point.'],'Faire le point é fazer um balanço. Faisons é o imperativo de nous: faisons le point.')},
 'b2-lettre-formelle':{intro:'Carta formal francesa: Madame, Monsieur, Je vous prie d’agréer…, Dans l’attente de votre réponse…',lines:[
  L('Madame, Monsieur,','Prezados senhores,','Madame, Monsieur, abre a carta formal quando não se sabe o nome. Fecha-se com uma fórmula de cortesia.','neutro'),
  L('Je vous écris au sujet de ma commande.','Escrevo a respeito do meu pedido.','Au sujet de é “a respeito de”. Ma commande é o meu pedido numa loja.','neutro'),
  L('Dans l’attente de votre réponse, …','No aguardo de sua resposta, …','Fórmula de fecho.','neutro'),
  L('Veuillez agréer mes salutations distinguées.','Atenciosamente.','Fecho formal clássico.','neutro')],
  quiz:Q('Como começar uma carta formal quando não se sabe o nome do destinatário?','Madame, Monsieur,',['Cher ami,','Salut à vous,','Bonjour les gens,'],'Madame, Monsieur, com vírgula, abre a carta formal sem nome. Com nome: Madame Dupont,')},
 'b2-negociation':{intro:'Negociar: On peut trouver un terrain d’entente, Je suis prêt à faire un effort, Ça me paraît raisonnable.',lines:[
  L('On peut trouver un terrain d’entente.','Podemos chegar a um acordo.','Un terrain d’entente é um meio-termo em que os dois lados concordam.','neutro'),
  L('Je suis prêt à faire un geste.','Estou disposto a ceder um pouco.','Faire un geste é fazer uma concessão, como um desconto. Être prêt à + infinitivo = estar disposto a.','neutro'),
  L('Ça me paraît raisonnable.','Me parece razoável.','Aceitação.','neutro'),
  L('Là, c’est non négociable.','Aí, não tem negociação.','Ponto inegociável.')],
  quiz:Q('Como dizer “estou disposto a fazer uma concessão”?','Je suis prêt à faire un geste.',['Je suis prêt de faire un geste.','Je suis prêt à faire un signe.','Je suis prêt pour un geste de faire.'],'Faire un geste = ceder, fazer um gesto de boa vontade.')},
 'b2-ecologie':{intro:'Ecologia no debate: le réchauffement climatique, la transition, il faut qu’on change nos habitudes, c’est l’affaire de tous.',lines:[
  L('Il faut qu’on change nos habitudes.','Precisamos mudar nossos hábitos.','Il faut que pede subjonctif: qu’on change. Com on, o verbo fica na 3ª pessoa do singular.'),
  L('C’est l’affaire de tous.','É responsabilidade de todos.','C’est l’affaire de tous (é responsabilidade de todos) aparece muito em campanhas e editoriais.','neutro'),
  L('Je prends le vélo, c’est plus écolo.','Vou de bicicleta, é mais ecológico.','Écolo = écologique.','gíria'),
  L('On ne peut plus faire comme si de rien n’était.','Não dá mais para fingir que nada está acontecendo.','Comme si de rien n’était.')],
  quiz:Q('O que significa “écolo” na fala?','Ecológico, ou alguém ecologista.',['Escola.','Eco de som.','Econômico.'],'Écolo = écologique / écologiste, informal.')},
 'b2-numerique':{intro:'Vida digital: scroller, liker, être accro à son portable, la déconnexion.',lines:[
  L('Je suis accro à mon portable.','Sou viciado no celular.','Accro (de accroché) é viciado: accro à + coisa. Le portable é o celular.'),
  L('J’ai passé la soirée à scroller.','Passei a noite rolando a tela.','Passer + tempo + à + infinitivo: j’ai passé la soirée à scroller. Scroller vem do inglês to scroll.','gíria'),
  L('Il faut savoir déconnecter.','É preciso saber desconectar.','Déconnecter = se desligar.','neutro'),
  L('C’est parti en vrille sur les réseaux.','Isso saiu do controle nas redes.','Partir en vrille = sair do controle.','gíria')],
  quiz:Q('Como dizer “sou viciado no celular”?','Je suis accro à mon portable.',['Je suis accroché mon portable.','Je suis vicié au portable.','J’ai accro le portable.'],'Accro à + coisa é viciado em: je suis accro à mon portable. Accro vem de accroché (preso).')},
 'b2-education':{intro:'Escola e universidade em debate: le bac, redoubler (repetir de ano), le système est à bout de souffle (esgotado).',lines:[
  L('Il a redoublé sa troisième.','Ele repetiu o nono ano.','Redoubler é repetir o ano. La troisième é o último ano do collège, por volta dos 14 a 15 anos.','neutro'),
  L('Le bac, c’est vraiment stressant.','O bac (exame final do ensino médio) é muito estressante.','Le bac (baccalauréat) é o exame final do ensino médio na França, que dá acesso à faculdade.'),
  L('Le système est à bout de souffle.','O sistema está esgotado.','À bout de souffle = sem fôlego.','neutro'),
  L('Les profs sont débordés.','Os professores estão sobrecarregados.','Profs = professeurs.')],
  quiz:Q('O que significa “redoubler” na escola francesa?','Repetir de ano.',['Dobrar a matéria.','Ter aulas em dobro.','Fazer recuperação.'],'Redoubler é repetir de ano. Quem repete é un redoublant; passar de ano é passer en classe supérieure.')}
};
// Mais duas falas por lição, só para ler e ouvir (natural-fr-b2-more.js).
for(const [id,more] of Object.entries(NATURAL_FR_B2_MORE))if(NATURAL_FR_B2[id])NATURAL_FR_B2[id].more=more;
