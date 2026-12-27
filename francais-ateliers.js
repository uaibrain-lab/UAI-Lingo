// Ateliers originaux de français pour lusophones, A1–C2.
// Les productions ouvertes ne reçoivent aucune note automatique de prononciation ou de CECR.
const d=(id,level,title,setting,objective,turns,criteria)=>({id,level,title,setting,objective,turns:turns.map(([speaker,line,task,tip,example])=>({speaker,line,task,tip,example})),criteria});
export const frenchDialogues=[
 d('premier-contact','A1','Premier contact','Na recepção de uma escola','Cumprimentar, apresentar-se e despedir-se.',[
  ['Accueil','Bonjour ! Comment vous appelez-vous ?','Cumprimente e diga seu nome.','Use Bonjour, je m’appelle…','Bonjour ! Je m’appelle Ana.'],
  ['Accueil','Enchantée ! Vous venez d’où ?','Diga de qual país você vem.','Je viens du Brésil.','Je viens du Brésil. Et vous ?'],
  ['Accueil','Bienvenue ! À demain.','Agradeça e despeça-se.','Merci e À demain.','Merci beaucoup ! À demain.']
 ],['Cumprimentei de forma adequada.','Usei uma frase completa.','Prestei atenção aos acentos e à pontuação.']),
 d('boulangerie','A1','À la boulangerie','Em uma padaria','Pedir um produto, perguntar o preço e agradecer.',[
  ['Vendeuse','Bonjour ! Qu’est-ce que vous désirez ?','Peça dois croissants.','Je voudrais deux croissants, s’il vous plaît.','Bonjour ! Je voudrais deux croissants, s’il vous plaît.'],
  ['Vendeuse','Bien sûr. Vous voulez autre chose ?','Recuse educadamente e pergunte o preço.','Non merci. C’est combien ?','Non, merci. C’est combien, s’il vous plaît ?'],
  ['Vendeuse','Ça fait quatre euros. Bonne journée !','Agradeça e se despeça.','Merci, bonne journée !','Voici quatre euros. Merci, bonne journée !']
 ],['Usei uma forma de cortesia.','Mantive o pedido claro.','Usei palavras de quantidade ou preço.']),
 d('train-retard','A2','Un train en retard','No balcão de informações da estação','Explicar atraso e reorganizar o trajeto.',[
  ['Agente','Bonjour, quel est votre problème ?','Explique que perdeu a conexão.','J’ai raté ma correspondance.','Bonjour, j’ai raté ma correspondance pour Lyon.'],
  ['Agente','Le prochain train part à quinze heures.','Pergunte de qual plataforma sairá.','De quel quai part-il ?','Merci. De quel quai part le train de quinze heures ?'],
  ['Agente','Il part du quai six. Il faut arriver dix minutes avant.','Repita a instrução e agradeça.','Je serai au quai six dix minutes avant.','D’accord, je serai au quai six dix minutes avant. Merci !']
 ],['Expressei o problema no passado.','Fiz uma pergunta objetiva.','Confirmei uma informação prática.']),
 d('invitation','A2','Une invitation','Conversando sobre o fim de semana','Aceitar, propor outro horário e combinar local.',[
  ['Ami','Tu veux venir au cinéma samedi ?','Aceite e peça um horário.','Avec plaisir ! À quelle heure ?','Oui, avec plaisir ! À quelle heure ?'],
  ['Ami','On peut y aller à quatorze heures.','Proponha uma hora diferente e dê uma razão.','Est-ce qu’on peut… parce que…','Est-ce qu’on peut y aller à seize heures ? Je travaille avant.'],
  ['Ami','D’accord. On se retrouve où ?','Sugira ponto de encontro.','Devant le cinéma.','Retrouvons-nous devant le cinéma à seize heures.']
 ],['Negociei horário com clareza.','Justifiquei minha proposta.','Usei tu conforme o contexto informal.']),
 d('logement','B1','Un problème de logement','Conversando com o proprietário','Narrar um problema e negociar uma solução.',[
  ['Propriétaire','Bonjour, vous avez signalé un problème dans l’appartement ?','Explique desde quando há uma infiltração.','Depuis lundi, il y a…','Oui. Depuis lundi, il y a une fuite d’eau dans la salle de bains.'],
  ['Propriétaire','Avez-vous déjà essayé quelque chose ?','Conte o que fez para limitar o problema.','J’ai… mais…','J’ai fermé le robinet principal, mais le mur est toujours humide.'],
  ['Propriétaire','Je peux envoyer un plombier jeudi.','Aceite e peça confirmação por escrito.','Pourriez-vous confirmer… ?','Jeudi me convient. Pourriez-vous confirmer l’heure par message ?']
 ],['Relatei uma sequência de fatos.','Distingui problema e tentativa de solução.','Formulei um pedido educado.']),
 d('entretien','B1','Un entretien de stage','Em uma entrevista de estágio','Apresentar experiência, motivação e disponibilidade.',[
  ['Recruteuse','Pouvez-vous vous présenter brièvement ?','Explique seus estudos e interesse.','Je fais des études de… et je m’intéresse à…','Je fais des études de biologie et je m’intéresse à la recherche.'],
  ['Recruteuse','Avez-vous déjà travaillé en équipe ?','Dê um exemplo concreto no passado.','Pendant un projet, nous avons…','Oui, pendant un projet universitaire, nous avons organisé une collecte de données.'],
  ['Recruteuse','Seriez-vous disponible dès septembre ?','Responda com uma condição e agradeça.','Je serais disponible à partir de…','Je serais disponible à partir du cinq septembre. Merci de votre temps.']
 ],['Apresentei fatos coerentes.','Usei um exemplo concreto.','Respondi à disponibilidade com precisão.']),
 d('transport','B2','Le débat sur les transports','Reunião pública municipal','Defender uma proposta e responder a objeções.',[
  ['Animatrice','Faut-il limiter la circulation automobile au centre-ville ?','Defenda uma posição com justificativa.','À mon avis…, car…','À mon avis, il faut réduire la circulation, car la pollution affecte les habitants.'],
  ['Animatrice','Mais les commerces craignent de perdre des clients.','Reconheça a objeção e proponha compensação.','Je comprends…, cependant…','Je comprends cette inquiétude ; cependant, des navettes fréquentes pourraient faciliter l’accès.'],
  ['Animatrice','Comment mesurer les effets de la mesure ?','Proponha duas medidas verificáveis.','On pourrait comparer… et suivre…','On pourrait comparer la fréquentation des commerces et suivre les niveaux de pollution.']
 ],['Expressei uma tese e seu motivo.','Considerei uma objeção real.','Propus um critério mensurável.']),
 d('teletravail','B2','Une politique de télétravail','Reunião de equipe','Argumentar e construir um acordo.',[
  ['Responsable','Nous envisageons trois jours obligatoires au bureau. Qu’en pensez-vous ?','Apresente sua posição e explique uma vantagem.','Je suis favorable à…, parce que…','Je suis favorable à une formule souple, parce qu’elle facilite la concentration.'],
  ['Responsable','Certains disent que cela nuit à la cohésion du groupe.','Reconheça o problema e proponha medida concreta.','Certes…, néanmoins…','Certes, la cohésion compte ; néanmoins, des réunions communes régulières peuvent aider.'],
  ['Responsable','Quel compromis proposeriez-vous ?','Proponha alternativa passível de revisão.','Nous pourrions tester… pendant…','Nous pourrions tester deux jours communs par semaine pendant trois mois, puis évaluer les résultats.']
 ],['Justifiquei o ponto de vista.','Usei concessão e contraste.','Apresentei proposta viável.']),
 d('recherche','C1','L’évaluation d’une étude','Em um seminário acadêmico','Distinguir resultados, interpretação e limites.',[
  ['Chercheuse','Cette étude montre une association forte. Peut-on parler de causalité ?','Diferencie associação e causalidade.','Une corrélation ne suffit pas à…','Une corrélation, même forte, ne suffit pas à établir un lien causal.'],
  ['Chercheuse','Quelles autres explications faudrait-il examiner ?','Levante dois fatores alternativos plausíveis.','Il serait pertinent de tenir compte de…','Il faudrait tenir compte des différences initiales entre les groupes et de facteurs sociaux.'],
  ['Chercheuse','Comment présenteriez-vous ces résultats au public ?','Faça uma conclusão cautelosa.','Les résultats suggèrent…, sans démontrer…','Les résultats suggèrent une association intéressante, sans démontrer que l’un des facteurs provoque l’autre.']
 ],['Separei resultados e inferências.','Reconheci limitações metodológicas.','Usei formulação prudente.']),
 d('mediation','C1','Une médiation de projet','Parceria entre associações','Reformular posições e negociar compromisso.',[
  ['Coordinatrice','Nos partenaires jugent le calendrier trop serré.','Reconheça preocupações e esclareça o objetivo.','Si je comprends bien…, tandis que…','Si je comprends bien, ils craignent de compromettre la qualité, tandis que nous devons respecter la date.'],
  ['Coordinatrice','Ils pensent que nous voulons supprimer la phase d’évaluation.','Corrija o mal-entendido com tato.','Permettez-moi de préciser que…','Permettez-moi de préciser que nous proposons de simplifier les indicateurs, et non de supprimer l’évaluation.'],
  ['Coordinatrice','Quelle solution pourrait convenir aux deux parties ?','Proponha compromisso condicionado.','À condition que…, nous pourrions…','Nous pourrions lancer un projet pilote, à condition qu’une évaluation commune soit prévue.']
 ],['Reformulei posições com fidelidade.','Corrigi sem criar conflito.','Defini condição de compromisso.']),
 d('ethique','C2','Une question éthique','Debate sobre decisões automatizadas','Examinar pressupostos e definir limites.',[
  ['Modératrice','L’efficacité d’un algorithme suffit-elle à justifier son usage ?','Conteste a simplificação, sem negar o valor da eficiência.','Il serait réducteur de…','Il serait réducteur de confondre efficacité statistique et légitimité : les effets sur les personnes comptent aussi.'],
  ['Modératrice','Ne risque-t-on pas de freiner toute innovation ?','Reconheça a tensão e proponha critérios.','Ce risque existe ; encore faut-il…','Ce risque existe ; encore faut-il distinguer les précautions proportionnées des obstacles injustifiés.'],
  ['Modératrice','Quel principe guiderait votre recommandation ?','Formule princípio e mecanismo de controle.','Je privilégierais…, sous réserve de…','Je privilégierais une mise en œuvre progressive, sous réserve d’un contrôle indépendant et de voies de recours.']
 ],['Identifiquei pressupostos implícitos.','Ponderei valores em tensão.','Propus salvaguardas verificáveis.']),
 d('lecture-critique','C2','L’interprétation d’un récit','Mesa-redonda literária','Comparar interpretações sem reduzir ambiguidades.',[
  ['Critique','Le narrateur semble fiable. Peut-on le croire sans réserve ?','Questione a confiabilidade a partir da perspectiva narrativa.','La narration peut donner l’impression que…','Le ton assuré du narrateur peut inspirer confiance, sans pour autant garantir l’exactitude de son récit.'],
  ['Critique','Une lecture opposée serait-elle tout aussi plausible ?','Explique a importância de indícios e contexto.','Une autre lecture reste défendable si…','Une lecture divergente reste défendable si elle s’appuie sur les silences du texte et sur sa construction.'],
  ['Critique','Comment conclure sans imposer une seule interprétation ?','Produza uma síntese nuançada.','Plutôt que de trancher…, il conviendrait de…','Plutôt que de trancher définitivement, il conviendrait de comparer les indices qui étayent chaque hypothèse.']
 ],['Evitei uma leitura dogmática.','Apoiei interpretações em indícios.','Produzi síntese nuançada.'])
];

