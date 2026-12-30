import {normalise} from './data.js';
export function matchesLesson(lesson,query){const term=normalise(query);return [lesson.title,lesson.description,lesson.goal].some(t=>normalise(t).includes(term));}
export function searchableUnits(units,term,level){
 const query=normalise(term);
 return units.filter(u=>query
  ? [u.title,u.subtitle,u.level].some(t=>normalise(t).includes(query)) || u.lessons.some(lesson=>matchesLesson(lesson,query))
  : (u.level||'A1')===level);
}
