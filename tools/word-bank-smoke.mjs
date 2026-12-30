import assert from 'node:assert/strict';
import fs from 'node:fs';
import {collectWords,buildDeck,wordStatus,studyReminder,cardKey,dueWords} from '../src/word-bank.js';
const L=[{id:'a',title:'A',sourceRef:{kind:'vocabulary'},ex:[{source:'水',definition:'飲む',usage:'水を飲む'},{source:'水',definition:'x'},{source:'火',definition:'熱い'}]},{id:'b',sourceRef:{kind:'grammar'},ex:[{source:'x y',target:'z'}]},{id:'c',sourceRef:{kind:'vocabulary'},ex:[{source:'木',definition:'w'}]}];
const o={courseId:'k',immersion:true,guide:l=>({examples:l.ex}),translate:t=>({'水':'água'})[t]||null};
const w=collectWords(L,new Set(['a','b']),o);assert.deepEqual(w.map(x=>[x.source,x.meaning,x.native]),[['水','água',true],['火','熱い',false]]);
assert.equal(collectWords(L,new Set(),o).length,0);
const now=1e12,r={[w[0].key]:{due:now-1,interval:3,repetitions:2,lastCorrect:true}};
assert.equal(wordStatus(undefined,now),'nova');assert.equal(wordStatus(r[w[0].key],now),'revisar');assert.equal(wordStatus({due:now+9,interval:30,lastCorrect:true},now),'firme');assert.equal(wordStatus({due:now+9,interval:0,lastCorrect:false},now),'dificil');
assert.deepEqual(buildDeck(w,r,now).map(c=>c.source),['水','火']);assert.equal(dueWords(w,r,now),1);
const many=Array.from({length:40},(_,i)=>({key:`k:${i}`,source:`s${i}`,native:true}));assert.equal(buildDeck(many,{},now).length,8,'no máximo 8 novas');assert.equal(buildDeck(many,Object.fromEntries(many.map(m=>[m.key,{due:0,repetitions:3}])),now).length,15);
assert.ok(cardKey('fl-ja-jp','水').length<60);
const ics=studyReminder({title:'Estudar; francês, já',time:'19:30',days:['MO','WE','X'],url:'https://a.b/',now:new Date(2026,11,22,20,0)});// terça
assert.match(ics,/DTSTART:20261223T193000\r\n/);assert.match(ics,/BYDAY=MO,WE\r\n/);assert.match(ics,/SUMMARY:Estudar\\; francês\\, já/);assert.match(ics,/BEGIN:VALARM/);
assert.equal(studyReminder({title:'x',time:'25:00',days:['MO']}),null);assert.equal(studyReminder({title:'x',time:'10:00',days:[]}),null);
assert.match(fs.readFileSync(new URL('../sw.js',import.meta.url),'utf8'),/word-bank\.js/);
console.log('word-bank-smoke ok');
