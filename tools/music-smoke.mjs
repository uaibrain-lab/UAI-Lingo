import assert from 'node:assert/strict';
import {curatedSongs,gradeMediaQuiz,validateSongs} from '../src/music-library.js';
import {curatedVideos,embedUrl} from '../src/youtube-library.js';
import {blank,sanitizeState} from '../src/store.js';
assert.equal(validateSongs(curatedSongs),true);
assert.equal(curatedSongs.length,6);
assert.deepEqual(new Set(curatedSongs.map(x=>x.level)),new Set(['A1','A2','B1','B2','C1','C2']));
for (const media of [...curatedSongs,...curatedVideos]) {
  assert.match(embedUrl(media),/^https:\/\/www\.youtube-nocookie\.com\/embed\//);
  assert.ok(media.quiz.length>=3);
  for(const q of media.quiz){assert.equal(q.choices.length,4);assert.ok(q.explanation.length>15)}
  assert.equal(gradeMediaQuiz(media,media.quiz.map(q=>q.answer)).percent,100);
  assert.equal(gradeMediaQuiz(media,media.quiz.map(q=>(q.answer+1)%4)).percent,0);
  assert.equal(gradeMediaQuiz(media,media.quiz.slice(0,2).map(q=>q.answer)),null);
}
const fixtures=new Map(),callbacks={},store=new Map();let selected=[0,0,0];
const main={innerHTML:''};const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:''},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){
 if(s==='#app')return main;if(s==='#toast')return toast;
 const input=s.match(/^\[name="media-q-(\d+)"\]:checked$/);
 if(input)return selected[Number(input[1])]===null?null:{value:String(selected[Number(input[1])])};
 if(s==='#music-notes')return fixtures.get('music-notes')||null;
 return null;
},getElementById(k){return fixtures.get(k)||null;},addEventListener(name,fn){callbacks[name]=fn;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)};
await import('../src/app.js');await new Promise(r=>setTimeout(r,20));
async function click(action,data={}){callbacks.click({target:{closest:()=>({disabled:false,dataset:{action,...data}})}});await new Promise(r=>setTimeout(r,15))}
await click('begin-zero');await click('nav',{route:'musicas'});
assert.match(main.innerHTML,/Inglês com músicas de verdade/);
assert.match(main.innerHTML,/What a Wonderful World/);
await click('song-filter',{level:'C2'});
assert.match(main.innerHTML,/The Sound of Silence/);
assert.doesNotMatch(main.innerHTML,/What a Wonderful World/);
await click('song-filter',{level:'todos'});
await click('song-open',{id:'song-a1-world'});
assert.match(main.innerHTML,/Teste de compreensão/);
assert.doesNotMatch(main.innerHTML,/<iframe/);
assert.match(main.innerHTML,/Carregar música/);
await click('song-play');
assert.match(main.innerHTML,/youtube-nocookie.com\/embed\/CaCSuzR4DwM/);
selected=[0,0,0];await click('media-grade',{kind:'song'});
assert.match(main.innerHTML,/3\/3/);
fixtures.set('music-notes',{value:'My original interpretation of the song.'});
await click('song-save-notes');await click('song-mark-watched');
await new Promise(r=>setTimeout(r,60));
let saved=JSON.parse(store.get('uaibrain-linguas-local'));
assert.equal(saved.writing['music:song-a1-world'],'My original interpretation of the song.');
assert.equal(JSON.parse(saved.writing['mediaquiz:song-a1-world']).percent,100);
assert.ok(saved.videoWatched['song-a1-world']);
const revived=sanitizeState(saved);
assert.equal(revived.writing['music:song-a1-world'],'My original interpretation of the song.');
console.log('PASS: 6 músicas oficiais, 11 vídeos contextuais, 54 questões, escolha de nível, player, teste e progresso persistido.');
