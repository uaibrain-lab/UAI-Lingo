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
 'c2-neologismes':{id:'langue-en-mouvement',title:'Língua em movimento: neologismos e uso',kind:'Cultura'}
});
export const cultureSummaryForLesson=id=>FRENCH_CULTURE_LINKS[id]||null;
