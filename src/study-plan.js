// Implementação autoral, determinística: não chama serviços nem atribui proficiência.
export const PLAN_LEVELS=['A1','A2','B1','B2','C1','C2'];
export const PLAN_WEEKS=[4,8,12,16];
export const PLAN_MINUTES=[15,25,35,45,60];
export const PLAN_DAYS=[3,5,7];
const WEEKDAYS={3:[1,3,5],5:[1,2,3,4,5],7:[0,1,2,3,4,5,6]};
// Alternativa opcional de três dias (ter, qui e sáb). Planos antigos, sem o campo, seguem seg, qua e sex.
export const ALT_WEEKDAYS=[2,4,6];
const altDays=plan=>plan.days===3&&Array.isArray(plan.weekdays)&&plan.weekdays.join()===ALT_WEEKDAYS.join();
const DAY=86400000;
function dateNumber(day){
 if(typeof day!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(day))return NaN;
 const stamp=Date.parse(day+'T00:00:00Z');
 return Number.isFinite(stamp)&&new Date(stamp).toISOString().slice(0,10)===day?stamp:NaN;
}
const dayString=n=>new Date(n).toISOString().slice(0,10);
const minutesPerLesson=8,reviewMinutes=5;
export function planLevels(course,startUnit){
 const index=course?.units?.findIndex(u=>u.id===startUnit)??-1;
 if(index<0)return [];
 return PLAN_LEVELS.filter(level=>course.units.slice(index).some(u=>u.level===level));
}
export function validatePlan(course,plan){
 if(!plan||plan.version!==1||!Number.isFinite(dateNumber(plan.startDate))||
  !PLAN_WEEKS.includes(plan.weeks)||!PLAN_MINUTES.includes(plan.minutes)||!PLAN_DAYS.includes(plan.days)||
  !planLevels(course,plan.startUnit).includes(plan.targetLevel))return null;
 return {version:1,startDate:plan.startDate,startUnit:plan.startUnit,targetLevel:plan.targetLevel,weeks:plan.weeks,minutes:plan.minutes,days:plan.days,...(altDays(plan)?{weekdays:[...ALT_WEEKDAYS]}:{})};
}
// Dias da semana do plano (0 = domingo ... 6 = sábado), para a sequência não quebrar nos dias de descanso.
export function planWeekdays(plan){return plan?[...(plan.weekdays||WEEKDAYS[plan.days]||[])]:null;}
export function readPlan(course,settings){
 const plans=settings?.studyPlans;
 if(!plans||typeof plans!=='object'||!Object.hasOwn(plans,course.id))return null;
 return validatePlan(course,plans[course.id]);
}
export function savePlan(course,settings,plan){
 const valid=validatePlan(course,plan);
 if(!valid)throw Error('Escolha uma meta, frequência e prazo válidos.');
 const old=settings?.studyPlans;
 const entries=old&&typeof old==='object'&&!Array.isArray(old)?Object.entries(old).filter(([id])=>/^[a-z0-9-]{1,70}$/.test(id)&&id!==course.id).slice(-39):[];
 return {...settings,studyPlans:Object.fromEntries([...entries,[course.id,valid]])};
}
export function buildStudyPlan(course,plan,{today,completed=new Set(),completedToday=new Set()}={}){
 plan=validatePlan(course,plan);
 const now=dateNumber(today);
 if(!plan||!Number.isFinite(now))throw Error('Plano ou data inválida.');
 const start=dateNumber(plan.startDate),end=start+(plan.weeks*7-1)*DAY;
 const startIndex=course.units.findIndex(u=>u.id===plan.startUnit);
 const targetIndex=PLAN_LEVELS.indexOf(plan.targetLevel);
 const scope=course.units.slice(startIndex).filter(u=>PLAN_LEVELS.indexOf(u.level)<=targetIndex)
  .flatMap(u=>u.lessons.map(l=>({id:l.id,title:l.title,unitTitle:u.title,level:u.level})));
 const pending=scope.filter(l=>!completed.has(l.id));
 const doneToday=scope.filter(l=>completed.has(l.id)&&completedToday.has(l.id)).length;
 const capacity=Math.floor((plan.minutes-reviewMinutes)/minutesPerLesson);
 const days=[];
 for(let t=Math.max(start,now);t<=end;t+=DAY){
  if(!(plan.weekdays||WEEKDAYS[plan.days]).includes(new Date(t).getUTCDay()))continue;
  const cap=Math.max(0,capacity-(t===now?doneToday:0));
  days.push({date:dayString(t),capacity:cap,lessons:[]});
 }
 // Distribuição proporcional às vagas restantes, sem perder nem duplicar IDs.
 let offset=0,remainingCapacity=days.reduce((sum,d)=>sum+d.capacity,0);
 for(const day of days){
  const count=remainingCapacity?Math.min(day.capacity,Math.ceil((pending.length-offset)*day.capacity/remainingCapacity)):0;
  day.lessons=pending.slice(offset,offset+count);
  offset+=day.lessons.length;
  remainingCapacity-=day.capacity;
 }
 return {deadline:dayString(end),total:scope.length,done:scope.length-pending.length,pending:pending.length,
  overflow:pending.length-offset,doneToday,capacity,days,expired:now>end,
  today:days.find(d=>d.date===today)??null};
}
