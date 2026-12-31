import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {nextRoomReward} from '../web/star-directory.mjs';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {collectGold,collectAllGold,goldReady} from '../web/economy.mjs';
import {collectDailySparkle} from '../web/daily-sparkles.mjs';
import {visibleDrops,starZone,currentZone} from '../web/galaxy-zones.mjs';
import {restore} from '../web/dust-engine.mjs';
function fixture(now){
 const s=sceneState(normalizeScene({mode:'denseRewards'}),now);
 assert.equal(s.dailySparkles.drops.length,50);

 return s;
}
test('room actions have no directory or favorite switch and storage keeps placed star search',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.doesNotMatch(src,/data-favorite|favoriteUids|toggleFavorite|dense-directory-toggle/);
 assert.match(src.slice(src.indexOf('function storedStars()'),src.indexOf('function renderEmptyRoom()')),/id="denseDirectory"/);
 assert.equal(src.match(/id="denseDirectory"/g).length,1);
});
test('50 simultaneous pickups prefer the selected UID and keep both currencies independent on reload',()=>{
 const now=Date.now(),s=fixture(now);
 s.favoriteUids=[2,3];s.fairyOwned=false;
 assert.equal(collectAllGold(s,now).ok,false);
 for(let i=50;i>0;i--){
  const g=nextRoomReward(s.dusts.filter(d=>goldReady(s,d,now)),50);
  const light=nextRoomReward(visibleDrops(s),50);
  if(i===50)assert.equal(g.uid,50);
  assert.equal(g.uid,light.uid);
  assert.ok(collectGold(s,g.uid,now).ok);
  assert.equal(visibleDrops(s).length,i);
  assert.ok(collectDailySparkle(s,light.uid,now).ok);
  assert.equal(collectDailySparkle(s,light.uid,now).ok,false);
  assert.equal(collectGold(s,g.uid,now).ok,false);
 }
 const loaded=restore(JSON.stringify(s),now);
 assert.equal(loaded.gold,s.gold);assert.equal(loaded.sparkles,s.sparkles);
 assert.equal(nextRoomReward(visibleDrops(loaded),50),undefined);
 assert.ok(!loaded.dusts.some(d=>goldReady(loaded,d,now)));
});
test('local pickup leaves other spaces to Moa and preserves capped and uncapped bonus rules',()=>{
 const now=Date.now();
 for(const level of [99,100]){
  const s=fixture(now);s.roomLevel=level;s.fairyOwned=true;
  s.dusts[0].zone=1;
  const batch=structuredClone(s);
  const first=nextRoomReward(s.dusts.filter(d=>starZone(d)===currentZone(s)),1);
  assert.equal(first.uid,2);assert.equal(nextRoomReward(visibleDrops(s),1).uid,2);
  const one=collectGold(s,first.uid,now);
  assert.ok(one.ok);assert.ok(goldReady(s,s.dusts[0],now));
  const rest=collectAllGold(s,now);
  assert.deepEqual(rest.contributors,s.dusts.filter(d=>d.uid!==first.uid).map(d=>d.uid));
  assert.deepEqual(collectAllGold(s,now).contributors,[]);
  const all=collectAllGold(batch,now);
  assert.equal(all.bonus>0,level<100);
  assert.equal(s.gold,batch.gold);assert.equal(s.sparkles,batch.sparkles);
  assert.equal(s.dailySparkles.drops.length,50);
 }
});
