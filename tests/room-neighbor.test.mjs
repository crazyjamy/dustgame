import test from 'node:test';
import assert from 'node:assert/strict';
import {nearestFriend,neighborMotion} from '../web/room-neighbor.mjs';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {startAdventure,claimAdventure} from '../web/adventures.mjs';
import {lifeScene,personality} from '../web/dust-life.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {idleGiftFace} from '../web/gift-face-tween.mjs';
function setup(){
 const s=sceneState(normalizeScene({mode:'denseLife'}),Date.now());
 s.dusts=s.dusts.slice(0,3);
 s.decorations=[];
 s.roomPositions.dust={1:{x:50,y:20},2:{x:36,y:20},3:{x:60,y:20}};
 s.life.pairs=['1:2','1:3'];
 return s;
}
test('visual neighbor is nearest known individual, preserving first life pair and records',()=>{
 const s=setup();
 const before=structuredClone(s);
 assert.equal(lifeScene(s).get(1).pair.other.uid,2);
 assert.equal(nearestFriend(s,1).uid,3);
 assert.equal(nearestFriend(s,1,uid=>uid!==3).uid,2);
 assert.deepEqual(s,before);
 s.dusts[2].id=s.dusts[0].id;
 assert.equal(nearestFriend(s,1).uid,3);
 s.roomPositions.dust[3].x=64;
 assert.equal(nearestFriend(s,1).uid,2);
 s.roomPositions.dust[3].x=64.1;
 s.life.pairs=['1:3'];
 assert.equal(nearestFriend(s,1),null);
 s.life.pairs=[];
 assert.equal(nearestFriend(s,1),null);
});
test('away, stored, nursery, other zones and favorite furniture are skipped',()=>{
 const s=setup(),d=s.dusts[2];
 for(const change of [{stored:true},{xp:3},{zone:1}]){
  s.dusts[2]={...d,...change};
  assert.equal(nearestFriend(s,1).uid,2);
 }
 s.dusts[2]=d;
 const prop=personality(d.id).favorite.id;
 s.decorations=[prop];s.roomPositions.furniture[prop]={...s.roomPositions.dust[3]};
 assert.equal(nearestFriend(s,1).uid,2);
 s.decorations=[];
 const trip=startAdventure(s,3,'bookshelf');
 assert.ok(trip.ok);
 assert.equal(nearestFriend(s,1).uid,2);
 assert.ok(claimAdventure(s,3,trip.quest.end).ok);
 assert.equal(s.selectedUid,1);
 assert.equal(nearestFriend(s,1).uid,3);
 s.selectedUid=3;
 assert.equal(nearestFriend(s,1),null);
});
test('all profiles turn eyes before the body, then reset without drift',()=>{
 for(const d of DUSTS)for(const rank of [3,4,5,6])for(const direction of [-1,1]){
  const base=idleGiftFace(d,rank);
  const plan=neighborMotion({...d,xp:(rank-1)*2},direction,false);
  assert.equal(plan.frames[0].transform,plan.frames[1].transform);
  assert.equal(plan.frames[0].transform,plan.frames.at(-1).transform);
  assert.ok((plan.sample(base,.14).face.eyes[0][0]-base.eyes[0][0])*direction>0);
  for(const t of [0,1])assert.equal(plan.sample(base,t).opacity,0);
 }
});
