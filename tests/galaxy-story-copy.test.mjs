import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {ROOM_CHAPTERS,readRoomChapter,claimRoomChapter,routeUnlocked,routeUnlockLevel} from '../web/rooms.mjs';
import {english} from '../web/english.mjs';
import {QUESTS} from '../web/adventures.mjs';
import {roadmap} from '../web/galaxy-looks.mjs';
import {FURNITURE} from '../web/economy.mjs';
import {unlockGalaxy} from '../web/furniture-quests.mjs';
import {upgradeGalaxy} from '../web/furniture.mjs';
import {furnitureLimit} from '../web/furniture-space.mjs';

test('story reward descriptions match actual grants independently of automatic gate',()=>{
 const corrected={20:'잎사귀 표식 장식',30:'손님 맞이 장식',50:'다락 별자리 장식',70:'온실 리스 장식',100:'귀가의 은하수 특별 장식'};
 for(const c of ROOM_CHAPTERS){
  if(corrected[c.level])assert.equal(c.reward,corrected[c.level]);
  assert.doesNotMatch(english(c.reward),/[가-힣]/);
  const s=createState(0);s.roomLevel=c.level;
  const before=structuredClone(s.materials),gold=s.gold,sparkles=s.sparkles;
  assert.equal(claimRoomChapter(s,c.level).ok,false);
  assert.equal(readRoomChapter(s,c.level),true);
  assert.equal(claimRoomChapter(s,c.level).ok,true);
  assert.equal(s.roomGrowth.decor,c.level);
  if(c.level===10)before.essence.spark+=3;
  assert.deepEqual(s.materials,before);assert.equal(s.gold,gold);assert.equal(s.sparkles,sparkles);
  assert.equal(claimRoomChapter(restore(JSON.stringify(s),0),c.level).ok,false);
 }
 for(const route of QUESTS){
  const gate=routeUnlockLevel(route.id),s=createState(0);
  if(gate<=1)continue;
  s.roomLevel=gate-1;assert.equal(routeUnlocked(s,route.id),false);
  s.roomLevel=gate;assert.equal(routeUnlocked(s,route.id),true);assert.deepEqual(s.roomGrowth.read,[]);
  for(const en of [false,true]){
   const steps=roadmap({chapters:ROOM_CHAPTERS,furniture:FURNITURE,gates:unlockGalaxy,upgrades:upgradeGalaxy,limit:furnitureLimit,t:(k,e)=>en?e:k,translate:en?english:x=>x,routes:QUESTS,routeGate:routeUnlockLevel});
   assert.equal(steps.find(([l])=>l===gate)[1].filter(s=>s===(en?english(route.name)+' opens':route.name+' 열림')).length,1);
  }
 }
});