// v0.40 — mais situações de interação, mantendo os IDs e o progresso anteriores.
frenchDialogues.push(
 d('cafe-commande','A1','Au café du quartier','No balcão de um café','Pedir bebida, conferir tamanho e pagar.',[
  ['Serveuse','Bonjour ! Vous prenez quoi ?','Peça um café com leite.','Je voudrais un café au lait.','Bonjour ! Je voudrais un café au lait, s’il vous plaît.'],
  ['Serveuse','Un grand ou un petit ?','Escolha tamanho e pergunte o preço.','Un petit, combien ça coûte ?','Un petit, s’il vous plaît. Ça coûte combien ?'],
  ['Serveuse','Trois euros. Vous payez comment ?','Escolha a forma de pagamento e agradeça.','Je paie par carte.','Je paie par carte. Merci beaucoup !']
 ],['Fiz pedido compreensível.','Confirmei tamanho ou preço.','Usei cortesia e pagamento.']),
 d('bibliotheque','A1','À la bibliothèque','No balcão de uma biblioteca','Pedir informação simples e localizar um livro.',[
  ['Bibliothécaire','Bonjour, vous cherchez quelque chose ?','Diga que procura um dicionário.','Je cherche un dictionnaire.','Bonjour, je cherche un dictionnaire de français.'],
  ['Bibliothécaire','Il est au deuxième étage.','Peça para repetir o andar.','Vous pouvez répéter ?','Excusez-moi, pouvez-vous répéter l’étage ?'],
  ['Bibliothécaire','Au deuxième étage, à gauche.','Confirme direção e agradeça.','À gauche, merci !','Au deuxième étage, à gauche. Merci !']
 ],['Expressei meu objetivo.','Pedi esclarecimento.','Confirmei a orientação.']),
 d('pharmacie','A2','À la pharmacie','Conversa cotidiana na farmácia','Descrever necessidade simples sem solicitar diagnóstico.',[
  ['Pharmacienne','Bonjour, je peux vous aider ?','Diga que procura protetor solar.','Je cherche de la crème solaire.','Bonjour, je cherche une crème solaire pour le visage.'],
  ['Pharmacienne','Vous préférez quel indice de protection ?','Peça explicação sobre as opções.','Quelle est la différence ?','Pouvez-vous m’expliquer la différence entre les indices ?'],
  ['Pharmacienne','Je peux vous montrer les produits.','Peça para ver o preço e agradeça.','Je peux voir les prix ?','Merci. Est-ce que je peux voir les prix avant de choisir ?']
 ],['Expliquei a necessidade.','Pedi informação sem pressupor resposta.','Mantive conversa respeitosa.']),
 d('colocation','A2','La colocation','Organizando tarefas numa casa compartilhada','Propor combinados de limpeza e negociação simples.',[
  ['Colocataire','Qui fait la cuisine ce soir ?','Ofereça cozinhar e peça ajuda.','Je peux cuisiner, mais…','Je peux cuisiner ce soir, mais peux-tu faire les courses ?'],
  ['Colocataire','D’accord. Et pour le ménage ?','Sugira uma divisão semanal.','On peut alterner chaque semaine.','On peut alterner les tâches chaque semaine.'],
  ['Colocataire','Bonne idée ! On écrit le planning ?','Concorde e combine onde registrar.','Oui, sur le frigo.','Oui, écrivons le planning et mettons-le sur le frigo.']
 ],['Propus colaboração.','Combinei responsabilidades.','Confirmei o acordo.']),
 d('benevolat','B1','Organiser une collecte','Planejamento de uma ação voluntária','Explicar experiência, tarefas e prazos.',[
  ['Coordinatrice','Pourquoi voulez-vous nous aider ?','Explique sua motivação usando exemplo pessoal.','J’ai déjà participé à…','J’ai déjà participé à une collecte et j’aimerais soutenir le quartier.'],
  ['Coordinatrice','Quelles tâches pourriez-vous prendre en charge ?','Escolha duas tarefas e explique por quê.','Je pourrais organiser… et…','Je pourrais préparer les affiches et accueillir les participants.'],
  ['Coordinatrice','Comment informer le public avant samedi ?','Proponha plano e prazo viável.','Nous pourrions publier… dès…','Nous pourrions publier une annonce dès mercredi et contacter les associations.']
 ],['Justifiquei motivação.','Detalhei ações viáveis.','Estabeleci prazo.']),
 d('visite-imprevu','B1','Changer un itinéraire','Visita cultural interrompida por chuva','Narrar imprevisto, reorganizar e justificar escolha.',[
  ['Amie','Le musée est fermé aujourd’hui !','Explique sua surpresa e sugira alternativa.','Je ne savais pas… On pourrait…','Je ne savais pas qu’il était fermé. On pourrait visiter la médiathèque.'],
  ['Amie','Pourquoi la médiathèque ?','Dê duas razões.','D’abord…, ensuite…','D’abord, elle est couverte ; ensuite, il y a une exposition gratuite.'],
  ['Amie','Et si elle était fermée aussi ?','Descreva plano B condicional.','Si elle était fermée, nous…','Si elle était fermée, nous pourrions prendre un café et consulter les horaires.']
 ],['Relatei imprevisto.','Argumentei com duas razões.','Formulei uma alternativa.']),
 d('ville-verte','B2','Un quartier plus vert','Conselho de bairro','Confrontar propostas e construir critério público.',[
  ['Conseiller','Faut-il remplacer des places de stationnement par des arbres ?','Defenda posição reconhecendo consequência.','Il me semble que…, même si…','Il me semble que davantage d’arbres amélioreraient l’espace, même si le stationnement serait réduit.'],
  ['Conseiller','Des habitants ont peur de perdre leur mobilité.','Proponha compensação verificável.','Nous pourrions accompagner…','Nous pourrions améliorer les bus et vérifier leur fréquentation après six mois.'],
  ['Conseiller','Comment décider entre deux scénarios ?','Sugira dois critérios de comparação.','Il faudrait comparer…','Il faudrait comparer les temps de trajet et les températures mesurées en été.']
 ],['Considerei custos e benefícios.','Respondi a uma objeção.','Usei critérios verificáveis.']),
 d('education-medias','B2','Informer sans simplifier','Reunião de redação estudantil','Comparar fontes e discutir como apresentar incerteza.',[
  ['Rédactrice','Notre article cite un seul témoignage. Est-ce suffisant ?','Explique limites de uma única experiência.','Ce témoignage illustre…, mais…','Ce témoignage illustre un parcours, mais il ne représente pas nécessairement tous les étudiants.'],
  ['Rédactrice','Quelles autres informations demander ?','Proponha duas verificações.','Il faudrait consulter…','Il faudrait consulter les données de l’établissement et interroger des profils différents.'],
  ['Rédactrice','Comment formuler un titre prudent ?','Proponha formulação sem generalizar.','Des étudiants décrivent…','Des étudiants décrivent plusieurs obstacles à l’accès aux ressources.']
 ],['Identifiquei limites da fonte.','Propus verificações.','Evitei generalização no título.']),
 d('conference-inclusion','C1','Rendre un colloque accessible','Comitê de evento universitário','Mediar objetivos, recursos e acessibilidade.',[
  ['Organisatrice','Nous devons réduire le budget, mais garder l’accessibilité.','Reformule as duas necessidades sem opô-las.','Il s’agit de concilier…','Il s’agit de concilier la maîtrise des coûts et l’accès effectif de tous les participants.'],
  ['Organisatrice','Le sous-titrage a un coût important.','Apresente opções sem descartar necessidades.','Nous pourrions étudier…','Nous pourrions comparer plusieurs prestataires et prioriser les séances où le besoin est le plus élevé.'],
  ['Organisatrice','Comment évaluer l’organisation après le colloque ?','Proponha avaliação com participação das pessoas afetadas.','Il faudrait recueillir…','Il faudrait recueillir les retours des personnes concernées et publier les mesures correctives.']
 ],['Reformulei tensões com respeito.','Considerei alternativas reais.','Incluí avaliação participativa.']),
 d('protocole-scientifique','C1','Discuter une méthode','Laboratório de pesquisa','Distinguir limites do protocolo, riscos e evidência.',[
  ['Directeur','Nous avons changé la méthode pendant l’étude.','Explique implicações possíveis sem supor fraude.','Cela pourrait affecter…','Cela pourrait affecter la comparabilité des mesures, selon la nature du changement.'],
  ['Directeur','Comment documenter cette modification ?','Sugira registro transparente e análise.','Il faudrait préciser…','Il faudrait dater la modification, justifier sa nécessité et analyser ses conséquences.'],
  ['Directeur','Peut-on publier les résultats ?','Formule resposta condicionada com prudência.','Sous réserve de…','Sous réserve d’une présentation transparente des limites et d’un examen rigoureux, une publication peut être discutée.']
 ],['Distingui hipótese e evidência.','Propus rastreabilidade.','Evitei certeza indevida.']),
 d('ethique-algorithmes','C2','Décider sous incertitude','Mesa-redonda de ética pública','Examinar responsabilidades e escolhas institucionais.',[
  ['Modératrice','Un outil automatisé promet plus d’efficacité. Suffit-il de le déployer ?','Explicite pressupostos e possíveis impactos.','L’efficacité ne saurait être…','L’efficacité ne saurait être le seul critère ; il faut aussi examiner les erreurs et les personnes affectées.'],
  ['Modératrice','La transparence totale n’est-elle pas irréaliste ?','Construa distinção entre transparência e proteção legítima.','Il conviendrait de distinguer…','Il conviendrait de distinguer auditabilité, protection des données et divulgation de secrets techniques.'],
  ['Modératrice','Quel cadre de responsabilité proposeriez-vous ?','Descreva responsabilidades e revisão humana.','Je recommanderais…','Je recommanderais des voies de recours accessibles, un contrôle indépendant et des responsabilités clairement attribuées.']
 ],['Questionei critérios implícitos.','Reconheci conflitos legítimos.','Propus salvaguardas revisáveis.']),
 d('patrimoine-memoire','C2','Mémoire et patrimoine','Debate sobre preservação do patrimônio','Interpretar perspectivas sem apagar desigualdades.',[
  ['Historienne','Que signifie préserver la mémoire d’un lieu ?','Diferencie conservação material e múltiplas memórias.','Conserver un bâtiment ne revient pas…','Conserver un bâtiment ne revient pas nécessairement à préserver la pluralité des récits qui lui sont associés.'],
  ['Historienne','Et si les habitants n’étaient pas d’accord ?','Proponha mediação e escuta equitativa.','Il faudrait veiller à ce que…','Il faudrait veiller à ce que les différents groupes puissent documenter leurs expériences et contester les choix.'],
  ['Historienne','Comment éviter un récit officiel unique ?','Sugira princípio curatorial com critérios.','Une démarche plurielle pourrait…','Une démarche plurielle pourrait présenter des témoignages contradictoires en explicitant leurs contextes et leurs sources.']
 ],['Confrontei memórias distintas.','Evitei falsa unanimidade.','Articulei princípio e aplicação.']),
 d("guichet-metro","A1","Au guichet du métro","Na bilheteria de uma estação de metrô em Paris","Comprar um bilhete, perguntar a linha certa e agradecer.",[
  ["Agent","Bonjour ! Je peux vous aider ?","Diga que quer um bilhete.","Use Je voudrais un ticket, s’il vous plaît.","Bonjour ! Je voudrais un ticket, s’il vous plaît."],
  ["Agent","Un ticket simple ou un carnet ?","Escolha e pergunte qual linha vai até o Louvre.","Use Un ticket simple. C’est quelle ligne pour… ?","Un ticket simple. C’est quelle ligne pour le Louvre ?"],
  ["Agent","C’est la ligne 1, direction La Défense. Ça fait deux euros quinze.","Pague e agradeça.","Use Voilà e Merci, bonne journée.","Voilà. Merci beaucoup, bonne journée !"]
 ],["Pedi o bilhete com je voudrais.", "Perguntei a linha com uma frase simples.", "Agradeci e me despedi com educação."]),
 d("colis-poste","A2","Un colis qui n’arrive pas","No balcão de uma agência dos Correios na França","Explicar que uma encomenda não chegou, dar detalhes e entender a solução.",[
  ["Guichetier","Bonjour, c’est pour un envoi ou un retrait ?","Explique que espera um pacote que não chegou.","Use J’attends un colis depuis…","Bonjour, c’est pour un retrait. J’attends un colis depuis une semaine."],
  ["Guichetier","D’accord. Vous avez reçu un avis de passage ?","Diga que sim, mas que você estava em casa.","Use Oui, mais j’étais chez moi…","Oui, mais j’étais chez moi toute la journée, personne n’a sonné."],
  ["Guichetier","Ça arrive, malheureusement. Vous avez une pièce d’identité ?","Entregue o documento e pergunte se pode retirar hoje.","Use Voilà. Je peux le récupérer aujourd’hui ?","Voilà ma carte. Je peux le récupérer aujourd’hui ?"]
 ],["Expliquei há quanto tempo espero.", "Usei o passado para contar o que houve.", "Fiz uma pergunta clara sobre a solução."]),
 d("garage-panne","B1","Chez le garagiste","Numa oficina mecânica numa cidade pequena","Descrever um problema no carro, entender o orçamento e negociar o prazo.",[
  ["Garagiste","Alors, qu’est-ce qui ne va pas avec la voiture ?","Descreva o barulho e quando ele acontece.","Use Il y a un bruit bizarre quand…","Il y a un bruit bizarre quand je freine, surtout en descente."],
  ["Garagiste","Ah, ça doit être les plaquettes. Je regarde, mais il faut compter deux cents euros.","Pergunte o que está incluído no preço.","Use Est-ce que ça comprend… ?","D’accord. Est-ce que ça comprend la main-d’œuvre ?"],
  ["Garagiste","Oui, tout compris. Par contre, je ne pourrai pas la faire avant jeudi.","Explique que precisa do carro antes e negocie.","Use C’est un peu juste pour moi… Il n’y aurait pas moyen de… ?","C’est un peu juste pour moi, je pars mercredi. Il n’y aurait pas moyen de la faire mardi ?"]
 ],["Descrevi o problema com detalhes concretos.", "Pedi esclarecimento sobre o preço.", "Negociei o prazo com educação."]),
 d("fraude-banque","B2","Un prélèvement suspect","Ligação para a central da banca","Contestar uma cobrança indevida, responder às perguntas de segurança e exigir um prazo.",[
  ["Conseillère","Service client, Laura à l’appareil. Que puis-je faire pour vous ?","Explique que viu uma cobrança que não reconhece.","Use Je viens de remarquer… que je n’ai jamais fait.","Bonjour. Je viens de remarquer sur mon compte un prélèvement de 89 euros que je n’ai jamais fait."],
  ["Conseillère","Je vois. Vous avez toujours votre carte en votre possession ?","Responda e peça o bloqueio imediato.","Use Oui, mais je préférerais que vous… immédiatement.","Oui, je l’ai sur moi, mais je préférerais que vous la bloquiez immédiatement, par précaution."],
  ["Conseillère","C’est fait. Pour le remboursement, il faudra remplir une contestation.","Pergunte o prazo e como acompanhar o pedido.","Use Dans quel délai… ? Et comment je peux suivre… ?","Très bien. Dans quel délai je serai remboursé, et comment je peux suivre ma demande ?"]
 ],["Expliquei o problema sem rodeios.", "Pedi uma medida concreta com o condicional.", "Exigi prazo e acompanhamento com firmeza educada."]),
 d("soutenance-memoire","C1","La soutenance","Defesa de um trabalho de conclusão diante da banca","Responder a uma crítica metodológica, reconhecer limites e defender a contribuição.",[
  ["Membre du jury","Votre échantillon est assez réduit. Ne craignez-vous pas que vos conclusions soient fragiles ?","Reconheça o limite sem enfraquecer o trabalho.","Use C’est une limite que j’assume, mais…","C’est une limite que j’assume, mais l’objectif était exploratoire, pas de généraliser."],
  ["Membre du jury","Exploratoire, soit. Mais alors, qu’est-ce que votre travail apporte de neuf ?","Defenda a contribuição de forma precisa.","Use Ce qu’il apporte, à mon sens, c’est…","Ce qu’il apporte, à mon sens, c’est une grille d’analyse qu’on pourra tester à plus grande échelle."],
  ["Membre du jury","Et si c’était à refaire, que changeriez-vous ?","Proponha melhorias com o condicional passado.","Use Si c’était à refaire, j’aurais…","Si c’était à refaire, j’aurais diversifié les terrains et j’aurais commencé les entretiens plus tôt."]
 ],["Reconheci a limitação sem me desculpar demais.", "Formulei a contribuição com precisão.", "Usei o condicional passado para propor melhorias."]),
 d("diner-tendu","C2","Un dîner qui dérape","Jantar de família em que a conversa sobre política esquenta","Desarmar a tensão com humor e nuance, sem abrir mão da própria opinião.",[
  ["Oncle","De toute façon, les jeunes ne veulent plus travailler, c’est bien connu.","Responda com humor, sem agressividade.","Use C’est bien connu… ou pas tant que ça.","C’est bien connu… ou pas tant que ça. Moi, je connais surtout des jeunes qui cumulent deux boulots."],
  ["Oncle","Oh, tu vas pas me dire que c’était pire à mon époque !","Nuance a comparação entre gerações.","Use Je ne dirais pas pire, je dirais différent :…","Je ne dirais pas pire, je dirais différent : vous trouviez un CDI plus facilement, nous, on a des loyers deux fois plus chers."],
  ["Tante","Bon, on ne va pas refaire le monde ce soir. Qui reprend du fromage ?","Encerre o assunto com leveza, mantendo sua posição.","Use On en reparlera… en attendant…","On en reparlera au dessert, tonton. En attendant, je veux bien du fromage !"]
 ],["Usei humor sem desqualificar o outro.", "Matizei a comparação com um argumento concreto.", "Encerrei o assunto com leveza sem recuar na opinião."])
);
frenchDialogues.push(
 d("marche-samedi","A1","Au marché","Numa feira de bairro","Pedir frutas, quantidades e pagar.",[
  ["Marchand","Bonjour ! Qu’est-ce qu’il vous faut aujourd’hui ?","Peça um quilo de maçãs.","Je voudrais un kilo de…","Bonjour ! Je voudrais un kilo de pommes, s’il vous plaît."],
  ["Marchand","Voilà. Et avec ça ?","Peça também três tomates.","Et aussi trois…","Et aussi trois tomates, s’il vous plaît."],
  ["Marchand","Ça fait quatre euros cinquante.","Pague e agradeça.","Voilà cinq euros. Merci !","Voilà cinq euros. Merci, bonne journée !"]
 ],["Usei je voudrais para pedir.", "Indiquei quantidades com clareza.", "Agradeci e me despedi."]),
 d("nouveau-voisin","A1","Un nouveau voisin","No corredor do prédio","Apresentar-se a um vizinho e trocar informações simples.",[
  ["Voisine","Bonjour ! Vous êtes le nouveau voisin du troisième ?","Confirme e diga seu nome.","Oui, je suis… Je m’appelle…","Oui, c’est moi. Je m’appelle Lucas, enchanté !"],
  ["Voisine","Enchantée ! Vous êtes ici pour le travail ?","Diga que é estudante.","Non, je suis étudiant(e)…","Non, je suis étudiant à l’université."],
  ["Voisine","Si vous avez besoin de quelque chose, je suis au deuxième.","Agradeça com simpatia.","C’est très gentil, merci.","C’est très gentil, merci beaucoup ! Bonne soirée."]
 ],["Cumprimentei e me apresentei.", "Respondi com frase completa.", "Agradeci com cortesia."]),
 d("rendez-vous-medecin","A2","Prendre rendez-vous","Ao telefone com o consultório médico","Marcar uma consulta e confirmar dia e hora.",[
  ["Secrétaire","Cabinet du docteur Martin, bonjour.","Diga que quer marcar uma consulta.","Je voudrais prendre rendez-vous…","Bonjour, je voudrais prendre rendez-vous avec le docteur Martin, s’il vous plaît."],
  ["Secrétaire","Jeudi à 10 h ou vendredi à 15 h, ça vous va ?","Escolha um horário e explique por quê.","Je préfère… parce que…","Je préfère vendredi à 15 h, parce que je travaille le jeudi matin."],
  ["Secrétaire","C’est noté. Vous pouvez me donner votre nom ?","Dê seu nome e soletre o sobrenome.","Je m’appelle… ça s’écrit…","Je m’appelle Lucas Martins, ça s’écrit M-A-R-T-I-N-S."]
 ],["Fiz o pedido com cortesia.", "Justifiquei minha escolha.", "Soletrei com clareza."]),
 d("retour-vetement","A2","Rendre un vêtement","Numa loja de roupas","Devolver ou trocar um produto com educação.",[
  ["Vendeur","Bonjour, je peux vous aider ?","Diga que quer devolver uma camisa.","Je voudrais rendre…","Bonjour, je voudrais rendre cette chemise. Elle est trop petite."],
  ["Vendeur","Vous avez le ticket de caisse ?","Diga que sim e peça uma troca.","Oui, voilà. Est-ce que je peux…","Oui, le voilà. Est-ce que je peux l’échanger contre une taille plus grande ?"],
  ["Vendeur","Désolé, nous n’avons plus cette taille.","Peça o reembolso.","Dans ce cas, je préférerais…","Dans ce cas, je préférerais être remboursé, si c’est possible."]
 ],["Expliquei o problema.", "Pedi a troca com educação.", "Propus uma alternativa."]),
 d("voyage-annule","B1","Un vol annulé","No balcão da companhia aérea","Reclamar, entender as opções e negociar uma solução.",[
  ["Agent","Votre vol a été annulé à cause de la météo.","Pergunte quais são as opções.","Qu’est-ce que vous me proposez ?","C’est très embêtant. Qu’est-ce que vous me proposez comme solution ?"],
  ["Agent","Il y a un vol demain matin à 7 h.","Explique que tem um compromisso e peça outra opção.","J’ai un rendez-vous important…","J’ai un rendez-vous important demain à midi. Il n’y a pas un vol ce soir ?"],
  ["Agent","Non, mais on peut vous offrir l’hôtel et le dîner.","Aceite e peça confirmação por escrito.","D’accord, mais pourriez-vous…","D’accord, mais pourriez-vous me donner une confirmation écrite, s’il vous plaît ?"]
 ],["Mantive a calma ao reclamar.", "Expliquei meu problema concreto.", "Pedi confirmação escrita."]),
 d("club-lecture","B1","Un club de lecture","Num clube de leitura","Dar opinião sobre um livro e reagir a outra opinião.",[
  ["Animatrice","Alors, qu’avez-vous pensé du roman ?","Dê sua opinião com um motivo.","J’ai trouvé que… parce que…","J’ai trouvé le roman passionnant, parce que les personnages sont très crédibles."],
  ["Animatrice","Certains l’ont trouvé trop lent. Vous êtes d’accord ?","Concorde em parte e explique.","Je comprends, mais…","Je comprends, le début est un peu lent, mais la fin m’a vraiment surpris."],
  ["Animatrice","Vous le recommanderiez à qui ?","Recomende a um tipo de leitor.","Je le conseillerais à…","Je le conseillerais à ceux qui aiment les histoires de famille."]
 ],["Dei opinião justificada.", "Concordei em parte com nuance.", "Fiz uma recomendação clara."]),
 d("negociation-loyer","B2","Négocier un loyer","Com a imobiliária","Negociar condições de aluguel com argumentos.",[
  ["Agent immobilier","Le loyer est de 950 euros, charges comprises.","Argumente que o preço está acima do mercado.","D’après ce que j’ai vu…","D’après ce que j’ai vu dans le quartier, des appartements similaires coûtent moins cher."],
  ["Agent immobilier","C’est vrai, mais celui-ci a été rénové récemment.","Reconheça e proponha um valor.","Je l’entends, toutefois…","Je l’entends, toutefois je pourrais m’engager sur trois ans pour 880 euros."],
  ["Agent immobilier","Je dois en parler au propriétaire.","Peça uma resposta com prazo.","Pourriez-vous me tenir au courant…","Très bien. Pourriez-vous me tenir au courant d’ici vendredi ?"]
 ],["Apoiei meu pedido em dados.", "Fiz uma concessão real.", "Defini um prazo para a resposta."]),
 d("feedback-collegue","B2","Un retour délicat","Numa conversa com um colega","Dar um retorno crítico de forma construtiva.",[
  ["Collègue","Tu as eu le temps de lire mon rapport ?","Elogie um ponto concreto.","Oui, j’ai apprécié…","Oui, j’ai beaucoup apprécié la clarté de ton introduction."],
  ["Collègue","Merci ! Il y a quelque chose à améliorer ?","Aponte um problema com tato.","En revanche, il me semble que…","En revanche, il me semble que certaines données ne sont pas encore sourcées."],
  ["Collègue","Ah, tu crois que c’est grave ?","Tranquilize e proponha ajuda.","Ce n’est pas grave, mais…","Ce n’est pas grave, mais ce serait plus solide. Je peux t’aider à vérifier si tu veux."]
 ],["Comecei pelo positivo.", "Critiquei com precisão e tato.", "Ofereci ajuda concreta."]),
 d("interview-radio","C1","Une interview à la radio","Num programa de rádio","Responder a perguntas difíceis com nuance e precisão.",[
  ["Journaliste","Votre projet de jardins partagés est-il vraiment utile ?","Defenda o projeto com um argumento.","Il contribue à…","Il contribue à recréer du lien entre voisins tout en valorisant des espaces abandonnés."],
  ["Journaliste","Certains disent qu’il profite surtout aux classes moyennes.","Reconheça o risco e responda.","C’est une critique légitime ; c’est pourquoi…","C’est une critique légitime ; c’est pourquoi nous réservons la moitié des parcelles aux familles du quartier."],
  ["Journaliste","Comment mesurerez-vous son impact ?","Proponha indicadores.","Nous suivrons notamment…","Nous suivrons notamment la diversité des participants et la fréquentation au fil de l’année."]
 ],["Defendi a ideia com argumento.", "Respondi à crítica sem fugir.", "Propus indicadores verificáveis."]),
 d("conseil-classe","C1","Un conseil de classe","Numa reunião pedagógica","Defender um aluno com equilíbrio entre fatos e contexto.",[
  ["Directrice","Les résultats de Karim ont beaucoup baissé ce trimestre.","Contextualize sem negar os fatos.","Certes, mais il faut tenir compte…","Certes, mais il faut tenir compte de la situation familiale difficile qu’il traverse."],
  ["Directrice","Faut-il lui imposer un redoublement ?","Proponha uma alternativa.","Plutôt que…, je proposerais…","Plutôt qu’un redoublement, je proposerais un tutorat et un suivi régulier."],
  ["Directrice","Et si cela ne suffit pas ?","Defina um critério de reavaliação.","Dans ce cas, nous pourrions…","Dans ce cas, nous pourrions refaire le point en mars, avec des objectifs précis."]
 ],["Reconheci os fatos.", "Propus alternativa fundamentada.", "Defini critério de reavaliação."]),
 d("debat-traduction","C2","Traduire l’intraduisible","Num debate entre tradutores","Discutir limites da tradução com argumentos sutis.",[
  ["Traductrice","Peut-on vraiment traduire un jeu de mots ?","Tome posição com nuance.","On ne le traduit pas tant qu’on…","On ne le traduit pas tant qu’on le recrée : l’effet compte davantage que la lettre."],
  ["Traductrice","Mais alors, le texte cible n’est-il pas infidèle ?","Discuta a noção de fidelidade.","Tout dépend de ce à quoi…","Tout dépend de ce à quoi l’on prétend être fidèle : au sens, au rythme ou à l’effet produit."],
  ["Traductrice","Et la note du traducteur, solution ou aveu d’échec ?","Avalie com equilíbrio.","Elle peut être…, à condition que…","Elle peut être précieuse, à condition qu’elle éclaire le lecteur sans lui imposer une seule lecture."]
 ],["Formulei posição matizada.", "Questionei o conceito de fidelidade.", "Avaliei com critérios claros."]),
 d("ville-futur","C2","La ville de demain","Num colóquio sobre urbanismo","Avaliar uma proposta ambiciosa e seus pressupostos.",[
  ["Urbaniste","Une ville sans voitures d’ici 2040, est-ce souhaitable ?","Distinga o desejável do possível.","Souhaitable, sans doute ; réalisable, c’est…","Souhaitable, sans doute ; réalisable, c’est une autre affaire, surtout pour les banlieues mal desservies."],
  ["Urbaniste","Vous craignez donc une ville à deux vitesses ?","Explique o risco com precisão.","Je crains surtout que…","Je crains surtout que les plus éloignés des centres en paient le prix sans en tirer les bénéfices."],
  ["Urbaniste","Quelle condition poseriez-vous ?","Proponha uma condição justa.","Je ne l’envisagerais qu’à condition que…","Je ne l’envisagerais qu’à condition que des transports publics fiables précèdent toute interdiction."]
 ],["Distingui desejável e realizável.", "Identifiquei quem paga o custo.", "Formulei condição precisa."])
);
const w=(id,level,title,genre,situation,task,plan,criteria,model)=>({id,level,title,genre,situation,task,plan,criteria,model});
export const frenchWritings=[
 w('message-presentation','A1','Se présenter par message','Mensagem curta','Você entrou em um grupo de estudantes francófonos.','Escreva uma mensagem dizendo nome, origem, onde mora e um interesse.',['Saudação e nome','País ou cidade','Interesse e despedida'],['Usei frases compreensíveis.','Incluí dados pedidos.','Revisei acentos e artigos.'],'Bonjour ! Je m’appelle… Je viens de… J’habite à… J’aime… À bientôt !'),
 w('courriel-rendezvous','A1','Un rendez-vous simple','E-mail breve','Você precisa confirmar um encontro.','Confirme dia e horário, agradeça e termine com uma despedida.',['Saudação','Confirmação clara','Agradecimento'],['Indiquei dia e hora.','Usei tom adequado.','Terminei a mensagem.'],'Bonjour, je confirme notre rendez-vous de… à… Merci et à bientôt.'),
 w('invitation-message','A2','Inviter un ami','Mensagem informal','Um amigo visita sua cidade.','Convide-o para um passeio, dê detalhes e ofereça alternativa.',['Proposta de passeio','Lugar e horário','Alternativa'],['Usei convite cortês.','Esclareci detalhes práticos.','Apresentei opção alternativa.'],'Salut ! Est-ce que tu veux… ? On pourrait se retrouver… Sinon,…'),
 w('reclamation-simple','A2','Un problème de réservation','E-mail de atendimento','Sua reserva não corresponde ao pedido.','Explique o problema, identifique a reserva e peça uma solução.',['Identificação','Descrição objetiva','Pedido de solução'],['Apresentei informação necessária.','Expliquei o problema.','Formulei pedido educado.'],'Bonjour, j’ai réservé… Cependant,… Pourriez-vous… ? Merci.'),
 w('experience-passee','B1','Raconter une expérience','Relato pessoal','Você participou de uma atividade cultural.','Conte o que aconteceu, como reagiu e o que aprendeu.',['Contexto e cronologia','Detalhe importante','Reflexão final'],['Usei passado de maneira coerente.','Liguei acontecimentos.','Expliquei minha reação.'],'La semaine dernière,… Au début,… Ensuite,… Cette expérience m’a appris que…'),
 w('lettre-candidature','B1','Une candidature','E-mail profissional','Uma instituição abre vagas para um projeto voluntário.','Escreva candidatura explicando experiência e disponibilidade.',['Motivo do contato','Experiência relevante','Disponibilidade e fechamento'],['Expliquei motivação.','Dei exemplo de experiência.','Mantive registro profissional.'],'Madame, Monsieur, je souhaite participer à… J’ai déjà… Je suis disponible…'),
 w('opinion-transports','B2','Faut-il changer nos déplacements ?','Texto de opinião','O jornal local recebe propostas sobre mobilidade.','Defenda posição, considere contraponto e proponha medida concreta.',['Tese e razões','Objeção plausível','Proposta e conclusão'],['Apresentei argumentação organizada.','Respondi a uma objeção.','Propus ação concreta.'],'À mon sens,… Certes,… Toutefois,… C’est pourquoi…'),
 w('rapport-teletravail','B2','Bilan du télétravail','Relatório curto','Uma equipe avalia novo regime híbrido.','Apresente vantagens e limites e recomende uma próxima etapa.',['Contexto e critério','Benefícios e limites','Recomendação'],['Diferenciei fatos e opiniões.','Avaliei prós e contras.','Justifiquei recomendação.'],'Ce bilan met en évidence… En revanche,… Nous recommandons…'),
 w('analyse-recherche','C1','Un résultat à interpréter','Nota analítica','Um levantamento associa hábitos de estudo a desempenho, sem comprovar causa.','Explique o achado, duas limitações e uma conclusão proporcional às evidências.',['Resultado sem causalidade','Limitações e alternativas','Conclusão prudente'],['Evitei inferência causal indevida.','Examinei limites das evidências.','Formulei conclusão calibrada.'],'Les données suggèrent… Néanmoins,… D’autres facteurs pourraient…'),
 w('lettre-mediation','C1','Réconcilier deux positions','Carta de mediação','Duas equipes discordam do prazo de um projeto comum.','Reformule as necessidades de cada equipe e proponha compromisso com condição.',['Reformulação imparcial','Pontos de convergência','Proposta condicionada'],['Preservei interesses de ambas as partes.','Propus critérios verificáveis.','Usei registro diplomático.'],'Je comprends que… De votre côté,… Une solution envisageable serait…'),
 w('essai-nuance','C2','Technologie et responsabilité','Ensaio argumentativo','Um debate reduz regulação tecnológica à oposição entre inovação e proibição.','Questione a dicotomia, compare riscos e proponha governança proporcional.',['Análise de pressupostos','Valores e riscos em tensão','Princípio com exceções'],['Desmontei simplificação sem caricatura.','Mantive coerência argumentativa.','Reconheci condições e limites.'],'Présenter le choix comme une alternative exclusive serait trompeur…'),
 w('critique-litteraire','C2','Une lecture plurielle','Crítica literária','Um narrador fictício contradiz a própria memória em diferentes capítulos.','Compare duas leituras possíveis, indique indícios a procurar e conclua com nuance.',['Hipóteses concorrentes','Indícios textuais relevantes','Síntese não dogmática'],['Distingui hipótese e fato.','Comparei interpretações fundamentadas.','Evitei conclusão absoluta.'],'La contradiction peut être comprise comme… Une autre hypothèse…')
];

