// Recompensas: nível do jogador, combo, baú do fim da lição e missões do dia.
// Tudo sai das sessões já guardadas (e de dois campos novos e opcionais em cada sessão: combo e baú).
// Nada aqui limita o uso do app: não há vidas, energia nem espera. Só reforço positivo.
import {isoDay,sessionXP} from './store.js';

// Nível N começa em 50·N·(N−1) XP: 1 lição leva ao nível 2, e cada nível pede um pouco mais que o anterior.
export const levelStart=level=>50*level*(level-1);
export function playerLevel(xp){
 const total=Math.max(0,Math.floor(Number(xp)||0));
 const level=Math.max(1,Math.floor((1+Math.sqrt(1+total/12.5))/2));
 const from=levelStart(level),to=levelStart(level+1);
 return {level,xp:total,into:total-from,need:to-from,toNext:to-total,pct:Math.round((total-from)/(to-from)*100),title:levelTitle(level)};
}
const TITLES=[[1,'Iniciante'],[3,'Curioso'],[5,'Explorador'],[8,'Viajante'],[12,'Conversador'],[16,'Desenrolado'],[20,'Fluente em treino'],[25,'Poliglota'],[32,'Lenda']];
export function levelTitle(level){let t=TITLES[0][1];for(const [from,name] of TITLES)if(level>=from)t=name;return t;}

// Combo: a partir do 3º acerto seguido, cada acerto vale 2 XP a mais.
export const COMBO_FROM=3,COMBO_XP=2;
export const comboBonus=combo=>combo>=COMBO_FROM?COMBO_XP:0;

// Baú: o valor varia (a surpresa é o que dá vontade de abrir o próximo), mas é fixo para cada sessão.
export function hash32(text){let h=2166136261;for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
export function chestFor(seed){
 const r=hash32(String(seed))%100;
 if(r<8)return {xp:30,kind:'raro',label:'Baú raro'};
 if(r<35)return {xp:15+(r%3)*5,kind:'bom',label:'Baú dourado'};
 return {xp:5+(r%3)*5,kind:'comum',label:'Baú'};
}

// Missões do dia: 3, sorteadas pela data (iguais o dia todo, diferentes amanhã), sempre alcançáveis numa sessão curta.
const POOL={
 lesson:{icon:'◈',label:'Conclua 1 lição',target:1,value:s=>s.filter(x=>x.mode==='lesson'&&x.total>0&&x.correct/x.total>=.7).length},
 review:{icon:'↻',label:'Faça 1 revisão ou treino',target:1,value:s=>s.filter(x=>x.mode&&x.mode!=='lesson').length},
 xp50:{icon:'✦',label:'Ganhe 50 XP',target:50,value:s=>sessionXP(s)},
 xp100:{icon:'✦',label:'Ganhe 100 XP',target:100,value:s=>sessionXP(s)},
 correct15:{icon:'✓',label:'Acerte 15 questões',target:15,value:s=>s.reduce((n,x)=>n+(Number(x.correct)||0),0)},
 correct25:{icon:'✓',label:'Acerte 25 questões',target:25,value:s=>s.reduce((n,x)=>n+(Number(x.correct)||0),0)},
 combo5:{icon:'⚡',label:'Faça um combo de 5 acertos',target:5,value:s=>Math.max(0,...s.map(x=>Number(x.combo)||0))},
 combo8:{icon:'⚡',label:'Faça um combo de 8 acertos',target:8,value:s=>Math.max(0,...s.map(x=>Number(x.combo)||0))},
 perfect:{icon:'★',label:'Termine uma atividade sem errar',target:1,value:s=>s.filter(x=>x.total>=5&&x.correct===x.total).length},
};
const SLOTS=[['lesson','review'],['xp50','xp100','correct15','correct25'],['combo5','combo8','perfect']];
export function missionIds(day){const h=hash32(day);return SLOTS.map((slot,i)=>slot[(h>>>(i*5))%slot.length]);}
export function dailyMissions(sessions,now=Date.now()){
 const day=isoDay(now),today=(sessions||[]).filter(x=>x&&isoDay(x.timestamp)===day);
 return missionIds(day).map(id=>{const m=POOL[id],value=Math.min(m.target,m.value(today));return {id,icon:m.icon,label:m.label,target:m.target,value,done:value>=m.target};});
}
export const missionsDone=list=>list.filter(m=>m.done).length;

// Dias de estudo das últimas semanas, de segunda a domingo, para o calendário da sequência.
export function studyCalendar(sessions,{weeks=5,now=Date.now()}={}){
 const studied=new Set((sessions||[]).filter(Boolean).map(x=>isoDay(x.timestamp))),today=new Date(now);today.setHours(12,0,0,0);
 const monday=new Date(today);monday.setDate(today.getDate()-((today.getDay()+6)%7)-7*(weeks-1));
 return Array.from({length:weeks},(_,w)=>Array.from({length:7},(_,d)=>{const x=new Date(monday);x.setDate(monday.getDate()+w*7+d);const key=isoDay(x);return {key,n:x.getDate(),studied:studied.has(key),today:key===isoDay(today),future:x>today};}));
}

// Resumo da semana (segunda a hoje) comparado com a semana anterior inteira.
export function weekSummary(sessions,now=Date.now()){
 const d=new Date(now);d.setHours(0,0,0,0);const start=new Date(d);start.setDate(d.getDate()-((d.getDay()+6)%7));const prev=new Date(start);prev.setDate(start.getDate()-7);
 const all=(sessions||[]).filter(Boolean),inRange=(a,b)=>all.filter(x=>x.timestamp>=a.getTime()&&x.timestamp<b.getTime());
 const now7=inRange(start,new Date(now+1)),last=inRange(prev,start);
 const days=new Set(now7.map(x=>isoDay(x.timestamp))).size,lessons=now7.filter(x=>x.mode==='lesson').length;
 return {xp:sessionXP(now7),lastXp:sessionXP(last),days,lessons,correct:now7.reduce((n,x)=>n+(Number(x.correct)||0),0)};
}

// Pequenos sons gerados na hora (sem arquivos), desligáveis em Ajustes.
let audio=null;
export function chime(kind='ok'){
 try{
  if(globalThis.localStorage?.getItem('uai-sound')==='0')return;
  const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)return;
  audio=audio||new AC();if(audio.state==='suspended')audio.resume?.();const t=audio.currentTime;
  const notes=kind==='combo'?[660,880,1175]:kind==='level'?[523,659,784,1047]:kind==='chest'?[784,988,1319]:[660,880];
  notes.forEach((f,i)=>{const o=audio.createOscillator(),g=audio.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t+i*.07);g.gain.linearRampToValueAtTime(.22,t+i*.07+.01);g.gain.exponentialRampToValueAtTime(.0001,t+i*.07+.22);o.connect(g).connect(audio.destination);o.start(t+i*.07);o.stop(t+i*.07+.25);});
 }catch{}
}

