// Espanhol B1 (Espanha): fala natural nas lições de gramática do B1. As duas de ortografia
// (tildes diacríticas e g/j/h) ficam de fora, porque tratam de escrita.
const L=(es,pt,note,reg='informal')=>({source:es,target:pt,note,register:reg});
const Q=(prompt,answer,wrong,tip)=>({prompt,answer,wrong,tip});
const G='fl-es-es-grammar-';
export const NATURAL_ES_B1={
 [G+'subjuntivo-presente-7c31e5ca80a0']:{intro:'Na conversa, o subjuntivo aparece o tempo todo depois de querer que, para que e cuando no futuro: Cuando llegues, avísame.',lines:[
  L('Cuando llegues, avísame.','Quando você chegar, me avisa.','Cuando + futuro pede subjuntivo.'),
  L('Te lo digo para que lo sepas.','Estou te contando para você saber.','Para que + subjuntivo.'),
  L('No quiero que te enfades.','Não quero que você fique bravo.','Enfadarse = ficar bravo, na Espanha.'),
  L('Cuando puedas, me llamas.','Quando puder, me liga.','Cuando + subjuntivo no futuro.','neutro')],
  quiz:Q('Como dizer “me liga quando você sair do trabalho”?','Llámame cuando salgas del curro.',['Llámame cuando sales del curro.','Llámame cuando saldrás del curro.','Llámame cuando salir del curro.'],'Cuando + ação futura: subjuntivo (salgas). Curro = trabalho, gíria espanhola.')},
 [G+'expresiones-deseo-68712187bf0a']:{intro:'Os votos do dia a dia usam subjuntivo sem verbo principal: Que te mejores, Que aproveche, Que lo pases bien.',lines:[
  L('¡Que te mejores!','Melhoras!','Para quem está doente.'),
  L('¡Que aproveche!','Bom apetite!','Dito a quem está comendo.','neutro'),
  L('¡Que lo pases genial!','Aproveita muito!','Genial = ótimo.'),
  L('¡Que tengas suerte mañana!','Boa sorte amanhã!','Que + subjuntivo = desejo.')],
  quiz:Q('O que se diz a um amigo que vai viajar?','¡Que tengas buen viaje!',['¡Que tienes buen viaje!','¡Tengas buen viaje!','¡Que tendrás buen viaje!'],'Votos: que + subjuntivo (tengas).')},
 [G+'ojala-6802959b0f72']:{intro:'Ojalá vem do árabe e significa “tomara”. Sozinho ou com subjuntivo, é muito usado: ¡Ojalá!, Ojalá no llueva.',lines:[
  L('Ojalá no llueva el sábado.','Tomara que não chova no sábado.','Ojalá + subjuntivo presente.'),
  L('—¿Vienes mañana? —¡Ojalá!','—Você vem amanhã? —Tomara!','Ojalá sozinho como resposta.'),
  L('Ojalá me toque la lotería.','Tomara que eu ganhe na loteria.','Tocar la lotería = ganhar na loteria.'),
  L('Ojalá estuvieras aquí.','Queria que você estivesse aqui.','Com imperfeito: desejo difícil.','neutro')],
  quiz:Q('Como dizer “tomara que dê certo”?','Ojalá salga bien.',['Ojalá sale bien.','Ojalá saldrá bien.','Ojalá que bien salir.'],'Ojalá pede subjuntivo: salga.')},
 [G+'subjuntivo-recomendacion-0d3f7829ed5a']:{intro:'Para aconselhar sem soar mandão: Te recomiendo que…, Yo que tú…, Mejor que…',lines:[
  L('Te recomiendo que reserves antes.','Te recomendo reservar antes.','Recomendar que + subjuntivo.','neutro'),
  L('Yo que tú, no se lo diría.','Se eu fosse você, não contaria para ele.','Yo que tú = se eu fosse você.'),
  L('Mejor que vayas en metro.','Melhor você ir de metrô.','Mejor que + subjuntivo.'),
  L('Te aconsejo que no te agobies.','Te aconselho a não se estressar.','Agobiarse = ficar sufocado, estressado.')],
  quiz:Q('Como dizer “se eu fosse você, ligaria para ela”?','Yo que tú, la llamaría.',['Yo que tú, la llamo.','Yo fuera tú, la llamaría.','Si yo era tú, la llamaría.'],'Yo que tú + condicional é o jeito mais natural.')},
 [G+'subjuntivo-duda-54a83c00ae2b']:{intro:'Com dúvida vem subjuntivo: No creo que venga, Puede que llueva. Com certeza, indicativo: Creo que viene.',lines:[
  L('No creo que venga hoy.','Acho que ele não vem hoje.','No creer que + subjuntivo.'),
  L('Puede que llegue tarde.','Pode ser que eu chegue tarde.','Puede que = talvez.'),
  L('Igual se ha dormido.','Vai ver ele dormiu demais.','Igual = talvez, bem coloquial.','gíria'),
  L('Dudo que esté abierto a estas horas.','Duvido que esteja aberto a essa hora.','Dudar que + subjuntivo.','neutro')],
  quiz:Q('Como dizer “acho que não vai dar tempo”?','No creo que nos dé tiempo.',['No creo que nos da tiempo.','No creo que nos dará tiempo.','Creo que no nos dé tiempo.'],'Negação de creer: no creo que + subjuntivo (dé).')},
 [G+'subjuntivo-valoracion-edeba3ecc796']:{intro:'Para comentar algo: Qué bien que…, Es normal que…, Me parece fatal que… Todos pedem subjuntivo.',lines:[
  L('¡Qué bien que hayas venido!','Que bom que você veio!','Qué bien que + subjuntivo.'),
  L('Es normal que estés cansado.','É normal você estar cansado.','Es normal que + subjuntivo.','neutro'),
  L('Me parece fatal que no avisen.','Acho péssimo eles não avisarem.','Fatal = péssimo.','gíria'),
  L('Qué pena que no puedas venir.','Que pena que você não pode vir.','Qué pena que + subjuntivo.')],
  quiz:Q('Como dizer “que bom que você gostou”?','Qué bien que te haya gustado.',['Qué bien que te ha gustado.','Qué bien que te gustará.','Qué bien que te gustar.'],'Valoração: qué bien que + subjuntivo (te haya gustado).')},
 [G+'pluscuamperfecto-19477328ba61']:{intro:'O mais-que-perfeito conta o que já tinha acontecido antes: Cuando llegué, ya se había ido.',lines:[
  L('Cuando llegué, ya se había ido.','Quando cheguei, ele já tinha ido embora.','Había + particípio.'),
  L('Nunca había visto nada igual.','Nunca tinha visto nada igual.','Experiência anterior.'),
  L('Me había dejado las llaves en casa.','Eu tinha esquecido as chaves em casa.','Dejarse algo = esquecer algo.'),
  L('Ya te lo había dicho.','Eu já tinha te falado.','Ya + mais-que-perfeito.','neutro')],
  quiz:Q('Como dizer “o filme já tinha começado”?','La peli ya había empezado.',['La peli ya ha empezado antes.','La peli ya empezaba.','La peli ya había empezada.'],'Particípio não varia: había empezado.')},
 [G+'marcadores-perfecto-cbb0cc486bc5']:{intro:'Na Espanha, hoy, esta semana, este año, alguna vez e todavía no puxam o pretérito perfecto: Esta semana he currado mucho.',lines:[
  L('Esta semana he currado un montón.','Esta semana trabalhei muito.','Currar = trabalhar, gíria.','gíria'),
  L('¿Alguna vez has comido pulpo?','Você já comeu polvo alguma vez?','Alguna vez + perfecto.'),
  L('Todavía no me ha contestado.','Ele ainda não me respondeu.','Todavía no + perfecto.'),
  L('Este año hemos viajado poco.','Este ano viajamos pouco.','Este año + perfecto.','neutro')],
  quiz:Q('Na Espanha, como dizer “esta manhã tomei dois cafés”?','Esta mañana me he tomado dos cafés.',['Esta mañana me tomé dos cafés ayer.','Esta mañana me tomaba dos cafés.','Esta mañana he me tomado dos cafés.'],'Esta mañana, ainda hoje: pretérito perfecto.')},
 [G+'voz-pasiva-efaa5ed21d2a']:{intro:'A passiva com ser aparece mais em notícias. Na conversa, prefere-se a ativa ou o se: Lo construyeron en 1900.',lines:[
  L('El puente fue construido en 1900.','A ponte foi construída em 1900.','Ser + particípio: tom de notícia.','neutro'),
  L('Lo construyeron en 1900.','Construíram em 1900.','Na fala, a ativa é mais comum.'),
  L('El ladrón fue detenido ayer.','O ladrão foi preso ontem.','Detener = prender.','neutro'),
  L('Al final lo pillaron.','No fim, pegaram ele.','Pillar = pegar, gíria.','gíria')],
  quiz:Q('Na conversa, como dizer “o restaurante foi fechado”?','Han cerrado el restaurante.',['El restaurante ha sido cerrado por ellos.','El restaurante fue cerrando.','Han cerrados el restaurante.'],'Na fala, a ativa impessoal (han cerrado) soa mais natural.')},
 [G+'se-impersonal-52cc18c2cf63']:{intro:'O se impessoal fala de “a gente” em geral: Aquí se come muy bien, ¿Cómo se dice…?',lines:[
  L('Aquí se come de lujo.','Aqui se come muito bem.','De lujo = ótimo.','gíria'),
  L('¿Cómo se dice esto en español?','Como se fala isso em espanhol?','Pergunta clássica.','neutro'),
  L('Se está muy bien en la terraza.','Está muito gostoso no terraço.','Se está bien = é agradável.'),
  L('No se puede aparcar aquí.','Não pode estacionar aqui.','Aparcar = estacionar, na Espanha.')],
  quiz:Q('Como perguntar “como se chega ao centro?”','¿Cómo se llega al centro?',['¿Cómo se llegan al centro?','¿Cómo llega se al centro?','¿Cómo uno se llega al centro?'],'Se impessoal + verbo no singular.')},
 [G+'se-pasivo-d79fe34e3e5e']:{intro:'A passiva com se é a mais usada na fala e nos cartazes: Se alquila piso, Se venden entradas.',lines:[
  L('Se alquila piso.','Aluga-se apartamento.','Piso = apartamento, na Espanha.','neutro'),
  L('Se me ha roto el móvil.','Meu celular quebrou.','Se + me: aconteceu sem querer.'),
  L('Aquí se venden entradas.','Aqui vendem ingressos.','Plural concorda: se venden.'),
  L('Se nos ha hecho tardísimo.','Ficou tardíssimo para a gente.','Hacerse tarde = ficar tarde.')],
  quiz:Q('Como dizer “esqueci o guarda-chuva” (sem querer)?','Se me ha olvidado el paraguas.',['Me he olvidado se el paraguas.','Se olvidé el paraguas.','Se me han olvidado el paraguas.'],'Se + me + verbo concordando com a coisa: se me ha olvidado.')},
 [G+'que-relativo-7ddd8f203813']:{intro:'Que liga ideias como em português. Lo que equivale a “o que”: Lo que pasa es que…',lines:[
  L('Lo que pasa es que no tengo tiempo.','O que acontece é que não tenho tempo.','Lo que pasa es que = desculpa clássica.'),
  L('El chico que conocí ayer es majísimo.','O menino que conheci ontem é super gente boa.','Majo = simpático, na Espanha.','gíria'),
  L('Es lo que hay.','É o que tem.','Aceitação resignada.'),
  L('La peli que me recomendaste es buenísima.','O filme que você me recomendou é ótimo.','Que = que.','neutro')],
  quiz:Q('Como dizer “o que eu quero é descansar”?','Lo que quiero es descansar.',['El que quiero es descansar.','Que quiero es descansar.','Lo cual quiero es descansar.'],'Para “o que” use lo que.')},
 [G+'donde-cuando-relativo-8d7f2ae527a4']:{intro:'Donde para lugar, cuando para tempo: el bar donde nos conocimos, el día cuando… (mais natural: el día que).',lines:[
  L('Es el bar donde nos conocimos.','É o bar onde a gente se conheceu.','Donde = onde.'),
  L('¿Te acuerdas del día que nos perdimos?','Lembra do dia em que a gente se perdeu?','Na fala, el día que é mais comum que el día cuando.'),
  L('Vamos adonde tú quieras.','Vamos aonde você quiser.','Adonde com movimento.','neutro'),
  L('Fue cuando vivía en Madrid.','Foi quando eu morava em Madri.','Cuando = quando.')],
  quiz:Q('Como dizer “o restaurante onde jantamos era caro”?','El restaurante donde cenamos era caro.',['El restaurante cuando cenamos era caro.','El restaurante que cenamos en él era caro.','El restaurante cual cenamos era caro.'],'Lugar: donde.')},
 [G+'cuyo-25241dd2367f']:{intro:'Cuyo (“cujo”) é de texto formal. Na fala, quase todo mundo diz que + su ou reformula a frase.',lines:[
  L('Es un autor cuyas novelas me encantan.','É um autor cujos romances eu adoro.','Cuyo concorda com o que vem depois.','neutro'),
  L('Es el autor ese que me encantan sus novelas.','É aquele autor que eu adoro os romances dele.','Fala bem coloquial, evita cuyo.'),
  L('Tengo una amiga cuyo padre es médico.','Tenho uma amiga cujo pai é médico.','Formal.','neutro'),
  L('Tengo una amiga que su padre es médico.','Tenho uma amiga que o pai dela é médico.','Fala espontânea.')],
  quiz:Q('Na escrita formal, como dizer “a casa cujas janelas são azuis”?','La casa cuyas ventanas son azules.',['La casa cuyo ventanas son azules.','La casa que sus ventanas cuyas son azules.','La casa cuya ventanas son azules.'],'Cuyo concorda com ventanas: cuyas.')},
 [G+'condicional-compuesto-0034c66d7559']:{intro:'O condicional composto lamenta ou imagina o passado: Me habría encantado ir, Yo lo habría hecho de otra forma.',lines:[
  L('Me habría encantado ir.','Eu teria adorado ir.','Habría + particípio.'),
  L('Yo lo habría hecho de otra forma.','Eu teria feito de outro jeito.','Opinião sobre o passado.','neutro'),
  L('¿Quién lo habría dicho?','Quem diria?','Surpresa.'),
  L('Habrían llegado ya, ¿no?','Eles já deviam ter chegado, né?','Também serve para suposição no passado.')],
  quiz:Q('Como dizer “eu teria ligado para você”?','Te habría llamado.',['Te habré llamado.','Te había llamado ya mañana.','Te habría llamada.'],'Condicional composto: habría + particípio invariável.')},
 [G+'si-imperfecto-subjuntivo-e47e79d94147']:{intro:'Hipóteses: si + imperfeito do subjuntivo + condicional. Si tuviera tiempo, iría. Na Espanha também se ouve -se: si tuviese.',lines:[
  L('Si tuviera pasta, me iría de viaje.','Se eu tivesse grana, viajaria.','Pasta = dinheiro, gíria.','gíria'),
  L('Si fuera tú, no lo haría.','Se eu fosse você, não faria isso.','Si fuera tú = yo que tú.'),
  L('Si pudiera, me quedaría un día más.','Se eu pudesse, ficaria mais um dia.','Pudiera = imperfeito do subjuntivo de poder.'),
  L('Si lo supiese, te lo diría.','Se eu soubesse, te contaria.','Forma em -se, comum na Espanha.','neutro')],
  quiz:Q('Como dizer “se eu tivesse tempo, ia com vocês”?','Si tuviera tiempo, iría con vosotros.',['Si tendría tiempo, iría con vosotros.','Si tengo tiempo, iría con vosotros.','Si tuviera tiempo, iré con vosotros.'],'Nunca condicional depois de si: si tuviera…, iría.')},
 [G+'suposiciones-futuro-819be112e16b']:{intro:'O futuro também serve para supor sobre o agora: Serán las ocho, Estará en el atasco.',lines:[
  L('¿Qué hora es? —Serán las ocho.','Que horas são? —Devem ser umas oito.','Futuro = suposição no presente.'),
  L('Estará en un atasco.','Ele deve estar num engarrafamento.','Atasco = engarrafamento.'),
  L('¿Dónde habré puesto las gafas?','Onde será que eu pus os óculos?','Futuro composto = suposição no passado.'),
  L('Tendrá unos treinta años.','Ele deve ter uns trinta anos.','Idade aproximada.','neutro')],
  quiz:Q('Como dizer “ela deve estar dormindo”?','Estará durmiendo.',['Está durmiendo seguro.','Estaría durmiendo mañana.','Estará dormiendo.'],'Suposição sobre agora: futuro (estará) + gerúndio durmiendo.')},
 [G+'estilo-indirecto-pasado-94fd3c962093']:{intro:'Para recontar conversas: Me dijo que vendría, Me preguntó si estaba bien. Na fala, é comum o “y va y me dice…”.',lines:[
  L('Me dijo que vendría a las nueve.','Ele me disse que viria às nove.','Vendrá vira vendría.','neutro'),
  L('Y va y me dice que no.','E aí ele vira e me diz que não.','Y va y = e aí, para contar.','gíria'),
  L('Me preguntó si estaba bien.','Ela me perguntou se eu estava bem.','Pergunta sim/não: si.'),
  L('Me pidió que le esperara.','Ele me pediu para esperar.','Pedido: que + subjuntivo passado.')],
  quiz:Q('Como recontar “Ana disse: estou cansada”?','Ana dijo que estaba cansada.',['Ana dijo que está cansada ayer.','Ana dijo si estaba cansada.','Ana dijo que estuviera cansada.'],'Estoy vira estaba no discurso indireto.')},
};
