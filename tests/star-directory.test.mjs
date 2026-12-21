import test from 'node:test';
import assert from 'node:assert/strict';
import {favorites,toggleFavorite,directoryStars} from '../web/star-directory.mjs';
import {createState,restore} from '../web/dust-engine.mjs';
import {collectGold,collectAllGold} from '../web/economy.mjs';
function fixture(){
 const s=createState();
 for(let i=2;i<=4;i++)s.dusts.push({...s.dusts[0],uid:i});
 s.nextUid=5;
 return s;
}
test('favorite UIDs distinguish identical stars and stay separate from resident order',()=>{
 const s=fixture();
 assert.deepEqual(favorites(s),[]);
 for(const id of [3,2,4])assert.ok(toggleFavorite(s,id));
 assert.equal(toggleFavorite(s,1),false);
 assert.deepEqual(directoryStars(s,s.dusts).map(d=>d.uid),[3,2,4,1]);
 assert.deepEqual(s.dusts.map(d=>d.uid),[1,2,3,4]);
 assert.deepEqual(favorites(restore(JSON.stringify(s))),[3,2,4]);
 toggleFavorite(s,2);
 assert.deepEqual(favorites(s),[3,4]);
});
test('remote and stored favorites remain removable and missing IDs free their slot',()=>{
 const s=fixture();
 s.favoriteUids=[4,4,22,2];s.dusts[3].stored=true;
 assert.deepEqual(directoryStars(s,[s.dusts[0]]).map(d=>d.uid),[4,2,1]);
 toggleFavorite(s,4);s.dusts.splice(1,1);
 assert.deepEqual(favorites(s),[]);
 assert.equal(toggleFavorite(s,2),false);
});
test('directory ordering preserves Moa ownership, daily bonus, cap and duplicate protection',()=>{
 const now=Date.now();
 for(const owned of [false,true])for(const level of [99,100]){
  const s=fixture();s.roomLevel=level;s.fairyOwned=owned;
  for(const d of s.dusts)d.goldAt=now-600000;
  const control=structuredClone(s);
  toggleFavorite(s,4);
  const results=directoryStars(s,s.dusts).map(d=>collectGold(s,d.uid,now));
  assert.ok(results.every(r=>r.ok));
  assert.equal(collectAllGold(s,now).ok,false);
  const batch=collectAllGold(control,now);
  assert.equal(batch.ok,owned);
  if(!owned)for(const d of control.dusts)collectGold(control,d.uid,now);
  assert.equal(s.gold,control.gold);
  assert.equal(s.sparkles,control.sparkles);
  assert.equal(results.some(r=>r.bonus>0),owned&&level<100);
 }
});
