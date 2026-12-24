// Leitura e diálogo nas lições de inglês que ainda não tinham texto: sources/en-lectures.txt.
import {readFileSync} from 'node:fs';
import {parseLectures} from './french-lectures.js';
export const lectures=parseLectures(readFileSync(new URL('./en-lectures.txt',import.meta.url),'utf8'));
export function addEnglishLectures(units){const by=new Map(lectures.map(l=>[l.id,l]));
 for(const lesson of units.flatMap(u=>u.lessons)){const l=by.get(lesson.id);if(!l||lesson.exercises.some(q=>q.id.startsWith(lesson.id+'-lect')))continue;
  lesson.exercises.push(...l.questions.map((q,i)=>({type:l.dialogue?'dialogue':'read',id:`${lesson.id}-lect${i+1}`,prompt:q.prompt,...(l.dialogue?{turns:l.turns}:{passage:l.passage}),choices:[q.answer,...q.wrong],answer:q.answer,tip:`O trecho que mostra isso: “${q.proof}”`})));}
}
