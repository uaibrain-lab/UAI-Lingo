// Catálogo compacto. Carregar os textos completos somente ao abrir a oficina.
export const FRENCH_CULTURE_LINKS=Object.freeze({
 'a1-temps':{id:'meteo-quotidienne',title:'A previsão e o que vestir',kind:'Cotidiano'},
 'a2-sante':{id:'soins-et-rendezvous',title:'Na consulta: sintomas e atendimento',kind:'Cotidiano'},
 'a2-travail':{id:'premier-emploi',title:'Primeiro dia no trabalho',kind:'Profissional'},
 'b2-expressions':{id:'images-et-sens',title:'Expressões figuradas sem tradução literal',kind:'Léxico'},
 'c1-collocations':{id:'associer-mots',title:'Collocations e escolhas naturais',kind:'Léxico'},
 'c1-faux-amis':{id:'amis-trompeurs',title:'Falsos cognatos no contexto',kind:'Léxico'},
 'c1-humour-ironie':{id:'ironie-en-contexte',title:'Ironia, intenção e pistas do contexto',kind:'Pragmática'},
 'c1-oral-formel':{id:'expose-et-mediation',title:'Exposição, negociação e mediação',kind:'Comunicação'},
 'c1-francophonie':{id:'francophonies-plurielles',title:'Francofonias: língua, identidade e diversidade',kind:'Cultura'},
 'c1-litterature':{id:'figures-litteraires',title:'Imagens literárias e leitura interpretativa',kind:'Literatura'},
 'c2-synonymes':{id:'nuances-lexicales',title:'Sinônimos, parônimos e precisão lexical',kind:'Léxico'},
 'c2-expressions-litt':{id:'locutions-et-proverbes',title:'Locuções e provérbios: contexto e efeito',kind:'Cultura'},
 'c2-neologismes':{id:'langue-en-mouvement',title:'Língua em movimento: neologismos e uso',kind:'Cultura'},
 'a1-formulaire':{id:'fiche-inscription',title:'A ficha de inscrição na academia',kind:'Cotidiano'},
 'a1-carte-postale':{id:'carte-de-nice',title:'Um cartão-postal de Nice',kind:'Cotidiano'},
 'a2-emotions':{id:'humeur-du-jour',title:'Como você está de verdade?',kind:'Pragmática'},
 'a2-fetes':{id:'galette-des-rois',title:'A galette des rois',kind:'Cultura'},
 'a2-opinion':{id:'avis-sur-un-cafe',title:'Opiniões sobre um café novo',kind:'Léxico'},
 'b1-critique':{id:'critique-de-film',title:'A crítica de um filme',kind:'Léxico'},
 'b1-malentendu':{id:'quiproquo-au-telephone',title:'Um mal-entendido marcado por telefone',kind:'Pragmática'},
 'b1-colocation':{id:'regles-de-coloc',title:'As regras da república',kind:'Cotidiano'},
 'b1-etudes':{id:'reviser-autrement',title:'Estudar de outro jeito',kind:'Profissional'},
 'b2-numerique':{id:'deconnexion-du-soir',title:'O direito de se desconectar',kind:'Cultura'},
 'c2-variation':{id:'septante-et-nonante',title:'Septante, nonante e o jantar',kind:'Cultura'}
});
export const cultureSummaryForLesson=id=>FRENCH_CULTURE_LINKS[id]||null;