// v0.40 — duas tarefas adicionais por nível, com planejamento e critérios auditáveis.
frenchWritings.push(
 w('liste-achats','A1','Une liste pour le marché','Lista funcional','Você fará compras para um jantar com amigos.','Escreva itens com quantidades e uma frase para pedir ajuda.',['Organize os itens','Indique quantidades','Peça ajuda cortês'],['Listei itens compreensíveis.','Usei quantidades.','Formulei pedido simples.'],'Il nous faut deux tomates, une baguette et un litre de lait. Peux-tu acheter le pain ?'),
 w('carte-postale','A1','Une carte postale','Cartão-postal','Você visitou uma cidade francesa e envia notícias a um amigo.','Escreva onde está, o que vê e como se sente, com despedida.',['Saudação e local','Duas descrições','Sentimento e despedida'],['Identifiquei lugar e situação.','Usei frases simples ligadas.','Incluí despedida adequada.'],'Salut ! Je suis à Lyon. Il fait beau et je visite un musée. Je suis content. À bientôt !'),
 w('itineraire-ami','A2','Indiquer un chemin','Mensagem prática','Um amigo precisa chegar da estação à sua casa.','Descreva percurso por etapas, localização e ponto de referência.',['Ponto de partida','Duas instruções sequenciais','Referência e chegada'],['Usei imperativos claros.','Indiquei sequência.','Confirmei destino.'],'À la sortie de la gare, tourne à droite. Continue tout droit jusqu’à la place. Mon immeuble est en face de la pharmacie.'),
 w('annuler-sortie','A2','Changer de programme','Mensagem informal','Você precisa cancelar um passeio por imprevisto.','Desculpe-se, explique o motivo e sugira nova data.',['Desculpa','Explicação suficiente','Nova proposta'],['Mantive tom amistoso.','Expliquei sem excesso.','Propus alternativa concreta.'],'Désolé, je ne peux pas venir ce soir parce que je travaille. Est-ce que dimanche après-midi te conviendrait ?'),
 w('portrait-ville','B1','Ma ville a changé','Crônica breve','Sua cidade ganhou um parque e novas ciclovias.','Compare antes e depois, relate reação e dê opinião fundamentada.',['Situação anterior','Transformações com exemplos','Balanço pessoal'],['Distingui passado e presente.','Apoiei observações em exemplos.','Concluí com opinião explicada.'],'Il y a quelques années, le quartier était moins agréable. Depuis, un parc a ouvert… À mon avis…'),
 w('compte-rendu-reunion','B1','Compte rendu associatif','Ata resumida','Uma associação decidiu organizar uma feira cultural.','Resuma decisões, responsabilidades e próximos passos em registro claro.',['Tema e participantes','Decisões e responsáveis','Prazos e acompanhamento'],['Separei fatos e propostas.','Registrei responsáveis.','Deixei próximos passos claros.'],'Lors de la réunion, nous avons décidé d’organiser… Marie préparera… La prochaine réunion aura lieu…'),
 w('critique-application','B2','Une application utile ?','Resenha crítica','Uma escola pede avaliação de um aplicativo educativo.','Avalie usabilidade, acessibilidade, privacidade e apresente recomendação qualificada.',['Critérios de avaliação','Evidências e limites','Recomendação com condições'],['Usei critérios explícitos.','Considerei riscos e benefícios.','Justifiquei a conclusão.'],'L’application facilite la révision ; cependant, son accessibilité reste à vérifier. Je la recommanderais à condition de…'),
 w('tribune-eau','B2','Une politique de l’eau','Artigo de opinião','Há debate local sobre consumo de água e justiça social.','Defenda política com dados a verificar, objeção e medida proporcional.',['Problema e tese','Objeção com resposta','Medida e avaliação'],['Evitei dados inventados.','Reconheci efeitos distributivos.','Propus avaliação verificável.'],'Une politique efficace doit tenir compte des usages essentiels. Certes,… Néanmoins,…'),
 w('note-synthese','C1','Faire une synthèse nuancée','Nota de síntese','Dois relatos sobre trabalho remoto apresentam vantagens e dificuldades diferentes.','Sintetize convergências e divergências, sem inventar números ou citações.',['Pontos compartilhados','Divergências relevantes','Limites da amostra'],['Distingui relatos e fatos.','Não extrapolei os casos.','Mantive neutralidade analítica.'],'Les deux témoignages soulignent… Toutefois, ils diffèrent sur… Il serait prématuré d’en déduire…'),
 w('memoire-concertation','C1','Proposer une consultation','Memorando institucional','Uma prefeitura debate horário de bibliotecas públicas.','Proponha consulta inclusiva com critérios e uso responsável das respostas.',['Problema e partes interessadas','Metodologia e acessibilidade','Decisão e prestação de contas'],['Reconheci públicos distintos.','Propus coleta sem viés evidente.','Expliquei como devolver resultados.'],'Une consultation pertinente devrait associer les usagers réguliers et occasionnels…'),
 w('essai-justice-climatique','C2','Responsabilités climatiques','Ensaio dialético','Em debate internacional há disputa sobre responsabilidades históricas e capacidades atuais.','Analise concepções rivais de justiça e formule posição condicionada.',['Definições e pressupostos','Comparação de princípios','Síntese com ressalvas'],['Evitei falsa dicotomia.','Considerei escalas e assimetrias.','Formulei critério sujeito a revisão.'],'Opposer responsabilités historiques et capacités présentes masque une difficulté plus profonde…'),
 w('critique-recits','C2','Ce que raconte un silence','Ensaio de crítica textual','Uma personagem narra acontecimentos mas omite as motivações de outras pessoas.','Analise duas hipóteses sobre as omissões, indique evidências necessárias e proponha leitura provisória.',['Hipóteses alternativas','Efeitos de voz e focalização','Conclusão não definitiva'],['Separei interpretação e evidência.','Considerei perspectiva narrativa.','Evitei solução dogmática.'],'Le silence du narrateur peut révéler une limite de sa perception ; toutefois, une stratégie délibérée reste envisageable…')
);
frenchWritings.push(
 w("liste-courses","A1","La liste de courses","Lista e bilhete","Você vai receber amigos para jantar.","Escreva um bilhete para o colega de casa com cinco compras e quantidades.",["Saudação curta", "Cinco produtos com quantidades", "Agradecimento"],["Usei quantidades simples.", "Escrevi os artigos corretamente.", "Fui claro e breve."],"Salut Paul ! Pour ce soir, peux-tu acheter un kilo de tomates, deux baguettes, du fromage, une bouteille d’eau et des fruits ? Merci !"),
 w("journee-type","A1","Ma journée","Texto pessoal curto","Um correspondente quer saber como é o seu dia.","Descreva sua rotina com três horários e uma atividade de que você gosta.",["Manhã", "Tarde e noite", "Gosto pessoal"],["Usei o presente corretamente.", "Indiquei horários.", "Mencionei um gosto."],"Je me lève à sept heures. Je vais à l’université à huit heures. Le soir, je dîne à vingt heures. J’aime lire avant de dormir."),
 w("avis-restaurant","A2","Un avis en ligne","Avaliação curta","Você jantou num restaurante novo.","Escreva uma avaliação com um elogio, uma crítica e uma recomendação.",["Contexto da visita", "Ponto positivo e negativo", "Recomendação"],["Usei o passé composé.", "Equilibrei elogio e crítica.", "Recomendei de forma clara."],"Nous avons dîné ici samedi soir. Les plats étaient délicieux, mais le service était un peu lent. Je le recommande pour un repas en famille."),
 w("souvenir-vacances","A2","Un souvenir de vacances","Relato pessoal","Uma revista estudantil pede lembranças de viagem.","Conte uma viagem marcante usando passé composé e imparfait.",["Onde e quando", "O que aconteceu", "Como você se sentiu"],["Usei passé composé e imparfait.", "Organizei a sequência.", "Expressei um sentimento."],"L’été dernier, je suis allé à la plage avec mes cousins. Il faisait très chaud. Un jour, nous avons vu des dauphins. J’étais très content."),
 w("lettre-motivation-stage","B1","Demander un stage","Carta de candidatura","Você quer um estágio de verão numa empresa francesa.","Apresente-se, explique sua motivação e indique disponibilidade.",["Apresentação", "Motivação com exemplos", "Disponibilidade e fórmula final"],["Usei registro formal.", "Dei exemplos concretos.", "Usei fórmula de encerramento adequada."],"Madame, Monsieur, étudiant en ingénierie, je souhaite effectuer un stage dans votre entreprise… Je reste à votre disposition…"),
 w("reclamation-colis","B1","Un colis perdu","E-mail de reclamação","Uma encomenda não chegou depois de três semanas.","Descreva o problema, cite o número do pedido e peça uma solução com prazo.",["Fatos e datas", "Consequência para você", "Pedido e prazo"],["Fui preciso nos fatos.", "Mantive tom firme e educado.", "Pedi solução concreta."],"Madame, Monsieur, j’ai commandé un article le 3 mai (commande n° …), mais je ne l’ai toujours pas reçu. Je vous prie de…"),
 w("lettre-lecteur","B2","Courrier des lecteurs","Carta a um jornal","Um jornal publicou um artigo sobre a proibição de celulares nas escolas.","Responda com tese, um argumento, uma concessão e uma proposta.",["Referência ao artigo", "Argumento e concessão", "Proposta concreta"],["Expus tese clara.", "Fiz concessão real.", "Propus solução viável."],"Suite à votre article du 12 mars, je souhaiterais nuancer… Certes,… Néanmoins, je propose…"),
 w("rapport-sortie","B2","Bilan d’une sortie scolaire","Relatório breve","Você organizou uma visita de turma a um museu.","Faça um balanço com objetivos, resultados, problemas e recomendações.",["Objetivos", "Resultados e problemas", "Recomendações"],["Separei fatos e avaliação.", "Mencionei problemas sem culpar.", "Recomendei melhorias."],"La sortie avait pour objectif de… Les élèves ont… Toutefois, le retard du car… Pour la prochaine fois, il conviendrait de…"),
 w("compte-rendu-conference","C1","Compte rendu de conférence","Relato crítico","Você assistiu a uma conferência sobre sono e desempenho.","Resuma a tese, avalie as evidências e indique limites.",["Tese do palestrante", "Evidências apresentadas", "Limites e avaliação"],["Resumi sem distorcer.", "Avaliei as evidências.", "Indiquei limites com precisão."],"L’intervenante a soutenu que… Elle s’est appuyée sur… Il convient toutefois de souligner que…"),
 w("lettre-recommandation","C1","Une lettre de recommandation","Carta formal","Uma ex-colega pede uma carta de recomendação para um mestrado.","Recomende com exemplos concretos, sem exageros, e conclua com uma avaliação clara.",["Contexto da relação", "Qualidades com exemplos", "Avaliação final"],["Dei exemplos verificáveis.", "Evitei elogios vagos.", "Mantive registro formal."],"C’est avec plaisir que je recommande Mme… que j’ai eu l’occasion d’encadrer pendant… Elle a notamment…"),
 w("chronique-langue","C2","Une chronique sur la langue","Crônica","Um jornal pede uma crônica sobre as palavras que entram no dicionário.","Escreva uma crônica com humor sutil, exemplos e uma reflexão sobre a norma.",["Gancho e exemplos", "Reflexão sobre a norma", "Conclusão com ironia leve"],["Usei humor sem caricatura.", "Equilibrei exemplos e reflexão.", "A conclusão tem estilo."],"Chaque printemps, le dictionnaire accueille ses nouveaux pensionnaires… On s’en offusque, puis on les emploie…"),
 w("essai-memoire-numerique","C2","La mémoire à l’ère numérique","Ensaio","Num concurso de ensaios, o tema é: temos o direito de ser esquecidos?","Analise tensões entre memória, privacidade e informação e formule uma posição matizada.",["Problematização", "Argumentos opostos", "Posição condicionada"],["Problematizei sem simplificar.", "Confrontei valores em conflito.", "Formulei posição com ressalvas."],"Si Internet n’oublie rien, faut-il pour autant tout conserver ? … Il ne s’agit pas d’effacer l’histoire, mais de…")
);
export const frenchLevels=['A1','A2','B1','B2','C1','C2'];
export const frenchDialogue=id=>frenchDialogues.find(item=>item.id===id)||null;
export const frenchWriting=id=>frenchWritings.find(item=>item.id===id)||null;
export const frenchAtelierKey=(kind,id,index,part='answer')=>`fratelier:fr-pt-a1:${kind}:${id}:${index}:${part}`;
export function frenchCleanText(value,max=5000){return String(value??'').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').slice(0,max);}
export function frenchChecks(value){try{const x=JSON.parse(value);return Array.isArray(x)&&x.length===3?x.map(v=>v===true):[false,false,false];}catch{return [false,false,false];}}
export function validateFrenchAteliers(){
 const ids=new Set();for(const [kind,collection] of [['dialogue',frenchDialogues],['writing',frenchWritings]]){
  const per=kind==='dialogue'?7:6;if(collection.length!==per*6)throw Error(`${kind}: contagem incorreta`);
  for(const level of frenchLevels)if(collection.filter(x=>x.level===level).length!==per)throw Error(`${kind}: faltam atividades ${level}`);
  for(const item of collection){if(ids.has(item.id)||!/^[a-z0-9-]+$/.test(item.id)||!frenchLevels.includes(item.level))throw Error(`ID inválido ${item.id}`);ids.add(item.id);
   if(['title',kind==='dialogue'?'setting':'situation',kind==='dialogue'?'objective':'task'].some(k=>!item[k]?.trim()))throw Error(`Texto ausente ${item.id}`);
   if(item.criteria.length!==3||item.criteria.some(s=>s.length<12))throw Error(`Rubrica ${item.id}`);
   if(kind==='dialogue'&&(item.turns.length!==3||item.turns.some(t=>['speaker','line','task','tip','example'].some(k=>!t[k]?.trim()))))throw Error(`Turnos ${item.id}`);
   if(kind==='writing'&&(item.plan.length!==3||!item.model||!item.genre))throw Error(`Escrita ${item.id}`);
  }
 }
 return true;
}

// Portfólio exportável sem IA, mídia nem dado do curso de inglês.
export function frenchPortfolioMarkdown(writing={}){
 const lines=['# Portfólio de francês — UaiBrain Línguas','','Produções pessoais de estudo. Nenhuma resposta foi avaliada automaticamente e este documento não certifica proficiência.',''];
 for(const d of frenchDialogues){
  const stored=d.turns.map((_,i)=>String(writing[frenchAtelierKey('dialogue',d.id,i)]||'').slice(0,1200));
  if(!stored.some(Boolean))continue;
  lines.push(`## Conversa ${d.level} — ${d.title}`,'');
  for(let i=0;i<3;i++)if(stored[i])lines.push(`### Turno ${i+1}: ${d.turns[i].task}`,'',stored[i],'');
 }
 for(const w of frenchWritings){
  const draft=String(writing[frenchAtelierKey('writing',w.id,0,'draft')]||'').slice(0,5500);
  const revision=String(writing[frenchAtelierKey('writing',w.id,0,'revision')]||'').slice(0,5500);
  const reflection=String(writing[frenchAtelierKey('writing',w.id,0,'reflection')]||'').slice(0,1500);
  if(!draft&&!revision&&!reflection)continue;
  lines.push(`## Escrita ${w.level} — ${w.title}`,'');
  if(draft)lines.push('### Primeira versão','',draft,'');
  if(revision)lines.push('### Reescrita','',revision,'');
  if(reflection)lines.push('### Reflexão','',reflection,'');
 }
 return lines.join('\n').trim()+'\n';
}
