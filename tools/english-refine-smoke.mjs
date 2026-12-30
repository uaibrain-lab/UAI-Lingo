import assert from 'node:assert/strict';
import {english} from '../src/data-source.js';
import {REFINED} from '../sources/english-refine.js';
import {isCorrectForLocale as ok,validateCourse} from '../src/data.js';
const L=english.units.flatMap(u=>u.lessons),mine=L.filter(l=>/^u\d+-fundamentos$/.test(l.id));assert.equal(REFINED.length,30);assert.equal(mine.length,30);
for(const l of L)for(const e of l.theory?.examples||[])assert.ok(!/^(Observe o sentido|Resposta contextual)/.test(e.target),l.id);
assert.equal(new Set(mine.map(l=>l.theory.mistake)).size,30);
for(const l of mine){assert.equal(l.exercises.filter(e=>!e.natural).length,10);assert.ok(l.theory.examples.length>=4);assert.equal(new Set(l.theory.examples.map(e=>e.source)).size,l.theory.examples.length,l.id);
 for(const e of l.exercises){if(e.choices){assert.ok(e.choices.includes(e.answer),e.id);assert.equal(new Set(e.choices).size,e.choices.length,e.id);}
  if(e.type==='order')assert.deepEqual([...e.tokens].sort(),e.answer.split(' ').sort(),e.id);
  if(e.type==='type')for(const c of L.flatMap(x=>x.exercises).filter(x=>x===e))assert.ok(ok(c,c.answer,'en-US'));
  if(e.type==='choice'&&e.prompt.includes('___'))assert.equal(e.choices.length,4,e.id);}
 // Nenhuma alternativa errada da escuta é aceita como resposta digitada.
 const t=l.exercises.find(e=>e.id.endsWith('-new-q3')),h=l.exercises.find(e=>e.id.endsWith('-new-q4'));for(const c of h.choices.filter(c=>c!==h.answer))assert.ok(!ok(t,c,'en-US'),`${l.id}: ${c}`);}
const q=(answer,type='type')=>({type,answer});
for(const [a,b] of [['I am a student',"I'm a student"],["It's late",'It is late'],['She has left',"She's left"],['We will not go',"We won’t go"],['I would go',"I'd go"],['You must not park here',"You mustn't park here"],['My favourite colour','My favorite color'],['You cannot stop',"You can't stop"]])assert.ok(ok(q(a),b,'en-US')&&ok(q(b),a,'en-GB'),a);
assert.ok(!ok(q('I am a student'),'I was a student','en-US'));assert.ok(!ok(q("It's late"),'Its late','en-US'));
assert.ok(!ok({type:'choice',answer:"it's",choices:["it's",'it is']},'it is','en-US'),'na escolha a diferença conta');
assert.ok(ok(q('I am twenty','speak'),"I'm 20",'en-US'));assert.ok(!ok(q('twenty'),'20','en-US'));
assert.ok(!ok(q('I am here'),"I'm here",'fr-FR'));

{const lessons=english.units.flatMap(u=>u.lessons);for(const l of lessons){const tips=l.exercises.filter(e=>['type','order','listen','speak'].includes(e.type)&&e.tip).map(e=>e.tip);const all=l.exercises.filter(e=>e.tip).map(e=>e.tip);for(const t of tips)assert.equal(all.filter(x=>x===t).length,1,'dica repetida em '+l.id+': '+t.slice(0,40));}}
console.log('PASS revisão do inglês: 30 lições, 90 exercícios novos, contrações e grafias aceitas');
for(const e of L.flatMap(l=>l.exercises).filter(e=>e.type==='order'&&e.tokens.length>2)){assert.notEqual([...e.tokens].reverse().join(' '),e.answer,e.id);assert.notEqual(e.tokens.join(' '),e.answer,e.id);assert.deepEqual([...e.tokens].sort(),e.answer.split(' ').sort(),e.id);}
// Outras traduções certas nas questões de digitar (sources/english-aliases.js).
{const all=english.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises),find=a=>all.find(e=>e.type==='type'&&e.answer===a);
 assert.ok(ok(find('The bank is near'),'The bank is nearby.'));
 assert.ok(ok(find('He takes the bus to work.'),'He goes to work by bus'));
 assert.ok(ok(find('I look forward to your reply.'),"I'm looking forward to your reply."));
 assert.ok(ok(find('The lift is on the ground floor.'),'The elevator is on the first floor.'));
 assert.ok(!ok(find('The bank is near'),'The bank is far.'));
 assert.ok(all.filter(e=>e.type==='type'&&e.aliases?.length).length>=90);}
