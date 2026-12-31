// Avaliação das respostas abertas pelo Tutor: botão embaixo dos campos, retorno curto com nota, reserva sem internet.
import assert from 'node:assert/strict';
const {feedbackMessages,wordCount}=await import('../src/ai-feedback.js');
assert.equal(wordCount('I like to travel, it’s fun!'),6);assert.equal(wordCount('  '),0);
const m=feedbackMessages({language:'Inglês',level:'A2',task:'Resuma o vídeo',text:'The video talk about travel.'});
assert.equal(m[0].role,'system');assert.match(m[0].content,/Nota: N\/10/);assert.match(m[0].content,/errado → certo/);assert.match(m[0].content,/sem markdown/);assert.match(m[1].content,/Resuma o vídeo/);assert.match(m[1].content,/talk about travel/);
// Fluxo na tela, com um documento mínimo.
const nodes=new Map();const mk=(id,value)=>({id,value,nextElementSibling:null,labels:[{textContent:'Meu resumo'}],closest:()=>null,after(n){this.nextElementSibling=n;n.parent=this;},getAttribute:()=>null});
const ta=mk('video-notes','The video talk about travel and food.'),chat=mk('tutor-input','oi');
globalThis.CSS={escape:x=>x};
globalThis.document={createElement:()=>({classList:{contains:c=>c==='ai-fb'},dataset:{},innerHTML:''}),getElementById:id=>({'video-notes':ta,'tutor-input':chat})[id],
 querySelector:sel=>sel==='h1'?{textContent:'Viagem'}:sel.startsWith('.ai-fb')?ta.nextElementSibling:null};
const {decorateFeedback,runFeedback}=await import('../src/ai-feedback.js');
decorateFeedback({querySelectorAll:()=>[ta,chat]});
assert.match(ta.nextElementSibling.innerHTML,/Avaliar com o Tutor/);assert.equal(chat.nextElementSibling,null,'o chat do Tutor não ganha botão');
let r=await runFeedback('video-notes',{language:'Inglês',level:'A2',ready:()=>false});assert.match(r.text,/Sem a IA online/);assert.match(r.text,/7 palavras/);
r=await runFeedback('video-notes',{language:'Inglês',level:'A2',ready:()=>true,generate:async(msgs,o)=>{o.onToken('Nota: 7/10\n');o.onToken('Bom resumo.');return '';}});
assert.equal(r.status,'done');assert.match(ta.nextElementSibling.innerHTML,/Nota: 7\/10/);assert.match(ta.nextElementSibling.innerHTML,/Avaliar de novo/);
ta.value='curto';r=await runFeedback('video-notes',{ready:()=>true});assert.match(r.text,/pelo menos uma frase/);
console.log('ai feedback ok');
