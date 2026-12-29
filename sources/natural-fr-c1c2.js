// Francês C1 e C2: como o ponto de cada lição aparece na fala e na escrita reais, com o registro marcado.
// Mesmo formato de natural-fr-a1.js. Em lições de escrita (pontuação, acordos, ditado), as falas mostram
// onde o ponto aparece no uso, por exemplo na fala que soa igual e se escreve diferente.
import {NATURAL_FR_C1C2_MORE} from './natural-fr-c1c2-more.js';
const L=(fr,pt,note,reg='informal')=>({source:fr,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
export const NATURAL_FR_C1C2={
 // ===== C1 =====
 'c1-inversion':{intro:'A inversão estilística aparece na escrita e em fórmulas: Peut-être viendra-t-il, Sans doute a-t-il raison, Ainsi soit-il. Na fala, se diz Peut-être qu’il viendra.',lines:[
  L('Peut-être qu’il viendra, on verra.','Talvez ele venha, vamos ver.','Versão falada: peut-être que + frase normal.'),
  L('Peut-être viendra-t-il demain.','Talvez ele venha amanhã.','Versão escrita: inversão depois de peut-être.','neutro'),
  L('À peine était-il arrivé qu’il repartait.','Mal tinha chegado e já ia embora.','À peine + inversão + que é literário: mal tinha chegado e já ia embora.','neutro'),
  L('Toujours est-il qu’on n’a rien reçu.','O fato é que não recebemos nada.','Toujours est-il que (o fato é que) volta ao ponto principal, com inversão fixa.','neutro')],
  quiz:Q('Na conversa, como dizer “talvez ela tenha razão”?','Peut-être qu’elle a raison.',['Peut-être a-t-elle raison, quoi.','Peut-être elle a-t-elle raison.','Peut-être qu’a-t-elle raison.'],'Na fala, peut-être que + ordem normal. A inversão é escrita.')},
 'c1-subj-nuances':{intro:'Nuances do subjuntivo: Je ne pense pas que ce soit…, le seul qui puisse…, quoi qu’il en soit.',lines:[
  L('C’est le seul qui puisse nous aider.','É o único que pode nos ajudar.','Depois de le seul, le premier ou um superlativo, a relativa pede subjonctif: le seul qui puisse.','neutro'),
  L('Quoi qu’il en soit, on avance.','Seja como for, a gente segue.','Quoi qu’il en soit (seja como for) encerra uma dúvida e segue em frente. Soit é o subjonctif de être.'),
  L('Je ne suis pas sûr que ce soit une bonne idée.','Não tenho certeza de que seja uma boa ideia.','Ne pas être sûr que pede subjonctif, porque expressa dúvida.','neutro'),
  L('Qu’il pleuve ou non, on y va.','Chova ou não, a gente vai.','Que… ou non + subjonctif é “chova ou não”: qu’il pleuve ou non.')],
  quiz:Q('Como dizer “seja como for, vamos tentar”?','Quoi qu’il en soit, on va essayer.',['Quoi qu’il en est, on va essayer.','Quoique il en soit, on va essayer.','Quoi il en soit, on essaye.'],'Quoi qu’il en soit é uma fórmula fixa com subjuntivo.')},
 'c1-connecteurs-logiques':{intro:'Articulações avançadas: en revanche, or (ora), dès lors, quand bien même, il n’en reste pas moins que.',lines:[
  L('En revanche, le prix a baissé.','Em compensação, o preço caiu.','En revanche (em compensação) apresenta o outro lado, muitas vezes positivo. Na fala, também se ouve par contre.','neutro'),
  L('Or, personne ne l’avait prévenu.','Ora, ninguém o tinha avisado.','Or (ora) traz o fato que muda o raciocínio. Não confunda com or (ouro) nem com hors (fora).','neutro'),
  L('Il n’en reste pas moins que c’est risqué.','Não deixa de ser arriscado.','Il n’en reste pas moins que (não deixa de ser) é uma concessão forte e formal.','neutro'),
  L('Après, c’est toi qui vois.','Depois, você que sabe.','Après, na fala, abre uma ressalva; c’est toi qui vois deixa a decisão com o outro.')],
  quiz:Q('No fim de um conselho, como dizer “mas você que sabe” do jeito falado?','Après, c’est toi qui vois.',['Après, c’est toi qui sais.','Ensuite, tu vois toi.','Après, c’est à toi voir.'],'Après, c’est toi qui vois: après abre a ressalva, e c’est toi qui vois deixa a decisão com o outro.')},
 'c1-collocations':{intro:'Colocações soam nativas: prendre une décision, poser une question, faire une erreur, nourrir un espoir.',lines:[
  L('Il faut prendre une décision.','É preciso tomar uma decisão.','Decisão se toma com prendre: prendre une décision. Il faut + infinitivo = é preciso.','neutro'),
  L('Je peux te poser une question ?','Posso te fazer uma pergunta?','Em francês, pose-se uma pergunta: poser une question. Faire une question é um erro comum de quem fala português.'),
  L('Elle a fait une gaffe.','Ela fez uma gafe.','Faire une gaffe é cometer uma gafe. Une gaffe é feminino.'),
  L('On a pris du retard.','A gente se atrasou.','Prendre du retard é atrasar-se num trabalho ou projeto.')],
  quiz:Q('Qual colocação está correta?','poser une question',['faire une question','mettre une question','donner une question'],'Em francês, pose-se uma pergunta: poser une question. Faire une question é calco do português.')},
 'c1-faux-amis':{intro:'Falsos amigos traem o brasileiro: attendre (esperar), le parent (pai/mãe), la salle (sala/salão), le compte (conta bancária), l’apparat.',lines:[
  L('Je t’attends en bas.','Te espero lá embaixo.','Attendre é esperar, não atender. En bas é “lá embaixo”, como na portaria do prédio.'),
  L('Mes parents viennent dimanche.','Meus pais vêm domingo.','Les parents são os pais; parentes são la famille ou des proches. Dimanche sem artigo é “neste domingo”.'),
  L('Ce film est vraiment terrible !','Esse filme é incrível!','Na fala, terrible pode ser elogio: incrível! O tom e o contexto decidem.','gíria'),
  L('J’ai une course à faire.','Tenho uma coisa para resolver na rua.','Course = tarefa, compra, não só corrida.')],
  quiz:Q('Um amigo diz “Ce concert était terrible !” animado. O que quis dizer?','Que o show foi incrível.',['Que o show foi horrível.','Que o show assustou.','Que o show foi longo.'],'Na fala jovem, terrible pode significar incrível. O tom decide.')},
 'c1-humour-ironie':{intro:'Ironia francesa é seca: Super, merci !, C’est malin !, Bravo, quel génie !',lines:[
  L('C’est malin !','Que esperto… (irônico)','C’est malin ! (que esperto!), dito com ironia, critica uma bobagem que alguém fez.'),
  L('Super, il manquait plus que ça !','Ótimo, só faltava essa!','Il manquait plus que ça = era só o que faltava.'),
  L('Bravo, quel talent !','Parabéns, que talento! (irônico)','Bravo, quel talent ! com tom irônico critica uma trapalhada.'),
  L('On n’est pas sortis de l’auberge.','A gente não vai sair dessa tão cedo.','Ne pas être sorti de l’auberge é ainda ter muitos problemas pela frente.')],
  quiz:Q('Seu amigo derrubou café no notebook. Você diz “C’est malin !”. Qual o sentido?','Irônico: que bobagem, que descuido.',['Elogio: que esperto!','Pergunta: é maligno?','Consolo: está tudo bem.'],'C’est malin ! com tom irônico critica algo tolo.')},
 'c1-analyse-texte':{intro:'Comentar um texto em francês tem fórmulas: L’auteur souligne que…, Il s’agit de…, On peut se demander si…',lines:[
  L('Il s’agit d’un texte argumentatif.','Trata-se de um texto argumentativo.','Il s’agit de (trata-se de) é sempre impessoal: o sujeito é il, nunca le texte.','neutro'),
  L('L’auteur souligne que la situation empire.','O autor ressalta que a situação piora.','Souligner que é ressaltar. Empirer é piorar, e o contrário é s’améliorer.','neutro'),
  L('On peut se demander si c’est vraiment le cas.','Podemos nos perguntar se é mesmo o caso.','On peut se demander si… problematiza: podemos nos perguntar se…','neutro'),
  L('En gros, il dit que ça marche pas.','Basicamente, ele diz que não funciona.','En gros (basicamente) resume o texto na fala. Ça marche pas = não funciona.')],
  quiz:Q('Como começar a análise: “trata-se de um artigo de opinião”?','Il s’agit d’un article d’opinion.',['C’est s’agit d’un article d’opinion.','Il agit d’un article d’opinion.','Il s’agit un article d’opinion.'],'Il s’agit de = trata-se de. Sempre com il impessoal.')},
 'c1-academique':{intro:'O francês acadêmico: Nous verrons dans un premier temps…, Il convient de…, Force est de constater que…',lines:[
  L('Il convient de nuancer ce propos.','Convém nuançar essa afirmação.','Il convient de + infinitivo é “convém”, cauteloso e formal. Ce propos é “essa afirmação”.','neutro'),
  L('Force est de constater que la situation n’a pas évolué.','É forçoso constatar que a situação não evoluiu.','Force est de constater que é uma fórmula fixa, sem artigo: é forçoso constatar que.','neutro'),
  L('Dans un premier temps, nous verrons…','Num primeiro momento, veremos…','Dans un premier temps anuncia a primeira parte do plano.','neutro'),
  L('Bon, pour faire simple…','Bom, para simplificar…','Pour faire simple (para simplificar) anuncia uma explicação mais fácil.')],
  quiz:Q('Qual fórmula acadêmica significa “é forçoso constatar que”?','Force est de constater que…',['Il est force de constater que…','C’est force constater que…','Il force de constater…'],'Force est de constater que… é fixa e sem artigo. Aparece em textos acadêmicos e editoriais.')},
 'c1-oral-formel':{intro:'Exposição oral e negociação: Permettez-moi de…, Je me permettrai d’insister, Si vous le voulez bien…',lines:[
  L('Si vous le voulez bien, passons au point suivant.','Se estiverem de acordo, vamos ao próximo ponto.','Si vous le voulez bien (se me permitem) conduz a reunião com cortesia. Passons é o imperativo de nous.','neutro'),
  L('Permettez-moi d’insister sur ce point.','Permitam-me insistir neste ponto.','Permettez-moi de + infinitivo pede licença com formalidade. Insister sur = insistir em.','neutro'),
  L('Je vous remercie de votre attention.','Agradeço a atenção de vocês.','Je vous remercie de votre attention fecha uma apresentação formal.','neutro'),
  L('Je vous rejoins tout à fait.','Concordo plenamente com você.','Rejoindre quelqu’un, num debate, é concordar plenamente.','neutro')],
  quiz:Q('Numa reunião formal, como dizer “concordo plenamente com o senhor”?','Je vous rejoins tout à fait.',['Je vous joins tout à fait.','Je suis rejoint avec vous.','Je vous accorde de tout.'],'Rejoindre quelqu’un = concordar com alguém.')},
 'c1-francophonie':{intro:'O francês varia no mundo: no Québec, char (carro), magasiner (fazer compras), c’est correct (tudo bem); na Bélgica, septante (70).',lines:[
  L('On va magasiner samedi ?','Vamos fazer compras sábado?','No Quebec, magasiner é fazer compras; na França, faire du shopping ou faire les magasins.','gíria'),
  L('C’est correct, pas de problème.','Tudo bem, sem problema.','No Quebec, c’est correct é “tudo bem, está ok”. Na França, correct quer dizer apenas “correto, aceitável”.'),
  L('Il a septante ans.','Ele tem setenta anos.','Septante (70) se usa na Bélgica e na Suíça. Na França: soixante-dix.','neutro'),
  L('Il fait frette à matin !','Tá um frio danado hoje de manhã!','Québec: frette = muito frio; à matin = de manhã.','gíria')],
  quiz:Q('No Québec, “magasiner” significa:','Fazer compras.',['Ler revistas.','Trabalhar numa loja.','Guardar coisas.'],'Magasiner = faire du shopping, no Québec.')},
 'c1-litterature':{intro:'Figuras literárias aparecem na fala também: c’est pas la mer à boire (litote), je meurs de faim (hipérbole).',lines:[
  L('C’est pas la mer à boire.','Não é nenhum bicho de sete cabeças.','Litote: diz menos para dizer que é fácil.'),
  L('Je meurs de faim !','Tô morrendo de fome!','Je meurs de faim é uma hipérbole: exagera para dar força. Mourir no presente: je meurs.'),
  L('Il n’est pas bête.','Ele não é bobo (é bem esperto).','Il n’est pas bête é uma litote: diz pouco para elogiar, ele é bem esperto.'),
  L('Le temps est un voleur.','O tempo é um ladrão.','A metáfora identifica uma coisa com outra sem comme: le temps est un voleur.','neutro')],
  quiz:Q('Qual figura é “Ce n’est pas mauvais” para dizer que algo é muito bom?','Litote.',['Hipérbole.','Metáfora.','Antítese.'],'A litote diz menos para sugerir mais: ce n’est pas mauvais quer dizer “é muito bom”.')},
 'c1-debat-idees':{intro:'Debate de ideias: Je me fais l’avocat du diable, Ça ne tient pas la route, Ce n’est pas si simple.',lines:[
  L('Je vais me faire l’avocat du diable.','Vou bancar o advogado do diabo.','Se faire l’avocat du diable é defender o lado contrário só para testar o argumento.'),
  L('Ton argument ne tient pas la route.','Seu argumento não se sustenta.','Ne pas tenir la route = não se sustentar.'),
  L('C’est pas si simple que ça.','Não é tão simples assim.','C’est pas si simple que ça nuança: não é tão simples assim.'),
  L('On est d’accord sur le fond.','Concordamos no essencial.','Sur le fond é “no essencial”; sur la forme, nos detalhes.','neutro')],
  quiz:Q('Como dizer “esse argumento não se sustenta”?','Cet argument ne tient pas la route.',['Cet argument ne tient pas le chemin.','Cet argument ne marche pas la route.','Cet argument tient pas debout la route.'],'Ne pas tenir la route = não se sustentar. Também: ça ne tient pas debout.')},
 'c1-concession-soutenue':{intro:'Concessão formal: quoi que tu fasses, quelque difficile que ce soit, si… que.',lines:[
  L('Quoi que tu fasses, je serai là.','Faça o que fizer, estarei aqui.','Quoi que, separado, é “o que quer que” e pede subjonctif: quoi que tu fasses. Fasses é o subjonctif de faire.','neutro'),
  L('Si fort qu’il soit, il a perdu.','Por mais forte que seja, ele perdeu.','Si + adjetivo + que + subjonctif é “por mais… que”: si fort qu’il soit.','neutro'),
  L('Où que tu ailles, appelle-moi.','Aonde quer que você vá, me liga.','Où que (aonde quer que) pede subjonctif: où que tu ailles.'),
  L('Il a beau essayer, ça marche pas.','Por mais que ele tente, não funciona.','Avoir beau + infinitivo é “por mais que”: il a beau essayer.')],
  quiz:Q('Como dizer na fala “por mais que eu tente, não consigo”?','J’ai beau essayer, j’y arrive pas.',['J’ai bien essayer, j’y arrive pas.','J’ai beau d’essayer, arrive pas.','Je suis beau essayer, j’arrive pas.'],'Avoir beau + infinitivo é “por mais que”: j’ai beau essayer. Y arriver é conseguir.')},
 'c1-conditionnel-journalistique':{intro:'O condicional jornalístico marca informação não confirmada: Le suspect aurait fui, Il y aurait trois blessés.',lines:[
  L('Il y aurait trois blessés.','Haveria três feridos (informação não confirmada).','O condicional da imprensa marca informação não confirmada: il y aurait trois blessés (haveria três feridos).','neutro'),
  L('Le ministre aurait démissionné.','O ministro teria renunciado.','Le ministre aurait démissionné = o ministro teria renunciado (ainda não confirmado).','neutro'),
  L('Selon nos informations, l’accord serait signé lundi.','Segundo nossas informações, o acordo seria assinado na segunda.','O condicional da imprensa marca informação não confirmada: l’accord serait signé.','neutro'),
  L('Paraît qu’il aurait démissionné.','Dizem que ele teria renunciado.','Paraît que + condicional passado passa um boato: dizem que ele teria renunciado.')],
  quiz:Q('Na notícia “Le chanteur aurait quitté Paris”, o que o condicional indica?','Que a informação não está confirmada.',['Que ele vai sair de Paris.','Que ele queria sair.','Que ele saiu com certeza.'],'Condicional jornalístico = informação atribuída, não confirmada.')},
 'c1-refutation':{intro:'Refutar sem caricaturar: Je comprends l’argument, mais…, C’est vrai en partie, Encore faut-il que…',lines:[
  L('C’est vrai en partie, mais pas complètement.','É verdade em parte, mas não totalmente.','Em partie concede uma parte; mais pas complètement recusa o resto. Refutação sem confronto.','neutro'),
  L('Encore faut-il le prouver.','Ainda é preciso provar.','Encore faut-il… no início, com inversão, é “ainda é preciso…”: aponta a condição que falta.','neutro'),
  L('Tu caricatures un peu, là.','Aí você está caricaturando um pouco.','Caricaturer é exagerar a posição do outro. Là no fim marca o momento.'),
  L('Admettons, mais ça change rien.','Vamos supor, mas não muda nada.','Admettons (vamos admitir) concede para depois refutar.')],
  quiz:Q('Como dizer “ainda é preciso provar isso”?','Encore faut-il le prouver.',['Encore il faut le prouver.','Encore faut-il de le prouver.','Toujours faut-il prouver.'],'Encore faut-il… com inversão = ainda é preciso.')},
 'c1-participe-absolu':{intro:'O particípio absoluto é escrito e elegante: La nuit tombée, ils partirent. Na fala: Une fois la nuit tombée…',lines:[
  L('Le repas terminé, on est allés se promener.','Terminada a refeição, fomos passear.','Le repas terminé = terminada a refeição. O particípio concorda com repas (masculino).','neutro'),
  L('Une fois les enfants couchés, on a soufflé.','Depois que as crianças dormiram, a gente respirou.','Na fala, o particípio absoluto vira une fois que: une fois les enfants couchés, on a…'),
  L('Cela dit, je suis d’accord.','Dito isso, concordo.','Cela dit (dito isso) é muito comum para fazer uma ressalva.','neutro'),
  L('Tout bien considéré, c’est mieux ainsi.','Pensando bem, é melhor assim.','Tout bien considéré (pensando bem) dá um balanço final.','neutro')],
  quiz:Q('Qual fórmula significa “dito isso”?','Cela dit',['Ça dire','Cela disant','Dit cela'],'Cela dit (dito isso) aceita o que veio antes e apresenta uma ressalva.')},
 'c1-subj-imparfait-lecture':{intro:'O imperfeito do subjuntivo (qu’il fût, qu’il eût) só aparece na leitura literária. Na fala e na escrita atual, use o presente do subjuntivo.',lines:[
  L('Il fallait qu’il fût là.','Era preciso que ele estivesse lá (forma literária).','Fût é o subjonctif imparfait de être, só da escrita literária. Na fala: qu’il soit là.','neutro'),
  L('Il fallait qu’il soit là.','Era preciso que ele estivesse lá (forma atual).','Na fala atual, o subjonctif imparfait foi substituído pelo presente: il fallait qu’il soit là.','neutro'),
  L('Bien qu’il eût raison…','Embora ele tivesse razão… (forma literária)','Eût é o subjonctif imparfait, forma literária que hoje só se lê.','neutro'),
  L('Bien qu’il ait raison…','Embora ele tenha razão… (forma atual)','Ait é o subjonctif presente de avoir, a forma usada hoje depois de bien que.','neutro')],
  quiz:Q('Hoje, como se escreve “era preciso que ela viesse”?','Il fallait qu’elle vienne.',['Il fallait qu’elle vînt.','Il fallait qu’elle viendrait.','Il fallait qu’elle vient.'],'O imperfeito do subjuntivo (vînt) é literário; o uso atual é vienne.')},
 'c1-dont-ou-quoi':{intro:'Ce à quoi, ce dont na fala: C’est ce dont j’ai besoin, C’est ce à quoi je pensais, et le très courant: Tu vois ce que je veux dire ?',lines:[
  L('C’est exactement ce dont j’ai besoin.','É exatamente do que eu preciso.','Avoir besoin de pede ce dont: ce dont j’ai besoin (aquilo de que preciso).'),
  L('C’est pas ce à quoi je m’attendais.','Não é o que eu esperava.','S’attendre à pede ce à quoi: ce à quoi je m’attendais (o que eu esperava).'),
  L('Tu vois ce que je veux dire ?','Entende o que eu quero dizer?','Tu vois ce que je veux dire ? confere se o outro entendeu.'),
  L('Ce à quoi je pense, c’est au budget.','O que eu estou pensando é no orçamento.','Penser à pede ce à quoi: ce à quoi je pense, c’est au budget.','neutro')],
  quiz:Q('Como dizer “não era o que eu esperava”?','C’était pas ce à quoi je m’attendais.',['C’était pas ce que je m’attendais.','C’était pas ce dont je m’attendais.','C’était pas à ce que je m’attendais.'],'S’attendre à pede ce à quoi: ce à quoi je m’attendais. Na fala, o ne cai: c’était pas.')},
 'c1-editorial':{intro:'Editoriais usam pergunta retórica, ironia e fórmulas: Faut-il s’en étonner ?, On l’aura compris…, À qui profite le crime ?',lines:[
  L('Faut-il s’en étonner ?','Será que isso surpreende?','Faut-il s’en étonner ? é pergunta retórica: a resposta esperada é não. S’étonner de = espantar-se com.','neutro'),
  L('On l’aura compris, rien ne changera.','Como se vê, nada vai mudar.','On l’aura compris (como se terá entendido) usa o futur antérieur para dar uma conclusão já evidente.','neutro'),
  L('À qui profite le crime ?','A quem interessa isso?','À qui profite le crime ? é “a quem interessa isso?”: quem ganha com a situação.','neutro'),
  L('Bref, c’est du grand n’importe quoi.','Enfim, é um absurdo total.','C’est du grand n’importe quoi critica algo como absurdo total.')],
  quiz:Q('O que a pergunta retórica “Faut-il s’en étonner ?” sugere no editorial?','Que não é surpresa nenhuma.',['Que o autor está surpreso.','Que é preciso investigar.','Que ninguém sabe.'],'A pergunta retórica sugere a resposta: não, não surpreende.')},
 'c1-chiffres':{intro:'Comentar números: en hausse, en baisse, près d’un tiers, la moitié, ça a doublé, un sur deux.',lines:[
  L('Les prix ont quasiment doublé.','Os preços quase dobraram.','Quasiment é “quase”, um pouco mais falado que presque. Doubler é dobrar.'),
  L('Près d’un Français sur trois…','Quase um em cada três franceses…','X sur Y é “X em cada Y”: un Français sur trois. Près de = quase.','neutro'),
  L('Le chômage est en légère baisse.','O desemprego está em leve queda.','En baisse é em queda; en hausse, em alta. Légère = leve.','neutro'),
  L('C’est énorme !','É muita coisa!','C’est énorme ! reage a um número alto: é muita coisa!')],
  quiz:Q('Como dizer “um em cada dois estudantes”?','un étudiant sur deux',['un étudiant de deux','un étudiant pour deux','un de chaque deux étudiants'],'X sur Y é “X em cada Y”: un étudiant sur deux. Muito usado em estatísticas.')},
 'c1-certitude':{intro:'Graus de certeza: sans doute (provavelmente!), sûrement, sans aucun doute (com certeza), peut-être, j’en suis sûr.',lines:[
  L('Il viendra sans doute.','Ele provavelmente vem.','Sans doute = provavelmente, não certeza!'),
  L('Sans aucun doute.','Sem dúvida nenhuma.','Sans aucun doute é certeza total. Atenção: sans doute sozinho é só “provavelmente”.','neutro'),
  L('Il est sûrement en retard.','Ele deve estar atrasado.','Sûrement é “provavelmente”, não “com certeza”. Para certeza: certainement, sans aucun doute.'),
  L('J’en mettrais ma main à couper.','Eu ponho a mão no fogo.','J’en mettrais ma main à couper é “eu ponho a mão no fogo”: certeza absoluta.')],
  quiz:Q('“Il a sans doute oublié.” Qual é o grau de certeza?','Provável, não absoluto.',['Certeza absoluta.','Nenhuma chance.','Dúvida total.'],'Sans doute = provavelmente. Certeza é sans aucun doute.')},
 'c1-diplomatie':{intro:'Dizer não com tato: Ça va être compliqué, Je ne suis pas sûr que ce soit possible, Je vais voir ce que je peux faire.',lines:[
  L('Ça va être compliqué.','Vai ser complicado.','Ça va être compliqué, em resposta a um pedido, muitas vezes é um “não” educado.'),
  L('Je vais voir ce que je peux faire.','Vou ver o que posso fazer.','Je vais voir ce que je peux faire promete tentar sem garantir nada.'),
  L('Malheureusement, ce ne sera pas possible.','Infelizmente, não será possível.','Malheureusement abre uma recusa formal; ce ne sera pas possible é definitivo e educado.','neutro'),
  L('Je préfère ne pas m’engager.','Prefiro não me comprometer.','Ne pas fica junto antes do infinitivo: je préfère ne pas m’engager.','neutro')],
  quiz:Q('Um colega francês diz “Ça va être compliqué”. Na prática, isso costuma significar:','Um não educado.',['Um sim entusiasmado.','Que vai demorar um pouco.','Que é uma tarefa interessante.'],'Ça va être compliqué é uma recusa diplomática muito comum.')},
 'c1-synthese-note':{intro:'Nota de síntese: Il ressort de ces documents que…, Les auteurs s’accordent sur…, En définitive…',lines:[
  L('Il ressort de ces documents que…','Depreende-se desses documentos que…','Il ressort de… que (conclui-se de… que) apresenta a ideia que os documentos mostram juntos.','neutro'),
  L('Les auteurs s’accordent sur un point.','Os autores concordam num ponto.','S’accorder sur é concordar sobre algo. Na síntese, mostra onde os documentos se cruzam.','neutro'),
  L('En définitive, la question reste ouverte.','Em definitivo, a questão continua aberta.','En définitive é “afinal, no fim das contas”. Rester ouverte = continuar em aberto.','neutro'),
  L('Pour résumer, en deux mots…','Resumindo, em duas palavras…','En deux mots é “em poucas palavras”, versão oral da síntese.')],
  quiz:Q('Como dizer “depreende-se desses textos que…”?','Il ressort de ces textes que…',['Il sort de ces textes que…','Ces textes ressortent que…','Il ressort ces textes que…'],'Il ressort de… que = depreende-se de… que.')},
 'c1-entretien-avance':{intro:'Defender o percurso: Mon parcours m’a appris à…, J’ai su rebondir, Ce qui me motive, c’est…',lines:[
  L('Mon parcours m’a appris à m’adapter.','Minha trajetória me ensinou a me adaptar.','Mon parcours é a trajetória de estudo e trabalho. Apprendre à + infinitivo = aprender a.','neutro'),
  L('J’ai su rebondir après cet échec.','Soube me reerguer depois desse fracasso.','Rebondir é dar a volta por cima. J’ai su + infinitivo = soube, fui capaz de.','neutro'),
  L('Ce qui me motive, c’est le contact humain.','O que me motiva é o contato humano.','Ce qui…, c’est… destaca o sujeito: o que me motiva é…','neutro'),
  L('Je suis quelqu’un de rigoureux.','Sou uma pessoa rigorosa.','Quelqu’un de + adjetivo masculino: je suis quelqu’un de rigoureux, mesmo para mulheres.','neutro')],
  quiz:Q('Como dizer “soube dar a volta por cima”?','J’ai su rebondir.',['J’ai su rebondé.','J’ai rebondi su.','J’ai pu retourner dessus.'],'Rebondir = recuperar-se, dar a volta por cima.')},
 'c1-oral-spontane':{intro:'Fala espontânea: chais pas, t’as vu ?, genre, du coup, ben, quoi no fim da frase.',lines:[
  L('Ben, chais pas, moi.','Ah, sei lá, eu.','Ben marca hesitação, como “ah, bom”. Moi no fim reforça: “sei lá, eu”.','gíria'),
  L('T’as vu ? C’était ouf !','Você viu? Foi demais!','Ouf é verlan de fou: “louco, incrível”. Ouf ! sozinho também é “ufa!”.','gíria'),
  L('C’est genre à deux minutes.','É tipo a dois minutos.','Genre, na fala jovem, é “tipo”: c’est genre à deux minutes.','gíria'),
  L('C’était trop bien, quoi.','Foi bom demais, sabe.','Quoi no fim da frase é enchimento, como “sabe, enfim”.','gíria')],
  quiz:Q('Na gíria jovem, “C’était ouf !” significa:','Foi incrível, louco!',['Foi um alívio.','Foi cansativo.','Foi pouco.'],'Ouf é verlan de fou: c’était ouf = foi louco, incrível.')},
 'c1-idiomes':{intro:'Expressões do cotidiano: avoir la flemme (estar com preguiça), ça me fait une belle jambe (grande coisa), tomber dans les pommes (desmaiar).',lines:[
  L('J’ai la flemme de sortir.','Tô com preguiça de sair.','Avoir la flemme de + infinitivo é estar com preguiça de: j’ai la flemme de sortir.','gíria'),
  L('Il est tombé dans les pommes.','Ele desmaiou.','Tomber dans les pommes é desmaiar. Neutro: il s’est évanoui.'),
  L('Ça me fait une belle jambe !','Grande coisa! (não me ajuda em nada)','Ça me fait une belle jambe ! é irônico: “grande coisa, não me ajuda em nada”.'),
  L('Il a un poil dans la main.','Ele é muito preguiçoso.','Avoir un poil dans la main (ter um pelo na mão) é ser muito preguiçoso.')],
  quiz:Q('O que significa “J’ai la flemme”?','Estou com preguiça.',['Estou com febre.','Estou com fome.','Estou com raiva.'],'Avoir la flemme = estar sem vontade, com preguiça.')},
 'c1-registres-argot':{intro:'Gírias de todo dia: boulot (trabalho), bouquin (livro), bagnole (carro), fric (dinheiro), flic (policial), mec/meuf (cara/mulher).',lines:[
  L('J’ai oublié mon bouquin dans la bagnole.','Esqueci meu livro no carro.','Bouquin (livro) e bagnole (carro) são do registro familiar. Neutro: livre, voiture.','gíria'),
  L('Il gagne pas mal de fric.','Ele ganha uma boa grana.','Le fric é dinheiro, familiar; neutro: l’argent. Pas mal de = bastante.','gíria'),
  L('C’est un mec super sympa.','É um cara super legal.','Mec é “cara”, informal. Super sympa = super legal.','gíria'),
  L('J’ai trop de boulot cette semaine.','Tenho trabalho demais essa semana.','Trop de + nome é “demais”: trop de boulot. Boulot = trabalho.')],
  quiz:Q('Na gíria, “une bagnole” é:','um carro',['um barco','uma bolsa','uma casa'],'Bagnole é carro no registro familiar. Neutro: une voiture; formal: un véhicule.')},
 // ===== C2 =====
 'c2-subtilites-temps':{intro:'Valores dos tempos: o presente narrativo dá vida a histórias; o imperfeito de cortesia suaviza: Je voulais vous demander…',lines:[
  L('Je voulais vous demander un service.','Eu queria lhe pedir um favor.','O imparfait de cortesia suaviza o pedido: je voulais vous demander soa mais educado que je veux.','neutro'),
  L('Hier, je sors du métro, et là, qui je vois ?','Ontem, saio do metrô e aí, quem eu vejo?','O presente narrativo deixa o relato mais vivo: hier, je sors du métro et là, qui je vois ?'),
  L('Un pas de plus, et il tombait.','Um passo a mais e ele caía.','O imparfait aqui tem valor hipotético: mais um passo e ele cairia.','neutro'),
  L('Il était une fois…','Era uma vez…','Il était une fois… abre os contos de fadas com o imparfait: era uma vez.','neutro')],
  quiz:Q('Por que se diz “Je voulais vous demander…” em vez de “Je veux…”?','Por cortesia: o imperfeito suaviza o pedido.',['Porque o pedido já passou.','Porque a pessoa mudou de ideia.','Porque é mais informal.'],'O imperfeito de cortesia torna o pedido mais educado.')},
 'c2-accord-participe':{intro:'Na fala, muitos acordos do particípio não se ouvem; outros sim: La lettre que j’ai écrite (ouve-se o t), Les fleurs que j’ai cueillies (não se ouve).',lines:[
  L('La lettre que je t’ai écrite.','A carta que te escrevi.','Que retoma la lettre antes do verbo: écrite concorda, e o t final passa a soar.','neutro'),
  L('Les décisions qu’on a prises.','As decisões que tomamos.','Que retoma les décisions antes do verbo, então prises concorda: o s soa “priz”.','neutro'),
  L('Les photos que j’ai envoyées.','As fotos que mandei.','Envoyées concorda com photos (que antes do verbo), mas só se vê na escrita.','neutro'),
  L('Elle s’est mise en colère.','Ela ficou brava.','Se mettre en colère é ficar brava. Mise concorda com elle, e o s passa a soar.')],
  quiz:Q('Em qual frase o acordo do particípio é audível?','La porte qu’il a ouverte.',['Les livres qu’il a lus.','Les films qu’il a vus.','Les gâteaux qu’il a mangés.'],'Ouverte soa diferente de ouvert; lus, vus, mangés soam igual.')},
 'c2-ponctuation-style':{intro:'Ritmo e subordinação: frases curtas para impacto, longas para nuance. Na fala, as pausas fazem o papel da pontuação.',lines:[
  L('Il est venu. Il a vu. Il est reparti.','Ele veio. Viu. Foi embora.','Frases curtas, uma atrás da outra, dão ritmo seco. Reparti = foi embora de novo.','neutro'),
  L('Bref, voilà.','Enfim, é isso.','Bref, voilà fecha uma fala sem mais nada a dizer: “enfim, é isso”.'),
  L('Non. Non, et non.','Não. Não e não.','A repetição enfática reforça a recusa: não, não e não.'),
  L('Ce qui, avouons-le, n’est pas rien.','O que, convenhamos, não é pouca coisa.','Avouons-le (admitamos) é um comentário entre vírgulas. N’est pas rien = não é pouco.','neutro')],
  quiz:Q('O que significa o inciso “avouons-le” em “ce qui, avouons-le, est rare”?','Convenhamos.',['Vamos esconder.','Vamos votar.','Vamos esquecer.'],'Avouons-le (admitamos, convenhamos) é um comentário entre vírgulas: tira-se e a frase continua.')},
 'c2-synonymes':{intro:'Sinônimos e parônimos: éminent/imminent, conjecture/conjoncture, effraction/infraction. Um som de diferença muda tudo.',lines:[
  L('Un danger imminent.','Um perigo iminente.','Imminent é “prestes a acontecer”: un danger imminent. Éminent, com é, é “ilustre”.','neutro'),
  L('Un éminent professeur.','Um professor eminente.','Éminent é “ilustre, notável”. Não confunda com imminent, “prestes a acontecer”.','neutro'),
  L('La conjoncture économique.','A conjuntura econômica.','Conjoncture é a conjuntura; conjecture é uma suposição. Só uma letra muda.','neutro'),
  L('C’est kif-kif.','É a mesma coisa.','C’est kif-kif é “dá no mesmo”, gíria vinda do árabe.','gíria')],
  quiz:Q('Qual palavra significa “prestes a acontecer”?','imminent',['éminent','immanent','émanant'],'Imminent é “prestes a acontecer”; éminent é “ilustre”. Só uma letra muda.')},
 'c2-expressions-litt':{intro:'Provérbios e locuções no dia a dia: Qui ne tente rien n’a rien, Il ne faut pas vendre la peau de l’ours…, C’est la goutte d’eau…',lines:[
  L('Allez, qui ne tente rien n’a rien !','Vai, quem não arrisca não petisca!','Qui ne tente rien n’a rien é “quem não arrisca não petisca”. Allez anima a tentar.','neutro'),
  L('Là, c’est la goutte d’eau, franchement.','Aí já é a gota d’água, sinceramente.','Versão curta, falada, de la goutte d’eau qui fait déborder le vase.'),
  L('Il ne faut pas vendre la peau de l’ours avant de l’avoir tué.','Não conte com o ovo antes da galinha.','Não se vende a pele do urso antes de matá-lo: não conte com algo que ainda não tem.','neutro'),
  L('Chacun voit midi à sa porte.','Cada um puxa a brasa para a sua sardinha.','Chacun voit midi à sa porte: cada um vê as coisas do próprio ponto de vista.','neutro')],
  quiz:Q('Qual provérbio diz que cada um vê as coisas pelo próprio interesse?','Chacun voit midi à sa porte.',['Qui vivra verra.','Qui va lentement va sûrement.','Qui sème le vent récolte la tempête.'],'Chacun voit midi à sa porte = cada um julga pelo próprio interesse.')},
 'c2-neologismes':{intro:'A língua muda: courriel (Québec) x mail, divulgâcher (spoiler), et o verlan: relou (lourd), chelou (louche).',lines:[
  L('Arrête de divulgâcher la fin !','Para de dar spoiler do final!','Divulgâcher = spoiler (proposta oficial).'),
  L('Il est relou, ce mec.','Esse cara é chato.','Relou é verlan de lourd: chato, pesado. Ce mec no fim retoma de quem se fala.','gíria'),
  L('C’est chelou, non ?','Estranho, né?','Chelou é verlan de louche: estranho, suspeito.','gíria'),
  L('Je t’envoie un mail.','Te mando um e-mail.','Na França, mail é o uso comum; courriel é o termo oficial, mais usado no Quebec.')],
  quiz:Q('O que significa “chelou” na gíria?','Estranho, suspeito.',['Chique.','Bonito.','Cansado.'],'Chelou é verlan de louche: suspeito, estranho.')},
 'c2-rhetorique':{intro:'Retórica: anáfora (repetição no início), pergunta retórica, preterição (Je ne parlerai pas de…).',lines:[
  L('Je ne parlerai pas de ses erreurs passées…','Não vou falar dos erros passados dele…','A preterição diz que não vai falar de algo, e assim já fala: je ne parlerai pas de…','neutro'),
  L('Nous voulons la paix. Nous voulons la justice.','Queremos a paz. Queremos a justiça.','A anáfora repete o começo das frases (nous voulons) para dar força ao discurso.','neutro'),
  L('Qui peut encore y croire ?','Quem ainda pode acreditar nisso?','Qui peut encore y croire ? é pergunta retórica: a resposta é ninguém.','neutro'),
  L('Pas besoin de te faire un dessin.','Não preciso desenhar para você.','Pas besoin de te faire un dessin (não preciso desenhar) diz que algo é óbvio.')],
  quiz:Q('“Je ne dirai rien de son incompétence.” Que figura é essa?','Preterição.',['Anáfora.','Litote.','Hipérbole.'],'Preterição = mencionar algo dizendo que não vai mencionar.')},
 'c2-traduction':{intro:'Armadilhas de tradução: “Bonne continuation” não é “boa continuação” literal, “Je vous en prie” = de nada/fique à vontade, “Ça marche” = combinado.',lines:[
  L('Bonne continuation !','Boa sorte daqui para frente!','Bonne continuation ! deseja sucesso no que a pessoa vai seguir fazendo; não tem tradução literal.'),
  L('Je vous en prie.','De nada. / Fique à vontade.','Je vous en prie responde a um obrigado (de nada) ou oferece algo (fique à vontade). O contexto decide.','neutro'),
  L('Ça marche !','Combinado! / Fechado!','Ça marche ! fecha um combinado: fechado! Também quer dizer “funciona”.'),
  L('Ça a été le coup de foudre.','Foi amor à primeira vista.','Le coup de foudre é amor à primeira vista: tradução por equivalente, não literal.')],
  quiz:Q('Qual a melhor tradução de “Ça marche !” num combinado?','Fechado! / Combinado!',['Isso caminha!','Está andando!','Funciona a máquina!'],'Ça marche ! fecha um combinado: fechado, beleza. Também quer dizer “funciona”.')},
 'c2-synthese-critique':{intro:'Síntese crítica: Si l’on en croit…, Cette thèse a le mérite de…, mais elle pèche par…',lines:[
  L('Cette thèse a le mérite de la clarté.','Essa tese tem o mérito da clareza.','Avoir le mérite de… elogia antes da crítica: a tese tem o mérito da clareza (mas…).','neutro'),
  L('Mais elle pèche par excès de simplicité.','Mas peca por simplicidade excessiva.','Pécher par é pecar por: pèche par excès de simplicité. Não confunda com pêcher (pescar).','neutro'),
  L('Si l’on en croit les chiffres…','Se acreditarmos nos números…','Si l’on en croit… mantém distância crítica: se acreditarmos nos números…','neutro'),
  L('Ça se tient, mais c’est un peu court.','Faz sentido, mas é meio raso.','Ça se tient (faz sentido) concede; c’est un peu court critica a falta de profundidade.')],
  quiz:Q('Como dizer “mas peca por falta de nuance”?','Mais elle pèche par manque de nuance.',['Mais elle pêche par manque de nuance.','Mais elle péché de manque de nuance.','Mais elle pèche pour manque de nuance.'],'Pécher (com è) = pecar. Pêcher = pescar.')},
 'c2-pastiche':{intro:'Mudar de registro: a mesma ideia em soutenu, courant e familier. Ex.: Je suis exténué / Je suis très fatigué / Je suis crevé.',lines:[
  L('Je suis exténué.','Estou exausto.','Exténué é “exausto”, registro cuidado. Neutro: très fatigué; familiar: naze, crevé.','neutro'),
  L('Je suis vraiment fatigué.','Estou muito cansado.','Je suis vraiment fatigué é o registro neutro. Familiar: je suis naze; cuidado: je suis exténué.','neutro'),
  L('Je suis crevé.','Tô morto.','Crevé (exausto) é do registro familiar; neutro: très fatigué; cuidado: épuisé.'),
  L('Je suis naze.','Tô destruído.','Naze é “acabado, destruído”, bem familiar. Também quer dizer “ruim”: c’est naze.','gíria')],
  quiz:Q('Qual destas é a versão familiar de “j’ai peur”?','J’ai la trouille.',['Je suis effrayé.','Je crains.','J’éprouve de la crainte.'],'J’ai la trouille é familier; as outras são courant ou soutenu.')},
 'c2-dictee':{intro:'Homófonos que a fala não distingue: verre/vert/vers/ver/vair, cent/sang/sans, mais/mes/met. O contexto escolhe a grafia.',lines:[
  L('Je bois un verre vert vers huit heures.','Bebo um copo verde por volta das oito.','Verre (copo), vert (verde) e vers (por volta de) soam iguais. Um bom treino de ditado.','neutro'),
  L('Sans toi, c’est cent fois pire.','Sem você, é cem vezes pior.','Sans (sem) e cent (cem) soam iguais: só o sentido e a grafia os separam.','neutro'),
  L('Ça s’écrit comment, déjà ?','Como se escreve isso mesmo?','Déjà no fim é “mesmo”: pede algo que você esqueceu.'),
  L('C’est une faute d’accord.','É um erro de concordância.','Une faute é um erro de escrita ou de regra; une erreur é um erro em geral.','neutro')],
  quiz:Q('Em “Il boit un ___ d’eau”, qual grafia é a certa?','verre',['vert','vers','ver'],'Verre = copo. Vert = verde; vers = em direção a; ver = verme.')},
 'c2-examen':{intro:'Estratégias para o DALF C2: Je reformule la question, Je vais articuler mon propos en deux temps, Pour conclure…',lines:[
  L('Je vais articuler mon propos en deux temps.','Vou organizar minha fala em dois momentos.','Articuler mon propos en deux temps anuncia o plano da fala: em dois momentos.','neutro'),
  L('Si je reformule la question…','Se eu reformular a pergunta…','Reformular a pergunta ganha tempo e mostra que você entendeu. Si je reformule = se eu reformular.','neutro'),
  L('Pour conclure, et sans prétendre trancher…','Para concluir, sem pretender decidir…','Trancher é decidir uma questão; sans prétendre trancher conclui com prudência.','neutro'),
  L('Pardon, je reprends.','Desculpe, recomeço.','Pardon, je reprends corrige a própria fala com naturalidade numa prova oral.','neutro')],
  quiz:Q('Na prova oral, como anunciar que vai organizar a fala em duas partes?','Je vais articuler mon propos en deux temps.',['Je vais articuler mon propos en deux fois.','Je vais parler deux temps.','Je vais articuler en deux heures.'],'Articuler mon propos en deux temps anuncia um plano em duas partes, como o examinador espera.')},
 'c2-figures':{intro:'Figuras na fala real: litote (C’est pas mal), hipérbole (Je l’ai dit mille fois), quiasmo (Il faut manger pour vivre et non vivre pour manger).',lines:[
  L('C’est pas mal du tout.','É bem bom.','C’est pas mal du tout é uma litote: diz pouco para elogiar muito. Na prática, “é muito bom”.'),
  L('Je te l’ai dit mille fois !','Já te falei mil vezes!','Mille fois é hipérbole: exagera para mostrar a irritação. Je te l’ai dit = já te falei.'),
  L('Il faut manger pour vivre et non vivre pour manger.','É preciso comer para viver, e não viver para comer.','Quiasmo de Molière: os termos se cruzam em A B / B A.','neutro'),
  L('Va, je ne te hais point.','Vai, não te odeio.','Litote clássica de Corneille: “não te odeio” quer dizer “te amo”.','neutro')],
  quiz:Q('Qual figura está em “manger pour vivre et non vivre pour manger”?','Quiasmo.',['Litote.','Hipérbole.','Metonímia.'],'Quiasmo = inversão simétrica dos termos.')},
 'c2-cohesion':{intro:'Retomar sem repetir: celui-ci, ce dernier, ledit (jurídico), le premier… le second.',lines:[
  L('J’ai écrit à Paul et à Marc ; ce dernier m’a répondu.','Escrevi a Paul e a Marc; este último me respondeu.','Ce dernier retoma o último nome citado: aqui, Marc. Evita ambiguidade com il.','neutro'),
  L('Le premier est plus cher, le second plus rapide.','O primeiro é mais caro; o segundo, mais rápido.','Le premier… le second… retomam dois itens na ordem. Second se diz “segon”.','neutro'),
  L('Ledit contrat a été signé hier.','O referido contrato foi assinado ontem.','Ledit (o referido) é termo jurídico; concorda: ladite, lesdits.','neutro'),
  L('Lui, il dit oui ; elle, non.','Ele diz sim; ela, não.','Os pronomes tônicos lui e elle retomam e contrastam as pessoas na fala.')],
  quiz:Q('Em “J’ai vu Léa et Tom ; ce dernier était fatigué”, quem estava cansado?','Tom.',['Léa.','Os dois.','Nenhum.'],'Ce dernier retoma o último nome citado, aqui Tom. Para Léa, seria la première.')},
 'c2-concision':{intro:'Dizer mais com menos: trocar orações por substantivos e cortar o óbvio. Na fala, frases curtas como Point barre (e ponto final).',lines:[
  L('C’est non. Point barre.','É não. E ponto final.','Point barre é “e ponto final”, informal: encerra a discussão.','gíria'),
  L('En bref : on annule.','Em suma: cancelamos.','En bref (em resumo) vai direto ao ponto. Na fala, basta bref.','neutro'),
  L('Avant son départ, il a tout réglé.','Antes de partir, ele resolveu tudo.','Avant son départ condensa avant de partir, com um substantivo.','neutro'),
  L('Pas la peine d’en rajouter.','Não precisa acrescentar mais nada.','En rajouter é exagerar, acrescentar mais. Pas la peine = não precisa.')],
  quiz:Q('Como dizer “e ponto final” em francês informal?','Point barre.',['Point fin.','Final point.','Point et fin barre.'],'Point barre é “e ponto final”: encerra a discussão. Informal.')},
 'c2-concordance':{intro:'Concordância dos tempos: Il m’a dit qu’il viendrait; Je croyais qu’il était parti. Na fala, o presente às vezes fica: Il m’a dit qu’il vient.',lines:[
  L('Il m’a dit qu’il viendrait.','Ele me disse que viria.','No relato do passado, o futuro vira condicional: il viendra → il m’a dit qu’il viendrait.','neutro'),
  L('Je croyais que t’étais parti.','Achei que você tivesse ido embora.','Depois de um verbo no passado, o que veio antes vai para o plus-que-parfait: je croyais que t’étais parti.'),
  L('Il m’a dit qu’il vient demain.','Ele me disse que vem amanhã.','Na fala, se ainda é verdade, o presente fica.'),
  L('Je savais qu’il avait menti.','Eu sabia que ele tinha mentido.','Depois de um verbo no passado, o que veio antes vai para o plus-que-parfait: avait menti.','neutro')],
  quiz:Q('Na escrita cuidada, como relatar “Je partirai” dito ontem?','Il a dit qu’il partirait.',['Il a dit qu’il partira hier.','Il a dit qu’il partait demain hier.','Il a dit qu’il serait parti.'],'Futuro no discurso relatado vira condicional: partirait.')},
 'c2-accords-pronominaux':{intro:'Acordos pronominais traiçoeiros: Elles se sont succédé (sem s), Ils se sont parlé, mas Elles se sont lavées.',lines:[
  L('Les crises se sont succédé.','As crises se sucederam.','Succéder à pede objeto indireto, então o particípio não concorda: elles se sont succédé.','neutro'),
  L('Ils se sont parlé hier.','Eles se falaram ontem.','Parler à é indireto, então não há acordo: ils se sont parlé hier.','neutro'),
  L('Elles se sont rencontrées à la fac.','Elas se conheceram na faculdade.','Rencontrer quelqu’un tem objeto direto, então concorda: rencontrées.','neutro'),
  L('Elles se sont écrit pendant des années.','Elas se escreveram durante anos.','Écrire à quelqu’un é objeto indireto, então écrit não concorda.','neutro')],
  quiz:Q('Qual frase tem o acordo correto?','Ils se sont téléphoné.',['Ils se sont téléphonés.','Elles se sont parlées.','Elles se sont succédées.'],'Téléphoner à, parler à, succéder à: objeto indireto, sem acordo.')},
 'c2-pieges-accord':{intro:'Armadilhas: une demi-heure mas deux heures et demie, nu-pieds mas pieds nus, ci-joint invariável antes do substantivo.',lines:[
  L('J’arrive dans une demi-heure.','Chego em meia hora.','Antes do nome, demi fica invariável e leva hífen: une demi-heure. Dans = daqui a.','neutro'),
  L('On a attendu deux heures et demie.','Esperamos duas horas e meia.','Depois do nome, demi concorda em gênero, mas não em número: deux heures et demie.','neutro'),
  L('Il marche pieds nus.','Ele anda descalço.','Nu depois do nome concorda: pieds nus. Antes, fica invariável: nu-pieds.','neutro'),
  L('Ci-joint la facture.','Segue anexa a fatura.','Ci-joint no início da frase não varia: ci-joint la facture. Depois do nome, concorda.','neutro')],
  quiz:Q('Qual grafia é correta?','deux heures et demie',['deux heures et demi','deux heures et demies','deux heure et demie'],'Et demie concorda em gênero (heure é feminino), nunca em número.')},
 'c2-presupposes':{intro:'Pressupostos: “Il a arrêté de fumer” pressupõe que fumava; “Encore en retard ?” pressupõe atrasos anteriores.',lines:[
  L('Encore en retard ?','Atrasado de novo?','Encore pressupõe que já aconteceu antes: encore en retard ? (atrasado de novo?).'),
  L('Il a enfin compris.','Ele finalmente entendeu.','Enfin pressupõe uma espera: il a enfin compris (finalmente entendeu, depois de muito).'),
  L('Même Paul est venu.','Até o Paul veio.','Même pressupõe algo improvável: até o Paul veio.'),
  L('Tu as arrêté de râler ?','Você parou de reclamar?','Arrêter de pressupõe que a pessoa fazia isso antes. Râler = reclamar.')],
  quiz:Q('Que pressuposto há em “Il a enfin trouvé du travail”?','Que ele procurava há muito tempo.',['Que ele não queria trabalhar.','Que ele trabalha há anos.','Que ele perdeu o emprego.'],'Enfin pressupõe uma espera longa: ele procurava havia tempo.')},
 'c2-connotation':{intro:'Conotação: économe x radin, curieux x fouineur, ferme x têtu. A palavra revela o julgamento.',lines:[
  L('Il est économe.','Ele é econômico.','Économe elogia ou descreve: quem gasta pouco com cuidado. O mesmo traço, com crítica, é radin.','neutro'),
  L('Il est radin.','Ele é mão de vaca.','Radin é pejorativo: pão-duro. Para elogiar o mesmo traço: économe.'),
  L('Elle est têtue comme une mule.','Ela é teimosa como uma mula.','Têtu (teimoso) é negativo; para elogiar o mesmo traço: déterminé.'),
  L('Elle est déterminée.','Ela é determinada.','Déterminée elogia a firmeza. Para criticar o mesmo traço: têtue (teimosa).','neutro')],
  quiz:Q('Qual adjetivo critica alguém por não gastar dinheiro?','radin',['économe','prudent','raisonnable'],'Radin é pejorativo (pão-duro); économe descreve o mesmo traço sem crítica.')},
 'c2-ironie-satire':{intro:'Ironia e sátira: o humor francês adora o sarcasmo político e as falsas elogias: Quel sens du timing !',lines:[
  L('Quel sens du timing !','Que noção de tempo! (irônico)','Elogio falso a quem chegou na hora errada.'),
  L('Merci pour ce moment.','Obrigado por este momento.','Merci pour ce moment, título de um livro de 2014, virou na França um agradecimento irônico.'),
  L('On n’arrête pas le progrès !','O progresso não para! (irônico)','On n’arrête pas le progrès ! zomba de uma novidade inútil.'),
  L('Il faut le voir pour le croire.','Só vendo para crer.','Il faut le voir pour le croire (só vendo para crer) mostra espanto, às vezes irônico.')],
  quiz:Q('Alguém comenta sobre uma torradeira com wi-fi: “On n’arrête pas le progrès !”. O sentido é:','Irônico: uma novidade inútil.',['Elogio sincero à tecnologia.','Pedido para parar a inovação.','Pergunta sobre o preço.'],'On n’arrête pas le progrès costuma ser irônico.')},
 'c2-discours-officiel':{intro:'Discurso oficial: Mesdames et Messieurs, Je tiens à remercier…, Permettez-moi de saluer…, Vive la République !',lines:[
  L('Mesdames et Messieurs, bonsoir.','Senhoras e senhores, boa noite.','Mesdames et Messieurs abre discursos e cerimônias. Bonsoir, porque é à noite.','neutro'),
  L('Je tiens à remercier chaleureusement…','Faço questão de agradecer calorosamente…','Tenir à + infinitivo é fazer questão de. Chaleureusement = calorosamente.','neutro'),
  L('Permettez-moi de saluer la présence de…','Permitam-me saudar a presença de…','Saluer la présence de… é fórmula de protocolo em discursos oficiais.','neutro'),
  L('Je vous remercie.','Muito obrigado.','Je vous remercie fecha um discurso com formalidade; mais simples que merci beaucoup e mais solene.','neutro')],
  quiz:Q('Como dizer “faço questão de agradecer” num discurso?','Je tiens à remercier…',['Je tiens de remercier…','Je tiens remercier…','Je fais question de remercier…'],'Tenir à + infinitivo = fazer questão de.')},
 'c2-juridique':{intro:'Linguagem jurídica: Nul n’est censé ignorer la loi, sous réserve de, le cas échéant, à compter de.',lines:[
  L('Nul n’est censé ignorer la loi.','Ninguém pode alegar desconhecer a lei.','Nul n’est censé ignorer la loi: ninguém pode alegar que desconhece a lei. Nul = ninguém, formal.','neutro'),
  L('Le cas échéant, contactez le service.','Se for o caso, contate o serviço.','Le cas échéant é “se for o caso”, comum em contratos e regulamentos.','neutro'),
  L('À compter du 1er janvier…','A partir de 1º de janeiro…','À compter de é “a partir de”, em textos jurídicos e administrativos.','neutro'),
  L('Sous réserve d’acceptation.','Sujeito a aprovação.','Sous réserve de + nome é “sujeito a”: sous réserve d’acceptation (sujeito a aprovação).','neutro')],
  quiz:Q('O que significa “le cas échéant” num contrato?','Se for o caso.',['O caso caiu.','Em último caso.','Caso encerrado.'],'Le cas échéant é “se for o caso”: só vale se a situação acontecer.')},
 'c2-scientifique':{intro:'Linguagem científica: Les résultats suggèrent…, Il semblerait que…, Ces données invitent à la prudence.',lines:[
  L('Les résultats suggèrent un lien.','Os resultados sugerem uma relação.','Suggérer (sugerir) é mais cauteloso que prouver: os resultados apontam, não provam.','neutro'),
  L('Il semblerait que l’effet soit faible.','Parece que o efeito é fraco.','Il semblerait que + subjonctif apresenta um resultado com cautela: parece que.','neutro'),
  L('Ces données invitent à la prudence.','Esses dados pedem cautela.','Inviter à la prudence é pedir cautela, linguagem científica.','neutro'),
  L('Corrélation n’est pas causalité.','Correlação não é causalidade.','Corrélation n’est pas causalité: andar junto não prova causa.','neutro')],
  quiz:Q('Qual frase expressa cautela científica?','Les données suggèrent une tendance.',['Les données prouvent définitivement tout.','Les données disent la vérité absolue.','C’est sûr à cent pour cent.'],'Suggérer marca cautela; prouver definitivamente não.')},
 'c2-variation':{intro:'Variação: na Bélgica e Suíça, septante e nonante; no Québec e na Bélgica, déjeuner/dîner/souper (café, almoço, jantar).',lines:[
  L('On dîne à midi chez nous.','Lá em casa, almoçamos ao meio-dia.','Na Bélgica, na Suíça e no Quebec, dîner é o almoço. Na França, é o jantar.','neutro'),
  L('Il a nonante ans.','Ele tem noventa anos.','Nonante (90) se usa na Bélgica e na Suíça. Na França: quatre-vingt-dix.','neutro'),
  L('On soupe vers sept heures.','A gente janta lá pelas sete.','Souper é jantar na Bélgica, na Suíça e no Quebec. Vers = por volta de.'),
  L('C’est le fun !','É divertido!','C’est le fun ! é do Quebec: “é divertido!”. Na França: c’est sympa, c’est marrant.','gíria')],
  quiz:Q('Em Bruxelas, alguém diz “On dîne à midi”. A que refeição se refere?','Ao almoço.',['Ao jantar.','Ao café da manhã.','Ao lanche.'],'Na Bélgica, dîner = almoço e souper = jantar.')},
 'c2-histoire-langue':{intro:'Do latim ao francês: aqua > eau, caballus > cheval. Isso explica parentes com o português: água/eau, cavalo/cheval.',lines:[
  L('Eau vient du latin aqua.','Eau vem do latim aqua.','Eau vem de aqua, como água. A palavra encurtou muito no caminho até o francês.','neutro'),
  L('Cheval et cavalo ont la même racine.','Cheval e cavalo têm a mesma raiz.','Cheval e cavalo vêm do latim caballus. La racine é a raiz da palavra.','neutro'),
  L('Le français a beaucoup emprunté à l’anglais, et inversement.','O francês tomou muito emprestado do inglês, e vice-versa.','Emprunter à é tomar emprestado de; et inversement = e vice-versa.','neutro'),
  L('Week-end, c’est un anglicisme.','Week-end é um anglicismo.','Um anglicismo é uma palavra vinda do inglês, como week-end ou parking.')],
  quiz:Q('Qual palavra francesa vem do latim aqua, como “água”?','eau',['aquarelle','agua','acqua'],'Eau vem do latim aqua. A palavra perdeu sons no caminho e hoje soa só “ô”.')},
 'c2-mediation':{intro:'Mediar sem trair: Si je comprends bien, ce que veut dire Madame, c’est que…; En d’autres termes…',lines:[
  L('Si je résume votre position…','Se eu resumir sua posição…','Si je résume votre position reformula sem tomar partido, útil para mediar uma conversa.','neutro'),
  L('Ce que Madame veut dire, c’est que…','O que a senhora quer dizer é que…','Ce que… veut dire, c’est que… explica o que alguém quis dizer. Madame, em terceira pessoa, é muito formal.','neutro'),
  L('Je ne voudrais pas trahir votre pensée.','Não gostaria de trair seu pensamento.','Trahir la pensée de quelqu’un é distorcer o que a pessoa disse. Cuidado de mediador.','neutro'),
  L('Corrigez-moi si je me trompe.','Me corrija se eu estiver errado.','Se tromper é enganar-se. Corrigez-moi si je me trompe abre espaço para correção.','neutro')],
  quiz:Q('Como pedir “me corrija se eu estiver errado”?','Corrigez-moi si je me trompe.',['Corrigez-moi si je me trompais.','Corrige-moi si je trompe.','Corrigez-me si je me trompe.'],'Se tromper = enganar-se. Imperativo: corrigez-moi.')}
};
// Mais duas falas por lição, só para ler e ouvir (natural-fr-c1c2-more.js).
for(const [id,more] of Object.entries(NATURAL_FR_C1C2_MORE))if(NATURAL_FR_C1C2[id])NATURAL_FR_C1C2[id].more=more;
