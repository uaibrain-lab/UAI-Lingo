import {everydayListening} from './everyday-listening.js';
import {nasaListening} from './nasa-listening.js';
import {regionalListening} from './regional-listening.js';
import {internationalListening} from './international-listening.js';
// Acervo curado de obras e gravacoes antigas. Sem arquivos de terceiros incorporados.
// Status juridico em suas fontes deve ser novamente conferido antes de hospedagem/redistribuicao.
// O texto curto dos livros foi publicado originalmente em ingles por autores falecidos ha mais de 70 anos.
// Enunciados, perguntas e orientacoes de estudo foram escritos para o Fale Fácil.
export const ARCHIVE_TYPES=Object.freeze({text:'Literatura',audio:'Audiolivros',film:'Filmes históricos',music:'Música',spoken:'Fala humana'});
const text=(id,level,title,creator,year,source,excerpt,objective,questions)=>({
 id,type:'text',level,title,creator,year,source,rightsSource:source,rights:'Texto original antigo; domínio público indicado pelo Project Gutenberg para os EUA. Autor falecido há mais de 70 anos; conferir edição e país.',
 delivery:'short-excerpt',excerpt,objective,questions,
 prompts:['Explique o sentido do trecho com suas palavras, sem tradução palavra por palavra.','Identifique uma escolha de tom, narrador ou implicação que não aparece diretamente na frase.','Abra a obra original e leia o parágrafo completo para verificar sua interpretação.']
});
const item=(id,type,level,title,creator,year,source,rightsSource,rights,objective,prompts)=>({
 id,type,level,title,creator,year,source,rightsSource,rights,delivery:'external-link',objective,prompts
});
export const openArchive=Object.freeze([
 text('alice-bank','A2','Alice’s Adventures in Wonderland','Lewis Carroll',1865,'https://www.gutenberg.org/ebooks/11',
 'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do.',
 'Reconhecer como o narrador introduz o tédio e prepara a curiosidade da protagonista.',[
 {prompt:'Que emoção o narrador atribui a Alice neste início?',choices:['Tédio','Medo','Orgulho','Alívio'],correctIndex:0,explanation:'“Very tired” e “nothing to do” mostram o tédio inicial.'},
 {prompt:'Qual função o trecho cumpre na narrativa?',choices:['Resolver um conflito','Preparar uma mudança na situação','Apresentar um julgamento','Resolver o conflito principal logo no início da história'],correctIndex:1,explanation:'A situação parada abre espaço para um acontecimento inesperado.'}]),
 text('dickens-marley','B1','A Christmas Carol','Charles Dickens',1843,'https://www.gutenberg.org/ebooks/46',
 'Marley was dead: to begin with. There is no doubt whatever about that.',
 'Identificar como a insistência do narrador cria expectativas em uma narrativa sobrenatural.',[
 {prompt:'O que o narrador procura estabelecer?',choices:['A riqueza de Marley','A morte de Marley','A infância de Marley','A profissão de Marley'],correctIndex:1,explanation:'Ele afirma categoricamente que Marley estava morto.'},
 {prompt:'O que o reforço “no doubt whatever” sugere?',choices:['Certeza deliberadamente enfática','Desconhecimento dos fatos','Pedido de desculpas','Indiferença do narrador diante da morte de Marley'],correctIndex:0,explanation:'A certeza exageradamente enfatizada pode preparar o contraste sobrenatural.'}]),
 text('austen-opening','B2','Pride and Prejudice','Jane Austen',1813,'https://www.gutenberg.org/ebooks/1342',
 'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
 'Examinar a ironia entre uma afirmação aparentemente universal e as expectativas sociais de casamento.',[
 {prompt:'Qual convenção social aparece em primeiro plano?',choices:['Trabalho infantil','Casamento e posição econômica','Trabalho e educação das moças da família','Educação pública'],correctIndex:1,explanation:'A frase relaciona riqueza masculina e expectativa de casamento.'},
 {prompt:'Por que “universally acknowledged” pode soar irônico?',choices:['Porque é uma lei natural','Porque põe em dúvida uma suposta verdade compartilhada','Porque anuncia um fato científico','Porque apresenta uma verdade aceita por toda a sociedade, sem ironia'],correctIndex:1,explanation:'A formulação absoluta convida o leitor a questionar quem sustenta essa “verdade”.'}]),
 text('holmes-woman','C1','The Adventures of Sherlock Holmes · A Scandal in Bohemia','Arthur Conan Doyle',1892,'https://www.gutenberg.org/ebooks/1661',
 'To Sherlock Holmes she is always the woman. I have seldom heard him mention her under any other name.',
 'Analisar a perspectiva do narrador e a caracterização indireta de outra personagem.',[
 {prompt:'O artigo definido em “the woman” sugere principalmente:',choices:['Uma referência singular e marcante','Que o narrador desconhece qualquer mulher','Uma categoria científica','Uma identidade sem relevância'],correctIndex:0,explanation:'A expressão destaca uma mulher como referência excepcional para Holmes.'},
 {prompt:'Qual limite informativo aparece no trecho?',choices:['O narrador só relata o que ouviu de Holmes','O narrador descreve uma carta completa','O narrador conhece os pensamentos de todos','O narrador cita um laudo oficial'],correctIndex:0,explanation:'“I have seldom heard” restringe a afirmação à experiência do narrador.'}]),
 text('shelley-letter','C2','Frankenstein · Letter I','Mary Shelley',1818,'https://www.gutenberg.org/ebooks/84',
 'You will rejoice to hear that no disaster has accompanied the commencement of an enterprise which you have regarded with such evil forebodings.',
 'Identificar a tensão entre o otimismo do emissor e a preocupação de quem receberá a carta.',[
 {prompt:'Que contraste discursivo organiza a frase?',choices:['Êxito presumido versus presságios negativos','Amor versus riqueza','Fama versus anonimato','Viagem por terra versus viagem por mar até o polo'],correctIndex:0,explanation:'O remetente celebra a ausência de desastre diante dos presságios do destinatário.'},
 {prompt:'Qual informação ainda não é garantida pelo trecho?',choices:['O empreendimento permanecerá seguro até o fim','A carta foi escrita depois de o empreendimento terminar bem','O destinatário expressou temores','O empreendimento já começou'],correctIndex:0,explanation:'A ausência de desastre no início não assegura o desfecho.'}]),
 item('librivox-alice','audio','A2','Alice’s Adventures in Wonderland · Audiolivro','LibriVox Volunteers',2006,'https://librivox.org/alices-adventures-in-wonderland-by-lewis-carroll/','https://librivox.org/pages/public-domain/',
 'LibriVox declara gravações de domínio público nos EUA; direitos locais devem ser conferidos antes de copiar/redistribuir.',
 'Escutar narradores humanos e comparar ritmo e articulação com a leitura impressa.',[
 'Escute três minutos sem ler e anote personagens e cenário.','Escute novamente acompanhando o texto do Project Gutenberg.','Identifique duas palavras cuja pronúncia diferiu de sua expectativa.']),
 item('librivox-dickens','audio','B1','A Christmas Carol · Audiolivro','LibriVox Volunteers',2005,'https://librivox.org/a-christmas-carol-by-charles-dickens/','https://librivox.org/pages/public-domain/',
 'LibriVox declara gravações de domínio público nos EUA; verificar legislação local e gravação escolhida.',
 'Observar pausas, ênfase e criação de suspense na leitura de prosa.',[
 'Identifique quando o narrador reforça uma certeza ou dúvida.','Anote a diferença entre emoção sugerida pela voz e conteúdo literal.','Reconte em inglês a cena ouvida em quatro frases originais.']),
 item('librivox-holmes','audio','C1','Sherlock Holmes · Audiolivro integral','LibriVox Volunteers',2007,'https://librivox.org/the-adventures-of-sherlock-holmes/','https://librivox.org/pages/public-domain/',
 'LibriVox declara gravações de domínio público nos EUA; conferir direitos locais antes de copiar/redistribuir.',
 'Analisar caracterização, inferência e entonação em narrativa policial.',[
 'Ouça um trecho e separe observação de interpretação do narrador.','Liste pistas objetivas e inferências que derivam delas.','Faça uma apresentação oral de 60 segundos sobre a confiabilidade do narrador.']),
 item('loc-market','film','B1','A trip down Market Street before the fire','Miles Brothers · Library of Congress',1906,'https://www.loc.gov/item/00694408','https://www.loc.gov/item/00694408',
 'Library of Congress identifica expressamente esta coleção como domínio público e livre para reutilização.',
 'Descrever visualmente uma cidade histórica; filme mudo, não é exercício de listening.',[
 'Liste meios de transporte e comportamentos visíveis em inglês.','Escreva cinco diferenças entre a rua histórica e a atual.','Narre as cenas com past continuous e past simple.']),
 item('loc-quake','film','B2','San Francisco disaster','Library of Congress',1906,'https://www.loc.gov/item/00694432/','https://www.loc.gov/item/00694432/',
 'Library of Congress identifica expressamente esta coleção como domínio público e livre para reutilização.',
 'Distinguir registro histórico visual de interpretação retrospectiva; filme mudo.',[
 'Registre apenas o que é diretamente observável nas imagens.','Formule três hipóteses e indique que evidências adicionais seriam necessárias.','Prepare um relato que diferencie fact, inference e uncertainty.']),
 item('loc-tamalpais','film','A2','Mount Tamalpais R. R. No. 1','Thomas A. Edison Inc. · Library of Congress',1898,'https://www.loc.gov/item/00694422','https://www.loc.gov/item/00694422',
 'Library of Congress identifica expressamente esta coleção como domínio público e livre para reutilização.',
 'Praticar descrição de movimentos, locais e sequência temporal em material histórico mudo.',[
 'Observe o cenário e escreva três frases simples em inglês.','Descreva a ação principal usando present continuous.','Compare objetos e transportes com os atuais.']),
 item('navy-anthem','music','B1','The Star-Spangled Banner · Versão vocal','U.S. Navy Band · Wikimedia Commons',2010,'https://commons.wikimedia.org/wiki/File:%22The_Star-Spangled_Banner%22_-_Solo_vocalist_-_U.S._Navy_Band.oga','https://commons.wikimedia.org/wiki/File:%22The_Star-Spangled_Banner%22_-_Solo_vocalist_-_U.S._Navy_Band.oga',
 'Página identifica composição, letra e execução como domínio público nos EUA; avaliar direitos conexos locais antes de hospedagem.',
 'Reconhecer linguagem figurada, dicção musical e símbolos culturais em gravação vocal de fonte identificada.',[
 'Ouça sem letra e anote cinco palavras compreendidas.','Leia a letra em fonte histórica autorizada e investigue o contexto de uma imagem poética.','Resuma o significado cultural em inglês, distinguindo descrição e opinião.']),
 item('marine-band','music','A2','The Star-Spangled Banner · Versão instrumental','U.S. Marine Corps Band · Wikimedia Commons',2015,'https://commons.wikimedia.org/wiki/File:The_Star-Spangled_Banner_(USMC_Band).ogg','https://commons.wikimedia.org/wiki/File:The_Star-Spangled_Banner_(USMC_Band).ogg',
 'Página identifica composição e execução oficial como domínio público nos EUA; confirmar condição local para redistribuição.',
 'Comparar interpretação instrumental e cantada; versão instrumental não avalia compreensão de palavras.',[
 'Compare andamento e dinâmica com a gravação cantada do catálogo.','Descreva em inglês três diferenças entre performance instrumental e vocal.','Identifique instrumentos pela escuta e revise suas hipóteses após consultar a fonte.'])
 ,...nasaListening,...everydayListening,...regionalListening,...internationalListening
]);
export const archiveById=id=>openArchive.find(x=>x.id===id)||null;
export function gradeArchiveQuestions(entry,answers){
 if(!['text','spoken'].includes(entry?.type)||!Array.isArray(entry.questions)||!Array.isArray(answers)||answers.length!==entry.questions.length)return null;
 if(answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=entry.questions[i].choices.length))return null;
 const feedback=entry.questions.map((q,i)=>({correct:answers[i]===q.correctIndex,expected:q.correctIndex,received:answers[i],explanation:q.explanation}));
 return {correct:feedback.filter(f=>f.correct).length,total:feedback.length,feedback};
}
export function validateArchive(collection=openArchive){
 const ids=new Set();const validLevels=new Set(['A1','A2','B1','B2','C1','C2']);
 if(!Array.isArray(collection)||collection.length<10)throw Error('Acervo incompleto.');
 for(const entry of collection){
  if(!/^[a-z0-9-]+$/.test(entry.id)||ids.has(entry.id))throw Error('ID repetido/invalido');ids.add(entry.id);
  if(!Object.hasOwn(ARCHIVE_TYPES,entry.type)||!validLevels.has(entry.level))throw Error('Categoria/nível inválido');
  for(const field of ['title','creator','source','rights','rightsSource','objective'])if(typeof entry[field]!=='string'||!entry[field].trim())throw Error(`Metadado ausente: ${field}`);
  for(const field of ['source','rightsSource']){const url=new URL(entry[field]);if(url.protocol!=='https:'||!['www.gutenberg.org','librivox.org','commons.wikimedia.org','www.loc.gov','www.nasa.gov','learningenglish.voanews.com','www.abc.net.au','learnenglish.britishcouncil.org'].includes(url.hostname))throw Error('Fonte externa não autorizada.');}
  if(!Array.isArray(entry.prompts)||entry.prompts.length<3)throw Error('Sem atividades.');
  if(entry.type==='text'){
   if(entry.delivery!=='short-excerpt'||typeof entry.excerpt!=='string'||entry.excerpt.trim().split(/\s+/).length>27)throw Error('Trecho irregular');
   if(!Array.isArray(entry.questions)||entry.questions.length<2)throw Error('Sem questoes de interpretacao');
   for(const q of entry.questions){if(!Array.isArray(q.choices)||q.choices.length!==4||new Set(q.choices).size!==4||!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>3||!q.explanation)throw Error('Questão sem gabarito');}
  }else if(entry.type==='spoken'){
   if(entry.delivery!=='external-link'||'excerpt' in entry||typeof entry.segment!=='string'||entry.segment.length<40||entry.transcriptSource!==entry.source)throw Error('Escuta sem fonte/transcrição oficial');
   if(!Array.isArray(entry.questions)||entry.questions.length!==4)throw Error('Podcast sem questões');
   if(entry.speechMode!==undefined){
    if(!['street-interviews','guided-interview','prepared-story'].includes(entry.speechMode)||typeof entry.speakerContext!=='string'||entry.speakerContext.length<35||(entry.duration!=='não informada'&&!/^\d{1,2}:[0-5]\d$/.test(entry.duration))||typeof entry.origin!=='string'||entry.origin.length<15)throw Error('Proveniência regional inválida');
   }
   for(const q of entry.questions)if(!Array.isArray(q.choices)||q.choices.length!==4||new Set(q.choices).size!==4||!Number.isInteger(q.correctIndex)||q.correctIndex<0||q.correctIndex>3||typeof q.explanation!=='string'||q.explanation.length<20)throw Error('Podcast com questão inválida');
  }else if(entry.delivery!=='external-link'||'excerpt'in entry)throw Error('Mídia externa deve ser apenas link');
 }
 return true;
}
