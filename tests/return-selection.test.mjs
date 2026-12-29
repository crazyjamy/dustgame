import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {depart,collectTrip} from '../web/star-trips.mjs';
const now=Date.UTC(2026,11,14,10);

test('Legacy rewards preserve a resident by UID even for identical stars, with one payout across reload',async()=>{
 const {startAdventure,claimAdventure}=await import('../web/adventures.mjs');
 const s=createState(now);
 const other={...s.dusts[0],uid:s.nextUid++};
 s.dusts.push(other);
 assert.ok(startAdventure(s,1,'bookshelf',now).ok);
 assert.equal(s.selectedUid,other.uid);
 assert.ok(claimAdventure(s,1,now+20000).ok);
 const loaded=restore(JSON.stringify(s),now+20000);
 assert.equal(loaded.selectedUid,other.uid);
 const before=structuredClone(loaded);
 assert.equal(claimAdventure(loaded,1,now+20000).ok,false);
 assert.deepEqual(loaded,before);
});

test('Missing, away or stored selection falls back to the returning star, never pays twice',()=>{
 for(const invalid of ['resident','missing','away','stored']){
  const s=createState(now-120000);
  s.dusts.push({...s.dusts[0],uid:s.nextUid++});
  s.selectedUid=2;
  assert.ok(depart(s,s.dusts[0],4,'dew',()=>0,now-120000));
  if(invalid==='missing')s.selectedUid=999;
  if(invalid==='away')s.adventures.push({uid:s.selectedUid,end:now+1000});
  if(invalid==='stored')s.dusts[1].stored=true;
  assert.ok(collectTrip(s,now,()=>0));
  assert.equal(s.selectedUid,invalid==='resident'?2:1);
  const before=structuredClone(s);
  assert.equal(collectTrip(s,now),false);
  assert.deepEqual(s,before);
 }
});
