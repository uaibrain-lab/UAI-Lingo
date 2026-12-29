import {mixTokens} from './english-refine.js';
import {applyNatural} from './natural-speech.js';
import {NATURAL_ES_A1} from './natural-es-a1.js';
// Original PT-BR teaching material, not derived from the reference project's curriculum.
// Each lesson has an authored explanation, contextual examples, a targeted contrast and a dialogue.
const lesson=(id,title,goal,rule,mistake,practice,examples,quiz,dialogue)=>({id,title,goal,rule,mistake,practice,examples,quiz,dialogue});
const unit=(id,title,subtitle,icon,color,lessons)=>({id,title,subtitle,icon,color,lessons});
const ES=[
unit('es-primeiros-contatos','Primeros contactos','Cumprimentar e se apresentar','👋','#e8a65e',[
lesson('es-saludos','¡Hola!','Cumprimentar e despedir-se conforme a situação.',
'Hola é neutro e o h é mudo. Buenos días serve de manhã; buenas tardes à tarde; buenas noches à noite, tanto na chegada quanto na despedida. Hasta luego é uma despedida.',
'Não diga buen día como única forma: neste curso da Espanha, a saudação usual é buenos días.',
'Cumprimente uma pessoa pela manhã e imagine uma despedida à noite.',
[['¡Hola!','Olá!'],['Buenos días','Bom dia'],['Buenas tardes','Boa tarde'],['Buenas noches','Boa noite'],['Hasta luego','Até logo']],
['Você chegou a uma aula às 9h. Como cumprimenta?','Buenos días','Buenas noches','Hasta luego','Buenas tardes'],
[['Eva','¡Hola, Luis! Buenos días.'],['Luis','¡Buenos días, Eva! Hasta luego.'],'O que Luis diz ao se despedir?','Hasta luego','Buenos días','Buenas tardes']),
lesson('es-presentacion','Me llamo…','Dizer o nome e perguntar o de outra pessoa.',
'Me llamo significa eu me chamo. ¿Cómo te llamas? é a pergunta informal; ¿Cómo se llama? pode ser usada de modo formal. Os sinais ¿ e ? delimitam perguntas.',
'Não traduza literalmente “meu nome é” como mi llamo: use me llamo ou mi nombre es.',
'Apresente-se e pergunte o nome de alguém.',
[['Me llamo Ana.','Eu me chamo Ana.'],['¿Cómo te llamas?','Como você se chama?'],['Soy Pablo.','Eu sou Pablo.'],['Mucho gusto.','Prazer.'],['¿Cómo se llama usted?','Como o(a) senhor(a) se chama?']],
['Qual pergunta usa tratamento informal?','¿Cómo te llamas?','Me llamo Ana.','Mucho gusto.','Soy Pablo.'],
[['Diego','Hola. Me llamo Diego.'],['Laura','Me llamo Laura. Mucho gusto.'],'Como se chama a segunda pessoa?','Laura','Diego','Ana']),
lesson('es-origen','¿De dónde eres?','Informar origem e idiomas.',
'Use ser + de para origem: soy de Brasil. Hablo, hablas, habla são formas de hablar. Os nomes de idiomas geralmente são escritos com minúscula: español, portugués.',
'Não confunda soy de (origem) com estoy en (localização atual).',
'Diga de onde você é e quais idiomas fala.',
[['Soy de Brasil.','Sou do Brasil.'],['Hablo portugués.','Falo português.'],['¿De dónde eres?','De onde você é?'],['Ella habla español.','Ela fala espanhol.'],['Estoy en Madrid.','Estou em Madri.']],
['Complete a ideia de origem.','Soy de Brasil.','Estoy en Madrid.','Ella habla español.','Hablo portugués.'],
[['Clara','¿De dónde eres, Pedro?'],['Pedro','Soy de Brasil. Hablo portugués.'],'Qual idioma Pedro fala?','Português','Espanhol','Alemão'])
]),
unit('es-vida-diaria','Vida diaria','Preços, horários e alimentação','☕','#9c82d9',[
lesson('es-precios','¿Cuánto cuesta?','Perguntar preços e entender números pequenos.',
'Uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez. ¿Cuánto cuesta? pergunta o preço singular; ¿Cuánto cuestan? pergunta o preço de vários itens. Euro tem plural euros.',
'Use cuesta com um item, e cuestan com vários: ¿Cuánto cuestan los libros?',
'Imagine dois objetos à venda e pergunte quanto custam.',
[['Dos euros','Dois euros'],['¿Cuánto cuesta?','Quanto custa?'],['Cuesta cinco euros.','Custa cinco euros.'],['¿Cuánto cuestan los libros?','Quanto custam os livros?'],['Diez euros','Dez euros']],
['Você quer o preço de vários livros. Qual pergunta?','¿Cuánto cuestan los libros?','¿Cuánto cuesta?','Cuesta cinco euros.','Dos euros'],
[['Cliente','¿Cuánto cuesta el café?'],['Camarero','Cuesta dos euros.'],'Qual é o preço do café?','Dois euros','Cinco euros','Dez euros']),
lesson('es-cafe','En la cafetería','Pedir bebidas ou comida com cortesia.',
'Un café, una tostada, el agua (feminino com artigo singular el antes do a tônico; uma água = un agua). Quiero expressa desejo; para pedir educadamente, acrescente por favor ou use Quisiera.',
'Não diga la agua no singular; use el agua. O adjetivo e o plural continuam femininos: agua fría, las aguas.',
'Peça uma bebida e um alimento; depois peça a conta.',
[['Un café, por favor.','Um café, por favor.'],['Quiero una tostada.','Quero uma torrada.'],['Quisiera agua, por favor.','Gostaria de água, por favor.'],['La cuenta, por favor.','A conta, por favor.'],['Agua fría','Água fria']],
['Qual expressão pede a conta?','La cuenta, por favor.','Agua fría','Un café, por favor.','Quiero una tostada.'],
[['Cliente','Quisiera un café y una tostada, por favor.'],['Camarera','Claro, aquí tiene.'],'O que o cliente pediu?','Café e torrada','Café com leite e pão','Somente café']),
lesson('es-horas','¿Qué hora es?','Compreender horários simples.',
'Use es la una para uma hora; son las dos ou mais (son las dos). Para indicar quando algo acontece, use a la una ou a las dos. Y media indica meia hora.',
'Não use son la una; o singular exige es la una.',
'Diga a hora atual e quando começa uma aula.',
[['Es la una.','É uma hora.'],['Son las dos.','São duas horas.'],['Son las tres y media.','São três e meia.'],['La clase empieza a las cuatro.','A aula começa às quatro.'],['¿Qué hora es?','Que horas são?']],
['Qual frase corresponde a 1h?','Es la una.','Son las dos.','Son las tres y media.','La clase empieza a las cuatro.'],
[['Inés','¿A qué hora empieza la clase?'],['Raúl','A las cuatro.'],'A aula começa a que horas?','Às quatro','Às duas','À uma'])
]),
unit('es-cidade','Por la ciudad','Orientar-se e pedir ajuda','🧭','#4ba99c',[
lesson('es-direcciones','¿Dónde está…?','Perguntar e entender localização.',
'¿Dónde está…? pergunta a localização de lugar conhecido. Hay significa há/existe. A la derecha, a la izquierda e todo recto indicam direções.',
'Não use es para localização cotidiana de um lugar: ¿Dónde está la estación? é a pergunta apropriada.',
'Pergunte onde fica uma estação e dê uma direção simples.',
[['¿Dónde está la estación?','Onde fica a estação?'],['A la derecha','À direita'],['A la izquierda','À esquerda'],['Todo recto','Sempre em frente'],['Hay una farmacia aquí.','Há uma farmácia aqui.']],
['Qual expressão indica virar para a direita?','A la derecha','A la izquierda','Todo recto','Hay una farmacia aquí.'],
[['Turista','Perdone, ¿dónde está la estación?'],['Vecina','Todo recto y a la izquierda.'],'Depois de seguir em frente, para onde ir?','À esquerda','À direita','Voltar']),
lesson('es-rutina','Mi rutina','Descrever uma rotina com verbos no presente.',
'Em verbos regulares em -ar: yo trabajo, tú trabajas, él/ella trabaja. Desayunar é tomar café da manhã. Estudiar e trabajar seguem o mesmo padrão.',
'Não use yo estudias; a forma de eu é estudio.',
'Descreva três ações que você costuma fazer durante a semana.',
[['Estudio español.','Estudo espanhol.'],['Trabajo por la mañana.','Trabalho de manhã.'],['Desayuno a las siete.','Tomo café da manhã às sete.'],['Ella trabaja aquí.','Ela trabalha aqui.'],['¿Estudias por la tarde?','Você estuda à tarde?']],
['Qual forma corresponde a “eu estudo”?','Estudio','Estudias','Estudia','Estudiar'],
[['María','Desayuno a las siete y trabajo por la mañana.'],['José','Yo estudio por la tarde.'],'Quando José estuda?','À tarde','De manhã','À noite']),
lesson('es-ayuda','¿Puede ayudarme?','Pedir ajuda e solicitar repetição.',
'¿Puede…? é uma forma cortês de pedir algo. No entiendo significa não entendo. Más despacio é mais devagar. Perdón/perdone chama atenção com cortesia.',
'Não confunda entiendo (entendo) com entiendo mal (entendo mal) ou no entiendo (não entendo).',
'Peça ajuda e solicite que a outra pessoa repita devagar.',
[['No entiendo.','Não entendo.'],['¿Puede ayudarme?','Pode me ajudar?'],['¿Puede repetir, por favor?','Pode repetir, por favor?'],['Más despacio, por favor.','Mais devagar, por favor.'],['Muchas gracias.','Muito obrigado(a).']],
['Qual pedido é para falar mais devagar?','Más despacio, por favor.','Muchas gracias.','No entiendo.','¿Puede ayudarme?'],
[['Alumno','No entiendo. ¿Puede repetir, por favor?'],['Profesora','Sí, claro. Más despacio.'],'O aluno pede que a professora faça o quê?','Repita','Termine a aula','Escreva o nome'])
])
];
const IT=[
unit('it-primi-contatti','Primi contatti','Cumprimentos e apresentações','👋','#e8a65e',[
lesson('it-saluti','Ciao!','Cumprimentar e despedir-se.',
'Ciao serve como oi e tchau entre conhecidos. Buongiorno é comum durante o dia; buonasera ao fim da tarde ou à noite. Buonanotte é uma despedida antes de dormir. Arrivederci é uma despedida mais neutra.',
'Não use ciao automaticamente em situação formal: buongiorno ou arrivederci são alternativas mais apropriadas.',
'Cumprimente educadamente um atendente e se despeça.',
[['Ciao!','Oi!'],['Buongiorno','Bom dia'],['Buonasera','Boa noite (saudação)'],['Buonanotte','Boa noite (despedida antes de dormir)'],['Arrivederci','Até logo'],['Buongiorno, signora.','Bom dia, senhora.']],
['Ao chegar à noite em um restaurante, qual saudação cabe?','Buonasera','Buonanotte','Arrivederci','Buongiorno'],
[['Cliente','Buonasera!'],['Cameriere','Buonasera, signora.'],'O cliente está chegando em qual período?','No fim da tarde ou à noite','De manhã','Antes de dormir']),
lesson('it-nome','Mi chiamo…','Dizer e perguntar nomes.',
'Mi chiamo = eu me chamo. Come ti chiami? é informal; Come si chiama? é formal. Sono + nome também é possível. Piacere é uma fórmula de apresentação.',
'Não use mi chiami para falar do próprio nome; chiami é a forma de tu.',
'Apresente-se com nome e pergunte o nome de um colega.',
[['Mi chiamo Luca.','Eu me chamo Luca.'],['Come ti chiami?','Como você se chama?'],['Sono Anna.','Eu sou Anna.'],['Piacere!','Prazer!'],['Come si chiama?','Como o(a) senhor(a) se chama?']],
['Qual pergunta é informal?','Come ti chiami?','Mi chiamo Luca.','Sono Anna.','Piacere!'],
[['Marco','Ciao! Mi chiamo Marco.'],['Giulia','Sono Giulia. Piacere!'],'Quem se apresenta como Giulia?','A segunda pessoa','A primeira pessoa','Ninguém']),
lesson('it-origine','Di dove sei?','Falar de origem e idioma.',
'Sono di + cidade indica origem. Vengo dal Brasile indica procedência do país (da + il = dal). Parlo, parli, parla são formas de parlare; italiano e portoghese são nomes de idiomas.',
'Não diga vengo di Brasile; para origem com venire, use da: vengo dal Brasile.',
'Fale de onde você vem e que língua fala.',
[['Vengo dal Brasile.','Venho do Brasil.'],['Parlo portoghese.','Falo português.'],['Di dove sei?','De onde você é?'],['Sono di Roma.','Sou de Roma.'],['Lei parla italiano.','Ela fala italiano.']],
['Qual frase diz que alguém vem do Brasil?','Vengo dal Brasile.','Sono di Roma.','Di dove sei?','Parlo portoghese.'],
[['Sofia','Di dove sei?'],['Rafael','Vengo dal Brasile. Parlo portoghese.'],'De qual país Rafael vem?','Brasil','Itália','Portugal'])
]),
unit('it-quotidiano','Ogni giorno','Pedidos, números e horários','☕','#9c82d9',[
lesson('it-prezzi','Quanto costa?','Entender preços e números pequenos.',
'Uno, due, tre, quattro, cinque, sei, sette, otto, nove, dieci. Quanto costa? é singular e Quanto costano? é plural. A palavra euro fica invariável no plural.',
'Não escreva cinque euri: use cinque euro.',
'Pergunte o preço de um bilhete e de vários livros.',
[['Due euro','Dois euros'],['Quanto costa?','Quanto custa?'],['Costa cinque euro.','Custa cinco euros.'],['Quanto costano i libri?','Quanto custam os livros?'],['Dieci euro','Dez euros']],
['Qual pergunta é usada para vários livros?','Quanto costano i libri?','Quanto costa?','Costa cinque euro.','Due euro'],
[['Cliente','Quanto costa il biglietto?'],['Commesso','Costa cinque euro.'],'Quanto custa o bilhete?','Cinco euros','Dois euros','Dez euros']),
lesson('it-bar','Al bar','Pedir alimentos e bebidas educadamente.',
'Un caffè e una pizza mostram o artigo indefinido masculino/feminino. Vorrei é uma forma educada de pedir; per favore = por favor. Il conto é a conta.',
'Não confunda caffe sem acento na escrita: caffè termina com è.',
'Peça uma bebida e depois peça a conta.',
[['Un caffè, per favore.','Um café, por favor.'],['Vorrei una pizza.','Gostaria de uma pizza.'],['Un bicchiere d’acqua','Um copo de água'],['Il conto, per favore.','A conta, por favor.'],['Grazie mille.','Muito obrigado(a).']],
['Qual expressão é a conta?','Il conto','Un caffè','Una pizza','Un bicchiere d’acqua'],
[['Cliente','Vorrei un caffè e una pizza.'],['Barista','Certo!'],'O que o cliente pede?','Café e pizza','Um copo de água','A conta']),
lesson('it-ore','Che ore sono?','Dizer horas e horários.',
'È l’una indica uma hora; Sono le due indica duas horas. Para horários de compromisso use all’una (à uma) e alle due (às duas). E mezza significa e meia.',
'Evite sono l’una: com uma hora, use o singular è.',
'Diga a hora e a que horas começa uma aula.',
[['È l’una.','É uma hora.'],['Sono le due.','São duas horas.'],['Sono le tre e mezza.','São três e meia.'],['La lezione inizia alle quattro.','A aula começa às quatro.'],['Che ore sono?','Que horas são?']],
['Qual frase corresponde a 1h?','È l’una.','Sono le due.','Sono le tre e mezza.','La lezione inizia alle quattro.'],
[['Sara','A che ora inizia la lezione?'],['Mauro','Alle quattro.'],'Quando começa a aula?','Às quatro','Às duas','À uma'])
]),
unit('it-citta','In città','Direções, rotina e ajuda','🧭','#4ba99c',[
lesson('it-direzioni','Dov’è la stazione?','Perguntar e indicar direções.',
'Dov’è = onde fica/onde está. A destra e a sinistra indicam direita e esquerda; sempre dritto significa seguir reto. C’è significa há/existe no singular.',
'Não confunda destra (direita) com dritto (reto/em frente).',
'Pergunte onde fica uma estação e dê uma indicação.',
[['Dov’è la stazione?','Onde fica a estação?'],['A destra','À direita'],['A sinistra','À esquerda'],['Sempre dritto','Sempre em frente'],['C’è una farmacia qui.','Há uma farmácia aqui.']],
['Qual expressão quer dizer “à esquerda”?','A sinistra','A destra','Sempre dritto','Dov’è la stazione?'],
[['Turista','Scusi, dov’è la stazione?'],['Passante','Sempre dritto, poi a destra.'],'Depois de seguir reto, vire para onde?','À direita','À esquerda','Voltar']),
lesson('it-routine','La mia giornata','Falar de rotina no presente.',
'Em verbos regulares em -are: io lavoro, tu lavori, lui/lei lavora. Studio vem de studiare; fare colazione é tomar café da manhã e usa fare, irregular (faccio).',
'Io lavoro e tu lavori; não use io lavori para dizer eu trabalho.',
'Conte três atividades do seu dia e em que período as faz.',
[['Studio italiano.','Estudo italiano.'],['Lavoro la mattina.','Trabalho de manhã.'],['Faccio colazione alle sette.','Tomo café da manhã às sete.'],['Lei lavora qui.','Ela trabalha aqui.'],['Studi il pomeriggio?','Você estuda à tarde?']],
['Qual forma corresponde a “eu trabalho”?','Lavoro','Lavori','Lavora','Lavorare'],
[['Paola','Lavoro la mattina.'],['Bruno','Io studio il pomeriggio.'],'Quando Bruno estuda?','À tarde','De manhã','À noite']),
lesson('it-aiuto','Può aiutarmi?','Pedir ajuda ou repetição educadamente.',
'Può é a terceira pessoa do verbo potere e permite fazer pedidos formais. Non capisco significa não entendo. Può ripetere? pede repetição e più lentamente pede que falem mais devagar.',
'Não use non posso como equivalente de não entendo: non posso significa não posso.',
'Peça que alguém ajude e repita uma frase mais lentamente.',
[['Non capisco.','Não entendo.'],['Può aiutarmi?','Pode me ajudar?'],['Può ripetere, per favore?','Pode repetir, por favor?'],['Più lentamente, per favore.','Mais devagar, por favor.'],['Grazie per l’aiuto.','Obrigado(a) pela ajuda.']],
['Qual frase pede repetição?','Può ripetere, per favore?','Non capisco.','Può aiutarmi?','Grazie per l’aiuto.'],
[['Studente','Non capisco. Può ripetere?'],['Insegnante','Certo, più lentamente.'],'O que o estudante pediu?','Repetição','Uma conta','Um bilhete'])
])
];
const DE=[
unit('de-erste-kontakte','Erste Kontakte','Cumprimentos e apresentações','👋','#e8a65e',[
lesson('de-begruessung','Hallo!','Cumprimentar e despedir-se.',
'Hallo é uma saudação neutra. Guten Morgen é usada de manhã, Guten Tag durante o dia e Guten Abend à noite. Gute Nacht é uma despedida antes de dormir, não uma saudação de chegada.',
'Não confunda Guten Abend (saudação) com Gute Nacht (despedida).',
'Cumprimente um professor pela manhã e despeça-se à noite.',
[['Hallo!','Olá!'],['Guten Morgen','Bom dia'],['Guten Tag','Boa tarde / bom dia (durante o dia)'],['Guten Abend','Boa noite (saudação)'],['Gute Nacht','Boa noite (antes de dormir)']],
['Qual saudação cabe ao chegar à noite?','Guten Abend','Gute Nacht','Guten Morgen','Guten Tag'],
[['Anna','Guten Abend, Herr Klein!'],['Herr Klein','Guten Abend, Anna.'],'Em que período eles se cumprimentam?','À noite','De manhã','Antes de dormir']),
lesson('de-name','Ich heiße…','Dizer nomes e distinguir tratamento formal e informal.',
'Ich heiße significa eu me chamo. Wie heißt du? usa du informal. Wie heißen Sie? usa Sie formal com inicial maiúscula. Ich bin + nome também apresenta uma pessoa.',
'Não troque du por Sie em um contexto formal sem alterar a forma verbal: heißt du, heißen Sie.',
'Apresente-se e pergunte o nome de alguém formalmente.',
[['Ich heiße Leon.','Eu me chamo Leon.'],['Wie heißt du?','Como você se chama?'],['Ich bin Mia.','Eu sou Mia.'],['Freut mich!','Prazer!'],['Wie heißen Sie?','Como o(a) senhor(a) se chama?']],
['Qual pergunta usa tratamento formal?','Wie heißen Sie?','Wie heißt du?','Ich heiße Leon.','Freut mich!'],
[['Lena','Hallo! Ich heiße Lena.'],['Ben','Ich bin Ben. Freut mich!'],'Qual o nome da primeira pessoa?','Lena','Ben','Mia']),
lesson('de-herkunft','Woher kommst du?','Dizer origem e idiomas.',
'Ich komme aus + país/cidade expressa origem. Ich spreche, du sprichst, er/sie spricht são formas de sprechen. Substantivos e nomes de idiomas usados como substantivos têm inicial maiúscula: Deutsch, Portugiesisch.',
'Não use ich sprichst: a forma de ich é spreche.',
'Fale de onde você vem e quais idiomas fala.',
[['Ich komme aus Brasilien.','Venho do Brasil.'],['Ich spreche Portugiesisch.','Falo português.'],['Woher kommst du?','De onde você vem?'],['Sie spricht Deutsch.','Ela fala alemão.'],['Ich wohne in Berlin.','Moro em Berlim.']],
['Qual frase diz a origem?','Ich komme aus Brasilien.','Ich wohne in Berlin.','Ich spreche Portugiesisch.','Sie spricht Deutsch.'],
[['Tom','Woher kommst du?'],['Eva','Ich komme aus Brasilien.'],'De onde Eva vem?','Brasil','Alemanha','Áustria'])
]),
unit('de-alltag','Im Alltag','Compras, alimentação e horas','☕','#9c82d9',[
lesson('de-preise','Was kostet das?','Perguntar preços e compreender números pequenos.',
'Eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn. Was kostet das? pergunta um preço; Was kosten die Bücher? usa kosten com plural. Euro é usualmente invariável numa indicação de preço.',
'Não diga was kostet die Bücher: livros estão no plural, logo kosten.',
'Pergunte quanto custa um produto e quanto custam dois livros.',
[['Zwei Euro','Dois euros'],['Was kostet das?','Quanto custa isso?'],['Das kostet fünf Euro.','Isso custa cinco euros.'],['Was kosten die Bücher?','Quanto custam os livros?'],['Zehn Euro','Dez euros']],
['Qual pergunta corresponde a vários livros?','Was kosten die Bücher?','Was kostet das?','Das kostet fünf Euro.','Zwei Euro'],
[['Kundin','Was kostet der Kaffee?'],['Verkäufer','Zwei Euro.'],'Qual é o preço do café?','Dois euros','Cinco euros','Dez euros']),
lesson('de-cafe','Im Café','Pedir bebidas e refeições.',
'Ich möchte é uma forma cortês de pedir. No acusativo masculino, ein Kaffee torna-se einen Kaffee; Wasser pode aparecer sem artigo. Bitte significa por favor; die Rechnung é a conta.',
'Em ich möchte einen Kaffee, use einen (acusativo masculino), não ein.',
'Peça um café, um copo de água e a conta.',
[['Einen Kaffee, bitte.','Um café, por favor.'],['Ich möchte einen Tee.','Gostaria de um chá.'],['Ein Glas Wasser','Um copo de água'],['Die Rechnung, bitte.','A conta, por favor.'],['Vielen Dank.','Muito obrigado(a).']],
['Complete o pedido de café: Ich möchte …','einen Kaffee','ein Kaffee','eine Kaffee','einer Kaffee'],
[['Gast','Einen Kaffee und ein Glas Wasser, bitte.'],['Kellner','Sehr gern.'],'O que a pessoa pediu?','Café e água','Chá e pão','A conta']),
lesson('de-uhr','Wie spät ist es?','Entender horas e compromissos.',
'Es ist ein Uhr é uma hora; Es ist zwei Uhr são duas horas. Um + hora indica quando algo acontece. Halb vier significa 3h30 (meia hora antes das quatro), não 4h30.',
'Não interprete halb vier como quatro e meia; é três e meia.',
'Diga a hora atual e o horário de uma aula.',
[['Es ist ein Uhr.','É uma hora.'],['Es ist zwei Uhr.','São duas horas.'],['Es ist halb vier.','São três e meia.'],['Der Kurs beginnt um vier Uhr.','O curso começa às quatro.'],['Wie spät ist es?','Que horas são?']],
['Qual expressão em alemão indica 3h30?','Es ist halb vier.','Es ist zwei Uhr.','Es ist ein Uhr.','Der Kurs beginnt um vier Uhr.'],
[['Nina','Wann beginnt der Kurs?'],['Paul','Um vier Uhr.'],'A que horas o curso começa?','Às quatro','Às três e meia','À uma'])
]),
unit('de-stadt','In der Stadt','Direções, rotina e ajuda','🧭','#4ba99c',[
lesson('de-weg','Wo ist der Bahnhof?','Pedir e seguir direções.',
'Wo ist…? pergunta onde está um lugar. Links = à esquerda, rechts = à direita, geradeaus = em frente. Es gibt significa há/existe e exige acusativo.',
'Não confunda rechts (direita) com recht (outras acepções, como direito ou bastante).',
'Pergunte onde fica a estação e diga a alguém para seguir reto.',
[['Wo ist der Bahnhof?','Onde fica a estação?'],['Nach rechts','Para a direita'],['Nach links','Para a esquerda'],['Immer geradeaus','Sempre em frente'],['Hier gibt es eine Apotheke.','Há uma farmácia aqui.']],
['Qual orientação significa “para a esquerda”?','Nach links','Nach rechts','Immer geradeaus','Wo ist der Bahnhof?'],
[['Tourist','Entschuldigung, wo ist der Bahnhof?'],['Passantin','Immer geradeaus, dann nach rechts.'],'Depois de seguir reto, vire para onde?','À direita','À esquerda','Voltar']),
lesson('de-routine','Mein Tag','Descrever hábitos no presente.',
'Em frases declarativas simples o verbo conjugado ocupa a segunda posição: Ich lerne Deutsch; Morgens arbeite ich. Formen: ich lerne, du lernst, er/sie lernt. Frühstücken = tomar café da manhã.',
'Se começar por morgens, o verbo ainda vem em segundo: Morgens arbeite ich, não Morgens ich arbeite.',
'Descreva sua rotina usando duas frases com ich e uma começando por um horário.',
[['Ich lerne Deutsch.','Estudo alemão.'],['Morgens arbeite ich.','Trabalho de manhã.'],['Ich frühstücke um sieben Uhr.','Tomo café da manhã às sete.'],['Sie arbeitet hier.','Ela trabalha aqui.'],['Lernst du am Nachmittag?','Você estuda à tarde?']],
['Qual frase mantém o verbo na segunda posição?','Morgens arbeite ich.','Morgens ich arbeite.','Morgens arbeiten ich.','Morgens arbeitest ich.'],
[['Jan','Morgens arbeite ich.'],['Sara','Ich lerne am Nachmittag.'],'Quando Sara estuda?','À tarde','De manhã','À noite']),
lesson('de-hilfe','Können Sie mir helfen?','Pedir ajuda e repetição com cortesia.',
'Können Sie…? é um pedido formal. Com helfen, “me” aparece como mir (dativo). Ich verstehe nicht significa não entendo. Langsamer = mais devagar.',
'Não use mich com helfen: diga mir helfen.',
'Peça ajuda e solicite que uma pessoa fale mais devagar.',
[['Ich verstehe nicht.','Não entendo.'],['Können Sie mir helfen?','Pode me ajudar?'],['Können Sie das wiederholen?','Pode repetir isso?'],['Langsamer, bitte.','Mais devagar, por favor.'],['Danke für Ihre Hilfe.','Obrigado(a) pela sua ajuda.']],
['Qual pedido significa falar mais devagar?','Langsamer, bitte.','Ich verstehe nicht.','Danke für Ihre Hilfe.','Können Sie mir helfen?'],
[['Schüler','Ich verstehe nicht. Können Sie das wiederholen?'],['Lehrerin','Natürlich.'],'O estudante pede que a professora faça o quê?','Repita','Saia','Escreva a conta'])
])
];
function materialize(meta,rawUnits){
 const units=rawUnits.map((u,ui)=>({id:u.id,number:ui+1,title:u.title,subtitle:u.subtitle,icon:u.icon,color:u.color,level:'A1',
 lessons:u.lessons.map(l=>{
  const [a,b,c,d]=l.examples, [question,correct,...wrong]=l.quiz, [turn1,turn2,prompt,answer,...distractors]=l.dialogue;
  const q=(suffix,type,prompt,answer,rest={})=>({id:l.id+'-'+suffix,type,prompt,answer,...rest});
  const orderPair=b[0].includes(' ')?b:l.examples.find(e=>e[0].includes(' '));
  const tokens=orderPair[0].split(/\s+/u);
  return {id:l.id,title:l.title,description:l.goal,goal:l.goal,theory:{concept:l.goal,rule:l.rule,mistake:l.mistake,practice:l.practice,examples:l.examples.map(([source,target])=>({source,target}))},exercises:[
   q('q1','choice',question,correct,{choices:[correct,...wrong],tip:l.rule}),
   q('q2','match','Associe as expressões às traduções.','matched',{pairs:l.examples,tip:'Confira as expressões e traduções no guia da lição.'}),
   q('q3','order','Organize a expressão: “'+orderPair[1]+'”',orderPair[0],{tokens:[tokens.at(-1),...tokens.slice(0,-1)],tip:'Modelo: '+orderPair[0]+' ('+orderPair[1]+'). Comece pela palavra que abre a frase e siga a ordem do modelo.'}),
   q('q4','listen','Ouça e escolha a expressão exata.',c[0],{speech:c[0],choices:[a[0],b[0],c[0],d[0]],tip:'Você ouviu: '+c[0]+' — '+c[1]+'. Ouça de novo e repita no mesmo ritmo.'}),
   q('q5','type','Digite usando o modelo da lição: “'+d[1]+'”',d[0],{tip:'Confira a ortografia: '+d[0]+' ('+d[1]+'). Repare em acentos, maiúsculas e pontuação.'}),
   q('q6','speak','Pratique a frase em voz alta.',a[0],{tip:a[1]+' · A transcrição não avalia a qualidade da pronúncia.'}),
   q('q7','dialogue',prompt,answer,{turns:[turn1,turn2].map(([speaker,text])=>({speaker,text})),choices:[answer,...distractors],tip:'Releia a fala relevante. Resposta: '+answer})
  ]};
 })}));
 return {...meta,nativeLanguage:'Português (Brasil)',level:'A1 inicial · em expansão',coverage:'starter',units};
}
export const starterCourses=[
 materialize({id:'es-pt-a1',language:'Espanhol',title:'Espanhol',flag:'🇪🇸',locale:'es-ES',region:'Espanha',greeting:'¡HOLA!',voiceSample:'¡Hola! Bienvenido a tu curso.',description:'Primeiros passos do A1: apresentações, pedidos e situações do cotidiano. Trilha inicial, ainda não cobre todo o nível.'},ES),
 materialize({id:'it-pt-a1',language:'Italiano',title:'Italiano',flag:'🇮🇹',locale:'it-IT',region:'Itália',greeting:'CIAO!',voiceSample:'Ciao! Benvenuto al tuo corso.',description:'Primeiros passos do A1: apresentações, pedidos e situações do cotidiano. Trilha inicial, ainda não cobre todo o nível.'},IT),
 materialize({id:'de-pt-a1',language:'Alemão',title:'Alemão',flag:'🇩🇪',locale:'de-DE',region:'Alemanha',greeting:'HALLO!',voiceSample:'Hallo! Willkommen in deinem Kurs.',description:'Primeiros passos do A1: apresentações, pedidos e situações do cotidiano. Trilha inicial, ainda não cobre todo o nível.'},DE)
];

for(const c of starterCourses)mixTokens(c.units);
// Espanhol: a seção de fala natural entra nas lições autorais sem mudar os sete exercícios de cada uma.
applyNatural(starterCourses[0].units,Object.fromEntries(Object.entries(NATURAL_ES_A1).filter(([id])=>id.startsWith('es-'))),{exercises:false});
