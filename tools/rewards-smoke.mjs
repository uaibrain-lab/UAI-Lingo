import assert from 'node:assert/strict';
import {accentFor,newAccents,ACCENTS,playerLevel,levelStart,chestFor,comboBonus,dailyMissions,missionIds,studyCalendar,weekSummary,levelTitle} from '../src/rewards.js';
// Nível: começa em 1, uma lição (~100 XP) leva ao 2, e a barra vai de 0 a 100%.
assert.equal(playerLevel(0).level,1);assert.equal(playerLevel(99).level,1);assert.equal(playerLevel(100).level,2);assert.equal(playerLevel(299).level,2);assert.equal(playerLevel(300).level,3);
for(let xp=0;xp<60000;xp+=37){const l=playerLevel(xp);assert.ok(xp>=levelStart(l.level)&&xp<levelStart(l.level+1),'faixa '+xp);assert.ok(l.pct>=0&&l.pct<=100);assert.equal(l.into+l.toNext,l.need);}
assert.equal(levelTitle(1),'Iniciante');assert.equal(levelTitle(5),'Explorador');assert.equal(levelTitle(40),'Lenda');
// Combo: só a partir do 3º acerto seguido.
assert.deepEqual([1,2,3,4,10].map(comboBonus),[0,0,2,2,2]);
// Baú: fixo para a mesma sessão, de 5 a 30 XP, com raros de vez em quando.
assert.deepEqual(chestFor('abc'),chestFor('abc'));
const kinds={comum:0,bom:0,raro:0};for(let i=0;i<2000;i++){const c=chestFor('s'+i);assert.ok(c.xp>=5&&c.xp<=30);kinds[c.kind]++;}
assert.ok(kinds.raro>60&&kinds.raro<260,JSON.stringify(kinds));assert.ok(kinds.comum>kinds.bom&&kinds.bom>kinds.raro);
// Missões: 3 por dia, as mesmas o dia todo, de três grupos diferentes, e mudam entre os dias.
const day=Date.UTC(2027,0,4,15);assert.equal(dailyMissions([],day).length,3);assert.deepEqual(missionIds('2027-01-04'),missionIds('2027-01-04'));
const seen=new Set();for(let d=1;d<=28;d++)seen.add(missionIds(`2027-02-${String(d).padStart(2,'0')}`).join());assert.ok(seen.size>5);
const t=day,ses=[{id:'a',timestamp:t,mode:'lesson',correct:7,total:7,xp:120,combo:7},{id:'b',timestamp:t,mode:'review',correct:20,total:22,xp:215,combo:9}];
const ms=dailyMissions(ses,day);assert.equal(ms.filter(m=>m.done).length,3,JSON.stringify(ms));
assert.equal(dailyMissions([{...ses[0],timestamp:t-86400000*2}],day).filter(m=>m.done).length,0);
// Calendário: 5 semanas de segunda a domingo, hoje marcado, dias estudados acesos.
const cal=studyCalendar(ses,{now:day});assert.equal(cal.length,5);assert.ok(cal.every(w=>w.length===7));assert.equal(cal.flat().filter(d=>d.today).length,1);assert.ok(cal.flat().find(d=>d.today).studied);
// Resumo da semana: só desta semana; a anterior serve de comparação.
const wk=weekSummary([...ses,{id:'c',timestamp:t-7*86400000,mode:'lesson',correct:5,total:5,xp:80}],day);assert.equal(wk.xp,120+200);// cada sessão conta no máximo 200 XPassert.equal(wk.days,1);assert.equal(wk.lessons,1);assert.equal(wk.lastXp,80);
// Cores: só valem a partir do nível delas; uma escolhida e ainda trancada volta ao roxo.
assert.equal(accentFor(1,'oceano'),'roxo');assert.equal(accentFor(3,'oceano'),'oceano');assert.equal(accentFor(20,'nada'),'roxo');assert.deepEqual(newAccents(2,5).map(a=>a.id),['oceano','floresta']);assert.ok(ACCENTS.every((a,i)=>!i||a.level>ACCENTS[i-1].level));
console.log('rewards ok');
{const {rewardMedals,newMedals}=await import('../src/rewards.js');
 const t=Date.UTC(2027,0,4,15),a={id:'a',timestamp:t,mode:'lesson',correct:7,total:7,xp:120,combo:7},b={id:'b',timestamp:t,mode:'review',correct:20,total:22,xp:215,combo:10,chest:30};
 assert.equal(rewardMedals([]).filter(m=>m.earned).length,0);
 assert.deepEqual(newMedals([a],[a,b]).map(m=>m.id).sort(),['combo10','missoes1','raro']);
 console.log('medals ok');}
