import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {conversations,validateConversations} from '../src/conversation-practice.js';
import {alternatePaths,RUBRICS,getConversationTurn,getSelfReview,validateAlternatePaths} from '../src/conversation-branches.js';
assert.equal(validateConversations(),true);
assert.equal(validateAlternatePaths(conversations),true);
assert.deepEqual(Object.keys(alternatePaths).sort(),conversations.map(c=>c.id).sort());
assert.deepEqual(Object.keys(RUBRICS),['A1','A2','B1','B2','C1','C2']);
for(const c of conversations){
 assert.equal(getConversationTurn(c,0,'alternate').line,c.turns[0].line);
 for(let i=1;i<3;i++){
  const classic=getConversationTurn(c,i,'classic'),alternate=getConversationTurn(c,i,'alternate');
  assert.equal(classic.line,c.turns[i].line);
  assert.notEqual(alternate.line,classic.line,`${c.id}: troca de rumo deve realmente alterar a conversa`);
  assert.notEqual(alternate.example,classic.example);
 }
 assert.equal(RUBRICS[c.level].length,3);
}
assert.deepEqual(getSelfReview('[[],[true,false,true],null]'),[[false,false,false],[true,false,true],[false,false,false]]);
assert.deepEqual(getSelfReview('{broken'),[[false,false,false],[false,false,false],[false,false,false]]);

// Navegação e persistência através da interface: sem navegador real.
const cache=new Map(),callbacks={},nodes={};
let app={innerHTML:''};let textarea={value:''};
const toast={textContent:'',className:'',classList:{remove(){}}};
const status={textContent:''},recordArea={innerHTML:''};
Object.assign(nodes,{'speaking-text':textarea,'speaking-record-area':recordArea,'speaking-record-status':status});
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){return s==='#app'?app:s==='#toast'?toast:null;},getElementById(k){return nodes[k]||null;},addEventListener(n,fn){callbacks[n]=fn;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>cache.get(k)||null,setItem:(k,v)=>cache.set(k,v)};
await import('../src/app.js');
const pause=()=>new Promise(r=>setTimeout(r,35));await pause();
async function click(action,data={}){
 await callbacks.click({target:{closest:()=>({disabled:false,dataset:{action,...data},classList:{toggle(){}},setAttribute(){},querySelector(){return null;}})}});
 await pause();
}
await click('begin-zero');await click('nav',{route:'conversar'});
await click('speaking-open',{id:'coffee-a1'});
assert.match(app.innerHTML,/Turno 1 de 3/);
textarea.value='Good morning! I would like tea, please.';
await click('speaking-save');
assert.match(app.innerHTML,/Como deseja continuar/);
assert.match(app.innerHTML,/Pedido indisponível/);
await click('speaking-path',{path:'alternate'});
let saved=JSON.parse(cache.get('uaibrain-linguas-local'));
assert.equal(saved.writing['speaking:branch:en-pt-a1:coffee-a1'],'alternate');
await click('speaking-next');
assert.match(app.innerHTML,/we do not have tea today/);
assert.match(app.innerHTML,/Rumo da conversa/);
textarea.value='Yes, orange juice, please. How much is it?';
await click('speaking-save');
assert.match(app.innerHTML,/Confira sua resposta/);
await click('speaking-check',{criterion:'1'});
saved=JSON.parse(cache.get('uaibrain-linguas-local'));
assert.deepEqual(JSON.parse(saved.writing['speaking:review:en-pt-a1:coffee-a1'])[1],[false,true,false]);
await click('speaking-next');
assert.match(app.innerHTML,/It is four dollars/);
textarea.value='That is all, thank you!';await click('speaking-save');await click('speaking-next');
assert.match(app.innerHTML,/It is four dollars/);
assert.match(app.innerHTML,/Você registrou as três respostas/);
await click('speaking-back');await click('speaking-open',{id:'coffee-a1'});
assert.match(app.innerHTML,/Você registrou as três respostas/);
assert.deepEqual(JSON.parse(saved.writing['speaking:en-pt-a1:coffee-a1']).length,3); // respostas anteriores preservadas

// Voz gravada: somente Blob temporário, nunca serializado em state.writing.
await click('speaking-prev');await click('speaking-edit');
const fakeStream={getTracks(){return [{stop(){}}]}};
Object.defineProperty(globalThis.navigator,'mediaDevices',{value:{getUserMedia:async()=>fakeStream},configurable:true});
class FakeRecorder{
 constructor(stream){this.stream=stream;this.state='inactive';this.mimeType='audio/webm';}
 static isTypeSupported(){return true;}
 start(){this.state='recording';}
 stop(){this.state='inactive';this.ondataavailable?.({data:new Blob(['recorded audio'],{type:'audio/webm'})});this.onstop?.();}
}
window.MediaRecorder=FakeRecorder;globalThis.MediaRecorder=FakeRecorder;
await click('speaking-record-start');assert.match(status.textContent,/Gravando/);
await click('speaking-record-stop');assert.match(recordArea.innerHTML,/audio controls/);
let before=JSON.parse(cache.get('uaibrain-linguas-local'));
assert.ok(!JSON.stringify(before).includes('recorded audio'));
assert.equal(before.writing['speaking:branch:en-pt-a1:coffee-a1'],'alternate');
await click('speaking-back'); // revoga URL ao sair.
assert.match(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/conversation-branches\.js/);
assert.match(readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/uaibrain-linguas-v676-natural-20261226-r533/);
// Alterar percurso após ter respondido mais adiante requer confirmação e preserva o turno 1.
await click('speaking-open',{id:'coffee-a1'});
await click('speaking-prev');await click('speaking-prev');await click('speaking-prev');
assert.match(app.innerHTML,/Como deseja continuar/);
let dialog=null;
document.createElement=()=>({className:'',id:'confirm-dialog',innerHTML:'',querySelector(){return {focus(){}}},remove(){dialog=null;}});
document.body.appendChild=box=>{dialog=box;nodes['confirm-dialog']=box;};
await click('speaking-path',{path:'classic'});
assert.match(dialog.innerHTML,/Trocar o rumo desta conversa/);
const preConfirm=JSON.parse(cache.get('uaibrain-linguas-local'));
assert.equal(preConfirm.writing['speaking:branch:en-pt-a1:coffee-a1'],'alternate');
await click('accept-confirm');
const postConfirm=JSON.parse(cache.get('uaibrain-linguas-local'));
assert.equal(postConfirm.writing['speaking:branch:en-pt-a1:coffee-a1'],'classic');
assert.deepEqual(JSON.parse(postConfirm.writing['speaking:en-pt-a1:coffee-a1']),['Good morning! I would like tea, please.','','']);
console.log('PASS: 60 conversas com variação real, rubricas por nível, restauro, gravação temporária e cache v20.');
