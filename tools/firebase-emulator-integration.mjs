// Opt-in REAL Firestore/Auth Emulator REST tests. Not a mock and never uses production endpoints.
// Start separately: firebase emulators:start --project demo-uaibrain-linguas --only auth,firestore
// Execute: node tools/firebase-emulator-integration.mjs --run
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
if(!process.argv.includes('--run')){
 console.log('Não iniciado: execute com --run APENAS após subir os Emulators em 127.0.0.1:9099/8080.');
 process.exit(0);
}
const authBase='http://127.0.0.1:9099';
const dbBase='http://127.0.0.1:8080/v1/projects/demo-uaibrain-linguas/databases/(default)/documents';
async function request(url,{method='GET',token,body}={}){
 const response=await fetch(url,{method,headers:{...(token?{Authorization:`Bearer ${token}`}:{}),...(body?{'Content-Type':'application/json'}:{})},body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(7000)});
 let value;try{value=await response.json();}catch{value=null;}
 return {status:response.status,body:value};
}
const data={
 schemaVersion:{integerValue:'1'},sessions:{arrayValue:{values:[]}},
 reviews:{mapValue:{fields:{}}},mastery:{mapValue:{fields:{}}},
 waivers:{arrayValue:{values:[]}},videoWatched:{mapValue:{fields:{}}},
 courseOnboarding:{mapValue:{fields:{}}},updatedAt:{integerValue:'1771000000000'}
};
const writing={schemaVersion:{integerValue:'1'},writing:{mapValue:{fields:{}}}};
const sessions={schemaVersion:{integerValue:'1'},sessions:{arrayValue:{values:[]}}};
async function user(label,{verified=true}={}){
 const email=`f55-${label}-${randomUUID().slice(0,8)}@example.test`;
 const result=await request(`${authBase}/identitytoolkit.googleapis.com/v1/accounts:signUp?key=fake-key`,{method:'POST',body:{email,password:'TestPass#2026!',returnSecureToken:true}});
 assert.equal(result.status,200,`Auth Emulator signup ${label}: ${JSON.stringify(result.body)}`);
 assert(result.body?.idToken && result.body?.localId);
 if(!verified)return {token:result.body.idToken,uid:result.body.localId};
 // As regras só aceitam gravação com e-mail verificado: marca no emulador e entra de novo para renovar o token.
 const update=await request(`${authBase}/identitytoolkit.googleapis.com/v1/projects/demo-uaibrain-linguas/accounts:update`,{method:'POST',token:'owner',body:{localId:result.body.localId,emailVerified:true}});
 assert.equal(update.status,200,`Auth Emulator verify ${label}: ${JSON.stringify(update.body)}`);
 const signed=await request(`${authBase}/identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=fake-key`,{method:'POST',body:{email,password:'TestPass#2026!',returnSecureToken:true}});
 assert.equal(signed.status,200);
 return {token:signed.body.idToken,uid:result.body.localId};
}
async function expect(label,expected,url,opt){
 const r=await request(url,opt);
 assert.equal(r.status,expected,`${label} expected HTTP ${expected}, got ${r.status}: ${JSON.stringify(r.body)}`);
 console.log(`PASS ${label}: HTTP ${r.status}`);
 return r;
}
try{
 await request(`${authBase}/`);await request(`${dbBase}/`);
 const A=await user('a'),B=await user('b');
 const main=`${dbBase}/users/${A.uid}/progress/main`;
 const mainB=`${dbBase}/users/${B.uid}/progress/main`;
 const notes=`${dbBase}/users/${A.uid}/writing/shard_0`;
 const sess=`${dbBase}/users/${A.uid}/sessions/shard_1`;
 const C=await user('sem-verificacao',{verified:false});
 await expect('conta sem e-mail verificado não grava',403,`${dbBase}/users/${C.uid}/progress/main`,{method:'PATCH',token:C.token,body:{fields:data}});
 await expect('A grava progresso próprio',200,main,{method:'PATCH',token:A.token,body:{fields:data}});
 await expect('A lê progresso próprio',200,main,{token:A.token});
 await expect('B grava progresso próprio',200,mainB,{method:'PATCH',token:B.token,body:{fields:data}});
 await expect('B não lê A',403,main,{token:B.token});
 await expect('B não altera A',403,main,{method:'PATCH',token:B.token,body:{fields:data}});
 await expect('B não apaga progresso de A',403,main,{method:'DELETE',token:B.token});
 await expect('Dono apaga o próprio progresso',200,main,{method:'DELETE',token:A.token});
 await expect('A não cria segundo documento de progresso',403,`${dbBase}/users/${A.uid}/progress/hidden`,{method:'PATCH',token:A.token,body:{fields:data}});
 await expect('Sem autenticação não lê A',403,main);
 await expect('Schema inválido bloqueado',403,main,{method:'PATCH',token:A.token,body:{fields:{...data,schemaVersion:{integerValue:'2'}}}});
 await expect('Campo extra bloqueado',403,main,{method:'PATCH',token:A.token,body:{fields:{...data,secret:{stringValue:'bad'}}}});
 await expect('timestamp negativo bloqueado',403,main,{method:'PATCH',token:A.token,body:{fields:{...data,updatedAt:{integerValue:'-1'}}}});
 await expect('reviews inválido bloqueado',403,main,{method:'PATCH',token:A.token,body:{fields:{...data,reviews:{arrayValue:{values:[]}}}}});
 await expect('waivers inválido bloqueado',403,main,{method:'PATCH',token:A.token,body:{fields:{...data,waivers:{mapValue:{fields:{}}}}}});
 await expect('mastery inválido bloqueado',403,main,{method:'PATCH',token:A.token,body:{fields:{...data,mastery:{stringValue:'bad'}}}});
 const manyReviews={mapValue:{fields:Object.fromEntries(Array.from({length:3001},(_,i)=>[`q${i}`,{integerValue:'1'}]))}};
 await expect('3001 revisões bloqueadas',403,main,{method:'PATCH',token:A.token,body:{fields:{...data,reviews:manyReviews}}});
 await expect('A grava notas em shard permitido',200,notes,{method:'PATCH',token:A.token,body:{fields:writing}});
 await expect('A grava sessões em shard permitido',200,sess,{method:'PATCH',token:A.token,body:{fields:sessions}});
 await expect('B não lê anotações de A',403,notes,{token:B.token});
 await expect('B não altera anotações de A',403,notes,{method:'PATCH',token:B.token,body:{fields:writing}});
 await expect('Sem autenticação não lê anotações',403,notes);
 await expect('campo de notas não previsto',403,notes,{method:'PATCH',token:A.token,body:{fields:{...writing,extras:{stringValue:'no'}}}});
 await expect('Schema de notas inválido',403,notes,{method:'PATCH',token:A.token,body:{fields:{...writing,schemaVersion:{integerValue:'2'}}}});
 await expect('B não lê sessões de A',403,sess,{token:B.token});
 await expect('B não altera sessões de A',403,sess,{method:'PATCH',token:B.token,body:{fields:sessions}});
 await expect('Sem autenticação não lê sessões',403,sess);
 await expect('tipo errado em sessões',403,sess,{method:'PATCH',token:A.token,body:{fields:{...sessions,sessions:{mapValue:{fields:{}}}}}});
 await expect('campo extra em sessões',403,sess,{method:'PATCH',token:A.token,body:{fields:{...sessions,unsafe:{stringValue:'x'}}}});
 await expect('A não grava shard arbitrário',403,`${dbBase}/users/${A.uid}/writing/shard_8`,{method:'PATCH',token:A.token,body:{fields:writing}});
 await expect('Dono apaga shard de notas',200,notes,{method:'DELETE',token:A.token});
 await expect('Dono apaga shard de sessões',200,sess,{method:'DELETE',token:A.token});
 // Protocolo v2 (users/{uid}/sync2). Escritas usam documents:commit com REQUEST_TIME, como o SDK com serverTimestamp(),
 // para que cada negativo falhe pela regra testada e não por um rev inválido.
 const project='projects/demo-uaibrain-linguas/databases/(default)/documents';
 const chunk=(kind,items={},extra={},version='2')=>({schemaVersion:{integerValue:version},kind:{stringValue:kind},items:{mapValue:{fields:items}},...extra});
 const v2=id=>`${dbBase}/users/${A.uid}/sync2/${id}`;
 const commit=(token,uid,id,fields,expected,label)=>expect(label,expected,`${dbBase}:commit`,{method:'POST',token,body:{writes:[{update:{name:`${project}/users/${uid}/sync2/${id}`,fields},updateTransforms:[{fieldPath:'rev',setToServerValue:'REQUEST_TIME'}]}]}});
 await commit(A.token,A.uid,'rev_001',chunk('rev',{k:{mapValue:{fields:{last:{integerValue:'1'}}}}}),200,'A grava bloco v2 válido (controle positivo)');
 await expect('A lê o próprio bloco v2',200,v2('rev_001'),{token:A.token});
 await expect('A lê a própria coleção sync2 (consulta por rev)',200,`${dbBase}/users/${A.uid}/sync2`,{token:A.token});
 await expect('B não lê bloco v2 de A',403,v2('rev_001'),{token:B.token});
 await expect('Sem autenticação não lê bloco v2',403,v2('rev_001'));
 await commit(B.token,A.uid,'rev_002',chunk('rev'),403,'B não grava bloco v2 de A');
 await commit(A.token,A.uid,'qualquer',chunk('rev'),403,'ID de bloco fora do padrão');
 await commit(A.token,A.uid,'ses_020500_9',chunk('ses'),403,'sub-bloco de sessão inexistente (_9)');
 await commit(A.token,A.uid,'rev_003',chunk('ses'),403,'kind diferente do ID');
 await commit(A.token,A.uid,'rev_004',chunk('rev',{},{extra:{stringValue:'x'}}),403,'campo extra em bloco v2');
 await commit(A.token,A.uid,'rev_005',chunk('rev',{},{},'1'),403,'schemaVersion 1 em bloco v2');
 await commit(A.token,A.uid,'wri_01',chunk('wri',Object.fromEntries(Array.from({length:101},(_,i)=>[`k${i}`,{mapValue:{fields:{}}}]))),403,'101 anotações no mesmo bloco bloqueadas');
 await commit(A.token,A.uid,'wri_02',chunk('wri',Object.fromEntries(Array.from({length:100},(_,i)=>[`k${i}`,{mapValue:{fields:{}}}]))),200,'100 anotações cabem no bloco');
 await expect('rev manual (não request.time) bloqueado',403,v2('rev_006'),{method:'PATCH',token:A.token,body:{fields:{...chunk('rev'),rev:{timestampValue:'2026-12-16T12:00:00Z'}}}});
 await expect('B não apaga bloco v2 de A',403,v2('rev_001'),{method:'DELETE',token:B.token});
 // Limites de quantidade de blocos que uma conta pode criar (abuso de cota).
 await commit(A.token,A.uid,'ses_020810_0',chunk('ses'),200,'bloco de sessões no início da quinzena');
 await commit(A.token,A.uid,'ses_020500_1',chunk('ses'),200,'bloco de sessões de um dia antes das quinzenas');
 await commit(A.token,A.uid,'ses_000000_0',chunk('ses'),200,'bloco de sessões sem data (dia 0)');
 await commit(A.token,A.uid,'ses_020811_0',chunk('ses'),403,'dia que não é início de quinzena');
 await commit(A.token,A.uid,'ses_019000_0',chunk('ses'),403,'dia anterior a 2024');
 await commit(A.token,A.uid,'ses_090810_0',chunk('ses'),403,'quinzena no futuro');
 await commit(A.token,A.uid,'rev_127',chunk('rev'),200,'último bloco de revisões');
 await commit(A.token,A.uid,'rev_128',chunk('rev'),403,'bloco de revisões além dos 128');
 await commit(A.token,A.uid,'wri_63',chunk('wri'),200,'último bloco de anotações');
 await commit(A.token,A.uid,'wri_64',chunk('wri'),403,'bloco de anotações além dos 64');
 await commit(A.token,A.uid,'mst_16',chunk('mst'),403,'bloco de domínio além dos 16');
 await commit(A.token,A.uid,'day_abcdefgh',chunk('day',{'rev|k':{mapValue:{fields:{last:{integerValue:'1'}}}}}),200,'A grava o arquivo de mudanças do aparelho');
 await commit(A.token,A.uid,'day_ABC',chunk('day'),403,'arquivo de mudanças com ID inválido');
 await commit(B.token,A.uid,'day_abcdefgh',chunk('day'),403,'B não grava o arquivo de mudanças de A');
 await expect('Dono apaga bloco v2',200,v2('rev_001'),{method:'DELETE',token:A.token});
 console.log('PASS integração real Auth+Firestore Emulators — 31 verificações v1 + 30 verificações v2');
}catch(e){
 console.error('FAIL integração Auth/Firestore:',e?.message||e);
 console.error('Verifique emulators:start --project demo-uaibrain-linguas --only auth,firestore, Java 21 e portas 9099/8080. Não usar Firebase real.');
 process.exitCode=1;
}
