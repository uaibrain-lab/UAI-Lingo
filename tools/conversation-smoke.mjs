import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {conversations,conversationLevels,findConversation,cleanConversation,reflection,validateConversations} from '../src/conversation-practice.js';
import {sanitizeState,blank} from '../src/store.js';
assert.equal(validateConversations(),true);
assert.equal(conversations.length,64);
assert.deepEqual(new Set(conversations.map(x=>x.level)),new Set(conversationLevels));
assert.equal(new Set(conversations.map(x=>x.id)).size,64);
assert.equal(conversations.reduce((a,x)=>a+x.turns.length,0),192);
for (const c of conversations){
 assert.equal(findConversation(c.id),c);
 assert.equal(c.turns.length,3);
 for(const turn of c.turns){
  assert.ok(turn.example.length>20);
  assert.equal(reflection(turn,turn.example).example,turn.example);
  assert.match(reflection(turn,'anything').note,/Não avaliamos correção gramatical/);
 }
}
assert.deepEqual(reflection({focus:['no'],example:'No, thank you.'},'I know.').noticed,[]);
assert.deepEqual(cleanConversation('invalid',3),['','','']);
assert.deepEqual(cleanConversation(JSON.stringify(['a','b','c']),3),['a','b','c']);
const savedState=sanitizeState({...blank(),writing:{'speaking:en-pt-a1:greet-a1':JSON.stringify(['Hello','Brazil','Goodbye'])}});
assert.equal(cleanConversation(savedState.writing['speaking:en-pt-a1:greet-a1'],3)[1],'Brazil');
// Testes sem navegador: fluxo de menu, gravação textual, restauração e revisão.
const cache=new Map(),callbacks={};let main={innerHTML:''},textarea={value:''};
const toast={textContent:'',className:'',classList:{remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){return s==='#app'?main:s==='#toast'?toast:null;},getElementById(k){return k==='speaking-text'?textarea:null;},addEventListener(n,fn){callbacks[n]=fn;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>cache.get(k)||null,setItem:(k,v)=>cache.set(k,v)};
await import('../src/app.js');await new Promise(r=>setTimeout(r,40));
async function click(action,data={}){await callbacks.click({target:{closest:()=>({disabled:false,dataset:{action,...data}})}});await new Promise(r=>setTimeout(r,15));}
await click('begin-zero');await click('nav',{route:'conversar'});
assert.match(main.innerHTML,/Conversas para a vida real/);
assert.match(main.innerHTML,/Primeiro encontro/);
await click('speaking-filter',{level:'C2'});
assert.match(main.innerHTML,/O que ficou implícito/);
assert.doesNotMatch(main.innerHTML,/Na cafeteria/);
await click('speaking-filter',{level:'todos'});
await click('speaking-open',{id:'greet-a1'});
assert.match(main.innerHTML,/What is your name/);
assert.match(main.innerHTML,/Turno 1 de 3/);
textarea.value='';await click('speaking-save');assert.doesNotMatch(main.innerHTML,/Compare e aprimore sua resposta/);
textarea.value='Hello! My name is Ana.';await click('speaking-save');
assert.match(main.innerHTML,/Compare e aprimore sua resposta/);
assert.match(main.innerHTML,/Ajustar minha resposta/);
await new Promise(r=>setTimeout(r,35));
let saved=JSON.parse(cache.get('uaibrain-linguas-local'));
assert.deepEqual(JSON.parse(saved.writing['speaking:en-pt-a1:greet-a1']),['Hello! My name is Ana.','','']);
await click('speaking-next');assert.match(main.innerHTML,/Where are you from/);
textarea.value='I am from Brazil.';await click('speaking-save');await click('speaking-next');
textarea.value='Thank you! See you tomorrow.';await click('speaking-save');await click('speaking-next');
assert.match(main.innerHTML,/Você registrou as três respostas/);
assert.match(main.innerHTML,/Hello! My name is Ana/);
await click('speaking-prev');assert.match(main.innerHTML,/Turno 3 de 3/);
assert.match(main.innerHTML,/readonly/);
await click('speaking-edit');assert.doesNotMatch(main.innerHTML,/readonly/);
await click('speaking-back');await click('speaking-open',{id:'greet-a1'});
assert.match(main.innerHTML,/Você registrou as três respostas/);
await click('speaking-prev');await click('speaking-edit');
window.SpeechRecognition=class {start(){this.onresult({results:[[ {transcript:'Thanks for your help'} ]]});this.onend?.();}abort(){} };
textarea.value='';await click('speaking-mic');
assert.equal(textarea.value,'Thanks for your help');
assert.match(main.innerHTML,/O que você diria/);
// Novo progresso não marca lições concluídas nem gera XP.
await new Promise(r=>setTimeout(r,50));
saved=JSON.parse(cache.get('uaibrain-linguas-local'));
assert.equal(saved.sessions.length,0);
assert.equal(saved.waivers.length,0);
assert.equal(JSON.parse(saved.writing['speaking:en-pt-a1:greet-a1']).length,3);
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/conversation-practice\.js/);assert.match(sw,/uaibrain-linguas-v676-natural-20261226-r502/);
console.log('PASS: 64 diálogos, 192 turnos, A1–C2, navegação, feedback limitado, persistência, portabilidade e cache offline.');
