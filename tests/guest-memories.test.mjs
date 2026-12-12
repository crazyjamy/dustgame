import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createState,restore} from '../web/dust-engine.mjs';
import {roomGuest,claimRoomGuest} from '../web/rooms.mjs';
import {visitors,visitStory,craftedStops} from '../web/guest-memories.mjs';
import {FURNITURE,goldProduction} from '../web/economy.mjs';
import {destinations} from '../web/star-trips.mjs';
import {personality} from '../web/dust-life.mjs';
import {sceneState,normalizeScene} from '../web/dev-scenes.mjs';
import {defaultPreferences} from '../web/player-settings.mjs';
import {encodeSave,decodeSave,hasConcurrentProgress} from '../web/save-files.mjs';
const day=86400000,scene=()=>sceneState(normalizeScene({mode:'guest',star:'crumb'}),0);
test('old visitor save, Lv.30 threshold, Korea midnight and rollback of the clock',()=>{
 const s=createState(0);s.roomLevel=29;
 assert.equal(roomGuest(s,0),null);assert.equal(claimRoomGuest(s,0).ok,false);
 s.roomLevel=30;s.roomGrowth.guestDay=0;
 const old=restore(JSON.stringify(s),0);
 const midnight=day-9*3600000;
 assert.equal(claimRoomGuest(old,midnight-1).ok,false);
 const gift=claimRoomGuest(old,midnight);
 assert.equal(gift.essence,'spark');assert.equal(gift.visit.stop,'sky');
 assert.equal(claimRoomGuest(old,midnight).ok,false);
 assert.equal(claimRoomGuest(old,0).ok,false);
 const again=claimRoomGuest(old,midnight+5*day);
 assert.equal(again.isNew,false);assert.equal(old.roomGrowth.visits.length,1);
 assert.equal(old.materials.essence.spark,s.materials.essence.spark+2);
});
test('all guests retain rewards and preferences, no gameplay bonuses or collection unlocks',()=>{
 const s=scene(),before=structuredClone(s),rate=goldProduction(s,s.dusts[0],100000);
 for(const [i,id] of ['leaf','spark','moon','dew','ember'].entries()){
  const r=claimRoomGuest(s,i*day);
  assert.equal(r.essence,id);assert.equal(s.materials.essence[id],before.materials.essence[id]+1);
  assert.equal(r.visit.stop,personality(visitors[i].id).favorite.id);
 }
 assert.equal(s.gold,before.gold);assert.equal(s.sparkles,before.sparkles);
 assert.deepEqual(s.collectionBook,before.collectionBook);
 assert.deepEqual(s.decorations,before.decorations);assert.deepEqual(s.dusts,before.dusts);
 assert.deepEqual(goldProduction(s,s.dusts[0],100000),rate);
 assert.ok(hasConcurrentProgress(s,before,before));
 const saved=decodeSave(encodeSave(s,defaultPreferences(),day*4),day*4).state;
 assert.deepEqual(saved.roomGrowth,s.roomGrowth);assert.equal(claimRoomGuest(saved,day*4).ok,false);
 assert.equal(claimRoomGuest(saved,day*5).isNew,true);
});
test('visitors use only placed furniture including crafted pieces, memories survive removal',()=>{
 assert.deepEqual(craftedStops,destinations.map(d=>d.art));
 const stops=[...FURNITURE.map(f=>f.id),...craftedStops,'sky'];
 for(const stop of stops){
  const s=scene();
  s.decorations=FURNITURE.filter(f=>f.id===stop).map(f=>f.id);
  s.starTrips={placed:craftedStops.map(k=>k===stop)};
  const {visit}=claimRoomGuest(s,0);assert.equal(visit.stop,stop);
  s.decorations=[];s.starTrips.placed.fill(false);
  for(const i of [0,1,2,3,4]){
   const en=visitStory({...visit,day:i},(_,b)=>b);
   assert.doesNotMatch(en.title+en.body,/undefined|[가-힣]/);
   assert.match(visitStory({...visit,day:i},a=>a).body,/[가-힣]/);
  }
 }
});
test('malformed, future and repeated visits cannot be imported',()=>{
 const s=scene();s.roomGrowth.guestDay=5;
 for(const visits of [null,[{day:6,stop:'sky'}],[{day:0,stop:'constructor'}],[{day:5,stop:'rug'},{day:0,stop:'rug'}]]){
  s.roomGrowth.visits=visits;
  assert.throws(()=>restore(JSON.stringify(s),0),/visit/);
 }
});
test('a failed save restores the gift, guest and memories together',async()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const body=source.slice(source.indexOf('async function openRoomGuest('),source.indexOf('function roomFairy('));
 const s=scene(),before=structuredClone(s);
 const run=Function('state','claimRoomGuest','save','toast','tripCopy',body+';return openRoomGuest().then(()=>state);');
 assert.deepEqual(await run(s,claimRoomGuest,()=>false,()=>{},k=>k),before);
});
