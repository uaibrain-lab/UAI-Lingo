// Tema: quem abre o app pela primeira vez segue o tema do aparelho; quem já tinha dados salvos sem tema continua no escuro, e a escolha salva nunca muda.
import assert from 'node:assert/strict';
import {blank,sanitizeState} from '../src/store.js';
assert.equal(blank().settings.theme,'auto');
assert.equal(sanitizeState(null).settings.theme,'auto');
assert.equal(sanitizeState({sessions:[],settings:{name:'Ana'}}).settings.theme,'dark');
assert.equal(sanitizeState({sessions:[]}).settings.theme,'dark');
for(const t of ['dark','light','auto'])assert.equal(sanitizeState({sessions:[],settings:{theme:t}}).settings.theme,t);
assert.equal(sanitizeState(JSON.parse(JSON.stringify(blank()))).settings.theme,'auto');
console.log('theme default ok');
