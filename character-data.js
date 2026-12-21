// Dados curados de caracteres: origem do desenho, componentes, leituras e significado (em português).
// Os traços (ordem e forma) ficam em content/chars/*.json, gerados por tools/build-character-strokes.mjs.
// Tipos de origem: pict = pictograma, ideo = ideograma, comp = composto, fono = fonético-semântico, emp = origem incerta/emprestado.
export const KIND_LABELS={pict:'Pictograma',ideo:'Ideograma',comp:'Composto',fono:'Fonético-semântico',emp:'Origem incerta'};
export const KIND_HELP={
 pict:'Desenho estilizado de um objeto real.',
 ideo:'Ideia abstrata representada por marcas simples.',
 comp:'Dois ou mais componentes que, juntos, formam o sentido.',
 fono:'Um componente indica o sentido e outro sugere o som.',
 emp:'A origem é debatida ou o caractere foi emprestado de outra palavra.'
};
const K=(c,r,m,k,e,s,p)=>({c,r,m,k,e:e||'',s,p:p||[]});

// 80 kanji ensinados no 1º ano do ensino fundamental japonês (kyōiku, grau 1).
export const KANJI=[
 K('一','いち · ひと(つ)','um','ideo','','Um traço horizontal: a unidade.'),
 K('二','に · ふた(つ)','dois','ideo','','Dois traços: o número dois.'),
 K('三','さん · みっ(つ)','três','ideo','','Três traços: o número três.'),
 K('四','し · よん · よっ(つ)','quatro','emp','','Antigamente escrito com quatro traços (亖); a forma atual surgiu depois e sua origem é discutida.'),
 K('五','ご · いつ(つ)','cinco','emp','','Origem incerta. Na forma antiga lembrava um X entre duas linhas.'),
 K('六','ろく · むっ(つ)','seis','emp','','Origem incerta; o caractere foi emprestado para o número.'),
 K('七','しち · なな(つ)','sete','emp','','Na forma antiga era uma cruz (+), com o sentido de “cortar”; foi emprestado para o número sete.'),
 K('八','はち · やっ(つ)','oito','ideo','','Dois traços que se afastam: a ideia de “dividir”. Depois foi emprestado para o número oito.'),
 K('九','きゅう · ここの(つ)','nove','emp','','Origem discutida (talvez um braço dobrado); emprestado para o número nove.'),
 K('十','じゅう · とお','dez','ideo','','Antes era um traço vertical; depois ganhou o traço cruzado. Ideia de “completo”.'),
 K('百','ひゃく','cem','fono','','Forma antiga: 一 sobre 白; o 白 sugere o som (hyaku).',['一','白']),
 K('千','せん · ち','mil','fono','','人 (que sugere o som) com um traço 一 embaixo.',['人','一']),
 K('上','うえ · じょう','acima','ideo','⬆️','Uma marca acima de uma linha de base.'),
 K('下','した · か','abaixo','ideo','⬇️','Uma marca abaixo de uma linha de base.'),
 K('中','なか · ちゅう','meio, dentro','pict','🎯','Um traço atravessando o centro de uma área: “no meio”, “dentro”.'),
 K('大','おお(きい) · だい','grande','pict','🧍','Uma pessoa de frente, com braços e pernas abertos: ela fica “grande”.'),
 K('小','ちい(さい) · しょう','pequeno','pict','','Três pontinhos, como grãos miúdos.'),
 K('人','ひと · じん · にん','pessoa','pict','🚶','Uma pessoa vista de lado, em pé.'),
 K('子','こ · し','criança','pict','👶','Um bebê: cabeça grande e bracinhos abertos.'),
 K('女','おんな · じょ','mulher','pict','👩','Uma pessoa ajoelhada com as mãos cruzadas à frente.'),
 K('男','おとこ · だん','homem','comp','👨','田 (campo) + 力 (força): quem usa a força no campo.',['田','力']),
 K('日','ひ · にち','sol, dia','pict','☀️','O sol: um círculo com um ponto no centro, que ficou quadrado na escrita.'),
 K('月','つき · げつ','lua, mês','pict','🌙','A lua crescente; o traço interno a distingue de 日.'),
 K('火','ひ · か','fogo','pict','🔥','Chamas subindo, com as faíscas dos lados.'),
 K('水','みず · すい','água','pict','💧','Uma corrente de água com gotas ao redor.'),
 K('木','き · もく','árvore, madeira','pict','🌳','Tronco, galhos em cima e raízes embaixo.'),
 K('金','かね · きん','ouro, dinheiro, metal','fono','🪙','Pepitas de metal sob a terra (土); o 今 sugere o som (kin).',['今','土']),
 K('土','つち · ど','terra, solo','pict','🌱','Um montinho de terra sobre o chão.'),
 K('山','やま · さん','montanha','pict','⛰️','Três picos, o do meio mais alto.'),
 K('川','かわ · せん','rio','pict','🏞️','Água correndo entre duas margens.'),
 K('田','た · でん','campo de arroz','pict','🌾','Um campo dividido em lotes por regos e diques.'),
 K('石','いし · せき','pedra','comp','🪨','厂 (penhasco) + 口 (uma pedra que caiu dele).',['厂','口']),
 K('森','もり · しん','floresta','comp','🌲','Três árvores (木): muitas árvores juntas.',['木']),
 K('林','はやし · りん','bosque','comp','🌳','Duas árvores (木) lado a lado.',['木']),
 K('竹','たけ · ちく','bambu','pict','🎋','Dois ramos de bambu com as folhas pendendo.'),
 K('草','くさ · そう','grama, erva','fono','🌿','艹 (planta) no alto; o 早 sugere o som (sō).',['艹','早']),
 K('花','はな · か','flor','fono','🌸','艹 (planta) + 化 (som “ka”, também “mudar”).',['艹','化']),
 K('虫','むし · ちゅう','inseto, bicho','pict','🐛','Desenho de um bichinho; na origem, uma cobra ou larva.'),
 K('貝','かい','concha, marisco','pict','🐚','Uma concha aberta; conchas serviam de dinheiro na China antiga.'),
 K('犬','いぬ · けん','cachorro','pict','🐕','Desenho de um cão de lado. Hoje parece 大 com um ponto, mas não tem relação com “grande”.'),
 K('車','くるま · しゃ','carro, veículo','pict','🚗','Uma carroça vista de cima: o eixo e as duas rodas.'),
 K('雨','あめ · う','chuva','pict','🌧️','Uma nuvem no alto e gotas de chuva caindo.'),
 K('空','そら · くう','céu, vazio','fono','☁️','穴 (cavidade) no alto; o 工 sugere o som (kū). A ideia é o “vazio” do céu.',['穴','工']),
 K('天','てん · あま','céu','comp','🌌','大 (pessoa) com um traço 一 acima da cabeça: o que está sobre as pessoas.',['大','一']),
 K('気','き · け','ar, ânimo','comp','♨️','Forma antiga 氣: vapor (气) subindo do arroz (米) cozido. Hoje é abreviado.'),
 K('青','あお · せい','azul, verde','comp','🔵','Forma antiga: brotos (生) sobre um pigmento (丹): o tom azul-esverdeado.',['生']),
 K('赤','あか · せき','vermelho','comp','🔴','大 sobre 火: um grande fogo, a cor vermelha.',['大','火']),
 K('白','しろ · はく','branco','emp','⚪','Origem discutida (um grão? o sol nascendo?). Representa a cor branca.'),
 K('目','め · もく','olho','pict','👁️','Um olho de lado, com a íris no centro, girado para ficar em pé.'),
 K('耳','みみ · じ','orelha','pict','👂','A orelha, com sua borda e o canal interno.'),
 K('口','くち · こう','boca','pict','👄','Uma boca aberta, desenhada como um quadrado.'),
 K('手','て · しゅ','mão','pict','✋','Uma mão com os dedos para cima e o pulso embaixo.'),
 K('足','あし · そく','pé, perna','comp','🦶','口 (a perna até o joelho) sobre 止 (o pé).',['口','止']),
 K('見','み(る) · けん','ver','comp','👀','目 (olho) sobre 儿 (pessoa): uma pessoa de olhos bem abertos.',['目','儿']),
 K('音','おと · おん','som','comp','🔊','Forma antiga: 言 (palavra) com uma marca dentro da boca: o som da voz.'),
 K('学','まな(ぶ) · がく','estudar','comp','🏫','Forma antiga 學: uma criança (子) sob um teto, aprendendo.',['子']),
 K('校','こう','escola','fono','🏫','木 (madeira) + 交 (som “kō”): na origem, estruturas de madeira.',['木','交']),
 K('先','さき · せん','antes, à frente','comp','🚶','Um pé que avança sobre 儿 (pessoa): quem vai à frente.',['儿']),
 K('生','い(きる) · せい','vida, nascer','pict','🌱','Um broto saindo da terra.'),
 K('年','とし · ねん','ano','comp','🌾','Forma antiga: uma pessoa carregando cereal: a colheita, que marca o ano.'),
 K('早','はや(い) · そう','cedo','comp','🌅','日 (sol) sobre 十: o sol surgindo, logo cedo.',['日','十']),
 K('夕','ゆう · せき','entardecer','pict','🌆','Uma lua crescente sem o traço interno: a lua que começa a aparecer ao entardecer.'),
 K('文','ぶん · もん','texto, escrita','pict','📜','Uma pessoa com marcas no peito; depois, “padrão” e “escrita”.'),
 K('字','じ · あざ','letra, caractere','comp','🔤','子 sob um teto (宀): como filhos nascidos em casa, os caracteres geram outros caracteres.',['宀','子']),
 K('本','ほん · もと','livro, origem','ideo','📖','Uma marca na raiz da árvore (木): a “origem”. Depois, “volume”, “livro”.',['木']),
 K('名','な · めい','nome','comp','🏷️','夕 (entardecer) + 口 (boca): no escuro, para se identificar, diz-se o nome.',['夕','口']),
 K('正','ただ(しい) · せい','correto','comp','✅','Um pé (止) indo direto a um alvo (一): o caminho certo.',['一','止']),
 K('玉','たま · ぎょく','joia, esfera','pict','💎','Três contas de jade num fio; o ponto a diferencia de 王.'),
 K('王','おう','rei','pict','👑','Um machado, símbolo de autoridade. Leitura tradicional: céu, humano e terra unidos.'),
 K('円','えん · まる(い)','círculo, iene','emp','💴','Forma simplificada de 圓 (círculo); também é a moeda iene.'),
 K('右','みぎ · う','direita','comp','👉','又 (mão direita) + 口 (boca): a mão que leva a comida à boca.',['又','口']),
 K('左','ひだり · さ','esquerda','comp','👈','Uma mão esquerda + 工 (ferramenta): a mão que ajuda no trabalho.',['工']),
 K('出','で(る) · しゅつ','sair','comp','🚪','Um pé (止) saindo de uma caverna (凵).'),
 K('入','い(る) · にゅう','entrar','pict','➡️','Desenho de uma abertura pontuda, uma entrada.'),
 K('休','やす(む) · きゅう','descansar','comp','😴','人 (pessoa) encostada em 木 (árvore): descansar à sombra.',['人','木']),
 K('力','ちから · りょく','força','pict','💪','Um braço com o músculo flexionado (ou, segundo outra leitura, um arado primitivo).'),
 K('立','た(つ) · りつ','ficar de pé','comp','🧍','大 (uma pessoa) em pé sobre o chão (一).',['大','一']),
 K('糸','いと · し','fio','pict','🧵','Um novelo de fios torcidos, com as pontas soltas.'),
 K('町','まち · ちょう','cidade, bairro','fono','🏘️','田 (campos) + 丁 (som “chō”, também “rua”).',['田','丁']),
 K('村','むら · そん','vila','fono','🏡','木 (árvore) + 寸 (som “son”).',['木','寸'])
];

