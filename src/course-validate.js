// Validação de cursos: completa na importação (validateCourse) e só de formato na restauração (isRenderableCourse).
export function validateCourse(data,{maxBytes=2_000_000}={}){
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Arquivo inválido.');
 if(new TextEncoder().encode(JSON.stringify(data)).byteLength>maxBytes)throw Error('Curso maior que 2 MB. Divida os materiais em pacotes menores.');
 if(!/^[a-z0-9-]{3,50}$/.test(data.id||''))throw Error('ID do curso inválido (3–50 letras/números/hífens).');
 for(const field of ['title','language','locale'])if(typeof data[field]!=='string'||!data[field].trim()||data[field].length>120)throw Error(`Campo ${field} inválido.`);
 if(!/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(data.locale))throw Error('Idioma de voz (locale) inválido.');
 if(!Array.isArray(data.units)||!data.units.length||data.units.length>100)throw Error('É necessário ter de 1 a 100 unidades.');
 const ids=new Set(),unitIds=new Set(),questionIds=new Set();let count=0;
 for(const u of data.units){if(!u||typeof u!=='object')throw Error('Unidade inválida.');if(!['A1','A2','B1','B2','C1','C2'].includes(u.level))throw Error('Cada unidade precisa ter level entre A1 e C2.');if(unitIds.has(u.id))throw Error('ID de unidade duplicado.');unitIds.add(u.id);if(typeof u.id!=='string'||!u.id||typeof u.title!=='string'||u.title.length>120||!Array.isArray(u.lessons)||!u.lessons.length||u.lessons.length>30)throw Error('Unidade inválida.');
 for(const ls of u.lessons){if(!ls||typeof ls!=='object')throw Error('Lição inválida.');if(typeof ls.id!=='string'||!/^[a-z0-9-]{1,70}$/.test(ls.id)||ids.has(ls.id))throw Error('ID de lição repetido ou inválido.');ids.add(ls.id);if(typeof ls.title!=='string'||ls.title.length>120||!Array.isArray(ls.exercises)||ls.exercises.length<1||ls.exercises.length>30)throw Error('Lição sem exercícios válidos.');
 if(!ls.theory||typeof ls.theory!=='object'||Array.isArray(ls.theory))throw Error(`Teoria ausente ou inválida na lição ${ls.id}.`);for(const f of ['concept','rule','mistake','practice'])if(typeof ls.theory[f]!=='string'||!ls.theory[f].trim()||ls.theory[f].length>5000)throw Error(`Teoria.${f} inválida na lição ${ls.id}.`);if(!Array.isArray(ls.theory.examples)||ls.theory.examples.length<1||ls.theory.examples.length>20||ls.theory.examples.some(ex=>!ex||typeof ex.source!=='string'||!ex.source.trim()||ex.source.length>900||typeof ex.target!=='string'||!ex.target.trim()||ex.target.length>900))throw Error(`Exemplos teóricos inválidos na lição ${ls.id}.`);
 for(const e of ls.exercises){if(!e||typeof e!=='object'||questionIds.has(e.id))throw Error('Exercício repetido ou inválido.');questionIds.add(e.id);if(typeof e.id!=='string'||!e.id||typeof e.prompt!=='string'||e.prompt.length>500||typeof e.answer!=='string'||e.answer.length>500||!['choice','order','type','listen','speak','match','read','dialogue'].includes(e.type))throw Error('Exercício inválido.');if(['choice','listen','read','dialogue'].includes(e.type)&&(!Array.isArray(e.choices)||e.choices.length<2||e.choices.length>8||e.choices.some(x=>typeof x!=='string')||(e.type!=='listen'&&!e.choices.includes(e.answer))))throw Error('Alternativas inválidas.');if(e.type==='dialogue'&&(!Array.isArray(e.turns)||e.turns.length<2||e.turns.length>14||e.turns.some(t=>!t||typeof t.speaker!=='string'||typeof t.text!=='string'||!t.text.trim()||t.text.length>500)))throw Error('Diálogo inválido.');if(e.type==='read'&&(typeof e.passage!=='string'||e.passage.length<100||e.passage.length>6000))throw Error('Texto de leitura inválido.');if(e.type==='order'&&(!Array.isArray(e.tokens)||e.tokens.length<2||e.tokens.length>20))throw Error('Ordem inválida.');if(e.type==='match'&&(!Array.isArray(e.pairs)||e.pairs.length<2||e.pairs.length>8||e.pairs.some(p=>!Array.isArray(p)||p.length!==2||p.some(x=>typeof x!=='string'))))throw Error('Associações inválidas.');count++;}}
 }
 if(count>4000)throw Error('O curso excede o limite de 4000 exercícios.');
 return data;
}

// Rascunhos do estúdio podem ter unidades e lições vazias: aqui só se barra o que quebraria a tela.
const obj=x=>Boolean(x)&&typeof x==='object'&&!Array.isArray(x);
export function isRenderableCourse(c){
 return obj(c)&&/^[a-z0-9-]{3,50}$/.test(c.id||'')&&['title','language','locale'].every(f=>typeof c[f]==='string')
  &&Array.isArray(c.units)&&c.units.every(u=>obj(u)&&typeof u.id==='string'&&/^[A-Za-z0-9-]+$/.test(u.id)&&typeof u.level==='string'&&Array.isArray(u.lessons)
   &&u.lessons.every(l=>obj(l)&&typeof l.id==='string'&&/^[a-z0-9-]{1,70}$/.test(l.id)&&Array.isArray(l.exercises)&&l.exercises.every(obj)));
}
