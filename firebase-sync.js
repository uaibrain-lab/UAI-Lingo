// Firebase totalmente opcional, importado apenas quando o usuário escolhe conectar.
import {mergeProgress} from './store.js';
import {resolveFirebaseEmulators} from './firebase-emulator-mode.js';
import {writingShards,safeWritingPayload,mergeWriting,sessionShards,safeSessionPayload,SHARDS,accountGuard,assertCloudSyncCoverage,serializeCloudSession} from './account-sync-model.js';
let sdk=null;let user=null;let context=null;let working=false;
export const configured=()=>Boolean(window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG?.apiKey&&window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG?.projectId);
export function currentUser(){return user;}
async function init(){
 if(sdk)return sdk;if(!configured())throw Error('Configure firebase-config.js primeiro.');
 const emulators=resolveFirebaseEmulators(window.UAIBRAIN_LINGUAS_FIREBASE_EMULATORS,window.location);
 if(emulators&&!/^demo-[a-z0-9-]+$/.test(String(window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG?.projectId||'')))
  throw Error('Emulator requer um projectId demo-* separado, nunca o projeto Firebase real.');
 const [app,auth,db]=await Promise.all([
  import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js'),
  import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js'),
  import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js')
 ]);
 const firebaseApp=app.getApps().length?app.getApp():app.initializeApp(window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG);const authentication=auth.getAuth(firebaseApp);const firestore=db.getFirestore(firebaseApp);
 if(emulators){
  auth.connectAuthEmulator(authentication,emulators.authUrl,{disableWarnings:true});
  db.connectFirestoreEmulator(firestore,emulators.firestoreHost,emulators.firestorePort);
 }
 sdk={auth,db,authentication,firestore};return sdk;
}
export async function resume(){if(!configured())return null;const api=await init();return new Promise((resolve,reject)=>{const unsubscribe=api.auth.onAuthStateChanged(api.authentication,u=>{unsubscribe();user=u;resolve(u);},reject);});}
export async function login(){
 const api=await init();const provider=new api.auth.GoogleAuthProvider();
 const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||'');
 if(mobile){await api.auth.signInWithRedirect(api.authentication,provider);return null;}
 try{const result=await api.auth.signInWithPopup(api.authentication,provider);user=result.user;return user;}
 catch(e){if(e.code==='auth/popup-blocked'){await api.auth.signInWithRedirect(api.authentication,provider);return null;}throw e;}
}
export async function loginEmail(email,password){if(!email||!password)throw Error('Preencha e-mail e senha.');const api=await init();const result=await api.auth.signInWithEmailAndPassword(api.authentication,email,password);user=result.user;return user;}
export async function registerEmail(email,password){if(!email||password.length<6)throw Error('Informe um e-mail e uma senha com pelo menos 6 caracteres.');const api=await init();const result=await api.auth.createUserWithEmailAndPassword(api.authentication,email,password);user=result.user;return user;}
export async function resetEmailPassword(email){const api=await init();await api.auth.sendPasswordResetEmail(api.authentication,email);}
export async function logout(){const api=await init();await api.auth.signOut(api.authentication);user=null;context=null;}
function writingRefs(api){return Array.from({length:SHARDS},(_,i)=>api.db.doc(api.firestore,'users',user.uid,'writing',`shard_${i}`));}
function sessionRefs(api){return Array.from({length:SHARDS},(_,i)=>api.db.doc(api.firestore,'users',user.uid,'sessions',`shard_${i}`));}
function foldRemote(local,docs){let out=local;for(const doc of docs){if(doc.exists())out=mergeWriting(out,doc.data().writing||{});}return out;}
export async function pullAndMerge(local){if(!user)return local;accountGuard(local,user.uid);const api=await init();const ref=api.db.doc(api.firestore,'users',user.uid,'progress','main');const snaps=await Promise.all([api.db.getDoc(ref),...writingRefs(api).map(r=>api.db.getDoc(r)),...sessionRefs(api).map(r=>api.db.getDoc(r))]);let merged=snaps[0].exists()?mergeProgress(local,snaps[0].data()):local;for(const doc of snaps.slice(1+SHARDS))if(doc.exists())merged=mergeProgress(merged,{sessions:doc.data().sessions||[]});return foldRemote(merged,snaps.slice(1,1+SHARDS));}
const maxRemoteBytes=780_000;
function completeReviewsForCloud(reviews,budget=260_000){
 const kept={};
 for(const [id,r] of Object.entries(reviews||{})){
  if(typeof id!=='string'||id.length>180||!r||typeof r!=='object'||Array.isArray(r))
   throw Error('Histórico de revisão incompatível com a nuvem. Exporte o backup JSON; nenhum dado foi enviado.');
  kept[id]=r;
 }
 if(new TextEncoder().encode(JSON.stringify(kept)).length>budget)
  throw Error('O histórico de revisões excedeu o limite seguro de sincronização. Nenhuma revisão foi omitida ou enviada; faça backup JSON e mantenha o progresso local.');
 return kept;
}
export function cloudPayload(result){
 assertCloudSyncCoverage(result);
 const doc={schemaVersion:1,sessions:result.sessions.slice(-180).map(serializeCloudSession),reviews:completeReviewsForCloud(result.reviews),mastery:result.mastery||{},waivers:(result.waivers||[]).slice(-200),courseOnboarding:result.courseOnboarding||{},videoWatched:result.videoWatched||{},updatedAt:Date.now()};
 const bytes=new TextEncoder().encode(JSON.stringify(doc)).length;
 if(bytes>maxRemoteBytes)throw Error('Progresso remoto acima do limite seguro. Exporte o backup local e reduza o histórico antes de sincronizar.');
 return doc;
}
export async function push(local){if(!user)throw Error('Entre em sua conta para sincronizar.');if(working)throw Error('Uma sincronização já está em andamento. Tente novamente.');accountGuard(local,user.uid);working=true;try{
 const api=await init(),main=api.db.doc(api.firestore,'users',user.uid,'progress','main'),refs=writingRefs(api),sessionDocs=sessionRefs(api);
 // Toda leitura ocorre antes das escritas. Conflitos textuais são preservados em cópias recovered:.
 const result=await api.db.runTransaction(api.firestore,async tx=>{
   const docs=[];for(const r of [main,...refs,...sessionDocs])docs.push(await tx.get(r));
   let merged=docs[0].exists()?mergeProgress(local,docs[0].data()):local;
   for(const doc of docs.slice(1+SHARDS))if(doc.exists())merged=mergeProgress(merged,{sessions:doc.data().sessions||[]});
   merged=foldRemote(merged,docs.slice(1,1+SHARDS));
   const payload=cloudPayload(merged);tx.set(main,payload);
   const shards=writingShards(merged);
   for(let i=0;i<SHARDS;i++){
     if(!Object.keys(shards[i]).length&&!docs[i+1].exists())continue;
     const newPayload=safeWritingPayload(shards[i]);
     if(docs[i+1].exists()&&JSON.stringify(docs[i+1].data().writing)===JSON.stringify(shards[i]))continue;
     tx.set(refs[i],newPayload);
   }
   const sections=sessionShards(merged);
   for(let i=0;i<SHARDS;i++){
     if(!sections[i].length&&!docs[i+1+SHARDS].exists())continue;
     const newPayload=safeSessionPayload(sections[i]);
     if(docs[i+1+SHARDS].exists()&&JSON.stringify(docs[i+1+SHARDS].data().sessions)===JSON.stringify(sections[i]))continue;
     tx.set(sessionDocs[i],newPayload);
   }
   return merged;
 });return result;
 }finally{working=false;}}
