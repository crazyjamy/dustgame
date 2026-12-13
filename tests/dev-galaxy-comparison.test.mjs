import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {normalizeScene,sceneState,galaxySceneLevel,galaxyPreview,sceneLabel,galaxyCompareTable} from '../web/dev-scenes.mjs';
import {ROOMS,ROOM_CHAPTERS,roomCapacity,currentRoom,storageCapacity,roomGuest,routeUnlocked,readRoomChapter,claimRoomChapter} from '../web/rooms.mjs';
import {zoneCount,viewZone,validateZones,starZone} from '../web/galaxy-zones.mjs';
import {furnitureLimit,placedCount} from '../web/furniture-space.mjs';
import {FURNITURE} from '../web/economy.mjs';
import {furnitureQuest,unlockGalaxy} from '../web/furniture-quests.mjs';
import {styleLevel,changeLook,roadmap} from '../web/galaxy-looks.mjs';
import {guestLevel} from '../web/guest-memories.mjs';
import {skyLevel,validSky} from '../web/personal-sky.mjs';
import {upgradeGalaxy} from '../web/furniture.mjs';
import {readFileSync} from 'node:fs';

const now=Date.parse('2026-12-13T00:00:00Z');
const pair=(before,after,view='after')=>normalizeScene({mode:'galaxy',beforeLevel:before,afterLevel:after,view});
test('galaxy level inputs normalize independently and legacy modes remain fixed',()=>{
 assert.deepEqual([pair(null,undefined).beforeLevel,pair(null,undefined).afterLevel],[1,10]);
 assert.deepEqual([pair(-10,999).beforeLevel,pair(-10,999).afterLevel],[1,100]);
 assert.deepEqual([pair('9','10').beforeLevel,pair('9','10').afterLevel],[9,10]);
 assert.deepEqual([pair('4.5','bad').beforeLevel,pair('4.5','bad').afterLevel],[1,10]);
 assert.equal(galaxySceneLevel(pair(30,25,'before')),30);
 assert.equal(galaxySceneLevel(pair(1,100)),100);
 assert.match(sceneLabel(pair(1,100)),/Lv\.100$/);
 for(const [mode,expected] of [['zones',20],['guest',30],['studio',10],['skyEnd',100]]){
  assert.equal(sceneState(normalizeScene({mode}),now).roomLevel,expected);
 }
});
test('all 100 previews use live policy and restore as valid play states',()=>{
 for(const r of ROOMS){
  const p=galaxyPreview(r.level),scene=pair(1,r.level);
  const s=sceneState(scene,now),reloaded=restore(JSON.stringify({...s,practiceScene:scene}),now);
  assert.equal(currentRoom(s).theme,r.theme);
  assert.deepEqual([p.capacity,p.storage,p.furniture,p.zones,p.chapters],[
   roomCapacity(s),storageCapacity(s),furnitureLimit(s.roomLevel),zoneCount(s.roomLevel),
   ROOM_CHAPTERS.filter(c=>c.level<=r.level).length]);
  assert.equal(p.studio,r.level>=styleLevel);
  assert.equal(p.unlockedFurnitureQuests,FURNITURE.filter(f=>!furnitureQuest(s,f.id).locked).length);
  assert.equal(p.guest,!!roomGuest(s,now));
  assert.equal(p.personalSky,validSky(s,{shape:0,name:'',ids:s.collectionBook.discovered.slice(0,5)}));
  assert.equal(reloaded.roomLevel,r.level);
  assert.deepEqual(normalizeScene(reloaded.practiceScene),scene);
  assert.equal(s.dusts.length,Math.min(6,r.capacity));
  assert.ok(s.dusts.every(d=>starZone(d)===0));
  assert.ok(placedCount(s)<=furnitureLimit(r.level));
  assert.ok(s.ownedFurniture.every(id=>unlockGalaxy[id]<=r.level&&furnitureQuest(s,id).owned));
  assert.deepEqual(s.roomGrowth.read,[]);
  assert.deepEqual(s.roomGrowth.claimed,[]);
  assert.equal(s.roomGrowth.decor,0);
  assert.equal(s.roomGrowth.legacyRoutes,false);
  assert.equal(routeUnlocked(s,'window'),r.level>=20);
  assert.equal(routeUnlocked(s,'moonpath'),r.level>=70);
  assert.equal(viewZone(s,p.zones-1),true);
  assert.equal(viewZone(s,p.zones),false);
  validateZones(s);
  assert.equal(changeLook(s,'sky','lilac',true),r.level>=styleLevel);
 }
});
test('comparison at real milestone boundaries agrees with the gameplay roadmap',()=>{
 const goals=roadmap({chapters:ROOM_CHAPTERS,furniture:FURNITURE,gates:unlockGalaxy,upgrades:upgradeGalaxy,limit:furnitureLimit,t:x=>x,translate:x=>x});
 for(const l of [10,20,30,40,50,60,70,80,90,100]){
  const a=galaxyPreview(l-1),b=galaxyPreview(l);
  assert.equal(b.zones,a.zones+1);
  assert.equal(b.capacity,a.capacity+2);
  assert.equal(b.chapters,a.chapters+1);
  assert.ok(goals.find(([level,items])=>level===l&&items.includes('공간 '+b.zones+' 열림')));
  const s=sceneState(pair(l-1,l),now);
  assert.equal(readRoomChapter(s,l),true);
  assert.equal(claimRoomChapter(s,l).ok,true);
  assert.equal(claimRoomChapter(s,l).ok,false);
  assert.equal(readRoomChapter(sceneState(pair(l-1,l,'before'),now),l),false);
 }
 assert.deepEqual([galaxyPreview(25).capacity,galaxyPreview(100).capacity,galaxyPreview(100).furniture,galaxyPreview(100).zones],[50,200,23,11]);
});
test('switching the same pair creates a separate deterministic preview and leaves player state untouched',()=>{
 const ordinary=createState(now),raw=JSON.stringify(ordinary);
 const scene=pair(9,100);
 const after=sceneState(scene,now),before=sceneState({...scene,view:'before'},now);
 assert.equal(after.roomLevel,100);
 assert.equal(before.roomLevel,9);
 after.gold=0;after.dusts[0].xp=10;after.roomGrowth.read.push(100);
 assert.equal(JSON.stringify(ordinary),raw);
 assert.deepEqual(sceneState(scene,now),sceneState(scene,now));
 assert.equal(before.gold,200000);
 assert.equal(sceneState(scene,now).dusts[0].xp,2);
 assert.deepEqual(sceneState(scene,now).roomGrowth.read,[]);
});

