import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {depart,collectTrip} from '../web/star-trips.mjs';
import {collectGold,goldProduction} from '../web/economy.mjs';

for(const mode of ['random','chosen','distant','legacy']){
 test(mode+' preserves banked gold and incomplete interval across a delayed return',()=>{
  let s=createState(0);
  const original=structuredClone(s.dusts[0]);
  assert.ok(depart(s,s.dusts[0],1,'moon',()=>0.9,45000,mode==='chosen'?0:null));
  const trip=s.starTrips.trip;
  if(mode==='distant')Object.assign(trip,{skyTarget:'orion',duration:120,end:165000,chosen:true});
  if(mode==='legacy'){delete trip.goldPaused;s.dusts[0]=original;}
  const now=3600000;
  s=restore(JSON.stringify(s),now);
  assert.equal(collectGold(s,1,now).ok,false);
  assert.ok(collectTrip(s,now,()=>0.9));
  assert.equal(s.gold,65);
  assert.equal(collectTrip(s,now),false);
  s=restore(JSON.stringify(s),now);
  assert.equal(collectGold(s,1,now).amount,2);
  assert.equal(goldProduction(s,s.dusts[0],now+14999).amount,0);
  assert.equal(collectGold(s,1,now+15000).amount,1);
  assert.equal(s.gold,68);
 });
}
test('immediate departure yields only the expedition reward after half an hour',()=>{
 const s=createState(0);
 assert.ok(depart(s,s.dusts[0],1,'moon',()=>0,0,0));
 assert.ok(collectTrip(s,1800000));
 assert.equal(s.gold,65);
 assert.equal(collectGold(s,1,1800000).ok,false);
 assert.equal(collectGold(s,1,1820000).amount,1);
});
