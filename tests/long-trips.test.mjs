import test from 'node:test';
import assert from 'node:assert/strict';
import {createTempoState,createState,restore,level} from '../web/dust-engine.mjs';
import {convertSky} from '../web/one-sky.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {startClock,goldProduction,collectGold} from '../web/economy.mjs';
import {depart,collectTrip} from '../web/star-trips.mjs';
import {tripDuration} from '../web/trip-duration.mjs';

const t=Date.parse('2026-12-31T23:45:00+09:00'),roll=()=>0;
const reload=(s,at)=>restore(JSON.stringify(s),at);
function sample(def,room=10){
 const s=convertSky(createTempoState(t));
 s.roomLevel=room;
 s.adventureCount=1;
 const d=s.dusts[0];d.id=def.id;d.xp=8;startClock(s,d,t);
 return s;
}
const send=(s,i,m)=>depart(s,s.dusts[0],level(s.dusts[0].xp),DUSTS.find(x=>x.id===s.dusts[0].id).essence,roll,t,i,m);

test('long departures require a completed first trip, E, a valid time and an eligible chosen destination',()=>{
 const s=sample(DUSTS.find(d=>d.essence!=='dew'));
 for(const m of [-1,1,15,180,600,NaN])assert(!send(s,0,m));
 assert(!send(s,null,30));assert(!send(s,1,30));
 s.adventureCount=0;assert(!send(s,0,30));assert(send(s,0,0));
 assert.equal(s.starTrips.trip.duration,20);
 const classic=convertSky(createState(t));classic.adventureCount=1;
 assert(!send(classic,0,120));
});

test('each duration and wind level preserves a single claim and the material count in history',()=>{
 for(const [m,n] of [[30,2],[120,3],[480,4]])for(let wind=0;wind<=10;wind++)for(let i=0;i<3;i++){
  const s=sample(DUSTS.find(d=>d.essence==='dew'),100);
  if(wind){s.ownedFurniture=['windchime'];s.decorations=['windchime'];s.furnitureLevels.windchime=wind}
  assert(send(s,i,m));assert(!send(s,i,m));
  const end=t+m*60000;
  assert.equal(s.starTrips.trip.arrival,t+Math.round(tripDuration(s,i)*1000));
  assert.equal(s.starTrips.trip.end,end);
  const a=reload(s,end-1);
  assert(!collectTrip(a,end-1,roll));assert(!collectGold(a,1,end-1).ok);
  assert(collectTrip(a,end,roll));
  const b=reload(a,end);
  assert(!collectTrip(b,end,roll));assert.equal(b.adventureCount,2);
  assert.equal(b.starTrips.stock[i],n);assert.equal(b.gold,60+[5,8,10][i]);
  assert.equal(b.expeditionHistory[0].loot[1].amount,n);
 }
});

test('offline production matches a short trip claimed at the same time across all species',()=>{
 for(const room of [10,30,100])for(const def of DUSTS)for(const m of [30,120,480]){
  const s=sample(def,room);
  for(const delay of [0,30,120,480]){
   const when=t+(m+delay)*60000;
   function model(minutes){
    const a=structuredClone(s);assert(send(a,2,minutes));
    const b=reload(a,when);
    assert(collectTrip(b,when,roll));
    const c=reload(b,when);
    const p=goldProduction(c,c.dusts[0],when);
    const gold=collectGold(c,1,when);
    assert(!collectGold(reload(c,when),1,when).ok);
    return [p,gold];
   }
   assert.deepEqual(model(m),model(0));
  }
 }
});
