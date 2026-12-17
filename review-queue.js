// Lapsos são histórico, não uma indicação permanente de vencimento.
export function reviewIsDue(review,now=Date.now()){
 return Boolean(review&&Number.isFinite(review.due)&&review.due<=now);
}
export function dueReviewItems(lessons,completed,reviews,courseId,now=Date.now()){
 return lessons.filter(l=>completed.has(l.id))
  .flatMap(l=>(l.exercises||[]).map(q=>({...q,lessonTitle:l.title,lessonId:l.id})))
  .filter(q=>reviewIsDue(reviews?.[courseId+':'+q.id],now))
  .sort((a,b)=>reviews[courseId+':'+a.id].due-reviews[courseId+':'+b.id].due);
}
