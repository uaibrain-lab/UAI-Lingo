import assert from 'node:assert/strict';
import fs from 'node:fs';
import {NATURAL_EN_A2} from '../sources/natural-en-a2.js';
import {NATURAL_EN_A1} from '../sources/natural-en-a1.js';
import {NATURAL_EN_B1} from '../sources/natural-en-b1.js';
import {NATURAL_FR_A1} from '../sources/natural-fr-a1.js';
import {NATURAL_FR_A2B1} from '../sources/natural-fr-a2b1.js';
import {REGISTERS} from '../sources/natural-speech.js';

const pack=f=>JSON.parse(fs.readFileSync(new URL(`../content/${f}`,import.meta.url),'utf8'));
const check=(file,map,expectLessons)=>{
 const units=pack(file).units,lessons=units.flatMap(u=>u.lessons);
 assert.equal(lessons.length,expectLessons,`${file}: número de lições inalterado`);
 assert.deepEqual(Object.keys(map).sort(),lessons.map(l=>l.id).sort(),`${file}: todas as lições têm fala natural`);
 const ids=new Set();
 for(const l of lessons){
  const n=l.natural;assert.ok(n&&n.intro.length>40&&n.lines.length===4,`${l.id}: nota e quatro falas`);
  for(const x of n.lines){assert.ok(x.source&&x.target&&x.note,`${l.id}: fala completa`);assert.ok(REGISTERS.includes(x.register),`${l.id}: registro válido`);}
  assert.ok(new Set(n.lines.map(x=>x.target)).size===4,`${l.id}: traduções distintas para a escuta`);
  const nat=l.exercises.filter(e=>e.natural);assert.deepEqual(nat.map(e=>e.id),[1,2,3].map(i=>`${l.id}-nat${i}`));
  const [choice,listen,speak]=nat;
  assert.equal(choice.type,'choice');assert.equal(new Set(choice.choices).size,4);assert.ok(choice.choices.includes(choice.answer));
  assert.equal(listen.type,'listen');assert.ok(listen.choices.includes(listen.answer));assert.equal(listen.speech,n.lines[1].source);
  assert.equal(speak.type,'speak');assert.equal(speak.answer,n.lines[0].source);
  // Exercícios antigos continuam na frente e com os mesmos IDs.
  assert.equal(l.exercises.slice(-3).every(e=>e.natural),true);
  for(const e of l.exercises){assert.ok(!ids.has(e.id),e.id);ids.add(e.id);}
 }
 return units;
};
const en=check('en-pt-a1-a2.json',NATURAL_EN_A2,36);
const fr=check('fr-pt-a1-a1.json',NATURAL_FR_A1,45);
check('en-pt-a1-a1.json',NATURAL_EN_A1,44);
const frA2=Object.fromEntries(Object.entries(NATURAL_FR_A2B1).filter(([k])=>k.startsWith('a2-'))),frB1=Object.fromEntries(Object.entries(NATURAL_FR_A2B1).filter(([k])=>k.startsWith('b1-')));
check('fr-pt-a1-a2.json',frA2,36);check('fr-pt-a1-b1.json',frB1,30);check('en-pt-a1-b1.json',NATURAL_EN_B1,28);
// Títulos e ordem usados pela agenda de estudos não mudam.
assert.deepEqual(en[0].lessons.map(l=>l.title),['Era ou estava','Passado com -ed','Passado irregular']);
assert.equal(en[0].title,'Histórias no passado');assert.equal(en[2].title,'Escolhas e comparações');
assert.deepEqual(fr[0].lessons.map(l=>l.title),['Bonjour !','Je m’appelle…','Les nombres']);
assert.deepEqual(fr.map(u=>u.id),Array.from({length:15},(_,i)=>`a1-u${i+1}`));
const app=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
assert.match(app,/COMO OS NATIVOS FALAM/);assert.match(app,/naturalSpeechCard\(ls\)/);
console.log('PASS: fala natural em 108 lições de inglês (A1, A2 e B1) e 111 de francês (A1, A2 e B1), com 657 exercícios novos e títulos preservados.');
