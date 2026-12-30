import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {resolveFirebaseEmulators} from '../src/firebase-emulator-mode.js';
const emu={enabled:true};
const localhost={hostname:'localhost',protocol:'http:'};
assert.equal(resolveFirebaseEmulators(null,localhost),null);
assert.equal(resolveFirebaseEmulators({enabled:false},localhost),null);
assert.deepEqual(resolveFirebaseEmulators(emu,localhost),{authUrl:'http://127.0.0.1:9099',firestoreHost:'127.0.0.1',firestorePort:8080});
assert.deepEqual(resolveFirebaseEmulators(emu,{hostname:'127.0.0.1',protocol:'http:'}).firestorePort,8080);
for(const place of [{hostname:'uaibrain-linguas.web.app',protocol:'https:'},{hostname:'localhost',protocol:'https:'},{hostname:'example.com',protocol:'http:'}])
 assert.throws(()=>resolveFirebaseEmulators(emu,place),/apenas via HTTP em localhost/);
for(const port of [0,80,65536,'9099',-1,NaN])assert.throws(()=>resolveFirebaseEmulators({...emu,authPort:port},localhost),/Porta/);
assert.equal(resolveFirebaseEmulators({...emu,firestorePort:8181},localhost).firestorePort,8181);
const sync=readFileSync(new URL('../src/firebase-sync.js',import.meta.url),'utf8');
assert.match(sync,/connectAuthEmulator/);assert.match(sync,/Emulator requer um projectId demo/);assert.match(sync,/connectFirestoreEmulator/);
const config=readFileSync(new URL('../firebase-config.js',import.meta.url),'utf8');
// Configuração pública do projeto falefacil; nada secreto e o emulador desligado.
assert.match(config,/projectId: "falefacil"/);assert.doesNotMatch(config,/private_key|client_secret|BEGIN PRIVATE|serviceAccount/i);assert.match(config,/FIREBASE_EMULATORS = null/);
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');
assert.match(sw,/firebase-emulator-mode\.js/);assert.match(sw,/v676-natural/);
console.log('PASS modo Emulator: opt-in obrigatório, localhost HTTP, portas válidas e cache offline; produção bloqueada');