// Hanzi (chinês simplificado) com origem curada. 'use' reaproveita a história do kanji de mesmo desenho.
const Z=(c,py,m,k,e,s,p)=>({c,r:py,m,k,e:e||'',s:s||'',p:p||[]});
export const HANZI=[
 Z('一','yī','um','ideo'),Z('二','èr','dois','ideo'),Z('三','sān','três','ideo'),
 Z('四','sì','quatro','emp'),Z('五','wǔ','cinco','emp'),Z('六','liù','seis','emp'),
 Z('七','qī','sete','emp'),Z('八','bā','oito','ideo'),Z('九','jiǔ','nove','emp'),Z('十','shí','dez','ideo'),
 Z('人','rén','pessoa','pict'),Z('大','dà','grande','pict'),Z('小','xiǎo','pequeno','pict'),
 Z('上','shàng','acima','ideo'),Z('下','xià','abaixo','ideo'),Z('中','zhōng','meio, dentro','pict'),
 Z('日','rì','sol, dia','pict'),Z('月','yuè','lua, mês','pict'),Z('山','shān','montanha','pict'),
 Z('水','shuǐ','água','pict'),Z('火','huǒ','fogo','pict'),Z('木','mù','árvore, madeira','pict'),
 Z('土','tǔ','terra, solo','pict'),Z('口','kǒu','boca','pict'),Z('目','mù','olho','pict'),
 Z('耳','ěr','orelha','pict'),Z('手','shǒu','mão','pict'),Z('女','nǚ','mulher','pict'),Z('子','zǐ','criança','pict'),
 Z('田','tián','campo','pict'),Z('雨','yǔ','chuva','pict'),Z('石','shí','pedra','comp'),
 Z('门','mén','porta, portão','pict','🚪','Duas folhas de um portão. Forma simplificada de 門.'),
 Z('马','mǎ','cavalo','pict','🐴','Desenho de um cavalo, com crina e pernas. Forma simplificada de 馬.'),
 Z('鱼','yú','peixe','pict','🐟','Cabeça, corpo e cauda de um peixe (a base 灬 lembra a cauda).'),
 Z('鸟','niǎo','ave','pict','🐦','Uma ave com cabeça, corpo e patas. Forma simplificada de 鳥.'),
 Z('车','chē','carro, veículo','pict','🚗','Uma carroça vista de cima. Forma simplificada de 車.'),
 Z('牛','niú','boi, vaca','pict','🐄','A cabeça de um boi, com os chifres.'),
 Z('羊','yáng','ovelha, carneiro','pict','🐑','A cabeça de um carneiro, com os chifres curvos.'),
 Z('心','xīn','coração, mente','pict','❤️','Um coração (o órgão) estilizado.'),
 Z('刀','dāo','faca, espada','pict','🔪','A lâmina de uma faca com o cabo.'),
 Z('你','nǐ','você','fono','🫵','亻 (pessoa) + 尔 (som “ěr/nǐ”).',['亻','尔']),
 Z('我','wǒ','eu','emp','🙋','Originalmente uma arma de lâminas; foi emprestado para “eu”.'),
 Z('他','tā','ele','fono','👤','亻 (pessoa) + 也 (som “yě/tā”).',['亻','也']),
 Z('好','hǎo','bom','comp','👍','女 (mulher) + 子 (criança): uma mãe com seu filho, algo bom.',['女','子']),
 Z('们','men','(plural de pessoas)','fono','👥','亻 (pessoa) + 门 (som “mén”): marca o plural de pessoas.',['亻','门']),
 Z('明','míng','claro, brilhante','comp','💡','日 (sol) + 月 (lua): a luz mais clara.',['日','月']),
 Z('林','lín','bosque','comp','🌳','Duas árvores (木) lado a lado.',['木']),
 Z('森','sēn','floresta','comp','🌲','Três árvores (木): muitas árvores juntas.',['木']),
 Z('休','xiū','descansar','comp','😴','人 (pessoa) encostada em 木 (árvore): descansar à sombra.',['人','木']),
 Z('看','kàn','olhar','comp','👀','手 (mão) sobre 目 (olho): a mão fazendo sombra para olhar longe.',['手','目']),
 Z('见','jiàn','ver','comp','👁️','Forma simplificada de 見: olho sobre uma pessoa.'),
 Z('安','ān','paz, seguro','comp','🏡','女 (mulher) sob um teto (宀): tranquilidade em casa.',['宀','女']),
 Z('家','jiā','casa, família','comp','🏠','宀 (teto) sobre 豕 (porco): na antiguidade, porcos eram criados sob o mesmo teto.',['宀','豕']),
 Z('国','guó','país','comp','🗺️','囗 (fronteira) + 玉 (jade, tesouro). Forma simplificada de 國.',['囗','玉']),
 Z('字','zì','caractere','comp','🔤'),Z('学','xué','estudar','comp','🏫'),
 Z('本','běn','raiz, livro','ideo','📖'),
 Z('末','mò','ponta, fim','ideo','🔚','Uma marca no topo da árvore (木): a ponta, o fim.',['木']),
 Z('天','tiān','céu','comp','🌌'),Z('王','wáng','rei','pict','👑'),
 Z('多','duō','muito','comp','➕','Dois 夕 (noites) repetidos: muitas noites, “muito”.',['夕']),
 Z('少','shǎo','pouco','comp','➖','小 (pequeno) com um traço a mais: ainda menos, “pouco”.',['小'])
];
{ // completa as histórias do chinês reutilizando as dos kanji idênticos
 const byChar=new Map(KANJI.map(k=>[k.c,k]));
 for(const z of HANZI){const k=byChar.get(z.c);if(!k)continue;if(!z.s)z.s=k.s;if(!z.e)z.e=k.e;if(!z.p.length)z.p=k.p;}
}