// Todas as leituras mostram o trecho que responde (sources/english-read-evidence.js).
{const reads=english.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).filter(e=>e.type==='read');
 assert.ok(reads.length>=256&&reads.every(e=>e.tip.startsWith('O trecho que mostra isso: “')&&e.passage.includes(e.tip.slice(27,-1))),'leituras do inglês sem o trecho da resposta');}
{const dialogues=english.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).filter(e=>e.type==='dialogue');
 assert.ok(dialogues.length>=237&&dialogues.every(e=>e.tip.startsWith('O trecho que mostra isso: “')),'diálogos do inglês sem a fala que responde');}
{const exact=english.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).filter(e=>e.type==='listen'&&/^Repare em “/.test(e.tip||''));
 assert.ok(exact.length>=23&&!english.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).some(e=>(e.tip||'').startsWith('Preste atenção aos marcadores')),'escutas de versão exata sem as palavras que mudam');}
// Nenhuma dica do inglês fica curta demais: cada uma explica a regra ou o uso com exemplo.
{const short=english.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).filter(e=>(e.tip||'').length<40);assert.equal(short.length,0,'dicas curtas no inglês: '+short.slice(0,5).map(e=>e.id).join(', '));}
// Falas de pronúncia: dica ligada à frase (sources/english-pronunciation-tips.js), não o aviso genérico sobre o reconhecimento.
{const all=english.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises).filter(e=>e.type==='speak');
 assert.ok(!all.some(e=>/^(Compare sua própria gravação|A transcrição automática|Reconhecimento de fala não mede|O reconhecimento automático de palavras|Reconhecimento de palavras não é avaliação|Fale a frase de uma vez só)/.test(e.tip||'')),'falas com o aviso genérico de reconhecimento');
 const t=all.find(e=>e.answer==='I worked yesterday.');assert.ok(t&&/“worked”/.test(t.tip),'dica de -ed em I worked yesterday.');}
{const all=english.units.flatMap(u=>u.lessons).flatMap(l=>l.exercises),q=id=>all.find(e=>e.id===id);
 assert.ok(ok(q('help-q5'),'Could you repeat that, please?'));assert.ok(ok(q('polite-q5'),'Thanks!'));assert.ok(ok(q('plans-q5'),'Let’s grab a coffee.'));}
assert.ok(ok({type:'type',speech:'The train leaves at seven.',answer:'The train leaves at seven.'},'The train leaves at 7.'));assert.ok(!ok({type:'type',answer:'seven'},'7'));
{const lessons=english.units.flatMap(u=>u.lessons);assert.equal(lessons.filter(l=>String(l.theory?.practice||'').startsWith('Produza duas frases novas')).length,0,'prática genérica na teoria do inglês');
 assert.ok(lessons.find(l=>l.id==='waswere').theory.practice.includes('ontem à noite'));assert.equal(lessons.filter(l=>String(l.goal||'').startsWith('Compreender e produzir frases sobre')).length,0,'objetivo genérico');assert.equal(lessons.filter(l=>/-fundamentos$/.test(l.id)&&String(l.theory.practice).startsWith('Escreva um parágrafo próprio')).length,0,'prática genérica no A1–A2');assert.equal(lessons.filter(l=>/^(Interpretar, argumentar e praticar|Interpretar e empregar)/.test(l.goal||'')||/^(Evite conclusões absolutas|Não trate inferências como fatos)/.test(l.theory?.mistake||'')).length,0,'objetivo ou erro genérico no B1–C2');assert.equal(lessons.filter(l=>{const q=id=>l.exercises.find(e=>e.id===l.id+id);return q('-q6')&&q('-q3')&&q('-q6').tip===q('-q3').tip;}).length,0,'dica da questão de digitar repete a regra');assert.ok(lessons.find(l=>l.id==='colors').exercises.find(e=>e.id==='colors-q3').tip.includes('green bag'));assert.equal(lessons.filter(l=>{const q=l.exercises.find(e=>e.id===l.id+'-q1');return q&&l.theory?.concept&&String(l.theory.rule||'').endsWith(String(q.tip||'@'))&&String(l.theory.rule).startsWith(l.theory.concept)&&/^[a-z]+$/.test(l.id);}).length,0,'dica da tradução repete a regra');assert.equal(lessons.filter(l=>{const q=l.exercises.find(e=>e.id===l.id+'-q4');return q&&/^[a-z]+$/.test(l.id)&&q.tip===l.theory?.concept;}).length,0,'dica da escuta repete o conceito');for(const l of lessons.filter(l=>/u(19|2\d|3[01])$|^u(19|2\d|3[01])-/.test(l.id))){const tips=l.exercises.filter(e=>e.type!=='order'&&e.tip).map(e=>e.tip);assert.equal(new Set(tips).size,tips.length,'dica repetida em '+l.id);}}
{const L2=english.units.flatMap(u=>u.lessons);for(const l of L2)assert.ok(l.theory.examples.length>=5,'teoria com menos de 5 exemplos: '+l.id);const src=new Set(L2.flatMap(l=>l.theory.examples.map(e=>e.source)));assert.ok(src.size>=900);}
