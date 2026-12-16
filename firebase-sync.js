// Firebase totalmente opcional, importado apenas quando o usuário escolhe conectar.
import {mergeProgress} from './store.js';
import {canSkipRemoteShards,validRemoteRevision,nextRemoteRevision} from './auto-sync.js';
import {resolveFirebaseEmulators} from './firebase-emulator-mode.js';
import {writingShards,safeWritingPayload,mergeWriting,sessionShards,safeSessionPayload,SHARDS,accountGuard,assertCloudSyncCoverage,serializeCloudSession} from './account-sync-model.js';
let sdk=null;let initPending=null;let user=null;let context=null;let working=false;
export const configured=()=>Boolean(window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG?.apiKey&&window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG?.projectId);
export function currentUser(){return sdk?sdk.authentication.currentUser:user;}
async function init(){
 if(sdk)return sdk;if(initPending)return initPending;
 initPending=initialize().finally(()=>{initPending=null;});return initPending;
}
async function initialize(){
 if(!configured())throw Error('Configure firebase-config.js primeiro.');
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
function writingRefs(api,uid){return Array.from({length:SHARDS},(_,i)=>api.db.doc(api.firestore,'users',uid,'writing',`shard_${i}`));}
function sessionRefs(api,uid){return Array.from({length:SHARDS},(_,i)=>api.db.doc(api.firestore,'users',uid,'sessions',`shard_${i}`));}
function foldRemote(local,docs){let out=local;for(const doc of docs){if(doc.exists())out=mergeWriting(out,doc.data().writing||{});}return out;}
function assertIdentity(api,uid){if(currentUser()?.uid!==uid||api.authentication.currentUser?.uid!==uid)throw Error('Conta alterada durante a sincronização. Nenhum dado foi aplicado.');}
export async function pullAndMerge(local,{knownRevision=null}={}){
 const uid=currentUser()?.uid;if(!uid)throw Error('Entre em sua conta para sincronizar.');accountGuard(local,uid);
 const api=await init();assertIdentity(api,uid);
 const ref=api.db.doc(api.firestore,'users',uid,'progress','main');
 // Uma leitura quando nada mudou, em vez de 17. Só confiar em confirmação do servidor.
 const main=await api.db.getDocFromServer(ref);assertIdentity(api,uid);
 const revision=validRemoteRevision(main.exists()?main.data().updatedAt:null);
 if(main.exists()&&canSkipRemoteShards(knownRevision,revision))return {...local,cloudRevision:revision};
 const snaps=await Promise.all([...writingRefs(api,uid),...sessionRefs(api,uid)].map(r=>api.db.getDocFromServer(r)));
 assertIdentity(api,uid);
 let merged=main.exists()?mergeProgress(local,main.data()):local;
 for(const doc of snaps.slice(SHARDS))if(doc.exists())merged=mergeProgress(merged,{sessions:doc.data().sessions||[]});
 return {...foldRemote(merged,snaps.slice(0,SHARDS)),cloudRevision:revision};
}
function canonical(x){return Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;}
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
export async function push(local){const uid=currentUser()?.uid;if(!uid)throw Error('Entre em sua conta para sincronizar.');if(working)throw Error('Uma sincronização já está em andamento. Tente novamente.');accountGuard(local,uid);cloudPayload(local);working=true;try{
 const api=await init();assertIdentity(api,uid);const main=api.db.doc(api.firestore,'users',uid,'progress','main'),refs=writingRefs(api,uid),sessionDocs=sessionRefs(api,uid);
 // Toda leitura ocorre antes das escritas. Conflitos textuais são preservados em cópias recovered:.
 const result=await api.db.runTransaction(api.firestore,async tx=>{
   assertIdentity(api,uid);const docs=[];for(const r of [main,...refs,...sessionDocs])docs.push(await tx.get(r));assertIdentity(api,uid);
   let merged=docs[0].exists()?mergeProgress(local,docs[0].data()):local;
   for(const doc of docs.slice(1+SHARDS))if(doc.exists())merged=mergeProgress(merged,{sessions:doc.data().sessions||[]});
   merged=foldRemote(merged,docs.slice(1,1+SHARDS));
   const payload=cloudPayload(merged);
   const prior=docs[0].exists()?docs[0].data():null;
   // Não escrever novamente só porque updatedAt mudou.
   const comparable=x=>JSON.stringify(Object.keys(payload).filter(k=>k!=='updatedAt').map(k=>canonical(x?.[k])));
   let changed=!prior||comparable(prior)!==comparable(payload);
   const shards=writingShards(merged);
   for(let i=0;i<SHARDS;i++){
     if(!Object.keys(shards[i]).length&&!docs[i+1].exists())continue;
     const newPayload=safeWritingPayload(shards[i]);
     if(docs[i+1].exists()&&JSON.stringify(canonical(docs[i+1].data().writing))===JSON.stringify(canonical(shards[i])))continue;
     tx.set(refs[i],newPayload);changed=true;
   }
   const sections=sessionShards(merged);
   for(let i=0;i<SHARDS;i++){
     if(!sections[i].length&&!docs[i+1+SHARDS].exists())continue;
     const newPayload=safeSessionPayload(sections[i]);
     if(docs[i+1+SHARDS].exists()&&JSON.stringify(canonical(docs[i+1+SHARDS].data().sessions))===JSON.stringify(canonical(sections[i])))continue;
     tx.set(sessionDocs[i],newPayload);changed=true;
   }
   // Atualizar o marcador também quando só um bloco de texto mudou.
   // Isso permite ao outro dispositivo detectar alterações com uma leitura simples.
   const revision=changed?nextRemoteRevision(prior?.updatedAt):validRemoteRevision(prior?.updatedAt);
   if(changed||revision===null){payload.updatedAt=revision??Date.now();tx.set(main,payload);return {...merged,cloudRevision:payload.updatedAt};}
   return {...merged,cloudRevision:revision};
 },{maxAttempts:3});assertIdentity(api,uid);return result;
 }finally{working=false;}}
