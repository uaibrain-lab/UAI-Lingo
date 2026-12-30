// Deterministic content build: preserve ALL historical IDs and question payloads.
// Run: node tools/build-course-packs.mjs [--check]
import {english} from '../src/data-source.js';
import {frenchCourse} from '../src/francais-a1.js';
import {starterCourses} from '../sources/starter-courses.js';
import {PT_COURSES,PT_TEXTS} from '../sources/pt-courses.js';
import {applyNatural} from '../sources/natural-speech.js';
import {NATURAL_ES_A1} from '../sources/natural-es-a1.js';
import {NATURAL_ES_A1_MORE} from '../sources/natural-es-a1-more.js';
import {NATURAL_ES_A2_MORE} from '../sources/natural-es-a2-more.js';
import {NATURAL_ES_B1_MORE} from '../sources/natural-es-b1-more.js';
import {NATURAL_ES_B2_MORE} from '../sources/natural-es-b2-more.js';
import {NATURAL_ES_C1_MORE} from '../sources/natural-es-c1-more.js';
import {NATURAL_ES_C2_MORE} from '../sources/natural-es-c2-more.js';
import {NATURAL_ES_A2} from '../sources/natural-es-a2.js';
import {NATURAL_ES_B1} from '../sources/natural-es-b1.js';
import {NATURAL_ES_B1_VOCAB} from '../sources/natural-es-b1-vocab.js';
import {NATURAL_ES_B2} from '../sources/natural-es-b2.js';
import {NATURAL_ES_B2_VOCAB} from '../sources/natural-es-b2-vocab.js';
import {NATURAL_ES_C1} from '../sources/natural-es-c1.js';
import {NATURAL_ES_C1_VOCAB} from '../sources/natural-es-c1-vocab.js';
import {NATURAL_ES_C2} from '../sources/natural-es-c2.js';
import {NATURAL_ES_C2_VOCAB} from '../sources/natural-es-c2-vocab.js';
import {NATURAL_ES_A1_VOCAB} from '../sources/natural-es-a1-vocab.js';
import {NATURAL_ES_A2_VOCAB} from '../sources/natural-es-a2-vocab.js';
import {NATURAL_ES_PHRASEBOOK} from '../sources/natural-es-phrasebook.js';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {gzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const dir=path.join(root,'content');
const levels=['A1','A2','B1','B2','C1','C2'];
const immersion=JSON.parse(execFileSync(process.env.PYTHON||(process.platform==='win32'?'python':'python3'),[path.join(root,'tools/build-immersion.py')],{encoding:'utf8',maxBuffer:128*1024*1024}));
// Espanhol, italiano e alemão: um curso só. As lições autorais em português abrem a trilha e o material
// importado segue até o C2, mantendo os IDs para não perder o progresso de ninguém.
const merged=starterCourses.map(own=>{const base=immersion.find(c=>c.locale===own.locale);if(!base)return own;
 return {...base,...own,coverage:'immersion',merged:true,level:'Iniciante ao avançado',
  description:`Primeiros passos em português e trilha do A1 ao C2 em ${own.language.toLowerCase()}.`,
  units:[...own.units.map(u=>({...u,level:u.level||'A1'})),...base.units].map((u,i)=>({...u,number:i+1}))};});
for(const c of merged)PT_COURSES.find(p=>p.courseId===c.id)?.apply(c.units);
// Fala natural do espanhol (Espanha): lições de gramática do A1 e do A2 (as autorais recebem a seção no source).
applyNatural(merged.find(c=>c.id==='es-pt-a1').units,Object.fromEntries(Object.entries({...NATURAL_ES_A1,...NATURAL_ES_A2,...NATURAL_ES_B1,...NATURAL_ES_B1_VOCAB,...NATURAL_ES_B2,...NATURAL_ES_B2_VOCAB,...NATURAL_ES_C1,...NATURAL_ES_C1_VOCAB,...NATURAL_ES_C2,...NATURAL_ES_C2_VOCAB,...NATURAL_ES_A1_VOCAB,...NATURAL_ES_A2_VOCAB,...NATURAL_ES_PHRASEBOOK}).filter(([id])=>!id.startsWith('es-'))),{listen:'text',order:true,dictation:'all'});
// Mais duas falas por lição do espanhol (só ler e ouvir), também nas lições autorais do início.
{const es=merged.find(c=>c.id==='es-pt-a1');for(const l of es.units.flatMap(u=>u.lessons)){const more={...NATURAL_ES_A1_MORE,...NATURAL_ES_A2_MORE,...NATURAL_ES_B1_MORE,...NATURAL_ES_B2_MORE,...NATURAL_ES_C1_MORE,...NATURAL_ES_C2_MORE}[l.id];if(more&&l.natural)l.natural={...l.natural,more:more.map(x=>({...x}))};}}
const models=[english,frenchCourse,...merged,...immersion.filter(c=>!starterCourses.some(s=>s.locale===c.locale))];
for(const c of models)PT_TEXTS.find(p=>p.courseId===c.id)?.applyTexts(c.units);
const manifest={schemaVersion:1,courses:{},packs:{}};
const out=new Map();
const encode=(obj)=>JSON.stringify(obj)+'\n';
for (const course of models){
 const {units,...head}=course;
 const outline=units.map(u=>({id:u.id,number:u.number,title:u.title,subtitle:course.coverage==='immersion'?u.subtitle.slice(0,180):u.subtitle,color:u.color,icon:u.icon,level:u.level,...(u.added?{added:true}:{}),lessons:u.lessons.map(l=>course.coverage==='immersion'?{id:l.id,title:l.title,exercises:[]}:{id:l.id,title:l.title,description:l.description,goal:l.goal,exercises:[]})}));
 // O índice dos cursos de imersão é baixado só quando o curso é aberto.
 if(course.coverage==='immersion'){const file=`content/outline-${course.id}.json`,text=encode({schemaVersion:1,courseId:course.id,units:outline});out.set(file,text);manifest.courses[course.id]={...head,units:[],lessonCount:outline.reduce((n,u)=>n+u.lessons.length,0),outline:{file,sha256:crypto.createHash('sha256').update(text).digest('hex')}};}
 else manifest.courses[course.id]={...head,units:outline};
 for (const level of levels){
  const subset=units.filter(u=>u.level===level);
  if(!subset.length)continue;
  const key=`${course.id}:${level}`;
  const compressed=course.coverage==='immersion';
  const file=`content/${course.id}-${level.toLowerCase()}.json${compressed?'.gz':''}`;
  const raw=encode({schemaVersion:1,courseId:course.id,level,units:subset});
  const body=compressed?gzipSync(raw,{level:9,mtime:0}):raw;
  manifest.packs[key]={file,units:subset.length,lessons:subset.reduce((s,u)=>s+u.lessons.length,0),exercises:subset.reduce((s,u)=>s+u.lessons.reduce((n,l)=>n+l.exercises.length,0),0),bytes:Buffer.byteLength(body),...(compressed?{encoding:'gzip',uncompressedBytes:Buffer.byteLength(raw)}:{}),sha256:crypto.createHash('sha256').update(body).digest('hex')};
  out.set(file,body);
 }
}
// Traduções em português do espanhol: acompanham o nível e são baixadas sob demanda.
for(const level of levels)for(const p of PT_COURSES)out.set(`content/pt/${p.courseId}-${level.toLowerCase()}.json`,encode(p.ptPack(level,merged.find(c=>c.id===p.courseId).units.filter(u=>u.level===level))));
// Imersão: só significados do vocabulário e das frases, nos níveis declarados em packLevels.
for(const p of PT_TEXTS)for(const level of p.packLevels)out.set(`content/pt/${p.courseId}-${level.toLowerCase()}.json`,encode(p.ptPack(level,models.find(c=>c.id===p.courseId).units.filter(u=>u.level===level))));
out.set('src/course-manifest.js',`// Generated by tools/build-course-packs.mjs; DO NOT EDIT.\nexport const courseManifest=${JSON.stringify(manifest)};\n`);
let changed=0;
for(const [file,text] of out){
 const target=path.join(root,file);
 if(!fs.existsSync(target)||!fs.readFileSync(target).equals(Buffer.isBuffer(text)?text:Buffer.from(text))){
  if(process.argv.includes('--check')){console.error('OUT OF DATE:',file);changed++;}
  else{fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,text);changed++;}
 }
}
if(process.argv.includes('--check')&&changed)process.exit(1);
console.log(`${process.argv.includes('--check')?'Verified':'Generated'} ${out.size} deterministic artifacts (${Object.keys(manifest.packs).length} level packs); ${changed} changes.`);
