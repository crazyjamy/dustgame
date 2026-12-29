import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {planWishes,smallWish,claimWish,finishWishPlay,localDay} from '../web/dust-life.mjs';

const now=Date.parse('2026-12-29T14:59:59Z'),day=localDay(now);
function setup(){
 const s=createState(now);
 s.ownedFurniture=['rug'];s.furnitureLevels.rug=1;s.decorations=['rug'];
 s.roomPositions.dust[1]={x:10,y:30};
 return s;
}
test('favorite wish needs finished play, persists after moving and pays once',()=>{
 const s=setup(),d=s.dusts[0];
 assert.ok(planWishes(s,now));
 assert.equal(smallWish(s,d,now).kind,0);
 assert.equal(finishWishPlay(s,d,'rug',day,now),false);
 s.roomPositions.dust[1]={x:50,y:66};
 assert.equal(smallWish(s,d,now).near,true);
 assert.equal(claimWish(s,1,now).ok,false);
 assert.equal(finishWishPlay(s,d,'lamp',day,now),false);
 assert.ok(finishWishPlay(s,d,'rug',day,now));
 assert.equal(finishWishPlay(s,d,'rug',day,now),false);
 s.roomPositions.dust[1]={x:10,y:30};
 const again=restore(JSON.stringify(s),now),before=again.sparkles;
 assert.equal(claimWish(again,1,now).amount,3);
 assert.equal(claimWish(again,1,now).ok,false);
 assert.equal(again.sparkles,before+3);
});
test('stored favorite needs a free slot, no unowned prop request, KST rollover rejects previous play',()=>{
 const s=setup(),d=s.dusts[0];
 s.decorations=['lamp','plant'];
 assert.equal(smallWish(s,d,now).kind,1);
 s.decorations=[];
 assert.equal(smallWish(s,d,now).kind,0);
 planWishes(s,now);
 s.decorations=['rug'];s.roomPositions.dust[1]={x:50,y:66};
 assert.equal(finishWishPlay(s,d,'rug',day,now+1000),false);
 s.decorations=[];s.ownedFurniture=[];
 assert.equal(planWishes(s,now),false);
 assert.equal(smallWish(s,d,now).kind,0);
 assert.ok(planWishes(s,now+1000));
 assert.equal(smallWish(s,d,now+1000).kind,1);
});
test('friend request persists after meeting and claiming an old save cannot pay again',()=>{
 const s=createState(now),d=s.dusts[0];
 s.dusts.push({...d,uid:2});s.nextUid=3;
 s.roomPositions.dust={1:{x:10,y:20},2:{x:90,y:60}};
 s.life.requests[2]=day;
 planWishes(s,now);
 assert.equal(smallWish(s,d,now).kind,2);
 s.roomPositions.dust[2]={x:20,y:20};
 assert.ok(smallWish(s,d,now).ready);
 assert.ok(claimWish(s,1,now).ok);
 assert.equal(claimWish(s,2,now).ok,false);
});