test('comparison UI uses shared table/card roles and real localized values',()=>{
 const ko=galaxyCompareTable(9,10,(k,e)=>k,x=>x);
 const en=galaxyCompareTable(89,90,(k,e)=>e,x=>x);
 assert.equal((ko.match(/<tr data-changed=/g)||[]).length,11);
 assert.match(ko,/data-card-surface="group"/);
 assert.match(ko,/class="growth-levels"/);
 assert.match(ko,/<th scope="row">공간<\/th><td>1<\/td><td>2<\/td>/);
 assert.match(ko,/<th scope="row">별 자리<\/th><td>18<\/td><td>20<\/td>/);
 assert.match(en,/<th scope="row">Personal constellation<\/th><td>Locked<\/td><td>Unlocked<\/td>/);
 assert.ok(!ko.includes('data-room-reward'));
});
test('comparison UI routes via the existing DEV-only storage and scene switch',()=>{
 const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(ui,/function gameStorage\(\)\{return previewEnabled\?sessionStorage:localStorage;\}/);
 assert.match(ui,/const dev=previewEnabled\?await import\(/);
 assert.match(ui,/function startScene\(input\)\{\s*if\(!previewEnabled\)return;/);
 assert.match(ui,/gameStorage\(\)\.setItem\(KEY,serialized\)/);
 assert.match(ui,/data-dev-compare'\)&&activeScene\?\.mode==='galaxy'\)startScene/);
 assert.match(ui,/data-dev-map'\)&&activeScene\?\.mode==='galaxy'\)openRooms\(\)/);
 assert.match(ui,/const galaxyLevels=ROOMS.map/);
});
