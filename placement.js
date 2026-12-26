import {unitTestQuestions} from './learning.js';
import {diagnosticBank,diagnosticItems,QUICK_SKILLS,FULL_SKILLS} from './diagnostic-bank.js';
export const CEFR=['A1','A2','B1','B2','C1','C2'];

// Short diagnostic: pick three question banks near the learner's self-rated level.
// Use separated units to avoid presenting a test for every one of the 87 units.
// No assessment question is used to grant waivers or XP.
export function createPlacement(course,rating='A2',options={}){
 if(!course?.units?.length)return null;
 const available=CEFR.filter(id=>course.units.some(u=>u.level===id));
 if(!available.length)return null;
 const center=available.includes(rating)?available.indexOf(rating):0;
 const begin=Math.max(0,Math.min(center-1,available.length-3));
 const selected=available.slice(begin,begin+Math.min(3,available.length));
 // Cursos com banco próprio (inglês): estrutura, escuta e leitura em cada faixa, sem repetir a prática.
 // O modo completo cobre todos os níveis e acrescenta uso natural; a tentativa troca as variações.
 const bank=diagnosticBank(course.id);
 if(bank){
  const mode=options.mode==='full'?'full':'quick',attempt=Math.max(0,Number(options.attempt)||0);
  const levels=mode==='full'?available.filter(level=>bank[level]):selected.filter(level=>bank[level]);
  const skills=mode==='full'?FULL_SKILLS:QUICK_SKILLS;
  const questions=[];
  levels.forEach((level,i)=>skills.forEach((skill,k)=>{
   const item=diagnosticItems(course.id,level,skill,attempt+(mode==='full'?k:0));
   if(item)questions.push({...item,skill,assessmentLevel:level});
  }));
  if(questions.length)return {rating,mode,attempt,levels,questions,startIndex:Math.max(0,course.units.findIndex(u=>u.level===levels[0]))};
 }
 const questions=[];
 for(const level of selected){
  if(course.coverage==='immersion'){
   const bank=course.units.filter(u=>u.level===level).flatMap(u=>u.lessons.flatMap(l=>l.exercises.filter(q=>q.upstreamQuestionId).map(q=>({...q,lessonId:l.id,unitId:u.id}))));
   const used=new Set();
   for(const skill of ['grammar','vocabulary','reading']){
    const chosen=bank.find(q=>q.skill===skill&&!used.has(q.id))||bank.find(q=>!used.has(q.id));
    if(chosen){used.add(chosen.id);questions.push({...chosen,assessmentLevel:level});}
   }
   continue;
  }
  const units=course.units.filter(u=>u.level===level&&unitTestQuestions(u,'placement').length>0);
  if(!units.length)continue;
  const positions=[0,Math.floor((units.length-1)/2),units.length-1];
  const chosen=new Set();
  for(let i=0;i<3;i++){
   const source=units[positions[i] % units.length];
   const pool=unitTestQuestions(source,'placement').filter(q=>!chosen.has(q.id));
   const preferred=pool.find(q=>(i===0?q.type==='read':i===1?q.type==='dialogue':q.type==='type'||q.type==='listen'))||pool[0];
   if(!preferred)continue;
   chosen.add(preferred.id);
   questions.push({...preferred,assessmentLevel:level,unitId:source.id});
  }
 }
 return {rating,levels:selected,questions,startIndex:course.units.findIndex(u=>u.level===selected[0])};
}

export function gradePlacement(diagnostic,answers,course){
 const qs=diagnostic.questions;
 if(!qs.length||answers.length!==qs.length)throw Error('Diagnóstico incompleto.');
 const levels=diagnostic.levels.map(level=>({level,correct:0,total:0}));
 let correct=0;const skills=[];
 qs.forEach((q,i)=>{
  const ok=answers[i]?.questionId===q.id&&answers[i]?.correct===true;
  const row=levels.find(l=>l.level===q.assessmentLevel);if(row){row.total++;if(ok)row.correct++;}
  if(ok)correct++;
  if(q.skill){const s=skills.find(x=>x.skill===q.skill)||(skills.push({skill:q.skill,correct:0,total:0}),skills.at(-1));s.total++;if(ok)s.correct++;}
 });
 // Recommend the first band with insufficient evidence; if all three were passed,
 // begin the highest band that was sampled. Never mark previous units completed.
 let recommendedLevel=levels[0]?.level||'A1';
 for(const row of levels){recommendedLevel=row.level;if(row.total===0||row.correct/row.total<2/3)break;}
 const recommendedUnit=Math.max(0,course.units.findIndex(u=>u.level===recommendedLevel));
 return {correct,total:qs.length,percent:Math.round(100*correct/qs.length),levels,skills,recommendedLevel,recommendedUnit,mode:diagnostic.mode||'quick'};
}

// Unidades com `added:true` entraram depois no meio do curso: não podem deslocar o nivelamento salvo
// nem voltar a trancar o que o aluno já tinha alcançado.
export function recommendedUnitIndex(units,record){
 if(record?.choice!=='placement')return 0;
 let index=record.recommendedUnitId?units.findIndex(u=>u.id===record.recommendedUnitId):-1;
 if(index<0&&Number.isInteger(record.recommendedUnit)){const core=units.filter(u=>!u.added);index=units.indexOf(core[Math.max(0,Math.min(core.length-1,record.recommendedUnit))]);}
 return Math.max(0,index);
}
export function placementLessonAllowed(lessons,id,completed,units,recommendedUnit,waivers=[],courseId=null){
 const index=lessons.findIndex(l=>l.id===id);
 if(index<0)return false;
 const baseline=units?.[recommendedUnit]?.lessons?.[0]?.id;
 if(index===0||id===baseline||completed.has(id))return true;
 const added=new Set((units||[]).filter(u=>u.added).flatMap(u=>u.lessons.map(l=>l.id)));
 const opens=previous=>{if(!previous)return false;const unit=units?.find(u=>u.lessons?.some(l=>l.id===previous.id));return completed.has(previous.id)||Boolean(unit&&waivers.some(w=>w.courseId===courseId&&w.unitId===unit.id));};
 // Uma lição antiga também abre pela antiga anterior, pulando as unidades inseridas depois.
 return opens(lessons[index-1])||(!added.has(id)&&opens(lessons.slice(0,index).reverse().find(l=>!added.has(l.id))));
}