// Kana: romaji, origem do desenho (kanji de onde cada kana derivou) e dicas de reconhecimento.
// Hiragana vem de formas cursivas (sōsho) de kanji; katakana, de partes de kanji.
const KA=(c,ro,from)=>({c,ro,from});
export const HIRAGANA=[
 KA('あ','a','安'),KA('い','i','以'),KA('う','u','宇'),KA('え','e','衣'),KA('お','o','於'),
 KA('か','ka','加'),KA('き','ki','幾'),KA('く','ku','久'),KA('け','ke','計'),KA('こ','ko','己'),
 KA('さ','sa','左'),KA('し','shi','之'),KA('す','su','寸'),KA('せ','se','世'),KA('そ','so','曽'),
 KA('た','ta','太'),KA('ち','chi','知'),KA('つ','tsu','川'),KA('て','te','天'),KA('と','to','止'),
 KA('な','na','奈'),KA('に','ni','仁'),KA('ぬ','nu','奴'),KA('ね','ne','祢'),KA('の','no','乃'),
 KA('は','ha','波'),KA('ひ','hi','比'),KA('ふ','fu','不'),KA('へ','he','部'),KA('ほ','ho','保'),
 KA('ま','ma','末'),KA('み','mi','美'),KA('む','mu','武'),KA('め','me','女'),KA('も','mo','毛'),
 KA('や','ya','也'),KA('ゆ','yu','由'),KA('よ','yo','与'),
 KA('ら','ra','良'),KA('り','ri','利'),KA('る','ru','留'),KA('れ','re','礼'),KA('ろ','ro','呂'),
 KA('わ','wa','和'),KA('を','wo','遠'),KA('ん','n','无')
];
export const KATAKANA=[
 KA('ア','a','阿'),KA('イ','i','伊'),KA('ウ','u','宇'),KA('エ','e','江'),KA('オ','o','於'),
 KA('カ','ka','加'),KA('キ','ki','幾'),KA('ク','ku','久'),KA('ケ','ke','介'),KA('コ','ko','己'),
 KA('サ','sa','散'),KA('シ','shi','之'),KA('ス','su','須'),KA('セ','se','世'),KA('ソ','so','曽'),
 KA('タ','ta','多'),KA('チ','chi','千'),KA('ツ','tsu','川'),KA('テ','te','天'),KA('ト','to','止'),
 KA('ナ','na','奈'),KA('ニ','ni','二'),KA('ヌ','nu','奴'),KA('ネ','ne','祢'),KA('ノ','no','乃'),
 KA('ハ','ha','八'),KA('ヒ','hi','比'),KA('フ','fu','不'),KA('ヘ','he','部'),KA('ホ','ho','保'),
 KA('マ','ma','末'),KA('ミ','mi','三'),KA('ム','mu','牟'),KA('メ','me','女'),KA('モ','mo','毛'),
 KA('ヤ','ya','也'),KA('ユ','yu','由'),KA('ヨ','yo','与'),
 KA('ラ','ra','良'),KA('リ','ri','利'),KA('ル','ru','流'),KA('レ','re','礼'),KA('ロ','ro','呂'),
 KA('ワ','wa','和'),KA('ヲ','wo','乎'),KA('ン','n','尓')
];
// Pares fáceis de confundir, usados em exercícios de discriminação visual.
export const KANA_CONFUSIONS=[['し','つ'],['ソ','ン'],['シ','ツ'],['ぬ','め'],['わ','れ'],['ね','れ'],['は','ほ'],['ク','ケ'],['ア','マ'],['コ','ユ'],['ナ','メ'],['る','ろ']];
export const KANA_ROWS=['','k','s','t','n','h','m','y','r','w'];
