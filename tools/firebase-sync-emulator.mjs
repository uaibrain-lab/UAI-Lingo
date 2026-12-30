// Sincronização REAL do app (firebase-sync.js + SDK oficial) contra os Emulators de Auth e Firestore. Nunca usa produção.
// firebase emulators:exec --project demo-uaibrain-linguas --only auth,firestore "node tools/firebase-sync-emulator.mjs"
// Requer o pacote npm "firebase" (só para o teste): npm install --no-save firebase@11.10.0
import assert from 'node:assert/strict';
globalThis.window={UAIBRAIN_LINGUAS_FIREBASE_CONFIG:{apiKey:'fake',projectId:'demo-uaibrain-linguas'},location:{hostname:'127.0.0.1'}};
const [app,auth,db,sync,store,bank]=await Promise.all([import('firebase/app'),import('firebase/auth'),import('firebase/firestore'),import('../src/firebase-sync.js'),import('../src/store.js'),import('../src/word-bank.js')]);
const sdk=name=>{const a=app.initializeApp({apiKey:'fake',projectId:'demo-uaibrain-linguas'},name),authentication=auth.getAuth(a),firestore=db.getFirestore(a);auth.connectAuthEmulator(authentication,'http://127.0.0.1:9099',{disableWarnings:true});db.connectFirestoreEmulator(firestore,'127.0.0.1',8080);return {app:a,auth,db,authentication,firestore};};
const email=`sync-${Date.now()}@example.test`,password='TestPass#2026!',A=sdk('celular'),B=sdk('tablet'),other=sdk('outra');
await auth.createUserWithEmailAndPassword(A.authentication,email,password);// As regras só aceitam gravação com e-mail verificado.
await assert.rejects(db.setDoc(db.doc(A.firestore,'users',A.authentication.currentUser.uid,'writing','shard_0'),{schemaVersion:1,writing:{}}));
const verify=async s=>{const r=await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/projects/demo-uaibrain-linguas/accounts:update',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer owner'},body:JSON.stringify({localId:s.authentication.currentUser.uid,emailVerified:true})});assert.ok(r.ok);await s.authentication.currentUser.reload();await s.authentication.currentUser.getIdToken(true);};
await verify(A);await auth.signInWithEmailAndPassword(B.authentication,email,password);await auth.createUserWithEmailAndPassword(other.authentication,'x'+email,password);
const uid=A.authentication.currentUser.uid,strip=({cloudV2,cloudStats,cloudConverged,cloudRevision,...state})=>state;
const phone=(api,device)=>({api,device,meta:null,state:{...store.blank(),ownerUid:uid},async sync(write=true){sync.useSdkForTests(api);const r=write?await sync.push(this.state,{meta:this.meta,device}):await sync.pullAndMerge(this.state,{meta:this.meta});this.state=strip(r);this.meta=r.cloudV2;return r;}});
const lesson=(p,i)=>p.state.sessions.push({id:`${p.device}-${i}`,courseId:'fl-ja-jp',lessonId:'l'+i,correct:9,total:10,xp:30,mode:'lesson',timestamp:Date.now(),details:[{id:`l${i}-q1`,type:'choice',correct:true}]});
const a=phone(A,'aaaaaaaa'),b=phone(B,'bbbbbbbb');
lesson(a,1);let r=await a.sync();assert.ok(r.cloudConverged);
lesson(a,2);for(let i=0;i<15;i++)a.state.reviews=store.recordReview(a.state.reviews,bank.cardKey('fl-ja-jp','p'+i),true);a.state.writing['chr:ja:u6c34']='{"b":2}';a.state.writingUpdatedAt['chr:ja:u6c34']=Date.now();
r=await a.sync();assert.ok(r.cloudStats.delta);assert.equal(r.cloudStats.written,1,'um lote = um documento');
await b.sync(false);assert.equal(b.state.sessions.length,2);assert.deepEqual(b.state.reviews,a.state.reviews);assert.equal(b.state.writing['chr:ja:u6c34'],'{"b":2}');
lesson(b,3);await b.sync();await a.sync(false);assert.equal(a.state.sessions.length,3);
// Conferência semanal real, com getCountFromServer.
a.meta={...a.meta,fullAt:Date.now()-8*864e5};r=await a.sync();assert.ok(r.cloudStats.weeklyCheck);assert.equal(r.cloudStats.fullReconcile,false);
// Outra conta não lê nem apaga.
const col=x=>db.collection(x.firestore,'users',uid,'sync2');await assert.rejects(db.getDocs(col(other)),/permission/i);
const some=(await db.getDocs(col(A))).docs[0].id;await assert.rejects(db.deleteDoc(db.doc(col(other),some)),/permission/i);
// Exclusão: login antigo é recusado sem apagar; login recente apaga dados e conta.
sync.useSdkForTests(A);await assert.rejects(sync.deleteAccount({now:Date.now()+3e5}),/entre de novo/);assert.ok((await db.getDocs(col(A))).size>0);
assert.ok(await sync.deleteAccount()>0);await assert.rejects(auth.signInWithEmailAndPassword(other.authentication,email,password));
const admin=await fetch(`http://127.0.0.1:8080/v1/projects/demo-uaibrain-linguas/databases/(default)/documents/users/${uid}/sync2`,{headers:{Authorization:'Bearer owner'}});assert.equal(((await admin.json()).documents||[]).length,0,'nada restou na nuvem');
console.log('PASS sincronização e exclusão de conta no Emulator real');process.exit(0);
