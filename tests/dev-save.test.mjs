import test from 'node:test';
import assert from 'node:assert/strict';
import {upgradeDevSave,unifyDevStorage} from '../web/dev-save.mjs';
import {createState,createTempoState,mix,finishMix,restore,storeDust,takeOutDust} from '../web/dust-engine.mjs';
import {collectGold,goldProduction,goldInterval} from '../web/economy.mjs';
import {depart} from '../web/star-trips.mjs';
import {canPlanLong,tripDuration} from '../web/trip-duration.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {PREFS_KEY} from '../web/player-settings.mjs';

const now=1798500000000,key='playground:tiny-dust-club-v1';
const store=entries=>{
 const map=new Map(entries);
 return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
};
test('unified dev keeps the normal game, archives both originals and settles only once',()=>{
 const normal=createState(now),other=createTempoState(now);
 normal.gold=487;other.gold=711;
 const a=JSON.stringify(normal),b=JSON.stringify(other);
 const storage=store([[key,a],[key+':E',b]]);
 unifyDevStorage(storage,key,now+30000);
 const raw=storage.getItem(key);
 unifyDevStorage(storage,key,now+80000);
 assert.equal(storage.getItem(key),raw);
 assert.equal(storage.getItem(key+':before-unify'),a);
 assert.equal(storage.getItem(key+':E'),b);
 const s=restore(raw,now+30000);
 assert.equal(s.gold,487);
 assert.equal(s.dusts[0].goldRemaining,30000);
 assert.equal(collectGold(s,1,now+30000).amount,1);
 const reload=restore(JSON.stringify(s),now+30001);
 assert.equal(collectGold(reload,1,now+59999).ok,false);
 assert.equal(collectGold(reload,1,now+60000).amount,3);
 assert.equal(reload.gold,491);
});
test('only E present resumes the same save and settings, and an empty browser stays empty',()=>{
 const storage=store([]);
 unifyDevStorage(storage,key,now);
 assert.equal(storage.getItem(key),null);
 const s=createTempoState(now);s.gold=200;
 mix(s,{},now,()=>0);
 storage.setItem(key+':E',JSON.stringify(s));storage.setItem(PREFS_KEY+':E','settings');
 unifyDevStorage(storage,key,now+1000);
 const next=restore(storage.getItem(key),now+1000);
 assert.equal(next.gold,200);assert.deepEqual(next.pending,s.pending);
 assert.equal(storage.getItem(PREFS_KEY),'settings');
});
test('failed backups and invalid primary saves cannot be replaced by a fallback',()=>{
 const raw=JSON.stringify(createState(now));
 const storage=store([[key,raw]]);
 storage.setItem=()=>{throw Error('quota')};
 assert.throws(()=>unifyDevStorage(storage,key,now),/quota/);
 assert.equal(storage.getItem(key),raw);
 const broken=store([[key,'broken'],[key+':E',JSON.stringify(createTempoState(now))]]);
 assert.throws(()=>unifyDevStorage(broken,key,now));
 assert.equal(broken.getItem(key),'broken');
});
test('all species retain old unclaimed gold and fractional progress, then use new prices',()=>{
 for(const {id} of DUSTS){
  const s=createState(now),d=s.dusts[0];d.id=id;
  const interval=goldInterval(s,d);
  d.goldRemaining=interval;d.goldAt=now+interval;d.pricedUnits=37;
  const at=now+interval*1.5;
  const old=goldProduction(s,d,at);
  const next=upgradeDevSave(s,at),star=next.dusts[0];
  assert.equal(star.goldRemaining,goldInterval(next,star)/2);
  assert.equal(star.carry,37);
  assert.equal(collectGold(next,star.uid,at).amount,old.amount);
  assert.equal(collectGold(next,star.uid,at).ok,false);
 }
});
test('pending births finish once on their original deadline, stored stars stay paused',()=>{
 const s=createState(now);
 mix(s,{},now,()=>0);
 const next=upgradeDevSave(s,now+500);
 assert.equal(finishMix(next,now+1399),null);
 assert.ok(finishMix(next,now+1400));
 assert.equal(finishMix(next,now+1401),null);
 const old=createState(now);
 mix(old,{},now,()=>0);finishMix(old,now+1400);
 assert.ok(storeDust(old,1,now+30000).ok);
 const moved=upgradeDevSave(old,now+90000);
 assert.equal(collectGold(moved,1,now+90000).ok,false);
 assert.ok(takeOutDust(moved,1,now+95000).ok);
 assert.equal(collectGold(moved,1,now+95000).amount,1);
});
test('existing flight retains its deadline and returning players unlock the new routes',()=>{
 const s=createState(now);
 s.adventureCount=1;
 assert.ok(depart(s,s.dusts[0],5,'moon',()=>0,now,2));
 const next=upgradeDevSave(s,now+30000);
 assert.equal(next.starTrips.trip.end,now+90000);
 assert.equal(tripDuration(next,2),70);
 assert.ok(canPlanLong(next));
});

test('a previous balance cannot be attached to an ordinary new game',()=>{
 const s=createTempoState(now);
 s.dusts[0].previousGold=500;
 assert.throws(()=>restore(JSON.stringify(s),now),/prior production/);
});
