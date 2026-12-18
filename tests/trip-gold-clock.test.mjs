import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {depart,collectTrip} from '../web/star-trips.mjs';
import {collectGold,goldProduction} from '../web/economy.mjs';

for(const mode of ['random','chosen','distant','legacy']){
 test(mode+' resumes production at scheduled return and caps combined gold',()=>{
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
  assert.equal(collectGold(s,1,now).amount,90);
  assert.equal(goldProduction(s,s.dusts[0],now+19999).amount,0);
  assert.equal(collectGold(s,1,now+20000).amount,1);
  assert.equal(s.gold,156);
 });
}
test('only time after arrival earns new gold',()=>{
 const s=createState(0);
 assert.ok(depart(s,s.dusts[0],1,'moon',()=>0,0,0));
 assert.ok(collectTrip(s,1800000));
 assert.equal(s.gold,65);
 assert.equal(collectGold(s,1,1800000).amount,89);
 assert.equal(collectGold(s,1,1820000).amount,1);
});
