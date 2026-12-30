import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {openSpeakingChallenges,getOpenChallenge,openChallengeKey,cleanOpenChecks,validateOpenChallenges} from '../src/speaking-challenges.js';
import {conversations} from '../src/conversation-practice.js';
import {oralObservations,oralComparison} from '../src/oral-rehearsal.js';
import {blank,sanitizeState} from '../src/store.js';
assert.equal(openSpeakingChallenges.length,64);
assert.equal(validateOpenChallenges(),true);
assert.equal(openSpeakingChallenges.reduce((sum,c)=>sum+c.prompts.length,0),128);
assert.deepEqual(Object.fromEntries(['A1','A2','B1','B2','C1','C2'].map(l=>[l,openSpeakingChallenges.filter(c=>c.level===l).length])),{A1:10,A2:14,B1:10,B2:10,C1:10,C2:10});
for(const c of openSpeakingChallenges){
 assert.equal(getOpenChallenge(c.scenarioId),c);
 const original=conversations.find(x=>x.id===c.scenarioId);assert.equal(c.level,original.level);
 for(const [i,p] of c.prompts.entries()){
  assert.ok(p.prompt.length>50&&p.task.length>20);
  assert.ok(!original.turns.some(t=>t.line===p.prompt||t.example===p.prompt));
  assert.equal(p.checks.length,3);
  assert.ok(oralObservations(c.level,p.prompt).words>4);
  assert.match(openChallengeKey('en-pt-a1',c.scenarioId,i,'answer'),/^speaking:open:/);
 }
}
assert.equal(getOpenChallenge('missing'),null);
assert.throws(()=>openChallengeKey('en-pt-a1','../../x',1,'answer'));
assert.throws(()=>openChallengeKey('en-pt-a1','greet-a1',2,'answer'));
assert.throws(()=>openChallengeKey('en-pt-a1','greet-a1',0,'evil'));
assert.deepEqual(cleanOpenChecks('invalid'),[false,false,false]);
assert.deepEqual(cleanOpenChecks('[true,1,"true"]'),[true,false,false]);
const state=blank(),c=openSpeakingChallenges[0];
const key=openChallengeKey('en-pt-a1',c.scenarioId,0,'answer'),retryKey=openChallengeKey('en-pt-a1',c.scenarioId,0,'retry'),checksKey=openChallengeKey('en-pt-a1',c.scenarioId,0,'checks');
state.writing[key]='I like painting and I would like to invite you.';
state.writing[retryKey]='I enjoy painting. Would you like to join me this weekend?';
state.writing[checksKey]='[true,false,true]';
const restored=sanitizeState(JSON.parse(JSON.stringify(state)));
assert.equal(restored.writing[key],state.writing[key]);
assert.equal(restored.writing[retryKey],state.writing[retryKey]);
assert.deepEqual(cleanOpenChecks(restored.writing[checksKey]),[true,false,true]);
const comparison=oralComparison(restored.writing[key],restored.writing[retryKey]);assert.equal(comparison.changed,true);
assert.ok(!('speaking:en-pt-a1:greet-a1' in restored.writing));
const sw=readFileSync(new URL('../sw.js',import.meta.url),'utf8');assert.match(sw,/speaking-challenges\.js/);assert.match(sw,/v676-natural/);assert.doesNotMatch(sw,/clients\.claim\(|addEventListener\('install'[^\n]*skipWaiting\(/);
const app=readFileSync(new URL('../src/app.js',import.meta.url),'utf8');for(const action of ['challenge-open','challenge-save','challenge-save-retry','challenge-check','challenge-mic','challenge-record','challenge-hear','challenge-next'])assert.ok(app.includes(`'${action}'`),action);
console.log('PASS open speaking: 128 original open prompts, 6 CEFR levels, source distinction, local state/backup, sanitization, voice and offline pre-cache.');
