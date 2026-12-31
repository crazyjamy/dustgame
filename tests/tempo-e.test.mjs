import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as E from '../web/dust-engine.mjs';
import * as C from '../web/economy.mjs';
import {convertSky} from '../web/one-sky.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {tempo} from '../web/star-tempo.mjs';
import {defaultPreferences} from '../web/player-settings.mjs';
import {encodeSave,decodeSave,snapshotChanged} from '../web/save-files.mjs';
const t=1798500000000, fresh=()=>convertSky(E.createTempoState(t));
const copy=(s,at=t)=>E.restore(JSON.stringify(s),at);
const rows=readFileSync(new URL('./fixtures/tempo.csv',import.meta.url),'utf8').trim().split(/\r?\n/).slice(1).map(l=>l.split(','));
const choose=id=>()=> (DUSTS.findIndex(d=>d.id===id)+.1)/DUSTS.length;
test('E source table by ID and first 50 free outcomes through first story',()=>{
 assert.equal(rows.length,50);
 assert.deepEqual(rows.map(r=>r[0]).sort(),DUSTS.map(d=>d.id).sort());
 for(const [id,,,first,repeat,cycle,,gold,,previous] of rows){
  assert.deepEqual(tempo[id],{first:+first,repeat:+repeat,cycle:+cycle,gold:+gold,previous:+previous});
  let s=fresh();
  assert.equal(s.gold,60);assert.equal(s.sparkles,6);
  E.mix(s,{},t,choose(id));
  assert.equal(s.pending.end,t+5000);
  assert.equal(s.pending.id,id);
  assert(!E.mix(s,{},t).ok);
  s=copy(s,t+4999);
  assert.equal(E.finishMix(s,t+4999),null);
  let d=E.finishMix(s,t+5000).dust;
  assert.equal(E.finishMix(s,t+5000),null);
  if(id!=='crumb'){
   assert(E.storeDust(s,d.uid,t+5000).ok);
   assert(E.mix(s,E.getDust('crumb'),t+5000).ok);
   assert.equal(s.pending.end,t+15000);
   s=copy(s,t+14999);
   assert(!E.finishMix(s,t+14999));
   d=E.finishMix(s,t+15001).dust;
  }
  assert(s.tempo.pairUsed);
  assert(E.mergeDust(s,1,d.uid,t+15002).ok);
  assert(E.readStory(s,1,0).ok);
  assert(E.mix(s,{},t+15003,choose(id)).ok);
  assert.equal(s.pending.end,t+15003+Number(repeat));
  assert(E.finishMix(copy(s),s.pending.end));
 }
});
test('E ordinary first and repeat, pending survives blocked arrival, no reroll or second debit',()=>{
 for(const {id} of DUSTS){
  let s=fresh();s.tempo.freeUsed=true;
  const start=JSON.stringify(s.materials);
  E.mix(s,{},t,choose(id));
  const end=t+tempo[id][id==='crumb'?'repeat':'first'];
  assert.equal(s.pending.end,end);
  assert(!E.finishMix(copy(s),end-1));
  assert.equal(E.finishMix(s,end).dust.id,id);
  assert.equal(JSON.stringify(s.materials),start);
 }
 let s=fresh();
 assert(!E.mix(s,{rarity:'legend'},t).ok);
 assert(!s.tempo.freeUsed);
 E.mix(s,E.getDust('crumb'),t);
 const paid=structuredClone(s.materials);
 while(s.dusts.length<22)s.dusts.push({...structuredClone(s.dusts[0]),uid:s.nextUid++,stored:s.dusts.length>=2});
 s=copy(s,t+10000);assert(!E.finishMix(s,t+10000));assert(s.pending);
 s.dusts.pop();
 assert(E.finishMix(s,t+10001).dust.stored);
 assert.deepEqual(s.materials,paid);
 assert(!E.finishMix(s,t+10001));
});
test('E production at 50 × 6 ranks, cap, lots, carry and duplicate claims',()=>{
 for(const {id} of DUSTS)for(let xp=0;xp<=10;xp+=2)for(const bonus of [false,true]){
  let s=fresh(),d=s.dusts[0];d.id=id;d.xp=xp;
  if(bonus){
   s.roomLevel=100;s.ownedFurniture=['lamp','hourglass','cushion'];s.decorations=[...s.ownedFurniture];
   s.furnitureLevels={lamp:10,hourglass:10,cushion:10};
  }
  C.startClock(s,d,t);
  const interval=C.goldInterval(s,d),now=t+86400000;
  if(!bonus&&!xp)assert.equal(C.goldAmount(s,d),tempo[id].gold);
  assert(!C.goldReady(s,d,t+interval-1));assert(C.goldReady(s,d,t+interval));
  C.lockProduction(s,d,now);
  assert.equal(d.pricedCycles,Math.max(1,Math.floor(1800000/interval)));
  const total=d.pricedUnits;
  if(bonus)s.decorations=s.decorations.filter(x=>x==='lamp');
  s=copy(s,now);
  assert.equal(C.collectGold(s,1,now).amount,Math.floor(total/100));
  assert.equal(s.dusts[0].carry,total%100);
  s=copy(s,now);
  for(const time of [now,now-86400000,now+interval-1])assert(!C.collectGold(s,1,time).ok);
  assert.equal(s.gold,60+Math.floor(total/100));
 }
});
test('E reject corrupt locks, pending times, cross-version files and stale snapshots',()=>{
 const s=fresh();E.mix(s,{},t,choose('aurora'));
 const d=E.finishMix(s,t+5000).dust;
 C.lockProduction(s,d,t+86400000);
 assert.equal(d.pricedUnits,17600);
 const raw=JSON.stringify(s);
 for(const change of [x=>x.pricedUnits++,x=>x.goldBanked++,x=>x.lots[0].xp=10,x=>x.carry=100,x=>x.goldRemaining=0,x=>x.lots=[],x=>x.lots[0].room=2]){
  const bad=JSON.parse(raw);change(bad.dusts[1]);assert.throws(()=>copy(bad));
 }
 const prefs=defaultPreferences();
 for(const state of [s,E.createState(t)]){
  const file=encodeSave(state,prefs,t),obj=JSON.parse(file);
  assert.equal(obj.schemaVersion,state.tempo?4:3);assert(decodeSave(file,t));
  obj.schemaVersion=state.tempo?3:4;assert.throws(()=>decodeSave(JSON.stringify(obj),t));
 }
 C.collectGold(s,d.uid,t+86400000);
 assert(snapshotChanged(JSON.stringify(s),raw));
 E.mix(s,{},t);s.pending.end++;assert.throws(()=>copy(s));
});

