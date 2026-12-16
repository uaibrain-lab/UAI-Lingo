/**
 * Progress snapshots must be stable while async IndexedDB writes are queued.
 * Imported courses are large and change only through marked authoring actions.
 * Reuse their private, immutable copy for progress-only writes, but always
 * clone sessions, settings and drafts to prevent races with later user actions.
 */
export function createProgressSnapshotter(){
 let previousRevision=null;
 let coursesSnapshot=[];
 return function snapshotProgress(state,courseRevision){
  if(previousRevision!==courseRevision){
   coursesSnapshot=structuredClone(state.customCourses||[]);
   previousRevision=courseRevision;
  }
  const progress=structuredClone({...state,customCourses:[]});
  return {...progress,customCourses:coursesSnapshot};
 };
}
