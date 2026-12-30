let frenchAlternatePaths={},frenchTurn=(d,i)=>d.turns[i],frenchPathOf=()=>'classic',frenchPathKey=()=>'',frenchDialogues=[],frenchWritings=[],frenchLevels=[],frenchDialogue=()=>null,frenchWriting=()=>null,frenchAtelierKey=()=>'',frenchCleanText=v=>v,frenchChecks=()=>[false,false,false],frenchPortfolioMarkdown=()=>'';
let advancedReadings=[],getAdvancedReading=()=>null,gradeAdvancedReading=()=>null;
let getContrast=()=>null,gradeContrast=()=>null,synthesisGuidance=()=>null;
let writingTasks=[],writingLevels=[],getWritingTask=()=>null,writingKey=()=>'',sanitizeWritingText=v=>v,wordTotal=()=>0,writingSignals=()=>({}),getWritingChecks=()=>[];
let analyzeComposition=()=>({observations:[],longSentences:[],recurring:[],signals:{}}),compareCompositions=()=>({});
import {writingRubric,readChecklist,wordCount} from './writing-rubrics.js';
import {grammarRecommendations,grammarRecommendationStatus} from './francais-grammaire-parcours.js';
import {cultureSummaryForLesson} from './francais-culture-parcours.js';
import {englishGrammarForLesson,englishGrammarStatus,englishCultureForLesson} from './english-parcours.js';
import {spanishGrammarForLesson,spanishGrammarStatus,spanishCultureForLesson} from './spanish-parcours.js';
import {frenchSoundsForLesson} from './francais-sons-parcours.js';
import {englishSoundsForLesson} from './english-sons-parcours.js';
import {spanishSoundsForLesson} from './spanish-sons-parcours.js';
const lessonSounds=id=>course().id==='fr-pt-a1'?frenchSoundsForLesson(id):hasEnglishExtras()?englishSoundsForLesson(id):hasSpanishGrammar()?spanishSoundsForLesson(id):[];
const lessonSoundAnswered=id=>state.writing?.[course().id==='fr-pt-a1'?`francais38:fr-pt-a1:sound:${id}:answer`:hasSpanishGrammar()?`essons1:es-pt-a1:${id}:answer`:`ensons1:en-pt-a1:${id}:answer`]!==undefined;
let bilansFor='',frenchBilans=[],getFrenchBilan=()=>null,frenchBilanKey=()=>'',gradeFrenchBilan=()=>null,frenchBilanHistory=()=>[],frenchBilanProgress=()=>null,frenchBilanPortfolio=()=>'',frenchCountWords=()=>0;
import {resolveStudyShortcut,shortcutLegend} from './keyboard-navigation.js';
let conversations=[],conversationLevels=[],findConversation=()=>null,cleanConversation=()=>'',reflection=()=>'';
let alternatePaths={},RUBRICS={},getConversationTurn=()=>null,getSelfReview=()=>[];
let oralObservations=()=>null,oralComparison=()=>null,oralRetryKey=()=>'';
let openSpeakingChallenges=[],getOpenChallenge=()=>null,openChallengeKey=()=>'',cleanOpenChecks=()=>[false,false,false];
let archiveEntries=[],archiveById=()=>null,gradeArchiveQuestions=()=>null,ARCHIVE_TYPES={};
// grammarFor: de qual curso são as oficinas de gramática carregadas (inglês e francês usam as mesmas variáveis).
let grammarFor='',grammarModules=[],GRAMMAR_LEVELS=[],grammarById=()=>null,grammarKey=()=>'',gradeGrammar=()=>null;
// cultureFor: de qual curso são as oficinas de léxico e cultura carregadas (inglês e francês).
let cultureFor='',frenchCultureModules=[],cultureById=()=>null,cultureKey=()=>'',gradeCulture=()=>null,cultureAttempt=()=>null;
let frenchListening=[],frenchSounds=[],frenchListeningById=()=>null,frenchSoundById=()=>null,frenchStudyKey=()=>'',frenchListeningPortfolioMarkdown=()=>'';
let levelMilestones=[],getMilestone=()=>null,gradeMilestone=()=>null,milestoneKey=()=>'',milestoneProgress=()=>null,milestoneCountWords=()=>0,milestoneHistory=()=>[],milestonePortfolioMarkdown=()=>'';
import {competencyStats} from './skills.js';
import {PLAN_WEEKS,PLAN_MINUTES,PLAN_DAYS,planLevels,readPlan,savePlan,buildStudyPlan,planWeekdays} from './study-plan.js';
import {dueReviewItems} from './review-queue.js';
import {assessmentReviewPlan} from './assessment-feedback.js';
import {matchesLesson,searchableUnits} from './lesson-search.js';
let mediaForLang,filterMediaForLang,courseLang,mediaPlayback,MEDIA_KINDS;
import {courseManifest,sampleCourses,allLessons,isCorrectForLocale,normalise,validateCourse,ensureBuiltInLevel as loadLevelPack,ensureAllBuiltInLevels as loadAllLevelPacks,isBuiltInLevelLoaded,needsOutline,nearMiss} from './data.js';
import {THEME_COURSES,themeWords,themeProgress,spokenForm,collectWords,wordStatus,STATUS_LABEL,buildDeck,dueWords,studyReminder} from './word-bank.js';
import {reading as ptReading,PT_PACKS,EN_PACKS,isEnglishHelp,helpLevels,hasPt,isPtLoaded,ensurePt,translation,markdown,block as ptBlock,toolbar as ptToolbar,examplesHTML,promptText,tipText,support as ptSupport} from './theory-pt.js';
import {markCoursesDirty,getCourseRevision,prepareSave,blank,load,save,sanitizeState,recordReview,streak,streakInfo,bestStreak,completedMap,sessionXP,todayXP,isoDay,mergeProgress} from './store.js';
import {voiceStatus,onSpeechSilent,speak,speakConversation,canRecognize,startRecognition,stopRecognition,startRecording,stopRecording,cleanupSpeech} from './speech.js';
import {isRenderableCourse} from './course-validate.js';
import {configured,currentUser,login,loginEmail,registerEmail,resetEmailPassword,logout,deleteAccount,pullAndMerge,push,resume,cloudPayload} from './firebase-sync.js';
import {accountGuard,hasLocalProgress,validateRestoreOwnership} from './account-sync-model.js';
import {tutorMaterial,COURSE_ACTIONS} from './tutor-course.js';
import {createTutor,TUTOR_MODES,canUseTutor} from './tutor.js';
import {createAutoSyncScheduler,syncMetadata,setSyncMetadata,mergeSyncResponse} from './auto-sync.js';
import {lessonGuide,unitTestQuestions,scoreUnitTest,displayChoices} from './learning.js';
import {detectiveQuestions} from './error-detective.js';
import {createPlacement,gradePlacement,placementLessonAllowed,recommendedUnitIndex} from './placement.js';
import {diagnosticBank,diagnosticItemById,skillLabel} from './diagnostic-bank.js';
import {levelCatalog} from './curriculum.js';
import {curatedVideos,levels,parseYouTubeId,normalizeVideo,embedUrl,watchUrl} from './youtube-library.js';
import {getListeningGuide,noteKey,sanitizeListeningNote} from './listening-guides.js';
import {readArchiveAttempts,archiveAttempt,appendArchiveAttempt,archiveMissedIndices,archiveReflectionMarkdown,ARCHIVE_RUBRIC,ARCHIVE_RUBRIC_STAGES,readArchiveRubric,updateArchiveRubric,archiveRubricNextSteps,readArchiveReListen,scheduleArchiveReListen,isArchiveReListenDue,archiveReListenLabel} from './listening-review.js';
import {curatedSongs,gradeMediaQuiz} from './music-library.js';
import {examFor} from './simulado-exams.js';
import {isReleased} from './course-release.js';
let state=blank(),page='inicio',run=null,toastTimeout=null,saveQueue=Promise.resolve(),recordingUrl=null;
let studioStep='home',studioCourseId=null,studioLessonId=null,editorDraft=null;
let theoryLessonId=null,theoryStep=0,theoryStepLesson=null,exam=null,placementPicker=false,placementSelf='A2',placementMode='quick';
let visibleLevel=null,learnQuery='';
let videoLevel='todos',activeVideoId=null,videoActivated=false;
let activeSourceMediaId=null,sourceKind='todos',sourceLevel='todos';
function resetSourceSelection(){activeSourceMediaId=null;sourceKind='todos';sourceLevel='todos';}
let songLevel='todos',activeSongId=null,songActivated=false,mediaResult=null;
let writingLevel='todos',writingTaskId=null,activeReadingId=null,readingAnswers=[],contrastAnswers=[];
let frDialogueId=null,frTurn=0,frLevel='todos',frWritingId=null,frWritingLevel='todos';
let speakingLevel='todos',speakingId=null,speakingStep=0,speakingReveal=false,speakingNotice='',speakingRecording=false;
// challengesFor: de qual curso são os desafios abertos carregados (inglês ou francês).
let speakingChallengeId=null,speakingChallengeVariant=0,challengesFor='';
let activeMilestoneLevel=null,milestoneAnswers=Array(7).fill(null);
let activeFrenchBilanLevel=null,frenchBilanAnswers=Array(7).fill(null);
let grammarId=null,grammarLevel='todos',grammarOnlyMistakes=false,grammarSelections={},grammarReturnLessonId=null;
let cultureId=null,cultureLevel='todos',cultureKind='todos',cultureSelections={},cultureReturnLessonId=null;
let enSounds=[],enSoundById=()=>null,enSoundKey=()=>'',esSounds=[],esSoundById=()=>null,esSoundKey=()=>'',enSoundId=null,enSoundChoice=null;
// Oficinas de sons do inglês e do espanhol: mesma interface, listas separadas por curso.
const soundLab=()=>hasSpanishGrammar()?{list:esSounds,byId:esSoundById,key:esSoundKey,voice:'es-ES',lang:'es',name:'espanhol'}:{list:enSounds,byId:enSoundById,key:enSoundKey,voice:'en-US',lang:'en',name:'inglês'};
let soundReturnLessonId=null;
let frListeningId=null,frSoundId=null,frSoundChoice=null,frMediaFilter='todos',frLibraryLevel='todos';
let archiveKind='todos',archiveLevel='todos',archiveRegion='todos',archiveMode='todos',archiveDueOnly=false,activeArchiveId=null,archiveAnswers=[],archiveReviewIndices=null;
const $=s=>document.querySelector(s);
// Rolagem suave só para quem não pediu menos movimento no aparelho.
const smooth=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?'auto':'smooth';
// Nome do idioma no meio da frase, como se escreve em português ("seu inglês").
const langWord=()=>String(course()?.language||'').toLocaleLowerCase('pt-BR');
const plural=(n,one,many)=>`${n} ${Number(n)===1?one:many}`;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const attributes=x=>esc(x).replace(/`/g,'&#96;');
const icons={home:'⌂',learn:'◈',practice:'◎',courses:'▦',stats:'▤',studio:'✦',settings:'⚙',sound:'♫',mic:'🎙',check:'✓',star:'✧',back:'←',forward:'→'};
const routes=['inicio','plano','aprender','tutor','conversar','escrever','gramatica','cultura','videos','musicas','acervo','fontes','caracteres','palavras','tcf','simulado','escuta','fala','praticar','cursos','progresso','estudio','ajustes'];
// Load optional English workshops when first opened, not during every course boot.
// Offline-first PWA precaches the module files, so first offline navigation works.
const optionalLoaded=new Set();
const optionalPending=new Map();
const optionalKey=pageName=>['conversar','escrever','praticar','acervo','cultura','caracteres','escuta','fala','gramatica','simulado'].includes(pageName)?course().id+':'+pageName:pageName;
// A tradução é um complemento: se faltar (ex.: offline na primeira vez), a lição original continua abrindo.
async function withPt(id,level,target){if(hasPt(id,level)&&!isPtLoaded(id,level)){try{await ensurePt(id,level,target);}catch(e){console.warn('Tradução:',e.message);}}return target;}
async function ensureBuiltInLevel(id,level){return withPt(id,level,await loadLevelPack(id,level));}
async function ensureAllBuiltInLevels(id){const target=await loadAllLevelPacks(id);for(const level of helpLevels(id))await withPt(id,level,target);return target;}
function theoryMode(){const m=lsGet('uai-theory-mode');return ['pt','both','orig'].includes(m)?m:'pt';}
const T=text=>theoryMode()==='orig'?text:(translation(course().id,text)||text);
async function loadOptional(pageName){
 const key=optionalKey(pageName);
 if(pageName==='gramatica'&&grammarFor!==course().id)optionalLoaded.delete(key);
 if(pageName==='cultura'&&cultureFor!==course().id)optionalLoaded.delete(key);
 if(pageName==='praticar'&&(course().id==='fr-pt-a1'||hasSpanishGrammar())&&bilansFor!==course().id)optionalLoaded.delete(key);
 if(pageName==='conversar'&&(hasFrenchAteliers()||hasEnglishExtras()||hasSpanishGrammar())&&challengesFor!==course().id)optionalLoaded.delete(key);
 if(pageName==='simulado'&&simFor!==course().id)optionalLoaded.delete(key);
 if(optionalLoaded.has(key))return;
 if(!optionalPending.has(key)){
  let job;
  if(course().id==='fr-pt-a1'&&['escrever','conversar'].includes(pageName))job=Promise.all([import('./francais-ateliers.js'),...(pageName==='conversar'?[import('./oral-rehearsal.js'),import('./francais-defis.js')]:[])]).then(([m,r,ch])=>{({frenchDialogues,frenchWritings,frenchLevels,frenchDialogue,frenchWriting,frenchAtelierKey,frenchCleanText,frenchChecks,frenchPortfolioMarkdown}=m);if(m.frenchTurn)({frenchAlternatePaths,frenchTurn,frenchPathOf,frenchPathKey}=m);if(r&&ch){({oralObservations,oralComparison,oralRetryKey}=r);({openSpeakingChallenges,getOpenChallenge,openChallengeKey,cleanOpenChecks}=ch);challengesFor='fr-pt-a1';}});
  else if(pageName==='fontes')job=import('./open-media-catalog.js').then(m=>{({mediaForLang,filterMediaForLang,courseLang,mediaPlayback,MEDIA_KINDS}=m);});
  else if((pageName==='conversar'||pageName==='escrever')&&hasOficinas())job=Promise.all([import('./oficinas.js'),...(pageName==='conversar'&&hasSpanishGrammar()?[import('./oral-rehearsal.js'),import('./spanish-defis.js')]:[])]).then(async([m,r,ch])=>{await m.init(officeHost);office=m;if(r&&ch){({oralObservations,oralComparison,oralRetryKey}=r);({openSpeakingChallenges,getOpenChallenge,openChallengeKey,cleanOpenChecks}=ch);challengesFor='es-pt-a1';}});
  else if(pageName==='escuta')job=import('./escuta-real.js').then(async m=>{await m.init(realHost);real=m;});
  else if(pageName==='fala')job=import('./fala.js').then(async m=>{await m.init(falaHost);fala=m;});
  else if(pageName==='tcf')job=import('./tcf.js').then(async m=>{await m.init(tcfHost);tcf=m;});
  else if(pageName==='simulado')job=import('./simulado.js').then(async m=>{await m.init(simHost,course().id);sim=m;simFor=course().id;});
  else if(pageName==='caracteres')job=import('./character-lab.js').then(async m=>{await m.ensureLoaded(m.characterLang(course().locale));charLab=m;});
  else if(pageName==='escrever')job=Promise.all([import('./writing-lab.js'),import('./writing-feedback.js')]).then(([m,f])=>{
   ({writingTasks,writingLevels,getWritingTask,writingKey,sanitizeWritingText,wordTotal,writingSignals,getWritingChecks}=m);
   ({analyzeComposition,compareCompositions}=f);
  });
  else if(pageName==='conversar')job=Promise.all([import('./conversation-practice.js'),import('./conversation-branches.js'),import('./oral-rehearsal.js'),import('./speaking-challenges.js')]).then(([a,b,r,ch])=>{
   ({conversations,conversationLevels,findConversation,cleanConversation,reflection}=a);
   ({alternatePaths,RUBRICS,getConversationTurn,getSelfReview}=b);
   ({oralObservations,oralComparison,oralRetryKey}=r);
   ({openSpeakingChallenges,getOpenChallenge,openChallengeKey,cleanOpenChecks}=ch);challengesFor=course().id;
  });
  else if(pageName==='gramatica'&&course().id==='fr-pt-a1')job=import('./francais-grammaire.js').then(m=>{({grammarModules,GRAMMAR_LEVELS,grammarById,grammarKey,gradeGrammar}=m);grammarFor='fr-pt-a1';});
  else if(pageName==='gramatica'&&hasSpanishGrammar())job=import('./spanish-grammar.js').then(m=>{({grammarModules,GRAMMAR_LEVELS,grammarById,grammarKey,gradeGrammar}=m);grammarFor='es-pt-a1';});
  else if(pageName==='gramatica'&&hasEnglishExtras())job=import('./english-grammar.js').then(m=>{({grammarModules,GRAMMAR_LEVELS,grammarById,grammarKey,gradeGrammar}=m);grammarFor=course().id;});
  else if(pageName==='cultura'&&course().id==='fr-pt-a1')job=import('./francais-lexique-culture.js').then(m=>{({frenchCultureModules,cultureById,cultureKey,gradeCulture,cultureAttempt}=m);cultureFor='fr-pt-a1';});
  else if(pageName==='cultura'&&hasSpanishGrammar())job=import('./spanish-culture.js').then(m=>{({frenchCultureModules,cultureById,cultureKey,gradeCulture,cultureAttempt}=m);cultureFor='es-pt-a1';});
  else if(pageName==='cultura'&&hasEnglishExtras())job=import('./english-culture.js').then(m=>{({frenchCultureModules,cultureById,cultureKey,gradeCulture,cultureAttempt}=m);cultureFor=course().id;});
  else if(pageName==='acervo'&&course().id==='fr-pt-a1')job=import('./francais-escuta.js').then(m=>{({frenchListening,frenchSounds,frenchListeningById,frenchSoundById,frenchStudyKey,frenchListeningPortfolioMarkdown}=m);});
  else if(pageName==='acervo'&&hasSpanishGrammar())job=import('./spanish-sons.js').then(m=>{esSounds=m.spanishSounds;esSoundById=m.spanishSoundById;esSoundKey=m.spanishSoundKey;});
  else if(pageName==='acervo')job=Promise.all([import('./public-domain-library.js'),import('./english-sons.js')]).then(([m,sn])=>{archiveEntries=m.openArchive;archiveById=m.archiveById;gradeArchiveQuestions=m.gradeArchiveQuestions;ARCHIVE_TYPES=m.ARCHIVE_TYPES;enSounds=sn.englishSounds;enSoundById=sn.englishSoundById;enSoundKey=sn.englishSoundKey;});
  else if(pageName==='praticar'&&(course().id==='fr-pt-a1'||hasSpanishGrammar()))job=(hasSpanishGrammar()?import('./spanish-bilans.js'):import('./francais-bilans.js')).then(async m=>{
   const owner=course().id;
   ({getFrenchBilan,frenchBilanKey,gradeFrenchBilan,frenchBilanHistory,frenchBilanProgress,frenchBilanPortfolio,frenchCountWords}=m);
   frenchBilans=await m.loadFrenchBilans();bilansFor=owner;
  });
  else if(pageName==='praticar')job=Promise.all([import('./advanced-readings.js'),import('./contrast-readings.js'),import('./level-milestones.js')]).then(async ([m,c,finish])=>{
   ({advancedReadings,getAdvancedReading,gradeAdvancedReading}=m);
   ({getContrast,gradeContrast,synthesisGuidance}=c);
   try{levelMilestones=await finish.loadMilestones();}catch(e){console.warn('Projetos finais indisponíveis; demais exercícios permanecem acessíveis.',e);levelMilestones=[];}
   ({getMilestone,gradeMilestone,milestoneKey,milestoneProgress,countWords:milestoneCountWords,milestoneHistory,milestonePortfolioMarkdown}=finish);
  });
  else return;
  optionalPending.set(key,job.then(()=>{optionalLoaded.add(key);optionalPending.delete(key);},e=>{optionalPending.delete(key);throw e;}));
 }
 return optionalPending.get(key);
}
function needsOptional(pageName){return ((pageName==='conversar'||pageName==='escrever')&&hasOficinas())||pageName==='fontes'||(pageName==='tcf'&&hasTcf())||(pageName==='simulado'&&hasSim())||(pageName==='escuta'&&hasReal())||(pageName==='fala'&&hasReal())||(pageName==='caracteres'&&Boolean(charLang()))||(course().id==='fr-pt-a1'&&['conversar','escrever','acervo','gramatica','praticar','cultura'].includes(pageName))||(course().id===sampleCourses[0].id&&['conversar','escrever','praticar','acervo','gramatica','cultura'].includes(pageName))||(['gramatica','cultura','acervo','praticar'].includes(pageName)&&hasSpanishGrammar());}

let charLab=null;
// Simulado TCF: só nos cursos de francês, carregado quando aberto.
let tcf=null;const hasTcf=()=>course().id==='fr-pt-a1';
const tcfHost={esc:v=>esc(v),btn:(...a)=>btn(...a),render:()=>{if(page==='tcf')render();},notify:(m,e)=>notify(m,e),confirm:(t,d,f)=>confirmBox(t,d,f),writing:()=>state.writing||{},voice:()=>voiceStatus('fr-FR'),stop:()=>cleanup(),
 play:turns=>{try{speakConversation(turns,'fr-FR',.92);}catch(e){notify(e.message,true);}},record:done=>startRecording(done),
 save:(key,value,result)=>{state.writing={...(state.writing||{}),[key]:value};if(result)state.sessions.push({id:crypto.randomUUID?.()||`${Date.now()}-${Math.random()}`,timestamp:Date.now(),courseId:course().id,lessonId:'tcf',correct:result.correct,total:result.total,xp:Math.min(60,result.correct),mode:'review',details:[]});persist();}};
// Simulado de prova oficial (SIELE no espanhol): o formato fica em simulado-exams.js, as questões em content/simulado/.
let sim=null,simFor='';const hasSim=()=>Boolean(examFor(course().id));
const simHost={...tcfHost,render:()=>{if(page==='simulado')render();},voice:()=>voiceStatus(examFor(course().id)?.lang||course().locale),
 play:turns=>{try{speakConversation(turns,examFor(course().id)?.lang||course().locale,.92);}catch(e){notify(e.message,true);}},
 save:(key,value,result)=>{state.writing={...(state.writing||{}),[key]:value};if(result)state.sessions.push({id:crypto.randomUUID?.()||`${Date.now()}-${Math.random()}`,timestamp:Date.now(),courseId:course().id,lessonId:`simulado-${result.exam}`,correct:result.correct,total:result.total,xp:Math.min(60,result.correct),mode:'review',details:[]});persist();}};
document.addEventListener('input',event=>{if(page==='tcf'&&tcf)tcf.input(event.target);if(page==='simulado'&&sim)sim.input(event.target);if(page==='escuta'&&real)real.input(event.target);});
// Escuta real: gravações humanas tocadas da fonte original.
let real=null;const realLang=()=>String(course().locale||'').slice(0,2),hasReal=()=>['en','fr','es','it','de','ru','ja','zh'].includes(realLang());
const realHost={esc:v=>attributes(v),btn:(...a)=>btn(...a),render:()=>{if(page==='escuta')render();},lang:()=>realLang(),writing:()=>state.writing||{},offline:()=>navigator.onLine===false,
 save:(key,value,r)=>{state.writing={...(state.writing||{}),[key]:value};state.sessions.push({id:crypto.randomUUID?.()||`${Date.now()}-${Math.random()}`,timestamp:Date.now(),courseId:course().id,lessonId:'escuta-real',correct:r.correct,total:r.total,xp:r.first?r.correct:0,mode:'review',details:[]});persist();}};
document.addEventListener('error',event=>{if(page==='escuta'&&real)real.mediaError(event.target);},true);
// Fala de verdade: mesmos idiomas da Escuta real.
let fala=null;const falaSpeak=run=>{try{run();}catch(e){notify(e.message,true);}};
const falaHost={esc:v=>attributes(v),btn:(...a)=>btn(...a),render:()=>{if(page==='fala')render();},lang:()=>realLang(),writing:()=>state.writing||{},stop:()=>cleanup(),
 speak:text=>falaSpeak(()=>speak(text,course().locale,.92)),conversation:turns=>falaSpeak(()=>speakConversation(turns,course().locale,.92)),
 save:(key,value,r)=>{state.writing={...(state.writing||{}),[key]:value};state.sessions.push({id:crypto.randomUUID?.()||`${Date.now()}-${Math.random()}`,timestamp:Date.now(),courseId:course().id,lessonId:'fala',correct:r.correct,total:r.total,xp:r.first?r.correct:0,mode:'review',details:[]});persist();}};
let office=null;const hasOficinas=()=>['es','it','de','ru','ja','zh'].includes(realLang());
const officeHost={esc:v=>attributes(v),btn:(...a)=>btn(...a),render:()=>{if(page==='conversar'||page==='escrever')render();},lang:()=>realLang(),writing:()=>state.writing||{},notify:(m,e)=>notify(m,e),
 speak:text=>{try{speak(text,course().locale,.88);}catch(e){notify(e.message,true);}},canDictate:()=>canRecognize(),dictate:(done,status)=>startRecognition(course().locale,alts=>done(alts[0]),status,()=>{}),
 save:(key,value)=>{state.writing={...(state.writing||{}),[key]:value};persist();},confirm:(t,d,f)=>confirmBox(t,d,f)};
document.addEventListener('input',event=>{if((page==='conversar'||page==='escrever')&&office)office.input(event.target);});
function renderReal(){if(!hasReal())return `<section class="white-panel"><h1>Escuta real</h1><p>Este curso ainda não tem gravações.</p>${btn('nav','Ver idiomas','btn primary','data-route="cursos"')}</section>`;return real?real.render():'';}
const charLang=()=>{const base=String(course().locale||'').toLowerCase().split(/[-_]/)[0];return base==='ja'||base==='zh'?base:null;};
const charHost={state:()=>state,persist:()=>persist(),notify:(m,e)=>notify(m,e),locale:()=>course().locale,speak:(t,l)=>speak(t,l,.8)};
function renderCharacters(){return charLang()&&charLab?charLab.render(charHost):renderHome();}
const allCourses=()=>[...sampleCourses,...state.customCourses];
const hasEnglishExtras=()=>course().id===sampleCourses[0].id;
const hasFrenchAteliers=()=>course().id==='fr-pt-a1';
const hasSpanishGrammar=()=>course().id==='es-pt-a1';
// Cursos com a página Léxico e cultura.
const hasCulturePage=()=>course().id==='fr-pt-a1'||hasEnglishExtras()||hasSpanishGrammar();
const course=()=>allCourses().find(c=>c.id===state.settings.courseId)||sampleCourses[0];
const lessons=()=>allLessons(course());
const completed=()=>completedMap(state.sessions,course().id,state.waivers||[],state.mastery||{},course().units);
const totalCourses=()=>allCourses().length;
const totalXP=()=>sessionXP(state.sessions);
const goal=()=>Number(state.settings.dailyGoal)||30;
// Sequência: os dias fora do plano de estudos e uma folga por semana não quebram a contagem (ver streakInfo em store.js).
const streakOpts=()=>{try{return {planDays:planWeekdays(readPlan(course(),state.settings))};}catch{return {};}};
const streakNow=()=>streakInfo(state.sessions,streakOpts());
// Um aviso da questão anterior (como "Tente outro par") não deve aparecer na seguinte.
function dismissToast(){const t=$('#toast');if(!t||String(t.className||'').includes('error'))return;clearTimeout(toastTimeout);t.className=String(t.className||'').replace(/\bvisible\b/,'').trim();}
function notify(message,isError=false){const toast=$('#toast');toast.textContent=message;toast.className='toast visible '+(isError?'error':'');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>toast.classList.remove('visible'),isError?5200:2600);}
// cloudEpoch conta alterações locais de progresso (sem serializar o histórico): detecta edições durante uma sincronização.
let writingMirror={},cloudEpoch=0,syncGeneration=0;
function refreshWritingMirror(){writingMirror={...(state.writing||{})};}
let accountSyncBusy=false,accountSyncError='',resumingAccount=false;
function cloudEligible(){return configured()&&Boolean(currentUser()?.uid&&currentUser().uid===state.ownerUid)&&navigator.onLine!==false&&document.visibilityState!=='hidden'&&!accountSyncBusy;}
function syncStatusText(){
 const u=currentUser(),meta=syncMetadata(state);
 if(!configured())return 'Salvo só neste aparelho';
 if(!u)return state.ownerUid?'Salvo neste aparelho · entre na conta para guardar nela':'Salvo só neste aparelho';
 if(u.uid!==state.ownerUid)return 'Salvo neste aparelho · toque em “Levar o progresso deste aparelho para a conta”';
 if(accountSyncBusy)return 'Salvando na conta…';
 if(navigator.onLine===false)return 'Sem internet · progresso salvo neste aparelho';
 if(accountSyncError)return 'Salvo neste aparelho · ainda não foi para a conta: '+accountSyncError;
 if(meta.dirty)return 'Salvo neste aparelho · vai para a conta em seguida';
 if(meta.lastSyncedAt)return 'Salvo na conta em '+new Date(meta.lastSyncedAt).toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'short'});
 return 'Salvo neste aparelho · vai para a conta em seguida';
}
function refreshCloudStatus(){for(const el of document.querySelectorAll?.('[data-cloud-sync-status]')||[])el.textContent=syncStatusText();}
const autoSync=createAutoSyncScheduler({
 context:()=>({eligible:cloudEligible(),dirty:syncMetadata(state).dirty,lastSyncedAt:syncMetadata(state).lastSyncedAt}),
 synchronize:({dirty})=>synchronizeAccount({automatic:true,readOnly:!dirty}),
 onError:(e,kind)=>{accountSyncError=kind==='quota'?'o limite gratuito acabou por agora, e o app tenta de novo mais tarde':kind==='retry'?'sem conexão com a conta, e o app tenta de novo mais tarde':(e.message||'verifique a conta e a configuração');refreshCloudStatus();}
});
function persist({fromCloud=false}={}){
 const stamp=Date.now();state.writingUpdatedAt ||= {};
 for(const [key,value] of Object.entries(state.writing||{}))if(writingMirror[key]!==value)state.writingUpdatedAt[key]=stamp;
 refreshWritingMirror();state.updatedAt=stamp;
 // Diferença síncrona e barata contra o que já foi gravado; só as entradas alteradas vão ao IndexedDB.
 let changed=false;
 const patch=prepareSave(state,getCourseRevision(),cloudChanged=>{changed=cloudChanged;if(!fromCloud&&changed){cloudEpoch++;if(state.ownerUid)setSyncMetadata(state,{dirty:true});}});
 saveQueue=saveQueue.catch(()=>{}).then(()=>save(patch));
 saveQueue.catch(e=>notify(e.message,true));
 if(!fromCloud&&changed){saveQueue.then(()=>{autoSync.schedule('change');refreshCloudStatus();},()=>{});}
}
// Fica fora do estado e do backup: restaurar um backup em outro celular não pode repetir a identidade do aparelho.
function deviceId(){let id=lsGet('uai-device');if(!/^[a-z0-9]{8}$/.test(id||'')){id=Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>'abcdefghijklmnopqrstuvwxyz012345'[b%32]).join('');lsSet('uai-device',id);if(lsGet('uai-device')!==id)return null;}return id;}
async function synchronizeAccount({link=false,automatic=false,readOnly=false}={}){
 if(accountSyncBusy)throw Error('O progresso já está sendo salvo na conta. Espere terminar.');
 const identity=currentUser();if(!identity)throw Error('Entre na sua conta para salvar o progresso nela.');
 accountGuard(state,identity.uid);
 if(!link&&!state.ownerUid)throw Error('Ligue o progresso deste aparelho à sua conta antes de salvar nela.');
 const generation=syncGeneration;
 const guard=()=>{if(generation!==syncGeneration||currentUser()?.uid!==identity.uid||state.ownerUid!==identity.uid)throw Error('A conta mudou enquanto o progresso era salvo. Tente de novo.');};
 accountSyncBusy=true;autoSync.pause();accountSyncError='';
 try{
  if(link&&!state.ownerUid){state.ownerUid=identity.uid;setSyncMetadata(state,{dirty:true,lastSyncedAt:0,remoteRevision:null,v2:null});persist({fromCloud:true});}
  refreshCloudStatus();
  await saveQueue;guard();
  if(navigator.onLine===false)throw Object.assign(Error('Sem conexão. Seu progresso permanece local.'),{code:'unavailable'});
  const sent=structuredClone({...state,customCourses:[]}),sentEpoch=cloudEpoch; // cursos locais não vão à nuvem
  cloudPayload(sent); // validação antes de qualquer leitura.
  // v2: consulta incremental por cursor e escrita só dos blocos alterados (ver PROTOCOLO_SYNC_V2.md).
  const result=readOnly?await pullAndMerge(sent,{meta:syncMetadata(sent).v2}):await push(sent,{meta:syncMetadata(sent).v2,device:deviceId()});
  guard();
  const concurrent=cloudEpoch!==sentEpoch;
  state=mergeSyncResponse(state,result,concurrent);
  // Alterações concorrentes continuam pendentes e serão incluídas no próximo lote.
  setSyncMetadata(state,{dirty:concurrent||result.cloudConverged===false,lastSyncedAt:Date.now(),remoteRevision:result.cloudRevision??null,v2:result.cloudV2??null});
  refreshWritingMirror();persist({fromCloud:true});
  await saveQueue;guard();accountSyncError='';
  if(!automatic)render();
  else if(page==='inicio'&&!run&&!exam&&!theoryLessonId&&!placementPicker)render();
 }catch(e){if(generation===syncGeneration){accountSyncError=e.message||'não deu para salvar na conta';refreshCloudStatus();}throw e;}
 finally{accountSyncBusy=false;if(!automatic)autoSync.schedule('resume');refreshCloudStatus();}
}
async function resumeAccountSession(){
 if(!configured()||navigator.onLine===false||resumingAccount||currentUser())return;
 resumingAccount=true;const generation=syncGeneration;
 try{
  const u=await resume();if(generation!==syncGeneration||!u)return;
  if(state.ownerUid&&state.ownerUid!==u.uid){await logout();render();notify('Conta diferente desconectada para proteger seus dados locais.',true);return;}
  if(state.ownerUid===u.uid){setSyncMetadata(state,syncMetadata(state));persist({fromCloud:true});autoSync.schedule('resume');if(page==='ajustes')render();else refreshCloudStatus();}
  else if(!hasLocalProgress(state)){await synchronizeAccount({link:true});}
  else{render();notify('Conta conectada. Toque em “Levar o progresso deste aparelho para a conta” para guardar seu progresso nela.');}
 }catch(e){accountSyncError=e.message||'Não deu para entrar de novo na conta.';refreshCloudStatus();}
 finally{resumingAccount=false;}
}
function go(to){vocabTheme='';if(page==='tcf'&&to!=='tcf')tcf?.leave();if(page==='simulado'&&to!=='simulado')sim?.leave();if(page==='escuta')real?.leave();if(page==='fala'){fala?.leave();cleanup();}if(page==='conversar'||page==='escrever'){office?.leave();cleanup();}resetSourceSelection();if(page==='tutor'&&to!=='tutor'){localTutor.close();tutorLessonId=null;}captureCultureProduction();if(activeArchiveId){captureArchiveNotes(activeArchive());persist();}activeArchiveId=null;archiveAnswers=[];archiveReviewIndices=null;frListeningId=null;frSoundId=null;frSoundChoice=null;grammarId=null;grammarSelections={};grammarReturnLessonId=null;cultureId=null;cultureSelections={};cultureReturnLessonId=null;activeReadingId=null;activeMilestoneLevel=null;activeFrenchBilanLevel=null;frenchBilanAnswers=Array(7).fill(null);cleanup();theoryLessonId=null;exam=null;placementPicker=false;activeVideoId=null;videoActivated=false;activeSongId=null;songActivated=false;mediaResult=null;speakingId=null;frDialogueId=null;frTurn=0;frWritingId=null;speakingChallengeId=null;speakingNotice='';writingTaskId=null;page=routes.includes(to)?to:'inicio';if(page==='estudio'&&!state.settings.authorMode)page='inicio';window.location.hash='/'+page;render();window.scrollTo({top:0,behavior:'instant'});}
function cleanup(){cleanupSpeech();speakingRecording=false;if(recordingUrl){URL.revokeObjectURL(recordingUrl);recordingUrl=null;}}
function padIcon(icon,extra=''){return `<span class="emoji ${extra}">${icon}</span>`;}
const btn=(action,content,cls='btn primary',extra='')=>`<button class="${cls}" data-action="${action}" ${extra}>${content}</button>`;
function percent(done,total){return total?Math.round(done/total*100):0;}
function freeChip(){return '<span class="free-chip"><span class="chip-dot"></span> 100% grátis</span>';}
function sideNav(){const links=[['inicio','Início','⌂'],['aprender','Aprender','◈'],['praticar','Praticar','◎'],['palavras','Palavras','◫'],...(hasReal()?[['fala','Fala de verdade','💬'],['escuta','Escuta real','🎧']]:[]),...(hasTcf()?[['tcf','Simulado TCF','◷']]:[]),...(hasSim()?[['simulado',`Simulado ${examFor(course().id).short}`,'◷']]:[]),['tutor','Tutor IA','✦'],...(charLang()?[['caracteres','Caracteres','字']]:[]),...(hasEnglishExtras()?[['conversar','Conversar','🎙'],['escrever','Escrever','✎'],['gramatica','Gramática aplicada','📖'],['cultura','Léxico e cultura','◉'],['videos','Conversas reais','▶'],['musicas','Músicas','♫'],['acervo','Acervo e escuta','♧']]:hasFrenchAteliers()?[['conversar','Conversar em francês','🎙'],['escrever','Escrever em francês','✎'],['gramatica','Gramática aplicada','📖'],['cultura','Léxico e cultura','◉'],['acervo','Escuta e sons','♫']]:[...(hasOficinas()?[['conversar','Conversar','🎙'],['escrever','Escrever','✎']]:[]),...(hasSpanishGrammar()?[['gramatica','Gramática aplicada','📖'],['cultura','Léxico e cultura','◉'],['acervo','Sons do espanhol','♫']]:[]),['fontes','Fontes abertas','♧']]),['cursos','Idiomas','▦'],['progresso','Meu progresso','▤'],...(state.settings.authorMode?[['estudio','Criar conteúdo','✦']]:[])];return `<aside class="sidebar">
 <button data-action="nav" data-route="inicio" class="brand" aria-label="Fale Fácil - início"><span class="brand-icon brand-logo"><img src="./icon.svg" alt="" width="44" height="44"></span><span class="brand-copy"><strong>Fale <span>Fácil</span></strong><small>IDIOMAS</small></span></button>
 <div class="nav-section">EXPLORE</div><nav aria-label="Navegação principal">${links.map(([id,label,ic])=>`<button class="nav-link ${page===id?'active':''}" data-action="nav" data-route="${id}" ${page===id?'aria-current="page"':''}><span class="nav-symbol" aria-hidden="true">${ic}</span><span>${label}</span>${id==='praticar'&&dueCount()?' <span class="nav-count">'+dueCount()+'</span>':''}${id==='caracteres'&&chrStats()?.due?' <span class="nav-count">'+chrStats().due+'</span>':''}</button>`).join('')}</nav>
 <div class="side-bottom"><div class="side-course"><div class="tiny-flag">${esc(course().flag||'🌍')}</div><div><small>CURSO ATIVO</small><strong>${esc(course().language)}</strong></div><span class="chevron">⌄</span></div><button class="side-settings" data-action="nav" data-route="ajustes"><span>⚙</span> Configurações</button><span class="copyright">Feito para aprender. Sem cobrar. · <a href="https://github.com/uaibrain-lab/UAI-Lingo/tree/main" target="_blank" rel="noopener noreferrer">Código-fonte</a></span></div>
 </aside>`;}
let moreOpen=false;
function navItems(){return [['inicio','⌂','Início'],['aprender','◈','Aprender'],['praticar','◎','Praticar'],...(charLang()?[['caracteres','字','Escrita']]:[]),['tutor','✦','Tutor'],['palavras','◫','Palavras'],...(hasReal()?[['fala','💬','Fala real'],['escuta','🎧','Escuta real']]:[]),...(hasTcf()?[['tcf','◷','TCF']]:[]),...(hasSim()?[['simulado','◷',examFor(course().id).short]]:[]),...(hasEnglishExtras()?[['conversar','🎙','Conversar'],['escrever','✎','Escrever'],['gramatica','📖','Gramática'],['cursos','▦','Idiomas'],['progresso','▤','Progresso']]:hasFrenchAteliers()?[['conversar','🎙','Conversar'],['escrever','✎','Escrever'],['gramatica','📖','Gramática'],['acervo','♫','Escutar'],['cursos','▦','Idiomas'],['progresso','▤','Progresso']]:[...(hasOficinas()?[['conversar','🎙','Conversar'],['escrever','✎','Escrever']]:[]),...(hasSpanishGrammar()?[['gramatica','📖','Gramática'],['acervo','♫','Sons']]:[]),['fontes','♧','Fontes'],['cursos','▦','Idiomas'],['progresso','▤','Progresso']]),['ajustes','⚙','Ajustes']];}
function mobileNav(){const all=navItems(),main=all.slice(0,4),more=all.slice(4),moreActive=more.some(x=>x[0]===page)||(!all.some(x=>x[0]===page)&&page!=='plano'),navHere=page==='plano'?'inicio':page;
 const item=([id,ic,label])=>`<button class="mobile-nav-item ${navHere===id?'active':''}" data-action="nav" data-route="${id}" ${page===id?'aria-current="page"':''}><span aria-hidden="true">${ic}</span><small>${label}</small>${id==='caracteres'&&chrStats()?.due?'<i class="nav-dot" aria-hidden="true"></i>':''}</button>`;
 const sheet=moreOpen?`<div class="more-backdrop" data-action="more-toggle"></div><div class="more-sheet" role="dialog" aria-label="Mais seções"><div class="more-grid">${more.map(([id,ic,label])=>`<button class="more-item ${page===id?'active':''}" data-action="nav" data-route="${id}" ${page===id?'aria-current="page"':''}><span aria-hidden="true">${ic}</span><small>${label}</small></button>`).join('')}</div></div>`:'';
 return `${sheet}<nav class="mobile-nav" aria-label="Navegação móvel">${main.map(item).join('')}<button class="mobile-nav-item ${moreActive||moreOpen?'active':''}" data-action="more-toggle" aria-expanded="${moreOpen}" aria-label="Mais seções"><span>☰</span><small>Mais</small></button></nav>`;}
function topHeader(){const xp=todayXP(state.sessions);return `<header class="topbar"><div class="crumb">FALE FÁCIL <span> / </span><strong>${({'tutor':'TUTOR IA','plano':'MEU PLANO','inicio':'INÍCIO','aprender':'APRENDER','praticar':'PRATICAR','conversar':'CONVERSAR','escrever':'ESCREVER','videos':'CONVERSAS REAIS','musicas':'MÚSICAS','acervo':'ACERVO E ESCUTA','fontes':'FONTES ABERTAS','caracteres':'CARACTERES','palavras':'PALAVRAS','tcf':'SIMULADO TCF','simulado':'SIMULADO','escuta':'ESCUTA REAL','fala':'FALA DE VERDADE','gramatica':'GRAMÁTICA APLICADA','cultura':'LÉXICO E CULTURA','cursos':'IDIOMAS','progresso':'MEU PROGRESSO','estudio':'CRIAR CONTEÚDO','ajustes':'AJUSTES'})[page]}</strong></div><div class="top-items"><span class="top-badge"><span class="status-glow"></span> Seus estudos, seu ritmo</span><span class="stat-pill">🔥 ${(n=>`<strong>${n}</strong> <span>${n===1?'dia':'dias'}</span>`)(streakNow().days)}</span><span class="stat-pill xp-pill">✦ <strong>${totalXP()}</strong> <span>XP</span></span><button class="avatar" data-action="nav" data-route="ajustes" title="Configurações">${esc((state.settings.name||'A').trim().charAt(0).toUpperCase())}</button></div></header>`;}
// Cada tela é redesenhada inteira; sem isto, teclado e leitor de tela voltariam ao topo a cada toque.
let lastScreen='';
function screenKey(){if(page==='tcf'&&tcf)return tcf.screenId();if(page==='simulado'&&sim)return sim.screenId();if(page==='escuta'&&real)return real.screenId();if(page==='fala'&&fala)return fala.screenId();if((page==='conversar'||page==='escrever')&&hasOficinas()&&office)return office.screenId();if(deck)return `cartao:${deck.i}:${deck.shown?1:0}:${deck.done?1:0}`;if(exam)return `exam:${exam.finished?'fim':exam.index}:${exam.stage||''}`;if(theoryLessonId)return `teoria:${theoryLessonId}`;if(run)return run.finished?'run:fim':Number.isInteger(run.reviewIndex)?`rever:${run.reviewIndex}`:`run:${run.lessonId||run.mode}:${run.index}:${run.feedback?1:0}`;return `pagina:${page}:${course().id}`;}
function focusToken(){const e=document.activeElement;if(!e||!e.dataset||!e.closest?.('#app'))return null;if(e.tagName==='H1')return {heading:true};return e.id?{id:e.id}:e.dataset.action?{action:e.dataset.action,data:JSON.stringify(e.dataset)}:null;}
function announce(text){const live=document.getElementById?.('sr-live');if(live){live.textContent='';setTimeout(()=>{live.textContent=text;},60);}}
// Celular deitado: o rodapé fica no fluxo da página; depois de corrigir, rola até a explicação e o Continuar ficarem à vista.
function revealStaticFooter(el){try{const f=el.closest?.('.run-footer');if(!f||getComputedStyle(f).position==='fixed')return;const r=f.getBoundingClientRect();if(r.bottom>innerHeight||r.top<0)f.scrollIntoView({block:'end',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}catch{}}
function settleFocus(token){
 const heading=document.querySelector?.('#app main h1, #app .finish-wrap h1');if(!heading?.focus)return;
 const key=screenKey(),changed=key!==lastScreen,first=!lastScreen;lastScreen=key;
 if(first||document.getElementById('confirm-dialog'))return;
 if(changed){
  if(deck?.shown&&!deck.done){announce(`Resposta: ${deck.cards[deck.i].produce?deck.cards[deck.i].source:deck.cards[deck.i].meaning}`);const know=document.querySelector('[data-action="card-yes"]');if(know){know.focus({preventScroll:true});return;}}
  if(run&&!run.finished&&run.feedback){const q=currentQ();announce(run.feedback.correct?'Certo.':`Não foi desta vez. Resposta: ${q?.type==='match'?'confira os pares':q?.answer}.`);const next=document.querySelector('[data-action="next-question"]');if(next){next.focus({preventScroll:true});revealStaticFooter(next);return;}}
  heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});return;}
 if(!token||document.activeElement&&document.activeElement!==document.body)return;
 const again=token.heading?heading:token.id?document.getElementById(token.id):[...document.querySelectorAll(`#app [data-action="${token.action}"]`)].find(b=>JSON.stringify(b.dataset)===token.data)||document.querySelector(`#app [data-action="${token.action}"]`);
 if(token.heading)heading.setAttribute('tabindex','-1');again?.focus?.({preventScroll:true});}
function screenTitle(){const c=document.querySelector?.('#app .topbar .crumb strong')?.textContent?.trim();if(c){const t=c.split(/\s+/).map(w=>['IA','TCF'].includes(w)?w:w.toLowerCase()).join(' ');return t.charAt(0).toUpperCase()+t.slice(1);}if(exam)return exam.kind==='placement'?'Diagnóstico':'Superteste';if(deck)return 'Cartões de palavras';if(run)return run.mode==='lesson'?'Lição':'Treino';return theoryLessonId?'Lição':'';}
function syncTitle(){try{const t=screenTitle();document.title=(t?t+' · ':'')+'Fale Fácil';}catch{}syncBadge();}
// App instalado: o ícone mostra quantas questões estão prontas para revisar (some quando não há nenhuma).
let lastBadge=-1;function syncBadge(){try{if(run||exam||typeof navigator==='undefined'||!('setAppBadge' in navigator)||!isStandalone())return;const n=dueCount();if(n===lastBadge)return;lastBadge=n;(n?navigator.setAppBadge(n):navigator.clearAppBadge())?.catch?.(()=>{});}catch{}}
function render(){const token=focusToken(),side=document.querySelector?.('#app .sidebar')?.scrollTop||0;renderPage();syncLayer();settleFocus(token);if(side){const a=document.querySelector?.('#app .sidebar');if(a)a.scrollTop=side;}revealPressedFilters();syncTitle();}
// No celular os filtros rolam de lado: depois de redesenhar, deixa o filtro escolhido à vista.
function revealPressedFilters(){try{document.querySelectorAll?.('.speaking-filters,.video-filters')?.forEach(row=>{if(row.scrollWidth<=row.clientWidth)return;const b=row.querySelector('[aria-pressed="true"]');if(b&&b.offsetLeft+b.offsetWidth>row.clientWidth)row.scrollLeft=b.offsetLeft-row.offsetLeft-16;});}catch{}}
const prefersLight=globalThis.matchMedia?.('(prefers-color-scheme: light)');
function applyTheme(){const t=state.settings.theme,light=t==='light'||t==='auto'&&Boolean(prefersLight?.matches);document.documentElement.dataset.theme=light?'light':'dark';document.querySelector?.('meta[name="theme-color"]')?.setAttribute?.('content',light?'#f4f6fd':'#0c1124');}
prefersLight?.addEventListener?.('change',()=>{if(state?.settings?.theme==='auto')applyTheme();});
// Nível que não pôde ser carregado (em geral, sem internet e ainda não baixado): explica e oferece saída, sem prender a pessoa numa tela vazia.
function renderLevelLoadError(active,desired){
 const fallback=['A1','A2','B1','B2','C1','C2'].find(l=>l!==desired&&active.units.some(u=>u.level===l)&&isBuiltInLevelLoaded(active.id,l));
 const offline=globalThis.navigator?.onLine===false;
 return `<main class="boot load-error" id="main" role="alert"><div class="load-error-card"><span class="load-error-icon" aria-hidden="true">${offline?'📡':'⚠️'}</span><h1>${offline?`O ${esc(desired)} ainda não está neste aparelho`:`Não foi possível carregar o ${esc(desired)}`}</h1><p>${offline?`Conecte-se uma vez para baixar este nível. Depois ele funciona sem internet. Em Ajustes, “Baixar este curso para uso offline” guarda todos os níveis de ${esc(String(active.language||'').toLocaleLowerCase('pt-BR'))} de uma vez.`:'Verifique a conexão e tente de novo. Seu progresso continua salvo neste aparelho.'}</p><div class="load-error-actions">${btn('level-load-retry','Tentar de novo','btn primary')}${fallback?btn('level-load-back',`Voltar ao ${esc(fallback)}`,'btn secondary',`data-level="${attributes(fallback)}"`):''}</div></div></main>`;
}
function renderPage(){document.documentElement.lang='pt-BR';document.documentElement.dataset.courseLocale=course().locale;applyTheme();
 // Keep full navigation metadata available; fetch only the active CEFR level payload.
 const active=course(),desired=visibleLevel&&active.units.some(u=>u.level===visibleLevel)?visibleLevel:(active.units[recommendedIndex()]?.level||'A1');
 if(needsOutline(active)||!['cursos','ajustes'].includes(page)&&!(firstVisit()&&page==='inicio')&&!isBuiltInLevelLoaded(active.id,desired)){
  $('#app').innerHTML=`<div class="boot" role="status">Preparando ${esc(active.language)} · ${esc(desired)}…</div>`;
  ensureBuiltInLevel(active.id,desired).then(()=>{if(course().id===active.id)render();}).catch(e=>{console.error(e);$('#app').innerHTML=renderLevelLoadError(active,desired);});
  return;
 }

 if(placementPicker){$('#app').innerHTML=renderPlacementPicker();return;}
 if(exam){$('#app').innerHTML=renderExam();bindLive();return;}
 if(deck){$('#app').innerHTML=renderDeck();return;}
 if(page==='tcf'&&hasTcf()&&tcf?.fullScreen()){$('#app').innerHTML=tcf.screen();return;}
 if(page==='simulado'&&hasSim()&&sim?.current()===examFor(course().id)&&sim.fullScreen()){$('#app').innerHTML=sim.screen();return;}
 if(theoryLessonId){$('#app').innerHTML=renderTheory();bindLive();return;}
 if(run){$('#app').innerHTML=renderRun();bindLive();return;}
 if(page==='estudio'&&!state.settings.authorMode)page='inicio';
 if(needsOptional(page)&&(!optionalLoaded.has(optionalKey(page))||(page==='gramatica'&&grammarFor!==course().id)||(page==='cultura'&&cultureFor!==course().id)||(page==='praticar'&&(course().id==='fr-pt-a1'||hasSpanishGrammar())&&bilansFor!==course().id)||(page==='conversar'&&(hasFrenchAteliers()||hasEnglishExtras()||hasSpanishGrammar())&&challengesFor!==course().id))){
  loadOptional(page).then(()=>{if(page===document.documentElement.dataset.pendingWorkshop){delete document.documentElement.dataset.pendingWorkshop;render();}})
   .catch(e=>{console.error(e);const box=document.getElementById('optional-status'),wanted=document.documentElement.dataset.pendingWorkshop;if(box&&wanted===page){const offline=navigator.onLine===false;box.setAttribute('role','alert');box.innerHTML=`<h1>${offline?'Esta atividade ainda não está neste aparelho':'Não deu para abrir esta atividade'}</h1><p>${offline?'Ela é baixada na primeira vez que você a abre com internet. Depois funciona sem conexão.':'Verifique a conexão e tente de novo. Seu progresso continua salvo.'}</p><div class="load-error-actions">${btn('level-load-retry','Tentar de novo','btn primary')}${btn('nav','Ir para o início','btn secondary','data-route="inicio"')}</div>`;}else notify('Não deu para abrir esta atividade. Tente de novo.',true);});
  document.documentElement.dataset.pendingWorkshop=page;
  $('#app').innerHTML=`<div class="layout">${sideNav()}<div class="workspace">${topHeader()}<main class="main" id="main"><section class="white-panel" id="optional-status" role="status"><h1>Preparando atividade…</h1><p>Depois que abrir uma vez, o conteúdo funciona sem internet.</p></section></main></div>${mobileNav()}</div>`;
  return;
 }
 let body=firstVisit()&&needsOnboarding()&&!['tutor','cursos','ajustes','caracteres','tcf','simulado'].includes(page)?renderPicker():needsOnboarding()&&!['tutor','cursos','ajustes','caracteres','tcf','simulado'].includes(page)?renderOnboarding():{inicio:renderHome,plano:renderStudyPlan,aprender:renderLearn,tutor:renderTutor,conversar:renderConversations,escrever:renderWriting,videos:renderVideos,musicas:renderMusic,escuta:renderReal,fala:()=>hasReal()&&fala?fala.render():renderHome(),acervo:renderArchive,fontes:renderSources,caracteres:renderCharacters,palavras:renderWords,simulado:()=>hasSim()?(sim&&sim.current()===examFor(course().id)?sim.render():renderHome()):notInThisCourse('SIMULADO DE PROVA OFICIAL','Simulado','Este curso ainda não tem simulado de prova oficial. O diagnóstico e os supertestes ficam em Aprender.','aprender','Ir para Aprender →'),tcf:()=>hasTcf()?(tcf?tcf.render():renderHome()):notInThisCourse('SIMULADO DO CURSO DE FRANCÊS','Simulado TCF','O simulado TCF existe só no curso de francês. No seu curso, o diagnóstico e os supertestes ficam em Aprender.','aprender','Ir para Aprender →'),gramatica:renderGrammar,cultura:renderCulture,praticar:renderPractice,cursos:renderCourses,progresso:renderStats,estudio:renderStudio,ajustes:renderSettings}[page]();
 $('#app').innerHTML=`<div class="layout">${sideNav()}<div class="workspace">${topHeader()}<main class="main" id="main">${body}</main></div>${mobileNav()}</div>`;bindLive();if(page==='caracteres'&&charLab)charLab.afterRender(charHost);}
function countLessons(){return lessons().length;}
function dueItems(){return dueReviewItems(lessons(),completed(),state.reviews,course().id);}
function dueCount(){return dueItems().length;}
function chrStats(){const l=charLang();if(!l)return null;const pre='chr:'+l+':u',now=Date.now();let seen=0,due=0;for(const [k,v] of Object.entries(state.writing||{})){if(!k.startsWith(pre))continue;try{const r=JSON.parse(v);if(r&&Number.isFinite(r.b)){seen++;if(r.d<=now)due++;}}catch{}}return{seen,due,total:l==='ja'?256:137};}
function needsOnboarding(){return !state.courseOnboarding?.[course().id]&&!state.sessions.some(s=>s.courseId===course().id)&&!(state.waivers||[]).some(w=>w.courseId===course().id);}
function recommendedIndex(){return recommendedUnitIndex(course().units,state.courseOnboarding?.[course().id]);}
function nextLesson(){const list=lessons(),start=course().units[recommendedIndex()]?.lessons?.[0]?.id;const begin=Math.max(0,list.findIndex(l=>l.id===start));return list.slice(begin).find(l=>!completed().has(l.id))||list.find(l=>!completed().has(l.id))||list[0];}
function lessonIsUnlocked(id){return placementLessonAllowed(lessons(),id,completed(),course().units,recommendedIndex(),state.waivers,course().id);}
function progressCard(){const done=completed().size,all=countLessons(),today=todayXP(state.sessions);return `<div class="journey-panel"><div class="panel-head"><span>SEU PROGRESSO</span><span class="muted">${done}/${all} lições</span></div><div class="circle-progress" style="--pct:${percent(done,all)}"><div><strong>${percent(done,all)}<small>%</small></strong><span>concluído</span></div></div><div class="tiny-progress-label"><span>Meta diária <strong>${Math.min(today,goal())}/${goal()} XP</strong></span><span>${Math.min(100,percent(today,goal()))}%</span></div><div class="progress-line"><span style="width:${Math.min(100,percent(today,goal()))}%"></span></div><p>Constância vale mais que pressa. Um pouco por dia faz diferença.</p></div>`;}
let tutorLessonId=null;
function tutorContext(){
 const c=course(),ls=lessons().find(l=>l.id===tutorLessonId)||nextLesson(),unit=c.units.find(u=>u.id===ls?.unitId||u.lessons?.some(l=>l.id===ls?.id));
 const guide=l=>tutorMaterial(l,l?lessonGuide(l,c.id===sampleCourses[0].id):null);
 return {courseId:c.id,language:c.language,level:unit?.level||'A1',lesson:ls?.title||'',lessonId:ls?.id||'',material:guide(ls),materials:lessons().filter(l=>l.theory&&l.id!==ls?.id).map(guide)};
}
// No celular a resposta aparece abaixo dos botões de consulta: leva a vista até ela quando chega.
function revealTutorReply(before){let tries=0;const tick=()=>{const msgs=document.querySelectorAll?.('.tutor-chat .tutor-message')||[];if(msgs.length>before){msgs[msgs.length-1].scrollIntoView?.({block:'center',behavior:globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});return;}if(++tries<30)setTimeout(tick,50);};setTimeout(tick,30);}
function tutorBody(v){
 const available=canUseTutor()&&!['unsupported'].includes(v.status),busy=['loading','generating','clearing'].includes(v.status),active=['ready','generating'].includes(v.status),loading=v.status==='loading',canSend=!busy&&(v.mode==='explain'||v.status==='ready');
 return `<div class="tutor-toolbar"><div class="tutor-status" role="status">${v.status==='ready'?'● IA pronta · no aparelho':v.status==='generating'?'Respondendo no aparelho…':loading?'Preparando IA local…':v.status==='clearing'?'Removendo arquivos…':v.status==='error'?'IA indisponível':available?'Material do curso · IA no aparelho, se quiser':'Material do curso · sem IA neste navegador'}</div>${active?btn('tutor-stop','Desativar','btn text'):''}</div>
 ${!available?`<div class="tutor-notice"><strong>A IA não funciona neste aparelho.</strong><p>Os exemplos, explicações e consultas exatas do curso continuam disponíveis, sem baixar o modelo. Para conversar livremente, use um navegador compatível em HTTPS.</p>${btn('nav','Continuar a aprender','btn secondary','data-route="aprender"')}</div>`:''}
 ${v.error?`<p class="tutor-error" role="alert">${esc(v.error)}</p>`:''}
 ${!busy&&!active&&available?`<section class="tutor-activation"><h2>Ative a conversa livre com IA</h2><p>Na primeira vez, o app baixa cerca de ${localTutor.model.downloadMB} MB. Melhor usar Wi-Fi. Depois, o tutor fica guardado no aparelho, se houver espaço.</p><p>Não precisa instalar nada, criar conta nem pagar. Suas perguntas não são enviadas a nenhum serviço de IA.</p>${btn('tutor-start','Ativar tutor IA','btn primary')}</section>`:''}
 ${loading?`<section class="tutor-loading"><progress aria-label="Preparação do modelo" max="100" value="${Math.round(v.progress*100)}"></progress><p>${Math.round(v.progress*100)}% · Pode levar alguns minutos na primeira vez.</p>${btn('tutor-stop','Cancelar','btn secondary')}</section>`:''}
 <div class="tutor-course-tools" role="group" aria-label="Consultar material da lição">${Object.entries(COURSE_ACTIONS).map(([action,label])=>btn('tutor-guide',esc(label),'btn secondary',`data-guide="${action}" ${busy?'disabled':''}`)).join('')}</div>
 <div class="tutor-modes" role="group" aria-label="Modo do tutor">${Object.entries(TUTOR_MODES).map(([mode,name])=>btn('tutor-mode',esc(name),'btn '+(v.mode===mode?'primary':'secondary'),`data-mode="${mode}" aria-pressed="${v.mode===mode}" ${busy?'disabled':''}`)).join('')}</div>
 <div class="tutor-chat" role="region" tabindex="0" aria-label="Conversa com o tutor">${v.history.length?v.history.map(m=>`<article class="tutor-message ${m.role==='user'?'student':'assistant'}"><strong>${m.role==='user'?'Você':Object.hasOwn(m,'source')?'Material do curso':'Tutor IA'}</strong><p>${esc(m.content)}</p>${m.source?`<small class="tutor-source">Lição: ${esc(m.source)}</small>`:''}</article>`).join(''):`<div class="tutor-empty"><strong>${v.mode==='correct'?(active?'Cole um pequeno texto para receber sugestões.':'Ative a IA local para corrigir textos.'):v.mode==='conversation'?(active?'Inicie uma conversa no idioma estudado.':'Ative a IA local para conversar livremente.'):'Consulte exemplos e expressões do curso, ou ative a IA para perguntas abertas.'}</strong></div>`}
 ${v.status==='generating'?`<article class="tutor-message assistant"><strong>Tutor IA</strong><p id="tutor-partial">${esc(v.partial||'…')}</p></article>`:''}</div>
 <label for="tutor-input" class="tutor-label">Sua mensagem</label><textarea id="tutor-input" rows="3" maxlength="600" placeholder="Escreva aqui…" ${!canSend?'disabled':''}>${esc(v.draft)}</textarea>
 <div class="tutor-actions">${v.status==='generating'?btn('tutor-stop','Parar resposta','btn secondary'):btn('tutor-send','Enviar','btn primary',!canSend?'disabled':'')}${btn('tutor-clear','Limpar conversa','btn text',busy?'disabled':'')}${btn('tutor-delete','Liberar espaço','btn text',busy?'disabled':'')}</div>
 <p class="muted small">Modelo experimental: pode cometer erros. A conversa não é salva, compartilhada ou usada para XP. Ao sair do tutor, ela é descartada.</p>`;
}
let lastTutorStatus='';
const localTutor=createTutor({onChange:v=>{
 const host=$('#tutor-view');if(page!=='tutor'||!host)return;
 if(v.status==='generating'&&lastTutorStatus==='generating'&&$('#tutor-partial')){$('#tutor-partial').textContent=v.partial||'…';return;}
 lastTutorStatus=v.status;host.innerHTML=tutorBody(v);
 if(v.history.length||v.status==='generating')host.querySelector?.('.tutor-chat')?.scrollTo?.({top:host.querySelector('.tutor-chat').scrollHeight});
}});
function renderTutor(){
 const context=tutorContext();localTutor.context([course().id,state.ownerUid||'guest',context.lessonId].join('|'));
 const v=localTutor.snapshot;lastTutorStatus=v.status;
 return `<div class="page-heading"><div><h1>Tutor IA</h1><p>${esc(context.language)} · ${esc(context.level)}${context.lesson?' · '+esc(context.lesson):''}</p></div>${tutorLessonId?btn('tutor-back','Voltar à lição','btn secondary'):''}</div><section class="white-panel tutor-panel" id="tutor-view">${tutorBody(v)}</section>`;
}
function isStandalone(){return !!(window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone);}
function isIOS(){return /iphone|ipad|ipod/i.test(navigator.userAgent||'')||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function lsGet(k){try{return localStorage.getItem(k);}catch{return null;}}
function lsSet(k,v){try{localStorage.setItem(k,v);}catch{}}
function homeNudges(){
 const used=(state.sessions?.length||0)>0||completed().size>0;if(!used)return '';let out='';
 const lastBackup=Number(lsGet('uai-last-backup')||0),old=Date.now()-lastBackup>14*864e5;
 if(storagePersisted===false&&old&&lsGet('uai-dismiss-protect')!==todayKey())out+=`<section class="nudge" aria-label="Proteger o progresso"><div><strong>Proteja seu progresso</strong><p>Seu avanço fica só neste aparelho e o navegador pode apagá-lo se faltar espaço. Baixe um backup de vez em quando${isStandalone()?'':' ou instale o app'}.</p></div><div class="nudge-actions">${btn('export-backup','Baixar backup','btn primary')}${btn('nudge-dismiss','Agora não','btn text','data-key="uai-dismiss-protect"')}</div></section>`;
 // Um aviso por vez, para não empurrar o estudo para baixo.
 if(!out&&!isStandalone()&&lsGet('uai-dismiss-install')!=='1'){out+=`<section class="nudge" aria-label="Instalar o app"><div><strong>Leve o app para a tela inicial</strong><p>${installPrompt?'Abre em tela cheia, funciona sem internet e o navegador tem menos chance de apagar seus dados.':isIOS()?'No iPhone ou iPad: toque em Compartilhar (□↑) e depois em “Adicionar à Tela de Início”.':'Abra o menu do navegador (⋮) e escolha “Instalar app” ou “Adicionar à tela inicial”.'}</p></div><div class="nudge-actions">${installPrompt?btn('pwa-install','Instalar','btn primary'):''}${btn('nudge-dismiss','Dispensar','btn text','data-key="uai-dismiss-install" data-value="1"')}</div></section>`;}
 return out;}
function todayKey(){return new Date().toISOString().slice(0,10);}
function renderHome(){const done=completed().size,all=countLessons(),today=todayXP(state.sessions);return `<section class="welcome"><div class="welcome-left"><div class="pill-intro">${today>=goal()?'✓ META DE HOJE CUMPRIDA':`HOJE · ${today} DE ${goal()} XP`}</div><h1>${esc(savedRun()?.title||T(nextLesson().title))}</h1><p>${savedRun()?`Você parou na questão ${savedRun().index+1} de ${savedRun().items.length}.`:esc(T(nextLesson().description)===T(nextLesson().title)?T(nextLesson().unitTitle||''):T(nextLesson().description))}</p><div class="hero-actions">${savedRun()?btn('resume-run','Continuar a prática <span>→</span>','btn light'):btn('start-lesson',`${done?'Próxima lição':'Começar minha lição'} <span>→</span>`,'btn light',`data-id="${attributes(nextLesson().id)}"`)}${dueCount()?btn('start-review',`Revisar ${plural(dueCount(),'questão','questões')}`,'btn ghost-on-dark'):hasEnglishExtras()?btn('nav','Acervo e escuta 📚','btn ghost-on-dark','data-route="acervo"'):hasFrenchAteliers()?btn('nav','Escuta e pronúncia ♫','btn ghost-on-dark','data-route="acervo"'):btn('nav','Ver trilha','btn ghost-on-dark','data-route="aprender"')}</div></div><div class="hero-visual" aria-hidden="true"><div class="globe-ring ring-one"></div><div class="globe-ring ring-two"></div><div class="hero-planet">${esc(course().flag||'🌎')}</div><span class="float-spark one">✦</span><span class="float-spark two">✧</span><span class="float-spark three">✳</span><div class="float-note">${esc(course().greeting||(hasFrenchAteliers()?'BONJOUR!':hasEnglishExtras()?'HELLO!':course().language))} <span>👋</span></div></div></section>
 ${homeNudges()}
 ${chrStats()?`<section class="chr-home" aria-label="Escrita de caracteres"><div><span class="eyebrow">ESCRITA</span><h2>Desenhe e entenda os caracteres</h2><p>${chrStats().seen} de ${chrStats().total} praticados${chrStats().due?` · <strong>${chrStats().due} para revisar hoje</strong>`:''}</p></div>${btn('nav',chrStats().due?'Revisar caracteres':'Praticar caracteres','btn primary','data-route="caracteres"')}</section>`:''}
 <section class="stats-overview"><div class="metric"><span class="metric-icon purple">✦</span><div><small>XP CONQUISTADO</small><strong>${totalXP().toLocaleString('pt-BR')}</strong><span>Seu esforço acumulado</span></div></div><div class="metric"><span class="metric-icon orange">🔥</span><div><small>SEQUÊNCIA ATUAL</small><strong>${streakNow().days} <small>${streakNow().days===1?'dia':'dias'}</small></strong><span>${streakOpts().planDays?'Dias fora do seu plano e uma folga por semana não quebram a sequência.':'Uma folga por semana não quebra a sequência.'}${streakNow().restUsedThisWeek?' A folga desta semana já foi usada.':''}</span></div></div><div class="metric"><span class="metric-icon teal">◈</span><div><small>LIÇÕES CONCLUÍDAS</small><strong>${done}<small> / ${all}</small></strong><span>Na trilha atual</span></div></div></section>
 ${hasFrenchAteliers()?`<section class="french-home-actions" aria-label="Práticas de francês"><div><span class="eyebrow">CONTINUE EM FRANCÊS</span><h2>Escolha uma habilidade</h2></div><div class="french-home-links">${btn('nav','🎙 Conversar','btn secondary', 'data-route="conversar"')}${btn('nav','✎ Escrever','btn secondary','data-route="escrever"')}${btn('nav','♫ Escutar e pronunciar','btn secondary','data-route="acervo"')}${btn('nav','📖 Gramática aplicada','btn secondary','data-route="gramatica"')}</div></section>`:''}
 ${weekChallenge()}
 ${studyPlanHome()}
 <section class="home-grid"><div><div class="tip-card"><span>💡</span><div><strong>Dica de aprendizado</strong><p>Ouvir, falar e revisar com frequência ajuda a fixar o que você estudou.</p></div></div></div><div><div class="section-title"><div><small>PEQUENOS PASSOS</small><h2>Seu foco de hoje</h2></div></div>${progressCard()}<div class="practice-banner"><div class="practice-bubble">◎</div><div><strong>Hora de revisar?</strong><p>${dueCount()?`${plural(dueCount(),'exercício','exercícios')} para praticar`:'Treine o que você já aprendeu'}</p></div>${btn('nav','→','btn primary small-square','data-route="praticar" aria-label="Ir para Praticar"')}</div></div></section>
 ${hasReal()?`<section class="white-panel tutor-entry"><div><h2>Fala de verdade</h2><p>Conversas do dia a dia com o jeito que as pessoas falam.</p></div>${btn('nav','Ver cenas','btn primary','data-route="fala"')}</section>`:''}
 <section class="white-panel tutor-entry"><div><h2>Tutor IA</h2><p>Tire dúvidas, treine conversação e corrija textos com IA no seu aparelho.</p></div>${btn('nav','Abrir tutor','btn secondary','data-route="tutor"')}</section>
 <div class="foot-note">Um passo de cada vez, no seu ritmo. <span>Aprenda sem limites.</span></div>`;}
// Plano por curso, salvo no backup local. O progresso existente é a única fonte de conclusão.
function planProgress(plan){
 const today=isoDay(Date.now()),cid=course().id;
 const doneToday=new Set(state.sessions.filter(s=>s.courseId===cid&&s.mode==='lesson'&&s.total>0&&s.correct/s.total>=.7&&isoDay(s.timestamp)===today).map(s=>s.lessonId));
 for(const [id,at] of Object.entries(state.mastery?.[cid]||{}))if(isoDay(at)===today)doneToday.add(id);
 return buildStudyPlan(course(),plan,{today,completed:completed(),completedToday:doneToday});
}
// Desafio da semana (segunda a domingo): estudar em alguns dias da semana. A meta é o número de dias do plano de
// estudos, ou 4 sem plano. Calculado das sessões: nada para salvar ou sincronizar, e recomeça toda segunda.
function weekChallenge(){
 const plan=streakOpts().planDays,target=plan&&plan.length<7?plan.length:plan?5:4,now=new Date(),monday=new Date(now);
 monday.setHours(0,0,0,0);monday.setDate(monday.getDate()-((monday.getDay()+6)%7));
 const studied=new Set(state.sessions.filter(s=>Number(s.timestamp)>=monday.getTime()).map(s=>isoDay(s.timestamp)));
 const names=['Seg','Ter','Qua','Qui','Sex','Sáb','Dom'],todayKey=isoDay(now);
 const days=names.map((name,i)=>{const d=new Date(monday);d.setDate(monday.getDate()+i);const key=isoDay(d);return {name,done:studied.has(key),today:key===todayKey,planned:!plan||plan.includes(d.getDay())};});
 const count=days.filter(d=>d.done).length,complete=count>=target;
 const left=target-count;
 return `<section class="white-panel week-challenge${complete?' is-complete':''}"><div class="week-head"><h2>${complete?'🏁 Desafio da semana cumprido':'Desafio da semana'}</h2><strong>${Math.min(count,target)}/${target}</strong></div><p class="muted">${complete?'Você estudou em '+plural(count,'dia','dias')+' esta semana. Um novo desafio começa na segunda.':'Estude em '+plural(target,'dia','dias')+' até domingo'+(plan?', como no seu plano':'')+'. Falta'+(left===1?'':'m')+' '+plural(left,'dia','dias')+'.'}</p><ol class="week-days" aria-label="Dias desta semana">${days.map(d=>`<li class="${d.done?'is-done':''}${d.today?' is-today':''}${d.planned?'':' is-rest'}"><span aria-hidden="true">${d.done?'✓':''}</span><small>${d.today?'hoje':d.name}</small><span class="sr-only">${d.name}: ${d.done?'estudou':d.planned?'ainda não':'descanso do plano'}</span></li>`).join('')}</ol></section>`;
}
function studyPlanHome(){
 const plan=readPlan(course(),state.settings);
 const progress=plan&&planProgress(plan);
 const description=!progress?'Organize as lições de acordo com seu tempo e sua meta.':!progress.pending?'Meta de lições concluída!':progress.expired?'O prazo terminou. Ajuste seu plano.':progress.today?.lessons.length?'Hoje: '+plural(progress.today.lessons.length,'lição planejada','lições planejadas')+'.':'Seu calendário está atualizado.';
 return `<section class="white-panel study-plan-home"><div><h2>Meu plano de estudos</h2><p class="muted">${esc(description)}</p></div>${btn('nav',plan?'Ver meu plano':'Criar plano','btn secondary','data-route="plano"')}</section>`;
}
function reminderPanel(){let r={};try{r=JSON.parse(lsGet('uai-reminder')||'{}')||{};}catch{}const days=Array.isArray(r.days)?r.days:['MO','TU','WE','TH','FR'];
 return `<section class="white-panel reminder"><h2>Lembrete de estudo</h2><p class="muted">Crie um aviso no calendário do seu aparelho. Ele toca mesmo com o app fechado.</p><label class="form-label" for="reminder-time">Horário<input id="reminder-time" type="time" value="${attributes(/^\d\d:\d\d$/.test(r.time||'')?r.time:'19:30')}"></label><fieldset class="reminder-days"><legend>Dias</legend>${[['MO','Seg'],['TU','Ter'],['WE','Qua'],['TH','Qui'],['FR','Sex'],['SA','Sáb'],['SU','Dom']].map(([v,l])=>`<label><input type="checkbox" class="reminder-day" value="${v}" ${days.includes(v)?'checked':''}><span>${l}</span></label>`).join('')}</fieldset>${btn('reminder-save','Adicionar ao calendário','btn primary')}<p class="muted small">Para mudar ou apagar, use o próprio calendário.</p></section>`;}
function planDate(day){return new Intl.DateTimeFormat('pt-BR',{weekday:'short',day:'2-digit',month:'2-digit',timeZone:'UTC'}).format(new Date(day+'T00:00:00Z'));}
function planOptions(values,current,format=v=>v){return values.map(v=>`<option value="${attributes(v)}" ${v===current?'selected':''}>${esc(format(v))}</option>`).join('');}
function renderStudyPlan(){
 const old=readPlan(course(),state.settings),startUnit=course().units[recommendedIndex()]?.id;
 const targets=planLevels(course(),startUnit);
 const selected=old&&targets.includes(old.targetLevel)?old.targetLevel:targets[0];
 const p=old&&planProgress(old);
 const renderDay=d=>`<article class="study-plan-day"><div><strong>${esc(planDate(d.date))}</strong>${d.date===isoDay(Date.now())?'<small>Hoje</small>':''}</div><ul>${d.lessons.map(l=>`<li><span><strong>${esc(T(l.title))}</strong><small>${esc(l.level)} · ${esc(T(l.unitTitle))}</small></span>${lessonIsUnlocked(l.id)?btn('start-lesson','Estudar','btn secondary',`data-id="${attributes(l.id)}"`):'<small class="muted">Após a lição anterior</small>'}</li>`).join('')||'<li class="muted">Dia livre para revisão</li>'}</ul></article>`;
 return `<div class="page-heading"><div><h1>Meu plano de estudos</h1><p>${esc(course().language)} · Organize sua rotina sem alterar a trilha ou seu progresso.</p></div></div>
 <section class="white-panel study-plan-editor"><h2>${old?'Ajustar plano':'Monte seu plano'}</h2><p class="muted">A partir da etapa indicada no seu diagnóstico. O calendário se ajusta às lições que faltam.</p>
 <div class="study-plan-fields">
 <label class="form-label" for="plan-target">Estudar até<select id="plan-target">${planOptions(targets,selected,v=>course().coverage==='starter'?v+' inicial (conteúdo disponível)':v)}</select></label>
 <label class="form-label" for="plan-weeks">Prazo a partir de hoje<select id="plan-weeks">${planOptions(PLAN_WEEKS,old?.weeks||8,n=>n+' semanas')}</select></label>
 <label class="form-label" for="plan-days">Frequência<select id="plan-days">${planOptions(['3','3b','5','7'],old?.weekdays?'3b':String(old?.days||5),n=>({3:'Seg, qua e sex','3b':'Ter, qui e sáb',5:'Segunda a sexta',7:'Todos os dias'})[n])}</select></label>
 <label class="form-label" for="plan-minutes">Tempo de estudo por dia<select id="plan-minutes">${planOptions(PLAN_MINUTES,old?.minutes||25,n=>n+' minutos')}</select></label>
 </div>${btn('plan-save',old?'Salvar e reiniciar prazo':'Criar meu plano','btn primary')}<p class="muted small">Conta com 8 min por lição e 5 min por revisão. É uma estimativa de tempo, não de nível. As preferências do plano ficam neste aparelho e no backup.</p></section>
 ${p?`<section class="white-panel study-plan-calendar"><h2>Seu calendário · até ${esc(planDate(p.deadline))}</h2><p>${p.done} de ${p.total} lições concluídas na meta · ${p.pending} pendentes</p><div class="progress-line"><span style="width:${percent(p.done,p.total)}%"></span></div>
 ${p.overflow?'<p class="study-plan-warning" role="status">'+plural(p.overflow,'lição não cabe','lições não cabem')+' no prazo e tempo escolhidos. Ajuste o plano; nenhuma delas foi descartada da trilha.</p>':''}
 ${p.expired?'<p class="muted">Prazo encerrado. Salve um novo prazo para continuar.</p>':''}
 ${p.doneToday?'<p class="muted">Hoje: '+plural(p.doneToday,'lição concluída','lições concluídas')+'.</p>':''}
 ${!p.pending?'<p>Parabéns! Você concluiu as lições desta meta. Continue revisando ou ajuste a próxima meta.</p>':p.days.length?`<div class="study-plan-agenda">${p.days.slice(0,7).map(renderDay).join('')}</div>${p.days.length>7?`<details class="study-plan-more"><summary>Ver as demais datas (${p.days.length-7})</summary><div class="study-plan-agenda">${p.days.slice(7).map(renderDay).join('')}</div></details>`:''}`:''}
 ${dueCount()?btn('nav','Revisar exercícios vencidos','btn secondary','data-route="praticar"'):''}</section>`:''}${reminderPanel()}`;
}
function levelRoadmap(){
 const titles={A1:'Primeiros passos',A2:'Ganhe confiança',B1:'Converse com autonomia',B2:'Expresse suas ideias',C1:'Explore nuances',C2:'Compreenda em profundidade'};
 const done=completed();
 return `<section class="level-selector" aria-label="Escolha uma etapa do curso"><div class="section-title"><div><small>ESCOLHA ONDE ESTUDAR</small><h2>Suas etapas de ${esc(langWord())}</h2></div></div><div class="level-tabs" role="group" aria-label="Filtrar unidades por nível">${levelCatalog.filter(lev=>course().units.some(u=>(u.level||'A1')===lev.id)).map(lev=>{const units=course().units.filter(u=>(u.level||'A1')===lev.id);const complete=units.filter(u=>u.lessons.every(l=>done.has(l.id))).length;return `<button class="level-tab ${visibleLevel===lev.id?'selected':''}" data-action="learn-level" data-level="${lev.id}" aria-pressed="${visibleLevel===lev.id}"><strong>${course().coverage==='starter'?'A1 inicial':lev.id}</strong><span>${titles[lev.id]}</span><small>${complete} de ${units.length} unidades estudadas</small></button>`;}).join('')}</div><p class="level-hint">Escolha um nível para ver suas lições. A trilha vai do mais fácil ao mais difícil e não substitui um exame oficial.</p></section>`;
}
let toolsOpen=false;
function continueCard(){const r=savedRun(),l=nextLesson();if(r)return `<div class="continue-card"><div><small>PRÁTICA EM ANDAMENTO · ${r.index}/${r.items.length}</small><strong>${esc(r.title)}</strong></div>${btn('resume-run','Continuar','btn primary')}</div>`;
 return l?`<div class="continue-card"><div><small>${completed().size?'PRÓXIMA LIÇÃO':'SUA PRIMEIRA LIÇÃO'}</small><strong>${esc(T(l.title))}</strong></div>${btn('start-lesson','Estudar','btn primary',`data-id="${attributes(l.id)}"`)}</div>`:'';}
function renderLearn(){
 if(!levelCatalog.some(x=>x.id===visibleLevel))visibleLevel=course().units[recommendedIndex()]?.level||'A1';
 const done=completed(),all=countLessons();let index=-1;
 return `<div class="page-heading"><div><span class="eyebrow">◈ SUA TRILHA</span><h1>Entenda primeiro. Pratique depois.</h1><p>Abra a teoria de cada lição. Se já souber uma unidade, faça o superteste para pular.</p></div><div class="heading-count"><strong>${done.size}<small> / ${all}</small></strong><span>lições dominadas</span></div></div>
 ${learnQuery?'':continueCard()}<div class="learn-tools">${btn('learn-tools','🔎 Buscar lição','btn secondary',`aria-expanded="${!!(toolsOpen||learnQuery)}"`)}${btn('begin-placement','🧭 Diagnóstico','btn secondary placement-retry-inline')}${diagnosticBank(course().id)&&lastDiagnostic()?btn('placement-last','📋 Resultado do último diagnóstico','btn secondary placement-retry-inline'):''}</div>${course().id==='fr-pt-a1'?` <span class="culture-journey-link">${btn('nav','◉ Léxico, cultura e literatura · 13 oficinas','btn secondary placement-retry-inline','data-route="cultura"')}</span>`:''}${recommendedIndex()>0?`<div class="jump-notice"><div><strong>🧭 Seu ponto de partida: ${esc(course().units[recommendedIndex()]?.level||'')} · ${esc(course().units[recommendedIndex()]?.title||'')}</strong><p>Este é o início sugerido pelo seu diagnóstico. Você pode revisar as etapas anteriores quando quiser.</p></div>${btn('jump-recommended','Ir para minha unidade ↓','btn primary')}</div>`:''}<section class="lesson-search ${toolsOpen||learnQuery?'open':''}" role="search"><label for="lesson-search-input">Encontrar uma lição</label><div class="lesson-search-line"><input id="lesson-search-input" type="search" autocomplete="off" placeholder="Ex.: verbos, clima, apresentações…" value="${attributes(learnQuery)}" aria-describedby="lesson-search-hint">${learnQuery?btn('clear-lesson-search','Limpar','btn secondary'):''}</div><p id="lesson-search-hint">${learnQuery?((n)=>n?`${plural(n,'unidade encontrada','unidades encontradas')}, em todos os níveis.`:'Nenhuma unidade encontrada. Tente outra palavra.')(searchableUnits(course().units,learnQuery,visibleLevel).length):'Pesquise por assunto, unidade ou título da aula.'}</p></section>${learnQuery?'':levelRoadmap()}<div class="learn-layout"><div class="unit-list">${course().units.map((u,ui)=>({...u,originalIndex:ui})).filter(u=>searchableUnits([u],learnQuery,visibleLevel).length).map(u=>{const ui=u.originalIndex;
 const finished=u.lessons.filter(l=>done.has(l.id)).length;
 const firstIndex=lessons().findIndex(l=>l.unitId===u.id);
 const unlocked=lessonIsUnlocked(u.lessons[0].id);
 const passed=(state.waivers||[]).some(w=>w.courseId===course().id&&w.unitId===u.id);
 const canTest=unitTestQuestions(u,'skip').length>0;
 const relatedVideo=course().id===sampleCourses[0].id?videosCatalog().find(v=>v.level===(u.level||'A1')):null;
 const relatedSong=course().id===sampleCourses[0].id?curatedSongs.find(v=>v.level===(u.level||'A1')):null;
 return `<details id="unit-${attributes(u.id)}" class="unit-card" ${learnQuery?'open':u.id===nextLesson().unitId?'open':''}><summary class="unit-band" style="--unit-color:${attributes(/^#[0-9a-fA-F]{3,8}$/.test(u.color||'')?u.color:'#8971f0')}"><span class="unit-icon">${esc(u.icon||'📘')}</span><div><small>UNIDADE ${ui+1} · ${esc(u.level||course().level||'Iniciante')}</small><h2>${esc(T(u.title))}</h2><p>${esc(String(u.subtitle||'').split(' · ').map(T).join(' · '))}</p></div><span class="unit-progress">${passed?'✓ Teste':finished+'/'+u.lessons.length}</span></summary>
 <div class="unit-lessons">${u.lessons.filter(l=>!learnQuery||[u.title,u.subtitle,u.level].some(x=>normalise(x).includes(normalise(learnQuery)))||matchesLesson(l,normalise(learnQuery))||normalise(T(l.title)+' '+T(l.description)+' '+T(u.title)).includes(normalise(learnQuery))).map(l=>{index++;const complete=done.has(l.id),open=lessonIsUnlocked(l.id);return `<div class="lesson-entry ${open?'':'is-locked'}"><div class="lesson-row ${complete?'done':''} ${!open?'locked':''}"><span class="lesson-node">${complete?'✓':open?'▶':'🔒'}</span><span class="lesson-row-text"><strong>${esc(T(l.title))}${T(l.title)!==l.title?` <span class="title-orig" lang="${attributes(course().locale)}">${esc(l.title)}</span>`:''}</strong>${l.description&&l.description!==l.title?`<small>${esc(T(l.description))}</small>`:''}</span><span class="lesson-meta">${complete?'CONCLUÍDA':open?'DISPONÍVEL':'BLOQUEADA'}</span></div><div class="lesson-entry-actions">${btn('read-theory',open?'📖 Só a teoria':'📖 Ver teoria',open?'btn secondary':'btn text',`data-id="${attributes(l.id)}"`)}${open?btn('start-lesson',complete?'Refazer':'Estudar',complete?'btn secondary':'btn primary',`data-id="${attributes(l.id)}"`):''}</div></div>`;}).join('')}</div>
 <div class="unit-test-footer"><div><strong>🏅 Superteste da unidade</strong><p>${passed?'Você passou no superteste desta unidade.':canTest?`${u.independentAssessment||u.transferAssessment?'Desafio com textos e conversas diferentes da prática':'Revise os conteúdos desta unidade'} · sem dicas durante o teste.`:'Continue estudando para desbloquear o desafio desta unidade.'}</p></div>${btn('start-unit-test',passed?'Refazer superteste':'Tentar pular unidade →','btn secondary',`data-id="${attributes(u.id)}" ${!unlocked||!canTest?'disabled':''}`)}</div>${relatedVideo?`<div class="unit-test-footer"><div><strong>▶ Escute uma conversa em inglês</strong><p>Complemento externo para treinar compreensão real. Requer internet.</p></div>${btn('video-open','Abrir vídeo recomendado →','btn secondary',`data-id="${attributes(relatedVideo.id)}"`)}</div>`:''}${relatedSong?`<div class="unit-test-footer"><div><strong>♫ Inglês com música</strong><p>Escuta, metáforas e perguntas sobre uma canção real.</p></div>${btn('song-open','Estudar música →','btn secondary',`data-id="${attributes(relatedSong.id)}"`)}</div>`:''}</details>`;
 }).join('')||'<div class="search-empty"><strong>Nenhuma lição encontrada.</strong><p>Tente outro assunto ou limpe a busca para explorar por nível.</p></div>'}</div><aside class="learn-aside">${progressCard()}<div class="side-hint"><span>🎯</span><strong>Já conhece o idioma?</strong><p>Escolha seu nível estimado e faça um teste curto de nove perguntas${diagnosticBank(course().id)?', ou o completo, de 24, do A1 ao C2':''}. Você continua tendo acesso à teoria.</p>${btn('begin-placement','Refazer diagnóstico de nível','btn secondary wide')}</div></aside></div>`;
}
function videosCatalog(){return [...curatedVideos,...(state.customVideos||[])];}
function selectedVideo(){return videosCatalog().find(v=>v.id===activeVideoId);}
function mediaQuizMarkup(item,kind){
 if(!Array.isArray(item.quiz)||!item.quiz.length)return '<p class="muted">Este item não tem questões com resposta certa. Responda às perguntas abertas.</p>';
 const key=`mediaquiz:${item.id}`,saved=state.writing?.[key];
 let previous=null;try{if(saved)previous=JSON.parse(saved)}catch{}
 const result=mediaResult?.key===key?mediaResult.result:null;
 const questions=item.quiz.map((q,i)=>`<fieldset class="media-question"><legend>${i+1}. ${esc(q.prompt)}</legend><div class="media-options">${[0,1,2,3].map(j=>(j+(i*3+item.id.length)%4)%4).map(j=>`<label class="media-option ${result&&j===q.answer?'media-answer-expected':''} ${result&&j===result.details[i].selected&&j!==q.answer?'media-answer-incorrect':''}"><input type="radio" name="media-q-${i}" value="${j}" ${result&&result.details[i].selected===j?'checked':''} ${result?'disabled':''}> <span>${esc(q.choices[j])}</span>${result&&j===q.answer?'<small class="media-option-indicator">✓ Resposta esperada</small>':''}${result&&j===result.details[i].selected&&j!==q.answer?'<small class="media-option-indicator">Sua escolha</small>':''}</label>`).join('')}</div>${result?`<p class="media-feedback ${result.details[i].correct?'media-correct':'media-wrong'}">${result.details[i].correct?'✓ Correto.':'✗ Reveja este ponto.'} ${esc(q.explanation)}</p>`:''}</fieldset>`).join('');
 return `<section class="video-learning-panel media-quiz"><h2>Teste de compreensão</h2><p>Teste o que você entendeu e receba explicações das respostas.</p>${previous?`<p class="muted small">Última tentativa salva: ${esc(previous.correct)}/${esc(previous.total)} · ${esc(previous.percent)}%</p>`:''}${result?`<div class="media-result" role="status"><strong>${result.correct}/${result.total} · ${result.percent}%</strong><span>Confira a explicação após cada questão.</span></div>`:''}${questions}<div class="video-actions">${result?btn('media-retry','Refazer avaliação','btn secondary',`data-kind="${kind}"`):btn('media-grade','Corrigir respostas','btn primary',`data-kind="${kind}"`)}</div></section>`;
}
// Diálogos guiados: respostas próprias salvas localmente, sem IA paga e sem nota falsa de pronúncia.
function speakingKey(scenario){return `speaking:${course().id}:${scenario.id}`;}
function speakingAnswers(scenario){return cleanConversation(state.writing?.[speakingKey(scenario)],scenario.turns.length);}
function speakingSave(scenario,index,value){
 const answers=speakingAnswers(scenario),next=String(value||'').trim().slice(0,1000);
 state.writing=state.writing||{};
 // Uma resposta-base alterada invalida apenas a sua segunda tentativa, não as dos outros turnos.
 if(answers[index]!==next)delete state.writing[oralRetryKey(course().id,scenario.id,index)];
 answers[index]=next;state.writing[speakingKey(scenario)]=JSON.stringify(answers);persist();return answers;
}
function speakingRetry(c,index){return String(state.writing?.[oralRetryKey(course().id,c.id,index)]||'').slice(0,1000);}
function speakingRehearsal(c,index,base){
 const retry=speakingRetry(c,index),stats=oralObservations(c.level,base),comparison=retry?oralComparison(base,retry):null;
 const found=stats.observed.length?stats.observed.join(', '):'Nenhum marcador da lista básica foi identificado';
 return `<section class="speaking-rehearsal" aria-label="Segunda tentativa de fala"><h3>Segunda tentativa: diga de outro jeito</h3>
 <p>Responda novamente <strong>sem ler o exemplo</strong>. Se preferir, grave uma nova versão temporária com o botão de gravação acima e registre aqui uma transcrição aproximada.</p>
 <p class="speaking-rehearsal-focus">${esc(stats.focus)}</p>
 <div class="oral-observations"><span>${stats.words} palavras registradas na primeira resposta</span><span>Texto: ${esc(found)}</span></div>
 ${stats.recurring.length?`<p class="muted small">Palavras frequentes no texto: ${stats.recurring.map(x=>esc(x.word)+' ('+x.count+'×)').join(', ')}. Repetição pode ser intencional.</p>`:''}
 <label for="speaking-retry">Meu jeito novo de dizer (opcional)</label>
 <textarea id="speaking-retry" lang="en" maxlength="1000" rows="4" placeholder="Diga primeiro em voz alta e depois escreva como diria de outro jeito…">${esc(retry)}</textarea>
 ${btn('speaking-save-retry',retry?'Atualizar segunda tentativa':'Salvar segunda tentativa','btn secondary')}
 ${comparison?`<div class="oral-comparison" role="status"><strong>Comparação dos textos registrados</strong><p>Primeira versão: ${comparison.originalWords} palavras · Segunda versão: ${comparison.retryWords} palavras.</p><p>${comparison.changed?'Há diferenças entre as formulações.':'As duas formulações usam a mesma sequência de palavras.'}</p>${comparison.added.length?`<p>Termos acrescentados: <span lang="en">${esc(comparison.added.join(', '))}</span>.</p>`:''}<small>${esc(comparison.note)}</small></div>`:''}
 <small>${esc(stats.note)} O áudio não é salvo nem incluído no backup; apenas os textos são preservados.</small></section>`;
}
// Estado de percurso e de autorrevisão: chaves novas sem migrar ou sobrescrever respostas antigas.
function speakingPathKey(c){return `speaking:branch:${course().id}:${c.id}`;}
function speakingPath(c){return state.writing?.[speakingPathKey(c)]==='alternate'?'alternate':'classic';}
function speakingReviewKey(c){return `speaking:review:${course().id}:${c.id}`;}
function speakingChecklist(c){return getSelfReview(state.writing?.[speakingReviewKey(c)],c.turns.length);}
function conversationStep(c,i){return getConversationTurn(c,i,speakingPath(c));}

function openSaved(c,kind){return String(state.writing?.[openChallengeKey(course().id,c.scenarioId,speakingChallengeVariant,kind)]||'').slice(0,1000);}
function renderOpenChallengeCatalog(){
 const lvl=hasFrenchAteliers()?frLevel:hasSpanishGrammar()?'todos':speakingLevel,selected=openSpeakingChallenges.filter(c=>lvl==='todos'||c.level===lvl);
 return `<details class="open-speaking-catalog"><summary><strong>Desafios abertos — ${openSpeakingChallenges.length*2} situações para responder sem roteiro</strong><span>Use suas ideias. Não há uma resposta única e o app não dá nota.</span></summary><div class="speaking-grid">${selected.map(c=>{const finished=c.prompts.filter((_,i)=>state.writing?.[openChallengeKey(course().id,c.scenarioId,i,'answer')]).length;
 return `<article class="speaking-card"><div class="speaking-card-head"><span class="speaking-level">${esc(c.level)}</span><small>${finished}/2 tentativas iniciais</small></div><h2>${esc(c.title)}</h2><p>Responda a situações novas sem copiar respostas-modelo.</p>${btn('challenge-open','Praticar sem roteiro →','btn primary wide',`data-id="${attributes(c.scenarioId)}"`)}</article>`;}).join('')}</div></details>`;
}
function renderOpenSpeakingChallenge(){
 const c=getOpenChallenge(speakingChallengeId);if(!c){speakingChallengeId=null;return renderConversations();}
 const i=speakingChallengeVariant,prompt=c.prompts[i],base=openSaved(c,'answer'),retry=openSaved(c,'retry');
 const checks=cleanOpenChecks(state.writing?.[openChallengeKey(course().id,c.scenarioId,i,'checks')]);
 const ol=hasFrenchAteliers()?{lang:'fr',name:'francês'}:hasSpanishGrammar()?{lang:'es',name:'espanhol'}:{lang:'en',name:'inglês'};
 const observation=base?oralObservations(c.level,base,ol.lang):null,comp=retry?oralComparison(base,retry):null;
 return `<section class="speaking-workshop open-speaking-workshop"><div class="speaking-toolbar">${btn('challenge-back','← Conversas e desafios','btn secondary')}<span class="speaking-level">${esc(c.level)}</span></div>
 <div class="speaking-head"><small>PRÁTICA LIVRE · ${i+1} de 2</small><h1>${esc(c.title)}</h1><p>Não há resposta correta única. Leia a situação, organize suas ideias e tente falar antes de escrever.</p></div>
 <article class="speaking-partner"><div class="speaking-speaker">🎧 <span>Nova situação</span></div><blockquote lang="${ol.lang}">${esc(prompt.prompt)}</blockquote>${btn('challenge-hear',`▶ Ouvir situação em ${ol.name}`,'btn secondary')}</article>
 <article class="speaking-reply"><h2>O que você diria?</h2><p>${esc(prompt.task)}</p><label for="challenge-answer" class="speaking-label">Sua primeira resposta</label><textarea id="challenge-answer" rows="5" maxlength="1000" lang="${ol.lang}" placeholder="Fale primeiro e depois escreva o que disse…">${esc(base)}</textarea>
 <div class="speaking-input-tools">${btn('challenge-mic','🎙 Ditar resposta','btn secondary','data-target="challenge-answer"')}${btn('challenge-record','⏺ Gravar voz','btn secondary')}${btn('speaking-record-stop','■ Encerrar gravação','btn secondary')}${btn('challenge-hear-answer','▶ Ouvir meu texto','btn secondary')}</div>
 <div id="speaking-record-area" class="speaking-record-area">${recordingUrl?`<audio controls src="${attributes(recordingUrl)}" aria-label="Ouvir sua gravação temporária"></audio>`:''}</div><p id="speaking-record-status" role="status" class="speaking-record-status">A gravação é temporária e fica só neste aparelho. Ela não é enviada nem entra no backup.</p><p role="status" id="challenge-notice" class="speaking-status">${esc(speakingNotice||'Você pode digitar se não houver reconhecimento de voz.')}</p>
 ${btn('challenge-save','Salvar primeira resposta','btn primary')}
 ${base?`<section class="speaking-rehearsal"><h3>Revisão e segunda tentativa</h3><p class="speaking-rehearsal-focus">${esc(observation.focus)}</p><p>${observation.words} palavras registradas. Marcadores textuais encontrados: ${esc(observation.observed.join(', ')||'nenhum dos padrões procurados')}.</p><small>${esc(observation.note)}</small>
 <div class="speaking-self-check"><h3>Confira sua resposta (sem nota)</h3>${prompt.checks.map((check,j)=>`<button type="button" class="speaking-check ${checks[j]?'checked':''}" role="checkbox" aria-checked="${checks[j]}" data-action="challenge-check" data-index="${j}"><span aria-hidden="true">${checks[j]?'☑':'□'}</span>${esc(check)}</button>`).join('')}</div>
 <label for="challenge-retry">Experimente dizer de outro jeito</label><textarea id="challenge-retry" lang="${ol.lang}" maxlength="1000" rows="4" placeholder="Reformule sua resposta livremente…">${esc(retry)}</textarea>
 ${btn('challenge-mic','🎙 Ditar nova versão','btn secondary','data-target="challenge-retry"')}${btn('challenge-save-retry','Salvar nova versão','btn primary')}
 ${comp?`<div class="oral-comparison"><p><strong>Texto original:</strong> ${comp.originalWords} palavras · <strong>Reformulação:</strong> ${comp.retryWords} palavras.</p><p>Termos acrescentados: ${esc(comp.added.join(', ')||'nenhum')}.</p><p>Termos retirados: ${esc(comp.removed.join(', ')||'nenhum')}.</p><small>${esc(comp.note)}</small></div>`:''}</section>`:''}
 <div class="speaking-actions">${btn('challenge-previous','← Situação anterior','btn secondary',i===0?'disabled':'')}${btn('challenge-next',i===0?'Próxima situação →':'Rever primeira situação →','btn primary')}</div></article><p class="speaking-disclaimer">O sistema observa somente o texto registrado. Não avalia pronúncia, correção nem nível, e não dá XP.</p></section>`;
}

function frSaved(kind,id,index,part='answer'){return state.writing?.[frenchAtelierKey(kind,id,index,part)]||'';}
function frCountDialog(c){return c.turns.filter((_,i)=>frSaved('dialogue',c.id,i)).length;}
function frWordCount(value){return String(value||'').trim().split(/\s+/).filter(Boolean).length;}
function renderFrenchConversations(){
 if(speakingChallengeId)return renderOpenSpeakingChallenge();
 if(!frDialogueId){const selected=frenchDialogues.filter(x=>frLevel==='todos'||x.level===frLevel).sort((a,b)=>levels.indexOf(a.level)-levels.indexOf(b.level));
  return `<div class="page-heading"><div><span class="eyebrow">🎙 ATELIERS DE FRANÇAIS</span><h1>Converse em francês.</h1><p>Do bom-dia até resolver um desentendimento, do A1 ao C2. Ouça a voz do aparelho, responda e compare jeitos de dizer.</p></div>${freeChip()}</div><div class="speaking-banner"><strong>Pratique uma conversa de cada vez.</strong><p>Ouça, responda e compare suas ideias com um exemplo. Três turnos curtos por oficina.</p><details class="practice-details"><summary>Como funciona a avaliação?</summary><p>As listas servem para você conferir sozinho, sem nota de pronúncia. A voz é a do navegador, não uma gravação de pessoa.</p></details></div><div class="speaking-filters" role="group" aria-label="Filtrar conversas de francês por nível">${['todos',...frenchLevels].map(l=>btn('fr-level',l==='todos'?'Todos':l,`btn ${frLevel===l?'primary':'secondary'}`,`data-level="${l}" aria-pressed="${frLevel===l}"`)).join('')}</div><div class="fr-export-bar">${btn('fr-export','↓ Baixar meus textos de francês','btn secondary')}</div><div class="speaking-grid">${selected.map(c=>`<article class="speaking-card"><div class="speaking-card-head"><span class="speaking-level">${esc(c.level)}</span><small>${frCountDialog(c)}/3 turnos salvos</small></div><h2 lang="fr">${esc(c.title)}</h2><p>${esc(c.setting)}</p><div class="speaking-objective">${esc(c.objective)}</div>${btn('fr-open',frCountDialog(c)?'Continuar conversa →':'Iniciar conversa →','btn primary wide',`data-id="${attributes(c.id)}"`)}</article>`).join('')}</div>${renderOpenChallengeCatalog()}`;
 }
 const c=frenchDialogue(frDialogueId);if(!c){frDialogueId=null;return renderFrenchConversations();}
 const frPath=frenchPathOf(state.writing,c.id),alt=frenchAlternatePaths[c.id],turn=frenchTurn(c,frTurn,frPath),value=frSaved('dialogue',c.id,frTurn),checks=frenchChecks(frSaved('dialogue',c.id,frTurn,'checks'));
 return `<section class="speaking-workshop fr-ateliers"><div class="speaking-toolbar">${btn('fr-back','← Conversas','btn secondary')}<span class="speaking-level">${esc(c.level)}</span></div><div class="speaking-head"><small>${esc(c.setting)}</small><h1 lang="fr">${esc(c.title)}</h1><p>${esc(c.objective)}</p><div class="speaking-progress"><span style="width:${Math.round((frTurn+1)/3*100)}%"></span></div><strong>Turno ${frTurn+1} de 3</strong>${frTurn>0&&alt?`<p class="speaking-route-hint">Rumo da conversa: <strong>${esc(frPath==='alternate'?alt.label:'Conversa original')}</strong></p>`:''}</div><article class="speaking-partner"><div class="speaking-speaker">♫ ${esc(turn.speaker)}</div><blockquote lang="fr">${esc(turn.line)}</blockquote>${btn('fr-hear','▶ Ouvir fala em francês','btn secondary')}<p>O áudio usa a voz do seu aparelho, não uma gravação de pessoa.</p></article>${shortcutLegend('atelier','type')}<article class="speaking-reply"><h2>Sua resposta</h2><p>${esc(turn.task)}</p><details><summary>Ver dica</summary><p>${esc(turn.tip)}</p></details><label class="speaking-label" for="fr-answer">O que você diria em francês?</label><textarea id="fr-answer" lang="fr" rows="5" maxlength="1200" placeholder="Écrivez votre réponse ici…">${esc(value)}</textarea><div class="speaking-input-tools">${btn('fr-mic','🎙 Ditar resposta','btn secondary')}${btn('fr-hear-answer','▶ Ouvir minha resposta','btn secondary')}</div><p class="muted small" id="fr-mic-status" role="status" aria-live="polite">Se o ditado não funcionar, é só digitar. O app não avalia sua pronúncia.</p>${btn('fr-save','Salvar resposta e comparar →','btn primary')}${value?`<div class="speaking-feedback"><h3>Uma resposta possível</h3><p lang="fr">${esc(turn.example)}</p><small>Compare sentido, formalidade e clareza. Outras respostas corretas são possíveis.</small>${btn('fr-hear-model','▶ Ouvir exemplo','btn secondary')}</div><details class="speaking-self-check"><summary>Confira sua resposta</summary><p>Marque só o que você já conferiu. O app não corrige isto.</p>${c.criteria.map((criterion,i)=>`<button type="button" class="speaking-check ${checks[i]?'checked':''}" role="checkbox" aria-checked="${checks[i]}" data-action="fr-check" data-index="${i}"><span aria-hidden="true">${checks[i]?'☑':'□'}</span>${esc(criterion)}</button>`).join('')}</details>`:''}${frTurn===0&&value&&alt?`<section class="speaking-branch"><h3>Como deseja continuar?</h3><p>Escolha uma direção para a conversa. Não há uma opção certa: a próxima fala será diferente.</p><div class="speaking-branch-options">${[['classic','Seguir conversa original','Continue como antes.'],['alternate',alt.label,alt.description]].map(([path,label,description])=>`<button type="button" data-action="fr-path" data-path="${path}" aria-pressed="${frPath===path}" class="speaking-branch-option ${frPath===path?'selected':''}"><strong>${esc(label)}</strong><small>${esc(description)}</small></button>`).join('')}</div></section>`:''}<div class="speaking-actions">${btn('fr-prev','← Anterior','btn secondary',frTurn===0?'disabled':'')}${frTurn<2?btn('fr-next','Próximo turno →','btn primary',value?'':'disabled'):btn('fr-back','Concluir e voltar às conversas →','btn primary',value?'':'disabled')}</div></article></section>`;
}
function renderFrenchWriting(){
 if(!frWritingId){const selected=frenchWritings.filter(x=>frWritingLevel==='todos'||x.level===frWritingLevel).sort((a,b)=>levels.indexOf(a.level)-levels.indexOf(b.level));
  return `<div class="page-heading"><div><span class="eyebrow">✎ ÉCRITURE EN FRANÇAIS</span><h1>Escreva, revise, reescreva.</h1><p>${frenchWritings.length} propostas de escrita de A1 a C2. Escreva duas versões e compare o que mudou. O app não corrige nem dá nota.</p></div>${freeChip()}</div><div class="writing-filters" role="group" aria-label="Filtrar escrita em francês por nível">${['todos',...frenchLevels].map(l=>btn('fr-writing-level',l==='todos'?'Todos':l,`btn ${frWritingLevel===l?'primary':'secondary'}`,`data-level="${l}" aria-pressed="${frWritingLevel===l}"`)).join('')}</div><div class="fr-export-bar">${btn('fr-export','↓ Baixar meus textos de francês','btn secondary')}</div><div class="writing-task-grid">${selected.map(t=>`<article class="writing-task-card"><div class="writing-task-top"><span class="speaking-level">${esc(t.level)}</span><small>${frSaved('writing',t.id,0,'revision')?'Reescrita salva':frSaved('writing',t.id,0,'draft')?'Rascunho salvo':'Não iniciada'}</small></div><h2 lang="fr">${esc(t.title)}</h2><p>${esc(t.situation)}</p><div class="writing-task-meta">${esc(t.genre)}</div>${btn('fr-writing-open','Abrir oficina →','btn primary wide',`data-id="${attributes(t.id)}"`)}</article>`).join('')}</div>`;
 }
 const t=frenchWriting(frWritingId);if(!t){frWritingId=null;return renderFrenchWriting();}
 const draft=frSaved('writing',t.id,0,'draft'),revision=frSaved('writing',t.id,0,'revision'),reflection=frSaved('writing',t.id,0,'reflection'),checks=frenchChecks(frSaved('writing',t.id,0,'checks'));
 return `<section class="writing-workshop fr-ateliers"><div class="speaking-toolbar">${btn('fr-writing-back','← Todas as propostas','btn secondary')}<span class="speaking-level">${esc(t.level)}</span></div><header class="writing-workshop-head"><span class="eyebrow">${esc(t.genre)}</span><h1 lang="fr">${esc(t.title)}</h1><p>${esc(t.situation)}</p><div class="writing-prompt"><strong>Sua missão</strong><p>${esc(t.task)}</p></div><p class="muted small">Escreva quanto quiser. O app não dá nota nem corrige a ortografia deste texto.</p></header><div class="writing-workspace-grid"><aside class="writing-plan"><h2>Planeje seu texto</h2><ol>${t.plan.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><details><summary>Ver roteiro ilustrativo em francês</summary><p lang="fr" class="writing-model">${esc(t.model)}</p><small>Uma possível estrutura, não uma resposta única.</small></details>${t.full?`<details class="fr-full-model"><summary>Ver um texto completo</summary><p lang="fr" class="writing-model">${esc(t.full)}</p><small>Um exemplo possível, do tamanho esperado para o nível.</small></details>`:''}</aside><section class="writing-draft-section"><h2>1. Primeira versão</h2><label for="fr-draft">Escreva em francês</label><textarea id="fr-draft" lang="fr" maxlength="5500" rows="8" placeholder="Commencez ici…">${esc(draft)}</textarea><p class="writing-meter" id="fr-draft-count">${plural(frWordCount(draft),'palavra','palavras')}</p>${btn('fr-writing-save','Salvar primeira versão','btn primary',`data-part="draft"`)}</section></div>${draft?`<section class="writing-revision-section"><h2>2. Reescrita</h2><p>Preserve sua primeira versão e escreva uma revisão com base nos critérios abaixo.</p><label for="fr-revision">Minha versão revisada</label><textarea id="fr-revision" lang="fr" maxlength="5500" rows="9" placeholder="Réécrivez votre texte…">${esc(revision)}</textarea><p class="writing-meter" id="fr-revision-count">${plural(frWordCount(revision),'palavra','palavras')}</p>${btn('fr-writing-save','Salvar reescrita','btn primary',`data-part="revision"`)}</section>`:''}<section class="writing-reflection"><h2>3. Confira o que fez</h2><p>Marque o que você já fez. O app não confere estes itens. Para uma correção de verdade, peça a um professor para ler.</p><div class="writing-checks">${t.criteria.map((x,i)=>`<button type="button" class="writing-check ${checks[i]?'checked':''}" data-action="fr-writing-check" data-index="${i}" role="checkbox" aria-checked="${checks[i]}"><span aria-hidden="true">${checks[i]?'☑':'□'}</span>${esc(x)}</button>`).join('')}</div><label for="fr-reflection">O que vou melhorar?</label><textarea id="fr-reflection" maxlength="1500" rows="3">${esc(reflection)}</textarea>${btn('fr-writing-save','Salvar reflexão','btn secondary',`data-part="reflection"`)}</section>${revision?`<section class="writing-compare"><h2>Compare as duas versões</h2><div class="writing-compare-columns"><article><h3>Primeira versão · ${frWordCount(draft)} palavras</h3><p lang="fr">${esc(draft)}</p></article><article><h3>Revisão · ${frWordCount(revision)} palavras</h3><p lang="fr">${esc(revision)}</p></article></div><p class="muted small">A comparação não avalia a correção do francês.</p></section>`:''}</section>`;
}

// Tela de recurso que não existe no curso atual: diz onde está o equivalente, em vez de mostrar outra página sob o nome errado.
function notInThisCourse(eyebrow,title,text,route,label){return `<div class="page-heading"><div><span class="eyebrow">${esc(eyebrow)}</span><h1>${esc(title)}</h1><p>${esc(text)}</p></div></div><div class="practice-main">${btn('nav',esc(label),'btn primary',`data-route="${attributes(route)}"`)}${btn('nav','Ver idiomas','btn secondary','data-route="cursos"')}</div>`;}
function renderConversations(){if(hasOficinas()){if(hasSpanishGrammar()&&speakingChallengeId&&challengesFor==='es-pt-a1')return renderOpenSpeakingChallenge();if(!office)return '';const html=office.render('talk');return hasSpanishGrammar()&&challengesFor==='es-pt-a1'&&office.screenId().includes(':lista:')?html+renderOpenChallengeCatalog():html;}if(hasFrenchAteliers())return renderFrenchConversations();if(course().id!==sampleCourses[0].id)return `<div class="page-heading"><div><span class="eyebrow">SÓ NO CURSO DE INGLÊS</span><h1>Atividades complementares de inglês</h1><p>Esta parte existe só no curso de inglês. No seu curso, a teoria, os exercícios com áudio e a escrita estão em Aprender e Praticar.</p></div></div><div class="practice-main">${btn('nav','Ir para Praticar →','btn primary','data-route="praticar"')}${btn('nav','Ver idiomas','btn secondary','data-route="cursos"')}</div>`;
 if(!course().locale?.startsWith('en'))return `<div class="page-heading"><h1>Conversação guiada</h1><p>Esses diálogos estão disponíveis para o curso de inglês. Mais idiomas serão adicionados quando os respectivos materiais estiverem prontos.</p></div>`;
 if(speakingChallengeId)return renderOpenSpeakingChallenge();
  if(!speakingId){const selected=conversations.filter(c=>speakingLevel==='todos'||c.level===speakingLevel);
  return `<div class="page-heading"><div><span class="eyebrow">🎙 SUA VEZ DE FALAR</span><h1>Conversas para a vida real.</h1><p>Ouça uma situação, responda em inglês e compare com uma resposta possível. Use o microfone ou digite.</p></div>${freeChip()}</div><section class="speaking-banner"><strong>Como funciona?</strong><p>Cada conversa tem três falas suas. Depois da primeira, você escolhe como a história continua. Escreva, dite ou grave a resposta e compare com um exemplo. O app não dá nota nem avalia sua pronúncia.</p>${btn('nav','Ouvir entrevistas reais →','btn secondary','data-route="videos"')}</section><div class="speaking-filters" role="group" aria-label="Filtrar conversas por nível">${['todos',...conversationLevels].map(l=>btn('speaking-filter',l==='todos'?'Todos os níveis':l,`btn ${speakingLevel===l?'primary':'secondary'}`,`data-level="${l}" aria-pressed="${speakingLevel===l}"`)).join('')}</div><div class="speaking-grid">${selected.map(c=>{const answers=speakingAnswers(c),count=answers.filter(Boolean).length;return `<article class="speaking-card"><div class="speaking-card-head"><span class="speaking-level">${esc(c.level)}</span><small>${count} de ${c.turns.length} respostas</small></div><h2>${esc(c.title)}</h2><p>${esc(c.setting)}</p><div class="speaking-objective">${esc(c.objective)}</div>${btn('speaking-open',count===c.turns.length?'Rever conversa →':count?'Continuar conversa →':'Iniciar conversa →','btn primary wide',`data-id="${attributes(c.id)}"`)}</article>`;}).join('')}</div>${renderOpenChallengeCatalog()}`;
 }
 const c=findConversation(speakingId);if(!c){speakingId=null;return renderConversations();}
 const answers=speakingAnswers(c),finished=speakingStep>=c.turns.length;
 if(finished)return `<section class="speaking-workshop"><div class="speaking-toolbar">${btn('speaking-back','← Todas as conversas','btn secondary')}<span class="speaking-level">${esc(c.level)}</span></div><div class="speaking-complete"><span aria-hidden="true">✦</span><h1>${esc(c.title)}</h1><p>Você registrou as três respostas desta conversa. Revise o que disse, tente uma formulação alternativa e pratique novamente quando quiser. ${plural(c.turns.filter((_,i)=>speakingRetry(c,i)).length,'segunda tentativa de texto registrada','segundas tentativas de texto registradas')}.</p><p class="speaking-route-hint">Percurso escolhido: <strong>${esc(speakingPath(c)==='alternate'?alternatePaths[c.id].label:'Conversa original')}</strong>. Itens conferidos: <strong>${speakingChecklist(c).flat().filter(Boolean).length}/9</strong> (sem nota).</p></div><div class="speaking-review-list">${c.turns.map((_,i)=>{const t=conversationStep(c,i);return `<article><small>TURNO ${i+1}</small><p><strong>${esc(t.speaker)}:</strong> ${esc(t.line)}</p><p><strong>Você:</strong> ${esc(answers[i]||'Não respondido')}</p><details><summary>Ver resposta de referência</summary><p>${esc(t.example)}</p></details></article>`;}).join('')}</div><div class="speaking-actions">${btn('speaking-prev','← Revisar último turno','btn secondary')}${btn('speaking-restart','Refazer conversa','btn secondary')}${btn('speaking-back','Escolher outra conversa →','btn primary')}</div><p class="speaking-disclaimer">Concluir a conversa só guarda as suas respostas. Não dá XP, nível nem nota de pronúncia.</p></section>`;
 const t=conversationStep(c,speakingStep),value=answers[speakingStep]||'',feedback=speakingReveal&&value?reflection(t,value):null;
 const checklist=speakingChecklist(c)[speakingStep];
 return `<section class="speaking-workshop"><div class="speaking-toolbar">${btn('speaking-back','← Conversas','btn secondary')}<span class="speaking-level">${esc(c.level)}</span></div><div class="speaking-head"><small>${esc(c.setting)} · Você é ${esc(c.role)}</small><h1>${esc(c.title)}</h1><p>${esc(c.objective)}</p><div class="speaking-progress" role="progressbar" aria-valuemin="1" aria-valuemax="${c.turns.length}" aria-valuenow="${speakingStep+1}" aria-label="Turno ${speakingStep+1} de ${c.turns.length}"><span style="width:${(speakingStep+1)/c.turns.length*100}%"></span></div><strong>Turno ${speakingStep+1} de ${c.turns.length}</strong></div><article class="speaking-partner"><div class="speaking-speaker">🎧 <span>${esc(t.speaker)}</span></div><blockquote lang="en">${esc(t.line)}</blockquote>${btn('speaking-hear','▶ Ouvir fala','btn secondary')}<p>Escute a fala e responda em inglês. A voz é a do seu aparelho.</p></article><article class="speaking-reply"><h2>Sua resposta</h2><p>${esc(t.task)}</p><details><summary>Preciso de uma dica</summary><p>${esc(t.tip)}</p></details><label for="speaking-text" class="speaking-label">O que você diria?</label><textarea id="speaking-text" rows="4" maxlength="1000" lang="en" ${speakingReveal?'readonly':''} placeholder="Escreva ou dite sua resposta em inglês…">${esc(value)}</textarea><div class="speaking-input-tools">${btn('speaking-mic','🎙 Ditar resposta','btn secondary')}${btn('speaking-stop-mic','■ Parar microfone','btn secondary')}${btn('speaking-hear-mine','▶ Ouvir minha resposta','btn secondary')}${btn('speaking-record-start','⏺ Gravar minha voz','btn secondary')}${btn('speaking-record-stop','■ Encerrar gravação','btn secondary')}</div><div class="speaking-record-area" id="speaking-record-area">${recordingUrl?`<audio controls src="${attributes(recordingUrl)}" aria-label="Ouvir sua gravação"></audio><p>A gravação é temporária e fica só neste aparelho. Ela não é enviada nem entra no backup.</p>`:''}</div><p class="speaking-record-status" role="status" id="speaking-record-status">${speakingRecording?'Gravando…':'Grave e ouça sua fala para comparar. O app não avalia sua pronúncia.'}</p><p class="speaking-status" role="status" aria-live="polite">${esc(speakingNotice||'Se o ditado não funcionar, é só digitar.')}</p>${feedback?`<section class="speaking-feedback" aria-label="Compare sua resposta"><h3>Compare e aprimore sua resposta</h3><p><strong>Exemplo possível:</strong> <span lang="en">${esc(feedback.example)}</span></p><p>${feedback.noticed.length?'Expressões encontradas: '+esc(feedback.noticed.join(', '))+'.':'Não identifiquei as expressões de referência no texto.'} ${feedback.other.length?'Você também pode experimentar: '+esc(feedback.other.join(', '))+'.':''}</p><small>${esc(feedback.note)}</small>${btn('speaking-edit','✎ Ajustar minha resposta','btn secondary')}</section>`:''}
 ${feedback?speakingRehearsal(c,speakingStep,value):''}
 ${speakingStep===0&&feedback?`<section class="speaking-branch"><h3>Como deseja continuar?</h3><p>Escolha uma direção para a conversa. Não há uma opção certa: a próxima fala será diferente.</p><div class="speaking-branch-options">${[['classic','Seguir conversa original','Continue como antes.'],['alternate',alternatePaths[c.id].label,alternatePaths[c.id].description]].map(([path,label,description])=>`<button type="button" data-action="speaking-path" data-path="${path}" aria-pressed="${speakingPath(c)===path}" class="speaking-branch-option ${speakingPath(c)===path?'selected':''}"><strong>${esc(label)}</strong><small>${esc(description)}</small></button>`).join('')}</div></section>`:''}
 ${speakingStep>0?`<p class="speaking-route-hint">Rumo da conversa: <strong>${esc(speakingPath(c)==='alternate'?alternatePaths[c.id].label:'Conversa original')}</strong></p>`:''}
 ${feedback?`<details class="speaking-self-check"><summary>Confira sua resposta (opcional)</summary><p>Marque o que você conferiu. Não é uma nota automática.</p>${RUBRICS[c.level].map((label,i)=>`<button type="button" class="speaking-check ${checklist[i]?'checked':''}" role="checkbox" aria-checked="${checklist[i]}" data-action="speaking-check" data-criterion="${i}"><span aria-hidden="true">${checklist[i]?'☑':'□'}</span> ${esc(label)}</button>`).join('')}</details>`:''}
 <div class="speaking-actions">${btn('speaking-prev','← Anterior','btn secondary',speakingStep===0?'disabled':'')}${speakingReveal?btn('speaking-next',speakingStep===c.turns.length-1?'Ver revisão final →':'Próximo turno →','btn primary'):btn('speaking-save','Salvar e comparar →','btn primary')}</div></article></section>`;
}

function writingSaved(task,part){return state.writing?.[writingKey(task.id,part)]||'';}
function writingStatus(task){return writingSaved(task,'revision')?'Reescrita salva':writingSaved(task,'draft')?'Primeira versão salva':'Ainda não começado';}
function renderWriting(){if(hasOficinas())return office?office.render('write'):'';
 if(hasFrenchAteliers())return renderFrenchWriting();
 if(!String(course().locale||'').toLowerCase().startsWith('en'))return `<div class="page-heading"><div><span class="eyebrow">✎ ESCRITA</span><h1>Oficinas de escrita em inglês</h1><p>Este conjunto de propostas está disponível apenas para inglês. Outros idiomas terão oficinas próprias quando seus cursos estiverem completos.</p></div></div>${btn('nav','Ver meus idiomas →','btn primary','data-route="cursos"')}`;
 if(!writingTaskId){
  const selected=writingTasks.filter(t=>writingLevel==='todos'||t.level===writingLevel);
  return `<div class="page-heading"><div><span class="eyebrow">✎ ESCRITA</span><h1>Escreva. Releia. Reescreva.</h1><p>Pratique textos em situações reais, de A1 a C2. Compare sua primeira versão com a reescrita e aprenda a revisar com autonomia.</p></div>${freeChip()}</div><section class="writing-intro"><strong>A escrita melhora com revisão.</strong><p>Escolha uma proposta, escreva uma primeira versão e depois reescreva. O app mostra o tamanho e a organização do texto, mas não corrige a gramática nem dá nota.</p></section><div class="writing-filters video-filters" role="group" aria-label="Filtrar propostas por nível">${['todos',...writingLevels].map(l=>btn('writing-filter',l==='todos'?'Todos os níveis':l,`btn ${writingLevel===l?'primary':'secondary'}`,`data-level="${l}" aria-pressed="${writingLevel===l}"`)).join('')}</div><div class="writing-task-grid">${selected.map(t=>`<article class="writing-task-card"><div class="writing-task-top"><span class="speaking-level">${t.level}</span><small>${esc(writingStatus(t))}</small></div><h2>${esc(t.title)}</h2><p>${esc(t.situation)}</p><div class="writing-task-meta">${esc(t.genre)} · ${t.min}–${t.max} palavras sugeridas</div>${btn('writing-open',writingSaved(t,'draft')?'Continuar minha escrita →':'Começar a escrever →','btn primary wide',`data-id="${t.id}"`)}</article>`).join('')}</div>`;
 }
 const t=getWritingTask(writingTaskId);if(!t){writingTaskId=null;return renderWriting();}
 const draft=writingSaved(t,'draft'),revised=writingSaved(t,'revision'),reflection=writingSaved(t,'reflection'),checks=getWritingChecks(writingSaved(t,'checks'));
 const hasDraft=!!draft;
 const analysis=hasDraft?analyzeComposition(t,revised||draft):null;
 const changes=revised?compareCompositions(draft,revised):null;
 return `<section class="writing-workshop"><div class="speaking-toolbar">${btn('writing-back','← Todas as propostas','btn secondary')}<span class="speaking-level">${t.level}</span></div>
 <header class="writing-workshop-head"><span class="eyebrow">${esc(t.genre)}</span><h1>${esc(t.title)}</h1><p>${esc(t.situation)}</p><div class="writing-prompt"><strong>Sua missão</strong><p>${esc(t.task)}</p></div><p class="muted small writing-length">Tamanho sugerido: ${t.min} a ${t.max} palavras. Não há limite de tempo nem nota.</p></header>
 <div class="writing-workspace-grid"><aside class="writing-plan"><h2>Planeje seu texto</h2><ol>${t.plan.map(p=>`<li>${esc(p)}</li>`).join('')}</ol><details><summary>Ver um texto modelo</summary><p lang="en" class="writing-model">${esc(t.model)}</p><small>É uma referência de organização, não a única resposta possível. Tente escrever antes de abrir.</small></details></aside>
 <section class="writing-draft-section"><h2>1. Sua primeira versão</h2><label for="writing-first">Escreva em inglês</label><textarea id="writing-first" rows="9" maxlength="5500" lang="en" placeholder="Comece por aqui…">${esc(draft)}</textarea><p class="writing-meter" id="writing-first-count" aria-live="polite">${wordTotal(draft)} palavras</p><div class="writing-actions">${btn('writing-save-draft',hasDraft?'Atualizar primeira versão':'Salvar primeira versão','btn primary')}</div></section></div>
 ${hasDraft?`<section class="writing-revision-section"><h2>2. Reescreva com mais clareza</h2><p>Depois de revisar o conteúdo e a organização, crie uma segunda versão. Sua primeira versão continuará preservada para comparação.</p><label for="writing-second">Minha versão revisada</label><textarea id="writing-second" rows="10" maxlength="5500" lang="en" placeholder="Reescreva aqui. Não precisa ser perfeito.">${esc(revised)}</textarea><p class="writing-meter" id="writing-second-count" aria-live="polite">${wordTotal(revised)} palavras</p><div class="writing-actions">${btn('writing-save-revision',revised?'Atualizar revisão':'Salvar reescrita','btn primary')}</div></section>`:''}
 <section class="writing-reflection"><h2>3. Confira seu texto</h2><p>Marque o que você já fez. O app não confere estes itens. Para uma correção de verdade, peça a um professor para ler.</p><div class="writing-checks">${t.criteria.map((criterion,i)=>`<button type="button" class="writing-check ${checks[i]?'checked':''}" role="checkbox" aria-checked="${checks[i]}" data-action="writing-check" data-index="${i}"><span aria-hidden="true">${checks[i]?'☑':'□'}</span>${esc(criterion)}</button>`).join('')}</div><label for="writing-reflection">O que vou melhorar na próxima tentativa?</label><textarea id="writing-reflection" maxlength="1500" rows="3" placeholder="Escreva o que você vai revisar e quando…">${esc(reflection)}</textarea>${btn('writing-save-reflection','Salvar minha reflexão','btn secondary')}</section>
 ${analysis?`<section class="writing-feedback writing-diagnostic" aria-label="Leitura técnica do texto"><h2>O que observar na sua escrita</h2><p class="muted small">O app só procura alguns sinais no texto. Ele não acha erros de gramática, não confere as fontes e não avalia seu nível.</p><ul>${analysis.observations.map(item=>`<li>${esc(item)}</li>`).join('')}</ul>${analysis.longSentences.length?`<details><summary>Localizar frases extensas (${analysis.longSentences.length})</summary><ol>${analysis.longSentences.map(s=>`<li><span lang="en">${esc(s.excerpt)}</span>… <small>(${s.words} palavras)</small></li>`).join('')}</ol></details>`:''}<p class="muted small">Faltar um marcador não quer dizer que está errado, e ter um não quer dizer que a ideia está bem defendida.</p></section>`:''}
 ${changes?`<section class="writing-feedback writing-diff" aria-label="Mudanças entre versões"><h2>O que mudou entre as versões?</h2><div class="writing-diff-stats"><span><strong>${changes.firstWords}</strong> palavras antes</span><span><strong>${changes.revisedWords}</strong> depois</span><span><strong>${changes.added}</strong> ocorrências adicionadas</span><span><strong>${changes.removed}</strong> ocorrências retiradas</span></div><p>${changes.unchanged?'As duas versões são idênticas. Experimente uma mudança concreta com base no roteiro.':`Diferença total: ${changes.wordDelta>0?'+':''}${changes.wordDelta} palavras. As contagens comparam ocorrências, não a qualidade das mudanças.`}</p>${changes.newTerms.length?`<p>Palavras novas que apareceram na reescrita: <span lang="en">${esc(changes.newTerms.join(', '))}</span>.</p>`:''}<p class="muted small">A comparação não avalia se as alterações melhoraram o inglês. Verifique isso com os critérios da atividade.</p></section>`:''}
 ${revised?`<section class="writing-compare"><h2>Compare suas versões</h2><p>Leia as duas versões e observe o que mudou na clareza, nas evidências e na organização.</p><div class="writing-compare-columns"><article><h3>Primeira versão</h3><p lang="en">${esc(draft)}</p></article><article><h3>Reescrita</h3><p lang="en">${esc(revised)}</p></article></div><p class="muted small">O app compara os textos, mas não dá nota de gramática, de coerência nem de nível.</p></section>`:''}
 </section>`;
}

function renderSourcePlayer(e){
 const p=mediaPlayback(e);if(!p)return '';
 if(activeSourceMediaId!==e.id)return btn('source-media-open','▶ Carregar player','btn secondary',`data-id="${attributes(e.id)}"`);
 const label=attributes(e.title);
 const player=p.provider==='youtube'
  ? `<iframe src="${attributes(embedUrl(p))}" title="${label}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`
  : p.format==='audio-iframe'
   ? `<iframe class="source-podcast-frame" src="${attributes(p.src)}" title="${label}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>`
  : p.format==='audio'
   ? `<audio controls preload="none" src="${attributes(p.src)}" aria-label="${label}"></audio>`
   : `<video controls playsinline preload="metadata" src="${attributes(p.src)}" aria-label="${label}"></video>`;
 return `<div class="source-media-player">${player}<p class="muted small">Se não carregar, abra o link da fonte abaixo.</p>${btn('source-media-close','Fechar player','btn secondary')}</div>`;
}
function renderSources(){
 const lang=courseLang(course().locale),all=mediaForLang(lang),list=filterMediaForLang(lang,{kind:sourceKind,level:sourceLevel});
 const kindLabel={news:'Notícias',audiobook:'Audiolivro',library:'Biblioteca',video:'Vídeo',audio:'Áudio',course:'Curso',music:'Música',podcast:'Podcast'};
 const head=`<div class="page-heading"><div><span class="eyebrow">◎ FONTES ABERTAS</span><h1>Escuta e leitura reais em ${esc(langWord())}</h1><p>Músicas, vídeos, podcasts e leituras abrem no site original quando você toca para ouvir. Cada site pode ter anúncios ou bloqueio por região. Nada é copiado para o app.</p></div>${freeChip()}</div>`;
 if(!all.length)return head+`<div class="video-intro"><strong>Ainda sem fontes verificadas para este idioma.</strong><p>Só entram aqui fontes cuja página foi aberta e cuja condição de uso foi registrada. Contribuições são bem-vindas (arquivo open-media-catalog.js).</p></div>`;
 const kindChoices=['todos',...MEDIA_KINDS.filter(k=>all.some(e=>e.kind===k))];
 const levelChoices=['todos',...levels];
 const controls=(values,selected,action,labelKey,aria)=>`<div class="video-filters" role="group" aria-label="${aria}">${values.map(k=>btn(action,esc(labelKey(k)),k===selected?'btn primary':'btn secondary',`data-value="${attributes(k)}" aria-pressed="${k===selected}"`)).join('')}</div>`;
 const filters=controls(kindChoices,sourceKind,'source-kind-filter',k=>k==='todos'?'Todas as mídias':kindLabel[k],'Filtrar mídias por categoria')+
 controls(levelChoices,sourceLevel,'source-level-filter',k=>k==='todos'?'Todos os níveis':k,'Filtrar mídias por nível')+
 `<p class="muted small" role="status">${list.length} de ${all.length} mídias</p>`;
 return head+`<div class="video-intro"><strong>Como estudar</strong><ol class="study-steps"><li>Abra a fonte.</li><li>Faça a tarefa antes, durante e depois.</li><li>Escreva um resumo seu.</li></ol><p>Os níveis são só uma sugestão.</p></div>${filters}${!list.length?`<p class="muted">Nenhuma mídia com estes filtros. Escolha outra categoria ou nível.</p>`:''}<h2 class="sr-only">Lista de fontes</h2><div class="videos-grid">${list.map(e=>`<article class="video-card"><div class="video-top"><span class="chip">${esc(kindLabel[e.kind]||e.kind)} · ${esc(e.levels.length>1?e.levels[0]+' a '+e.levels[e.levels.length-1]:e.levels.join(''))}</span></div><h3>${esc(e.title)}</h3><p class="muted small">${esc(e.note||'')}</p><details><summary>Tarefas sugeridas</summary><ol class="video-prompts">${e.prompts.map(x=>`<li>${esc(x)}</li>`).join('')}</ol></details><details class="video-license"><summary>Licença e origem</summary><p class="muted small">${esc(e.license)} · conferido em ${esc(e.verifiedAt)}</p></details>${renderSourcePlayer(e)}<p class="video-external"><a href="${attributes(e.url)}" target="_blank" rel="noopener noreferrer">Abrir ${esc(e.source)} ↗</a></p></article>`).join('')}</div>`;
}
function renderMusic(){if(course().id!==sampleCourses[0].id)return `<div class="page-heading"><div><span class="eyebrow">SÓ NO CURSO DE INGLÊS</span><h1>Atividades complementares de inglês</h1><p>Esta parte existe só no curso de inglês. No seu curso, a teoria, os exercícios com áudio e a escrita estão em Aprender e Praticar.</p></div></div><div class="practice-main">${btn('nav','Ir para Praticar →','btn primary','data-route="praticar"')}${btn('nav','Ver idiomas','btn secondary','data-route="cursos"')}</div>`;
 const watched=state.videoWatched||{};
 if(activeSongId){
  const song=curatedSongs.find(s=>s.id===activeSongId);if(!song){activeSongId=null;return renderMusic();}
  const media={videoId:song.videoId};
  return `<div class="video-page"><div class="back-link">${btn('song-back','← Biblioteca de músicas','btn text')}</div><div class="page-heading"><div><span class="eyebrow">♫ MÚSICA · NÍVEL ${esc(song.level)}</span><h1>${esc(song.title)}</h1><p>${esc(song.artist)} · ${esc(song.topic)}</p></div></div><section class="video-learning-panel"><h2>Objetivo da atividade</h2><p>${esc(song.objective)}</p><p class="muted small">Ouça pelo menos duas vezes. Na segunda, veja a letra no site oficial do artista, se houver.</p></section>
  <div class="youtube-frame-area">${songActivated?`<iframe title="Música no YouTube — ${attributes(song.title)}" src="${attributes(embedUrl(media))}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`:`<div class="video-consent"><div class="video-play-symbol">♫</div><h2>Ouvir pelo YouTube</h2><p>O player externo carrega somente após seu toque. É necessário ter internet e o vídeo pode conter publicidade do YouTube.</p>${btn('song-play','▶ Carregar música','btn primary')}</div>`}</div>
  <p class="video-external"><a href="${attributes(watchUrl(media))}" target="_blank" rel="noopener noreferrer">Abrir no YouTube ↗</a> · <a href="${attributes(song.lyricsUrl)}" target="_blank" rel="noopener noreferrer">Ver letra na fonte autorizada ↗</a></p>
  ${mediaQuizMarkup(song,'song')}
  <section class="video-learning-panel"><h2>Escreva do seu jeito</h2><ol class="video-prompts">${song.prompts.map(x=>`<li>${esc(x)}</li>`).join('')}</ol><label for="music-notes"><strong>Palavras novas e o que entendi</strong></label><textarea id="music-notes" maxlength="6000" placeholder="Escreva sua interpretação com suas palavras. Não copie a letra."></textarea><div class="video-actions">${btn('song-save-notes','Salvar minhas respostas','btn primary')}${btn('song-mark-watched',watched[song.id]?'✓ Já ouvido':'✓ Marcar como ouvido','btn secondary')}</div><p class="muted small">O app não traz as letras completas nem cópias das gravações. O teste não libera níveis.</p></section></div>`;
 }
 const list=curatedSongs.filter(s=>songLevel==='todos'||songLevel===s.level);
 return `<div class="page-heading"><div><span class="eyebrow">♫ ESCUTA E INTERPRETAÇÃO</span><h1>Inglês com músicas de verdade.</h1><p>Aprenda novas palavras e expressões ouvindo músicas em inglês.</p></div>${freeChip()}</div><div class="video-intro"><strong>Como estudar</strong><ol class="study-steps"><li>Ouça sem letra.</li><li>Ouça de novo com a letra, no site da música, se houver.</li><li>Responda ao teste.</li><li>Explique o tema com suas palavras.</li></ol><p>Os níveis são só uma sugestão.</p></div><div class="video-filters" role="group" aria-label="Filtrar músicas por nível">${[['todos','Todos'],...levels.map(x=>[x,x])].map(([k,v])=>btn('song-filter',esc(v),songLevel===k?'btn primary':'btn secondary',`data-level="${k}" aria-pressed="${songLevel===k}"`)).join('')}</div><div class="videos-grid">${list.map(song=>`<article class="video-card"><div class="video-top"><span class="video-level">${esc(song.level)}</span><span>${watched[song.id]?'✓ Ouvido':'♫ YouTube'}</span></div><h2>${esc(song.title)}</h2><p class="video-channel">${esc(song.artist)} · ${esc(song.topic)}</p><p>${esc(song.objective)}</p><div class="video-card-footer">${btn('song-open','Ouvir e responder →','btn primary',`data-id="${attributes(song.id)}"`)}</div></article>`).join('')}</div><p class="video-legal muted small">As letras e gravações pertencem a seus titulares. Consultamos fontes oficiais para redigir perguntas inéditas. Não copiamos letras nem baixamos músicas.</p>`;
}
function saveListeningNotes(v){
 if(!v)return;
 state.writing=state.writing||{};
 for(const stage of ['before','evidence','after']){
  const field=document.getElementById(`listening-${stage}`);
  if(field)state.writing[noteKey(v,stage)]=sanitizeListeningNote(field.value);
 }
}
function archiveStorageKey(entry,kind){return `archive:${entry.id}:${kind}`;}
function captureArchiveNotes(entry){
 if(!entry)return;
 state.writing=state.writing||{};
 const notes=document.getElementById('archive-notes');
 if(notes)state.writing[archiveStorageKey(entry,'notes')]=notes.value.slice(0,4000);
 if(entry.type==='spoken')for(const kind of ['before','evidence','summary',...(['C1','C2'].includes(entry.level)?['claim','limits','transfer']:[])]){
  const field=document.getElementById(`archive-${kind}`);
  if(field)state.writing[archiveStorageKey(entry,kind)]=field.value.slice(0,2500);
 }
}
function activeArchive(){return archiveById(activeArchiveId);}
function archiveQuizRecord(entry){try{const rec=JSON.parse(state.writing?.[archiveStorageKey(entry,'quiz')]||'null');return rec?.answers&&gradeArchiveQuestions(entry,rec.answers)?rec:null;}catch{return null;}}
function archiveQuizResult(entry){if(archiveReviewIndices)return null;const record=archiveQuizRecord(entry);return record?gradeArchiveQuestions(entry,record.answers):null;}
function archiveSavedAttempts(entry){
 const rows=readArchiveAttempts(state.writing?.[archiveStorageKey(entry,'attempts')]);
 if(rows.length)return rows;
 const old=archiveQuizRecord(entry);
 if(old)try{return [archiveAttempt(entry,old.answers,Array.isArray(old.indices)?old.indices:null,old.at)];}catch{}
 return [];
}
function archiveRecordAttempt(entry,answers,indices,at){
 const key=archiveStorageKey(entry,'attempts');
 // Migração não destrutiva: conserva a última tentativa da versão anterior.
 if(!readArchiveAttempts(state.writing[key]).length){const old=archiveQuizRecord(entry);if(old){
  const legacy=archiveAttempt(entry,old.answers,Array.isArray(old.indices)?old.indices:null,old.at);
  state.writing[key]=appendArchiveAttempt(state.writing[key],legacy);
 }}
 const attempt=archiveAttempt(entry,answers,indices,at);
 state.writing[key]=appendArchiveAttempt(state.writing[key],attempt);
 return attempt;
}
// Curso francês: acervo separado do inglês, com ordem conteúdo → pergunta → opções.
function renderFrenchArchive(){
 const saved=state.writing||{};
 if(frListeningId){const e=frenchListeningById(frListeningId);if(!e){frListeningId=null;return renderFrenchArchive();}
  const key=frenchStudyKey('listen',e.id,'notes');const done=Boolean(saved[frenchStudyKey('listen',e.id,'done')]);
  return `<div class="page-heading"><div><span class="eyebrow">${e.mediaType==='musica'?'MÚSICA E VÍDEO FRANCÊS':'ESCUTA FRANCESA'} · ${esc(e.level)}</span><h1>${esc(e.title)}</h1><p>${esc(e.context)}</p></div></div>
  <section class="white-panel archive-detail">${btn('fr-listen-back','← Voltar ao acervo','btn secondary')}
  <h2>Conteúdo para ouvir</h2><p><strong>${esc(e.format)}.</strong> ${esc(e.focus)}</p>
  <p><a class="btn primary" href="${attributes(e.source)}" target="_blank" rel="noopener noreferrer">Abrir áudio/vídeo e transcrição na TV5MONDE ↗</a></p>
  ${e.sourceLevel?`<p class="muted small"><strong>Classificação da fonte: ${esc(e.sourceLevel)}.</strong> ${e.level!==e.sourceLevel?`A tarefa autoral é proposta como ${esc(e.level)}, sem reclassificar a fonte.`:'A atividade mantém a classificação editorial da fonte.'} ${e.sourceRegion?esc(e.sourceRegion)+'. Isso não indica o sotaque de quem fala.':''}</p>`:''}
  <p class="muted small">A mídia está no site da fonte, precisa de internet e pode sair do ar. O app não copia o áudio, o vídeo nem a transcrição. O lugar mostrado não garante o sotaque de cada voz.</p>
  ${e.theory?`<details class="creator-preferences theory-music"><summary>${e.mediaType==='musica'?'Teoria para escutar a música':'Preparação linguística e leitura crítica'} — ${esc(e.theory.concept)}</summary><h3>${esc(e.theory.concept)}</h3><p>${esc(e.theory.explain)}</p><p><strong>Contraste:</strong> ${esc(e.theory.contrast)}</p><p><strong>Aplicação:</strong> ${esc(e.theory.practice)}</p></details>`:''}
  <h2>Depois de ouvir</h2><ol class="archive-prompts">${e.prompts.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>
  <label for="fr-listening-notes">O que entendi e o que vou revisar</label><textarea id="fr-listening-notes" rows="6" maxlength="3500" lang="fr" placeholder="Resuma em francês ou português o que entendeu, depois confira na transcrição oficial.">${esc(saved[key]||'')}</textarea>
  ${['B2','C1','C2'].includes(e.level)?`<h3>Suas anotações (opcional)</h3><p class="muted small">Escreva o que entendeu, o que ouviu que confirma isso e o que ainda ficou em dúvida. O app não dá nota.</p>
  ${[['hypothesis','Minha hipótese antes de conferir','O que entendi sem a transcrição?'],['evidence','Evidência após conferir a fonte','Qual fala, dado ou cena sustenta a interpretação?'],['limits','Limites ou alternativa','O que permanece incerto ou admite outra explicação?']].map(([field,label,placeholder])=>`<label for="fr-listening-${field}">${label}</label><textarea id="fr-listening-${field}" rows="3" maxlength="2500" placeholder="${placeholder}">${esc(saved[frenchStudyKey('listen',e.id,field)]||'')}</textarea>`).join('')}`:''}
  <div class="archive-actions">${btn('fr-listen-save','Salvar observações','btn primary')}${btn('fr-listen-done',done?'✓ Escuta revisada — atualizar':'Marcar como escuta revisada','btn secondary')}${btn('fr-listen-export','↓ Baixar meu diário de escuta','btn secondary')}</div>
  <p class="muted small">${done?'Revisão registrada neste aparelho.':'Não revisada ainda.'} O app não dá nota e isso não vale como certificado.</p></section>`;
 }
 if(frSoundId){const e=frenchSoundById(frSoundId);if(!e){frSoundId=null;return renderFrenchArchive();}
  const stored=saved[frenchStudyKey('sound',e.id,'answer')];const answered=stored!==undefined&&Number.isInteger(Number(stored))&&Number(stored)>=0&&Number(stored)<=3;
  const chosen=answered?Number(stored):frSoundChoice;
  return `<div class="page-heading"><div><span class="eyebrow">OFICINA DE SONS · ${esc(e.level)}</span><h1>${esc(e.topic)}</h1></div></div>
  <section class="white-panel archive-detail">${soundReturnLessonId?btn('sound-return-lesson','← Voltar à lição','btn secondary'):''}${btn('fr-sound-back','← Voltar ao acervo','btn secondary')}
  <h2>1. Observe e escute</h2><p>${esc(e.content)}</p>
  <div class="archive-actions">${btn('fr-sound-hear','♫ Ouvir exemplo A','btn secondary','data-which="a"')}${btn('fr-sound-hear','♫ Ouvir exemplo B','btn secondary','data-which="b"')}</div>
  <p class="muted small" lang="fr">A: ${esc(e.exampleA)} · B: ${esc(e.exampleB)}</p>
  <p class="muted small">Voz do aparelho em francês, se ele tiver. Ela não serve de modelo exato de pronúncia. A atividade confere se você entendeu a ideia, não se distingue os sons de ouvido.</p>
  ${shortcutLegend('sound','choice')}<fieldset class="reading-question"><legend>2. ${esc(e.question)}</legend>
  ${e.choices.map((v,i)=>`<button data-action="fr-sound-choice" data-choice="${i}" class="reading-option ${chosen===i?'selected':''} ${answered&&e.answer===i?'expected':''}" aria-pressed="${chosen===i}" ${answered?'disabled':''}>${esc(v)}</button>`).join('')}</fieldset>
  ${answered?`<p class="reading-feedback" role="status"><strong>${Number(stored)===e.answer?'✓ Resposta correta':'↻ Reforce este ponto'}</strong> · ${esc(e.explanation)}</p>${btn('fr-sound-retry','Refazer esta questão','btn secondary')}`:btn('fr-sound-grade','Verificar resposta','btn primary',Number.isInteger(chosen)?'':'disabled')}
  </section>`;
 }
 const entries=frenchListening.filter(e=>(frLibraryLevel==='todos'||e.level===frLibraryLevel)&&(frMediaFilter==='todos'||(frMediaFilter==='musica'?e.mediaType==='musica':e.mediaType!=='musica')));
 const phonetics=frenchSounds.filter(e=>frLibraryLevel==='todos'||e.level===frLibraryLevel);
 return `<div class="page-heading"><div><span class="eyebrow">FRANCÊS · ESCUTA E PRONÚNCIA</span><h1>Ouça com atenção. Depois interprete.</h1><p>Gravações de gente de verdade, abertas na fonte oficial, e oficinas para treinar os sons do francês.</p></div></div>
 <details class="white-panel archive-about"><summary><h2>Dois tipos de estudo</h2><span class="muted small">Escuta real e oficina de sons</span></summary><p><strong>Escuta real:</strong> abre áudio e transcrição na TV5MONDE, com internet, e deixa você anotar neste aparelho o que entendeu. <strong>Oficina de sons:</strong> apresenta a explicação antes da pergunta, com exemplos em áudio, se quiser, e explicação de cada resposta.</p><p class="muted small">Disponibilidade, licenças e sotaques individuais não são garantidos. Os níveis são só uma sugestão.</p></details>
 <div class="video-filters" role="group" aria-label="Filtrar nível do francês">${[['todos','Todos'],...levels.map(l=>[l,l])].map(([v,label])=>btn('fr-library-level',esc(label),frLibraryLevel===v?'btn primary':'btn secondary',`data-level="${v}" aria-pressed="${frLibraryLevel===v}"`)).join('')}</div>
 <div class="video-filters" role="group" aria-label="Filtrar tipo de mídia francesa">${[['todos','Todas as mídias'],['musica','Músicas'],['video','Vídeos e entrevistas']].map(([v,label])=>btn('fr-library-media',label,frMediaFilter===v?'btn primary':'btn secondary',`data-kind="${v}" aria-pressed="${frMediaFilter===v}"`)).join('')}</div>
 <section class="simple-section"><h2>Áudios, vídeos e músicas (${entries.length})</h2><div class="videos-grid">${entries.map(e=>`<article class="video-card"><span class="video-level">${esc(e.level)} · ${e.mediaType==='musica'?'♫ Música / vídeo':'▶ Áudio / vídeo'}</span>${e.sourceLevel&&e.sourceLevel!==e.level?`<p class="muted small">Fonte ${esc(e.sourceLevel)} · tarefa de extensão ${esc(e.level)}</p>`:''}<h3>${esc(e.title)}</h3><p>${esc(e.context)}</p><p>${esc(e.focus)}</p>${saved[frenchStudyKey('listen',e.id,'done')]?'<p>✓ Revisada</p>':''}${btn('fr-listen-open',e.mediaType==='musica'?'Explorar música →':'Estudar áudio →','btn primary',`data-id="${attributes(e.id)}"`)}</article>`).join('')||'<p>Nenhuma escuta neste nível, por enquanto.</p>'}</div></section>
 <section class="simple-section"><h2>Oficinas de sons (${phonetics.length})</h2><div class="videos-grid">${phonetics.map(e=>`<article class="video-card"><span class="video-level">${esc(e.level)}</span><h3>${esc(e.topic)}</h3><p>${esc(e.content)}</p>${saved[frenchStudyKey('sound',e.id,'answer')]!==undefined?'<p>✓ Respondida</p>':''}${btn('fr-sound-open','Praticar conceito →','btn secondary',`data-id="${attributes(e.id)}"`)}</article>`).join('')||'<p>Nenhuma oficina neste nível.</p>'}</div></section>`;
}

function cultureRecord(item){return cultureAttempt(item,state.writing);}
function captureCultureProduction(){
 if(!hasCulturePage()||!cultureId||cultureFor!==course().id)return;
 const field=document.getElementById('culture-production-text');if(!field)return;
 const text=String(field.value||'').slice(0,4500);
 const key=cultureKey(cultureId,'production');if((state.writing||{})[key]!==text){state.writing||={};state.writing[key]=text;persist();}
}
function renderCulture(){
 if(!hasCulturePage())return `<section class="white-panel"><h1>Léxico e cultura</h1><p>Estas oficinas existem no inglês, no francês e no espanhol.</p>${btn('nav','Selecionar idioma','btn secondary','data-route="cursos"')}</section>`;
 if(cultureFor!==course().id)return `<p class="muted" role="status">Carregando as oficinas…</p>`;
 const cl=hasSpanishGrammar()?{eyebrow:'ESPANHOL',lang:'es',name:'espanhol',placeholder:'Escribe en español…'}:hasEnglishExtras()?{eyebrow:'INGLÊS',lang:'en',name:'inglês',placeholder:'Write in English…'}:{eyebrow:'FRANCÊS',lang:'fr',name:'francês',placeholder:'Écrivez en français…'};
 if(!cultureId){
  const items=frenchCultureModules.filter(m=>(cultureLevel==='todos'||cultureLevel===m.level)&&(cultureKind==='todos'||cultureKind===m.kind));
  const kinds=[['todos','Todos'],['cotidiano','Cotidiano'],['profissional','Profissional'],['lexico','Palavras'],['pragmatica','Jeito de dizer'],['cultura','Cultura'],['literatura','Literatura']];
  return `<section class="page-heading"><div><span class="eyebrow">${cl.eyebrow} · LÉXICO E CULTURA</span><h1>Palavras em contexto. Sentido de verdade.</h1><p>Textos e diálogos para entender palavras, situações e cultura, com perguntas explicadas e um texto curto para você escrever. Não dá nível nem conclui lições.</p></div>${freeChip()}</section>
  <div class="speaking-filters" role="group" aria-label="Filtrar nível cultural">${['todos',...levels].map(l=>btn('culture-level',l==='todos'?'Todos':l,cultureLevel===l?'btn primary':'btn secondary',`data-level="${l}" aria-pressed="${cultureLevel===l}"`)).join('')}</div>
  <div class="speaking-filters" role="group" aria-label="Filtrar tipo de conteúdo">${kinds.map(([k,t])=>btn('culture-kind',t,cultureKind===k?'btn primary':'btn secondary',`data-kind="${k}" aria-pressed="${cultureKind===k}"`)).join('')}</div>
  <div class="grammar-grid">${items.map(m=>{const record=cultureRecord(m),result=record?gradeCulture(m,record.answers):null;return `<article class="grammar-tile"><span class="speaking-level">${esc(m.level)} · ${esc(((kinds.find(k=>k[0]===m.kind)||[0,m.kind])[1]).toLowerCase())}</span><h2>${esc(m.title)}</h2><p>${esc(m.goal)}</p><span class="grammar-tile-state">${result?`Última verificação: ${result.correct}/3 · ${result.total-result.correct} para revisar`:'Disponível para estudo'}</span>${btn('culture-open',record?'Rever atividade →':'Ler e praticar →','btn primary wide',`data-id="${attributes(m.id)}"`)}</article>`;}).join('')}</div>${items.length?'':'<p class="white-panel" role="status">Sem atividades neste filtro.</p>'}<p class="muted small">As histórias foram criadas para o app e são ficção. Uma história não descreve um povo inteiro. Para falar de cultura em geral, procure fontes confiáveis.</p>`;
 }
 const m=cultureById(cultureId);if(!m){cultureId=null;return renderCulture();}
 const attempt=cultureRecord(m),result=attempt?gradeCulture(m,attempt.answers):null;
 return `<section class="grammar-detail culture-detail">
  <div>${cultureReturnLessonId?btn('culture-return-lesson','← Voltar à lição','btn secondary'):btn('culture-back','← Todas as oficinas','btn secondary')} ${cultureReturnLessonId?btn('culture-back','Ver todas as oficinas','btn secondary'):''}</div>
  <header class="grammar-title"><span class="speaking-level">${esc(m.level)} · ${esc(m.kind)}</span><h1>${esc(m.title)}</h1><p>${esc(m.goal)}</p></header>
  <article class="white-panel grammar-theory"><h2>1. Leia antes de responder</h2><p class="culture-guide">${esc(m.guide)}</p><div class="culture-passage" lang="${attributes(cl.lang)}" tabindex="0">${esc(m.passage)}</div>
  <div class="culture-glossary"><h3>Palavras úteis</h3><dl>${m.glossary.map(x=>`<div><dt lang="${attributes(cl.lang)}">${esc(x.fr)}</dt><dd>${esc(x.pt)}</dd></div>`).join('')}</dl></div>
  ${btn('culture-hear',`♫ Ouvir texto em ${cl.name}`,'btn secondary')}<p class="muted small">A leitura usa a voz do seu aparelho, não uma gravação de pessoa. Sem internet, a voz pode mudar.</p></article>
  <section class="white-panel grammar-practice"><h2>2. Agora responda</h2><p class="muted small">As perguntas se referem ao texto acima, não a suposições externas.</p>
  ${m.questions.map((q,i)=>`<fieldset class="reading-question"><legend>${i+1}. ${esc(q.prompt)}</legend>${q.choices.map((choice,j)=>{const selected=attempt?attempt.answers[i]===j:cultureSelections[i]===j;return `<button type="button" class="reading-option ${selected?'selected':''} ${result&&j===q.answer?'expected':''}" data-action="culture-choice" data-index="${i}" data-choice="${j}" aria-pressed="${selected}" ${result?'disabled':''}>${esc(choice)}</button>`;}).join('')}${result?`<p class="reading-feedback"><strong>${result.feedback[i].correct?'✓ Correta':'↻ Reveja este trecho'}</strong> · ${esc(q.why)}</p>`:''}</fieldset>`).join('')}
  ${result?`<p class="grammar-score" role="status">${result.correct}/${result.total} respostas corretas. Isso não vale como certificado.</p>${btn('culture-retry','Refazer questões','btn secondary')}`:btn('culture-grade','Verificar respostas','btn primary',m.questions.every((_,i)=>Number.isInteger(cultureSelections[i]))?'':'disabled')}<div class="keyboard-shortcuts"><span><kbd>1</kbd>–<kbd>4</kbd> Próxima questão</span><span><kbd>Enter</kbd> Corrigir quando completo</span><span><kbd>Tab</kbd> Navegar</span><span><kbd>Esc</kbd> Voltar</span></div></section>
  <section class="white-panel grammar-production"><h2>3. Escreva e revise</h2><p>${esc(m.production)}</p><label for="culture-production-text">Meu texto em ${cl.name} (sem nota automática)</label><textarea id="culture-production-text" rows="6" lang="${attributes(cl.lang)}" maxlength="4500" placeholder="${cl.placeholder}">${esc(state.writing?.[cultureKey(m.id,'production')]||'')}</textarea>
  <details class="grammar-review"><summary>O que conferir no seu texto</summary><ul>${m.reviewPoints.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details><div class="archive-actions">${btn('culture-save','Salvar texto','btn primary')}${btn('culture-export','↓ Baixar esta oficina','btn secondary')}</div><p class="muted small">Fica salvo neste aparelho, entra no backup e vai para a sua conta, se você tiver uma.</p></section>
 </section>`;
}
function grammarRecord(item){try{const v=JSON.parse(state.writing?.[grammarKey(item.id,'attempt')]||'null');return v?.version===1&&Array.isArray(v.answers)&&v.answers.length===item.questions.length&&v.answers.every(x=>Number.isInteger(x)&&x>=0&&x<=3)?v:null;}catch{return null;}}
function renderGrammar(){
 if(!hasFrenchAteliers()&&!hasEnglishExtras()&&!hasSpanishGrammar())return `<section class="white-panel"><h1>Gramática aplicada</h1><p>Estas oficinas existem no inglês, no francês e no espanhol.</p>${btn('nav','Escolher idioma','btn primary','data-route="cursos"')}</section>`;
 if(grammarFor!==course().id)return `<p class="muted" role="status">Carregando as oficinas…</p>`;
 const gl=hasSpanishGrammar()?{eyebrow:'GRAMÁTICA DO ESPANHOL',lang:'es',name:'espanhol',ph:'Escribe tu respuesta en español…',title:'Oficina de gramática do espanhol'}:hasEnglishExtras()?{eyebrow:'GRAMÁTICA DO INGLÊS',lang:'en',name:'inglês',ph:'Write your answer in English…',title:'Oficina de gramática do inglês'}:{eyebrow:'GRAMÁTICA FRANCESA',lang:'fr',name:'francês',ph:'Écrivez votre réponse en français…',title:'Oficina de gramática francesa'};
 const incorrectCount=item=>{const record=grammarRecord(item);return record?item.questions.filter((q,i)=>q.answer!==record.answers[i]).length:0;};
 const allMistakes=grammarModules.reduce((n,item)=>n+incorrectCount(item),0);
 const show=grammarModules.filter(x=>(grammarLevel==='todos'||x.level===grammarLevel)&&(!grammarOnlyMistakes||incorrectCount(x)>0));
 if(!grammarId)return `<div class="page-heading"><div><span class="eyebrow">${gl.eyebrow} · A1–C2</span><h1>Entenda a regra. Use em contexto.</h1><p>${grammarModules.length} oficinas do A1 ao C2, com teoria em português, exemplos em ${gl.name} e comparação com o português. Cada uma tem questões e um texto curto para você escrever. Não substituem as lições da trilha nem dão nível.</p></div>${freeChip()}</div><div class="speaking-filters" role="group" aria-label="Filtrar nível gramatical">${['todos',...GRAMMAR_LEVELS].map(l=>btn('grammar-level',l==='todos'?'Todos':l,grammarLevel===l?'btn primary':'btn secondary',`data-level="${l}" aria-pressed="${grammarLevel===l}"`)).join('')}</div><div class="grammar-revision-filter">${btn('grammar-mistakes',`Revisar erros (${allMistakes})`,grammarOnlyMistakes?'btn primary':'btn secondary',`aria-pressed="${grammarOnlyMistakes}" ${!allMistakes&&!grammarOnlyMistakes?'disabled':''}`)}<span class="muted small">${allMistakes?'Mostra só as oficinas em que você errou alguma questão.':'Quando você errar uma questão, a oficina dela aparece aqui.'}</span></div><div class="grammar-grid">${show.map(m=>{const a=grammarRecord(m);return `<article class="grammar-tile"><span class="speaking-level">${esc(m.level)}</span><h2>${esc(m.title)}</h2><p>${esc(m.objective)}</p><span class="grammar-tile-state">${a?`${gradeGrammar(m,a.answers).correct}/3 questões verificadas${incorrectCount(m)>0?` · ${incorrectCount(m)} para revisar`:' · sem erros'}`:'Pronta para estudar'}</span>${btn('grammar-open',a?'Revisar gramática →':'Estudar e praticar →','btn primary wide',`data-id="${attributes(m.id)}"`)}</article>`;}).join('')}</div>${show.length?'':`<p class="white-panel grammar-empty" role="status">${grammarOnlyMistakes?'Nenhum erro registrado neste filtro. Altere o nível ou desative “Revisar erros”.':'Nenhuma oficina neste filtro.'}</p>`}<p class="muted small">Todo o texto e as questões destas oficinas são originais.${hasFrenchAteliers()?' Os livros enviados são referências bibliográficas de organização dos tópicos, não material reproduzido aqui.':''}</p>`;
 const m=grammarById(grammarId);if(!m){grammarId=null;return renderGrammar();}
 const prev=grammarRecord(m),grade=prev?gradeGrammar(m,prev.answers):null;
 return `<section class="grammar-detail">${grammarReturnLessonId?btn('grammar-return-lesson','← Voltar à lição','btn secondary'):btn('grammar-back','← Voltar aos assuntos','btn secondary')}${grammarReturnLessonId?btn('grammar-back','Ver todas as oficinas','btn secondary'):''}<header class="grammar-title"><span class="speaking-level">${esc(m.level)}</span><h1>${esc(m.title)}</h1><p>${esc(m.objective)}</p></header>
 <article class="white-panel grammar-theory"><h2>1. Entenda a ideia</h2><p>${esc(m.theory)}</p><h3>Exemplos em contexto</h3><div class="grammar-examples">${m.examples.map(x=>`<div><strong lang="${gl.lang}">${esc(x.fr)}</strong><span>${esc(x.pt)}</span>${btn('grammar-hear','♫ Ouvir exemplo','btn secondary',`data-fr="${attributes(x.fr)}"`)}</div>`).join('')}</div><h3>Compare com o português</h3><p>${esc(m.contrast)}</p><div class="grammar-warning"><strong>⚑ Erro frequente</strong><p>${esc(m.pitfall)}</p></div></article>
 <section class="white-panel grammar-practice"><h2>2. Pratique o que aprendeu</h2><p class="muted small">As três perguntas têm somente uma resposta adequada ao contexto apresentado. A explicação aparece depois da correção.</p>${m.questions.map((q,i)=>`<fieldset class="reading-question"><legend>${i+1}. ${esc(q.prompt)}</legend>${q.choices.map((choice,j)=>{const selected=prev?prev.answers[i]===j:grammarSelections[i]===j;return `<button type="button" class="reading-option ${selected?'selected':''} ${grade&&j===q.answer?'expected':''}" data-action="grammar-choice" data-index="${i}" data-choice="${j}" aria-pressed="${selected}" ${grade?'disabled':''}>${esc(choice)}</button>`;}).join('')}${grade?`<p class="reading-feedback"><strong>${grade.feedback[i].correct?'✓ Correta':'↻ Revise este ponto'}</strong> · ${esc(q.why)}</p>`:''}</fieldset>`).join('')}${grade?`<p class="grammar-score" role="status">${grade.correct} de ${grade.total} respostas corretas. Esse resultado vale só para estas questões.</p>${btn('grammar-retry','Refazer as três questões','btn secondary')}`:btn('grammar-grade','Verificar minhas respostas','btn primary',m.questions.every((_,i)=>Number.isInteger(grammarSelections[i]))?'':'disabled')}</section>
 <section class="white-panel grammar-production"><h2>3. Faça sozinho</h2><p>${esc(m.production)}</p><label for="grammar-production-text">Minha resposta em ${gl.name} (sem correção automática)</label><textarea id="grammar-production-text" rows="5" maxlength="4500" lang="${gl.lang}" placeholder="${gl.ph}">${esc(state.writing?.[grammarKey(m.id,'production')]||'')}</textarea><div class="archive-actions">${btn('grammar-save','Salvar meu texto','btn primary')}${btn('grammar-export','↓ Baixar esta oficina','btn secondary')}</div>${m.reviewPoints?.length?`<details class="grammar-review"><summary>Critérios para revisar meu texto</summary><ul>${m.reviewPoints.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="muted small">Use esta lista para conferir seu texto. O app não corrige.</p></details>`:''}<p class="muted small">Sua resposta entra no backup e, se você tiver conta, é salva nela. Para uma correção de verdade, peça a um professor para ler.</p></section></section>`;
}

const archiveModeLabels=Object.freeze({'todos':'Todos os formatos','street-interviews':'Entrevistas de rua','guided-interview':'Entrevista guiada','prepared-story':'Relato preparado','unclassified':'Sem formato declarado'});
function renderSoundDetail(){
 const S=soundLab(),saved=state.writing||{};const e=S.byId(enSoundId);if(!e){enSoundId=null;return renderArchive();}
  const stored=saved[S.key(e.id,'answer')];const answered=stored!==undefined&&Number.isInteger(Number(stored))&&Number(stored)>=0&&Number(stored)<=3;
  const chosen=answered?Number(stored):enSoundChoice;
  return `<div class="page-heading"><div><span class="eyebrow">OFICINA DE SONS · ${esc(e.level)}</span><h1>${esc(e.topic)}</h1></div></div>
  <section class="white-panel archive-detail">${soundReturnLessonId?btn('sound-return-lesson','← Voltar à lição','btn secondary'):''}${btn('en-sound-back','← Voltar ao acervo','btn secondary')}
  <h2>1. Observe e escute</h2><p>${esc(e.content)}</p>
  <div class="archive-actions">${btn('en-sound-hear','♫ Ouvir exemplo A','btn secondary','data-which="a"')}${btn('en-sound-hear','♫ Ouvir exemplo B','btn secondary','data-which="b"')}</div>
  <p class="muted small" lang="${S.lang}">A: ${esc(e.exampleA)} · B: ${esc(e.exampleB)}</p>
  <p class="muted small">Voz do aparelho (${S.voice}), se ele tiver. Ela não mede sua pronúncia. A atividade confere se você entendeu a ideia, não como você fala.</p>
  <fieldset class="reading-question"><legend>2. ${esc(e.question)}</legend>
  ${e.choices.map((v,i)=>`<button data-action="en-sound-choice" data-choice="${i}" class="reading-option ${chosen===i?'selected':''} ${answered&&e.answer===i?'expected':''}" aria-pressed="${chosen===i}" ${answered?'disabled':''}>${esc(v)}</button>`).join('')}</fieldset>
  ${answered?`<p class="reading-feedback" role="status"><strong>${Number(stored)===e.answer?'✓ Resposta correta':'↻ Reforce este ponto'}</strong> · ${esc(e.explanation)}</p>${btn('en-sound-retry','Refazer esta questão','btn secondary')}`:btn('en-sound-grade','Verificar resposta','btn primary',Number.isInteger(chosen)?'':'disabled')}
  </section>`;
}
function renderSpanishSounds(){
 if(enSoundId)return renderSoundDetail();
 const S=soundLab(),saved=state.writing||{},levels=['A1','A2','B1','B2','C1','C2'];
 const list=S.list.filter(e=>archiveLevel==='todos'||e.level===archiveLevel);
 return `<div class="page-heading"><div><span class="eyebrow">ESPANHOL · SONS E PRONÚNCIA</span><h1>Os sons do espanhol para quem fala português.</h1><p>Explicação antes da pergunta e exemplos para ouvir com a voz do navegador.</p></div></div>
 <div class="video-filters" role="group" aria-label="Filtrar nível das oficinas de sons">${[['todos','Todos os níveis'],...levels.map(l=>[l,l])].map(([level,label])=>btn('archive-level',esc(label),archiveLevel===level?'btn primary':'btn secondary',`data-level="${level}" aria-pressed="${archiveLevel===level}"`)).join('')}</div>
 ${soundListSection(S,saved,list)}`;
}
function soundListSection(S,saved,list){
 return `<section class="simple-section"><h2>Oficinas de sons do ${S.name} (${list.length})</h2><p class="muted small">Os sons que mais confundem quem fala português, do A1 ao C2. A resposta fica no aparelho e entra no backup.</p><div class="videos-grid">${list.map(e=>`<article class="video-card"><span class="video-level">${esc(e.level)}</span><h3>${esc(e.topic)}</h3><p>${esc(e.content)}</p>${saved[S.key(e.id,'answer')]!==undefined?'<p>✓ Respondida</p>':''}${btn('en-sound-open','Praticar conceito →','btn secondary',`data-id="${attributes(e.id)}"`)}</article>`).join('')}</div></section>`;
}
function renderArchive(){
 if(hasFrenchAteliers())return renderFrenchArchive();
 if(hasSpanishGrammar())return renderSpanishSounds();
 if(!hasEnglishExtras())return `<section class="white-panel"><h1>Acervo complementar de inglês</h1><p>Os materiais deste acervo são específicos de inglês. Escolha o curso de inglês para acessá-los.</p>${btn('nav','Ver idiomas','btn primary','data-route="cursos"')}</section>`;
 const saved=state.writing||{};
 if(enSoundId)return renderSoundDetail();
 if(activeArchiveId){const e=activeArchive();if(!e){activeArchiveId=null;return renderArchive();}
 const graded=archiveQuizResult(e),record=archiveQuizRecord(e),attempts=archiveSavedAttempts(e),notes=saved[archiveStorageKey(e,'notes')]||'',rubric=readArchiveRubric(saved[archiveStorageKey(e,'rubric')]);
 if(graded&&archiveAnswers.length!==e.questions?.length)archiveAnswers=graded.feedback.map(x=>x.received);
 const selectedIndices=archiveReviewIndices||null;
 const gradedIndices=Array.isArray(record?.indices)?record.indices:null;
 const resultScope=gradedIndices?.length?gradedIndices:[...Array(e.questions?.length||0).keys()];
 const scopeCorrect=graded?resultScope.filter(i=>graded.feedback[i]?.correct).length:0;
 const missed=graded?archiveMissedIndices(e,record.answers):[];
 const relistenKey=archiveStorageKey(e,'relisten'),relisten=readArchiveReListen(saved[relistenKey]);
 return `<div class="page-heading"><div><span class="eyebrow">ACERVO E ESCUTA · ${esc(e.level)}</span><h1>${esc(e.title)}</h1><p>${esc(e.creator)} · ${esc(e.year)}</p></div></div>
 <section class="white-panel archive-detail">${btn('archive-back','← Voltar ao acervo','btn secondary')}
 <h2>O que você vai aprender</h2><p>${esc(e.objective)}</p>${e.type==='spoken'?`<p class="muted small"><strong>Origem do material:</strong> ${esc(e.origin||'NASA · EUA')}. A instituição de origem não comprova, por si só, o sotaque de cada participante.</p>`:''}
 ${e.speechMode?`<section class="archive-provenance" aria-label="Proveniência da gravação"><h2>Como esta fala foi gravada</h2><p><strong>Formato:</strong> ${esc(archiveModeLabels[e.speechMode])} · <strong>Duração:</strong> ${esc(e.duration)} · <strong>Veiculação:</strong> ${esc(e.broadcastYear||'data original não confirmada')}</p><p><strong>Participantes:</strong> ${esc(e.speakerContext)}</p><p class="muted small">O formato e a região identificados pela fonte não dizem qual é o sotaque de cada pessoa nem o nível de quem fala.</p>${e.contentNote?`<p class="archive-content-note">${esc(e.contentNote)}</p>`:''}</section>`:''}
 <div class="archive-rights"><strong>Direitos e proveniência:</strong> ${esc(e.rights)}<p><a href="${attributes(e.rightsSource)}" rel="noopener noreferrer" target="_blank">Conferir documentação dos direitos ↗</a></p></div>
 ${e.type==='text'?`<h2>Trecho original (inglês)</h2><blockquote class="archive-excerpt" lang="en">${esc(e.excerpt)}</blockquote><div class="archive-actions">${btn('archive-hear','♫ Ouvir trecho','btn secondary')} ${btn('archive-hear-slow','♫ Ouvir devagar','btn secondary')}</div><p class="muted small">Trecho curto sem tradução incorporada. Consulte o texto integral na fonte antes de citá-lo ou reproduzi-lo em outro material.</p>`:
 `<p class="muted small">Esta é uma atividade externa. O site não baixa nem redistribui a mídia, e sua reprodução depende da fonte e de internet. ${e.type==='film'?'Filme mudo: atividade visual, não teste de escuta.':''}</p>`}
 ${e.type==='spoken'?`<section class="archive-listening"><h2>Gravação real, com transcrição conferida</h2><p><strong>Trecho a estudar:</strong> ${esc(e.segment)}</p><p class="muted small">O áudio ou vídeo e a transcrição estão no site da fonte. Ouça primeiro sem ler e veja a transcrição depois de responder. O app não guarda gravações de outros sites, então precisa de internet para tocar.</p></section>`:''}
 <p><a class="btn primary archive-external" href="${attributes(e.source)}" target="_blank" rel="noopener noreferrer">${e.type==='text'?'Ler obra na fonte original':e.type==='spoken'?'Ouvir na fonte original':'Abrir mídia no acervo de origem'} ↗</a></p>
 <h2>Atividades de estudo</h2><ol class="archive-prompts">${e.prompts.map(prompt=>`<li>${esc(prompt)}</li>`).join('')}</ol>
 ${['text','spoken'].includes(e.type)?`<section class="archive-questions"><h2>${e.type==='spoken'?'Compreensão do áudio':'Compreensão do trecho'}</h2>
 ${selectedIndices?`<p class="archive-review-notice" role="status">Revisão dirigida: responda novamente apenas ${selectedIndices.length} ${selectedIndices.length===1?'questão incorreta':'questões incorretas'}. O resultado anterior continua no histórico.</p>`:''}
 ${e.questions.map((q,i)=>selectedIndices&&!selectedIndices.includes(i)?'':`<fieldset class="reading-question"><legend>${i+1}. ${esc(q.prompt)}</legend>${q.choices.map((c,j)=>`<button class="reading-option ${archiveAnswers[i]===j?'selected':''} ${graded&&j===q.correctIndex?'expected':''}" data-action="archive-choice" data-index="${i}" data-choice="${j}" aria-pressed="${archiveAnswers[i]===j}" ${graded?'disabled':''}>${esc(c)}</button>`).join('')}${graded?`<p class="reading-feedback"><strong>${graded.feedback[i].correct?'✓ Correta':'↻ Revisar'}</strong> · ${esc(q.explanation)}</p>`:''}</fieldset>`).join('')}
 ${graded?`<p class="archive-score">${gradedIndices?'Revisão dos erros':'Resultado da tentativa'}: ${scopeCorrect} de ${resultScope.length} ${resultScope.length===1?'questão correta':'questões corretas'}. Isso não certifica um nível.</p><div class="archive-actions">${missed.length?btn('archive-retry-errors',`Revisar ${missed.length} ${missed.length===1?'erro':'erros'}`,'btn primary'):''}${btn('archive-retry','Refazer todas as perguntas','btn secondary')}</div>`:btn('archive-grade',selectedIndices?'Corrigir revisão dos erros':'Corrigir interpretação','btn primary',archiveAnswers.length!==e.questions.length||archiveAnswers.some(x=>!Number.isInteger(x))?'disabled':'')}
 ${attempts.length?`<details class="archive-history"><summary>Histórico local de tentativas (${attempts.length})</summary><ol>${[...attempts].reverse().slice(0,6).map(a=>`<li>${esc(new Date(a.at).toLocaleDateString('pt-BR'))} · ${a.mode==='errors'?'Revisão dos erros':'Tentativa completa'} · ${a.correct}/${a.total}</li>`).join('')}</ol><p class="muted small">Este histórico só mostra seus resultados. Não dá nota nem XP.</p></details>`:''}</section>`:''}
 ${e.type==='spoken'?`<section class="archive-review-plan" aria-label="Agenda de reescuta"><h2>Agenda pessoal de reescuta</h2><p class="muted small">Opcional. Fica neste aparelho e entra no backup. Sugere ouvir de novo depois de 1, 3, 7 e 14 dias. O app não manda lembretes.</p><p role="status"><strong>${esc(archiveReListenLabel(saved[relistenKey]))}</strong></p><div class="archive-actions">${relisten?btn('archive-relisten-done','Concluí uma nova escuta','btn primary'):btn('archive-relisten-start','Programar próxima escuta','btn primary')}${relisten?btn('archive-relisten-cancel','Remover programação','btn secondary'):''}</div></section>`:''}
 ${e.type==='spoken'&&['C1','C2'].includes(e.level)?`<section class="archive-listening-log archive-critical" aria-label="Análise crítica avançada"><h2>Análise crítica em inglês · extensão C1/C2</h2><p class="muted small">Tarefa opcional: vá além dos detalhes do áudio. O app não avalia esta resposta.</p>${[['claim','Central claim / position: what does a speaker argue?'],['limits','Evidence and limitations: what is actually supported?'],['transfer','Transfer or counterargument: how would you apply or question it?']].map(([kind,label])=>`<label for="archive-${kind}">${esc(label)}</label><textarea id="archive-${kind}" lang="en" rows="4" maxlength="2500" placeholder="Develop your response in English…">${esc(saved[archiveStorageKey(e,kind)]||'')}</textarea>`).join('')}</section>`:''}
 ${e.type==='spoken'&&['C1','C2'].includes(e.level)?`<section class="archive-self-review" aria-label="Confira sua resposta"><h2>Confira sua resposta</h2><p class="muted small">Escolha a opção que mais parece com o que você escreveu. É só para você acompanhar: o app não compara com a transcrição e não dá nota.</p>${ARCHIVE_RUBRIC.map(item=>`<fieldset class="archive-rubric-item"><legend>${esc(item.label)}</legend><div class="archive-rubric-options">${ARCHIVE_RUBRIC_STAGES.map((label,stage)=>btn('archive-rubric',esc(label),rubric[item.id]===stage?'btn primary':'btn secondary',`data-criterion="${item.id}" data-stage="${stage}" aria-pressed="${rubric[item.id]===stage}"`)).join('')}</div></fieldset>`).join('')}<details class="archive-rubric-next"><summary>O que revisar na próxima escuta?</summary><ul>${(archiveRubricNextSteps(saved[archiveStorageKey(e,'rubric')]).length?archiveRubricNextSteps(saved[archiveStorageKey(e,'rubric')]):['Você indicou evidência em todos os critérios. Peça a outra pessoa para conferir seu texto com a gravação original.']).map(step=>`<li>${esc(step)}</li>`).join('')}</ul></details></section>`:''}
 ${e.type==='spoken'?`<section class="archive-listening-log" aria-label="Diário de escuta"><h2>Diário de escuta</h2><p class="muted small">Anote o que espera ouvir, o que ouviu e um resumo seu. Fica salvo neste aparelho e entra no backup. O app não dá nota.</p>${[['before','Antes de ouvir'],['evidence','O que você ouviu'],['summary','Resumo em inglês']].map(([kind,label])=>`<label for="archive-${kind}">${label}</label><textarea id="archive-${kind}" rows="3" maxlength="2500" placeholder="Escreva suas observações…">${esc(saved[archiveStorageKey(e,kind)]||'')}</textarea>`).join('')}</section>`:''}
 <section class="archive-notebook"><h2>Meu caderno</h2><label for="archive-notes">Anote palavras, o que percebeu e um resumo seu</label><textarea id="archive-notes" rows="5" maxlength="4000" placeholder="Escreva o que entendeu, suas dúvidas e o que no áudio confirma isso…">${esc(notes)}</textarea><div class="archive-actions">${btn('archive-save','Salvar anotações','btn primary')} ${btn('archive-mark','Marcar como consultado','btn secondary')} ${e.type==='spoken'?btn('archive-export','↓ Baixar esta atividade','btn secondary'):''}</div>
 <p class="muted small">Suas anotações ficam neste aparelho e entram no backup. Marcar como consultado não dá XP.</p></section></section>`;
 }
 const list=archiveEntries.filter(e=>(archiveKind==='todos'||e.type===archiveKind)&&(archiveLevel==='todos'||e.level===archiveLevel)&&(archiveRegion==='todos'||(e.type==='spoken'&&(e.origin||'NASA · EUA')===archiveRegion))&&(archiveMode==='todos'||(e.type==='spoken'&&(e.speechMode||'unclassified')===archiveMode))&&(!archiveDueOnly||isArchiveReListenDue(saved[archiveStorageKey(e,'relisten')])));
 const spokenOrigins=[...new Set(archiveEntries.filter(e=>e.type==='spoken').map(e=>e.origin||'NASA · EUA'))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 const consulted=entry=>!!saved[archiveStorageKey(entry,'seen')];
 const dueCount=archiveEntries.filter(e=>e.type==='spoken'&&isArchiveReListenDue(saved[archiveStorageKey(e,'relisten')])).length;
 return `<div class="page-heading"><div><span class="eyebrow">LIVROS, PODCASTS, FILMES E MÚSICA</span><h1>Acervo de estudo</h1><p>Pratique inglês com obras antigas e materiais de instituições reconhecidas, sempre consultando a fonte.</p></div></div>
 <details class="white-panel archive-about"><summary><h2>Como funciona a seleção</h2><span class="muted small">Obras livres, links externos e direitos</span></summary><p>Trechos curtos de livros antigos podem ser lidos aqui. Há podcasts e conversas de NASA, VOA, ABC Education e British Council, com perguntas autorais e referência à transcrição na fonte. Audiolivros, filmes, podcasts e músicas são abertos em seus acervos de origem: não redistribuímos gravações, legendas ou traduções de terceiros. Um recurso gratuito na internet <strong>não é necessariamente livre para copiar</strong>.</p><p class="muted small">Nem tudo neste catálogo está em domínio público. ABC Education e British Council preservam direitos sobre seus conteúdos: o aplicativo oferece somente links externos e perguntas próprias. Para redistribuir materiais no Brasil, confirme separadamente direitos sobre a obra, edição, gravação e execução.</p></details>
 <div class="video-filters" role="group" aria-label="Filtrar tipo de material">${[['todos','Todos'],...Object.entries(ARCHIVE_TYPES)].map(([kind,label])=>btn('archive-kind',esc(label),archiveKind===kind?'btn primary':'btn secondary',`data-kind="${kind}" aria-pressed="${archiveKind===kind}"`)).join('')}</div>
 <div class="video-filters" role="group" aria-label="Filtrar nível do acervo">${[['todos','Todos os níveis'],...levels.map(l=>[l,l])].map(([level,label])=>btn('archive-level',esc(label),archiveLevel===level?'btn primary':'btn secondary',`data-level="${level}" aria-pressed="${archiveLevel===level}"`)).join('')}</div>
 <div class="video-filters" role="group" aria-label="Filtrar origem das conversas">${[['todos','Todas as origens'],...spokenOrigins.map(r=>[r,r])].map(([region,label])=>btn('archive-region',esc(label),archiveRegion===region?'btn primary':'btn secondary',`data-region="${attributes(region)}" aria-pressed="${archiveRegion===region}"`)).join('')}</div>
 <div class="video-filters" role="group" aria-label="Filtrar formato de fala">${Object.entries(archiveModeLabels).map(([mode,label])=>btn('archive-mode',esc(label),archiveMode===mode?'btn primary':'btn secondary',`data-mode="${mode}" aria-pressed="${archiveMode===mode}"`)).join('')}</div>
 <div class="video-filters" role="group" aria-label="Mostrar revisões de escuta pendentes">${btn('archive-due-only',`Só reescutas pendentes (${dueCount})`,archiveDueOnly?'btn primary':'btn secondary',`aria-pressed="${archiveDueOnly}"`)}</div>
 <div class="videos-grid">${list.map(e=>`<article class="video-card"><div class="video-top"><span class="video-level">${esc(e.level)}</span><span>${consulted(e)?'✓ Consultado':esc(ARCHIVE_TYPES[e.type])}</span></div><h2>${esc(e.title)}</h2><p class="video-channel">${esc(e.creator)} · ${esc(e.year)}</p>${isArchiveReListenDue(saved[archiveStorageKey(e,'relisten')])?'<p class="archive-card-meta"><strong>↻ Reescuta pendente</strong></p>':''}${e.speechMode?`<p class="archive-card-meta">${esc(archiveModeLabels[e.speechMode])} · ${esc(e.duration)} · ${esc(e.origin)}</p>`:''}<p>${esc(e.objective)}</p><div class="video-card-footer">${btn('archive-open','Estudar material →','btn primary',`data-id="${attributes(e.id)}"`)}</div></article>`).join('')||'<p>Nenhuma obra nesse filtro.</p>'}</div>
 ${enSounds.length?soundListSection(soundLab(),saved,enSounds.filter(e=>archiveLevel==='todos'||e.level===archiveLevel)):''}
 <p class="muted small">Sugestões de nível e atividades são editoriais. Nem a licença, nem a avaliação do aluno, nem a disponibilidade de serviços externos são garantidas por este catálogo.</p>`;
}
function renderVideos(){if(course().id!==sampleCourses[0].id)return `<div class="page-heading"><div><span class="eyebrow">SÓ NO CURSO DE INGLÊS</span><h1>Atividades complementares de inglês</h1><p>Esta parte existe só no curso de inglês. No seu curso, a teoria, os exercícios com áudio e a escrita estão em Aprender e Praticar.</p></div></div><div class="practice-main">${btn('nav','Ir para Praticar →','btn primary','data-route="praticar"')}${btn('nav','Ver idiomas','btn secondary','data-route="cursos"')}</div>`;
 const list=videosCatalog();const watched=state.videoWatched||{};
 if(activeVideoId){const v=selectedVideo();if(!v){activeVideoId=null;videoActivated=false;return renderVideos();}
 const noteKey=`youtube:${v.videoId}`;
 const prompts=(v.prompts||[]).slice(0,5);
 const guide=getListeningGuide(v);
 return `<div class="video-page"><div class="back-link">${btn('video-back','← Biblioteca de vídeos','btn text')}</div><div class="page-heading"><div><span class="eyebrow">▶ CONVERSA REAL · ${esc(v.level)}</span><h1>${esc(v.title)}</h1><p>${esc(v.channel)} · ${esc(v.topic)} · Nível sugerido ${esc(v.level)}</p></div></div>
 <section class="video-learning-panel"><h2>Antes de assistir</h2><p>${esc(v.objective)}</p><p><strong>Preparação:</strong> ${esc(guide.before)}</p><label for="listening-before"><strong>O que eu acho que vou ouvir</strong></label><textarea id="listening-before" maxlength="2500" rows="3" placeholder="Anote o que você acha que vai ouvir, em inglês ou português…"></textarea><p class="muted small">Assista primeiro sem legendas, depois reveja com as legendas, quando disponíveis pelo criador.</p></section>
 <div class="youtube-frame-area">${videoActivated?`<iframe title="Reprodutor do YouTube — ${attributes(v.title)}" src="${attributes(embedUrl(v))}" loading="lazy" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`:`<div class="video-consent"><div class="video-play-symbol" aria-hidden="true">▶</div><h2>Reproduzir pelo YouTube</h2><p>O vídeo será carregado de um serviço externo. É necessário ter internet. Ao reproduzir, o YouTube poderá receber informações da sua navegação.</p>${btn('video-play','▶ Carregar vídeo','btn primary')}</div>`}</div>
 <p class="video-external"><a href="${attributes(watchUrl(v))}" target="_blank" rel="noopener noreferrer">Abrir vídeo diretamente no YouTube ↗</a> ${v.transcriptUrl&&/^https:\/\//.test(v.transcriptUrl)?`<a href="${attributes(v.transcriptUrl)}" target="_blank" rel="noopener noreferrer">Consultar transcrição ou material oficial ↗</a>`:''} <span>· Se o vídeo não abrir aqui, use os links.</span></p>
 <section class="video-learning-panel"><h2>Escute com atenção aos detalhes</h2><p><strong>Procure evidências:</strong> ${esc(guide.evidence)}</p><label for="listening-evidence"><strong>Que trechos ou ideias confirmam o que você entendeu?</strong></label><textarea id="listening-evidence" maxlength="2500" rows="3" placeholder="Anote a ideia em suas palavras e o momento aproximado do vídeo…"></textarea><p class="muted small">Não é necessário copiar a transcrição. Uma observação própria é suficiente.</p></section>
 ${mediaQuizMarkup(v,'video')}
 <section class="video-learning-panel"><h2>Depois de assistir</h2><p><strong>Aplicação:</strong> ${esc(guide.after)}</p><label for="listening-after"><strong>Meu resumo e o que ainda preciso revisar</strong></label><textarea id="listening-after" maxlength="2500" rows="3" placeholder="O que você concluiu depois de ouvir de novo?"></textarea><p>Responda por escrito e confira você mesmo. Aqui não há nota automática, porque o app não consegue avaliar sua compreensão de verdade.</p><ol class="video-prompts">${prompts.map(q=>`<li>${esc(q)}</li>`).join('')}</ol><label for="video-notes"><strong>Minhas respostas e vocabulário</strong></label><textarea id="video-notes" maxlength="6000" placeholder="Escreva suas respostas em inglês, expressões novas e dúvidas…"></textarea><div class="video-actions">${btn('video-save-notes','Salvar roteiro e anotações','btn primary')}${btn('video-mark-watched',watched[v.id]?'✓ Já assistido':'✓ Marcar como assistido','btn secondary')}</div><p class="muted small">Suas anotações ficam neste aparelho e entram no backup. Assistir não libera níveis nem unidades.</p></section></div>`;
 }
 const displayed=list.filter(v=>videoLevel==='todos'||v.level===videoLevel);
 return `<div class="page-heading"><div><span class="eyebrow">▶ PRÁTICA DE ESCUTA</span><h1>Conversas com pessoas de verdade.</h1><p>Ouça diferentes falantes, compreenda situações reais e pratique com perguntas.</p></div>${freeChip()}</div><div class="video-intro"><strong>Como aproveitar melhor</strong><ol class="study-steps"><li>Assista sem legendas.</li><li>Veja de novo com legendas, se houver.</li><li>Responda às perguntas e anote as expressões novas.</li></ol><p>Os níveis são só uma sugestão.</p></div>
 <div class="video-filters" role="group" aria-label="Filtrar vídeos por nível">${[['todos','Todos'],...levels.map(l=>[l,l])].map(([key,label])=>btn('video-filter',esc(label),videoLevel===key?'btn primary':'btn secondary',`data-level="${attributes(key)}" aria-pressed="${videoLevel===key}"`)).join('')}</div>
 <div class="videos-grid">${displayed.length?displayed.map(v=>`<article class="video-card"><div class="video-top"><span class="video-level">${esc(v.level)}</span><span>${(state.videoWatched||{})[v.id]?'✓ Assistido':'▶ YouTube'}</span></div><h2>${esc(v.title)}</h2><p class="video-channel">${esc(v.channel)} · ${esc(v.topic)}</p><p>${esc(v.objective)}</p><div class="video-card-footer">${btn('video-open','Assistir e praticar →','btn primary',`data-id="${attributes(v.id)}"`)}${v.custom?btn('video-remove','Remover','btn secondary',`data-id="${attributes(v.id)}"`):''}</div></article>`).join(''):'<p class="muted">Ainda não há vídeos neste nível. Você pode adicionar um abaixo.</p>'}</div>
 <details class="video-editor"><summary>+ Adicionar vídeo do YouTube ao meu catálogo</summary><div class="video-editor-body"><p>Use só vídeos públicos do YouTube que possam ser abertos em outros sites. Você mesmo preenche o título e os detalhes. Sua lista fica salva neste aparelho.</p><div class="video-editor-grid"><label>URL ou ID<input id="video-url" placeholder="https://www.youtube.com/watch?v=..." maxlength="240"></label><label>Título<input id="video-title" maxlength="130" placeholder="Nome da conversa"></label><label>Canal / autor<input id="video-channel" maxlength="90" placeholder="Criador original"></label><label>Nível sugerido<select id="video-level">${levels.map(l=>`<option value="${l}">${l}</option>`).join('')}</select></label><label class="video-editor-full">O que praticar<input id="video-objective" maxlength="400" placeholder="O que o estudante vai praticar?"></label></div>${btn('video-add','Adicionar ao catálogo','btn primary')}<p class="muted small">Para indexação automática em grande escala, seria necessária outra etapa de curadoria, análise de qualidade e controle de vídeos removidos.</p></div></details>
 <p class="video-legal muted small">Os vídeos são de quem os criou e tocam pelo YouTube. O app não guarda o vídeo nem as legendas, e um vídeo pode sair do ar.</p>`;
}
function explainTag(c){if(PT_PACKS[c.id]?.length===6)return 'Em português · A1 ao C2';if(c.merged)return `Começa em português, segue em ${c.language.toLowerCase()} até o C2`;if(c.coverage==='starter')return 'Em português · primeiras lições';if(c.coverage!=='immersion')return new Set((c.units||[]).map(u=>u.level)).size>=6?'Em português · A1 ao C2':'Em português';if(/^pt/i.test(c.locale))return 'Em português';if(PT_PACKS[c.id])return `A1 em português, depois em ${c.language.toLowerCase()}`;if(EN_PACKS[c.id])return `Explicações em ${c.language.toLowerCase()}, ${/de|fr/.test(c.locale)?'vocabulário e exemplos':'exemplos'} em inglês`;return /^en/i.test(c.locale)?'Explicações em inglês':`Explicações em ${c.language.toLowerCase()}`;}
let courseQuery='';
function courseList(){const rank=c=>c.coverage==='immersion'&&!c.merged&&!PT_PACKS[c.id]&&!/^pt/i.test(c.locale)?1:0;
 const row=c=>{const all=c.units.length?allLessons(c).length:c.lessonCount||0,done=completedMap(state.sessions,c.id,state.waivers||[],state.mastery||{},c.units).size,on=course().id===c.id&&!firstVisit();return `<button class="course-row ${on?'chosen':''}" data-action="select-course" data-id="${attributes(c.id)}" data-q="${attributes(normalise(`${c.title} ${c.language} ${c.region||''}`))}" ${!all?'disabled':''} ${on?'aria-current="true"':''}><span class="course-flag" aria-hidden="true">${esc(c.flag||'🌍')}</span><span class="course-row-text"><strong>${esc(c.title.replace(' · Imersão',''))}</strong><small>${builtInCourse(c)&&!isReleased(c.id)?'Em desenvolvimento · ':''}${esc(explainTag(c))} · <span class="nowrap">${done?`${done} de ${all}`:all} lições</span></small></span>${on?'<span class="course-now">Atual</span>':'<span aria-hidden="true">›</span>'}</button>`;};
 const all=catalogCourses(),a=all.filter(c=>!rank(c)),b=all.filter(c=>rank(c)).sort((x,y)=>x.language.localeCompare(y.language,'pt'));
 return `<label class="course-filter"><span class="sr-only">Buscar idioma</span><input id="course-filter" type="search" autocomplete="off" placeholder="Buscar idioma"></label><div class="course-list">${a.map(row).join('')}</div>${b.length?`<h2 class="course-group">Imersão: a explicação vem no próprio idioma</h2><p class="muted small course-group-note">Melhor para quem já tem uma base. As instruções dos exercícios são em português.</p><div class="course-list">${b.map(row).join('')}</div>`:''}<p id="course-none" class="muted" role="status" hidden>Nenhum idioma encontrado.</p>`;}
// Línguas abaixo de 75% de desenvolvimento ficam fora da lista (course-release.js), exceto a atual e as que a pessoa já começou.
const builtInCourse=c=>sampleCourses.some(x=>x.id===c.id);
function catalogCourses(){return allCourses().filter(c=>!builtInCourse(c)||isReleased(c.id)||state.settings.authorMode||!firstVisit()&&(course().id===c.id||state.sessions.some(x=>x.courseId===c.id)||Boolean(state.courseOnboarding?.[c.id])));}
function firstVisit(){return lsGet('uai-picked')!=='1'&&!state.sessions.length&&!Object.keys(state.courseOnboarding||{}).length&&!(state.waivers||[]).length;}
function renderPicker(){return `<section class="picker"><span class="eyebrow">BOAS-VINDAS</span><h1>Que idioma você quer aprender?</h1><p>Grátis, sem anúncios e sem conta. Você pode trocar quando quiser.</p>${courseList()}</section>`;}
function renderCourses(){
 const immersion=catalogCourses().filter(c=>c.coverage==='immersion'&&!c.merged).length;
 return `<div class="page-heading"><div><span class="eyebrow">▦ SEUS IDIOMAS</span><h1>Um mundo de idiomas.</h1><p>Cada idioma guarda o próprio progresso.</p></div>${freeChip()}</div>
 ${courseList()}${immersion?`<p class="muted small">${immersion===1?'1 destes cursos usa':immersion+' destes cursos usam'} lições de imersão do A1 ao C2, adaptadas do FreeLingo.</p>`:''}
 <div class="callout"><span>✦</span><div><strong>Quer criar um novo idioma?</strong><p>No estúdio, você monta suas próprias lições sem precisar programar.</p></div>${btn('nav','Abrir estúdio →','btn secondary','data-route="estudio"')}</div>
 <p class="muted small open-source-attribution">Fale Fácil · <a href="https://github.com/uaibrain-lab/UAI-Lingo/tree/main" target="_blank" rel="noopener noreferrer">Código-fonte (AGPL-3.0)</a> · Conteúdo de imersão adaptado de <a href="https://github.com/ArtCC/freelingo/tree/3eb525375ca7285c8443dc1fd66bd39321332970" target="_blank" rel="noopener noreferrer">FreeLingo / ArtCC</a>.</p>`;
}
function readingStored(id,part){return state.writing?.[`advanced-reading:${id}:${part}`]||'';}
function renderReadingContrast(r){
 const c=getContrast(r.id);if(!c)return '';
 let prior=null;try{prior=JSON.parse(readingStored(r.id,'contrast'))}catch{}
 const graded=Boolean(prior?.graded&&Array.isArray(prior.answers)&&prior.answers.length===c.questions.length);
 const evaluation=graded?gradeContrast(r.id,prior.answers):null;
 const answers=evaluation?prior.answers:contrastAnswers;
 const citationA=readingStored(r.id,'evidence-a'),citationB=readingStored(r.id,'evidence-b'),synthesis=readingStored(r.id,'synthesis');
 const hasNotes=Boolean(citationA||citationB||synthesis);
 const evidence=hasNotes?synthesisGuidance(citationA,citationB,synthesis,r.passage,c.passage):null;
 return `<section class="reading-contrast"><div class="reading-contrast-head"><span class="eyebrow">DESAFIO COMPARATIVO · ${esc(r.level)}</span><h2>Uma segunda perspectiva</h2><p>Os dois textos são ficcionais e escritos para este curso. Identifique em que concordam, no que divergem e o que cada um deixa de considerar.</p></div>
 <h3>${esc(c.label)}</h3><p class="muted">${esc(c.focus)}</p><article class="reading-passage" lang="en">${c.passage.split('\n\n').map(t=>`<p>${esc(t)}</p>`).join('')}</article><div class="reading-actions">${btn('reading-hear-contrast','♫ Ouvir a outra opinião','btn secondary')}${btn('reading-hear-contrast-slow','♫ Ouvir devagar','btn secondary')}</div>
 <div class="reading-questions"><h3>Compare as fontes</h3>${c.questions.map((q,i)=>`<fieldset class="reading-question"><legend>${i+1}. ${esc(q.prompt)}</legend>${q.choices.map((choice,j)=>`<button type="button" class="reading-option ${answers[i]===j?'selected':''} ${evaluation&&j===q.correctIndex?'expected':''}" data-action="contrast-answer" data-index="${i}" data-choice="${j}" ${evaluation?'disabled':''} aria-pressed="${answers[i]===j}">${esc(choice)}</button>`).join('')}${evaluation?`<p class="reading-feedback"><strong>${evaluation.feedback[i].correct?'✓ Acertou':'↻ Revise'}:</strong> ${esc(q.explanation)}</p>`:''}</fieldset>`).join('')}
 ${evaluation?`<div class="reading-result" role="status"><strong>${evaluation.correct}/${evaluation.total} respostas corretas na comparação</strong><p>Exercício de interpretação. Não vale como certificado.</p>${btn('contrast-retry','Refazer comparação','btn secondary')}</div>`:btn('contrast-grade','Conferir minha comparação','btn primary wide',contrastAnswers.every(Number.isInteger)?'':'disabled')}</div>
 <section class="reading-reflection"><h3>Caderno de anotações</h3><p>Copie um trecho curto de cada texto (de 18 a 320 caracteres) que apoie sua comparação. Depois escreva em inglês um resumo com a sua opinião.</p>
 <label for="contrast-evidence-a">Trecho do Texto A</label><textarea id="contrast-evidence-a" lang="en" maxlength="320" rows="3" placeholder="Quote a sentence or part of a sentence from Source A…">${esc(citationA)}</textarea>
 <label for="contrast-evidence-b">Trecho do Texto B</label><textarea id="contrast-evidence-b" lang="en" maxlength="320" rows="3" placeholder="Quote a sentence or part of a sentence from Source B…">${esc(citationB)}</textarea>
 <label for="contrast-synthesis">Meu resumo em inglês</label><textarea id="contrast-synthesis" lang="en" maxlength="5000" rows="7" placeholder="Both perspectives agree that... However... A balanced approach would…">${esc(synthesis)}</textarea>
 ${btn('contrast-save-notes','Salvar anotações e resumo','btn secondary')}
 ${evidence?`<p class="reading-evidence-status" role="status"><strong>Trecho A:</strong> ${evidence.aValid?'Localizado':'Não localizado ou curto'} · <strong>Trecho B:</strong> ${evidence.bValid?'Localizado':'Não localizado ou curto'} · <strong>Resumo:</strong> ${evidence.words} palavras.</p><p class="muted small">${esc(evidence.notes)}</p>`:'<p class="muted small">Os dados ficam neste aparelho e entram no backup. A ferramenta não avalia argumentos, gramática, plágio nem fluência.</p>'}
 </section></section>`;
}
function renderAdvancedReading(){
 const r=getAdvancedReading(activeReadingId);if(!r){activeReadingId=null;return renderPractice();}
 let prior=null;try{prior=JSON.parse(readingStored(r.id,'answers'))}catch{};
 const submitted=Boolean(prior&&Array.isArray(prior.answers)&&prior.answers.length===r.questions.length&&prior.graded);
 const grade=submitted?gradeAdvancedReading(r.id,prior.answers):null;
 const chosen=submitted?prior.answers:readingAnswers;
 return `<section class="reading-workshop"><div class="speaking-toolbar">${btn('reading-back','← Voltar à prática','btn secondary')}<span class="speaking-level">${r.level}</span></div><header class="reading-top"><span class="eyebrow">LEITURA CRÍTICA · ${r.level}</span><h1>${esc(r.title)}</h1><p>${esc(r.focus)}</p><p class="muted small">Leia o texto antes de responder. As respostas certas aparecem só no final. É um treino e não vale como certificado.</p></header>
 <h2 class="reading-source-title">Texto A · ponto de partida</h2><article class="reading-passage" lang="en">${r.passage.split('\n\n').map(x=>`<p>${esc(x)}</p>`).join('')}</article><div class="reading-actions">${btn('reading-hear','♫ Ouvir o texto','btn secondary')}${btn('reading-hear-slow','♫ Ouvir devagar','btn secondary')}</div><section class="reading-questions"><h2>O que você compreendeu?</h2>${r.questions.map((q,i)=>`<fieldset class="reading-question"><legend>${i+1}. ${esc(q.prompt)}</legend>${q.choices.map((choice,j)=>`<button type="button" class="reading-option ${chosen[i]===j?'selected':''} ${grade&&j===q.correctIndex?'expected':''}" data-action="reading-answer" data-index="${i}" data-choice="${j}" ${submitted?'disabled':''} aria-pressed="${chosen[i]===j}">${esc(choice)}</button>`).join('')}${grade?`<p class="reading-feedback"><strong>${grade.feedback[i].correct?'✓ Acertou':'↻ Revise'}:</strong> ${esc(q.explanation)}</p>`:''}</fieldset>`).join('')}
 ${grade?`<div class="reading-result" role="status"><strong>${grade.correct}/${grade.total} respostas corretas</strong><p>Essa pontuação cobre apenas este texto. Ela não determina seu nível geral de inglês.</p>${btn('reading-retry','Refazer avaliação','btn secondary')}</div>`:btn('reading-grade','Corrigir respostas','btn primary wide',readingAnswers.every(Number.isInteger)?'':'disabled')}
 </section>${renderReadingContrast(r)}<section class="reading-reflection"><h2>Vá além das respostas certas</h2><p>${esc(r.reflection)}</p><label for="reading-reflection-text">Sua análise em inglês (opcional)</label><textarea id="reading-reflection-text" lang="en" rows="5" maxlength="4500" placeholder="Write your interpretation and support it with evidence…">${esc(readingStored(r.id,'reflection'))}</textarea>${btn('reading-save-reflection','Salvar minha interpretação','btn secondary')}<p class="muted small">Salvo neste aparelho. O app não corrige o texto.</p></section></section>`;
}
function storedMilestone(level,part){return String(state.writing?.[milestoneKey(level,part)]||'');}
function milestoneResult(level,item){
 try{const rec=JSON.parse(storedMilestone(level,'objective')||'null');return rec?.version===1?gradeMilestone(item,rec.answers):null;}catch{return null;}
}
function renderMilestoneCatalog(){
 return `<section class="reading-section milestone-catalog"><div class="reading-head"><div><span class="eyebrow">PROJETOS FINAIS · A1–C2</span><h2>Junte o que você aprendeu</h2><p>Seis desafios, um por nível, que juntam leitura, escuta, escrita e fala. As questões de marcar são corrigidas na hora, e o que você escreve e fala fica guardado para comparar depois. Não valem como certificado.</p></div></div><div class="reading-cards">${levelMilestones.map(m=>{
  const info=milestoneProgress(levelMilestones,state.writing,m.level);
  return `<article class="reading-card"><span class="speaking-level">${m.level}</span><h3>${esc(m.title)}</h3><p>${esc(m.focus)}</p><p class="muted small">${!info.score&&!info.writingWords&&!info.oralWords?'Ainda não começado':[info.score?`Leitura ${info.score.reading}/4 · Escuta ${info.score.listening}/3`:'Questões a fazer',info.writingWords?'Texto salvo':'Texto a escrever',info.oralWords?'Fala registrada':'Fala a fazer'].join(' · ')}</p>${btn('milestone-open','Abrir projeto final →','btn secondary wide',`data-level="${attributes(m.level)}"`)}</article>`;}).join('')}</div>${btn('milestone-export','↓ Baixar meus textos para um professor ler','btn secondary')}<p class="muted small">O áudio usa a voz do seu aparelho, que é mais fácil de entender que pessoas falando de verdade. O app não corrige respostas abertas: peça a alguém para ler.</p></section>`;
}
function renderMilestone(){
 const m=getMilestone(levelMilestones,activeMilestoneLevel);if(!m){activeMilestoneLevel=null;return renderPractice();}
 const scored=milestoneResult(m.level,m);
 let submitted=null;try{submitted=JSON.parse(storedMilestone(m.level,'objective')||'null');}catch{}
 const answers=scored?submitted.answers:milestoneAnswers;
 let checklist=[false,false,false];try{const raw=JSON.parse(storedMilestone(m.level,'checks')||'null');if(Array.isArray(raw))checklist=m.checks.map((_,i)=>raw[i]===true);}catch{}
 const written=storedMilestone(m.level,'writing'),spoken=storedMilestone(m.level,'oral');
 const history=milestoneHistory(state.writing,m.level);
 const questionSet=[...m.reading,...m.listening];
 const renderQuestions=(questions,start)=>questions.map((q,i)=>{
  const n=start+i,selected=answers[n];const detail=scored?.feedback[n];
  return `<fieldset class="reading-question"><legend>${n+1}. ${esc(q.prompt)}</legend>${q.choices.map((c,j)=>`<button type="button" class="reading-option ${selected===j?'selected':''} ${detail&&detail.answer===j?'expected':''}" data-action="milestone-choice" data-index="${n}" data-choice="${j}" aria-pressed="${selected===j}" ${scored?'disabled':''}>${esc(c)}</button>`).join('')}${detail?`<p class="reading-feedback"><strong>${detail.correct?'✓ Correto':'↻ Revise'}.</strong> ${esc(detail.explanation)}</p>`:''}</fieldset>`;}).join('');
 return `<section class="reading-workshop milestone-workshop"><div class="speaking-toolbar">${btn('milestone-back','← Todos os projetos','btn secondary')}<span class="speaking-level">${esc(m.level)}</span></div><header class="reading-top"><span class="eyebrow">PROJETO FINAL</span><h1>${esc(m.title)}</h1><p>${esc(m.focus)}</p><p class="muted small">Não libera unidades, não dá XP e não vale como certificado. Use o resultado para escolher o que revisar.</p></header>
 <section class="reading-questions"><h2>1 · Ler e compreender</h2><article class="reading-passage" lang="en">${m.passage.split('\n\n').map(x=>`<p>${esc(x)}</p>`).join('')}</article><div class="reading-actions">${btn('milestone-read','♫ Ouvir o texto','btn secondary')}</div>${renderQuestions(m.reading,0)}</section>
 <section class="reading-questions"><h2>2 · Ouvir e interpretar</h2><p>Ouça a conversa e responda. A transcrição só aparece depois de corrigir, para evitar que a leitura substitua a escuta.</p><div class="reading-actions">${btn('milestone-listen','▶ Reproduzir diálogo','btn secondary')}${btn('milestone-listen-slow','♫ Ouvir mais devagar','btn secondary')}</div>${renderQuestions(m.listening,4)}${scored?`<details class="milestone-transcript"><summary>Transcrição do diálogo para revisão</summary><div lang="en">${m.turns.map(t=>`<p><strong>${esc(t.speaker)}:</strong> ${esc(t.text)}</p>`).join('')}</div></details>`:''}</section>
 <section class="reading-questions">${scored?`<div class="reading-result" role="status"><strong>${scored.total}/7 acertos objetivos</strong><p>Leitura: ${scored.reading}/4 · Escuta: ${scored.listening}/3. ${scored.reading<3?'Revise inferências e detalhes da leitura. ':''}${scored.listening<2?'Reescute os turnos e use a transcrição após tentar entender o áudio. ':''}Isso mostra só como foi nestas poucas questões, não o seu nível.</p>${history.length?`<p class="muted small">Tentativas registradas: ${history.map(x=>`${x.reading}/4 + ${x.listening}/3`).join(' · ')}. Isso não mede o seu nível.</p>`:''}${btn('milestone-retry','Refazer só as questões de marcar','btn secondary')}</div>`:btn('milestone-grade','Corrigir leitura e escuta','btn primary wide',milestoneAnswers.every(Number.isInteger)?'':'disabled')}</section>
 <section class="reading-reflection"><h2>3 · Escrever um texto</h2><p lang="en">${esc(m.writing.prompt)}</p><p class="muted small">Extensão sugerida: ${esc(m.writing.target)}. Escreva pelo menos ${m.writing.minWords} palavras.</p><label for="milestone-writing">Meu texto em inglês</label><textarea id="milestone-writing" lang="en" maxlength="5900" rows="8" placeholder="Write your response here…">${esc(written)}</textarea><p class="muted small">Último texto salvo: ${milestoneCountWords(written)} palavras.</p></section>
 <section class="reading-reflection"><h2>4 · Responder oralmente e revisar</h2><p lang="en">${esc(m.oral.prompt)}</p><p class="muted small">${esc(m.oral.target)}. Grave sua própria voz com o gravador do aparelho ou use o ditado, se disponível. A transcrição/digitação não permite aferir pronúncia.</p><label for="milestone-oral">O que eu falei, ou meu roteiro em inglês</label><textarea id="milestone-oral" lang="en" maxlength="5900" rows="5" placeholder="Type a transcript or notes about your answer…">${esc(spoken)}</textarea><h3>Confira antes de salvar</h3>${m.checks.map((c,i)=>`<label class="milestone-check"><input type="checkbox" class="milestone-check-item" data-index="${i}" ${checklist[i]?'checked':''}> ${esc(c)}</label>`).join('')}${btn('milestone-save-production','Salvar texto, fala e itens conferidos','btn primary wide')}<p class="muted small">Seus textos entram no backup. A gravação de voz não fica guardada aqui. Para avaliar gramática, argumentos e fala, peça a um professor.</p></section></section>`;
}
const bilanLab=()=>hasSpanishGrammar()?{lang:'es',voice:'es-ES',up:'ESPANHOL',name:'espanhol',write:'Escribe tu respuesta aquí…',oral:'Anota tu respuesta…',file:'fale-facil-portfolio-espanhol.md'}:{lang:'fr',voice:'fr-FR',up:'FRANCÊS',name:'francês',write:'Rédigez votre réponse ici…',oral:'Notez votre réponse…',file:'fale-facil-portfolio-frances.md'};
function frenchStoredBilan(level,part){return state.writing?.[frenchBilanKey(level,part)]||'';}
function frenchBilanResult(m){try{const x=JSON.parse(frenchStoredBilan(m.level,'objective')||'null');return x?.version===1?gradeFrenchBilan(m,x.answers):null;}catch{return null;}}
function renderFrenchBilanCatalog(){
 return `<section class="reading-section milestone-catalog"><div class="reading-head"><div><span class="eyebrow">${bilanLab().up} · AVALIAÇÕES A1–C2</span><h2>Seis projetos finais em ${bilanLab().name}</h2><p>Leitura, escuta com voz do aparelho, escrita e fala. O resultado serve para você acompanhar seu avanço e não vale como certificado.</p></div></div><div class="reading-cards">${frenchBilans.map(m=>{const info=frenchBilanProgress(frenchBilans,state.writing,m.level);return `<article class="reading-card"><span class="speaking-level">${esc(m.level)}</span><h3>${esc(m.title)}</h3><p>${esc(m.focus)}</p><p class="muted small">${info?.score?`Leitura ${info.score.reading}/4 · Escuta ${info.score.listening}/3`:'Ainda não realizado'} · ${info?.writtenWords?'Redação salva':'Sem redação'}</p>${btn('fr-bilan-open','Abrir avaliação →','btn secondary wide',`data-level="${attributes(m.level)}"`)}</article>`;}).join('')}</div>${btn('fr-bilan-export','↓ Baixar meus textos de francês','btn secondary')}<p class="muted small">Os diálogos foram escritos para o app e são lidos pela voz do seu aparelho, não por pessoas. O app não corrige seus textos livres: peça a um professor ou colega para ler.</p></section>`;
}
function renderFrenchBilan(){
 const m=getFrenchBilan(frenchBilans,activeFrenchBilanLevel);if(!m){activeFrenchBilanLevel=null;return renderPractice();}
 const score=frenchBilanResult(m);let saved=null;try{saved=JSON.parse(frenchStoredBilan(m.level,'objective')||'null');}catch{}
 const answers=score?saved.answers:frenchBilanAnswers;const history=frenchBilanHistory(state.writing,m.level);
 let checks=[];try{checks=JSON.parse(frenchStoredBilan(m.level,'checks')||'[]');}catch{}if(!Array.isArray(checks))checks=[];
 const renderQ=(questions,start)=>questions.map((q,i)=>{const n=start+i,selected=answers[n],feedback=score?.feedback[n];return `<fieldset class="reading-question"><legend>${n+1}. ${esc(q.prompt)}</legend>${q.choices.map((v,j)=>`<button type="button" class="reading-option ${selected===j?'selected':''} ${feedback?.answer===j?'expected':''}" data-action="fr-bilan-choice" data-index="${n}" data-choice="${j}" aria-pressed="${selected===j}" ${score?'disabled':''}>${esc(v)}</button>`).join('')}${feedback?`<p class="reading-feedback"><strong>${feedback.correct?'✓ Correta':'↻ Revise'}</strong> · ${esc(feedback.explanation)}</p>`:''}</fieldset>`;}).join('');
 return `<section class="reading-workshop milestone-workshop" lang="pt-BR"><div class="speaking-toolbar">${btn('fr-bilan-back','← Todos os projetos','btn secondary')}<span class="speaking-level">${esc(m.level)}</span></div><header class="reading-top"><span class="eyebrow">PROJETO FINAL · ${bilanLab().up}</span><h1>${esc(m.title)}</h1><p>${esc(m.focus)}</p><p class="muted small">Não libera níveis, não dá nota e não dá XP.</p></header>
 <section class="reading-questions"><h2>1 · Leia tudo antes de responder</h2><article class="reading-passage" lang="${bilanLab().lang}">${m.passage.split('\n\n').map(x=>`<p>${esc(x)}</p>`).join('')}</article><div class="reading-actions">${btn('fr-bilan-read',`♫ Ouvir o texto em ${bilanLab().name}`,'btn secondary')}</div>${renderQ(m.reading,0)}</section>
 <section class="reading-questions"><h2>2 · Escute e interprete</h2><p>Ouça o diálogo antes das perguntas. A transcrição só fica disponível após corrigir, para não substituir a escuta pela leitura.</p><div class="reading-actions">${btn('fr-bilan-listen','▶ Reproduzir diálogo','btn secondary')}${btn('fr-bilan-listen-slow','♫ Reproduzir devagar','btn secondary')}</div>${renderQ(m.listening,4)}${score?`<details class="milestone-transcript"><summary>Transcrição para conferência após a tentativa</summary><div lang="${bilanLab().lang}">${m.turns.map(t=>`<p><strong>${esc(t.speaker)}:</strong> ${esc(t.text)}</p>`).join('')}</div></details>`:''}</section>
 <section class="reading-questions">${score?`<div class="reading-result" role="status"><strong>${score.total}/7 questões corretas</strong><p>Leitura ${score.reading}/4 · Escuta ${score.listening}/3. Poucas questões não bastam para dizer o seu nível.</p>${history.length?`<p class="muted small">Últimas tentativas: ${history.map(h=>`${h.reading}/4 + ${h.listening}/3`).join(' · ')}</p>`:''}${btn('fr-bilan-retry','Refazer as questões de marcar','btn secondary')}</div><details><summary>Assuntos para revisar</summary><p>${esc(m.grammar.join(' · '))}</p></details>`:btn('fr-bilan-grade','Corrigir as questões de marcar','btn primary wide',frenchBilanAnswers.every(Number.isInteger)?'':'disabled')}</section>
 <section class="reading-reflection"><h2>3 · Escreva</h2><p lang="${bilanLab().lang}">${esc(m.writing.prompt)}</p><p class="muted small">Sugestão: ${esc(m.writing.target)}; extensão não equivale a qualidade. ${m.writing.minWords} palavras são apenas um parâmetro de planejamento.</p><label for="fr-bilan-writing">Minha redação em ${bilanLab().name}</label><textarea id="fr-bilan-writing" lang="${bilanLab().lang}" maxlength="5900" rows="8" placeholder="${bilanLab().write}">${esc(frenchStoredBilan(m.level,'writing'))}</textarea><p class="muted small">${frenchCountWords(frenchStoredBilan(m.level,'writing'))} palavras no último texto salvo.</p></section>
 <section class="reading-reflection"><h2>4 · Fale e confira</h2><p lang="${bilanLab().lang}">${esc(m.oral.prompt)}</p><p class="muted small">${esc(m.oral.target)}. Produza oralmente com seu próprio gravador, se desejar; este campo guarda somente um roteiro ou transcrição, não o áudio.</p><label for="fr-bilan-oral">O que eu falei, ou meu roteiro</label><textarea id="fr-bilan-oral" lang="${bilanLab().lang}" maxlength="5900" rows="5" placeholder="${bilanLab().oral}">${esc(frenchStoredBilan(m.level,'oral'))}</textarea><h3>Critérios para revisar</h3>${m.checks.map((c,i)=>`<label class="milestone-check"><input type="checkbox" class="fr-bilan-check-item" data-index="${i}" ${checks[i]===true?'checked':''}> ${esc(c)}</label>`).join('')}${btn('fr-bilan-save','Salvar textos e itens conferidos','btn primary wide')}<p class="muted small">Fica salvo neste aparelho e entra no backup.</p></section></section>`;
}
let deck=null,wordQuery='',wordFilter='todas',wordLimit=60;
// Vocabulário por tema: baixado só quando a tela Palavras (ou uma revisão dele) precisa.
const vocabPacks=new Map();let vocabTheme='',vocabLevel='',vocabFailed=false;
function loadVocab(){const id=course().id;if(!THEME_COURSES.includes(id)||vocabPacks.has(id)||vocabFailed)return vocabPacks.get(id)||null;
 vocabPacks.set(id,null);fetch(`./content/vocab/${id}.json`).then(r=>{if(!r.ok)throw Error(String(r.status));return r.json();}).then(p=>{if(p.schemaVersion!==1||p.courseId!==id)throw Error('pacote');vocabPacks.set(id,p);}).catch(e=>{console.warn('Vocabulário:',e.message);vocabPacks.delete(id);vocabFailed=true;}).finally(()=>{if(course().id===id&&['palavras','praticar'].includes(page)&&!run&&!exam&&!deck&&!theoryLessonId)render();});return null;}
const allThemes=()=>vocabPacks.get(course().id)?.themes||[];
function wordList(){const list=lessonWords();if(!THEME_COURSES.includes(course().id))return list;const have=new Set(list.map(w=>w.key)),rv=state.reviews||{};
 for(const t of allThemes())for(const w of themeWords(t,course().id))if(rv[w.key]&&!have.has(w.key)){have.add(w.key);list.push(w);}return list;}
function renderThemes(){if(!THEME_COURSES.includes(course().id))return '';const lang=attributes(course().locale);if(vocabFailed)return `<section class="simple-section"><h2>Vocabulário por tema</h2><p class="muted">Conecte-se à internet uma vez para baixar.</p>${btn('vocab-retry','Tentar de novo','btn secondary')}</section>`;
 loadVocab();const themes=allThemes();if(!themes.length)return '<section class="simple-section"><h2>Vocabulário por tema</h2><p class="muted" role="status">Carregando…</p></section>';
 const levels=[...new Set(themes.map(t=>t.level))];if(!levels.includes(vocabLevel))vocabLevel=course().units.find(u=>u.id===nextLesson()?.unitId)?.level||levels[0];
 const list=themes.filter(t=>t.level===vocabLevel),count=themes.reduce((n,t)=>n+t.words.length,0);
 return `<section class="simple-section vocab-themes"><h2>Vocabulário por tema</h2><p class="muted">${count.toLocaleString('pt-BR')} palavras em ${themes.length} temas. Estude na ordem que quiser: isso não muda sua trilha.</p><div class="video-filters" role="group" aria-label="Nível do vocabulário">${levels.map(l=>`<button class="btn ${l===vocabLevel?'primary':'secondary'}" data-action="vocab-level" data-id="${l}" aria-pressed="${l===vocabLevel}">${l}</button>`).join('')}</div><div class="theme-grid">${list.map(t=>{const p=themeProgress(themeWords(t,course().id),state.reviews||{});return `<button class="theme-card" data-action="vocab-open" data-id="${t.id}"><strong>${esc(t.name)}</strong><span lang="${lang}">${esc(t.words.slice(0,3).map(w=>w[0]).join(', '))}…</span><small>${p.started?`${p.started} de ${p.total} iniciadas${p.due?` · ${p.due} para revisar`:''}`:`${p.total} palavras`}</small><i class="theme-bar" aria-hidden="true"><b style="width:${percent(p.started,p.total)}%"></b></i></button>`;}).join('')}</div></section>`;}
function renderTheme(t){const lang=attributes(course().locale),words=themeWords(t,course().id),p=themeProgress(words,state.reviews||{}),fresh=p.total-p.started;
 return `<div class="page-heading"><div>${btn('vocab-close','← Todos os temas','btn text')}<h1>${esc(t.name)}</h1><p>${t.level} · ${p.total} palavras${p.started?` · ${p.started} iniciadas`:''}</p></div></div><div class="practice-main">${btn(p.due||fresh?'cards-start':'cards-extra',p.due?`Revisar e continuar →`:fresh?p.started?'Continuar com palavras novas →':'Começar com cartões →':'Treino extra →','btn primary',`data-id="${t.id}"`)}</div>
 <ul class="word-list">${words.map(w=>{const st=wordStatus(state.reviews?.[w.key]);return `<li><div class="word-main"><strong lang="${lang}">${esc(w.source)}</strong>${w.reading?`<em>${esc(w.reading)}</em>`:''}<span>${esc(w.meaning)}</span>${w.usage?`<small class="word-use" lang="${lang}">${esc(w.usage)}</small>`:''}${w.usageMeaning?`<small class="word-use-pt">${esc(w.usageMeaning)}</small>`:''}</div>${st==='nova'?'':`<small class="word-status is-${st}">${STATUS_LABEL[st]}</small>`}<button type="button" class="btn secondary" data-action="theory-audio" data-text="${attributes(spokenForm(w.source))}" aria-label="Ouvir ${attributes(w.source)}">♫</button></li>`;}).join('')}</ul>`;}
function lessonWords(){const c=course();return collectWords(lessons(),completed(),{courseId:c.id,immersion:c.coverage==='immersion',guide:l=>lessonGuide(l,c.id===sampleCourses[0].id),translate:t=>translation(c.id,t),reading:t=>ptReading(c.id,t)});}
function renderWords(){loadStudiedLevels('palavras');const open=vocabTheme&&allThemes().find(t=>t.id===vocabTheme);if(open)return renderTheme(open);const all=wordList(),lang=attributes(course().locale),st=new Map(all.map(w=>[w.key,wordStatus(state.reviews?.[w.key])])),due=dueWords(all,state.reviews||{}),fresh=all.filter(w=>st.get(w.key)==='nova').length;
 if(!all.length)return `<div class="page-heading"><div><span class="eyebrow">◫ PALAVRAS</span><h1>Suas palavras aparecem aqui</h1><p>Ao concluir lições de vocabulário, as palavras e frases delas entram nesta lista, com áudio e cartões para memorizar.</p></div></div><div class="practice-main">${btn('start-lesson','Estudar a próxima lição →','btn primary',`data-id="${attributes(nextLesson().id)}"`)}</div>${renderThemes()}`;
 const q=normalise(wordQuery),counts=[...st.values()].reduce((m,x)=>({...m,[x]:(m[x]||0)+1}),{}),list=all.filter(w=>(wordFilter==='todas'||st.get(w.key)===wordFilter)&&(!q||normalise(`${w.source} ${w.reading} ${w.meaning}`).includes(q)||w.source.includes(wordQuery.trim())));
 return `<div class="page-heading"><div><span class="eyebrow">◫ PALAVRAS</span><h1>${all.length} ${all.length===1?'palavra ou frase':'palavras e frases'}</h1><p>${due?`${due} para revisar agora${fresh?` e ${fresh} ainda sem cartão`:''}.`:fresh?`${fresh} ainda não treinadas em cartões.`:'Tudo revisado por enquanto.'}</p></div></div>
 <div class="practice-main">${due||fresh?btn('cards-start',due?`Revisar cartões (${Math.min(15,due+Math.min(fresh,3))}) →`:'Treinar palavras novas →','btn primary'):btn('cards-extra','Treino extra →','btn secondary')}</div>
 <label class="course-filter"><span class="sr-only">Buscar palavra</span><input id="word-search" type="search" autocomplete="off" placeholder="Buscar por palavra ou significado" value="${attributes(wordQuery)}"></label>
 <div class="video-filters" role="group" aria-label="Filtrar palavras">${['todas','dificil','revisar','nova','aprendendo','firme'].filter(k=>k==='todas'||counts[k]).map(k=>`<button class="btn ${wordFilter===k?'primary':'secondary'}" aria-pressed="${wordFilter===k}" data-action="word-filter" data-id="${k}">${({todas:'Todas',dificil:'Difíceis',revisar:'Para revisar',nova:'Novas',aprendendo:'Aprendendo',firme:'Firmes'})[k]} · ${k==='todas'?all.length:counts[k]}</button>`).join('')}</div>
 <ul class="word-list">${list.slice(0,wordLimit).map(w=>`<li><div class="word-main"><strong lang="${lang}">${esc(w.source)}</strong>${w.reading?`<em>${esc(w.reading)}</em>`:''}<span ${w.native?isEnglishHelp(course().id)?'lang="en"':'':`lang="${lang}"`}>${esc(w.meaning)}</span></div><small class="word-status is-${st.get(w.key)}">${STATUS_LABEL[st.get(w.key)]}</small><button type="button" class="btn secondary" data-action="theory-audio" data-text="${attributes(w.source)}" aria-label="Ouvir ${attributes(w.source)}">♫</button></li>`).join('')||'<li class="muted">Nenhuma palavra encontrada.</li>'}</ul>${list.length>wordLimit?btn('word-more',`Mostrar mais (${list.length-wordLimit})`,'btn secondary'):''}${renderThemes()}`.replace('<label class="course-filter">','<h2 class="words-mine">Minhas palavras</h2><label class="course-filter">');}
function openDeck(cards){if(!cards.length){notify('Nada para treinar agora.');return;}cleanup();deck={cards:cards.map(c=>({...c})),i:0,shown:false,ok:0,first:cards.length,done:false};render();window.scrollTo?.(0,0);}
function gradeCard(ok){if(!deck?.shown||deck.done)return;const c=deck.cards[deck.i];
 // A segunda passada no mesmo treino é só para fixar; a agenda vale pela primeira resposta.
 if(!c.again){state.reviews=recordReview(state.reviews,c.key,ok);if(ok)deck.ok++;else deck.cards.push({...c,again:true});persist();}
 cleanup();if(deck.i<deck.cards.length-1){deck.i++;deck.shown=false;}else{deck.done=true;const now=Date.now();state.sessions.push({id:crypto.randomUUID?.()||`${now}-${Math.random()}`,timestamp:now,courseId:course().id,lessonId:'cartoes',correct:deck.ok,total:deck.first,xp:Math.min(40,deck.ok*3),mode:'review',details:[]});persist();}
 render();}
function renderDeck(){const lang=attributes(course().locale),c=deck.cards[deck.i];
 if(deck.done)return `<div class="finish-wrap"><div class="finish-medal">🏆<span>✧</span></div><div class="eyebrow">CARTÕES CONCLUÍDOS</div><h1>${deck.ok===deck.first?'Você lembrou de todas!':`Você lembrou de ${deck.ok} de ${deck.first}`}</h1><p>${deck.ok===deck.first?'Elas voltam daqui a alguns dias, na hora de reforçar.':'As que escaparam voltam logo, até ficarem firmes.'}</p><div class="finish-actions">${btn('cards-start','Mais um treino','btn primary wide',deck.theme?`data-id="${deck.theme}"`:'')}${btn('cards-close',deck.theme?'Voltar ao tema':'Voltar às palavras','btn secondary wide')}</div></div>`;
 const word=`<strong class="card-word" lang="${lang}">${esc(c.source)}</strong>${c.reading&&deck.shown?`<em>${esc(c.reading)}</em>`:''}`,meaning=`<span class="card-meaning" ${c.native?isEnglishHelp(course().id)?'lang="en"':'':`lang="${lang}"`}>${esc(c.meaning)}</span>`;
 return `<div class="run-wrap"><header class="run-header"><button class="run-back" data-action="cards-close" aria-label="Sair dos cartões">×</button><div class="run-progress"><div class="run-meter"><span style="width:${percent(deck.i,deck.cards.length)}%"></span></div><small>${deck.i+1} de ${deck.cards.length}</small></div></header><main class="run-main deck-main" id="main"><h1 class="deck-ask">${c.again?'De novo: ':''}${c.produce?'Como se diz?':'Você lembra o significado?'}</h1><div class="flash${deck.shown?'':' flash-tap'}">${c.produce?meaning:word}${c.produce&&!deck.shown?'':btn('theory-audio','♫ Ouvir','btn secondary',`data-text="${attributes(c.theme?spokenForm(c.source):c.source)}"`)}${deck.shown?`<hr>${c.produce?word:meaning}${c.usage?`<p lang="${lang}">${esc(c.usage)}</p>${c.usageReading?`<small>${esc(c.usageReading)}</small>`:''}${c.usageMeaning?`<small>${esc(c.usageMeaning)}</small>`:''}`:''}`:''}</div></main><footer class="run-footer deck-footer">${deck.shown?btn('card-no','Não lembrei','btn secondary')+btn('card-yes','Lembrei ✓','btn primary'):btn('card-show','Mostrar resposta','btn primary')}</footer></div>`;}
const DRILLS=[{id:'erros',icon:'↻',name:'Meus erros',empty:'Nenhum erro pendente'},{id:'escuta',icon:'🎧',name:'Escuta',empty:'Libera com mais lições'},{id:'vocab',icon:'◈',name:'Significado',empty:'Libera com mais lições'},{id:'escrita',icon:'✎',name:'Escrita',empty:'Libera com mais lições'},{id:'fala',icon:'🎙',name:'Fala',empty:'Libera com mais lições'},{id:'nativo',icon:'💬',name:'Como se fala de verdade',empty:'Libera com mais lições'},{id:'detetive',icon:'🔎',name:'Detetive de erros',empty:'Libera com mais lições'}];
// As falas 3 e 4 de cada seção "Como se fala de verdade" só aparecem na leitura da lição. No treino
// nativo elas viram uma escuta (o que a fala quer dizer) e uma frase para montar, sem alongar a lição.
// No espanhol a fala 3 já é frase para montar na própria lição; o treino não a repete.
function naturalExtras(l){const lines=l.natural?.lines||[];if(lines.length<4)return [];const out=[];
 for(const i of [2,3]){const x=lines[i];if(!x?.source||!x.target)continue;
  out.push({id:`${l.id}-natx${i}`,type:'listen',prompt:'Ouça a fala do dia a dia e escolha o que ela quer dizer.',speech:x.source,choices:lines.map(y=>y.target),answer:x.target,tip:x.note,natural:true});
  const words=x.source.split(/\s+/).filter(Boolean);
  if(!x.source.includes(' – ')&&words.length>=3&&words.length<=10&&!l.exercises?.some(e=>e.type==='order'&&e.answer===x.source)){const tokens=[...words].sort((a,b)=>a.localeCompare(b));if(tokens.join(' ')===words.join(' '))tokens.reverse();out.push({id:`${l.id}-nato${i}`,type:'order',prompt:`Monte a fala do jeito que um nativo diria: “${x.target}”`,tokens,answer:x.source,tip:x.note,natural:true});}}
 // Falas extras ("Mais falas do dia a dia") entram no treino nativo: ouvir e escolher o sentido, e montar a fala.
 (l.natural?.more||[]).forEach((x,j)=>{if(!x?.source||!x.target)return;const others=lines.map(y=>y.target).filter(t=>t&&t!==x.target).slice(0,3);if(others.length<3)return;
  out.push({id:`${l.id}-natm${j}`,type:'listen',prompt:'Ouça a fala do dia a dia e escolha o que ela quer dizer.',speech:x.source,choices:[x.target,...others],answer:x.target,tip:x.note,natural:true});
  const words=x.source.split(/\s+/).filter(Boolean);
  if(!x.source.includes(' – ')&&words.length>=3&&words.length<=10){const tokens=[...words].sort((a,b)=>a.localeCompare(b));if(tokens.join(' ')===words.join(' '))tokens.reverse();out.push({id:`${l.id}-natmo${j}`,type:'order',prompt:`Monte a fala do jeito que um nativo diria: “${x.target}”`,tokens,answer:x.source,tip:x.note,natural:true});}});
 return out;}
function drillPool(id){const prefix=`${course().id}:`,all=lessons().filter(l=>completed().has(l.id)).flatMap(l=>l.exercises||[]),wrong=q=>state.reviews?.[prefix+q.id]?.lastCorrect===false;
 // Meus erros inclui as frases do Detetive de erros que a pessoa errou.
 if(id==='erros')return [...lessons().flatMap(l=>l.exercises||[]),...detectiveQuestions(course().id,new Set(['C2']))].filter(wrong);
 // Fala natural: os três exercícios de cada lição já estudada que mostram como os nativos falam.
 // Detetive de erros: erros comuns de quem fala português, até o nível das lições já estudadas.
 if(id==='detetive')return detectiveQuestions(course().id,new Set(course().units.filter(u=>u.lessons.some(l=>completed().has(l.id))).map(u=>u.level||'A1')));
 if(id==='nativo')return [...all.filter(q=>q.natural),...lessons().filter(l=>completed().has(l.id)).flatMap(naturalExtras)];
 const types={escuta:['listen','dialogue'],vocab:['choice','match'],escrita:['type','order'],fala:['speak']}[id]||[];return all.filter(q=>types.includes(q.type));}
function startDrill(id){const prefix=`${course().id}:`,pool=drillPool(id).map(q=>[state.reviews?.[prefix+q.id]?.lastCorrect===false?0:1,Math.random(),q]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,10).map(x=>x[2]);if(!pool.length){notify('Ainda não há questões para esse treino.');return;}makeRun(pool,'review');autoPlay();}
async function ensureAllStudied(){const id=course().id;for(const level of new Set(course().units.filter(u=>u.lessons.some(l=>completed().has(l.id))).map(u=>u.level||'A1')))await ensureBuiltInLevel(id,level);}
function nextReviewDay(){const prefix=`${course().id}:`,now=Date.now(),soon=Object.entries(state.reviews||{}).filter(([id,r])=>id.startsWith(prefix)&&r?.due>now).reduce((m,[,r])=>Math.min(m,r.due),Infinity);if(!Number.isFinite(soon))return '';const days=Math.round((new Date(soon).setHours(0,0,0,0)-new Date(now).setHours(0,0,0,0))/864e5);return days<=0?'ainda hoje':days===1?'amanhã':`em ${days} dias`;}
// As revisões podem vir de vários níveis, e cada nível é um pacote carregado sob demanda.
let loadingStudied=false;
function loadStudiedLevels(where='praticar'){const id=course().id,levels=[...new Set(course().units.filter(u=>u.lessons.some(l=>completed().has(l.id))).map(u=>u.level||'A1'))].filter(level=>!isBuiltInLevelLoaded(id,level));if(!levels.length||loadingStudied)return;loadingStudied=true;Promise.all(levels.map(level=>ensureBuiltInLevel(id,level))).then(()=>{loadingStudied=false;if(page===where&&!run&&!exam&&!deck)render();}).catch(()=>{setTimeout(()=>{loadingStudied=false;},15000);});}
function renderPractice(){if(activeFrenchBilanLevel&&bilansFor===course().id)return renderFrenchBilan();if(activeMilestoneLevel)return renderMilestone();if(activeReadingId)return renderAdvancedReading();loadStudiedLevels();const due=dueItems(),learned=lessons().filter(l=>completed().has(l.id)),chr=chrStats(),next=nextReviewDay();
 const hero=due.length?{t:`${due.length} ${due.length===1?'questão pronta':'questões prontas'} para revisar`,p:'Revisar na hora certa é o que faz a memória durar.',b:'Revisar agora →'}:learned.length?{t:'Revisões em dia',p:next?`A próxima chega ${next}. Se quiser, faça um treino extra.`:'Se quiser, faça um treino extra.',b:'Treino rápido →'}:((state.sessions||[]).some(x=>x.courseId===course().id&&x.mode==='lesson')?{t:'Conclua a primeira lição',p:'Quando acertar 70% dela, suas revisões aparecem aqui.',b:''}:{t:'Comece pela primeira lição',p:'Depois dela, suas revisões aparecem aqui.',b:''});
 return `<div class="page-heading"><div><span class="eyebrow">◎ PRATICAR</span><h1>${hero.t}</h1><p>${hero.p}</p></div></div>
 <div class="practice-main">${hero.b?btn('start-review',hero.b,'btn primary'):btn('start-lesson','Abrir a primeira lição →','btn primary',`data-id="${attributes(nextLesson().id)}"`)}${(n=>n?btn('nav',`◫ Revisar ${n} ${n===1?'palavra':'palavras'}`,'btn secondary','data-route="palavras"'):'')((Object.keys(state.reviews||{}).some(k=>k.startsWith(course().id+':cartao-'))&&loadVocab(),dueWords(wordList(),state.reviews||{})))}${chr?.due?btn('nav',`字 Revisar ${plural(chr.due,'caractere','caracteres')}`,'btn secondary','data-route="caracteres"'):''}</div>
 ${hasReal()?`<section class="attention tcf-invite"><div><strong>Escuta real</strong><p>Gravações com voz humana, com perguntas e ditado.</p></div>${btn('nav','Ouvir','btn primary','data-route="escuta"')}</section>`:''}
 ${hasSim()?`<section class="attention tcf-invite"><div><strong>Simulado do ${examFor(course().id).title}</strong><p>Prova completa no formato oficial, com relógio, estimativa de nível e tarefas de escrita e fala.</p></div>${btn('nav','Abrir simulado','btn primary','data-route="simulado"')}</section>`:''}
 ${hasTcf()?`<section class="attention tcf-invite"><div><strong>Simulado do TCF</strong><p>Três provas completas e duas no formato do TCF Canada, com relógio e estimativa de nível.</p></div>${btn('nav','Abrir simulado','btn primary','data-route="tcf"')}</section>`:''}
 ${learned.length?`<section class="simple-section"><h2>Treinar uma habilidade</h2><p class="muted small">Dez questões das lições que você já estudou.</p><div class="drill-grid">${DRILLS.map(d=>{const n=drillPool(d.id).length;return `<button class="drill" data-action="start-drill" data-id="${d.id}" ${n?'':'disabled'}><span aria-hidden="true">${d.icon}</span><strong>${d.name}</strong><small>${n?`${n} ${n===1?'questão':'questões'}`:d.empty}</small></button>`;}).join('')}</div></section>`:''}
 ${hasEnglishExtras()&&levelMilestones.length?renderMilestoneCatalog():''}${(hasFrenchAteliers()||hasSpanishGrammar())&&bilansFor===course().id&&frenchBilans.length?renderFrenchBilanCatalog():''}${course().id===sampleCourses[0].id?`<section class="reading-section"><div class="reading-head"><div><span class="eyebrow">LEITURA CRÍTICA · INGLÊS</span><h2>Entenda além das palavras</h2><p>Textos longos, escritos para o app, com perguntas de interpretação do B2 ao C2. Não dão nota de nível.</p></div></div><div class="reading-cards">${advancedReadings.map(r=>`<article class="reading-card"><span class="speaking-level">${r.level}</span><h3>${esc(r.title)}</h3><p>${esc(r.focus)}</p>${btn('reading-open','Ler e interpretar →','btn secondary wide',`data-id="${attributes(r.id)}"`)}</article>`).join('')}</div></section>`:''}<details class="how-details"><summary>Como a revisão funciona</summary><p>Cada questão volta no seu tempo. Quando você acerta, ela demora mais para voltar. Quando erra, volta logo. Assim, você treina mais o que ainda não fixou.</p></details>`;}
function renderStats(){const done=completed().size,all=countLessons(),s=state.sessions.filter(x=>x.courseId===course().id);const best=bestStreak(state.sessions,streakOpts());const correct=s.reduce((v,x)=>v+(Number(x.correct)||0),0),total=s.reduce((v,x)=>v+(Number(x.total)||0),0),dates=Array.from({length:14},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(13-i));return {day:isoDay(d),n:d.getDate(),label:d.toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','')+' '+d.getDate(),has:s.some(x=>isoDay(x.timestamp)===isoDay(d)),xp:sessionXP(s.filter(x=>isoDay(x.timestamp)===isoDay(d)))};}),peak=Math.max(goal(),...dates.map(d=>d.xp)),week={now:dates.slice(7).reduce((n,d)=>n+d.xp,0),before:dates.slice(0,7).reduce((n,d)=>n+d.xp,0)},doneSet=completed(),byLevel=levelCatalog.map(l=>{const ls=course().units.filter(u=>(u.level||'A1')===l.id).flatMap(u=>u.lessons);return {id:l.id,all:ls.length,done:ls.filter(x=>doneSet.has(x.id)).length};}).filter(l=>l.all),wrong=drillPool('erros').length;return `<div class="page-heading"><div><span class="eyebrow">▤ SEU CRESCIMENTO</span><h1>Cada passo conta.</h1><p>Veja como seus estudos de ${esc(langWord())} estão evoluindo.</p></div>${freeChip()}</div><div class="stat-grid"><div class="stat-block"><span>✦ XP DO IDIOMA</span><strong>${sessionXP(s)}</strong><small>Total neste idioma</small></div><div class="stat-block"><span>◈ LIÇÕES</span><strong>${done}<small> / ${all}</small></strong><small>Na trilha atual</small></div><div class="stat-block"><span>◉ ACERTOS</span><strong>${total?Math.round(correct/total*100):0}<small>%</small></strong><small>Em todas as atividades</small></div><div class="stat-block"><span>🔥 DIAS SEGUIDOS</span><strong>${streak(s)}</strong><small>Sequência atual</small></div></div><div class="stats-lower"><section class="white-panel"><h2>Seus últimos 14 dias</h2><p>${week.now?`${week.now} XP nos últimos 7 dias${week.before?week.now>=week.before?`, ${week.now-week.before} a mais que nos 7 anteriores`:`, ${week.before-week.now} a menos que nos 7 anteriores`:''}.`:'Uma lição já acende o primeiro dia.'}</p><div class="xp-bars" role="img" aria-label="XP por dia: ${attributes(dates.map(d=>`${d.label} ${d.xp}`).join(', '))}">${dates.map((d,i)=>`<div class="xp-day"><span class="xp-bar ${d.xp?'':'is-zero'}" style="height:${d.xp?Math.max(8,Math.round(d.xp/peak*100)):4}%"></span><small class="${i===13?'is-today':(13-i)%2?'xp-alt':''}" aria-hidden="true">${i===13?'hoje':d.n}</small></div>`).join('')}</div></section><section class="white-panel"><h2>Conquistas</h2><div class="awards">${[['🌱','Primeiro passo',s.length>0],['💫','100 pontos',sessionXP(s)>=100],['🔥','3 dias de sequência',best>=3],['📘','5 lições completas',done>=5],['🌟','7 dias de sequência',best>=7],['🚀','1.000 pontos',sessionXP(s)>=1000],['📚','25 lições completas',done>=25],['🏔️','30 dias de sequência',best>=30],['🏅',course().coverage==='starter'?'Trilha inicial concluída':'Curso finalizado',all>0&&done>=all]].map(([emoji,label,earned])=>`<div class="award ${earned?'earned':''}"><span>${emoji}</span><div><strong>${label}</strong><small>${earned?'Conquistada':'Ainda por conquistar'}</small></div></div>`).join('')}</div></section></div><section class="simple-section"><h2>Avanço por nível</h2><div class="level-bars">${byLevel.map(l=>`<div><strong>${l.id}</strong><div class="progress-line" role="img" aria-label="${l.done} de ${l.all} lições"><span style="width:${percent(l.done,l.all)}%"></span></div><small>${l.done}/${l.all}</small></div>`).join('')}</div></section>${wrong?`<section class="attention"><div><strong>${wrong} ${wrong===1?'questão pede':'questões pedem'} atenção</strong><p>São as que você errou por último.</p></div>${btn('start-drill','Treinar meus erros','btn primary','data-id="erros"')}</section>`:''}<section class="simple-section"><h2>Como você vai em cada habilidade</h2><p class="muted small">Veja seus acertos nas atividades que você fez e o que vale praticar mais. Não é um certificado.</p><div class="skill-grid">${competencyStats(s,course().id).map(skill=>`<div class="skill-card"><div class="skill-line"><strong>${esc(skill.name)}</strong><span>${skill.percent===null?"Sem dados":`${skill.percent}%`}</span></div><div class="skill-track"><span style="width:${skill.percent??0}%"></span></div><small>${skill.correct}/${skill.total} respostas corretas</small></div>`).join('')}</div></section><section class="simple-section"><h2>Atividade recente</h2><div class="session-list">${s.slice(-8).reverse().map(x=>`<div class="session-row"><span>◈</span><div><strong>${esc(lessons().find(l=>l.id===x.lessonId)?.title||'Revisão')}</strong><small>${new Date(x.timestamp).toLocaleDateString('pt-BR')} · ${x.correct} de ${x.total} certas</small></div><strong>+${x.xp} XP</strong></div>`).join('')||'<div class="empty">Nada por aqui ainda. Sua primeira lição está esperando por você.</div>'}</div></section>`;}
// Ajustes em grupos que abrem e fecham; a escolha se mantém enquanto o app está aberto.
const settingsOpen=new Set(['perfil']);
function settingsGroup(id,title,hint,body){return `<details class="white-panel settings-panel settings-group" data-settings="${id}" ${settingsOpen.has(id)?'open':''}><summary><h2>${title}</h2><small>${hint}</small></summary><div class="settings-body">${body}</div></details>`;}
function renderSettings(){const signed=currentUser(),mine=signed&&state.ownerUid===signed.uid;return `<div class="page-heading"><div><h1>Ajustes</h1></div></div><div class="settings-list">
 ${settingsGroup('perfil','Perfil e aparência',`${esc(state.settings.name)} · meta de ${goal()} XP por dia`,`<label class="form-label">Como quer que o app chame você?<input id="name-input" maxlength="35" value="${attributes(state.settings.name)}" placeholder="Seu nome"></label><label class="form-label">Meta diária de XP<select id="goal-input">${[20,30,50,80,120].map(n=>`<option value="${n}" ${goal()===n?'selected':''}>${n} XP / dia</option>`).join('')}</select></label><label class="form-label">Aparência<select id="theme-input"><option value="dark" ${state.settings.theme==='dark'?'selected':''}>Escura</option><option value="light" ${state.settings.theme==='light'?'selected':''}>Clara</option><option value="auto" ${state.settings.theme==='auto'?'selected':''}>Igual à do aparelho</option></select></label><details class="creator-preferences"><summary>Recursos para criar cursos</summary><p>Isto é para quem quer montar aulas e cursos próprios. Não é preciso para estudar.</p><label class="form-label">Exibir ferramentas de autoria<select id="author-mode-input"><option value="off" ${!state.settings.authorMode?'selected':''}>Não, apenas estudar</option><option value="on" ${state.settings.authorMode?'selected':''}>Sim, mostrar criador de cursos</option></select></label></details>${btn('save-settings','Salvar preferências','btn primary wide')}`)}
 ${settingsGroup('som','Som e microfone','Áudio automático e testes de voz',`<p>Nos exercícios de escuta, o áudio pode tocar sozinho assim que a questão aparece.</p>${btn('toggle-autoplay',lsGet('uai-autoplay')==='0'?'Áudio automático: desligado':'Áudio automático: ligado','btn secondary',`aria-pressed="${lsGet('uai-autoplay')!=='0'}"`)}${typeof navigator!=='undefined'&&'vibrate' in navigator?'<p>No celular, o app vibra de leve quando corrige cada resposta.</p>'+btn('toggle-haptics',lsGet('uai-haptics')==='0'?'Vibrar ao corrigir: desligado':'Vibrar ao corrigir: ligado','btn secondary',`aria-pressed="${lsGet('uai-haptics')!=='0'}"`):''}<p>Teste o som aqui. Para usar o microfone, permita o acesso quando o navegador pedir.</p>${btn('test-voice','♫ Testar áudio em '+esc(langWord()),'btn secondary wide')}${btn('test-mic','🎙 Testar ditado','btn secondary wide')}<div class="mic-test" id="mic-test">${canRecognize()?'O ditado funciona neste navegador.':'O ditado não funciona aqui, mas gravar a sua voz pode funcionar.'}</div><p class="muted small">No iPhone, o ditado depende da versão do Safari. Quando ele não funcionar, você pode sempre digitar a resposta.</p><p class="muted small">Para entender sua fala, o navegador pode usar um serviço dele. O app não envia suas gravações a nenhum servidor.</p>`)}
 ${settingsGroup('conta','Sua conta',signed?esc(signed.email||'Conectado'):configured()?'Opcional: use em mais de um aparelho':'Estudando sem conta',`<p>${signed?'Conectado como <b>'+esc(signed.displayName||signed.email||'usuário')+'</b>. Depois que o progresso deste aparelho vai para a conta, ele passa a ser salvo nela sozinho.':'Você estuda sem conta, e o progresso fica guardado neste aparelho.'}</p>${signed?'<div class="connection-badge">● Conta conectada</div>':''}${configured()?`<p class="cloud-sync-status muted" data-cloud-sync-status role="status">${esc(syncStatusText())}</p>`:''}${configured()&&!signed?`<div class="account-form"><label class="form-label">E-mail<input id="account-email" type="email" enterkeyhint="next" autocomplete="email" maxlength="254"></label><label class="form-label">Senha<input id="account-password" type="password" enterkeyhint="go" autocomplete="current-password" minlength="6" maxlength="128"></label>${btn('login-email','Entrar com e-mail','btn primary wide')}${btn('register-email','Criar conta com e-mail','btn secondary wide')}${btn('reset-password','Recuperar senha','btn text')}${btn('login','Entrar com Google','btn secondary wide')}<p class="muted small">Ao entrar, seu progresso passa a ser guardado também na nuvem. <a href="./privacidade.html">Como cuidamos dos seus dados</a></p></div>`:`<p class="muted small">${configured()?'O app junta suas mudanças e envia de tempos em tempos, para ficar no limite gratuito. Faça um backup de vez em quando.':'Para não perder nada se trocar de aparelho, baixe um backup em “Seus dados e backup”.'}</p>`}${signed?(state.ownerUid===signed.uid?btn('sync','Salvar na conta agora','btn primary wide'):'')+btn('logout','Sair da conta','btn secondary wide'):''}${signed&&!state.ownerUid?btn('link-local-account','Levar o progresso deste aparelho para a conta','btn secondary wide'):''}${Object.keys(state.writing||{}).some(k=>k.startsWith('recovered:'))?'<p class="muted">Há duas versões de algumas anotações, guardadas no backup. Baixe o backup para ver as duas.</p>':''}${signed?btn('delete-account','Excluir minha conta e os dados da nuvem','btn danger-outline wide'):''}`)}
 ${settingsGroup('offline','Instalar e usar offline','App na tela inicial e curso sem internet',renderOfflinePanel())}
 ${settingsGroup('dados','Seus dados e backup','Baixar, restaurar ou apagar',`<p><strong>${state.sessions.length}</strong> lições e treinos · <strong>${Object.keys(state.reviews||{}).length}</strong> revisões · <strong>${Object.keys(state.writing||{}).length}</strong> respostas e anotações neste aparelho.</p><p>Baixe um arquivo com tudo o que você estudou aqui. Com ele, dá para recuperar seu progresso depois.</p>${btn('export-backup','↓ Baixar backup','btn secondary wide')}<label class="btn secondary wide file-label">↑ Restaurar arquivo de backup<input id="backup-file" type="file" accept="application/json,.json" hidden></label>${btn('reset','Apagar dados deste aparelho','btn danger-outline wide')}<small class="muted">Apagar tira daqui o seu progresso, então baixe um backup antes. Se você tiver conta, o que já está nela continua lá, menos os cursos do estúdio e as gravações.</small>`)}
 </div><p class="settings-foot"><a href="./privacidade.html">Privacidade</a> · <a href="https://github.com/uaibrain-lab/UAI-Lingo" target="_blank" rel="noopener noreferrer">Código-fonte</a></p>`;}
function freshCourse(id,title,language,locale){return {id,title,language,nativeLanguage:'Português',flag:'🌐',locale,level:'Introdução',description:'Curso criado no estúdio.',units:[{id:'unidade-1',level:'A1',number:'01',title:'Primeira unidade',subtitle:'Seu conteúdo',color:'#8971f0',icon:'📘',lessons:[]}]};}
function editableCourse(){return state.customCourses.find(x=>x.id===studioCourseId);}
function renderStudio(){let body='';const current=editableCourse();if(studioStep==='home')body=`<div class="studio-header"><div><h2>Seus cursos locais</h2><p>Crie lições do zero e baixe o arquivo para usar de novo ou compartilhar.</p></div>${btn('studio-new','+ Novo curso','btn primary')}</div><div class="studio-course-grid">${state.customCourses.map(c=>`<div class="studio-card"><span class="big-flag">${esc(c.flag||'🌐')}</span><strong>${esc(c.title)}</strong><small>${allLessons(c).length} lições · ${esc(c.language)}</small><div class="studio-actions">${btn('studio-open','Editar','btn secondary',`data-id="${attributes(c.id)}" aria-label="Editar ${attributes(c.title)}"`)}${btn('studio-export','↓ Baixar','btn secondary',`data-id="${attributes(c.id)}" aria-label="Baixar arquivo do curso ${attributes(c.title)}"`)}</div></div>`).join('')||'<div class="empty">Nenhum curso criado por você ainda. Comece com “Novo curso”.</div>'}</div><div class="import-area"><h3>Já tem um arquivo de curso?</h3><p>Abra um curso baixado daqui ou feito por outra pessoa. O app confere o arquivo e o guarda só neste aparelho.</p><label class="btn secondary file-label">↑ Abrir arquivo de curso<input type="file" id="course-file" accept=".json,application/json" hidden></label></div>`;
if(studioStep==='new')body=`<div class="back-link">${btn('studio-home','← Voltar','btn text')}</div><section class="white-panel narrow"><h2>Criar curso</h2><p>Comece com as informações básicas. Você criará as unidades e os exercícios na próxima etapa.</p><label class="form-label">Nome do curso<input id="new-title" maxlength="80" placeholder="Ex.: Espanhol do zero" required></label><label class="form-label">Idioma ensinado<input id="new-language" maxlength="60" placeholder="Ex.: Espanhol"></label><label class="form-label">Código para áudio (BCP 47)<input id="new-locale" value="es-ES" placeholder="es-ES, fr-FR, de-DE"></label>${btn('studio-create','Criar e editar →','btn primary wide')}</section>`;
if(studioStep==='edit'&&current){const selected=current.units.flatMap(u=>u.lessons).find(l=>l.id===studioLessonId);body=`<div class="back-link">${btn('studio-home','← Todos os cursos','btn text')}</div><div class="studio-header"><div><span class="eyebrow">✦ ESTÚDIO LOCAL</span><h2>${esc(current.title)}</h2><p>${esc(current.language)} · ${allLessons(current).length} lições</p></div>${btn('studio-export','↓ Baixar arquivo do curso','btn secondary',`data-id="${attributes(current.id)}"`)}</div><div class="studio-edit-grid"><div class="white-panel"><h3>Estrutura</h3>${current.units.map(u=>`<div class="studio-unit"><strong>${esc(u.title)}</strong>${u.lessons.map(l=>`<button class="studio-lesson ${studioLessonId===l.id?'selected':''}" data-action="studio-pick-lesson" data-id="${attributes(l.id)}">◈ ${esc(l.title)} <small>${l.exercises.length} questões</small></button>`).join('')}<div class="studio-inline"><input id="lesson-name-${attributes(u.id)}" placeholder="Nome da nova lição" maxlength="90">${btn('studio-add-lesson','+','btn secondary',`data-id="${attributes(u.id)}" aria-label="Adicionar lição"`)}</div></div>`).join('')}<div class="studio-inline"><input id="unit-name" placeholder="Nova unidade" maxlength="90">${btn('studio-add-unit','+','btn secondary','aria-label="Adicionar unidade"')}</div>${btn('studio-delete-course','Excluir este curso','btn danger-outline wide')}</div>
 <div class="white-panel"><h3>${selected?'Questões: '+esc(selected.title):'Selecione uma lição'}</h3>${selected?`<p>Objetivo: ${esc(selected.goal||'Praticar o conteúdo da lição')}</p><div class="question-list">${selected.exercises.map((q,i)=>`<div class="question-item"><span>${i+1}. <b>${esc(q.prompt)}</b><small>${q.type} · ${esc(q.answer)}</small></span>${btn('studio-delete-question','×','btn icon-only',`data-id="${attributes(q.id)}" aria-label="Remover exercício"`)}</div>`).join('')||'<p class="muted">Ainda sem exercícios.</p>'}</div><div class="editor-form"><h3>📖 Material teórico</h3><p>Crie uma explicação antes dos exercícios. Aparece na tela de teoria da lição.</p><label class="form-label">Conceito central<textarea id="theory-concept" maxlength="1200" rows="2">${esc(selected.theory?.concept||'')}</textarea></label><label class="form-label">Explicação / regra<textarea id="theory-rule" maxlength="2500" rows="4">${esc(selected.theory?.rule||'')}</textarea></label><label class="form-label">Exemplos (frase no idioma = tradução; um por linha)<textarea id="theory-examples" maxlength="3000" rows="4">${esc((selected.theory?.examples||[]).map(e=>e.source+' = '+e.target).join('\n'))}</textarea></label><label class="form-label">Erro comum<textarea id="theory-mistake" maxlength="1200" rows="2">${esc(selected.theory?.mistake||'')}</textarea></label><label class="form-label">Prática sugerida<textarea id="theory-practice" maxlength="1200" rows="2">${esc(selected.theory?.practice||'')}</textarea></label>${btn('studio-save-theory','Salvar teoria da lição','btn secondary wide')}</div><div class="editor-form"><h3>Adicionar exercício</h3><label class="form-label">Tipo<select id="question-type"><option value="choice">Múltipla escolha</option><option value="type">Digitação</option><option value="order">Ordenar palavras</option><option value="listen">Escuta</option><option value="speak">Fala / microfone</option><option value="match">Associação</option></select></label><label class="form-label">Enunciado<input id="question-prompt" maxlength="300" placeholder="Ex.: Traduza: bom dia"></label><label class="form-label">Resposta esperada<input id="question-answer" maxlength="300" placeholder="Ex.: Good morning"></label><label class="form-label">Alternativas / palavras / pares<input id="question-items" maxlength="500" placeholder="Separar por ; — associação: palavra=tradução"></label><label class="form-label">Frase para escuta (opcional)<input id="question-speech" maxlength="300" placeholder="Frase reproduzida em voz alta"></label><label class="form-label">Explicação (opcional)<input id="question-tip" maxlength="400" placeholder="Por que esta é a resposta?"></label>${btn('studio-add-question','+ Adicionar exercício','btn primary wide')}<small class="muted">Múltipla escolha: separe alternativas por ponto e vírgula. Ordenação: palavras separadas por ponto e vírgula. Associação: pares “Hello=Olá; Goodbye=Tchau”.</small></div>`:'<p>Crie ou escolha uma lição à esquerda para montar os exercícios.</p>'}</div></div>`;}
return `<div class="page-heading"><div><span class="eyebrow">✦ ÁREA DE AUTORIA</span><h1>Seu idioma, suas lições.</h1><p>Monte seus próprios cursos neste aparelho, sem precisar programar.</p></div><span class="local-badge">◉ Somente neste aparelho</span></div>${body}<div class="studio-disclaimer">Os cursos que você cria aqui ficam só neste aparelho e não vão para a sua conta. Use Exportar JSON para guardar uma cópia. Antes de divulgar um curso, peça a um professor para revisar.</div>`;}
function renderPlacementPicker(){
 const names={A1:'Estou começando',A2:'Sei o básico',B1:'Consigo conversar',B2:'Consigo debater',C1:'Uso o idioma em nível avançado',C2:'Tenho fluência muito alta'},available=Object.entries(names).filter(([id])=>course().units.some(u=>u.level===id));
 return `<div class="study-page"><header class="study-top">${btn('placement-cancel','← Voltar','btn secondary')}<span>🧭 DIAGNÓSTICO INICIAL</span><span>${esc(course().language)}</span></header><main class="placement-picker" id="main"><span class="eyebrow">PRIMEIRO, UMA PERGUNTA</span><h1>Como você avalia seu ${esc(langWord())} hoje?</h1><p>Isso só define a dificuldade das primeiras perguntas. Não libera níveis nem unidades, então pode responder com sinceridade.</p><div class="placement-levels" role="group" aria-label="Nível estimado">${available.map(([id,name])=>btn('placement-set-level',`<strong>${id}</strong><span>${name}</span>${placementSelf===id?'<b aria-hidden="true">✓</b>':''}`,`placement-level ${placementSelf===id?'selected':''}`,`data-level="${id}" aria-pressed="${placementSelf===id}"`)).join('')}</div>${diagnosticBank(course().id)?`<div class="placement-levels placement-modes" role="group" aria-label="Tipo de diagnóstico">${btn('placement-set-mode',`<strong>Rápido</strong><span>9 questões · <span class="nowrap">cerca de 10 min</span></span>${placementMode==='quick'?'<b aria-hidden="true">✓</b>':''}`,`placement-level ${placementMode==='quick'?'selected':''}`,`data-mode="quick" aria-pressed="${placementMode==='quick'}"`)}${btn('placement-set-mode',`<strong>Completo</strong><span>24 questões do A1 ao C2 · <span class="nowrap">cerca de 25 min</span></span>${placementMode==='full'?'<b aria-hidden="true">✓</b>':''}`,`placement-level ${placementMode==='full'?'selected':''}`,`data-mode="full" aria-pressed="${placementMode==='full'}"`)}</div><p class="muted small">As questões do diagnóstico não aparecem nas lições e mudam quando você refaz o teste. O rápido cobre estrutura, escuta e leitura em três níveis; o completo inclui uso natural e passa por todos os níveis. Use fone nas questões de escuta.</p>`:''}<p class="muted small">${placementMode==='full'&&diagnosticBank(course().id)?'No modo completo, as perguntas cobrem todos os níveis, sem depender do que você disse sobre o seu.':available.length===1?'Este diagnóstico usa três perguntas do nível disponível. A trilha inicial ainda não mede todo o A1.':'Serão até '+(Math.min(3,available.length)*3)+' perguntas perto do nível que você disse ter.'} O resultado é só um ponto de partida, não um certificado.</p>${btn('placement-start','Começar diagnóstico →','btn primary wide')}</main></div>`;
}
function renderOnboarding(){
 const french=course().id==='fr-pt-a1',starter=course().coverage==='starter',immersion=course().coverage==='immersion';
 return `<section class="welcome-learning"><div class="onboard-symbol">${esc(course().flag||'🌍')}</div><span class="eyebrow">BOAS-VINDAS AO SEU CURSO</span><h1>Você já sabe um pouco de ${esc(langWord())}?</h1><p>${starter?'Esta é uma trilha inicial de A1, em expansão. Você pode estudar vários idiomas com progresso separado.':french?'O francês tem aulas do A1 ao C2, com o jeito que os nativos falam no dia a dia. O conteúdo ainda não passou por revisão de professor nem dá certificado. Cada idioma guarda o seu progresso.':immersion?`${explainTag(course())}. As instruções dos exercícios são sempre em português.`:diagnosticBank(course().id)?'Comece do zero ou faça o diagnóstico: nove perguntas, do A1 ao C2, mostram de onde vale começar. Cada idioma guarda o seu progresso.':'Comece do zero ou indique seu nível estimado e faça um teste rápido para sugerir de onde começar.'}</p><div class="onboard-options"><div class="onboard-option"><span>🌱</span><h2>Começar do zero</h2><p>Aprenda com explicações, exemplos, áudio e exercícios.</p>${btn('begin-zero','Começar na primeira lição →','btn primary wide')}</div><div class="onboard-option"><span>🧭</span><h2>Fazer diagnóstico de nível</h2><p>${starter?'Responda a três perguntas do material A1 disponível.':`Escolha seu nível aproximado e responda a nove perguntas${diagnosticBank(course().id)?', ou faça o completo, de 24':''}.`} O resultado não vale como certificado.</p>${btn('begin-placement',starter?'Testar primeiros passos →':'Escolher meu nível →','btn secondary wide')}</div></div><p class="onboard-note">Seu nível sugerido não marca unidades como concluídas. Os supertestes continuam disponíveis para revisar o conteúdo.</p>${btn('nav','Escolher outro idioma','btn text','data-route="cursos"')}</section>`;
}
let chrChipsLoading=false;
function lessonCharChips(ls,g){const lang=charLang();if(!lang)return '';
 if(!charLab){if(!chrChipsLoading){chrChipsLoading=true;loadOptional('caracteres').then(()=>{if(theoryLessonId===ls.id&&!run&&!exam)render();}).catch(()=>{});}return '';}
 const text=[ls.title,...(Array.isArray(g?.examples)?g.examples:[]).map(x=>x.source)].join(' ');
 const found=[...new Set(text.match(/[\u3400-\u9fff\u3040-\u30ff]/g)||[])].filter(c=>charLab.hasChar(lang,c)).slice(0,30);
 if(!found.length)return '';
 return `<section class="white-panel chr-lesson-chips" aria-label="Caracteres desta lição"><h2>字 Caracteres desta lição</h2><p class="muted small">Toque para ver a origem do desenho e treinar o traçado.</p><div class="chr-chip-row">${found.map(c=>`<button class="chr-chip chr-chip-glyph" lang="${lang==='ja'?'ja':'zh-Hans'}" data-action="goto-char" data-id="${attributes(c)}" aria-label="Abrir ${attributes(c)} no laboratório">${esc(c)}</button>`).join('')}</div></section>`;}
const REGISTER_LABEL={neutro:'neutro',informal:'informal','gíria':'gíria'};
function naturalSpeechCard(ls){
 const n=ls?.natural;if(!n||!Array.isArray(n.lines)||!n.lines.length)return '';
 return `<section class="theory-card natural-speech" aria-label="${attributes(n.label||'Como se fala de verdade')}"><span class="theory-kicker">COMO OS NATIVOS FALAM</span><h2>${esc(n.label||'Como se fala de verdade')}</h2>${n.intro?`<p>${esc(n.intro)}</p>`:''}<div class="examples">${n.lines.map(x=>`<div class="example natural-line"><div><strong lang="${attributes(course().locale)}">${esc(x.source)}</strong><span lang="pt-BR">${esc(x.target)}</span>${x.note?`<small class="natural-note">${x.register?`<b class="register register-${attributes(x.register==='gíria'?'giria':x.register)}">${esc(REGISTER_LABEL[x.register]||x.register)}</b> `:''}${esc(x.note)}</small>`:''}</div>${btn('theory-audio','♫','btn secondary',`data-text="${attributes(x.source)}" aria-label="Ouvir fala"`)}</div>`).join('')}</div>${Array.isArray(n.more)&&n.more.length?`<details class="natural-more"><summary>Mais ${n.more.length} falas do dia a dia</summary><div class="examples">${n.more.map(x=>`<div class="example natural-line"><div><strong lang="${attributes(course().locale)}">${esc(x.source)}</strong><span lang="pt-BR">${esc(x.target)}</span>${x.note?`<small class="natural-note">${x.register?`<b class="register register-${attributes(x.register==='gíria'?'giria':x.register)}">${esc(REGISTER_LABEL[x.register]||x.register)}</b> `:''}${esc(x.note)}</small>`:''}</div>${btn('theory-audio','♫','btn secondary',`data-text="${attributes(x.source)}" aria-label="Ouvir fala"`)}</div>`).join('')}</div></details>`:''}${ls.exercises?.some(e=>e.natural)?'<p class="muted small">Os três últimos exercícios da lição praticam estas falas.</p>':''}</section>`;
}
function renderTheory(){
 const ls=lessons().find(l=>l.id===theoryLessonId);
 if(!ls){theoryLessonId=null;return renderHome();}
 const g=lessonGuide(ls,course().id===sampleCourses[0].id),available=lessonIsUnlocked(ls.id);
 const examples=Array.isArray(g.examples)?g.examples:[];
 const writingLevel=course().units.find(u=>u.id===ls.unitId)?.level||'A1';
 const isRule=!['vocabulary','phrasebook','assessment'].includes(ls.sourceRef?.kind);
 const mode=theoryMode(),ptReady=isPtLoaded(course().id,writingLevel),translated=ls.theory?.lang==='pt',immersion=ls.theory?.kind==='immersion'&&!translated;
 const rubric=writingRubric(writingLevel);
 const rubricChecks=readChecklist(state.writing?.[`rubric:${course().id}:${ls.id}`],writingLevel);
 const draft=state.writing?.[`${course().id}:${ls.id}`]||'';
 const linkedGrammar=course().id==='fr-pt-a1'?grammarRecommendationStatus(ls.id,state.writing):hasEnglishExtras()?englishGrammarStatus(ls.id,state.writing):hasSpanishGrammar()?spanishGrammarStatus(ls.id,state.writing):[];
 const linkedCulture=course().id==='fr-pt-a1'?cultureSummaryForLesson(ls.id):hasEnglishExtras()?englishCultureForLesson(ls.id):hasSpanishGrammar()?spanishCultureForLesson(ls.id):null;
 if(theoryStepLesson!==ls.id){theoryStepLesson=ls.id;theoryStep=0;}
 const steps=[...(immersion&&!isRule?[]:['Conceito']),'Exemplos','Prática'],last=steps.length-1,step=Math.min(theoryStep,last);
 const part=(name,extra='')=>`<div class="theory-step" data-step="${steps.indexOf(name)}" ${steps.indexOf(name)===step?'':'hidden'}${extra}>`;
 const show=(when)=>when?'':'hidden';
 return `<div class="study-page"><header class="study-top">${btn('close-theory','<span>← Voltar<span class="hide-narrow"> à trilha</span></span>','btn secondary','aria-label="Voltar à trilha"')}<span>📖 GUIA DE ESTUDOS</span><span>${esc(course().language)}</span></header>
 <main class="theory-wrap" id="main"><span class="eyebrow">ANTES DE PRATICAR · ${esc(T(ls.unitTitle))}</span><h1>${esc(T(ls.title))}${T(ls.title)!==ls.title?` <span class="title-orig" lang="${attributes(course().locale)}">${esc(ls.title)}</span>`:''}</h1>${(ls.goal||ls.description)!==ls.title?`<p class="theory-summary">${esc(T(ls.goal||ls.description))}</p>`:''}${ptReady&&immersion?ptToolbar(mode,isEnglishHelp(course().id))+(isEnglishHelp(course().id)?`<p class="pt-missing">${isRule?`A explicação está em ${esc(course().language.toLowerCase())}; os exemplos têm tradução em inglês quando disponível.`:'Significados e situações em inglês, quando disponíveis.'}</p>`:''):immersion&&!/^pt/i.test(course().locale)?`<p class="pt-missing">A explicação desta lição ainda está só em ${esc(course().language.toLowerCase())}. A teoria em português já existe no nível A1 de japonês e de chinês.</p>`:''}
 <nav class="theory-steps" aria-label="Etapas da teoria">${steps.map((n,i)=>btn('theory-step',`${i+1}. ${n}`,'theory-tab',`data-id="${i}" ${i===step?'aria-current="step"':''}`)).join('')}</nav>
 ${immersion&&!isRule?'':part('Conceito')+`<section class="theory-card"><span class="theory-kicker">ENTENDA O CONCEITO</span>${immersion?`${g.concept!==ls.title&&g.concept!==(ls.goal||ls.description)?`<h2>${esc(T(g.concept))}</h2>`:''}<div class="md">${ptBlock(course().id,g.rule,mode,course().locale)}</div>`:translated?`${g.concept!==(ls.goal||ls.description)?`<h2>${esc(g.concept)}</h2>`:''}<div class="md">${markdown(g.rule)}</div>${g.original?`<details class="original-theory"><summary>Ver a explicação original em ${esc(course().language.toLowerCase())}</summary><div class="md" lang="${attributes(course().locale)}">${markdown(g.original.rule)}</div></details>`:''}`:`<h2>${esc(g.concept)}</h2><p>${esc(g.rule)}</p>`}</section></div>`}
 ${part('Exemplos')}<section class="theory-card"><span class="theory-kicker">EXEMPLOS NA PRÁTICA</span><h2>Observe como funciona</h2>${immersion&&!ptReady?'<p class="muted small">Os significados, notas e contextos vêm do material original e nem sempre são traduções para o português.</p>':''}${ptReady&&immersion&&examples.length?examplesHTML(course().id,ls,mode,course().locale):`<div class="examples">${examples.length?examples.map(x=>`<div class="example"><div><strong lang="${attributes(course().locale)}">${esc(x.source)}</strong><span lang="${immersion?attributes(course().locale):'pt-BR'}">${esc(x.target)}</span></div>${btn('theory-audio','♫','btn secondary',`data-text="${attributes(x.source)}" aria-label="Ouvir exemplo"`)}</div>`).join(''):'<p>Leia os exercícios e identifique como aplicar o objetivo desta lição.</p>'}</div>`}</section>${naturalSpeechCard(ls)}</div>
 ${part('Prática')}
 ${immersion&&!isRule||translated&&!g.mistake?'':`<section class="theory-card theory-warning"><span class="theory-kicker">EVITE ESTE ERRO</span><h2>Atenção</h2>${immersion?`<div class="md">${ptBlock(course().id,g.mistake,mode,course().locale)}</div>`:translated?`<div class="md">${markdown(g.mistake)}</div>`:`<p>${esc(g.mistake)}</p>`}</section>`}
 <aside class="theory-card tutor-theory"><h2>Ficou com alguma dúvida?</h2><p>Converse com o tutor no seu aparelho, usando esta lição como referência.</p>${btn('tutor-lesson','Perguntar ao tutor','btn secondary',`data-id="${attributes(ls.id)}"`)}</aside>
 ${linkedGrammar.length?`<aside class="theory-card french-lesson-grammar" aria-label="Oficinas de gramática relacionadas"><span class="theory-kicker">REFORÇO OPCIONAL · ${hasEnglishExtras()?'GRAMÁTICA DO INGLÊS':hasSpanishGrammar()?'GRAMÁTICA DO ESPANHOL':'GRAMÁTICA FRANCESA'}</span><h2>Para aprofundar este assunto</h2><p>Oficinas ligadas a esta lição. Você pode fazê-las antes de concluir a lição, e elas não mudam seu progresso na trilha.</p><div class="french-lesson-grammar-list">${linkedGrammar.map(m=>`<div class="french-lesson-grammar-item"><div><strong>${esc(m.title)}</strong><small>${m.status==='verificada'?'Questões já verificadas · você pode revisar':'Oficina disponível · 3 questões e um texto curto'}</small></div>${btn('lesson-grammar-open','Abrir oficina →','btn secondary',`data-id="${attributes(m.id)}" data-lesson="${attributes(ls.id)}"`)}</div>`).join('')}</div><p class="muted small">A ligação com a lição é pelo tema. Não substitui um professor nem segue um livro específico.</p></aside>`:''}
 ${lessonSounds(ls.id).length?`<aside class="theory-card french-lesson-grammar" aria-label="Oficinas de sons relacionadas"><span class="theory-kicker">REFORÇO OPCIONAL · ${hasEnglishExtras()?'SONS DO INGLÊS':hasSpanishGrammar()?'SONS DO ESPANHOL':'SONS DO FRANCÊS'}</span><h2>Ouça e pronuncie</h2><p>Oficinas curtas de pronúncia ligadas a esta lição, com explicação antes da pergunta.</p><div class="french-lesson-grammar-list">${lessonSounds(ls.id).map(m=>`<div class="french-lesson-grammar-item"><div><strong>${esc(m.title)}</strong><small>${lessonSoundAnswered(m.id)?'Já respondida · você pode revisar':'Oficina de sons · 1 questão'}</small></div>${btn('lesson-sound-open','Abrir oficina →','btn secondary',`data-id="${attributes(m.id)}" data-lesson="${attributes(ls.id)}"`)}</div>`).join('')}</div></aside>`:''}
 ${linkedCulture?`<aside class="theory-card french-lesson-culture" aria-label="Oficina de léxico ou cultura relacionada"><span class="theory-kicker">REFORÇO OPCIONAL · ${esc(linkedCulture.kind.toUpperCase())}</span><h2>${esc(linkedCulture.title)}</h2><p>Uma leitura com prática ligada a esta lição. Ela não muda o seu progresso na lição.</p>${btn('lesson-culture-open','Ler e praticar →','btn secondary',`data-id="${attributes(linkedCulture.id)}" data-lesson="${attributes(ls.id)}"`)}</aside>`:''}
 ${immersion?'':`<section class="theory-card"><span class="theory-kicker">EXPERIMENTE</span><h2>Sua vez de aplicar</h2><p>${esc(g.practice)}</p></section>`}
 <details class="theory-card writing-workshop" ${draft?'open':''}><summary><span class="theory-kicker">OPCIONAL · PRODUÇÃO AUTORAL</span><strong>Escreva e desenvolva sua ideia</strong></summary><p>O que você fizer aqui fica guardado neste aparelho. Você pode salvar um rascunho e continuar depois. O texto não recebe nota automática.</p><label class="form-label" for="essay-draft">Seu texto no idioma estudado</label><textarea id="essay-draft" lang="${attributes(course().locale)}" class="answer-input" rows="7" maxlength="6000" placeholder="Escreva no idioma que está estudando…">${esc(draft)}</textarea><div class="writing-meter" id="draft-word-count" aria-live="polite">${wordCount(draft)} palavras no rascunho</div><fieldset class="rubric-fieldset"><legend>Confira seu próprio texto · ${esc(writingLevel)}</legend><p>Marque cada ponto que você já revisou. Isso não é uma nota.</p>${rubric.map((criterion,i)=>`<label class="rubric-item"><input type="checkbox" class="essay-rubric" data-index="${i}" ${rubricChecks[i]?'checked':''}><span>${esc(criterion)}</span></label>`).join('')}</fieldset><div class="writing-actions">${btn('save-writing','💾 Salvar texto e revisão','btn secondary')}<span class="muted small">Salvo neste aparelho · inclua no backup para exportar</span></div></details>
 ${lessonCharChips(ls,g)}</div>
 <div class="theory-actions theory-dock">${btn('close-theory','Voltar','btn secondary theory-exit',show(step===0))}${btn('theory-step','← Etapa anterior','btn secondary theory-prev',`data-id="prev" ${show(step>0)}`)}${charLang()?btn('nav','字 Treinar traçado','btn secondary','data-route="caracteres" title="Abre o laboratório de caracteres"'):''}${btn('theory-step','Continuar →','btn primary wide theory-next',`data-id="next" ${show(step<last)}`)}${available?`${savedRun()?.lessonId===ls.id?btn('resume-run',`▶ Continuar da questão ${savedRun().index+1} de ${savedRun().items.length}`,'btn primary wide'):''}${btn('theory-to-practice',savedRun()?.lessonId===ls.id?'Recomeçar exercícios':step<last?'Ir direto aos exercícios':'Entendi, começar exercícios →',`${savedRun()?.lessonId===ls.id||step<last?'btn secondary':'btn primary'} wide theory-go`)}`:'<span class="muted">A prática será liberada após a lição anterior, mas a teoria é livre.</span>'}</div>
 </main></div>`;
}
function showTheoryStep(to){
 const parts=[...document.querySelectorAll('.theory-step')],tabs=[...document.querySelectorAll('.theory-tab')],last=tabs.length-1;
 theoryStep=Math.max(0,Math.min(last,to==='next'?theoryStep+1:to==='prev'?theoryStep-1:Number(to)||0));
 parts.forEach(p=>p.hidden=Number(p.dataset.step)!==theoryStep);
 tabs.forEach((t,i)=>i===theoryStep?t.setAttribute('aria-current','step'):t.removeAttribute('aria-current'));
 const set=(sel,on)=>{const el=document.querySelector(sel);if(el)el.hidden=!on;};
 set('.theory-exit',theoryStep===0);set('.theory-prev',theoryStep>0);set('.theory-next',theoryStep<last);
 const go=document.querySelector('.theory-go');
 if(go&&savedRun()?.lessonId!==theoryLessonId){const end=theoryStep===last;go.textContent=end?'Entendi, começar exercícios →':'Ir direto aos exercícios';go.classList.toggle('primary',end);go.classList.toggle('secondary',!end);}
 window.scrollTo(0,0);
}
function grantUnit(unit,kind,score){
 const key=course().id;state.waivers=state.waivers.filter(w=>!(w.courseId===key&&w.unitId===unit.id));
 state.waivers.push({courseId:key,unitId:unit.id,lessonIds:unit.lessons.map(l=>l.id),kind,score:score.percent,timestamp:Date.now()});persist();
}
function openExam(kind,unitIndex=0){
 if(kind==='placement'){const diagnostic=createPlacement(course(),placementSelf,{mode:placementMode,attempt:Number(state.courseOnboarding?.[course().id]?.diagnosticAttempts)||0});if(!diagnostic?.questions.length){notify('Ainda não há questões suficientes para o diagnóstico deste curso.',true);return;}placementPicker=false;cleanup();theoryLessonId=null;exam={kind,courseId:course().id,unitIndex:diagnostic.startIndex,questions:diagnostic.questions,index:0,answers:[],responses:Array(diagnostic.questions.length).fill(null),answer:null,order:[],stage:'question',results:[],diagnostic,rating:placementSelf};render();window.scrollTo(0,0);return;}
 cleanup();theoryLessonId=null;const c=course(),unit=c.units[unitIndex];if(!unit){notify('Unidade não encontrada.',true);return;}
 const questions=unitTestQuestions(unit,kind);
 if(!questions.length){notify(`Esta unidade ainda não tem questões suficientes para o ${kind==='placement'?'diagnóstico':'superteste'}.`,true);return;}
 exam={kind,courseId:c.id,unitIndex,questions,index:0,answers:[],responses:Array(questions.length).fill(null),answer:null,order:[],showTranscript:false,stage:'question',results:[]};render();window.scrollTo(0,0);
}
function examInput(){if(!exam)return '';const q=exam.questions[exam.index];return q.type==='order'?exam.order.map(i=>q.tokens[i]).join(' '):exam.answer||'';}
function examCanSubmit(){return !!String(examInput()).trim();}
function examLoadResponse(index){
 exam.index=index;const old=exam.responses[index];exam.answer=old?.value||null;exam.order=old?.order||[];
 render();window.scrollTo({top:0,behavior:'instant'});
}
function examPrevious(){if(!exam||exam.stage!=='question'||exam.index<=0)return;
 if(examCanSubmit())exam.responses[exam.index]={value:examInput(),order:[...exam.order]};
 examLoadResponse(exam.index-1);
}
function examSubmit(){
 if(!exam||exam.stage!=='question'||!examCanSubmit())return;
 exam.responses[exam.index]={value:examInput(),order:[...exam.order]};
 if(exam.index<exam.questions.length-1){examLoadResponse(exam.index+1);return;}
 if(exam.responses.some(v=>!v?.value?.trim())){const missing=exam.responses.findIndex(v=>!v?.value?.trim());examLoadResponse(missing);notify('Complete as respostas antes de finalizar.',true);return;}
 exam.answers=exam.questions.map((q,i)=>({questionId:q.id,correct:isCorrectForLocale(q,exam.responses[i].value,course().locale),response:exam.responses[i].value}));
 if(exam.kind==='placement'){
  const result=gradePlacement(exam.diagnostic,exam.answers,course());
  exam.results=[{unitTitle:`Diagnóstico ${exam.rating}`,correct:result.correct,total:result.total,percent:result.percent,pass:true,byLesson:[],placementResult:result}];
  exam.stage='summary';state.courseOnboarding[course().id]={choice:'placement',selfRated:exam.rating,at:Date.now(),recommendedUnit:result.recommendedUnit,recommendedUnitId:course().units[result.recommendedUnit]?.id,diagnosticScore:result.percent,diagnosticLevels:result.levels,diagnosticMode:result.mode,diagnosticAttempts:(Number(state.courseOnboarding?.[course().id]?.diagnosticAttempts)||0)+1,...(result.skills.length?{diagnosticSkills:result.skills}:{})};persist();
  if(diagnosticBank(course().id))lsSet(lastDiagnosticKey(),JSON.stringify({rating:exam.rating,mode:result.mode,at:Date.now(),items:exam.answers.map(a=>[a.questionId,String(a.response||'').slice(0,300),a.correct?1:0])}));
 } else {
  const unit=course().units[exam.unitIndex],score=scoreUnitTest(unit,exam.answers,exam.kind);
  exam.results.push({unitId:unit.id,unitTitle:unit.title,...score});if(score.pass)grantUnit(unit,exam.kind,score);exam.stage='summary';
 }
 render();window.scrollTo({top:0,behavior:'instant'});
}
const lastDiagnosticKey=()=>`uai-diagnostic:${course().id}`;
function lastDiagnostic(){let saved=null;try{saved=JSON.parse(lsGet(lastDiagnosticKey())||'null');}catch{}
 if(!saved||!Array.isArray(saved.items)||!saved.items.length)return null;
 const questions=saved.items.map(([id])=>diagnosticItemById(course().id,id));
 if(questions.some(q=>!q))return null;
 const answers=saved.items.map(([questionId,response,ok])=>({questionId,response,correct:ok===1}));
 const diagnostic={rating:saved.rating,mode:saved.mode,levels:[...new Set(questions.map(q=>q.assessmentLevel))],questions};
 return {saved,questions,answers,diagnostic};}
function openLastDiagnostic(){const last=lastDiagnostic();if(!last){notify('Nenhum diagnóstico salvo neste aparelho.',true);return;}
 const result=gradePlacement(last.diagnostic,last.answers,course());cleanup();theoryLessonId=null;
 exam={kind:'placement',courseId:course().id,unitIndex:0,questions:last.questions,index:0,answers:last.answers,responses:[],answer:null,order:[],stage:'summary',diagnostic:last.diagnostic,rating:last.saved.rating,results:[{unitTitle:`Diagnóstico ${last.saved.rating}`,correct:result.correct,total:result.total,percent:result.percent,pass:true,byLesson:[],placementResult:result}],reopened:last.saved.at};
 render();window.scrollTo(0,0);}
function placementCorrections(){
 const wrong=exam.answers.map((a,i)=>({answer:a,question:exam.questions[i]})).filter(x=>!x.answer.correct);
 if(!wrong.length)return '<p class="placement-all-right">Você acertou todas as questões deste diagnóstico.</p>';
 return `<section class="exam-corrections" aria-label="Questões que você errou"><h2>Questões que você errou (${wrong.length})</h2><p class="muted small">Anote os pontos abaixo. Cada um leva à lição que explica o assunto.</p>${wrong.map(x=>{const q=x.question;return `<div class="exam-correction"><span class="eyebrow">${esc(q.assessmentLevel||'')}${q.skill?' · '+esc(skillLabel(q.skill)):''}</span><strong>${esc(promptText(course().id,q.prompt,theoryMode()))}</strong>${q.type==='listen'&&q.speech?`<p><span>Áudio:</span> <span lang="${attributes(course().locale)}">${esc(q.speech)}</span></p>`:''}<p class="exam-yours"><span>✗ Sua resposta:</span> <s>${esc(x.answer.response||'Sem resposta')}</s></p><p class="exam-expected"><span>✓ Resposta esperada:</span> <b>${esc(q.answer)}</b></p>${q.tip?`<p class="exam-explanation"><span>Por quê:</span> ${esc(tipText(course().id,q.tip,theoryMode()))}</p>`:''}${q.lessonId&&lessons().some(l=>l.id===q.lessonId)?btn('review-exam-theory','📖 Ver a lição','btn secondary',`data-id="${attributes(q.lessonId)}"`):''}</div>`;}).join('')}</section>`;
}
function renderExam(){
 const unit=course().units[exam.unitIndex],isPlacement=exam.kind==='placement';
 if(isPlacement&&exam.stage==='summary'){
  const result=exam.results[0].placementResult,rec=course().units[result.recommendedUnit],level=rec?.level||'A1';
  return `<div class="study-page"><header class="study-top"><span>🧭 SEU DIAGNÓSTICO</span><span>Resultado preliminar</span></header><main class="exam-summary" id="main"><span class="eyebrow">PONTO DE PARTIDA SUGERIDO${exam.reopened?' · FEITO EM '+esc(new Date(exam.reopened).toLocaleDateString('pt-BR')):''}</span><h1>${esc(level)} — ${esc(rec?.title||'Início')}</h1><div class="exam-score${result.percent<50?' low':''}">${result.correct}/${result.total}<small>respostas corretas · ${result.percent}%</small></div><p>${course().coverage==='starter'?'Este é um teste dos primeiros passos, não de todo o nível A1.':'Antes do teste, você disse que seu nível era '+esc(exam.rating)+'.'} O teste usou ${plural(result.total,'questão','questões')} do conteúdo disponível. O resultado sugere onde começar, mas <strong>não é um certificado e não conclui nenhuma unidade.</strong></p><div class="placement-results">${result.levels.map(r=>`<div><strong>${esc(r.level)}</strong><span>${r.correct} de ${r.total} certas</span></div>`).join('')}</div>${result.skills?.length?`<h2 class="placement-skill-title">Por habilidade</h2><div class="placement-results placement-skills">${result.skills.map(r=>`<div><strong>${esc(skillLabel(r.skill))}</strong><span>${r.correct} de ${r.total} certas</span></div>`).join('')}</div>`:''}${placementCorrections()}<p>As unidades anteriores continuam abertas para você rever a teoria ou fazer os supertestes delas.</p><div class="theory-actions">${btn('finish-exam','Começar pelo nível sugerido →','btn primary wide')}${btn('placement-retry','Refazer diagnóstico','btn secondary')}</div></main></div>`;
 }

 if(exam.stage==='between'||exam.stage==='summary'){
 const res=exam.results.at(-1),final=exam.stage==='summary';
 const corrections=exam.answers.map((a,i)=>({answer:a,question:exam.questions[i]})).filter(x=>!x.answer.correct).slice(0,8);
 const reviewMarkup=corrections.length?`<section class="exam-corrections" aria-label="Revisão das respostas"><h2>Entenda os pontos que faltaram</h2>${corrections.map(x=>`<div class="exam-correction"><strong>${esc(promptText(course().id,x.question.prompt,theoryMode()))}</strong><p><span>Sua resposta:</span> ${esc(x.answer.response||'Sem resposta')}</p><p><span>Resposta esperada:</span> ${esc(x.question.answer)}</p><p class="exam-explanation"><span>Como revisar:</span> ${esc(x.question.tip?tipText(course().id,x.question.tip,theoryMode()):'Confira o contexto e releia a explicação da lição.')}</p>${x.question.lessonId?btn('review-exam-theory','📖 Ver explicação','btn secondary',`data-id="${attributes(x.question.lessonId)}"`):''}</div>`).join('')}</section>`:'';
 const priorities=isPlacement?[]:assessmentReviewPlan(unit,exam.questions,exam.answers);
 const planMarkup=priorities.length?`<section class="review-plan" aria-label="Seu plano de revisão"><div class="review-plan-title"><span>🎯</span><div><h2>Seu próximo passo</h2><p>Revise estes assuntos e tente de novo quando se sentir pronto.</p></div></div>${priorities.map(item=>`<div class="review-plan-item"><div><strong>${esc(item.title)}</strong><span>${esc(item.skill)} · ${item.wrong} de ${plural(item.total,'questão','questões')} para rever</span><p>${esc(item.advice)}</p></div>${btn('review-exam-theory','Revisar teoria →','btn secondary',`data-id="${attributes(item.lessonId)}"`)}</div>`).join('')}</section>`:'';
 const passedUnits=exam.results.filter(x=>x.pass).length;
 const recommended=course().units.find(u=>!((state.waivers||[]).some(w=>w.courseId===course().id&&w.unitId===u.id)));
 const message=isPlacement?(final?recommended?`Comece por “${recommended.title}”. Você pode estudar a teoria de qualquer unidade.`:'Você foi bem em todas as questões deste teste. Para saber seu nível geral com segurança, seria preciso uma avaliação mais completa.':'Você passou nesta unidade. Vamos para a próxima.'):res.pass?'Você passou no superteste. As lições desta unidade foram liberadas.':'Ainda não deu para pular. Revise a teoria e tente de novo quando quiser.';
 return `<div class="study-page"><header class="study-top"><span>🏅 ${isPlacement?'NIVELAMENTO':'SUPERTESTE'}</span><span>${esc(course().language)}</span></header><main class="exam-summary" id="main"><div class="finish-medal">${res.pass?'🏆':'📚'}</div><span class="eyebrow">${res.pass?'VOCÊ PASSOU NO TESTE':'CONTINUE APRENDENDO'}</span><h1>${esc(res.unitTitle)}</h1><div class="exam-score">${res.correct} / ${res.total} <small>acertos · ${res.percent}%</small></div><p>${esc(message)}</p><div class="assessment-breakdown">${res.byLesson.map(row=>`<div><span>${esc(unit.lessons.find(l=>l.id===row.lessonId)?.title||row.lessonId)}</span><strong>${row.correct}/${row.total}</strong>${btn('review-exam-theory','📖 Revisar teoria','btn secondary',`data-id="${attributes(row.lessonId)}"`)}</div>`).join('')}</div>${planMarkup}${reviewMarkup}${isPlacement?`<p class="muted small">${plural(passedUnits,'unidade demonstrada','unidades demonstradas')} neste diagnóstico. O resultado vale somente para o conteúdo introdutório deste curso.</p>`:''}<div class="theory-actions">${!final?btn('exam-next-unit','Avaliar próxima unidade →','btn primary wide'):btn('finish-exam','Ir para a minha trilha →','btn primary wide')}${!isPlacement&&final?btn('retry-unit-test','Refazer superteste','btn secondary'):''}</div></main></div>`;
 }
 const q=exam.questions[exam.index],pct=percent(exam.index,exam.questions.length),answered=examCanSubmit(),contextFirst=['read','dialogue','listen'].includes(q.type);
 return `<div class="study-page exam-page"><header class="study-top">${btn('cancel-exam','× Sair do teste','btn secondary')}<span>${isPlacement?'🧭 TESTE DE NIVELAMENTO':'🏅 SUPERTESTE DA UNIDADE'}</span><span>${exam.index+1} / ${exam.questions.length}</span></header>
 <main class="exam-main" id="main"><div class="run-meter"><span style="width:${pct}%"></span></div><span class="eyebrow">${isPlacement?`DIAGNÓSTICO · ${esc(q.assessmentLevel||unit.level||'Inglês')}`:`UNIDADE ${exam.unitIndex+1} · ${esc(unit.title)}`}</span><p class="muted">Sem dicas durante a avaliação. A correção aparece no resultado final.</p>${shortcutLegend('exam',q.type)}${contextFirst?'':`${detectivePromptHtml(q)||`<h1 class="run-prompt">${esc(promptText(course().id,q.prompt,theoryMode()))}</h1>`}`}
 ${q.type==='read'?`<article class="reading-passage"><div class="reading-passage-head"><strong>Texto de interpretação</strong></div><p lang="${attributes(course().locale)}">${esc(q.passage)}</p></article>`:''}
 ${q.type==='dialogue'?`<div class="reading-passage dialogue-panel"><strong>🎧 Escuta de conversa</strong><p>Ouça atentamente os participantes. A transcrição não é exibida durante o teste.</p>${btn('exam-hear-dialogue','♫ Ouvir conversa','btn primary')}</div>`:''}
 ${q.type==='listen'?`<button class="audio-player" data-action="exam-listen"><span class="sound-circle">♫</span><span><strong>Ouvir frase</strong><small>Toque para escutar novamente</small></span></button><p class="muted small">Se o áudio não estiver disponível, saia do teste e retorne em um navegador compatível.</p>`:''}
 ${contextFirst?`<h1 class="contextual-question">${esc(promptText(course().id,q.prompt,theoryMode()))}</h1>`:''}
 ${q.type==='choice'||q.type==='listen'||q.type==='read'||q.type==='dialogue'?`<div class="choice-grid">${displayChoices(q).map((v,i)=>`<button class="choice ${exam.answer===v?'selected':''}" data-action="exam-choice" data-value="${attributes(v)}"><span class="choice-index">${i+1}</span><span>${esc(v)}</span><span class="choice-check">${exam.answer===v?'✓':'◯'}</span></button>`).join('')}</div>`:''}
 ${q.type==='order'?`<div class="order-section"><div class="answer-line" lang="${attributes(course().locale)}">${exam.order.length?exam.order.map(idx=>`<button class="token chosen" data-action="exam-remove-token" data-index="${idx}">${esc(q.tokens[idx])} ×</button>`).join(''):'<span class="order-placeholder" lang="pt-BR">Escolha as palavras na ordem certa</span>'}</div><div class="token-bank" lang="${attributes(course().locale)}">${q.tokens.map((v,i)=>`<button class="token" data-action="exam-add-token" data-index="${i}" ${exam.order.includes(i)?'disabled':''}>${esc(v)}</button>`).join('')}</div></div>`:''}
 ${q.type==='type'?`<div class="type-wrap"><textarea id="answer-input" class="answer-input" rows="3" placeholder="Sua resposta…" enterkeyhint="done" spellcheck="false" lang="${attributes(course().locale)}">${esc(exam.answer||'')}</textarea><p>Letras maiúsculas e pontuação não contam na correção.${!/^en(-|$)/i.test(course().locale)?(charLang()?' Use as teclas acima ou o teclado do idioma. Espaços são opcionais.':' Respeite os acentos e caracteres do idioma.'):''}</p></div>`:''}
 </main><footer class="exam-footer"><span class="footer-count">Questão <strong>${exam.index+1}/${exam.questions.length}</strong></span><div class="footer-controls">${btn('exam-previous','← Anterior','btn secondary',exam.index===0?'disabled':'')}${btn('exam-submit',exam.index===exam.questions.length-1?'Concluir avaliação →':'Próxima →','btn primary',answered?'':'disabled')}</div></footer></div>`;
}
function makeRun(items,mode='lesson',lessonId=null){if(!items.length){notify('Conclua ao menos uma lição para liberar o treino.');go('aprender');return;}cleanup();run={mode,lessonId,items:items.map(x=>({...x})),index:0,correct:0,results:[],answer:null,order:[],matched:[],matchLeft:null,feedback:null,showTranscript:false,utterance:'',micBusy:false,micMessage:'',manualRecording:false,started:Date.now()};render();window.scrollTo(0,0);}
function startLesson(id){if(!lessonIsUnlocked(id)){notify('Conclua a lição anterior primeiro.',true);return;}const found=lessons().find(l=>l.id===id);if(!found)return;theoryLessonId=id;render();window.scrollTo(0,0);}
function leaveRun(done){if(!run?.results.length){cleanup();done();return;}confirmBox(run.mode==='lesson'?'Parar por agora?':'Sair da revisão?',run.mode==='lesson'?'Você continua desta questão quando voltar.':'As respostas já dadas ficam no seu histórico de revisão.',()=>{cleanup();done();},['Continuar aqui','Sair']);}
function startReview(){const due=dueItems();const learned=lessons().filter(l=>completed().has(l.id));const pool=learned.flatMap(l=>l.exercises);const exercises=due.length?due.slice(0,10):(pool.length?pool.slice().sort(()=>Math.random()-.5).slice(0,8):[]);makeRun(exercises,'review');}
function currentQ(){return run?.items[run.index];}
const runKey=()=>`uai-run:${course().id}`;
const runTotal=()=>run.items.filter(x=>!x.retry).length;
function saveRun(){if(run?.mode!=='lesson'||run.finished)return;const next=run.index+(run.feedback?1:0);if(!next||next>=run.items.length){lsSet(runKey(),'');return;}
 lsSet(runKey(),JSON.stringify({lessonId:run.lessonId,index:next,correct:run.correct,results:run.results,items:run.items.map(x=>[x.id,x.retry?1:0]),at:Date.now()}));}
function savedRun(){let r=null;try{r=JSON.parse(lsGet(runKey())||'null');}catch{}
 if(!r||!Array.isArray(r.items)||!Array.isArray(r.results)||!Number.isInteger(r.index)||Date.now()-r.at>7*864e5)return null;
 const ls=lessons().find(l=>l.id===r.lessonId);if(!ls||!lessonIsUnlocked(ls.id))return null;
 const byId=new Map((ls.exercises||[]).map(e=>[e.id,e])),items=r.items.map(([id,retry])=>byId.has(id)?{...byId.get(id),...(retry?{retry:true}:{})}:null);
 // Se o conteúdo da lição mudou, é mais seguro recomeçar.
 if(!items.length||items.includes(null)||r.index<1||r.index>=items.length)return null;return{...r,items,title:T(ls.title)};}
function resumeRun(){const r=savedRun();if(!r){notify('Não há prática para retomar.');return;}theoryLessonId=null;makeRun(r.items,'lesson',r.lessonId);run.index=r.index;run.correct=r.correct;run.results=r.results;render();autoPlay();}
function autoPlay(){const q=run&&!run.finished&&!run.feedback?currentQ():null;if(q?.type!=='listen'||lsGet('uai-autoplay')==='0')return;try{speak(q.speech,course().locale,.82);}catch{}}
// Teclado na tela: quem está começando ainda não tem o teclado do idioma instalado.
const ACCENTS={fr:'éèêëàâçùûîïôœ',es:'áéíóúñü¿¡',it:'àèéìòù',de:'äöüß',pt:'áâãàçéêíóôõú',pl:'ąćęłńóśźż',cs:'áčďéěíňóřšťúůýž',hr:'čćđšž',ro:'ăâîșț',sv:'åäö',da:'æøå',fi:'äö',nl:'éëïóö'};
let audioSilent=false;
// Escuta e ditado (escrever o que ouviu) mostram o mesmo botão de áudio.
const hearsAudio=q=>q?.type==='listen'||(q?.type==='type'&&!!q.speech);
onSpeechSilent(()=>{audioSilent=true;if(run&&!run.finished&&!run.feedback&&hearsAudio(currentQ()))render();});
globalThis.speechSynthesis?.addEventListener?.('voiceschanged',()=>{if(run&&!run.finished&&!run.feedback&&hearsAudio(currentQ())&&voiceStatus(course().locale)==='missing')render();});
function voiceSteps(){const ua=navigator.userAgent||'';if(isIOS())return 'Ajustes → Acessibilidade → Conteúdo Falado → Vozes.';if(/android/i.test(ua))return 'Abra Configurações, busque “texto para fala” e baixe os dados de voz do idioma.';if(/mac os/i.test(ua))return 'Ajustes do Sistema → Acessibilidade → Conteúdo Falado → Voz do sistema.';if(/linux|cros/i.test(ua))return 'Use o Chrome ou o Edge, que trazem vozes on-line.';return 'Configurações → Hora e idioma → Fala → Adicionar vozes. O Edge já traz vozes on-line.';}
function soundHelp(){const missing=voiceStatus(course().locale)==='missing';if(!missing&&!audioSilent)return '';const lang=course().language.toLowerCase();
 return `<div class="sound-help" role="status"><strong>${missing?`Este aparelho não tem voz em ${esc(lang)}.`:'O áudio não começou.'}</strong><p>${missing?'Você pode instalar uma grátis:':`Confira o volume e o modo silencioso. Se continuar, instale a voz em ${esc(lang)}:`}</p><p>${voiceSteps()}</p>${run&&!run.feedback?btn('skip-speak','Pular esta escuta, sem perder ponto','btn text'):''}</div>`;}
function typeKeys(q){const lang=course().locale.slice(0,2).toLowerCase(),big=['ja','zh','ko','ru'].includes(lang);
 const chars=big?[...new Set([...String(q.answer)].filter(c=>/[\p{L}\p{N}ー]/u.test(c)))].sort((a,b)=>a.codePointAt(0)-b.codePointAt(0)):[...(ACCENTS[lang]||'')];if(!chars.length)return '';
 const key=(c,label,cls='')=>`<button type="button" class="type-key ${cls}" data-action="type-char" data-char="${attributes(c)}" ${label?`aria-label="${label}"`:''}>${c==='\b'?'⌫':c===' '?'espaço':esc(c)}</button>`;
 return `<div class="type-keys ${big?'big':''}" lang="${attributes(course().locale)}" role="group" aria-label="${big?'Letras desta resposta':'Letras com acento'}">${chars.map(c=>key(c)).join('')}${big&&/\s/.test(q.answer)&&!['ja','zh'].includes(lang)?key(' ','Espaço'):''}${key('\b','Apagar')}</div>`;}
// Detetive de erros: a frase com erro vem num cartão próprio, no idioma do curso, em vez de dentro de um título longo.
function detectivePromptHtml(q){if(!q||!q.detective)return '';const m=String(q.prompt||'').match(/^🔎 Ache o erro\. Alguém escreveu “(.+?)”(?:, querendo dizer “(.+?)”)?\. Qual é a frase certa\?$/);if(!m)return '';return `<h1 class="run-prompt detective-title">🔎 Ache o erro</h1><figure class="detective-wrong"><figcaption>Alguém escreveu:</figcaption><p lang="${attributes(course().locale)}">${esc(m[1])}</p>${m[2]?`<p class="detective-meaning">Querendo dizer “${esc(m[2])}”</p>`:''}</figure><p class="run-support detective-ask">Qual é a frase certa?</p>`;}
function renderRun(){if(run.finished)return renderFinish();if(Number.isInteger(run.reviewIndex))return renderRunReview();const q=currentQ();const pct=percent(run.index,run.items.length);const currentLesson=lessons().find(x=>x.id===run.lessonId);const typeNames={choice:'ESCOLHA A RESPOSTA',order:'ORGANIZE AS PALAVRAS',type:'ESCREVA A RESPOSTA',listen:'OUÇA COM ATENÇÃO',speak:'PRATIQUE SUA FALA',match:'FAÇA AS ASSOCIAÇÕES',read:'LEITURA E INTERPRETAÇÃO',dialogue:'ESCUTA E COMPREENSÃO DE DIÁLOGO'};const contextFirst=['read','dialogue','listen'].includes(q.type);return `<div class="run-wrap"><header class="run-header"><button class="run-back" data-action="leave-run" aria-label="Sair da lição">×</button><div class="run-progress"><div class="run-meter"><span style="width:${pct}%"></span></div><small>${run.index+1} de ${run.items.length}</small></div><span class="run-xp">✦ ${run.correct*10} XP</span></header><main class="run-main" id="main">${run.mode==='lesson'&&run.index===0&&currentLesson?`<div class="lesson-context"><span>NESTA LIÇÃO</span><strong>${esc(T(currentLesson.goal||currentLesson.description))}</strong></div>`:''}<div class="question-count">${q.retry?'↻ DE NOVO · ':''}${typeNames[q.type]||'ATIVIDADE'} <span>· ${esc(course().language)}</span></div>${shortcutLegend('run',q.type)}${contextFirst?'':`${detectivePromptHtml(q)||`<h1 class="run-prompt">${esc(promptText(course().id,q.prompt,theoryMode()))}</h1>`}${['type','speak'].includes(q.type)&&theoryMode()!=='orig'&&ptSupport(course().id,q.answer)?`<p class="run-support">${esc(ptSupport(course().id,q.answer))}</p>`:''}`}${q.type==='read'?`<article class="reading-passage"><div class="reading-passage-head"><strong>Leia o texto em ${esc(langWord())}</strong>${btn('read-audio','♫ Ouvir texto','btn secondary')}</div><p lang="${attributes(course().locale)}">${esc(q.passage)}</p></article>`:''}${q.type==='dialogue'?`<section class="reading-passage dialogue-panel" aria-label="Diálogo de escuta"><div class="reading-passage-head"><strong>🎧 Conversa entre ${esc([...new Set(q.turns.map(t=>t.speaker))].join(' e '))}</strong>${btn('hear-dialogue','♫ Ouvir diálogo','btn primary')}${btn('hear-dialogue-slow','♫ Ouvir devagar','btn secondary')}</div><p class="muted small">Escute a conversa e responda ao que foi perguntado. Você pode repetir o áudio.</p>${btn('toggle-transcript','Mostrar / ocultar transcrição','btn secondary')}${run.showTranscript?`<div class="dialogue-lines" lang="${attributes(course().locale)}">${q.turns.map(t=>`<p><strong>${esc(t.speaker)}:</strong> ${esc(t.text)}</p>`).join('')}</div>`:''}</section>`:''}${hearsAudio(q)?`<p class="question-subtitle">Toque no botão para ouvir. Você pode escutar quantas vezes precisar.</p><button class="audio-player" data-action="listen" aria-label="Ouvir frase"><span class="sound-circle">♫</span><span><strong>Ouvir frase</strong><small>Velocidade normal · ${esc(langWord())}</small></span><span class="audio-bars">▂ ▆ ▃ ▇ ▄</span></button>${btn('listen-slow','🐢 Ouvir devagar','btn secondary slow-audio')}${soundHelp()}<button class="transcript-toggle" data-action="toggle-transcript">${run.showTranscript?"Ocultar transcrição":"O áudio não funciona? Ver transcrição"}</button>${run.showTranscript?`<div class="transcript"><strong>Transcrição:</strong> <span lang="${attributes(course().locale)}">${esc(q.speech)}</span></div>`:""}`:''}${contextFirst?`<h1 class="contextual-question">${esc(promptText(course().id,q.prompt,theoryMode()))}</h1>`:''}
 ${q.type==='choice'||q.type==='listen'||q.type==='read'||q.type==='dialogue'?`<div class="choice-grid">${displayChoices(q).map((v,i)=>`<button class="choice ${run.answer===v?'selected':''} ${run.feedback?(v===q.answer?'is-right':run.answer===v?'is-wrong':''):''}" data-action="choose" data-value="${attributes(v)}" ${run.feedback?'disabled':''}><span class="choice-index">${i+1}</span><span>${esc(v)}</span><span class="choice-check">${run.feedback&&run.answer===v&&v!==q.answer?'✕':run.answer===v||run.feedback&&v===q.answer?'✓':'◯'}</span></button>`).join('')}</div>`:''}
 ${q.type==='order'?`<div class="order-section"><div class="answer-line" lang="${attributes(course().locale)}">${run.order.length?run.order.map(idx=>`<button class="token chosen" data-action="remove-token" data-index="${idx}" ${run.feedback?'disabled':''}>${esc(q.tokens[idx])}${run.feedback?'':' ×'}</button>`).join(''):'<span class="order-placeholder" lang="pt-BR">Escolha as palavras na ordem certa</span>'}</div><div class="token-bank" lang="${attributes(course().locale)}">${q.tokens.map((token,i)=>`<button class="token" data-action="add-token" data-index="${i}" ${run.order.includes(i)||run.feedback?'disabled':''}>${esc(token)}</button>`).join('')}</div></div>`:''}
 ${q.type==='type'?`<div class="type-wrap"><textarea id="answer-input" class="answer-input" rows="3" placeholder="Escreva sua resposta aqui…" enterkeyhint="done" autocapitalize="${charLang()?'off':'sentences'}" lang="${attributes(course().locale)}" autocomplete="off" autocorrect="off" spellcheck="false" ${run.feedback?'disabled':''}>${esc(run.answer||'')}</textarea>${run.near&&!run.feedback?`<p class="near-miss">${esc(run.near)}</p>`:''}${run.feedback?'':typeKeys(q)}<p>Letras maiúsculas e pontuação não contam na correção.${!/^en(-|$)/i.test(course().locale)?(charLang()?' Use o teclado do idioma e copie exatamente os caracteres do modelo.':' Respeite os acentos e caracteres do idioma.'):''}</p></div>`:''}
 ${q.type==='match'?`<div class="match-columns"><div lang="${attributes(course().locale)}">${q.pairs.map(([left],i)=>`<button class="match-cell ${run.matchLeft===i?'selected':''} ${run.matched.includes(i)?'matched':''}" data-action="match-left" data-index="${i}" ${run.matched.includes(i)||run.feedback?'disabled':''}>${esc(left)}</button>`).join('')}</div><div>${[...q.pairs.map((p,i)=>({text:p[1],source:i}))].reverse().map(v=>`<button class="match-cell ${run.matched.includes(v.source)?'matched':''}" data-action="match-right" data-index="${v.source}" ${run.matched.includes(v.source)||run.feedback?'disabled':''}>${esc(promptText(course().id,v.text,theoryMode()))}</button>`).join('')}</div></div><p class="match-hint">${run.matched.length} de ${q.pairs.length} pares associados</p>`:''}
 ${q.type==='speak'?`<div class="speak-card"><div class="speak-target"><small>FRASE PARA PRATICAR</small><strong lang="${attributes(course().locale)}">${esc(q.answer)}</strong>${q.speech?btn('listen','♫ Ouvir a pergunta','btn secondary'):''}${btn('model-audio','♫ Ouvir exemplo','btn secondary')}</div><div class="mic-orb">🎙</div><p>Toque no microfone e diga a frase em voz alta.</p>${btn('recognize',run.micBusy?'Ouvindo…':'🎙 Falar agora','btn primary mic-button',run.micBusy?'disabled':'')}<p id="mic-message" class="mic-state">${esc(run.micMessage||(canRecognize()?'O app tenta entender as palavras que você disser.':'Seu navegador não oferece reconhecimento automático de fala.'))}</p><div class="speak-alternatives"><span>Não conseguiu usar o reconhecimento?</span>${btn('toggle-manual',run.manualRecording?'Ocultar alternativa':'Digitar ou gravar para comparar','btn text')}</div>${run.manualRecording?`<div class="voice-fallback"><label class="form-label">Digite o que você falou (o app confere só o texto)<input id="speech-fallback" enterkeyhint="done" lang="${attributes(course().locale)}" value="${attributes(run.answer||'')}" placeholder="Digite a frase"></label>${btn('speech-submit','Verificar texto','btn secondary')}<div class="record-buttons">${btn('record','⏺ Gravar minha voz','btn secondary')}${btn('stop-record','■ Parar gravação','btn secondary')}<span id="recording-status"></span></div><div id="recording-playback"></div><p class="muted small">A gravação é reproduzida apenas neste aparelho e não recebe nota de pronúncia automática.</p></div>`:''}</div>`:''}
 </main><footer class="run-footer ${run.feedback?(run.feedback.correct?'correct':'incorrect'):''}"><span class="footer-count">Questão <strong>${run.index+1}/${run.items.length}</strong></span><div class="run-nav-actions">${btn('run-prev','← Rever anterior','btn secondary',run.index===0?'disabled':'')}</div>${run.feedback?`<div class="feedback-message"><div class="feedback-icon">${run.feedback.correct?'✓':'↻'}</div><div><strong>${run.feedback.correct?'Boa! Você acertou.':'Essa ainda não foi. Tudo bem!'}</strong><p>${(()=>{const tip=q.tip?tipText(course().id,q.tip,theoryMode()):'Continue praticando para fixar.',bare=t=>String(t||'').replace(/[\s.,!?。、！？]/g,'').toLowerCase(),wrong=!run.feedback.correct&&q.type!=='match';
 // Quando a dica já começa pela resposta (comum em japonês), ela não aparece duas vezes.
 if(wrong&&bare(q.answer)&&bare(String(tip).split(/[。.!?！？(（]/)[0])===bare(q.answer))return 'Resposta esperada: '+esc(tip);
 {const pt=!q.ptExtra&&theoryMode()!=='orig'&&ptSupport(course().id,q.answer);return (wrong?'Resposta esperada: <strong class="feedback-answer" lang="'+attributes(course().locale||'')+'">'+esc(q.answer)+'</strong>'+(pt?' ('+esc(pt)+')':'')+(tip?'<br>':''):'')+esc(tip);}})()}${run.feedback.note?'<br>'+esc(run.feedback.note):''}</p></div></div>${btn('next-question',run.index===run.items.length-1?'Ver resultado →':'Continuar →','btn primary footer-button')}`:`<div class="run-help">✦ Errar faz parte de aprender.</div>${q.type==='match'?`<span class="muted">Toque nos pares correspondentes</span>`:q.type==='speak'?`<span class="muted">Fale ou use a alternativa em texto</span>${btn('skip-speak','Pular esta fala','btn text')}`:btn('check-answer','Verificar resposta →','btn primary footer-button',runCanCheck()?'':'disabled')}`}</footer></div>`;}
function renderRunReview(){const index=run.reviewIndex,q=run.items[index],result=run.results[index];return `<div class="run-wrap"><header class="run-header"><button class="run-back" data-action="run-review-close" aria-label="Voltar à questão atual">←</button><div class="run-progress"><div class="run-meter"><span style="width:${percent(index+1,run.items.length)}%"></span></div><small>Revisão · ${index+1}/${run.items.length}</small></div><span class="run-xp">REVISÃO</span></header><main class="run-main" id="main"><span class="eyebrow">QUESTÃO JÁ RESPONDIDA</span>${q.passage?`<article class="reading-passage" lang="${attributes(course().locale)}"><p>${esc(q.passage)}</p></article>`:''}${q.type==='dialogue'&&Array.isArray(q.turns)?`<article class="reading-passage dialogue-panel" lang="${attributes(course().locale)}"><strong>Transcrição do diálogo</strong><div class="dialogue-lines">${q.turns.map(t=>`<p><strong>${esc(t.speaker)}:</strong> ${esc(t.text)}</p>`).join('')}</div></article>`:''}${q.type==='listen'&&q.speech?`<article class="reading-passage" lang="${attributes(course().locale)}"><strong>Transcrição do áudio</strong><p>${esc(q.speech)}</p></article>`:''}<h1 class="contextual-question">${esc(promptText(course().id,q.prompt,theoryMode()))}</h1><section class="theory-card"><h2>${result?.correct?'✓ Você acertou':'Revise esta resposta'}</h2><p><strong>Resposta esperada:</strong> ${esc(q.answer||'Associação de pares')}</p><p>${esc(q.tip?tipText(course().id,q.tip,theoryMode()):'Use a teoria para consolidar o conteúdo.')}</p></section><p class="muted small">Esta tela é somente de revisão. Sua pontuação não será alterada.</p></main><footer class="run-footer"><span class="footer-count">Revisão ${index+1}/${run.items.length}</span><div class="footer-controls">${btn('run-review-prev','← Anterior','btn secondary',index===0?'disabled':'')}${btn('run-review-next',index>=run.index-1?'Voltar à atual →':'Próxima →','btn primary')}</div></footer></div>`;}
function runCanCheck(){if(!run||run.feedback)return false;const q=currentQ();if(q.type==='order')return run.order.length>0;if(q.type==='type')return String(run.answer||'').trim().length>0;if(q.type==='match')return run.matched.length===q.pairs.length;if(q.type==='speak')return false;return !!run.answer;}
// Fim da lição: meta do dia e sequência, com uma comemoração curta quando a meta é cumprida nesta sessão.
function finishDay(earned){
 const st=streakNow(),today=todayXP(state.sessions),g=goal(),hit=today-earned<g&&today>=g,todayKey=isoDay(Date.now()),
  firstToday=state.sessions.filter(x=>isoDay(x.timestamp)===todayKey).length===1,n=st.days;
 const days=n===1?'1 dia':`${n} dias`;
 return `<div class="finish-day" role="status"><div class="finish-goal${hit?' is-hit':''}"><span>${hit?'🎉 Meta de hoje cumprida':'Meta de hoje'}</span><strong>${Math.min(today,g)}/${g} XP</strong></div><div class="progress-line" aria-hidden="true"><span style="width:${Math.min(100,percent(today,g))}%"></span></div><p>${firstToday&&[3,7,14,30,60,100,200,365].includes(n)?`🎉 Você chegou a ${days} seguidos!`:'🔥 '+(firstToday&&n>1?`Sequência de ${days}. Hoje já conta!`:n===1&&firstToday?'Sua sequência começou hoje.':n>0?`Sequência de ${days}.`:'Sua sequência começa hoje.')}</p></div>`;
}
function renderFinish(){const correct=run.correct,total=runTotal(),missed=run.items.filter((x,i)=>!x.retry&&run.results[i]?.correct===false&&x.type!=='match').slice(0,6),upcoming=run.mode==='lesson'?nextLesson():null,earned=correct*10+15,mastered=run.mode!=='lesson'||correct/total>=.7,
 // Fora da lição não há reprovação, mas um treino fraco não merece troféu: os erros voltam logo para a revisão.
 shaky=run.mode!=='lesson'&&correct/total<.7,done=run.mode==='review'?'REVISÃO CONCLUÍDA':'PRÁTICA CONCLUÍDA';return `<div class="finish-wrap"><div class="finish-medal" aria-hidden="true">${mastered&&!shaky?'🏆':'📘'}<span>✧</span></div><div class="eyebrow">${shaky?done:mastered?done:'HORA DE REVISAR'}</div><h1>${shaky?'Bom treino. Os erros voltam logo':mastered?'Você chegou mais longe!':'Mais uma tentativa faz diferença'}</h1><p>${shaky?'O que você errou volta para a revisão daqui a 10 minutos. Veja abaixo o que rever.':mastered?'Seu esforço conta. Continue avançando!':'Para concluir esta lição, acerte pelo menos 70%. Releia a teoria e tente de novo.'}</p><div class="finish-stats"><div><span>ACERTOS</span><strong>${correct}/${total}</strong></div><div><span>PRECISÃO</span><strong>${percent(correct,total)}%</strong></div><div><span>XP GANHO</span><strong>+${earned}</strong></div></div>${finishDay(earned)}<div class="finish-actions">${run.mode==='lesson'&&mastered&&upcoming&&upcoming.id!==run.lessonId?btn('finish-next',`Próxima lição: ${esc(T(upcoming.title))} →`,'btn primary wide',`data-id="${attributes(upcoming.id)}"`):run.mode==='lesson'&&!mastered?btn('finish-again','Tentar de novo','btn primary wide'):''}${run.mode==='lesson'&&!mastered?btn('finish-theory','Reler a teoria','btn secondary wide'):''}${btn('finish-return','Voltar à trilha','btn secondary wide')}${btn('finish-review','Praticar mais','btn text')}</div>${missed.length?`<section class="finish-missed" aria-label="Para rever"><h2>Para rever</h2>${missed.map(q=>`<div><strong lang="${attributes(course().locale)}">${esc(q.answer)}</strong>${q.type==='order'&&q.tip?`<small>${esc(String(q.tip).split('\n')[0])}</small>`:!q.ptExtra&&ptSupport(course().id,q.answer)?`<small>${esc(ptSupport(course().id,q.answer))}</small>`:q.ptExtra&&q.tip?`<small>${esc(q.tip)}</small>`:q.prompt&&q.type!=='match'?`<small>${esc(String(q.prompt).split('\n')[0])}</small>`:''}</div>`).join('')}</section>`:''}</div>`;}
function markResult(correct,note=''){if(!run||run.feedback)return;stopRecognition();run.micBusy=false;const q=currentQ();run.results.push({id:q.id,type:q.type,correct,...(q.retry?{retry:true}:{})});if(lsGet('uai-haptics')!=='0')try{navigator.vibrate?.(correct?15:[40,60,40]);}catch{}
 // A repetição de um erro serve para fixar: não muda a nota nem a agenda de revisão.
 if(!q.retry){if(correct)run.correct++;state.reviews=recordReview(state.reviews,`${course().id}:${q.id}`,correct);persist();}
 if(!correct&&!q.retry&&q.type!=='speak'){run.items.push({...q,retry:true});note=note||`Essa questão volta no fim ${run.mode==='lesson'?'da lição':'do treino'}.`;}
 run.feedback={correct,note};saveRun();render();}
function checkAnswer(){if(!runCanCheck())return;const q=currentQ();let value=run.answer;if(q.type==='order')value=run.order.map(i=>q.tokens[i]).join(' ');if(q.type==='match')value='matched';
 if(q.type==='type'&&!run.near){const near=nearMiss(q,value,course().locale);if(near){run.near=near==='accent'?'Quase! As letras estão certas, só confira os acentos.':'Quase! Falta acertar uma letra. Confira e tente de novo.';render();announce(run.near);return;}}
 markResult(isCorrectForLocale(q,value,course().locale));}
async function moveNext(){if(!run||!run.feedback)return;if(run.index<run.items.length-1){run.index++;run.near='';run.answer=null;run.order=[];run.matched=[];run.matchLeft=null;run.hadMatchError=false;run.feedback=null;run.micBusy=false;run.micMessage='';run.manualRecording=false;run.showTranscript=false;cleanup();render();autoPlay();return;}
 const now=Date.now(),item={id:crypto.randomUUID?.()||`${Date.now()}-${Math.random()}`,timestamp:now,courseId:course().id,lessonId:run.lessonId||'review',correct:run.correct,total:runTotal(),xp:run.correct*10+15,mode:run.mode,details:run.results.filter(r=>!r.retry).map(({id,type,correct})=>({id,type,correct}))};state.sessions.push(item);if(run.mode==='lesson'&&item.total>0&&item.correct/item.total>=.7){state.mastery=state.mastery||{};const saved=state.mastery[item.courseId]||{};saved[item.lessonId]=Math.max(Number(saved[item.lessonId]||0),now);state.mastery[item.courseId]=saved;}persist();run.finished=true;if(run.mode==='lesson')lsSet(runKey(),'');cleanup();render();window.scrollTo?.(0,0);}
function download(name,content,type='application/json;charset=utf-8'){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);}
let confirmAction=null,focusBeforeConfirm=null;
function confirmBox(title,description,callback,labels=['Cancelar','Confirmar']){if(document.getElementById('confirm-dialog'))return;focusBeforeConfirm=document.activeElement||null;confirmAction=callback;const box=document.createElement('div');box.className='modal-cover';box.id='confirm-dialog';box.innerHTML=`<div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="confirm-title"><div class="modal-symbol">⚠</div><h2 id="confirm-title">${esc(title)}</h2><p>${esc(description)}</p><p class="modal-keyboard-hint">Esc cancela · Tab navega entre os botões</p><div class="modal-actions">${btn('cancel-confirm',esc(labels[0]),'btn secondary')}${btn('accept-confirm',esc(labels[1]),'btn danger')}</div></div>`;document.body.appendChild(box);const back=$('#app');if(back)back.inert=true;box.querySelector('button').focus();}
function closeConfirm(){const back=$('#app');if(back)back.inert=false;document.getElementById('confirm-dialog')?.remove();confirmAction=null;const former=focusBeforeConfirm;focusBeforeConfirm=null;former?.isConnected&&former?.focus?.({preventScroll:true});}
function studioUpdate(cb){const c=editableCourse();if(!c)return;cb(c);markCoursesDirty();persist();render();}
function selectField(id){return document.getElementById(id)?.value.trim()||'';}
function studioQuestion(){const c=editableCourse(),ls=c?.units.flatMap(u=>u.lessons).find(l=>l.id===studioLessonId);if(!ls)return;const type=selectField('question-type'),prompt=selectField('question-prompt'),answer=selectField('question-answer'),tip=selectField('question-tip'),raw=selectField('question-items'),speech=selectField('question-speech');if(!prompt||!answer){notify('Preencha o enunciado e a resposta esperada.',true);return;}const q={id:`${ls.id}-q${Date.now().toString(36)}`,type,prompt,answer,tip};let items=raw.split(';').map(v=>v.trim()).filter(Boolean);
 if(type==='choice'||type==='listen'){if(items.length<2||items.length>8){notify('Informe de 2 a 8 alternativas separadas por ;',true);return;}q.choices=items;if(!items.includes(answer)&&type==='choice'){notify('A resposta deve estar entre as alternativas.',true);return;}if(type==='listen')q.speech=speech||answer;}
 if(type==='order'){if(items.length<2){notify('Informe as palavras separadas por ;',true);return;}q.tokens=items;}
 if(type==='match'){const pairs=items.map(x=>x.split('=').map(t=>t.trim()));if(pairs.length<2||pairs.length>8||pairs.some(p=>p.length!==2||!p[0]||!p[1])){notify('Use pelo menos dois pares no formato palavra=tradução; palavra=tradução',true);return;}q.pairs=pairs;q.answer='matched';}
 if(ls.exercises.length>=30){notify('Limite de 30 exercícios por lição.',true);return;}
 ls.exercises.push(q);markCoursesDirty();persist();render();notify('Exercício adicionado à lição.');}
async function fileText(file,maxBytes=1_500_000){if(!file||file.size>maxBytes)throw Error(`Arquivo ausente ou acima de ${maxBytes===1_500_000?'1,5':'15'} MB.`);return file.text();}
// Antes de substituir os dados, mostra o que há no arquivo e no aparelho (evita restaurar um backup antigo por engano).
function restoreSummary(file,local){const info=d=>({s:Array.isArray(d?.sessions)?d.sessions.length:0,r:d?.reviews&&typeof d.reviews==='object'?Object.keys(d.reviews).length:0,last:(Array.isArray(d?.sessions)?d.sessions:[]).reduce((m,x)=>Math.max(m,Number(x?.timestamp)||0),0)});
 const f=info(file),l=info(local),day=t=>new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date(t));
 return `O arquivo tem ${plural(f.s,'sessão','sessões')} e ${plural(f.r,'revisão','revisões')}${f.last?`, com último estudo em ${day(f.last)}`:''}. Neste aparelho há ${plural(l.s,'sessão','sessões')} e ${plural(l.r,'revisão','revisões')}${l.last?`, com último estudo em ${day(l.last)}`:''}, que serão substituídas pelas do arquivo.${f.s<l.s||f.last<l.last?' O arquivo parece mais antigo que os dados deste aparelho.':''}`;}
async function handleFile(input){const file=input.files?.[0];if(!file)return;try{const data=JSON.parse(await fileText(file,input.id==='backup-file'?15_000_000:1_500_000));if(input.id==='backup-file'){if(!data||data.schemaVersion!==1||!Array.isArray(data.sessions))throw Error('Backup inválido.');validateRestoreOwnership(data,state,currentUser()?.uid);if(data.customCourses!==undefined&&!(Array.isArray(data.customCourses)&&data.customCourses.every(isRenderableCourse)))throw Error('Backup com um curso incompleto ou corrompido. Nada foi alterado.');confirmBox('Restaurar backup?',restoreSummary(data,state),()=>{syncGeneration++;autoSync.stop();localTutor.close();tutorLessonId=null;state=sanitizeState(data);if(state.ownerUid)setSyncMetadata(state,{dirty:true,lastSyncedAt:0,remoteRevision:null,v2:null});refreshWritingMirror();markCoursesDirty();persist({fromCloud:true});saveQueue.then(()=>autoSync.schedule('resume'),()=>{});render();notify('Dados restaurados.');},['Cancelar','Restaurar']);}else{const courseData=validateCourse(data);if(state.customCourses.length>=15)throw Error('Máximo de 15 cursos locais.');if(allCourses().some(c=>c.id===courseData.id))throw Error('Já existe um curso com esse ID. Altere o ID antes de importar.');state.customCourses.push(courseData);markCoursesDirty();persist();studioStep='home';render();notify('Curso importado.');}}catch(e){notify(e.message||'Falha ao ler o arquivo.',true);}finally{input.value='';}}
async function performAction(action,el){
 if(action.startsWith('of-')){office?.action(action,el);return;}
 if(action.startsWith('fala-')){fala?.action(action,el);return;}
 if(action.startsWith('real-')){real?.action(action,el);return;}
 if(action.startsWith('tcf-')){if(tcf)await tcf.action(action,el);return;}
 if(action.startsWith('sim-')){if(sim)await sim.action(action,el);return;}
 if(action.startsWith('chr-')){if(charLab)await charLab.action(action,el,charHost);return;}
 if(action==='pwa-install'){await installApp();return;}
 if(action==='pwa-update'){applyUpdate();return;}
 if(action==='update-later'){document.getElementById('update-banner')?.remove();return;}
 if(action==='offline-download'){await downloadOffline();return;}
 if(action==='skip-speak'){if(!run||run.feedback)return;stopRecognition();if(run.items.length<2){markResult(false,'Fala pulada.');return;}
  // Pular a fala não conta como erro: a questão sai da sessão.
  run.items.splice(run.index,1);run.micBusy=false;run.micMessage='';run.manualRecording=false;run.answer=null;if(run.index>=run.items.length){run.index=run.items.length-1;run.feedback={correct:true,note:''};await moveNext();}else render();return;}
 if(action==='tutor-lesson'){tutorLessonId=el.dataset.id;go('tutor');return;}
 if(action.startsWith('tutor-')){
  if(action==='tutor-start')localTutor.start();
  if(action==='tutor-guide'){const before=document.querySelectorAll?.('.tutor-chat .tutor-message')?.length||0;localTutor.guide(tutorContext(),el.dataset.guide);revealTutorReply(before);}
  if(action==='tutor-mode')localTutor.mode(el.dataset.mode);
  if(action==='tutor-send')localTutor.send(tutorContext(),$('#tutor-input')?.value||'');
  if(action==='tutor-stop')localTutor.stop();
  if(action==='tutor-clear')localTutor.clearConversation();
  if(action==='tutor-delete'){confirmBox('Remover arquivos da IA?','O modelo será baixado novamente quando você ativar o tutor. Seu progresso no curso será mantido.',()=>void localTutor.deleteModel());}
  if(action==='tutor-back'){const lesson=tutorLessonId;go('aprender');if(lesson)startLesson(lesson);}
  return;
 }

 if(action==='plan-save'){
  const current=course();
  state.settings=savePlan(current,state.settings,{version:1,startDate:isoDay(Date.now()),startUnit:current.units[recommendedIndex()]?.id,targetLevel:selectField('plan-target'),weeks:Number(selectField('plan-weeks')),days:parseInt(selectField('plan-days'),10),...(selectField('plan-days')==='3b'?{weekdays:[2,4,6]}:{}),minutes:Number(selectField('plan-minutes'))});
  persist();await saveQueue;render();notify('Plano de estudos salvo.');document.querySelector?.('.study-plan-calendar')?.scrollIntoView?.({block:'start',behavior:globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?'auto':'smooth'});return;
 }

 const id=el.dataset.id,route=el.dataset.route;
 if((course().id==='fr-pt-a1'||hasSpanishGrammar())&&bilansFor===course().id&&action.startsWith('fr-bilan-')){
  if(action==='fr-bilan-export'){download(bilanLab().file,frenchBilanPortfolio(frenchBilans,state.writing),'text/markdown;charset=utf-8');return;}
  if(action==='fr-bilan-open'){const m=getFrenchBilan(frenchBilans,el.dataset.level);if(!m)return;activeFrenchBilanLevel=m.level;frenchBilanAnswers=Array(7).fill(null);render();window.scrollTo(0,0);return;}
  if(action==='fr-bilan-back'){activeFrenchBilanLevel=null;frenchBilanAnswers=Array(7).fill(null);render();window.scrollTo(0,0);return;}
  const m=getFrenchBilan(frenchBilans,activeFrenchBilanLevel);if(!m)return;
  if(action==='fr-bilan-choice'){if(frenchBilanResult(m))return;const i=Number(el.dataset.index),j=Number(el.dataset.choice);if(!Number.isInteger(i)||i<0||i>=7||!Number.isInteger(j)||j<0||j>3)return;frenchBilanAnswers[i]=j;const scroll=window.scrollY;render();document.querySelector(`button[data-action="fr-bilan-choice"][data-index="${i}"][data-choice="${j}"]`)?.focus({preventScroll:true});window.scrollTo({top:scroll,behavior:'instant'});return;}
  if(action==='fr-bilan-grade'){if(frenchBilanResult(m))return;const result=gradeFrenchBilan(m,frenchBilanAnswers);if(!result)return;state.writing ||= {};const history=frenchBilanHistory(state.writing,m.level);history.push({at:Date.now(),reading:result.reading,listening:result.listening});state.writing[frenchBilanKey(m.level,'history')]=JSON.stringify(history.slice(-10));state.writing[frenchBilanKey(m.level,'objective')]=JSON.stringify({version:1,answers:frenchBilanAnswers,at:Date.now()});persist();render();return;}
  if(action==='fr-bilan-retry'){delete state.writing?.[frenchBilanKey(m.level,'objective')];frenchBilanAnswers=Array(7).fill(null);persist();render();return;}
  if(action==='fr-bilan-read'||action==='fr-bilan-listen'||action==='fr-bilan-listen-slow'){try{if(action==='fr-bilan-read')speak(m.passage,bilanLab().voice,.86);else speakConversation(m.turns,bilanLab().voice,action.endsWith('slow')?.7:.88);}catch(e){notify(e.message,true);}return;}
  if(action==='fr-bilan-save'){state.writing ||= {};state.writing[frenchBilanKey(m.level,'writing')]=String(document.getElementById('fr-bilan-writing')?.value||'').slice(0,5900);state.writing[frenchBilanKey(m.level,'oral')]=String(document.getElementById('fr-bilan-oral')?.value||'').slice(0,5900);state.writing[frenchBilanKey(m.level,'checks')]=JSON.stringify([...document.querySelectorAll('.fr-bilan-check-item')].map(x=>x.checked).slice(0,3));persist();render();notify('Respostas salvas neste aparelho.');return;}
 }
 if(hasCulturePage()&&action.startsWith('culture-')){
  if(action==='culture-level'){cultureLevel=['todos',...levels].includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
  if(action==='culture-kind'){cultureKind=['todos','cotidiano','profissional','lexico','pragmatica','cultura','literatura'].includes(el.dataset.kind)?el.dataset.kind:'todos';render();return;}
  if(action==='culture-open'){if(!cultureById(id))return;cultureId=id;cultureSelections={};render();window.scrollTo(0,0);return;}
  if(action==='culture-back'){captureCultureProduction();cultureId=null;cultureReturnLessonId=null;cultureSelections={};render();return;}
  if(action==='culture-return-lesson'){captureCultureProduction();const lesson=cultureReturnLessonId;cultureReturnLessonId=null;cultureId=null;cultureSelections={};if(lesson&&lessons().some(l=>l.id===lesson)){page='aprender';theoryLessonId=lesson;window.location.hash='/aprender';render();window.scrollTo(0,0);}else go('aprender');return;}
  const item=cultureById(cultureId);if(!item)return;
  if(action==='culture-hear'){try{speak(item.passage,(hasEnglishExtras()||hasSpanishGrammar())?(course().locale||'en-US'):'fr-FR',0.82);}catch(e){notify(e.message||'Voz indisponível',true);}return;}
  if(action==='culture-choice'){if(cultureRecord(item))return;const i=Number(el.dataset.index),j=Number(el.dataset.choice);if(!Number.isInteger(i)||i<0||i>=3||!Number.isInteger(j)||j<0||j>3)return;captureCultureProduction();cultureSelections[i]=j;const y=window.scrollY;render();document.querySelector(`button[data-action="culture-choice"][data-index="${i}"][data-choice="${j}"]`)?.focus({preventScroll:true});window.scrollTo({top:y,behavior:'instant'});return;}
  if(action==='culture-grade'){const answers=item.questions.map((_,i)=>cultureSelections[i]);if(answers.some(a=>!Number.isInteger(a)))return;captureCultureProduction();gradeCulture(item,answers);state.writing||={};state.writing[cultureKey(item.id,'attempt')]=JSON.stringify({version:1,answers,at:Date.now()});persist();render();return;}
  if(action==='culture-retry'){captureCultureProduction();delete state.writing?.[cultureKey(item.id,'attempt')];cultureSelections={};persist();render();return;}
  if(action==='culture-save'){captureCultureProduction();const text=(state.writing?.[cultureKey(item.id,'production')]||'').trim();if(text.length<10){notify('Escreva pelo menos dez caracteres para salvar.',true);return;}notify('Texto salvo neste aparelho.');return;}
  if(action==='culture-export'){captureCultureProduction();const text=(state.writing?.[cultureKey(item.id,'production')]||'').slice(0,4500);const doc=[hasSpanishGrammar()?'# Oficina de espanhol: léxico e cultura':hasEnglishExtras()?'# Oficina de inglês: léxico e cultura':'# Oficina de francês: léxico e cultura','',`${item.level} — ${item.title}`,'','## Texto autoral',item.passage,'','## Proposta',item.production,'','## Autorrevisão',...item.reviewPoints.map(p=>'- '+p),'','## Minha resposta',text||'(ainda sem resposta)','','Conteúdo feito para o Fale Fácil. O app não corrige o seu texto livre.'].join('\n');download('frances-cultura-'+item.id+'.md',doc,'text/markdown;charset=utf-8');return;}
 }
 if((course().id==='fr-pt-a1'||hasEnglishExtras()||hasSpanishGrammar())&&action.startsWith('grammar-')){
  if(action==='grammar-level'){grammarLevel=['todos',...GRAMMAR_LEVELS].includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
  if(action==='grammar-mistakes'){grammarOnlyMistakes=!grammarOnlyMistakes;render();return;}
  if(action==='grammar-open'){if(!grammarById(id))return;grammarId=id;grammarSelections={};render();window.scrollTo(0,0);return;}
  if(action==='grammar-back'){grammarId=null;grammarReturnLessonId=null;grammarSelections={};render();return;}
  if(action==='grammar-return-lesson'){const lessonId=grammarReturnLessonId;grammarReturnLessonId=null;grammarId=null;grammarSelections={};if(lessonId&&lessons().some(x=>x.id===lessonId)){theoryLessonId=lessonId;page='aprender';window.location.hash='/aprender';render();window.scrollTo(0,0);}else{go('aprender');}return;}
  const item=grammarById(grammarId);if(!item)return;
  if(action==='grammar-hear'){try{speak(String(el.dataset.fr||'').slice(0,300),(hasEnglishExtras()||hasSpanishGrammar())?course().locale:'fr-FR',0.87);}catch(e){notify(e.message,true);}return;}
  if(action==='grammar-choice'){if(grammarRecord(item))return;const i=Number(el.dataset.index),choice=Number(el.dataset.choice);if(!Number.isInteger(i)||i<0||i>=item.questions.length||!Number.isInteger(choice)||choice<0||choice>3)return;grammarSelections[i]=choice;const top=window.scrollY;render();document.querySelector?.(`button[data-action="grammar-choice"][data-index="${i}"][data-choice="${choice}"]`)?.focus?.({preventScroll:true});window.scrollTo({top,behavior:'instant'});return;}
  if(action==='grammar-grade'){const answers=item.questions.map((_,i)=>grammarSelections[i]);if(answers.some(x=>!Number.isInteger(x)))return;state.writing ||= {};state.writing[grammarKey(item.id,'attempt')]=JSON.stringify({version:1,answers});persist();render();return;}
  if(action==='grammar-retry'){delete state.writing?.[grammarKey(item.id,'attempt')];grammarSelections={};persist();render();return;}
  if(action==='grammar-save'){const text=String(document.getElementById('grammar-production-text')?.value||'').trim().slice(0,4500);if(text.length<10){notify('Escreva pelo menos dez caracteres para salvar.',true);return;}state.writing ||= {};state.writing[grammarKey(item.id,'production')]=text;persist();render();notify('Texto salvo neste aparelho.');return;}
  if(action==='grammar-export'){const field=document.getElementById('grammar-production-text');const answer=String(field?.value||state.writing?.[grammarKey(item.id,'production')]||'').slice(0,4500);const content=[hasSpanishGrammar()?'# Oficina de gramática do espanhol':hasEnglishExtras()?'# Oficina de gramática do inglês':'# Oficina de gramática francesa', '',`${item.level} — ${item.title}`,'','## Objetivo',item.objective,'','## Proposta',item.production,'',...(item.reviewPoints?.length?['## O que conferir',...item.reviewPoints.map(p=>'- '+p),'']:[]),'## Minha produção',answer||'(ainda sem resposta)','','## Nota','Atividade do Fale Fácil. O app não dá nota ao texto livre.'].join('\n');download('gramatica-'+item.id+'.md',content,'text/markdown;charset=utf-8');return;}
 }
 if(action.startsWith('en-sound-')&&(hasEnglishExtras()||hasSpanishGrammar())){
  const S=soundLab();
  if(action==='en-sound-open'){if(!S.byId(id))return;enSoundId=id;enSoundChoice=null;render();window.scrollTo(0,0);return;}
  if(action==='en-sound-back'){enSoundId=null;enSoundChoice=null;soundReturnLessonId=null;render();return;}
  if(action==='en-sound-hear'){const item=S.byId(enSoundId);if(!item)return;try{speak(el.dataset.which==='b'?item.exampleB:item.exampleA,S.voice,.9);}catch(e){notify(e.message,true);}return;}
  if(action==='en-sound-choice'){const item=S.byId(enSoundId),choice=Number(el.dataset.choice);if(!item||!Number.isInteger(choice)||choice<0||choice>3||state.writing?.[S.key(item.id,'answer')]!==undefined)return;enSoundChoice=choice;render();return;}
  if(action==='en-sound-grade'){const item=S.byId(enSoundId);if(!item||!Number.isInteger(enSoundChoice)||enSoundChoice<0||enSoundChoice>3)return;state.writing=state.writing||{};state.writing[S.key(item.id,'answer')]=String(enSoundChoice);persist();render();return;}
  if(action==='en-sound-retry'){const item=S.byId(enSoundId);if(!item)return;delete state.writing[S.key(item.id,'answer')];enSoundChoice=null;persist();render();return;}
 }
 if(course().id==='fr-pt-a1'&&(action.startsWith('fr-listen-')||action.startsWith('fr-sound-')||action==='fr-library-level'||action==='fr-library-media')){
  if(action==='fr-library-level'){frLibraryLevel=['todos',...levels].includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
  if(action==='fr-library-media'){frMediaFilter=['todos','musica','video'].includes(el.dataset.kind)?el.dataset.kind:'todos';render();return;}
  if(action==='fr-listen-open'){if(!frenchListeningById(id))return;frListeningId=id;render();window.scrollTo(0,0);return;}
  if(action==='fr-listen-back'){frListeningId=null;render();return;}
  if(action==='fr-sound-open'){if(!frenchSoundById(id))return;frSoundId=id;frSoundChoice=null;render();window.scrollTo(0,0);return;}
  if(action==='fr-sound-back'){frSoundId=null;frSoundChoice=null;soundReturnLessonId=null;render();return;}
  if(action==='fr-listen-save'||action==='fr-listen-done'||action==='fr-listen-export'){
   const item=frenchListeningById(frListeningId);if(!item)return;
   const notes=String(document.getElementById('fr-listening-notes')?.value||'').trim().slice(0,3500);
   state.writing=state.writing||{};state.writing[frenchStudyKey('listen',item.id,'notes')]=notes;
   if(['B2','C1','C2'].includes(item.level))for(const field of ['hypothesis','evidence','limits']){
    const input=document.getElementById('fr-listening-'+field);
    if(input)state.writing[frenchStudyKey('listen',item.id,field)]=String(input.value||'').slice(0,2500);
   }
   if(action==='fr-listen-done'){
    if(!notes){notify('Registre primeiro uma observação sobre sua escuta.',true);return;}
    state.writing[frenchStudyKey('listen',item.id,'done')]=String(Date.now());
   }
   persist();
   if(action==='fr-listen-export'){
    download('diario-escuta-frances-fale-facil.md',frenchListeningPortfolioMarkdown(state.writing),'text/markdown;charset=utf-8');
    render();notify('Diário de escuta baixado.');return;
   }
   render();notify(action==='fr-listen-done'?'Escuta revisada e registrada.':'Anotações salvas neste aparelho.');return;
  }
  if(action==='fr-sound-hear'){const item=frenchSoundById(frSoundId);if(!item)return;try{speak(el.dataset.which==='b'?item.exampleB:item.exampleA,'fr-FR',.83);}catch(e){notify(e.message,true);}return;}
  if(action==='fr-sound-choice'){const item=frenchSoundById(frSoundId),choice=Number(el.dataset.choice);if(!item||!Number.isInteger(choice)||choice<0||choice>3||state.writing?.[frenchStudyKey('sound',item.id,'answer')]!==undefined)return;frSoundChoice=choice;render();restoreChoiceFocus('fr-sound-choice',String(choice),'choice');return;}
  if(action==='fr-sound-grade'){const item=frenchSoundById(frSoundId);if(!item||!Number.isInteger(frSoundChoice)||frSoundChoice<0||frSoundChoice>3)return;state.writing=state.writing||{};state.writing[frenchStudyKey('sound',item.id,'answer')]=String(frSoundChoice);persist();render();return;}
  if(action==='fr-sound-retry'){const item=frenchSoundById(frSoundId);if(!item)return;delete state.writing[frenchStudyKey('sound',item.id,'answer')];frSoundChoice=null;persist();render();return;}
 }

 if(course().id==='fr-pt-a1'&&action.startsWith('fr-')){
  if(action==='fr-export'){download('portfolio-frances-fale-facil.md',frenchPortfolioMarkdown(state.writing),'text/markdown;charset=utf-8');notify('Seus textos foram baixados.');return;}
  if(action==='fr-level'){frLevel=['todos',...frenchLevels].includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
  if(action==='fr-writing-level'){frWritingLevel=['todos',...frenchLevels].includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
  if(action==='fr-open'){if(!frenchDialogue(id))return;frDialogueId=id;frTurn=0;render();window.scrollTo(0,0);return;}
  if(action==='fr-back'){cleanupSpeech();frDialogueId=null;frTurn=0;render();window.scrollTo(0,0);return;}
  if(action==='fr-prev'||action==='fr-next'){
   const c=frenchDialogue(frDialogueId);if(!c)return;
   if(action==='fr-next'&&!frSaved('dialogue',c.id,frTurn))return;
   cleanupSpeech();frTurn=Math.max(0,Math.min(2,frTurn+(action==='fr-next'?1:-1)));render();window.scrollTo(0,0);return;
  }
  if(action==='fr-path'){
   const c=frenchDialogue(frDialogueId),path=el.dataset.path;
   if(!c||frTurn!==0||!frSaved('dialogue',c.id,0)||!frenchAlternatePaths[c.id]||!['classic','alternate'].includes(path)||path===frenchPathOf(state.writing,c.id))return;
   const apply=()=>{state.writing=state.writing||{};for(const i of [1,2])for(const part of ['answer','checks'])delete state.writing[frenchAtelierKey('dialogue',c.id,i,part)];state.writing[frenchPathKey(c.id)]=path;persist();render();notify('Direção alterada. Confira as próximas falas.');};
   if([1,2].some(i=>frSaved('dialogue',c.id,i)))confirmBox('Trocar o rumo desta conversa?','As respostas seguintes serão apagadas, porque a outra pessoa vai dizer algo diferente. A primeira resposta fica.',apply);else apply();
   return;
  }
  if(action==='fr-save'){
   const c=frenchDialogue(frDialogueId);if(!c)return;
   const input=frenchCleanText(document.getElementById('fr-answer')?.value||'',1200).trim();
   if(input.length<3){notify('Digite uma resposta em francês com pelo menos três caracteres.',true);return;}
   const key=frenchAtelierKey('dialogue',c.id,frTurn),old=frSaved('dialogue',c.id,frTurn);
   state.writing=state.writing||{};state.writing[key]=input;
   if(old!==input)delete state.writing[frenchAtelierKey('dialogue',c.id,frTurn,'checks')];
   persist();render();notify('Resposta salva. Compare com o exemplo.');return;
  }
  if(action==='fr-check'){
   const c=frenchDialogue(frDialogueId),i=Number(el.dataset.index);if(!c||!frSaved('dialogue',c.id,frTurn)||![0,1,2].includes(i))return;
   const key=frenchAtelierKey('dialogue',c.id,frTurn,'checks'),checks=frenchChecks(state.writing?.[key]);checks[i]=!checks[i];state.writing[key]=JSON.stringify(checks);persist();
   el.setAttribute?.('aria-checked',String(checks[i]));el.classList?.toggle('checked',checks[i]);const span=el.querySelector?.('span');if(span)span.textContent=checks[i]?'☑':'□';return;
  }
  if(['fr-hear','fr-hear-answer','fr-hear-model'].includes(action)){
   const c=frenchDialogue(frDialogueId);if(!c)return;
   const ft=frenchTurn(c,frTurn,frenchPathOf(state.writing,c.id)),line=action==='fr-hear'?ft.line:action==='fr-hear-model'?ft.example:document.getElementById('fr-answer')?.value;
   if(line?.trim())try{speak(line,course().locale,0.86);}catch(e){notify(e.message,true);}return;
  }
  if(action==='fr-mic'){
   if(!frenchDialogue(frDialogueId))return;const original=frDialogueId,turn=frTurn;
   const ok=startRecognition(course().locale,results=>{if(frDialogueId!==original||frTurn!==turn)return;const field=document.getElementById('fr-answer');if(field)field.value=frenchCleanText(`${field.value.trim()} ${results[0]||''}`,1200).trim();const status=document.getElementById('fr-mic-status');if(status)status.textContent='Transcrição inserida. Confira acentos e palavras: não é nota de pronúncia.';},error=>{const status=document.getElementById('fr-mic-status');if(status)status.textContent=error;});
   const status=document.getElementById('fr-mic-status');if(status)status.textContent=ok?'Ouvindo…':'O ditado não funciona aqui. Use o teclado.';return;
  }
  if(action==='fr-writing-open'){if(!frenchWriting(id))return;frWritingId=id;render();window.scrollTo(0,0);return;}
  if(action==='fr-writing-back'){frWritingId=null;render();window.scrollTo(0,0);return;}
  if(action==='fr-writing-save'){
   const t=frenchWriting(frWritingId),part=el.dataset.part;if(!t||!['draft','revision','reflection'].includes(part))return;
   if(part==='revision'&&!frSaved('writing',t.id,0,'draft'))return;
   const field=document.getElementById(part==='draft'?'fr-draft':part==='revision'?'fr-revision':'fr-reflection');
   const value=frenchCleanText(field?.value||'',part==='reflection'?1500:5500).trim();
   if(part!=='reflection'&&frWordCount(value)<3){notify('Escreva pelo menos três palavras em francês.',true);return;}
   state.writing=state.writing||{};state.writing[frenchAtelierKey('writing',t.id,0,part)]=value;persist();render();notify(part==='draft'?'Primeira versão salva.':part==='revision'?'Reescrita salva.':'Reflexão salva.');return;
  }
  if(action==='fr-writing-check'){
   const t=frenchWriting(frWritingId),i=Number(el.dataset.index);if(!t||![0,1,2].includes(i))return;
   const key=frenchAtelierKey('writing',t.id,0,'checks'),checks=frenchChecks(state.writing?.[key]);checks[i]=!checks[i];state.writing=state.writing||{};state.writing[key]=JSON.stringify(checks);persist();el.setAttribute?.('aria-checked',String(checks[i]));el.classList?.toggle('checked',checks[i]);const span=el.querySelector?.('span');if(span)span.textContent=checks[i]?'☑':'□';return;
  }
 }

 if(action==='archive-mode'){archiveMode=Object.hasOwn(archiveModeLabels,el.dataset.mode)?el.dataset.mode:'todos';render();return;}
 if(action==='archive-due-only'){archiveDueOnly=!archiveDueOnly;render();return;}
 if(['archive-relisten-start','archive-relisten-done','archive-relisten-cancel'].includes(action)){
  const e=activeArchive();if(e?.type!=='spoken')return;captureArchiveNotes(e);
  const key=archiveStorageKey(e,'relisten');try{if(action==='archive-relisten-cancel')delete state.writing[key];
   else state.writing[key]=scheduleArchiveReListen(state.writing[key],action==='archive-relisten-start'?'start':'complete');
   persist();render();}catch(err){notify(err.message,true);}return;
 }
 if(action==='archive-region'){const regions=['todos',...new Set(archiveEntries.filter(e=>e.type==='spoken').map(e=>e.origin||'NASA · EUA'))];archiveRegion=regions.includes(el.dataset.region)?el.dataset.region:'todos';render();return;}
 if(action==='archive-kind'){archiveKind=el.dataset.kind==='todos'||Object.hasOwn(ARCHIVE_TYPES,el.dataset.kind)?el.dataset.kind:'todos';render();return;}
 if(action==='archive-level'){archiveLevel=['todos',...levels].includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
 if(action==='archive-open'){const entry=archiveById(id);if(!entry||!hasEnglishExtras())return;activeArchiveId=entry.id;archiveAnswers=[];archiveReviewIndices=null;render();window.scrollTo(0,0);return;}
 if(action==='archive-back'){const entry=activeArchive();if(entry){captureArchiveNotes(entry);persist();}activeArchiveId=null;archiveAnswers=[];archiveReviewIndices=null;render();window.scrollTo(0,0);return;}
 if(action==='archive-rubric'){const e=activeArchive(),stage=Number(el.dataset.stage);if(e?.type!=='spoken'||!['C1','C2'].includes(e.level))return;try{captureArchiveNotes(e);state.writing[archiveStorageKey(e,'rubric')]=updateArchiveRubric(state.writing[archiveStorageKey(e,'rubric')],el.dataset.criterion,stage);persist();render();}catch{notify('Autoavaliação inválida.',true);}return;}
 if(action==='archive-choice'){const e=activeArchive(),i=Number(el.dataset.index),j=Number(el.dataset.choice);if(!e?.questions||archiveQuizResult(e)||!Number.isInteger(i)||i<0||i>=e.questions.length||!Number.isInteger(j)||j<0||j>=4)return;captureArchiveNotes(e);archiveAnswers[i]=j;render();return;}
 if(action==='archive-hear'||action==='archive-hear-slow'){const e=activeArchive();if(e?.type==='text')try{speak(e.excerpt,'en-US',action==='archive-hear-slow'?.7:.9);}catch(err){notify(err.message,true);}return;}
 if(action==='archive-grade'){
  const e=activeArchive(),result=gradeArchiveQuestions(e,archiveAnswers);
  if(!result)return notify('Responda todas as perguntas.',true);
  state.writing=state.writing||{};captureArchiveNotes(e);
  const indices=archiveReviewIndices?[...archiveReviewIndices]:null,now=Date.now();
  const attempt=archiveRecordAttempt(e,[...archiveAnswers],indices,now);
  state.writing[archiveStorageKey(e,'quiz')]=JSON.stringify({answers:[...archiveAnswers],at:now,...(indices?{indices}:{})});
  archiveReviewIndices=null;persist();render();notify(`${indices?'Revisão dos erros':'Interpretação'}: ${attempt.correct}/${attempt.total} acertos.`);return;
 }
 if(action==='archive-retry-errors'){
  const e=activeArchive(),record=e&&archiveQuizRecord(e);if(!record)return;
  const misses=archiveMissedIndices(e,record.answers);if(!misses.length)return;
  captureArchiveNotes(e);
  if(!readArchiveAttempts(state.writing[archiveStorageKey(e,'attempts')]).length)state.writing[archiveStorageKey(e,'attempts')]=appendArchiveAttempt('',archiveAttempt(e,record.answers,Array.isArray(record.indices)?record.indices:null,record.at));
  archiveReviewIndices=misses;
  archiveAnswers=record.answers.map((a,i)=>misses.includes(i)?undefined:a);
  persist();render();return;
 }
 if(action==='archive-retry'){const e=activeArchive();if(!e)return;captureArchiveNotes(e);
  const last=archiveQuizRecord(e);if(last&&!readArchiveAttempts(state.writing[archiveStorageKey(e,'attempts')]).length)state.writing[archiveStorageKey(e,'attempts')]=appendArchiveAttempt('',archiveAttempt(e,last.answers,Array.isArray(last.indices)?last.indices:null,last.at));
  delete state.writing[archiveStorageKey(e,'quiz')];archiveAnswers=[];archiveReviewIndices=null;persist();render();return;}
 if(action==='archive-export'){const e=activeArchive();if(!e||e.type!=='spoken')return;captureArchiveNotes(e);persist();download(`fale-facil-escuta-${e.id}.md`,archiveReflectionMarkdown(e,state.writing),'text/markdown;charset=utf-8');notify('Atividades de escuta baixadas.');return;}
 if(action==='archive-save'||action==='archive-mark'){const e=activeArchive();if(!e)return;state.writing=state.writing||{};captureArchiveNotes(e);if(action==='archive-mark')state.writing[archiveStorageKey(e,'seen')]=String(Date.now());persist();render();notify(action==='archive-mark'?'Material marcado como consultado.':'Anotações preservadas neste aparelho.');return;}
 if(action==='milestone-export'){download('fale-facil-portfolio-ingles.md',milestonePortfolioMarkdown(levelMilestones,state.writing),'text/markdown;charset=utf-8');return;}
 if(action==='milestone-open'){
  const m=getMilestone(levelMilestones,el.dataset.level);if(!hasEnglishExtras()||!m)return;
  activeReadingId=null;activeMilestoneLevel=m.level;milestoneAnswers=Array(7).fill(null);render();window.scrollTo(0,0);return;
 }
 if(action==='milestone-back'){activeMilestoneLevel=null;milestoneAnswers=Array(7).fill(null);render();window.scrollTo(0,0);return;}
 if(action==='milestone-choice'){
  const m=getMilestone(levelMilestones,activeMilestoneLevel);if(!m||milestoneResult(m.level,m))return;
  const i=Number(el.dataset.index),choice=Number(el.dataset.choice);
  if(!Number.isInteger(i)||i<0||i>=7||!Number.isInteger(choice)||choice<0||choice>=4)return;
  milestoneAnswers[i]=choice;render();return;
 }
 if(action==='milestone-grade'){
  const m=getMilestone(levelMilestones,activeMilestoneLevel);if(!m||milestoneResult(m.level,m)||!gradeMilestone(m,milestoneAnswers))return;
  const evaluated=gradeMilestone(m,milestoneAnswers);const history=milestoneHistory(state.writing,m.level);history.push({at:Date.now(),reading:evaluated.reading,listening:evaluated.listening});
  state.writing[milestoneKey(m.level,'history')]=JSON.stringify(history.slice(-10));
  state.writing[milestoneKey(m.level,'objective')]=JSON.stringify({version:1,answers:milestoneAnswers,at:Date.now()});persist();render();return;
 }
 if(action==='milestone-retry'){
  const m=getMilestone(levelMilestones,activeMilestoneLevel);if(!m)return;
  delete state.writing[milestoneKey(m.level,'objective')];milestoneAnswers=Array(7).fill(null);persist();render();return;
 }
 if(action==='milestone-read'||action==='milestone-listen'||action==='milestone-listen-slow'){
  const m=getMilestone(levelMilestones,activeMilestoneLevel);if(!m)return;
  try{if(action==='milestone-read')speak(m.passage,'en-US',.88);else speakConversation(m.turns,'en-US',action==='milestone-listen-slow'?.72:.9);}catch(e){notify(e.message,true);}return;
 }
 if(action==='milestone-save-production'){
  const m=getMilestone(levelMilestones,activeMilestoneLevel);if(!m)return;
  state.writing[milestoneKey(m.level,'writing')]=String(document.getElementById('milestone-writing')?.value||'').slice(0,5900);
  state.writing[milestoneKey(m.level,'oral')]=String(document.getElementById('milestone-oral')?.value||'').slice(0,5900);
  state.writing[milestoneKey(m.level,'checks')]=JSON.stringify([...document.querySelectorAll('.milestone-check-item')].map(e=>Boolean(e.checked)).slice(0,3));
  persist();render();notify('Salvo neste aparelho. O app não dá nota a este texto.');return;
 }
 if(action==='reading-open'){if(!getAdvancedReading(id)||course().id!==sampleCourses[0].id)return;activeReadingId=id;readingAnswers=Array(getAdvancedReading(id).questions.length).fill(null);contrastAnswers=Array(getContrast(id)?.questions.length||0).fill(null);page='praticar';window.location.hash='/praticar';render();window.scrollTo(0,0);return;}
 if(action==='reading-back'){activeReadingId=null;readingAnswers=[];contrastAnswers=[];render();window.scrollTo(0,0);return;}
 if(action==='reading-answer'){const r=getAdvancedReading(activeReadingId);if(!r||readingStored(r.id,'answers'))return;const i=Number(el.dataset.index),v=Number(el.dataset.choice);if(!Number.isInteger(i)||i<0||i>=r.questions.length||!Number.isInteger(v)||v<0||v>3)return;readingAnswers[i]=v;render();return;}
 if(action==='reading-grade'){const r=getAdvancedReading(activeReadingId);if(!r||readingAnswers.some(v=>!Number.isInteger(v)))return;state.writing=state.writing||{};state.writing[`advanced-reading:${r.id}:answers`]=JSON.stringify({graded:true,answers:readingAnswers,at:Date.now()});persist();render();window.scrollTo(0,0);return;}
 if(action==='reading-retry'){const r=getAdvancedReading(activeReadingId);if(!r)return;delete state.writing[`advanced-reading:${r.id}:answers`];readingAnswers=Array(r.questions.length).fill(null);persist();render();return;}
 if(action==='reading-save-reflection'){const r=getAdvancedReading(activeReadingId);if(!r)return;state.writing=state.writing||{};state.writing[`advanced-reading:${r.id}:reflection`]=String(document.getElementById('reading-reflection-text')?.value||'').slice(0,4500);persist();notify('Interpretação salva neste aparelho.');return;}
 if(action==='contrast-answer'){const c=getContrast(activeReadingId);if(!c||readingStored(c.id,'contrast'))return;const i=Number(el.dataset.index),v=Number(el.dataset.choice);if(!Number.isInteger(i)||i<0||i>=c.questions.length||!Number.isInteger(v)||v<0||v>=4)return;contrastAnswers[i]=v;render();return;}
 if(action==='contrast-grade'){const c=getContrast(activeReadingId);if(!c||!gradeContrast(c.id,contrastAnswers))return;state.writing=state.writing||{};state.writing[`advanced-reading:${c.id}:contrast`]=JSON.stringify({graded:true,answers:contrastAnswers,at:Date.now()});persist();render();return;}
 if(action==='contrast-retry'){const c=getContrast(activeReadingId);if(!c)return;delete state.writing[`advanced-reading:${c.id}:contrast`];contrastAnswers=Array(c.questions.length).fill(null);persist();render();return;}
 if(action==='contrast-save-notes'){const c=getContrast(activeReadingId);if(!c)return;state.writing=state.writing||{};for(const [part,elid,max] of [['evidence-a','contrast-evidence-a',320],['evidence-b','contrast-evidence-b',320],['synthesis','contrast-synthesis',5000]])state.writing[`advanced-reading:${c.id}:${part}`]=String(document.getElementById(elid)?.value||'').slice(0,max);persist();render();notify('Anotações salvas neste aparelho.');return;}
 if(action==='reading-hear-contrast'||action==='reading-hear-contrast-slow'){const c=getContrast(activeReadingId);if(!c)return;try{speak(c.passage.replaceAll('\n\n',' '),course().locale,action.endsWith('slow')?.72:.9);}catch(e){notify(e.message,true);}return;}
 if(action==='reading-hear'||action==='reading-hear-slow'){const r=getAdvancedReading(activeReadingId);if(!r)return;try{speak(r.passage.replaceAll('\n\n',' '),course().locale,action==='reading-hear-slow'?.72:.9);}catch(e){notify(e.message,true);}return;}

 if(action==='writing-filter'){writingLevel=['todos',...writingLevels].includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
 if(action==='writing-open'){if(getWritingTask(id)){writingTaskId=id;render();window.scrollTo(0,0);}return;}
 if(action==='writing-back'){writingTaskId=null;render();window.scrollTo(0,0);return;}
 if(action==='writing-save-draft'){
  const t=getWritingTask(writingTaskId);if(!t)return;const text=sanitizeWritingText(document.getElementById('writing-first')?.value||'').trim();
  if(wordTotal(text)<5){notify('Escreva pelo menos cinco palavras para salvar.',true);return;}
  state.writing=state.writing||{};state.writing[writingKey(t.id,'draft')]=text;persist();render();notify('Primeira versão salva neste aparelho.');return;
 }
 if(action==='writing-save-revision'){
  const t=getWritingTask(writingTaskId);if(!t||!writingSaved(t,'draft'))return;const text=sanitizeWritingText(document.getElementById('writing-second')?.value||'').trim();
  if(wordTotal(text)<5){notify('Escreva pelo menos cinco palavras para salvar a revisão.',true);return;}
  state.writing[writingKey(t.id,'revision')]=text;persist();render();notify('Reescrita salva. Compare suas duas versões.');return;
 }
 if(action==='writing-check'){
  const t=getWritingTask(writingTaskId),i=Number(el.dataset.index);if(!t||!Number.isInteger(i)||i<0||i>=4)return;
  const checks=getWritingChecks(writingSaved(t,'checks'));checks[i]=!checks[i];state.writing[writingKey(t.id,'checks')]=JSON.stringify(checks);persist();
  el.setAttribute?.('aria-checked',String(checks[i]));el.classList?.toggle('checked',checks[i]);const span=el.querySelector?.('span');if(span)span.textContent=checks[i]?'☑':'□';return;
 }
 if(action==='writing-save-reflection'){
  const t=getWritingTask(writingTaskId);if(!t)return;state.writing=state.writing||{};state.writing[writingKey(t.id,'reflection')]=String(document.getElementById('writing-reflection')?.value||'').slice(0,1500);persist();notify('Reflexão salva neste aparelho.');return;
 }
  if(action==='challenge-open'){
   if(!getOpenChallenge(id))return;cleanup();speakingId=null;speakingChallengeId=id;
   const c=getOpenChallenge(id);speakingChallengeVariant=state.writing?.[openChallengeKey(course().id,id,0,'answer')]&&!state.writing?.[openChallengeKey(course().id,id,1,'answer')]?1:0;
   speakingNotice='';render();window.scrollTo(0,0);return;
  }
  if(action==='challenge-back'){cleanup();speakingChallengeId=null;speakingNotice='';render();window.scrollTo(0,0);return;}
  if(action==='challenge-next'||action==='challenge-previous'){
   cleanup();speakingChallengeVariant=action==='challenge-next'?(speakingChallengeVariant===0?1:0):0;
   speakingNotice='';render();window.scrollTo(0,0);return;
  }
  if(action==='challenge-hear'){
   const c=getOpenChallenge(speakingChallengeId);if(c)try{speak(c.prompts[speakingChallengeVariant].prompt,course().locale,c.level==='A1'?.83:.91);}catch(e){notify(e.message,true);}return;
  }
  if(action==='challenge-hear-answer'){
   const v=document.getElementById('challenge-answer')?.value?.trim();if(v)try{speak(v,course().locale,.88);}catch(e){notify(e.message,true);}return;
  }
  if(action==='challenge-save'||action==='challenge-save-retry'){
   const c=getOpenChallenge(speakingChallengeId);if(!c)return;
   const kind=action==='challenge-save'?'answer':'retry',field=document.getElementById(kind==='answer'?'challenge-answer':'challenge-retry');
   if(kind==='retry'&&!openSaved(c,'answer'))return;
   const value=field?.value?.trim()||'';
   if(value.length<3||value.length>1000){notify('Escreva de 3 a 1.000 caracteres antes de salvar.',true);return;}
   const key=openChallengeKey(course().id,c.scenarioId,speakingChallengeVariant,kind),old=state.writing?.[key];
   state.writing=state.writing||{};
   if(kind==='answer'&&old!==value){delete state.writing[openChallengeKey(course().id,c.scenarioId,speakingChallengeVariant,'retry')];delete state.writing[openChallengeKey(course().id,c.scenarioId,speakingChallengeVariant,'checks')];}
   state.writing[key]=value;persist();cleanupSpeech();render();notify(kind==='answer'?'Primeira resposta salva. Agora pense no que mudaria e tente de novo.':'Reformulação salva neste aparelho.');return;
  }
  if(action==='challenge-check'){
   const c=getOpenChallenge(speakingChallengeId),index=Number(el.dataset.index);
   if(!c||!openSaved(c,'answer')||![0,1,2].includes(index))return;
   const key=openChallengeKey(course().id,c.scenarioId,speakingChallengeVariant,'checks');
   const checks=cleanOpenChecks(state.writing?.[key]);checks[index]=!checks[index];state.writing[key]=JSON.stringify(checks);persist();
   el.setAttribute('aria-checked',String(checks[index]));el.classList.toggle('checked',checks[index]);const indicator=el.querySelector('span');if(indicator)indicator.textContent=checks[index]?'☑':'□';return;
  }
  if(action==='challenge-mic'){
   const c=getOpenChallenge(speakingChallengeId);if(!c)return;
   const target=el.dataset.target==='challenge-retry'?'challenge-retry':'challenge-answer',id=speakingChallengeId,variant=speakingChallengeVariant;
   const ok=startRecognition(course().locale,alts=>{
    if(speakingChallengeId!==id||speakingChallengeVariant!==variant)return;
    const field=document.getElementById(target);if(field)field.value=(field.value.trim()+' '+alts[0]).trim().slice(0,1000);
    const status=document.getElementById('challenge-notice');if(status)status.textContent='Transcrição inserida. Revise o texto: isso não mede pronúncia.';
   },error=>{const status=document.getElementById('challenge-notice');if(status)status.textContent=error;});
   const status=document.getElementById('challenge-notice');if(status)status.textContent=ok?'Ouvindo…':'O ditado não funciona aqui. Digite a resposta.';return;
  }
  if(action==='challenge-record'){
   if(!getOpenChallenge(speakingChallengeId))return;
   if(speakingRecording){notify('Finalize a gravação anterior.',true);return;}
   if(recordingUrl){URL.revokeObjectURL(recordingUrl);recordingUrl=null;}
   const id=speakingChallengeId,variant=speakingChallengeVariant;
   try{await startRecording(url=>{
    if(speakingChallengeId!==id||speakingChallengeVariant!==variant){URL.revokeObjectURL(url);return;}
    if(recordingUrl)URL.revokeObjectURL(recordingUrl);recordingUrl=url;
    const wrap=document.getElementById('speaking-record-area');if(wrap)wrap.innerHTML=`<audio controls src="${attributes(url)}" aria-label="Ouvir sua gravação temporária"></audio>`;
    const status=document.getElementById('speaking-record-status');if(status)status.textContent='Gravação pronta para ouvir. O áudio não será salvo.';
   });speakingRecording=true;const status=document.getElementById('speaking-record-status');if(status)status.textContent='● Gravando…';}
   catch(e){speakingRecording=false;notify(e.message||'Microfone indisponível.',true);}return;
  }
 if(action==='speaking-filter'){speakingLevel=['todos',...conversationLevels].includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
 if(action==='speaking-path'){
  const c=findConversation(speakingId),path=el.dataset.path;
  if(!c||speakingStep!==0||!speakingAnswers(c)[0]||!['classic','alternate'].includes(path))return;
  if(path===speakingPath(c))return;
  const apply=()=>{const answers=speakingAnswers(c);if(answers.slice(1).some(Boolean)){answers[1]='';answers[2]='';state.writing[speakingKey(c)]=JSON.stringify(answers);}for(let i=1;i<c.turns.length;i++)delete state.writing[oralRetryKey(course().id,c.id,i)];
   state.writing[speakingPathKey(c)]=path;state.writing[speakingReviewKey(c)]=JSON.stringify([[false,false,false],[false,false,false],[false,false,false]]);persist();render();notify('Direção alterada. Confira as próximas falas.');};
  if(speakingAnswers(c).slice(1).some(Boolean))confirmBox('Trocar o rumo desta conversa?','As respostas seguintes serão apagadas, porque a outra pessoa vai dizer algo diferente. A primeira resposta fica.',apply);else apply();
  return;
 }
 if(action==='speaking-check'){
  const c=findConversation(speakingId),index=Number(el.dataset.criterion);
  if(!c||!speakingAnswers(c)[speakingStep]||!Number.isInteger(index)||index<0||index>2)return;
  const matrix=speakingChecklist(c);matrix[speakingStep][index]=!matrix[speakingStep][index];state.writing[speakingReviewKey(c)]=JSON.stringify(matrix);persist();
  el.setAttribute?.('aria-checked',String(matrix[speakingStep][index]));el.classList?.toggle('checked',matrix[speakingStep][index]);
  const indicator=el.querySelector?.('span');if(indicator)indicator.textContent=matrix[speakingStep][index]?'☑':'□';return;
 }
 if(action==='speaking-record-start'){
  const c=findConversation(speakingId);if(!c)return;
  if(speakingRecording){notify('Encerre a gravação atual antes de começar outra.',true);return;}
  if(recordingUrl){URL.revokeObjectURL(recordingUrl);recordingUrl=null;}
  const recordingConversation=speakingId,recordingStep=speakingStep;
  try{await startRecording(url=>{
   if(speakingId!==recordingConversation||speakingStep!==recordingStep){URL.revokeObjectURL(url);return;}
   if(recordingUrl)URL.revokeObjectURL(recordingUrl);recordingUrl=url;const wrap=document.getElementById('speaking-record-area');
   if(wrap)wrap.innerHTML=`<audio controls src="${attributes(url)}" aria-label="Ouvir sua gravação"></audio><p>Áudio temporário neste aparelho. Não será salvo nem enviado.</p>`;
   const status=document.getElementById('speaking-record-status');if(status)status.textContent='Pronto para ouvir. Compare com a fala de referência.';
  });speakingRecording=true;const status=document.getElementById('speaking-record-status');if(status)status.textContent='● Gravando sua voz. Clique em encerrar quando terminar.';
  }catch(e){speakingRecording=false;notify(e.message||'O app não conseguiu usar o microfone.',true);}return;
 }
 if(action==='speaking-record-stop'){
  if(!speakingRecording){notify('Não há gravação em andamento.');return;}
  speakingRecording=false;stopRecording();const status=document.getElementById('speaking-record-status');if(status)status.textContent='Gravação encerrada. O áudio ficará disponível para ouvir neste turno.';return;
 }

 if(action==='speaking-open'){const c=findConversation(id);if(!c)return;cleanup();speakingChallengeId=null;speakingId=id;const ans=speakingAnswers(c);speakingStep=ans.every(Boolean)?c.turns.length:Math.max(0,ans.findIndex(x=>!x));speakingReveal=false;speakingNotice='';render();window.scrollTo(0,0);return;}
 if(action==='speaking-back'){cleanup();speakingId=null;speakingNotice='';render();window.scrollTo(0,0);return;}
 if(action==='speaking-hear'){const c=findConversation(speakingId);if(c){try{speak(conversationStep(c,speakingStep).line,course().locale,c.level==='A1'?.83:.91);}catch(e){notify(e.message,true);}}return;}
 if(action==='speaking-hear-mine'){const value=document.getElementById('speaking-text')?.value?.trim();if(value){try{speak(value,course().locale,.85);}catch(e){notify(e.message,true);}}else notify('Digite uma resposta antes de reproduzir.',true);return;}
 if(action==='speaking-mic'){if(!findConversation(speakingId))return;speakingNotice='Ouvindo…';const currentId=speakingId,index=speakingStep;const startOk=startRecognition(course().locale,alts=>{if(speakingId!==currentId||speakingStep!==index)return;const field=document.getElementById('speaking-text');if(field){field.value=(field.value.trim()+' '+alts[0]).trim().slice(0,1000);}speakingNotice='O texto do ditado entrou no campo. Confira as palavras antes de salvar. Isso não avalia sua pronúncia.';const status=document.querySelector('.speaking-status');if(status)status.textContent=speakingNotice;},err=>{speakingNotice=err;const status=document.querySelector('.speaking-status');if(status)status.textContent=err;},()=>{if(speakingNotice==='Ouvindo…'){speakingNotice='Microfone finalizado.';const status=document.querySelector('.speaking-status');if(status)status.textContent=speakingNotice;}});if(!startOk)speakingNotice='O microfone automático não está disponível. Digite sua resposta.';const status=document.querySelector('.speaking-status');if(status)status.textContent=speakingNotice;return;}
 if(action==='speaking-stop-mic'){stopRecognition();speakingNotice='Microfone interrompido. Você pode digitar ou salvar sua resposta.';const status=document.querySelector('.speaking-status');if(status)status.textContent=speakingNotice;return;}
 if(action==='speaking-save'){const c=findConversation(speakingId);if(!c||speakingStep>=c.turns.length)return;const text=document.getElementById('speaking-text')?.value?.trim()||'';if(text.length<3){notify('Escreva ou dite uma resposta antes de avançar.',true);return;}speakingSave(c,speakingStep,text);cleanupSpeech();speakingNotice='Resposta salva neste aparelho.';speakingReveal=true;render();return;}
 if(action==='speaking-save-retry'){
  const c=findConversation(speakingId);if(!c||speakingStep>=c.turns.length||!speakingAnswers(c)[speakingStep])return;
  const retry=document.getElementById('speaking-retry')?.value?.trim()||'';
  if(!retry){notify('Escreva ou dite sua segunda tentativa antes de salvar.',true);return;}
  if(retry.length>1000){notify('A segunda tentativa deve ter até 1.000 caracteres.',true);return;}
  state.writing=state.writing||{};state.writing[oralRetryKey(course().id,c.id,speakingStep)]=retry;persist();
  speakingNotice='Segunda tentativa salva apenas como texto neste aparelho.';render();return;
 }
 if(action==='speaking-edit'){speakingReveal=false;speakingNotice='';render();return;}
 if(action==='speaking-next'){const c=findConversation(speakingId);if(!c||!speakingAnswers(c)[speakingStep])return;cleanup();speakingStep=Math.min(c.turns.length,speakingStep+1);speakingReveal=Boolean(speakingAnswers(c)[speakingStep]);speakingNotice='';render();window.scrollTo(0,0);return;}
 if(action==='speaking-prev'){const c=findConversation(speakingId);if(!c)return;cleanup();speakingStep=Math.max(0,speakingStep-1);speakingReveal=Boolean(speakingAnswers(c)[speakingStep]);speakingNotice='';render();window.scrollTo(0,0);return;}
 if(action==='speaking-restart'){const c=findConversation(speakingId);if(!c)return;confirmBox('Refazer esta conversa?','As respostas anteriores desta conversa serão substituídas. Suas outras atividades serão mantidas.',()=>{delete state.writing[speakingKey(c)];delete state.writing[speakingPathKey(c)];delete state.writing[speakingReviewKey(c)];for(let i=0;i<c.turns.length;i++)delete state.writing[oralRetryKey(course().id,c.id,i)];cleanup();persist();speakingStep=0;speakingReveal=false;render();});return;}

 if(action==='source-kind-filter'||action==='source-level-filter'){
  if(page!=='fontes')return;const value=el.dataset.value;
  if(action==='source-kind-filter'){if(value!=='todos'&&!MEDIA_KINDS.includes(value))return;if(sourceKind===value)return;sourceKind=value;}
  else{if(value!=='todos'&&!levels.includes(value))return;if(sourceLevel===value)return;sourceLevel=value;}
  activeSourceMediaId=null;render();return;
 }
 if(action==='source-media-open'){if(page!=='fontes')return;const e=filterMediaForLang(courseLang(course().locale),{kind:sourceKind,level:sourceLevel}).find(x=>x.id===id);if(!mediaPlayback(e))return;activeSourceMediaId=e.id;render();return;}
 if(action==='source-media-close'){if(page!=='fontes')return;activeSourceMediaId=null;render();return;}
 if(action==='song-filter'){songLevel=el.dataset.level==='todos'||levels.includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
 if(action==='song-open'){activeSongId=curatedSongs.find(v=>v.id===id)?.id||null;songActivated=false;mediaResult=null;page='musicas';window.location.hash='/musicas';render();window.scrollTo(0,0);return;}
 if(action==='song-back'){activeSongId=null;songActivated=false;mediaResult=null;render();return;}
 if(action==='song-play'){songActivated=true;render();return;}
 if(action==='song-save-notes'||action==='song-mark-watched'){
  const song=curatedSongs.find(v=>v.id===activeSongId);if(!song)return;
  const notes=document.getElementById('music-notes')?.value;
  if(typeof notes==='string'){state.writing=state.writing||{};state.writing[`music:${song.id}`]=notes.slice(0,6000)}
  if(action==='song-mark-watched'){state.videoWatched=state.videoWatched||{};state.videoWatched[song.id]=Date.now()}
  persist();if(action==='song-mark-watched')render();notify('Atividade musical salva no aparelho.');return;
 }
 if(action==='media-grade'){
  const kind=el.dataset.kind;const media=kind==='song'?curatedSongs.find(v=>v.id===activeSongId):selectedVideo();
  if(!media?.quiz)return;
  const answers=media.quiz.map((q,i)=>{const checked=document.querySelector(`[name="media-q-${i}"]:checked`);return checked?Number(checked.value):null;});
  const result=gradeMediaQuiz(media,answers);
  if(!result){notify('Responda todas as perguntas antes de corrigir.',true);return;}
  const key=`mediaquiz:${media.id}`;mediaResult={key,result};
  state.writing=state.writing||{};state.writing[key]=JSON.stringify({correct:result.correct,total:result.total,percent:result.percent,at:Date.now()});
  const notes=document.getElementById(kind==='song'?'music-notes':'video-notes')?.value;
  if(typeof notes==='string')state.writing[kind==='song'?`music:${media.id}`:`youtube:${media.videoId}`]=notes.slice(0,6000);
  if(kind==='video')saveListeningNotes(media);
  persist();render();notify(`Avaliação: ${result.correct}/${result.total} acertos.`);return;
 }
 if(action==='media-retry'){mediaResult=null;render();return;}
 if(action==='video-filter'){videoLevel=el.dataset.level==='todos'||levels.includes(el.dataset.level)?el.dataset.level:'todos';render();return;}
 if(action==='video-open'){mediaResult=null;activeVideoId=videosCatalog().find(v=>v.id===id)?.id||null;videoActivated=false;page='videos';window.location.hash='/videos';render();window.scrollTo(0,0);return;}
 if(action==='video-back'){mediaResult=null;activeVideoId=null;videoActivated=false;render();window.scrollTo(0,0);return;}
 if(action==='video-play'){videoActivated=true;render();return;}
 if(action==='video-save-notes'){const v=selectedVideo();if(!v)return;const notes=document.getElementById('video-notes')?.value||'';state.writing=state.writing||{};state.writing[`youtube:${v.videoId}`]=notes.slice(0,6000);saveListeningNotes(v);persist();notify('Roteiro e anotações salvos neste aparelho.');return;}
 if(action==='video-mark-watched'){const v=selectedVideo();if(!v)return;const notes=document.getElementById('video-notes')?.value;if(typeof notes==='string'){state.writing=state.writing||{};state.writing[`youtube:${v.videoId}`]=notes.slice(0,6000);}saveListeningNotes(v);state.videoWatched=state.videoWatched||{};state.videoWatched[v.id]=Date.now();persist();notify('Marcado como assistido.');render();return;}
 if(action==='video-add'){
  try{const record=normalizeVideo({url:selectField('video-url'),title:selectField('video-title'),channel:selectField('video-channel'),level:selectField('video-level')||'A1',objective:selectField('video-objective')});
   if(videosCatalog().some(v=>v.videoId===record.videoId))throw Error('Este vídeo já está no catálogo.');
   if((state.customVideos||[]).length>=100)throw Error('Limite de 100 vídeos pessoais por aparelho.');
   state.customVideos=state.customVideos||[];state.customVideos.push(record);persist();videoLevel=record.level;render();notify('Vídeo adicionado à sua lista.');
  }catch(e){notify(e.message,true);}return;
 }
 if(action==='video-remove'){const v=(state.customVideos||[]).find(v=>v.id===id);if(v)confirmBox('Remover vídeo do catálogo?',`“${v.title}” será removido do catálogo deste aparelho.`,()=>{state.customVideos=state.customVideos.filter(x=>x.id!==id);persist();render();});return;}
 if(action==='begin-zero'){state.courseOnboarding[course().id]={choice:'zero',at:Date.now()};persist();go('aprender');return;}
 if(action==='begin-placement'){{const levels=course().units.map(u=>u.level),preferred=state.courseOnboarding?.[course().id]?.selfRated||'A2';placementSelf=levels.includes(preferred)?preferred:levels[0]||'A1';}placementPicker=true;render();return;}
 if(action==='placement-set-level'){placementSelf=el.dataset.level;render();return;}
 if(action==='placement-last'){openLastDiagnostic();return;}
 if(action==='placement-set-mode'){placementMode=el.dataset.mode==='full'?'full':'quick';render();return;}
 if(action==='placement-cancel'){placementPicker=false;render();return;}
 if(action==='placement-start'){await ensureAllBuiltInLevels(course().id);openExam('placement',0);return;}
 if(action==='placement-retry'){exam=null;placementPicker=true;render();return;}
 if(action==='jump-recommended'){visibleLevel=course().units[recommendedIndex()]?.level||'A1';render();requestAnimationFrame(()=>document.getElementById(`unit-${course().units[recommendedIndex()]?.id}`)?.scrollIntoView?.({behavior:smooth(),block:'start'}));return;}
 if(action==='lesson-culture-open'&&(course().id==='fr-pt-a1'||hasEnglishExtras()||hasSpanishGrammar())){
  const lessonId=el.dataset.lesson,linked=hasEnglishExtras()?englishCultureForLesson(lessonId):hasSpanishGrammar()?spanishCultureForLesson(lessonId):cultureSummaryForLesson(lessonId);
  if(!linked||linked.id!==id||!lessons().some(l=>l.id===lessonId))return;
  if(theoryLessonId===lessonId){const draft=document.getElementById('essay-draft');if(draft){state.writing||={};state.writing[`${course().id}:${lessonId}`]=draft.value.slice(0,6000);state.writing[`rubric:${course().id}:${lessonId}`]=JSON.stringify([...document.querySelectorAll('.essay-rubric')].map(x=>!!x.checked));persist();}}
  cultureReturnLessonId=lessonId;cultureId=id;cultureSelections={};theoryLessonId=null;page='cultura';window.location.hash='/cultura';render();window.scrollTo(0,0);return;
 }
 if(action==='lesson-sound-open'&&(course().id==='fr-pt-a1'||hasEnglishExtras()||hasSpanishGrammar())){
  const lessonId=el.dataset.lesson;
  if(!lessons().some(x=>x.id===lessonId)||!lessonSounds(lessonId).some(m=>m.id===id))return;
  if(theoryLessonId===lessonId){const draft=document.getElementById('essay-draft');if(draft){state.writing||={};state.writing[`${course().id}:${lessonId}`]=draft.value.slice(0,6000);state.writing[`rubric:${course().id}:${lessonId}`]=JSON.stringify([...document.querySelectorAll('.essay-rubric')].map(x=>!!x.checked));persist();}}
  soundReturnLessonId=lessonId;if(hasEnglishExtras()||hasSpanishGrammar()){enSoundId=id;enSoundChoice=null;}else{frSoundId=id;frSoundChoice=null;}theoryLessonId=null;page='acervo';window.location.hash='/acervo';render();window.scrollTo(0,0);return;
 }
 if(action==='sound-return-lesson'){const lessonId=soundReturnLessonId;soundReturnLessonId=null;frSoundId=null;frSoundChoice=null;enSoundId=null;enSoundChoice=null;if(lessonId&&lessons().some(x=>x.id===lessonId)){theoryLessonId=lessonId;page='aprender';window.location.hash='/aprender';}render();window.scrollTo(0,0);return;}
 if(action==='lesson-grammar-open'&&(course().id==='fr-pt-a1'||hasEnglishExtras()||hasSpanishGrammar())){
  const lessonId=el.dataset.lesson;
  if(!lessons().some(x=>x.id===lessonId)||!(hasEnglishExtras()?englishGrammarForLesson(lessonId):hasSpanishGrammar()?spanishGrammarForLesson(lessonId):grammarRecommendations(lessonId)).some(m=>m.id===id))return;
  // Preserve an unsaved draft and checklist before temporarily leaving the lesson.
  if(theoryLessonId===lessonId){const draft=document.getElementById('essay-draft');if(draft){state.writing||={};state.writing[`${course().id}:${lessonId}`]=draft.value.slice(0,6000);state.writing[`rubric:${course().id}:${lessonId}`]=JSON.stringify([...document.querySelectorAll('.essay-rubric')].map(x=>!!x.checked));persist();}}
  grammarReturnLessonId=lessonId;grammarId=id;grammarSelections={};theoryLessonId=null;page='gramatica';window.location.hash='/gramatica';render();window.scrollTo(0,0);return;
 }
 if(action==='read-theory'){const u=course().units.find(u=>u.lessons.some(l=>l.id===id));if(u)await ensureBuiltInLevel(course().id,u.level);const ls=lessons().find(l=>l.id===id);if(ls){theoryLessonId=id;render();window.scrollTo(0,0);}return;}
 if(action==='theory-step'){showTheoryStep(el.dataset.id);return;}
 if(action==='close-theory'){theoryLessonId=null;theoryStepLesson=null;go('aprender');return;}
 if(action==='save-writing'){const text=document.getElementById('essay-draft')?.value.trim()||'';if(text.length>6000){notify('Texto muito longo.',true);return;}state.writing=state.writing||{};state.writing[`${course().id}:${theoryLessonId}`]=text;state.writing[`rubric:${course().id}:${theoryLessonId}`]=JSON.stringify([...(document.querySelectorAll?.('.essay-rubric')||[])].map(x=>!!x.checked));persist();notify('Texto e itens conferidos salvos neste aparelho.');return;}
 if(action==='theory-to-practice'){const ls=lessons().find(l=>l.id===theoryLessonId);if(!ls||!lessonIsUnlocked(ls.id))return;theoryLessonId=null;makeRun(ls.exercises,'lesson',ls.id);return;}
 if(action==='theory-audio'){try{speak(el.dataset.text,course().locale,.82);}catch(e){notify(e.message,true);}return;}
 if(action==='start-unit-test'){const idx=course().units.findIndex(u=>u.id===id);if(idx<0)return;await ensureBuiltInLevel(course().id,course().units[idx].level);const first=lessons().findIndex(l=>l.unitId===id);if(first!==0&&!completed().has(lessons()[first-1]?.id)&&idx!==recommendedIndex()){notify('Conclua primeiro a unidade anterior ou faça o nivelamento.',true);return;}openExam('skip',idx);return;}
 if(action==='cancel-exam'){confirmBox('Sair da avaliação?','Respostas deste teste não serão guardadas. Unidades que você já demonstrou dominar continuarão liberadas.',()=>{exam=null;go('aprender');},['Continuar o teste','Sair']);return;}
 if(action==='exam-choice'&&exam?.stage==='question'){exam.answer=el.dataset.value;render();restoreChoiceFocus('exam-choice',el.dataset.value);return;}
 if(action==='exam-add-token'&&exam?.stage==='question'){const i=Number(el.dataset.index);if(!exam.order.includes(i))exam.order.push(i);render();return;}
 if(action==='exam-remove-token'&&exam?.stage==='question'){exam.order=exam.order.filter(i=>i!==Number(el.dataset.index));render();return;}
 if(action==='exam-hear-dialogue'&&exam?.stage==='question'){try{speakConversation(exam.questions[exam.index].turns,course().locale,.83);}catch(e){notify(e.message,true);}return;}
 if(action==='exam-listen'&&exam?.stage==='question'){try{speak(exam.questions[exam.index].speech,course().locale,.82);}catch(e){notify(e.message,true);}return;}
 if(action==='exam-submit'){examSubmit();return;}
 if(action==='exam-previous'){examPrevious();return;}
 if(action==='exam-next-unit'){const upcoming=course().units[(exam?.unitIndex??-1)+1];if(upcoming)await ensureBuiltInLevel(course().id,upcoming.level);examNextUnit();return;}
 if(action==='finish-exam'){const placed=exam?.kind==='placement';visibleLevel=null;exam=null;go('aprender');if(placed)document.getElementById(`unit-${course().units[recommendedIndex()]?.id}`)?.scrollIntoView?.({behavior:smooth(),block:'start'});return;}
 if(action==='review-exam-theory'){const found=lessons().find(l=>l.id===id);if(found){exam=null;theoryLessonId=id;render();window.scrollTo(0,0);}return;}
 if(action==='retry-unit-test'){const idx=exam?.unitIndex??0;exam=null;openExam('skip',idx);return;}
 if(action==='clear-lesson-search'){learnQuery='';render();$('#lesson-search-input')?.focus();return;}
 if(action==='level-load-retry'){render();return;}
 if(action==='level-load-back'){visibleLevel=el.dataset.level;render();return;}
 if(action==='learn-level'){if(course().units.some(u=>u.level===el.dataset.level)){visibleLevel=el.dataset.level;render();document.querySelector('.level-selector')?.scrollIntoView?.({block:'start',behavior:smooth()});}return;}
 if(action==='goto-char'){const id=el.dataset.id;theoryLessonId=null;moreOpen=false;await loadOptional('caracteres');if(charLab)await charLab.action('chr-open',{dataset:{id}},charHost);go('caracteres');return;}
 if(action==='theory-mode'){lsSet('uai-theory-mode',el.dataset.id);render();return;}
 if(action==='nudge-dismiss'){const key=el.dataset.key;lsSet(key,el.dataset.value||todayKey());render();return;}
 if(action==='more-toggle'){moreOpen=!moreOpen;render();return;}
 if(action==='nav'){theoryLessonId=null;moreOpen=false;go(route);return;}
 if(action==='leave-run'){leaveRun(()=>{run=null;go('aprender');});return;}
 if(action==='cancel-confirm'){closeConfirm();return;}
 if(action==='accept-confirm'){const callback=confirmAction;closeConfirm();callback?.();return;}
 if(action==='start-lesson'){const u=course().units.find(u=>u.lessons.some(l=>l.id===id));if(u)await ensureBuiltInLevel(course().id,u.level);startLesson(id);return;}
 if(action==='select-course'){resetSourceSelection();activeReadingId=null;const chosen=allCourses().find(c=>c.id===id);if(chosen)await ensureBuiltInLevel(chosen.id,chosen.units[0]?.level||'A1');if(!chosen||!allLessons(chosen).length||!allLessons(chosen).some(l=>l.exercises.length)){notify('Primeiro adicione lições com exercícios.',true);return;}localTutor.close();tutorLessonId=null;state.settings.courseId=id;lsSet('uai-picked','1');frDialogueId=null;frWritingId=null;visibleLevel=null;learnQuery='';persist();if(needsOnboarding()||(!hasFrenchAteliers()&&!hasEnglishExtras()&&['gramatica','cultura','conversar','escrever','acervo','videos','musicas'].includes(page))||(!hasFrenchAteliers()&&['gramatica','cultura'].includes(page)))go('inicio');else render();window.scrollTo?.(0,0);return;}
 if(action==='cards-start'||action==='cards-extra'){await ensureAllStudied();const theme=id&&allThemes().find(t=>t.id===id),all=theme?themeWords(theme,course().id):wordList();deck=null;let cards=buildDeck(all,state.reviews||{});if(action==='cards-extra'||!cards.length)cards=all.slice().sort(()=>Math.random()-.5).slice(0,10).map(c=>({...c,again:true}));openDeck(cards);if(deck&&theme){deck.theme=theme.id;render();}return;}
 if(action==='vocab-level'){vocabLevel=id;render();return;}
 if(action==='vocab-open'){vocabTheme=id;render();window.scrollTo?.(0,0);return;}
 if(action==='vocab-close'){vocabTheme='';render();return;}
 if(action==='vocab-retry'){vocabFailed=false;render();return;}
 if(action==='card-show'){if(deck){deck.shown=true;render();}return;}
 if(action==='card-yes'||action==='card-no'){gradeCard(action==='card-yes');return;}
 if(action==='cards-close'){cleanup();deck=null;page='palavras';render();return;}
 if(action==='word-filter'){wordFilter=id;wordLimit=60;render();return;}
 if(action==='word-more'){wordLimit+=100;render();return;}
 if(action==='reminder-save'){const time=selectField('reminder-time'),days=[...document.querySelectorAll('.reminder-day:checked')].map(x=>x.value),ics=studyReminder({title:`Estudar ${course().language.toLowerCase()}`,time,days,url:location.origin.startsWith('http')?location.origin+location.pathname:''});if(!ics){notify('Escolha um horário e pelo menos um dia.',true);return;}lsSet('uai-reminder',JSON.stringify({time,days}));download('lembrete-de-estudo.ics',ics,'text/calendar;charset=utf-8');notify('Abra o arquivo baixado para adicionar ao calendário.');return;}
 if(action==='start-drill'){await ensureAllBuiltInLevels(course().id);startDrill(id);return;}
 if(action==='start-review'){await ensureAllBuiltInLevels(course().id);startReview();autoPlay();return;}
 if(action==='choose'){if(run&&!run.feedback){run.answer=el.dataset.value;render();restoreChoiceFocus('choose',el.dataset.value);}return;}
 if(action==='add-token'){if(run&&!run.feedback){const i=Number(el.dataset.index);if(!run.order.includes(i))run.order.push(i);render();}return;}
 if(action==='remove-token'){if(run&&!run.feedback){const i=Number(el.dataset.index);run.order=run.order.filter(x=>x!==i);render();}return;}
 if(action==='match-left'){if(run&&!run.feedback){run.matchLeft=Number(el.dataset.index);render();}return;}
 if(action==='match-right'){if(run&&!run.feedback&&run.matchLeft!==null){const i=Number(el.dataset.index);if(i===run.matchLeft){run.matched.push(i);run.matchLeft=null;if(run.matched.length===currentQ().pairs.length){markResult(!run.hadMatchError);return;}}else{run.hadMatchError=true;run.matchLeft=null;notify('Tente outro par.');}render();}return;}
 if(action==='check-answer'){checkAnswer();return;}
 if(action==='next-question'){dismissToast();moveNext();return;}
 if(action==='run-prev'){if(run&&run.index>0){run.reviewIndex=run.index-1;render();}return;}
 if(action==='run-review-close'){if(run){run.reviewIndex=null;render();}return;}
 if(action==='run-review-prev'){if(run?.reviewIndex>0){run.reviewIndex--;render();}return;}
 if(action==='run-review-next'){if(run?.reviewIndex!=null){run.reviewIndex=run.reviewIndex+1>=run.index?null:run.reviewIndex+1;render();}return;}
 if(action==='toggle-transcript'){run.showTranscript=!run.showTranscript;render();return;}
 if(action==='read-audio'){try{speak(currentQ().passage,course().locale,.82);}catch(e){notify(e.message,true);}return;}
 if(action==='hear-dialogue'){try{speakConversation(currentQ().turns,course().locale,.83);}catch(e){notify(e.message,true);}return;}
 if(action==='hear-dialogue-slow'){try{speakConversation(currentQ().turns,course().locale,.68);}catch(e){notify(e.message,true);}return;}
 if(action==='listen'){try{speak(currentQ().speech,course().locale,.82);}catch(e){notify(e.message,true);}return;}
 if(action==='model-audio'){try{speak(currentQ().answer,course().locale,.8);}catch(e){notify(e.message,true);}return;}
 if(action==='recognize'){if(!run||run.micBusy)return;const activeRun=run,question=currentQ();run.micBusy=true;run.micMessage='Ouvindo... fale agora.';render();startRecognition(course().locale,alts=>{if(activeRun!==run||run.feedback)return;const good=alts.some(t=>isCorrectForLocale(question,t,course().locale));markResult(good,`O navegador transcreveu: “${alts[0]}”. Avaliação baseada nas palavras reconhecidas, não na qualidade da pronúncia.`);},message=>{if(activeRun!==run||run.feedback)return;run.micMessage=message;run.micBusy=false;run.manualRecording=true;render();},()=>{if(activeRun===run&&!run.feedback){run.micBusy=false;render();}});return;}
 if(action==='toggle-manual'){run.manualRecording=!run.manualRecording;render();return;}
 if(action==='speech-submit'){const text=selectField('speech-fallback');if(!text){notify('Digite a frase para verificar.',true);return;}markResult(isCorrectForLocale(currentQ(),text,course().locale),'O app conferiu só o texto. Ele não avalia sua pronúncia.');return;}
 if(action==='record'){try{await startRecording(url=>{if(recordingUrl)URL.revokeObjectURL(recordingUrl);recordingUrl=url;const wrap=$('#recording-playback');if(wrap)wrap.innerHTML=`<audio controls src="${url}"></audio><p>Ouça sua gravação. Para conferir as palavras, digite a frase acima.</p>`;});$('#recording-status').textContent='● Gravando…';}catch(e){notify(e.message,true);}return;}
 if(action==='stop-record'){stopRecording();const status=$('#recording-status');if(status)status.textContent='Gravação finalizada.';return;}
 if(action==='finish-next'){run=null;const u=course().units.find(u=>u.lessons.some(l=>l.id===id));if(u)await ensureBuiltInLevel(course().id,u.level);startLesson(id);return;}
 if(action==='finish-again'||action==='finish-theory'){const ls=lessons().find(l=>l.id===run?.lessonId);run=null;if(!ls){go('aprender');return;}if(action==='finish-theory'){theoryLessonId=ls.id;render();window.scrollTo(0,0);}else makeRun(ls.exercises,'lesson',ls.id);return;}
 if(action==='resume-run'){const r=JSON.parse(lsGet(runKey())||'null'),u=r&&course().units.find(u=>u.lessons.some(l=>l.id===r.lessonId));if(u)await ensureBuiltInLevel(course().id,u.level);resumeRun();return;}
 if(action==='type-char'){const t=$('#answer-input');if(!t||t.disabled)return;const ch=el.dataset.char;if(ch==='\b'){const e=t.selectionStart??t.value.length,b=t.selectionEnd>e?e:Math.max(0,e-([...t.value.slice(0,e)].pop()||'').length);t.setRangeText('',b,Math.max(e,t.selectionEnd),'end');}else t.setRangeText(ch,t.selectionStart??t.value.length,t.selectionEnd??t.value.length,'end');t.dispatchEvent(new Event('input',{bubbles:true}));return;}
 if(action==='listen-slow'){audioSilent=false;try{speak(currentQ().speech,course().locale,.55);}catch(e){notify(e.message,true);}return;}
 if(action==='toggle-haptics'){const on=lsGet('uai-haptics')==='0';lsSet('uai-haptics',on?'1':'0');if(on)try{navigator.vibrate?.(15);}catch{}render();return;}
 if(action==='toggle-autoplay'){lsSet('uai-autoplay',lsGet('uai-autoplay')==='0'?'1':'0');render();return;}
 if(action==='learn-tools'){toolsOpen=!toolsOpen;render();if(toolsOpen)$('#lesson-search-input')?.focus();return;}
 if(action==='finish-return'){run=null;go('aprender');return;}
 if(action==='finish-review'){run=null;go('praticar');return;}
 if(action==='save-settings'){state.settings.name=selectField('name-input')||'Estudante';state.settings.dailyGoal=Number(selectField('goal-input'));state.settings.theme=selectField('theme-input');state.settings.authorMode=selectField('author-mode-input')==='on';if(!state.settings.authorMode&&page==='estudio')page='inicio';persist();render();notify('Preferências salvas.');return;}
 if(action==='test-voice'){try{speak(course().voiceSample||(course().locale.startsWith('fr')?'Bonjour ! Bienvenue dans votre cours.':course().locale.startsWith('en')?'Hello! Welcome to your language journey.':lessons()[0]?.theory?.examples?.[0]?.source||course().language),course().locale);notify('Tocando.');}catch(e){notify(e.message,true);}return;}
 if(action==='test-mic'){const m=$('#mic-test');if(m)m.textContent='Fale agora…';startRecognition(course().locale,alts=>{if(m)m.textContent='O app entendeu: '+alts[0];},err=>{if(m)m.textContent=err;},()=>{});return;}
 if(action==='export-backup'){download(`fale-facil-backup-${isoDay(Date.now())}.json`,JSON.stringify(state,null,2));lsSet('uai-last-backup',String(Date.now()));notify('Backup baixado.');if(page==='inicio')render();return;}
 if(action==='reset'){confirmBox('Apagar seus dados locais?','Todas as lições feitas, cursos criados e preferências deste aparelho serão apagados. Exporte um backup antes se quiser preservá-los.',()=>{syncGeneration++;autoSync.stop();localTutor.close();tutorLessonId=null;accountSyncError='';state=blank();refreshWritingMirror();markCoursesDirty();studioStep='home';run=null;persist({fromCloud:true});go('inicio');notify('Dados locais redefinidos.');});return;}
 if(['login','login-email','register-email','reset-password'].includes(action)){try{const email=selectField('account-email')?.trim(),password=selectField('account-password')||'';
 if(action==='reset-password'){if(!email)throw Error('Digite seu e-mail antes de recuperar a senha.');await resetEmailPassword(email);notify('Se este e-mail estiver cadastrado, você receberá as instruções de recuperação.');return;}
 const user=action==='login'?await login():action==='register-email'?await registerEmail(email,password):await loginEmail(email,password);
 if(!user){notify('Você será redirecionado ao login do Google.');return;}
 if(state.ownerUid&&state.ownerUid!==user.uid){await logout();render();notify('Dados locais pertencem a outra conta. A sessão diferente foi desconectada para evitar mistura. Exporte o backup e redefina os dados locais antes de trocar de perfil.',true);return;}
 if(!state.ownerUid&&hasLocalProgress(state)){render();notify('Você entrou. Toque em “Levar o progresso deste aparelho para a conta” para guardar seu progresso nela.',true);return;}
 await synchronizeAccount({link:true});notify('Conta conectada. Seu progresso está salvo nela.');
 }catch(e){notify(e.message||'Falha ao entrar.',true);}return;}
 if(action==='link-local-account'){const user=currentUser();if(!user)return;try{accountGuard(state,user.uid);}catch(e){notify(e.message,true);return;}confirmBox('Associar estudos a esta conta?','As lições feitas, respostas e anotações deste aparelho vão para esta conta. Revise o backup antes. A ação não apaga dados remotos.',async()=>{try{await synchronizeAccount({link:true});notify('Pronto. O progresso deste aparelho foi para a conta.');}catch(e){notify(e.message,true);}});return;}
 if(action==='sync'){try{autoSync.stop();await synchronizeAccount();notify('Sessões, revisões e anotações salvas na conta.');}catch(e){notify(e.message||'Sem conexão.',true);}return;}
 if(action==='delete-account'){confirmBox('Excluir sua conta?','A conta e tudo o que ela guardou na nuvem serão apagados e não podem ser recuperados. O progresso salvo neste aparelho continua aqui.',async()=>{try{syncGeneration++;autoSync.stop();notify('Excluindo a conta…');await deleteAccount();state.ownerUid=null;state.settings={...state.settings,cloudSync:null};accountSyncError='';persist({fromCloud:true});render();notify('Conta e dados da nuvem excluídos.');}catch(e){autoSync.schedule('resume');notify(e.message||'Não deu para apagar agora. Tente de novo.',true);}},['Cancelar','Excluir conta']);return;}
 if(action==='logout'){try{syncGeneration++;autoSync.stop();localTutor.close();tutorLessonId=null;await logout();accountSyncError='';render();notify('Você saiu da conta. Seu progresso continua neste aparelho.');}catch(e){notify(e.message,true);}return;}
 if(action==='studio-new'){studioStep='new';render();return;}
 if(action==='studio-home'){studioStep='home';studioCourseId=null;studioLessonId=null;render();return;}
 if(action==='studio-open'){studioCourseId=id;studioStep='edit';studioLessonId=editableCourse()?.units[0]?.lessons[0]?.id||null;render();return;}
 if(action==='studio-create'){const title=selectField('new-title'),language=selectField('new-language'),locale=selectField('new-locale');if(!title||!language||!/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(locale)){notify('Preencha nome, idioma e um código de voz válido, como es-ES.',true);return;}const slug=language.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,30)||'curso';const newId=`custom-${slug}-${Date.now().toString(36)}`;if(state.customCourses.length>=15){notify('Limite de 15 cursos locais.',true);return;}state.customCourses.push(freshCourse(newId,title,language,locale));markCoursesDirty();studioCourseId=newId;studioStep='edit';persist();render();return;}
 if(action==='studio-add-unit'){const name=selectField('unit-name');if(!name){notify('Informe o nome da unidade.',true);return;}studioUpdate(c=>{if(c.units.length>=30){notify('Máximo de 30 unidades.',true);return;}c.units.push({id:'unidade-'+Date.now().toString(36),level:'A1',title:name,subtitle:'Nova unidade',color:'#8971f0',icon:'📘',lessons:[]});});return;}
 if(action==='studio-add-lesson'){const name=selectField('lesson-name-'+id);if(!name){notify('Informe o nome da lição.',true);return;}studioUpdate(c=>{const u=c.units.find(u=>u.id===id);if(!u||u.lessons.length>=30){notify('Limite de 30 lições por unidade.',true);return;}const lid='licao-'+Date.now().toString(36);u.lessons.push({id:lid,title:name,description:'Nova lição',goal:'Praticar o conteúdo',exercises:[]});studioLessonId=lid;});return;}
 if(action==='studio-pick-lesson'){studioLessonId=id;render();return;}
 if(action==='studio-save-theory'){const c=editableCourse(),ls=c?.units.flatMap(u=>u.lessons).find(l=>l.id===studioLessonId);if(!ls)return;const examples=(document.getElementById('theory-examples')?.value||'').split('\n').map(x=>x.split(' = ').map(v=>v.trim())).filter(a=>a.length===2&&a.every(Boolean)).slice(0,15).map(([source,target])=>({source,target}));ls.theory={concept:selectField('theory-concept'),rule:selectField('theory-rule'),examples,mistake:selectField('theory-mistake'),practice:selectField('theory-practice')};markCoursesDirty();persist();render();notify('Explicação salva.');return;}
 if(action==='studio-add-question'){studioQuestion();return;}
 if(action==='studio-delete-question'){studioUpdate(c=>{const l=c.units.flatMap(u=>u.lessons).find(l=>l.id===studioLessonId);l.exercises=l.exercises.filter(q=>q.id!==id);});return;}
 if(action==='studio-delete-course'){confirmBox('Excluir curso?',`“${editableCourse()?.title}” será removido deste aparelho.`,()=>{state.customCourses=state.customCourses.filter(c=>c.id!==studioCourseId);markCoursesDirty();if(state.settings.courseId===studioCourseId)state.settings.courseId=sampleCourses[0].id;studioStep='home';studioCourseId=null;studioLessonId=null;persist();render();});return;}
 if(action==='studio-export'){const data=state.customCourses.find(c=>c.id===id);if(data){try{validateCourse(data);download(`${data.id}.json`,JSON.stringify(data,null,2));}catch(e){notify(`Corrija o curso antes de exportar: ${e.message}`,true);}}return;}
}

// v0.40: atalhos opt-in, sem capturar teclas enquanto o aluno escreve.
// Nunca envia resposta sem seleção; Enter só aciona botão habilitado no fluxo apropriado.
function restoreChoiceFocus(action,value,field='value'){
 if(typeof document.querySelectorAll!=='function')return;
 const buttons=[...document.querySelectorAll(`button[data-action="${action}"]`)];
 const target=buttons.find(b=>b.dataset?.[field]===value);
 target?.focus?.({preventScroll:true});
}
function dispatchStudyShortcut(event){if(event.isComposing||event.keyCode===229)return;
 if(event.defaultPrevented||event.isComposing||event.ctrlKey||event.altKey||event.metaKey||event.repeat)return;
 const modal=document.getElementById('confirm-dialog');
 if(modal){if(event.key==='Escape'){event.preventDefault();modal.querySelector?.('[data-action="cancel-confirm"]')?.click?.();}return;}
 const target=event.target||document.activeElement;
 const tag=target?.tagName?.toLowerCase?.()||'';
 const editing=Boolean(target?.isContentEditable||['input','textarea','select'].includes(tag)||target?.closest?.('[contenteditable="true"]'));
 const selectedChoice=Boolean(target?.matches?.('button.choice.selected,button.reading-option.selected'));
 const actionButton=(tag==='button'||tag==='a'||tag==='summary'||Boolean(target?.closest?.('button,a,summary')))&&!selectedChoice;
 if(['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(event.key)&&tag==='button'&&target?.matches?.('button.choice,button.reading-option')){
  const group=[...target.parentElement?.querySelectorAll?.('button.choice:not([disabled]),button.reading-option:not([disabled])')||[]];
  const index=group.indexOf(target);if(index>=0&&group.length>1){event.preventDefault();group[(index+(event.key==='ArrowDown'||event.key==='ArrowRight'?1:-1)+group.length)%group.length]?.focus?.({preventScroll:true});}
  return;
 }
 if(page==='cultura'&&cultureId&&hasCulturePage()&&!editing&&!run&&!exam&&!theoryLessonId){
  // Seleção progressiva: dígito aplicado à primeira pergunta ainda não respondida.
  // Não sequestrar teclas de campos de edição; Tab e Enter de botão permanecem nativos.
  if(/^[1-4]$/.test(event.key)&&!actionButton&&!cultureRecord(cultureById(cultureId))){
   const next=[0,1,2].find(i=>!Number.isInteger(cultureSelections[i]));
   const option=next===undefined?null:document.querySelector(`button[data-action="culture-choice"][data-index="${next}"][data-choice="${Number(event.key)-1}"]`);
   if(option&&!option.disabled){event.preventDefault();option.click();}return;
  }
  if(event.key==='Enter'&&!actionButton){const grade=document.querySelector('button[data-action="culture-grade"]:not([disabled])');if(grade){event.preventDefault();grade.click();}return;}
  if(event.key==='Escape'){const back=document.querySelector('button[data-action="culture-return-lesson"],button[data-action="culture-back"]');if(back){event.preventDefault();back.click();}return;}
 }
 const screen=run?(Number.isInteger(run.reviewIndex)?'review':run.finished?'none':'run'):exam?.stage==='question'?'exam':frSoundId?'sound':frDialogueId?'atelier':'none';
 const shortcut=resolveStudyShortcut({key:event.key,screen,editing,actionButton,
   answered:screen==='run'?Boolean(run.feedback):screen==='exam'?examCanSubmit():screen==='sound'?Number.isInteger(frSoundChoice):screen==='atelier'?Boolean(frenchDialogue(frDialogueId)&&frSaved('dialogue',frDialogueId,frTurn)):false,
   isLastTurn:screen==='atelier'&&frTurn>=2});
 if(!shortcut)return;
 if(shortcut.kind==='select'){
  const action=screen==='exam'?'exam-choice':screen==='sound'?'fr-sound-choice':'choose';
  const choices=[...document.querySelectorAll?.(`button[data-action="${action}"]:not([disabled])`)||[]];
  const el=choices[shortcut.index];if(!el)return;
  event.preventDefault();el.click();
  const primary=screen==='run'?'check-answer':screen==='exam'?'exam-submit':'fr-sound-grade';
  document.querySelector?.(`[data-action="${primary}"]:not([disabled])`)?.focus?.({preventScroll:true});
  return;
 }
 const el=document.querySelector?.(`[data-action="${shortcut.action}"]:not([disabled])`);
 if(el){event.preventDefault();el.click();}
}

function bindLive(){for(const [field,meter] of [['writing-first','writing-first-count'],['writing-second','writing-second-count']]){const input=document.getElementById(field),counter=document.getElementById(meter);if(input&&counter)input.addEventListener('input',()=>{counter.textContent=plural(wordTotal(input.value),'palavra','palavras');});}const draft=$('#essay-draft'),meter=$('#draft-word-count');if(draft&&meter)draft.addEventListener('input',()=>{meter.textContent=plural(wordCount(draft.value),'palavra','palavras')+' no rascunho';});const ws=$('#word-search');if(ws)ws.addEventListener('input',()=>{const at=ws.selectionStart;wordQuery=ws.value.slice(0,60);wordLimit=60;render();const again=$('#word-search');if(again){again.focus({preventScroll:true});if(at!==null)again.setSelectionRange(at,at);}});const cf=$('#course-filter');if(cf)cf.addEventListener('input',()=>{const q=normalise(cf.value);let n=0;document.querySelectorAll('.course-row').forEach(r=>{r.hidden=!!q&&!r.dataset.q.includes(q);if(!r.hidden)n++;});const none=$('#course-none');if(none)none.hidden=n>0;});const search=$('#lesson-search-input');if(search){search.addEventListener('input',()=>{const selection=search.selectionStart,scrollY=window.scrollY;learnQuery=search.value.slice(0,90);render();const input=$('#lesson-search-input');if(input){input.focus({preventScroll:true});if(selection!==null)input.setSelectionRange(Math.min(selection,learnQuery.length),Math.min(selection,learnQuery.length));}window.scrollTo({top:scrollY,behavior:'instant'});});}const musicNote=$('#music-notes');if(musicNote){musicNote.value=state.writing?.[`music:${activeSongId}`]||'';}const note=$('#video-notes');if(note){const v=selectedVideo();note.value=v?state.writing?.[`youtube:${v.videoId}`]||'':'';if(v)for(const stage of ['before','evidence','after']){const field=document.getElementById(`listening-${stage}`);if(field)field.value=state.writing?.[noteKey(v,stage)]||'';}}const field=$('#answer-input');if(field){field.addEventListener('input',()=>{if(exam){exam.answer=field.value;const b=$('[data-action="exam-submit"]');if(b)b.disabled=!examCanSubmit();return;}if(!run)return;run.answer=field.value;const b=$('[data-action="check-answer"]');if(b)b.disabled=!runCanCheck();});field.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.shiftKey||e.altKey||e.isComposing||e.keyCode===229)return;e.preventDefault();if(exam){$('[data-action="exam-submit"]:not([disabled])')?.click();return;}if(run&&!run.feedback&&runCanCheck())checkAnswer();});}const spoken=$('#speech-fallback');if(spoken)spoken.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return;e.preventDefault();$('[data-action="speech-submit"]')?.click();});}
// Teclado virtual aberto: a tela encolhe e o campo de resposta pode ficar atrás do topo fixo ou do rodapé; rola só o necessário para ele aparecer entre os dois.
const keepAnswerInView=()=>{const a=document.activeElement;if(!a||typeof a.matches!=='function'||!a.matches('.run-main .answer-input, .run-main input[type=text], .exam-main .answer-input')||typeof a.getBoundingClientRect!=='function')return;
 setTimeout(()=>{try{const fixedPos=el=>el&&/sticky|fixed/.test(getComputedStyle(el).position);const head=document.querySelector('.run-header, .exam-page .study-top'),foot=document.querySelector('.run-footer, .exam-footer');
  const top=fixedPos(head)?head.getBoundingClientRect().bottom:0,bottom=foot&&getComputedStyle(foot).position==='fixed'?foot.getBoundingClientRect().top:innerHeight,r=a.getBoundingClientRect(),need=Math.min(r.height,Math.max(48,bottom-top-16));
  let dy=0;if(r.top<top+8)dy=r.top-(top+8);else if(r.top+need>bottom-8)dy=r.top+need-(bottom-8);if(dy)window.scrollBy(0,dy);}catch{}},80);};
if(typeof window!=='undefined'&&typeof window.addEventListener==='function'){window.addEventListener('resize',keepAnswerInView);window.visualViewport?.addEventListener?.('resize',keepAnswerInView);}
document.addEventListener('keydown',dispatchStudyShortcut);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&moreOpen){moreOpen=false;render();}});
document.addEventListener('click',e=>{if(!e.target.closest('[data-action]')&&e.target.closest?.('.flash.flash-tap')){document.querySelector('button[data-action="card-show"]')?.click();return;}const el=e.target.closest('[data-action]');if(!el||el.disabled)return;Promise.resolve(performAction(el.dataset.action,el)).catch(err=>{console.error(err);notify(err.message||'Algo deu errado. Tente de novo.',true);});});
document.addEventListener('input',e=>{if(e.target?.id==='tutor-input')localTutor.draft(e.target.value);});
// Busca: os resultados já filtram enquanto digita; Enter (Buscar no teclado do celular) só fecha o teclado para mostrar a lista.
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||e.isComposing||e.keyCode===229||!t?.matches?.('input[type=search]'))return;e.preventDefault();t.blur();});
// Entrar com e-mail: Enter no e-mail vai para a senha; Enter na senha entra.
document.addEventListener('keydown',e=>{const id=e.target?.id;if(e.key!=='Enter'||e.isComposing||(id!=='account-email'&&id!=='account-password'))return;e.preventDefault();if(id==='account-email')document.getElementById('account-password')?.focus();else document.querySelector('button[data-action="login-email"]:not([disabled])')?.click();});
// Tutor: Ctrl/Cmd+Enter envia; no computador (mouse), Enter sozinho também envia e Shift+Enter quebra linha.
document.addEventListener('keydown',e=>{if(e.target?.id!=='tutor-input'||e.key!=='Enter'||e.isComposing||e.keyCode===229||e.shiftKey||e.altKey)return;const desk=e.ctrlKey||e.metaKey||matchMedia?.('(hover:hover) and (pointer:fine)')?.matches;if(!desk)return;const b=document.querySelector('button[data-action="tutor-send"]:not([disabled])');if(!b)return;e.preventDefault();b.click();});
document.addEventListener('change',e=>{if(e.target?.id==='backup-file'||e.target?.id==='course-file')handleFile(e.target);});
// Teoria, prática e prova ficam sobre a página: o Voltar do aparelho fecha essa camada em vez de sair do app.
var layerInHistory=false;
function syncLayer(){const open=!!(theoryLessonId||exam||run||deck||page==='tcf'&&tcf?.fullScreen()||page==='simulado'&&sim?.fullScreen());if(open&&!layerInHistory&&globalThis.history?.pushState){history.pushState({uaiLayer:true},'');layerInHistory=true;}else if(!open)layerInHistory=false;}
window.addEventListener('popstate',()=>{if(!layerInHistory)return;layerInHistory=false;
 if(document.getElementById('confirm-dialog')){closeConfirm();syncLayer();return;}
 if(exam&&!exam.finished){syncLayer();void performAction('cancel-exam',{dataset:{}});return;}
 if(page==='tcf'&&tcf?.fullScreen()){tcf.leave();render();return;}
 if(page==='simulado'&&sim?.fullScreen()){sim.leave();render();return;}
 cleanup();theoryLessonId=null;exam=null;run=null;deck=null;render();});
window.addEventListener('hashchange',()=>{if(run||exam||theoryLessonId||deck)return;const selected=location.hash.replace(/^#\/?/,'');if(routes.includes(selected)&&page!==selected){resetSourceSelection();if(page==='tutor'){localTutor.close();tutorLessonId=null;}page=selected;render();scrollTo({top:0,behavior:'instant'});}});
document.addEventListener('toggle',event=>{const id=event.target?.dataset?.settings;if(!id)return;if(event.target.open)settingsOpen.add(id);else settingsOpen.delete(id);},true);
window.addEventListener('beforeunload',()=>{cleanupSpeech();localTutor.close();});
document.body?.classList?.toggle('is-offline',navigator.onLine===false);window.addEventListener('pageshow',()=>document.body?.classList?.toggle('is-offline',navigator.onLine===false));
window.addEventListener('online',()=>{document.body?.classList?.remove('is-offline');void resumeAccountSession();autoSync.schedule('resume');refreshCloudStatus();notify('Conexão restabelecida.');});
window.addEventListener('offline',()=>{document.body?.classList?.add('is-offline');autoSync.pause();refreshCloudStatus();notify('Sem internet. O que já foi baixado continua funcionando.');});
window.addEventListener('focus',()=>{void resumeAccountSession();autoSync.schedule('resume');refreshCloudStatus();});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')autoSync.pause();else{void resumeAccountSession();autoSync.schedule('resume');refreshCloudStatus();}});

async function ensurePersistence(ask){try{if(!navigator.storage?.persisted)return;storagePersisted=await navigator.storage.persisted();if(!storagePersisted&&ask&&navigator.storage.persist)storagePersisted=await navigator.storage.persist();}catch{}}
async function boot(){try{state=await load();}catch(e){console.error(e);state=blank();}refreshWritingMirror();if(!firstVisit())try{const current=course(),first=current.units[recommendedIndex()]?.level||'A1';await ensureBuiltInLevel(current.id,first);}catch(e){console.error('Conteúdo inicial:',e);}const selected=location.hash.replace(/^#\/?/,'')||new URLSearchParams(location.search).get('r')||'';page=routes.includes(selected)?selected:'inicio';render();void ensurePersistence(state.sessions?.length>0).then(()=>{if(storagePersisted===false&&!run&&!exam&&(page==='inicio'||page==='ajustes'))render();});if('serviceWorker' in navigator && location.protocol!=='file:')registerServiceWorker();if(configured()&&navigator.onLine!==false)void resumeAccountSession();}
// ---- PWA: atualização, instalação e uso offline ----
let storagePersisted=null,swWaiting=null,installPrompt=null,offlineStatus='',updateRequested=false;
function showUpdateBanner(){
 if(document.getElementById('update-banner'))return;
 const bar=document.createElement('div');bar.id='update-banner';bar.className='update-banner';bar.setAttribute('role','status');
 bar.innerHTML='<span>Nova versão disponível.</span><button class="btn primary" data-action="pwa-update">Atualizar</button><button class="btn text" data-action="update-later">Depois</button>';
 document.body.appendChild(bar);
}
function applyUpdate(){
 if(run||exam){notify('Termine a lição atual antes de atualizar, para não perder o que já fez.',true);return;}
 if(!swWaiting){navigator.serviceWorker?.getRegistration?.().then(async reg=>{await reg?.update();setTimeout(()=>{if(!swWaiting)notify('Você já está usando a versão mais recente.');},1500);}).catch(()=>notify('Não deu para conferir agora. Tente com internet.',true));return;}
 updateRequested=true;swWaiting.postMessage({type:'SKIP_WAITING'});
}
function registerServiceWorker(){
 navigator.serviceWorker.register('./sw.js').then(reg=>{
  const announce=worker=>{swWaiting=worker;showUpdateBanner();};
  if(reg.waiting&&navigator.serviceWorker.controller)announce(reg.waiting);
  reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed'&&navigator.serviceWorker.controller)announce(worker);});});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')reg.update().catch(()=>{});});
 }).catch(()=>{});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updateRequested)location.reload();});
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e;if(page==='ajustes'&&!run&&!exam)render();});
window.addEventListener('appinstalled',()=>{installPrompt=null;notify('App instalado. Ele abre direto da sua tela inicial.');});
async function installApp(){
 if(!installPrompt){notify(isIOS()?'No iPhone ou iPad: toque em Compartilhar (□↑) e depois em “Adicionar à Tela de Início”.':'Para instalar, abra o menu do navegador (⋮) e escolha “Instalar app” ou “Adicionar à tela inicial”.');return;}
 installPrompt.prompt();try{await installPrompt.userChoice;}catch{}
 installPrompt=null;render();
}
// Guarda arquivos no cache do app mesmo na primeira visita, quando o service worker ainda não controla a página.
async function keepOffline(urls){if(!globalThis.caches||!navigator.serviceWorker)return 0;await navigator.serviceWorker.ready;
 const name=(await caches.keys()).filter(k=>k.startsWith('uaibrain-linguas-')).pop();if(!name)return 0;const cache=await caches.open(name);let added=0;
 for(const u of new Set(urls))if(!await cache.match(u)){await cache.add(u);added++;}return added;}
function courseFiles(id){const levels=['A1','A2','B1','B2','C1','C2'],list=levels.map(l=>courseManifest.packs[`${id}:${l}`]?.file),help=PT_PACKS[id]?'pt':'en';
 list.push(courseManifest.courses[id]?.outline?.file,THEME_COURSES.includes(id)?`content/vocab/${id}.json`:null,...(id==='fr-pt-a1'?['src/tcf.js','content/tcf/1.json','content/tcf/2.json','content/tcf/3.json']:[]),...(examFor(id)?['src/simulado.js',...examFor(id).sets.map(n=>`content/simulado/${examFor(id).id}-${n}.json`)]:[]),...(/^en|^fr|fl-(en|fr)-/.test(id)?['src/escuta-real.js',`content/real/${/^en|fl-en/.test(id)?'en':'fr'}.json`]:[]),...helpLevels(id).map(l=>`content/${help}/${id}-${l.toLowerCase()}.json`),...practiceOfflineFiles(id));return [...new Set(list.filter(Boolean))].map(f=>'./'+f);}
// Escuta real, Fala de verdade e oficinas do idioma também ficam no aparelho quando a pessoa baixa o curso.
function practiceOfflineFiles(id){const l=String(allCourses().find(c=>c.id===id)?.locale||'').slice(0,2),out=[];if(['en','fr','es','it','de','ru','ja','zh'].includes(l))out.push('src/escuta-real.js',`content/real/${l}.json`,'src/fala.js',`content/fala/${l}.json`);if(['es','it','de','ru','ja','zh'].includes(l))out.push('src/oficinas.js',`content/oficinas/${l}.json`);return out;}
const offlineCourses=()=>{try{const v=JSON.parse(lsGet('uai-offline')||'[]');return Array.isArray(v)?v.filter(id=>courseManifest.courses[id]):[];}catch{return [];}};
// Sem alarde: guarda o que já foi aberto nesta visita e repõe os cursos baixados depois de uma atualização do app.
async function refreshOffline(){if(navigator.onLine===false||!navigator.serviceWorker||!globalThis.caches)return;try{
 const seen=navigator.serviceWorker.controller?[]:(performance.getEntriesByType?.('resource')||[]).map(e=>e.name).filter(u=>u.startsWith(location.origin)&&/\/content\/[^?]+\.json(?:\.gz)?$/.test(u));
 await keepOffline([...seen,...offlineCourses().flatMap(courseFiles)]);}catch(e){console.warn('Offline:',e.message);}}
if(navigator.serviceWorker&&globalThis.caches){setTimeout(()=>void refreshOffline(),6000);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&!navigator.serviceWorker.controller)void refreshOffline();});}
async function downloadOffline(){
 if(offlineStatus.startsWith('Baixando'))return;
 const c=course(),levels=['A1','A2','B1','B2','C1','C2'].filter(l=>c.units.some(u=>u.level===l));
 const setStatus=text=>{offlineStatus=text;const el=document.getElementById('offline-status');if(el)el.textContent=text;};
 offlineStatus='Baixando…';render();
 try{
  let done=0;const total=levels.length+(charLang()?1:0);
  for(const level of levels){setStatus(`Baixando ${level}… (${done}/${total})`);await ensureBuiltInLevel(c.id,level);done++;}
  if(charLang()){setStatus(`Baixando traços dos caracteres… (${done}/${total})`);const m=await import('./character-lab.js');await m.ensureLoaded(m.characterLang(c.locale));
   await Promise.all(m.charAssetUrls(m.characterLang(c.locale)).map(u=>fetch(u).then(r=>{if(!r.ok)throw Error('Arquivo ausente: '+u);return r.arrayBuffer();})));}
  if(navigator.serviceWorker&&globalThis.caches&&courseManifest.courses[c.id]){setStatus('Conferindo os arquivos…');const files=courseFiles(c.id);await keepOffline(files);const missing=(await Promise.all(files.map(f=>caches.match(f)))).filter(x=>!x).length;if(missing)throw Error(`${plural(missing,'arquivo não foi guardado','arquivos não foram guardados')}`);lsSet('uai-offline',JSON.stringify([...new Set([...offlineCourses(),c.id])]));}
  offlineStatus=`Pronto: ${c.language} disponível sem internet neste aparelho.`;
 }catch(e){console.error(e);offlineStatus='Não foi possível concluir: '+(e.message||'verifique a conexão')+'. Tente de novo com internet estável.';}
 render();
}
function renderOfflinePanel(){
 const standalone=window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone;
 return `<p>${standalone?'Você já está usando o app instalado.':'Instale o Fale Fácil para abrir direto da tela inicial, em tela cheia.'}</p>${standalone?'':btn('pwa-install',installPrompt?'Instalar o app':'Como instalar','btn secondary')}<p>Baixe todos os níveis de <strong>${esc(langWord())}</strong>${charLang()?' e os traços dos caracteres':THEME_COURSES.includes(course().id)?' e o vocabulário por tema':''} para estudar sem internet.</p>${btn('offline-download','Baixar este curso para uso offline','btn secondary',offlineStatus.startsWith('Baixando')?'disabled':'')}<p class="muted small">${storagePersisted===true?'Seu progresso está protegido: o navegador não apaga os dados do app sozinho.':'O navegador pode apagar os dados do app se o aparelho ficar sem espaço. Instalar o app ajuda, e um backup em “Seus dados e backup” guarda tudo.'}</p><p class="muted small" id="offline-status" role="status">${esc(offlineStatus||'Ainda não baixado nesta sessão.')}</p>${btn('pwa-update','Verificar atualização do app','btn text')}`;
}

// Se os dados salvos impedirem a tela de abrir, oferece a cópia e a volta ao curso padrão em vez de travar.
function renderRecovery(){
 $('#app').innerHTML='<main class="boot load-error" id="main" role="alert"><div class="load-error-card"><h1>Não foi possível abrir o app</h1><p>Seus dados continuam neste aparelho. Baixe uma cópia e volte ao curso padrão.</p><button class="btn secondary" id="recovery-export">Baixar meus dados</button> <button class="btn primary" id="recovery-reset">Voltar ao curso padrão</button></div></main>';
 document.getElementById('recovery-export')?.addEventListener('click',()=>download('fale-facil-dados.json',JSON.stringify(state,null,2)));
 document.getElementById('recovery-reset')?.addEventListener('click',async()=>{state.settings={...state.settings,courseId:blank().settings.courseId};try{await save(state);}catch(e){console.error(e);}location.reload();});
}
boot().catch(e=>{console.error(e);renderRecovery();});