// O celular só deixa tocar som depois de um toque na tela: o primeiro toque prepara o áudio (em silêncio).
export function unlockAudio(){
 try{const AC=globalThis.AudioContext||globalThis.webkitAudioContext;if(!AC)return;audio=audio||new AC();if(audio.state==='suspended')audio.resume?.();
  const b=audio.createBuffer(1,1,22050),s=audio.createBufferSource();s.buffer=b;s.connect(audio.destination);s.start(0);}catch{}
}
// Confete em CSS: some sozinho; com "reduzir movimento" não aparece.
export function confetti(host=globalThis.document?.body){
 try{
  if(!host||globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)return;
  const box=document.createElement('div');box.className='confetti';box.setAttribute('aria-hidden','true');
  const colors=['#8b5cf6','#f59e0b','#10b981','#ec4899','#38bdf8','#facc15'];
  for(let i=0;i<42;i++){const p=document.createElement('i');p.style.left=(Math.random()*100)+'%';p.style.background=colors[i%colors.length];p.style.animationDelay=(Math.random()*.35)+'s';p.style.setProperty('--dx',(Math.random()*160-80)+'px');p.style.setProperty('--r',(Math.random()*720-360)+'deg');box.appendChild(p);}
  host.appendChild(box);setTimeout(()=>box.remove(),2600);
 }catch{}
}

// Cores do app que se desbloqueiam subindo de nível (só aparência, nada de vantagem).
export const ACCENTS=[{id:'roxo',name:'Roxo',level:1,color:'#9b82ff'},{id:'oceano',name:'Oceano',level:3,color:'#38bdf8'},{id:'floresta',name:'Floresta',level:5,color:'#34d399'},{id:'por-do-sol',name:'Pôr do sol',level:8,color:'#fb923c'},{id:'rosa',name:'Rosa',level:12,color:'#f472b6'},{id:'ouro',name:'Ouro',level:16,color:'#facc15'}];
export function accentFor(level,chosen){const a=ACCENTS.find(x=>x.id===chosen);return a&&a.level<=level?a.id:'roxo';}
export const newAccents=(before,after)=>ACCENTS.filter(a=>a.level>before&&a.level<=after);

// Medalhas das recompensas (valem para todos os idiomas). Saem só das sessões guardadas.
export function rewardMedals(sessions){
 const all=(sessions||[]).filter(Boolean),lv=playerLevel(sessionXP(all)).level,combo=Math.max(0,...all.map(x=>Number(x.combo)||0));
 const days=[...new Set(all.map(x=>isoDay(x.timestamp)))],fullDays=days.filter(d=>{const s=all.filter(x=>isoDay(x.timestamp)===d);return dailyMissions(s,new Date(d+'T12:00:00').getTime()).every(m=>m.done);}).length;
 return [
  {id:'nivel5',icon:'⭐',label:'Nível 5',earned:lv>=5},
  {id:'nivel10',icon:'🌠',label:'Nível 10',earned:lv>=10},
  {id:'combo10',icon:'⚡',label:'Combo de 10 acertos',earned:combo>=10},
  {id:'raro',icon:'💎',label:'Achou um baú raro',earned:all.some(x=>Number(x.chest)>=30)},
  {id:'missoes1',icon:'🎯',label:'Todas as missões de um dia',earned:fullDays>=1},
  {id:'missoes7',icon:'🏹',label:'Missões completas em 7 dias',earned:fullDays>=7},
 ];
}
export function newMedals(before,after){const had=new Set(rewardMedals(before).filter(m=>m.earned).map(m=>m.id));return rewardMedals(after).filter(m=>m.earned&&!had.has(m.id));}
