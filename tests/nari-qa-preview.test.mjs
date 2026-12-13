import test from 'node:test';
import assert from 'node:assert/strict';
import {makeFixture,summarizeFixture} from '../web/qa-nari-fixture.mjs';
import {nextGoal} from '../web/progression.mjs';
import {readFileSync} from 'node:fs';
test('preview QA fixture covers 49/50 empty, pending, storage and away without a normal save',()=>{
 const now=Date.now();
 for(const n of [1,49,50]){
  const s=makeFixture(n,'empty',now),summary=summarizeFixture(s);
  assert.equal(summary.completed,n);assert.equal(summary.departed,n);assert.equal(summary.owned.length,0);assert.equal(summary.remaining.length,50-n);
  assert.equal(nextGoal(s,now).action,n===50?'recall':'birth');
  assert.equal(nextGoal(makeFixture(n,'stored',now),now).action,'storage');
  assert.equal(nextGoal(makeFixture(n,'away',now),now).action,'adventure');
 }
 const pending=makeFixture(49,'pending',now);assert.equal(nextGoal(pending,now).cta,'탄생 기다리기');
 assert.equal(pending.pending.id,'rainbow');assert.equal(pending.pending.end,now+120000);
 const page=readFileSync(new URL('../web/qa-nari.html',import.meta.url),'utf8');
 assert.match(page,/isPracticeHost\(location.hostname\)/);assert.match(page,/sessionStorage.setItem\(key/);assert.doesNotMatch(page,/localStorage/);
});
