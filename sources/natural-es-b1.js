// Espanhol B1 (Espanha): fala natural nas lições de gramática do B1. As duas de ortografia
// (tildes diacríticas e g/j/h) ficam de fora, porque tratam de escrita.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const G='fl-es-es-grammar-';
export const NATURAL_ES_B1={
 [G+'subjuntivo-presente-7c31e5ca80a0']:{intro:'Na conversa, o subjuntivo aparece o tempo todo depois de querer que, para que e cuando no futuro: Cuando llegues, avísame.',lines:[
  L('Cuando llegues, avísame.','Quando você chegar, me avisa.','Cuando falando do futuro pede subjuntivo: cuando llegues. Avísame = me avisa.'),
  L('Te lo digo para que lo sepas.','Estou te contando para você saber.','Para que + subjuntivo dá a finalidade: para que lo sepas (para você saber).'),
  L('No quiero que te enfades.','Não quero que você fique bravo.','Querer que + outra pessoa pede subjuntivo; enfadarse é ficar bravo na Espanha.'),
  L('Cuando puedas, me llamas.','Quando puder, me liga.','Cuando puedas (subjuntivo) dá liberdade: quando puder. Me llamas = me liga.','neutro')],
  quiz:Q('Como dizer “me liga quando você sair do trabalho”?','Llámame cuando salgas del curro.',['Llámame cuando sales del curro.','Llámame cuando saldrás del curro.','Llámame cuando salir del curro.'],'Cuando + ação futura: subjuntivo (salgas). Curro = trabalho, gíria espanhola.')},
 [G+'expresiones-deseo-68712187bf0a']:{intro:'Os votos do dia a dia usam subjuntivo sem verbo principal: Que te mejores, Que aproveche, Que lo pases bien.',lines:[
  L('¡Que te mejores!','Melhoras!','¡Que te mejores! deseja melhoras a quem está doente, com subjuntivo.'),
  L('¡Que aproveche!','Bom apetite!','¡Que aproveche! se diz a quem está comendo, até a desconhecidos: bom apetite.','neutro'),
  L('¡Que lo pases genial!','Aproveita muito!','Pasarlo genial é se divertir muito; ¡que lo pases genial! deseja isso.'),
  L('¡Que tengas suerte mañana!','Boa sorte amanhã!','Que + subjuntivo expressa um desejo: que tengas suerte (boa sorte).')],
  quiz:Q('O que se diz a um amigo que vai viajar?','¡Que tengas buen viaje!',['¡Que tienes buen viaje!','¡Tengas buen viaje!','¡Que tendrás buen viaje!'],'Votos usam que + subjuntivo: ¡que tengas buen viaje!')},
 [G+'ojala-6802959b0f72']:{intro:'Ojalá vem do árabe e significa “tomara”. Sozinho ou com subjuntivo, é muito usado: ¡Ojalá!, Ojalá no llueva.',lines:[
  L('Ojalá no llueva el sábado.','Tomara que não chova no sábado.','Ojalá + subjuntivo presente é “tomara que”, para algo possível.'),
  L('—¿Vienes mañana? —¡Ojalá!','—Você vem amanhã? —Tomara!','Ojalá sozinho responde com esperança: tomara!'),
  L('Ojalá me toque la lotería.','Tomara que eu ganhe na loteria.','Tocarle la lotería a alguien é ganhar na loteria: ojalá me toque.'),
  L('Ojalá estuvieras aquí.','Queria que você estivesse aqui.','Ojalá + imperfeito do subjuntivo é um desejo difícil ou impossível.','neutro')],
  quiz:Q('Como dizer “tomara que dê certo”?','Ojalá salga bien.',['Ojalá sale bien.','Ojalá saldrá bien.','Ojalá que bien salir.'],'Ojalá pede subjuntivo: ojalá salga bien (tomara que dê certo).')},
 [G+'subjuntivo-recomendacion-0d3f7829ed5a']:{intro:'Para aconselhar sem soar mandão: Te recomiendo que…, Yo que tú…, Mejor que…',lines:[
  L('Te recomiendo que reserves antes.','Te recomendo reservar antes.','Recomendar que + subjuntivo dá um conselho: que reserves.','neutro'),
  L('Yo que tú, no se lo diría.','Se eu fosse você, não contaria para ele.','Yo que tú é “se eu fosse você”, com condicional: no se lo diría.'),
  L('Mejor que vayas en metro.','Melhor você ir de metrô.','Mejor que + subjuntivo sugere: mejor que vayas (melhor você ir).'),
  L('Te aconsejo que no te agobies.','Te aconselho a não se estressar.','Agobiarse é ficar estressado, sufocado; aconsejar que pede subjuntivo.')],
  quiz:Q('Como dizer “se eu fosse você, ligaria para ela”?','Yo que tú, la llamaría.',['Yo que tú, la llamo.','Yo fuera tú, la llamaría.','Si yo era tú, la llamaría.'],'Yo que tú + condicional é o jeito mais natural.')},
 [G+'subjuntivo-duda-54a83c00ae2b']:{intro:'Com dúvida vem subjuntivo: No creo que venga, Puede que llueva. Com certeza, indicativo: Creo que viene.',lines:[
  L('No creo que venga hoy.','Acho que ele não vem hoje.','Creer no negativo pede subjuntivo: no creo que venga.'),
  L('Puede que llegue tarde.','Pode ser que eu chegue tarde.','Puede que + subjuntivo é “pode ser que, talvez”.'),
  L('Igual se ha dormido.','Vai ver ele dormiu demais.','Igual, na fala da Espanha, é “talvez, vai ver”: igual se ha dormido.','gíria'),
  L('Dudo que esté abierto a estas horas.','Duvido que esteja aberto a essa hora.','Dudar que pede subjuntivo: dudo que esté abierto.','neutro')],
  quiz:Q('Como dizer “acho que não vai dar tempo”?','No creo que nos dé tiempo.',['No creo que nos da tiempo.','No creo que nos dará tiempo.','Creo que no nos dé tiempo.'],'Negação de creer: no creo que + subjuntivo (dé).')},
 [G+'subjuntivo-valoracion-edeba3ecc796']:{intro:'Para comentar algo: Qué bien que…, Es normal que…, Me parece fatal que… Todos pedem subjuntivo.',lines:[
  L('¡Qué bien que hayas venido!','Que bom que você veio!','Qué bien que + subjuntivo comemora algo: que bom que você veio.'),
  L('Es normal que estés cansado.','É normal você estar cansado.','Es normal que + subjuntivo avalia algo: é normal você estar cansado.','neutro'),
  L('Me parece fatal que no avisen.','Acho péssimo eles não avisarem.','Me parece fatal que + subjuntivo critica: acho péssimo que…','gíria'),
  L('Qué pena que no puedas venir.','Que pena que você não pode vir.','Qué pena que + subjuntivo lamenta: que pena que você não pode vir.')],
  quiz:Q('Como dizer “que bom que você gostou”?','Qué bien que te haya gustado.',['Qué bien que te ha gustado.','Qué bien que te gustará.','Qué bien que te gustar.'],'Valoração: qué bien que + subjuntivo (te haya gustado).')},
 [G+'pluscuamperfecto-19477328ba61']:{intro:'O mais-que-perfeito conta o que já tinha acontecido antes: Cuando llegué, ya se había ido.',lines:[
  L('Cuando llegué, ya se había ido.','Quando cheguei, ele já tinha ido embora.','Había + particípio marca o que aconteceu antes de outro passado: ya se había ido.'),
  L('Nunca había visto nada igual.','Nunca tinha visto nada igual.','Nunca había visto fala da experiência até aquele momento: nunca tinha visto.'),
  L('Me había dejado las llaves en casa.','Eu tinha esquecido as chaves em casa.','Dejarse algo é esquecer algo em algum lugar: me había dejado las llaves.'),
  L('Ya te lo había dicho.','Eu já tinha te falado.','Ya + pluscuamperfecto cobra: eu já tinha te falado.','neutro')],
  quiz:Q('Como dizer “o filme já tinha começado”?','La peli ya había empezado.',['La peli ya ha empezado antes.','La peli ya empezaba.','La peli ya había empezada.'],'No mais-que-perfeito, o particípio não varia: había empezado.')},
 [G+'marcadores-perfecto-cbb0cc486bc5']:{intro:'Na Espanha, hoy, esta semana, este año, alguna vez e todavía no puxam o pretérito perfecto: Esta semana he currado mucho.',lines:[
  L('Esta semana he currado un montón.','Esta semana trabalhei muito.','Currar é trabalhar, gíria da Espanha; esta semana pede o perfecto.','gíria'),
  L('¿Alguna vez has comido pulpo?','Você já comeu polvo alguma vez?','Alguna vez + pretérito perfecto pergunta por experiência de vida.'),
  L('Todavía no me ha contestado.','Ele ainda não me respondeu.','Todavía no + perfecto é “ainda não”: todavía no me ha contestado.'),
  L('Este año hemos viajado poco.','Este ano viajamos pouco.','Com este año, a Espanha usa o pretérito perfecto: hemos viajado.','neutro')],
  quiz:Q('Na Espanha, como dizer “esta manhã tomei dois cafés”?','Esta mañana me he tomado dos cafés.',['Esta mañana me tomé dos cafés ayer.','Esta mañana me tomaba dos cafés.','Esta mañana he me tomado dos cafés.'],'Esta mañana, ainda hoje: pretérito perfecto.')},
 [G+'voz-pasiva-efaa5ed21d2a']:{intro:'A passiva com ser aparece mais em notícias. Na conversa, prefere-se a ativa ou o se: Lo construyeron en 1900.',lines:[
  L('El puente fue construido en 1900.','A ponte foi construída em 1900.','Ser + particípio é a passiva, com tom de notícia ou livro: fue construido.','neutro'),
  L('Lo construyeron en 1900.','Construíram em 1900.','Na fala, prefere-se a ativa com sujeito vago: lo construyeron.'),
  L('El ladrón fue detenido ayer.','O ladrão foi preso ontem.','Detener é prender; fue detenido é a passiva típica de notícia.','neutro'),
  L('Al final lo pillaron.','No fim, pegaram ele.','Pillar é pegar, flagrar, na gíria: al final lo pillaron.','gíria')],
  quiz:Q('Na conversa, como dizer “o restaurante foi fechado”?','Han cerrado el restaurante.',['El restaurante ha sido cerrado por ellos.','El restaurante fue cerrando.','Han cerrados el restaurante.'],'Na fala, a ativa impessoal (han cerrado) soa mais natural.')},
 [G+'se-impersonal-52cc18c2cf63']:{intro:'O se impessoal fala de “a gente” em geral: Aquí se come muy bien, ¿Cómo se dice…?',lines:[
  L('Aquí se come de lujo.','Aqui se come muito bem.','Se + verbo dá um sujeito geral; de lujo = ótimo, de primeira.','gíria'),
  L('¿Cómo se dice esto en español?','Como se fala isso em espanhol?','¿Cómo se dice…? usa o se impessoal: como se diz?','neutro'),
  L('Se está muy bien en la terraza.','Está muito gostoso no terraço.','Se está bien é “é agradável ficar”: se está muy bien aquí.'),
  L('No se puede aparcar aquí.','Não pode estacionar aqui.','No se puede + infinitivo proíbe de modo geral; aparcar é estacionar na Espanha.')],
  quiz:Q('Como perguntar “como se chega ao centro?”','¿Cómo se llega al centro?',['¿Cómo se llegan al centro?','¿Cómo llega se al centro?','¿Cómo uno se llega al centro?'],'Se impessoal + verbo no singular: ¿cómo se llega al centro?')},
 [G+'se-pasivo-d79fe34e3e5e']:{intro:'A passiva com se é a mais usada na fala e nos cartazes: Se alquila piso, Se venden entradas.',lines:[
  L('Se alquila piso.','Aluga-se apartamento.','Se alquila é o anúncio de aluguel: aluga-se. Piso = apartamento.','neutro'),
  L('Se me ha roto el móvil.','Meu celular quebrou.','Se me + verbo mostra que algo aconteceu sem querer: se me ha roto.'),
  L('Aquí se venden entradas.','Aqui vendem ingressos.','Com se, o verbo concorda com a coisa: se venden entradas.'),
  L('Se nos ha hecho tardísimo.','Ficou tardíssimo para a gente.','Hacerse tarde é ficar tarde; se nos ha hecho = ficou tarde para nós.')],
  quiz:Q('Como dizer “esqueci o guarda-chuva” (sem querer)?','Se me ha olvidado el paraguas.',['Me he olvidado se el paraguas.','Se olvidé el paraguas.','Se me han olvidado el paraguas.'],'Se + me + verbo concordando com a coisa: se me ha olvidado.')},
 [G+'que-relativo-7ddd8f203813']:{intro:'Que liga ideias como em português. Lo que equivale a “o que”: Lo que pasa es que…',lines:[
  L('Lo que pasa es que no tengo tiempo.','O que acontece é que não tenho tempo.','Lo que pasa es que… introduz a desculpa ou o problema real.'),
  L('El chico que conocí ayer es majísimo.','O menino que conheci ontem é super gente boa.','Que retoma pessoa ou coisa; majísimo = muito gente boa.','gíria'),
  L('Es lo que hay.','É o que tem.','Es lo que hay aceita algo com resignação: é o que tem.'),
  L('La peli que me recomendaste es buenísima.','O filme que você me recomendou é ótimo.','Que, sem preposição, retoma o objeto: la peli que me recomendaste.','neutro')],
  quiz:Q('Como dizer “o que eu quero é descansar”?','Lo que quiero es descansar.',['El que quiero es descansar.','Que quiero es descansar.','Lo cual quiero es descansar.'],'Para “o que”, em espanhol, use lo que: lo que quiero es descansar.')},
 [G+'donde-cuando-relativo-8d7f2ae527a4']:{intro:'Donde para lugar, cuando para tempo: el bar donde nos conocimos, el día cuando… (mais natural: el día que).',lines:[
  L('Es el bar donde nos conocimos.','É o bar onde a gente se conheceu.','Donde retoma um lugar: el bar donde nos conocimos.'),
  L('¿Te acuerdas del día que nos perdimos?','Lembra do dia em que a gente se perdeu?','Na fala, el día que é mais comum que el día cuando.'),
  L('Vamos adonde tú quieras.','Vamos aonde você quiser.','Adonde indica movimento para um lugar; quieras é subjuntivo: aonde você quiser.','neutro'),
  L('Fue cuando vivía en Madrid.','Foi quando eu morava em Madri.','Cuando retoma um tempo; o imperfeito vivía dá o contexto.')],
  quiz:Q('Como dizer “o restaurante onde jantamos era caro”?','El restaurante donde cenamos era caro.',['El restaurante cuando cenamos era caro.','El restaurante que cenamos en él era caro.','El restaurante cual cenamos era caro.'],'Para lugar, use donde: el restaurante donde cenamos.')},
 [G+'cuyo-25241dd2367f']:{intro:'Cuyo (“cujo”) é de texto formal. Na fala, quase todo mundo diz que + su ou reformula a frase.',lines:[
  L('Es un autor cuyas novelas me encantan.','É um autor cujos romances eu adoro.','Cuyo concorda com a coisa possuída: cuyas novelas.','neutro'),
  L('Es el autor ese que me encantan sus novelas.','É aquele autor que eu adoro os romances dele.','Na fala coloquial, muita gente evita cuyo com que + su; na escrita, prefira cuyo.'),
  L('Tengo una amiga cuyo padre es médico.','Tenho uma amiga cujo pai é médico.','Cuyo é formal e concorda com padre: cuyo padre.','neutro'),
  L('Tengo una amiga que su padre es médico.','Tenho uma amiga que o pai dela é médico.','Que + su é a versão falada de cuyo; evite na escrita formal.')],
  quiz:Q('Na escrita formal, como dizer “a casa cujas janelas são azuis”?','La casa cuyas ventanas son azules.',['La casa cuyo ventanas son azules.','La casa que sus ventanas cuyas son azules.','La casa cuya ventanas son azules.'],'Cuyo concorda com o que é possuído: cuyas ventanas.')},
 [G+'condicional-compuesto-0034c66d7559']:{intro:'O condicional composto lamenta ou imagina o passado: Me habría encantado ir, Yo lo habría hecho de otra forma.',lines:[
  L('Me habría encantado ir.','Eu teria adorado ir.','Habría + particípio é o condicional composto: eu teria adorado.'),
  L('Yo lo habría hecho de otra forma.','Eu teria feito de outro jeito.','Habría hecho dá uma opinião sobre o passado: eu teria feito.','neutro'),
  L('¿Quién lo habría dicho?','Quem diria?','¿Quién lo habría dicho? expressa surpresa: quem diria?'),
  L('Habrían llegado ya, ¿no?','Eles já deviam ter chegado, né?','O condicional composto também supõe no passado: já deviam ter chegado.')],
  quiz:Q('Como dizer “eu teria ligado para você”?','Te habría llamado.',['Te habré llamado.','Te había llamado ya mañana.','Te habría llamada.'],'Condicional composto: habría + particípio invariável.')},
 [G+'si-imperfecto-subjuntivo-e47e79d94147']:{intro:'Hipóteses: si + imperfeito do subjuntivo + condicional. Si tuviera tiempo, iría. Na Espanha também se ouve -se: si tuviese.',lines:[
  L('Si tuviera pasta, me iría de viaje.','Se eu tivesse grana, viajaria.','Si + imperfeito do subjuntivo, condicional no resultado. Pasta = grana.','gíria'),
  L('Si fuera tú, no lo haría.','Se eu fosse você, não faria isso.','Si fuera tú equivale a yo que tú: se eu fosse você.'),
  L('Si pudiera, me quedaría un día más.','Se eu pudesse, ficaria mais um dia.','Pudiera = imperfeito do subjuntivo de poder.'),
  L('Si lo supiese, te lo diría.','Se eu soubesse, te contaria.','Supiese é a forma em -se de supiera, comum na Espanha.','neutro')],
  quiz:Q('Como dizer “se eu tivesse tempo, ia com vocês”?','Si tuviera tiempo, iría con vosotros.',['Si tendría tiempo, iría con vosotros.','Si tengo tiempo, iría con vosotros.','Si tuviera tiempo, iré con vosotros.'],'Nunca condicional depois de si: si tuviera…, iría.')},
 [G+'suposiciones-futuro-819be112e16b']:{intro:'O futuro também serve para supor sobre o agora: Serán las ocho, Estará en el atasco.',lines:[
  L('¿Qué hora es? —Serán las ocho.','Que horas são? —Devem ser umas oito.','O futuro supõe algo no presente: serán las ocho (devem ser oito).'),
  L('Estará en un atasco.','Ele deve estar num engarrafamento.','Estará supõe: ele deve estar. Un atasco é um engarrafamento.'),
  L('¿Dónde habré puesto las gafas?','Onde será que eu pus os óculos?','O futuro composto supõe sobre o passado: onde será que eu pus?'),
  L('Tendrá unos treinta años.','Ele deve ter uns trinta anos.','Tendrá + unos dá uma idade aproximada: deve ter uns trinta.','neutro')],
  quiz:Q('Como dizer “ela deve estar dormindo”?','Estará durmiendo.',['Está durmiendo seguro.','Estaría durmiendo mañana.','Estará dormiendo.'],'Suposição sobre agora: futuro (estará) + gerúndio durmiendo.')},
 [G+'estilo-indirecto-pasado-94fd3c962093']:{intro:'Para recontar conversas: Me dijo que vendría, Me preguntó si estaba bien. Na fala, é comum o “y va y me dice…”.',lines:[
  L('Me dijo que vendría a las nueve.','Ele me disse que viria às nove.','No relato, o futuro vendrá vira condicional: vendría.','neutro'),
  L('Y va y me dice que no.','E aí ele vira e me diz que não.','Y va y me dice conta com emoção: e aí ele vira e me diz.','gíria'),
  L('Me preguntó si estaba bien.','Ela me perguntou se eu estava bem.','Em pergunta de sim ou não relatada, use si: me preguntó si estaba bien.'),
  L('Me pidió que le esperara.','Ele me pediu para esperar.','Pedir que no passado pede imperfeito do subjuntivo: que le esperara.')],
  quiz:Q('Como recontar “Ana disse: estou cansada”?','Ana dijo que estaba cansada.',['Ana dijo que está cansada ayer.','Ana dijo si estaba cansada.','Ana dijo que estuviera cansada.'],'No discurso indireto, estoy vira estaba: Ana dijo que estaba cansada.')},
};