import {depart,collectTrip,workshop,departSeoul} from '../web/star-trips.mjs';
import {giveStarGift,reserveWarning} from '../web/star-gifts.mjs';
import {completeObservation,completeCompanionFarewell,inviteStar} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {seoulSkyOptions,seoulObservationEvents} from '../web/constellation.mjs';
import {editions} from '../web/monthly-sky.mjs';
test('E random and chosen trips, rotation, one-time gift and three blueprints without purchases',()=>{
 let s=fresh(),time=t;
 const id=DUSTS.find(d=>d.essence==='dew'&&d.id!=='crumb').id;
 E.mix(s,{},time,choose(id));time+=5000;
 const second=E.finishMix(s,time).dust;second.xp=8;
 E.storeDust(s,second.uid,time);assert(E.swapStoredDust(s,second.uid,1,time).ok);
 for(const target of [null,0,0,0,1,1,1,2,2,2]){
  let d=s.dusts.find(x=>x.uid===second.uid);
  assert(depart(s,d,5,'dew',()=>0,time,target));
  const end=s.starTrips.trip.end;
  assert(!C.collectGold(s,d.uid,end-1).ok);
  assert(!collectTrip(s,end-1));
  s=copy(s,end);
  collectTrip(s,end,()=>0);
  assert(!collectTrip(s,end));time=end;
  if(target===null){
   assert(reserveWarning(s,0,1));
   assert(giveStarGift(s,d.uid,0,time).ok);
   assert(!giveStarGift(s,d.uid,0,time).ok);
  }
 }
 for(const i of [0,1,2]){
  assert(workshop(s,'craft',i));
  assert(!workshop(s,'craft',i));
 }
 assert.deepEqual(copy(s,time).starTrips.stock,[0,0,0]);
});
test('E Seoul calendar expedition records once after reload',()=>{
 const day='2027-12-25',at=Date.parse(day+'T12:00Z'),s=fresh();
 const option=seoulSkyOptions(day).find(x=>x.name==='화로자리');
 assert(departSeoul(s,s.dusts[0],1,'',editions.find(x=>x.name===option.name).id,day,option.hour,()=>0,at));
 const end=s.starTrips.trip.end,a=copy(s,end);
 collectTrip(a,end,()=>0);
 const restored=copy(a,end);
 assert.equal(seoulObservationEvents(restored).length,1);
 assert(!collectTrip(restored,end));
});
test('E rollback through storage and locked production cannot backdate a paid cycle',()=>{
 const s=fresh(),d=s.dusts[0];
 assert(C.collectGold(s,1,t+60000).ok);
 C.lockProduction(s,d,t);
 E.storeDust(s,1,t);E.takeOutDust(s,1,t);
 assert(!C.collectGold(s,1,t+60000).ok);
 assert(C.collectGold(s,1,t+120000).ok);
});
test('E Lv100 final observation and farewell preserve memories, one settlement and identity',()=>{
 let s=fresh();s.roomLevel=100;
 const d=s.dusts[0];d.xp=10;d.readStories=[0,1,2,3,4];
 const now=t+86400000,records=readableRecords(s,d),expected=C.goldProduction(s,d,now).amount;
 assert(completeObservation(s,1,records,now));assert(!completeObservation(s,1,records,now));
 assert(completeCompanionFarewell(s,1,records,now));assert(!completeCompanionFarewell(s,1,records,now));
 s=copy(s,now);
 assert.equal(s.gold,60+expected);
 assert(inviteStar(s,1,now+86400000).ok);assert(!inviteStar(s,1,now+86400000).ok);
 s=copy(s,now+86400000);
 assert.equal(s.dusts[0].uid,1);
 assert.deepEqual(s.dusts[0].readStories,[0,1,2,3,4]);
 assert(!C.collectGold(s,1,now+86400000).ok);
});
test('E Moa combines paid cycles only once, with carry after restore',()=>{
 let s=fresh();s.fairyOwned=true;
 const now=t+30*60000;
 assert.equal(C.collectAllGold(s,now).amount,112);
 s=copy(s,now);assert(!C.collectAllGold(s,now).ok);
 assert.equal(C.collectGold(s,1,now+60000).amount,3);
 assert.equal(s.gold,175);
});
