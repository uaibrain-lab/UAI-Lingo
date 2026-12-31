// Exercita os handlers reais do app e a renderização das fontes em DOM mínimo.
// Não abre sites de terceiros; verifica ativação explícita, player correto e fallback.
import assert from 'node:assert/strict';
import {sampleCourses} from '../src/data.js';
import {mediaForLang,courseLang,mediaPlayback} from '../src/open-media-catalog.js';
const handlers={},storage=new Map();
const main={innerHTML:'',addEventListener(){}};
const toast={textContent:'',className:'',classList:{add(){},remove(){}}};
globalThis.window={location:{hash:'#/cursos'},addEventListener(){},scrollTo(){}};
globalThis.location={hash:'#/cursos',protocol:'file:'};window.location=location;
globalThis.document={documentElement:{dataset:{}},querySelector(s){return s==='#app'?main:s==='#toast'?toast:null;},getElementById(){return null;},addEventListener(ev,cb){handlers[ev]=cb;},body:{appendChild(){}}};
Object.defineProperty(globalThis,'navigator',{value:{onLine:false},configurable:true});
globalThis.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)};
await import('../src/app.js');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const until=async(check,label)=>{for(let i=0;i<150;i++){if(check())return;await delay(10);}assert.fail(label+'\n'+main.innerHTML.slice(0,1000));};
const act=async(action,dataset={})=>{handlers.click({target:{closest:()=>({dataset:{action,...dataset},disabled:false})}});await delay(10);};
await until(()=>main.innerHTML.includes('Seus idiomas'),'catálogo inicial');
let variants=0,players=0;
const labels={music:'Música',podcast:'Podcast',video:'Vídeo',audio:'Áudio'};
for(const course of sampleCourses.filter(c=>!['en-pt-a1','fr-pt-a1'].includes(c.id)&&!c.id.startsWith('fl-'))){
 const list=mediaForLang(courseLang(course.locale));
 await act('select-course',{id:course.id});
 await until(()=>document.documentElement.dataset.courseLocale===course.locale&&main.innerHTML.includes('data-action="begin-zero"'),'seleção '+course.id);
 await act('begin-zero');
 await act('nav',{route:'fontes'});
 await until(()=>main.innerHTML.includes('Escuta e leitura reais'),'fontes '+course.id);
 assert(main.innerHTML.includes('FONTES ABERTAS'));
 assert(/nav-link active" data-action="nav" data-route="praticar"|mobile-nav-item active" data-action="nav" data-route="praticar"/.test(main.innerHTML));
 assert.equal((main.innerHTML.match(/class="video-card"/g)||[]).length,list.length,course.id);
 assert.doesNotMatch(main.innerHTML,/Ainda sem fontes verificadas|<iframe|<audio|<video[ >]/);
 for(const entry of list){
  assert(main.innerHTML.includes(entry.url.replaceAll('&','&amp;')),entry.id+' URL');
  assert(main.innerHTML.includes('target="_blank" rel="noopener noreferrer"'),entry.id+' link externo');
  if(labels[entry.kind])assert(main.innerHTML.includes(labels[entry.kind]+' · '),entry.kind);
 }
 // Category + level filters, empty state, and reset to the complete catalog.
 const countCards=()=> (main.innerHTML.match(/class="video-card"/g)||[]).length;
 const music=list.filter(e=>e.kind==='music');
 const sample=music.find(mediaPlayback);
 if(sample){await act('source-media-open',{id:sample.id});assert.match(main.innerHTML,/<iframe|<audio|<video[ >]/);}
 await act('source-kind-filter',{value:'music'});
 assert.equal(countCards(),music.length,course.id+' filtro categoria');
 assert.doesNotMatch(main.innerHTML,/<iframe|<audio|<video[ >]/);
 await act('source-level-filter',{value:'B1'});
 assert.equal(countCards(),music.filter(e=>e.levels.includes('B1')).length,course.id+' filtro combinado');
 await act('source-level-filter',{value:'C2'});
 assert.equal(countCards(),music.filter(e=>e.levels.includes('C2')).length,course.id+' filtro C2');
 if(!countCards())assert(main.innerHTML.includes('Nenhuma mídia com estes filtros'));
 if(sample&&!sample.levels.includes('C2')){
  await act('source-media-open',{id:sample.id});
  assert.doesNotMatch(main.innerHTML,/<iframe|<audio|<video[ >]/);
 }
 await act('source-kind-filter',{value:'todos'});
 await act('source-level-filter',{value:'todos'});
 assert.equal(countCards(),list.length,course.id+' reset filtros');
 const playable=list.filter(mediaPlayback);
 assert.equal((main.innerHTML.match(/data-action="source-media-open"/g)||[]).length,playable.length,course.id);
 await act('source-media-open',{id:'invalid'});
 assert.doesNotMatch(main.innerHTML,/<iframe|<audio|<video[ >]/);
 for(const entry of playable){
  await act('source-media-open',{id:entry.id});
  const player=mediaPlayback(entry);
  assert.equal((main.innerHTML.match(/class="source-media-player"/g)||[]).length,1,entry.id);
  if(player.provider==='youtube'){
   assert(main.innerHTML.includes('https://www.youtube-nocookie.com/embed/'+player.videoId),entry.id);
   assert.match(main.innerHTML,/<iframe /);
  }else if(player.format==='audio-iframe'){
   assert(main.innerHTML.includes(player.src.replaceAll('&','&amp;')),entry.id);
   assert.match(main.innerHTML,/<iframe class="source-podcast-frame"/);
  }else{
   assert(main.innerHTML.includes(player.src),entry.id);
   assert(main.innerHTML.includes('<'+player.format+' controls'),entry.id);
  }
  assert.doesNotMatch(main.innerHTML,/autoplay/);
  assert(main.innerHTML.includes(entry.url.replaceAll('&','&amp;')),'fallback '+entry.id);
  players++;
 }
 if(playable.length){
  await act('source-media-close');assert.doesNotMatch(main.innerHTML,/<iframe|<audio|<video[ >]/);
  await act('source-media-open',{id:playable[0].id});
 }
 await act('source-kind-filter',{value:'music'});
 await act('nav',{route:'inicio'});
 await act('nav',{route:'fontes'});
 assert.equal(countCards(),list.length,course.id+' restauração ao navegar');
 assert.doesNotMatch(main.innerHTML,/<iframe|<audio|<video[ >]/);
 await act('nav',{route:'cursos'});
 await until(()=>main.innerHTML.includes('Seus idiomas'),'retorno aos idiomas');
 variants++;
}
assert.equal(variants,sampleCourses.filter(c=>!c.id.startsWith('fl-')).length-2);
console.log('PASS: página Fontes, links externos seguros, contagem/categoria e navegação em '+variants+' variantes de cursos; '+players+' ativações verificadas, sem player automático.');
