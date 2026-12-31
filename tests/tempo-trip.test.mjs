import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,createTempoState,restore,getDust} from '../web/dust-engine.mjs';
import {convertSky} from '../web/one-sky.mjs';
import {tripDuration} from '../web/trip-duration.mjs';
import {distantSeconds} from '../web/economy-support.mjs';
import {depart,departSeoul,collectTrip} from '../web/star-trips.mjs';
import {seoulSkyOptions,seoulObservationEvents} from '../web/constellation.mjs';
import {editions} from '../web/monthly-sky.mjs';
import {goldProduction,collectGold} from '../web/economy.mjs';

const day='2027-12-25',t=Date.parse(day+'T12:00Z'),last=()=>.999;
function state(e=true,wind=0){
 const s=convertSky((e?createTempoState:createState)(t));
 s.dusts[0].xp=8;
 if(wind){
  s.roomLevel=100;
  s.ownedFurniture=['windchime'];s.decorations=['windchime'];s.furnitureLevels.windchime=wind;
 }
 return s;
}
const reload=(s,at)=>restore(JSON.stringify(s),at);

test('durations match the preview for every wind level and both economies',()=>{
 for(const e of [true,false])for(let wind=0;wind<=10;wind++)for(const i of [0,1,2]){
  const s=state(e,wind),d=s.dusts[0];
  if(i===1)d.id='linen';
  const expected=[20,45,e?70:90][i]*(100-Math.ceil(wind*2.5))*10;
  assert.equal(Math.round(tripDuration(s,i)*1000),expected);
  if(e&&i===2)assert.equal(tripDuration(s,i),expected/1000);
  assert(depart(s,d,5,getDust(d.id).essence,last,t,i));
  assert.equal(s.starTrips.trip.end,t+expected);
  assert.equal(Math.round(distantSeconds(s.starTrips.trip.duration)*1000),Math.max(90000,expected*1.5));
  const end=t+expected;
  assert(!collectTrip(s,end-1));
  const a=reload(s,end);
  assert(collectTrip(a,end,last));assert(!collectTrip(reload(a,end),end,last));
  assert.equal(a.gold,60+[5,8,10][i]);assert.equal(a.starTrips.stock[i],1);
 }
});

test('E random and Seoul lunar trips resume production at return and pay once',()=>{
 for(const seoul of [false,true]){
  const s=state(),d=s.dusts[0],essence=getDust(d.id).essence;
  if(seoul){
   const option=seoulSkyOptions(day).find(o=>o.name==='화로자리');
   assert(departSeoul(s,d,5,essence,editions.find(e=>e.name===option.name).id,day,option.hour,last,t));
  }else assert(depart(s,d,5,essence,last,t));
  const end=t+70000;
  assert.equal(s.starTrips.trip.end,end);
  assert(!collectTrip(s,end-1));
  const a=reload(s,end+60000);
  assert.equal(goldProduction(a,a.dusts[0],end+60000).cycles,1);
  assert(collectTrip(a,end+60000,last));
  assert.equal(a.gold,70);assert.deepEqual(a.starTrips.stock,[0,0,1]);
  if(seoul)assert.equal(seoulObservationEvents(a).length,1);
  assert(collectGold(a,1,end+60000).ok);
  const b=reload(a,end+60000);
  assert(!collectGold(b,1,end+60000).ok);assert(!collectTrip(b,end+60000));
 }
});

test('an old E departure keeps its original clock through reload; only the next flight changes',()=>{
 const s=state();assert(depart(s,s.dusts[0],5,'moon',last,t,2));
 Object.assign(s.starTrips.trip,{duration:90,end:t+90000});
 const a=reload(s,t+70000);
 assert.equal(a.starTrips.trip.duration,90);assert(!collectTrip(a,t+89999));
 assert(collectTrip(a,t+90000,last));assert.equal(a.gold,70);
 assert(depart(a,a.dusts[0],5,'moon',last,t+90000,2));assert.equal(a.starTrips.trip.end,t+160000);
});
