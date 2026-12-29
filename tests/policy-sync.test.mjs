import test from 'node:test';
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from '../web/dev-scenes.mjs';
import {restore,mergeDust} from '../web/dust-engine.mjs';
import {snapshotChanged,encodeSave,decodeSave} from '../web/save-files.mjs';
import {defaultPreferences} from '../web/player-settings.mjs';
import {planWishes,roomSpot,smallWish,claimWish,storyCompanion} from '../web/dust-life.mjs';
import {placeBeside} from '../web/room-layout.mjs';
import {viewZone,setStarZone,starZone,visibleDrops} from '../web/galaxy-zones.mjs';
import {dropDailySparkles,collectDailySparkle} from '../web/daily-sparkles.mjs';
import {completeObservation,completeCompanionFarewell,inviteStar} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {claimRoomGuest} from '../web/rooms.mjs';
import {makeVisit} from '../web/guest-memories.mjs';
import {furnitureQuest} from '../web/furniture-quests.mjs';
import {english} from '../web/english.mjs';
const day=86400000;
const scene=(mode='zones')=>sceneState(normalizeScene({mode,star:'crumb'}),0);
const backup=s=>decodeSave(encodeSave(s,defaultPreferences(),day),day).state;

test('stale writers notice progress even when only a single unlisted field changes',()=>{
 const s=scene('skyEnd'),base=JSON.stringify(s);
 for(const update of [
  x=>x.roomLevel--,x=>x.gold--,x=>x.sparkles--,x=>x.materials.essence.leaf++,
  x=>x.roomPositions.dust[1]={x:22,y:33},x=>viewZone(x,1),x=>mergeDust(x,1,2,0),
  x=>dropDailySparkles(x,day),x=>x.life.requests[1]=1,x=>x.futureProgress=true,
  x=>x.personalSky={shape:0,ids:['crumb','pink','puff','soot','violet'],name:'Sky'}
 ]){
  const changed=structuredClone(s);update(changed);
  assert.equal(snapshotChanged(JSON.stringify(changed),base),true,String(update));
 }
 s.life.lastSeen=day;
 assert.equal(snapshotChanged(JSON.stringify(s),base),false);
 assert.equal(snapshotChanged(null,base),true);
 assert.equal(snapshotChanged(base,null),true);
 assert.equal(snapshotChanged('unreadable',base),true);
 assert.equal(snapshotChanged(base,base),false);
});
test('first click places an earlier or later arrival beside the destination after reflow',()=>{
 for(const reverse of [false,true])for(const fixed of [false,true]){
  const s=scene(),d=s.dusts[0],other=s.dusts[2];
  s.dusts=reverse?[other,d]:[d,other];s.decorations=[];s.ownedFurniture=[];setStarZone(other,1);planWishes(s,day);
  if(fixed)s.roomPositions.dust[other.uid]={x:94,y:52};
  const before=roomSpot(s,other);
  assert.equal(smallWish(s,d,day).ready,false);
  assert.ok(placeBeside(s,d,other));
  if(fixed)assert.deepEqual(roomSpot(s,other),before);
  assert.equal(storyCompanion(s,d),other);
  assert.equal(smallWish(s,d,day).ready,true);
  assert.ok(claimWish(s,d.uid,day).ok);
  assert.ok(!claimWish(s,d.uid,day).ok);
 }
});
test('a cross-zone merge leaves the donor drop in its own zone after reload',()=>{
 const s=scene();setStarZone(s.dusts[0],1);setStarZone(s.dusts[1],2);
 dropDailySparkles(s,day,()=>({x:40,y:55}));
 const original=s.dailySparkles.drops.find(x=>x.uid===2);
 assert.ok(mergeDust(s,1,2,day).ok);
 const r=backup(s);
 assert.equal(starZone(r.dusts[0]),1);
 assert.equal(r.zones.current,1);
 assert.ok(!visibleDrops(r).some(d=>d.uid===2));
 viewZone(r,2);
 assert.deepEqual(visibleDrops(r).find(d=>d.uid===2),{...original,zone:2});
 assert.ok(collectDailySparkle(r,2,day).ok);
 assert.ok(!collectDailySparkle(backup(r),2,day).ok);
});
test('a farewell and a later invitation do not move or duplicate an unclaimed drop',()=>{
 const s=scene('farewell');s.roomLevel=20;
 const d=s.dusts[0];setStarZone(d,2);dropDailySparkles(s,day);
 const records=readableRecords(s,d);
 assert.ok(completeObservation(s,d.uid,records,day));
 assert.ok(completeCompanionFarewell(s,d.uid,records,day));
 // Reload a pre-update farewell without drop metadata.
 assert.equal(s.dailySparkles.drops[0].zone,2);
 delete s.dailySparkles.drops[0].zone;
 const r=backup(s);viewZone(r,1);assert.ok(inviteStar(r,d.uid,day+1).ok);
 assert.equal(visibleDrops(r).length,0);viewZone(r,2);
 assert.equal(visibleDrops(r).length,1);
 assert.ok(collectDailySparkle(r,d.uid,day+2).ok);
 assert.equal(dropDailySparkles(r,day+3).length,0);
});
test('visit records retain the zone name at greeting, without changing daily limits or legacy labels',()=>{
 const s=scene();s.roomLevel=30;s.decorations=['rug'];
 s.zones={names:{2:'Moon'},furniture:{rug:2},current:0};
 const first=claimRoomGuest(s,0);
 assert.deepEqual(first.visit,{zone:2,zoneName:'Moon',stop:'rug',day:0});
 s.zones.names[2]='Changed';s.zones.furniture.rug=1;
 const r=backup(s);
 assert.equal(r.roomGrowth.visits[0].zoneName,'Moon');
 assert.ok(!claimRoomGuest(r,0).ok);
 assert.ok(!claimRoomGuest(r,day*5).isNew);
 r.roomGrowth.visits=[{day:0,stop:'rug'}];
 assert.deepEqual(backup(r).roomGrowth.visits,r.roomGrowth.visits);
 s.decorations=[];s.starTrips={placed:[true]};s.zones.furniture['trip-0']=2;
 assert.equal(makeVisit(s,1).zone,2);
 s.starTrips.placed=[];viewZone(s,1);assert.equal(makeVisit(s,1).zone,1);
});
test('invalid historical zones cannot enter a save through restore',()=>{
 const s=scene();s.roomLevel=30;claimRoomGuest(s,0);dropDailySparkles(s,day);
 const raw=()=>restore(JSON.stringify(s),day);
 s.dailySparkles.drops[0].zone=4;assert.throws(raw,/drop zone/);
 s.dailySparkles.drops[0].zone=1;
 s.roomGrowth.visits[0].zone=-1;assert.throws(raw,/visit zone/);
 s.roomGrowth.visits[0].zone=1;
 s.roomGrowth.visits[0].zoneName='x'.repeat(17);assert.throws(raw,/visit name/);
});
test('comet ice quest explains both qualifying paths in Korean and English',()=>{
 const s=scene();s.roomLevel=79;s.deskArchive.clears=1;s.adventureCount=1;
 const quest=()=>furnitureQuest(s,'terrarium');
 assert.equal(quest().ready,false);
 s.roomLevel=80;assert.ok(quest().ready);
 assert.match(quest().condition,/10번.*외곽 관측소 1회/);
 assert.match(english(quest().condition),/10 return rewards.*Observatory once/);
 s.deskArchive.clears=0;assert.equal(quest().ready,false);
 s.adventureCount=10;assert.ok(quest().ready);
});
