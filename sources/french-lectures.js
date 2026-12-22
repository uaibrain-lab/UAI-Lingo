// Leitura e diálogo dentro das lições de francês: textos originais em sources/fr-lectures-*.txt.
// Formato: @lição, texto (ou "Nome: fala"), e "? pergunta | certa | erradas => trecho que prova".
import {readFileSync} from 'node:fs';
export function parseLectures(raw){
 return raw.split(/^@/m).slice(1).map(block=>{const [id,...rest]=block.trim().split('\n'),body=rest.filter(l=>!l.startsWith('?')),questions=rest.filter(l=>l.startsWith('?')).map(l=>{const [left,proof]=l.slice(1).split(' => '),[prompt,answer,...wrong]=left.split(' | ').map(s=>s.trim());return {prompt,answer,wrong,proof:proof?.trim()};});
  const dialogue=body.length>1,turns=dialogue?body.map(l=>{const i=l.indexOf(': ');return {speaker:l.slice(0,i),text:l.slice(i+2)};}):null;return {id,dialogue,turns,passage:dialogue?null:body[0],questions};});
}
export const lectures=[1,2].flatMap(n=>parseLectures(readFileSync(new URL(`./fr-lectures-${n}.txt`,import.meta.url),'utf8')));
export function addLectures(units){const by=new Map(lectures.map(l=>[l.id,l]));
 for(const lesson of units.flatMap(u=>u.lessons)){const l=by.get(lesson.id);if(!l)continue;
  const nb=s=>s.replace(/ (?=[?!;:»])/g,'\u00a0').replace(/« /g,'«\u00a0');if(l.passage)l.passage=nb(l.passage);l.turns?.forEach(t=>{t.text=nb(t.text);});for(const q of l.questions){q.prompt=nb(q.prompt);q.answer=nb(q.answer);q.wrong=q.wrong.map(nb);q.proof=nb(q.proof);}
  lesson.exercises.push(...l.questions.map((q,i)=>({type:l.dialogue?'dialogue':'read',id:`${lesson.id}-lect${i+1}`,prompt:q.prompt,...(l.dialogue?{turns:l.turns}:{passage:l.passage}),choices:[q.answer,...q.wrong],answer:q.answer,tip:`O trecho que mostra isso: «\u00a0${q.proof}\u00a0»`})));}
}
