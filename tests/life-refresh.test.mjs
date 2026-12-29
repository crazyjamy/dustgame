import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {lifeScene,localDay,personality,nearFavorite,roomSpot,companionship,smallWish,observeLife,claimWish} from '../web/dust-life.mjs';
import {hasFurnitureSpace} from '../web/furniture-space.mjs';
import {wishReward} from '../web/furniture.mjs';
import {setStarZone,setPropZone} from '../web/galaxy-zones.mjs';
import {roomResidents} from '../web/adventures.mjs';
const now=Date.UTC(2026,11,16),dayMs=86400000;
function fixture(count){const s=sceneState(normalizeScene({mode:'denseLife'}),now);s.dusts=s.dusts.slice(0,count);s.nextUid=51;return s;}
// Independent single-wish semantics, using individual location & relation queries.
function reference(s,d,t){
 const day=localDay(t),p=personality(d.id);
 const kind=s.decorations.includes(p.favorite.id)||(s.ownedFurniture.includes(p.favorite.id)&&hasFurnitureSpace(s))?0:
  roomResidents(s).length>1&&!companionship(s,d)?2:1;
 const text=kind===0?`${p.favorite.name}에서 놀고 싶어.`:kind===1?'오늘은 햇살이 드는 창가에 있고 싶어.':'다른 친구와 가까이 있고 싶어.';
 const ready=kind===0?false:kind===1?roomResidents(s).some(x=>x.uid===d.uid)&&Math.hypot(roomSpot(s,d).x-68,roomSpot(s,d).y-22)<=14:!!companionship(s,d);
 return {day,kind,text,near:nearFavorite(s,d),ready,done:s.life.requests[d.uid]===day,reward:wishReward(s)};
}
for(const n of [0,1,9,24,50])test(`same snapshot preserves all wishes for ${n} stars across days, placement, storage and expeditions`,()=>{
 const s=fixture(n);
 for(const variant of [0,1,2]){
  if(variant===1){for(const [i,d] of s.dusts.entries()){setStarZone(d,i%3);if(i%4===0)s.roomPositions.dust[d.uid]={x:68,y:22};if(i%7===0)d.stored=true;if(i%11===0)s.life.requests[d.uid]=localDay(now);}s.decorations.forEach((id,i)=>setPropZone(s,id,i%3));if(n>3)s.adventures.push({uid:3});}
  if(variant===2){for(const [i,d]of s.dusts.entries()){setStarZone(d,0);d.stored=i!==0;}s.adventures=[];}
  const scene=lifeScene(s),before=JSON.stringify(s);assert.deepEqual([...scene.keys()],roomResidents(s).map(d=>d.uid));
  for(const t of [now-1,now,now+dayMs,now+2*dayMs])for(const d of s.dusts){const expected=reference(s,d,t);assert.deepEqual(smallWish(s,d,t,scene),expected);assert.deepEqual(smallWish(s,d,t),expected);}
  assert.equal(JSON.stringify(s),before);
 }
});
test('same-tick scene reuse preserves new favorite and friendship journal entries then daily rewards',()=>{
 const s=fixture(50);for(const d of s.dusts)d.readStories=[0];const a=structuredClone(s),b=structuredClone(s),scene=lifeScene(b);
 assert.deepEqual(observeLife(a,now),observeLife(b,now,scene));assert.deepEqual(b,a);
 assert.deepEqual(observeLife(a,now+2000),observeLife(b,now+2000,lifeScene(b)));assert.deepEqual(b,a);
 for(let day=0;day<3;day++){
  const t=now+day*dayMs,shared=lifeScene(b);
  for(const d of b.dusts){
   const w=smallWish(b,d,t,shared);assert.deepEqual(w,reference(a,a.dusts.find(x=>x.uid===d.uid),t));
   const before=b.sparkles,r=claimWish(b,d.uid,t),ref=claimWish(a,d.uid,t);assert.deepEqual(r,ref);
   assert.equal(b.sparkles,before+(r.ok?w.reward:0));if(r.ok)assert.equal(claimWish(b,d.uid,t).ok,false);
  }
  assert.deepEqual(b,a);
 }
});
test('room render and periodic life update reuse only the current scene; unchanged status avoids text/attribute replacement',()=>{
 const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(ui,/questGuide\(scene\)/);
 assert.match(ui,/const scene=lifeScene\(state\);const events=observeLife\(state,now,scene\)/);
 assert.match(ui,/updateLifeView\(scene,now\)/);
 assert.match(ui,/readyMissionRewards\(scene,now\)/);
 assert.match(ui,/Array\.from\(scene\.values\(\),\(\{d\}\)=>\(\{d,w:smallWish\(state,d,now,scene\)\}\)\)/);
 assert.match(ui,/if\(door\.textContent!==label\)door\.textContent=label/);
 assert.match(ui,/if\(badge\.textContent!==label\)badge\.textContent=label/);
});
