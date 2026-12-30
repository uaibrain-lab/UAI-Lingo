// Firebase totalmente opcional, importado apenas quando o usuário escolhe conectar.
import {resolveFirebaseEmulators} from './firebase-emulator-mode.js';
import {SHARDS,accountGuard} from './account-sync-model.js';
import {SYNC2,mergeItems,chunkHash,validateChunkDoc,validateForCloud} from './sync-v2-model.js';
import {syncV2} from './sync-v2-engine.js';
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
 const firebaseApp=app.getApps().length?app.getApp():app.initializeApp(window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG);
 // App Check opcional: só liga com a chave do reCAPTCHA v3 em firebase-config.js (e nunca no emulador).
 const siteKey=window.UAIBRAIN_LINGUAS_FIREBASE_CONFIG.appCheckSiteKey;
 if(siteKey&&!emulators){const check=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app-check.js');check.initializeAppCheck(firebaseApp,{provider:new check.ReCaptchaV3Provider(siteKey),isTokenAutoRefreshEnabled:true});}
 const authentication=auth.getAuth(firebaseApp);const firestore=db.getFirestore(firebaseApp);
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
export async function registerEmail(email,password){if(!email||password.length<6)throw Error('Informe um e-mail e uma senha com pelo menos 6 caracteres.');const api=await init();const result=await api.auth.createUserWithEmailAndPassword(api.authentication,email,password);user=result.user;await api.auth.sendEmailVerification?.(user)?.catch(e=>console.error(e));return user;}
// A conta só grava na nuvem com o e-mail confirmado: relê o perfil e, se preciso, reenvia o link.
async function requireVerified(api){const u=api.authentication.currentUser;if(!u||u.emailVerified!==false)return;await api.auth.reload?.(u);if(u.emailVerified){await u.getIdToken(true);return;}await api.auth.sendEmailVerification?.(u)?.catch(e=>console.error(e));throw Object.assign(Error('Confirme seu e-mail para salvar na conta: abra o link que enviamos e tente de novo.'),{code:'auth/email-not-verified'});}
export async function resetEmailPassword(email){const api=await init();await api.auth.sendPasswordResetEmail(api.authentication,email);}
export async function logout(){const api=await init();await api.auth.signOut(api.authentication);user=null;context=null;}
function assertIdentity(api,uid){if(currentUser()?.uid!==uid||api.authentication.currentUser?.uid!==uid)throw Error('A conta mudou enquanto o app salvava. Nada foi alterado.');}
// Valida o estado inteiro antes de qualquer leitura remota (falha fechada, nada é cortado).
export function cloudPayload(state){return validateForCloud(state);}
// Exclui a conta e tudo o que ela guardou na nuvem (LGPD). Os estudos salvos no aparelho não são tocados.
// Exige login recente ANTES de apagar qualquer coisa: o Firebase recusaria excluir a conta depois, deixando-a vazia.
export async function deleteAccount({now=Date.now()}={}){
 const api=await init(),u=api.authentication.currentUser;if(!u)throw Error('Entre em sua conta para excluí-la.');
 if(working)throw Error('Espere o app terminar de salvar na conta e tente de novo.');
 const {authTime}=await u.getIdTokenResult(),age=now-Date.parse(authTime);
 if(!(age<240_000))throw Object.assign(Error('Por segurança, saia e entre de novo na conta e repita a exclusão em até 4 minutos.'),{code:'auth/requires-recent-login'});
 working=true;
 try{
  const base=['users',u.uid];let removed=0;
  for(const name of [SYNC2.collection,'progress','writing','sessions']){
   // Consulta só nas coleções com leitura liberada por lista; as antigas têm endereços fixos.
   const ids=name===SYNC2.collection?(await api.db.getDocsFromServer(api.db.collection(api.firestore,...base,name))).docs.map(d=>d.id):name==='progress'?['main']:Array.from({length:SHARDS},(_,i)=>`shard_${i}`);
   for(let i=0;i<ids.length;i+=400){assertIdentity(api,u.uid);const batch=api.db.writeBatch(api.firestore);for(const id of ids.slice(i,i+400))batch.delete(api.db.doc(api.firestore,...base,name,id));await batch.commit();}
   removed+=ids.length;
  }
  await api.auth.deleteUser(u);user=null;context=null;return removed;
 }finally{working=false;}
}
// Uso exclusivo dos testes com o Emulator (tools/firebase-sync-emulator.mjs).
export function useSdkForTests(api){if(api.app?.options?.projectId?.startsWith('demo-'))sdk=api;}
const PAGE=200;
// Backend Firestore do protocolo v2. Toda leitura vem do servidor; escritas ocorrem em transações curtas.
function firestoreBackend(api,uid){
 const col=api.db.collection(api.firestore,'users',uid,SYNC2.collection);
 return {
  async queryChanged(cursor){
   const out=[];let last=null;
   for(;;){
    const parts=[api.db.where('rev','>',new api.db.Timestamp(Math.floor(cursor/1e6),(cursor%1e6)*1000)),api.db.orderBy('rev')];
    if(last)parts.push(api.db.startAfter(last));
    parts.push(api.db.limit(PAGE));
    const snap=await api.db.getDocsFromServer(api.db.query(col,...parts));assertIdentity(api,uid);
    for(const d of snap.docs){const v=d.data();out.push({id:d.id,kind:v.kind,items:v.items||{},rev:v.rev?v.rev.seconds*1e6+Math.floor(v.rev.nanoseconds/1000):0});}
    if(snap.docs.length<PAGE)return out;
    last=snap.docs[snap.docs.length-1];
   }
  },
  async countAll(){const snap=await api.db.getCountFromServer(api.db.query(col));assertIdentity(api,uid);return snap.data().count;},
  // Só este aparelho escreve neste documento: não precisa reler. A transação falha na hora se não houver conexão.
  async putDelta(id,items){const doc={schemaVersion:SYNC2.schemaVersion,kind:'day',items,rev:api.db.serverTimestamp()};validateChunkDoc(id,doc);
   await api.db.runTransaction(api.firestore,async tx=>{assertIdentity(api,uid);tx.set(api.db.doc(col,id),doc);},{maxAttempts:3});assertIdentity(api,uid);},
  async commit(entries){
   const refs=entries.map(e=>api.db.doc(col,e.id));
   const result=await api.db.runTransaction(api.firestore,async tx=>{
    assertIdentity(api,uid);
    const snaps=[];for(const ref of refs)snaps.push(await tx.get(ref)); // todas as leituras antes das escritas
    return entries.map((entry,i)=>{
     const remote=snaps[i].exists()?snaps[i].data().items||{}:null;
     const items=remote?mergeItems(entry.kind,entry.items,remote):entry.items;
     const same=remote&&chunkHash(remote)===chunkHash(items);
     if(!same){
      const doc={schemaVersion:SYNC2.schemaVersion,kind:entry.kind,items,rev:api.db.serverTimestamp()};
      validateChunkDoc(entry.id,doc);
      tx.set(refs[i],doc);
     }
     return {id:entry.id,kind:entry.kind,items,wrote:!same};
    });
   },{maxAttempts:3});
   assertIdentity(api,uid);return result;
  },
  // Documentos v1 (progress/main + 8 blocos de notas + 8 de sessões) continuam legíveis e nunca são apagados.
  async readLegacy(knownRev){
   const main=await api.db.getDocFromServer(api.db.doc(api.firestore,'users',uid,'progress','main'));assertIdentity(api,uid);
   const rev=main.exists()&&Number.isSafeInteger(main.data().updatedAt)?main.data().updatedAt:-1;
   if(rev===knownRev)return null;
   const refs=[];for(let i=0;i<SHARDS;i++){refs.push(api.db.doc(api.firestore,'users',uid,'writing',`shard_${i}`));refs.push(api.db.doc(api.firestore,'users',uid,'sessions',`shard_${i}`));}
   const snaps=await Promise.all(refs.map(r=>api.db.getDocFromServer(r)));assertIdentity(api,uid);
   const data=i=>snaps[i].exists()?snaps[i].data():null;
   return {rev,main:main.exists()?main.data():null,writing:snaps.filter((_,i)=>i%2===0).map((_,j)=>data(j*2)),sessions:snaps.filter((_,i)=>i%2===1).map((_,j)=>data(j*2+1))};
  }
 };
}
async function run(local,meta,write,device=null){
 const uid=currentUser()?.uid;if(!uid)throw Error('Entre na sua conta para salvar nela.');
 if(working)throw Error('O progresso já está sendo salvo na conta. Tente de novo daqui a pouco.');
 accountGuard(local,uid);cloudPayload(local);working=true;
 try{const api=await init();assertIdentity(api,uid);if(write)await requireVerified(api);return await syncV2({local,meta,backend:firestoreBackend(api,uid),write,device});}
 finally{working=false;}
}
// Só leitura incremental: no caso comum custa uma consulta (mínimo de 1 leitura), sem tocar em blocos antigos.
export const pullAndMerge=(local,{meta=null}={})=>run(local,meta,false);
// Pull + merge + escrita apenas dos blocos alterados.
export const push=(local,{meta=null,device=null}={})=>run(local,meta,true,device);
