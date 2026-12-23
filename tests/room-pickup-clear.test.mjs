import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pickupSpot,PICKUP_SPOTS,dockSeat,rewardSeat,localPickupPlan,nextRoomReward} from '../web/star-directory.mjs';

// QA-022: 밀집 공간의 공유 골드·반짝이 수령 버튼이 태양풍 감지기 기본 자리를 덮어,
// 감지기 가운데를 누르면 골드를 받았다. 수령 자리는 다른 조작 대상과 겹치지 않는 후보로 옮긴다.
const room={left:0,top:0,right:320,bottom:500,width:320,height:500};
const rect=(left,top,w,h)=>({left,top,right:left+w,bottom:top+h,width:w,height:h});
const targets=([x,y],size=48,step=32,gap=6)=>{
  const cx=room.left+room.width*x/100,cy=room.top+room.height*y/100,half=size/2;
  return [-step,step].map(dx=>rect(cx+dx-half-gap,cy-half-gap,size+gap*2,size+gap*2));
};
const hits=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;

test('with nothing in the way the pickups keep the original spot',()=>{
  assert.deepEqual(pickupSpot(room,[]),PICKUP_SPOTS[0]);
  assert.deepEqual(PICKUP_SPOTS[0],[50,38]);
});

test('the solar wind detector at its default sky spot no longer sits under the gold pickup',()=>{
  // 320×568 측정값과 같은 관계: 감지기(39×62)가 금색 버튼 자리(50% − 32px, 38%) 바로 위에 있다.
  const detector=rect(121,190-31+10,39,62);
  assert.ok(targets(PICKUP_SPOTS[0]).some(t=>hits(t,detector)),'수정 전 자리는 감지기와 겹친다');
  const spot=pickupSpot(room,[detector]);
  assert.notDeepEqual(spot,PICKUP_SPOTS[0]);
  for(const t of targets(spot))assert.ok(!hits(t,detector),`${spot} 자리는 감지기와 떨어져야 한다`);
});

test('every other blocker is avoided too, and the least-overlap spot is used when none is clear',()=>{
  const window=rect(232,186,61,59),glow=rect(130,240,60,60);
  const spot=pickupSpot(room,[window,glow]);
  for(const t of targets(spot))for(const b of [window,glow])assert.ok(!hits(t,b));
  const everywhere=rect(0,0,320,500),small=rect(150,180,20,20);
  assert.deepEqual(pickupSpot(room,[everywhere]),PICKUP_SPOTS[0]);
  const least=pickupSpot(room,[small,rect(0,0,320,90)]);
  for(const t of targets(least))assert.ok(!hits(t,small));
});

test('a spot whose targets would leave the room is never chosen',()=>{
  const narrow={left:0,top:0,right:120,bottom:500,width:120,height:500};
  const [x]=pickupSpot(narrow,[rect(0,0,120,300)]);
  const cx=narrow.width*x/100;
  assert.ok(cx-32-24>=0&&cx+32+24<=narrow.width);
});

test('the room places both pickups from the chosen spot after each render',()=>{
  const css=readFileSync(new URL('../web/live-star-motion.css',import.meta.url),'utf8');
  assert.match(css,/#dailySparkleDrops > button \{[^}]*top:var\(--pickup-y,38%\)/);
  assert.match(css,/#dailySparkleDrops > \.gold-bubble \{ left:calc\(var\(--pickup-x,50%\) - 32px\); \}/);
  assert.match(css,/#dailySparkleDrops > \.daily-sparkle \{ left:calc\(var\(--pickup-x,50%\) \+ 32px\); \}/);
  const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
  assert.match(src,/function placeRoomPickups\(production=null\)/);
  assert.match(src,/watchRoomSpeech\(\);placeRoomPickups\(\);/);
  assert.match(src,/watchRoomSpeech\(\);\s*const seatOrigin=updateGoldUI\(true\);\s*touch\(seatOrigin\);/);
  const body=src.slice(src.indexOf('function placeRoomPickups('),src.indexOf('// Observe just the current speaker.'));
  assert.match(body,/dust-hit-area/);
  assert.match(body,/button,\[role="button"\],a\[href\]/);
});

test('QA-027 · individual gold and its star pause together on press, touch and hover',()=>{
  const css=readFileSync(new URL('../web/live-star-motion.css',import.meta.url),'utf8');
  const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
  assert.ok(src.includes('</button><span class="gold-slot '),'individual slot directly follows its star');
  assert.match(css,/\.room-dust:is\(\[data-touch-phase\],\.press-pending,\.rubbing,:hover\) \+ \.gold-slot,\s*\.room-dust:has\(\+ \.gold-slot:hover\)\s*\{\s*animation-play-state:paused!important;/);
});

test('a crowded trio does not displace an isolated star or merge its balance',()=>{
 const area=rect(0,56,402,567);
 const items=[[60,382],[92,378],[105,335],[338,456]].map(([x,y],i)=>({kind:'gold',x,y,uid:i+1}));
 const blockers=items.map(({x,y})=>rect(x-22,y-22,44,44));
 blockers.push(rect(52,413,57,72),rect(177,350,48,48),rect(139,419,125,170));
 items.push({...items[0],kind:'sparkle'});
 const groups=localPickupPlan(area,blockers,items);
 const isolated=groups.find(g=>g.uids.includes(4));
 assert.deepEqual([isolated.x,isolated.y,isolated.uids],[338,404,[4]]);
 const pair=groups.find(g=>g.uids.length>1);
 assert.deepEqual([...pair.uids].sort(),[1,2]);
 for(const selected of [1,2])assert.equal(nextRoomReward(pair.uids.map(uid=>({uid})),selected).uid,selected);
 assert.deepEqual(groups.filter(g=>g.kind==='gold').flatMap(g=>g.uids).sort(),[1,2,3,4]);
 assert.deepEqual(groups.filter(g=>g.kind==='sparkle').flatMap(g=>g.uids),[1]);
 for(const g of groups){
  const target=rect(g.x-24,g.y-24,48,48);
  assert.ok(target.left>=area.left&&target.right<=area.right&&target.top>=area.top&&target.bottom<=area.bottom);
  assert.ok(!blockers.some(b=>hits(target,b)));
  blockers.push(target);
 }
});
test('ten stars with sufficient space retain separate gold controls, fully blocked rooms use the shared fallback',()=>{
 const area=rect(0,0,1000,600);
 const items=Array.from({length:10},(_,i)=>({x:50+i*95,y:300,kind:'gold',uid:i+1}));
 assert.equal(localPickupPlan(area,[],items).length,10);
 assert.equal(localPickupPlan(area,[area],items),null);
});
test('an obstructed corner does not force the rest of the room into one pair',()=>{
 const items=[{kind:'gold',uid:1,x:30,y:450},{kind:'gold',uid:2,x:280,y:430}];
 const groups=localPickupPlan(room,[rect(0,270,190,230)],items);
 assert.equal(groups.length,2);
 assert.equal(groups.find(g=>g.uids.includes(2)).x,280);
});
test('QA-028 only gold drifts with the star, even when a drop has the same UID',()=>{
 const drop={kind:'sparkle',uid:2,x:70,y:385};
 const gold={kind:'gold',uid:2,x:160,y:250,drift:14,selected:true};
 const positions=(items,blocks=[])=>localPickupPlan(room,blocks,items).map(g=>[g.kind,g.x,g.y,!!g.attached]);
 const floor=['sparkle',70,385,false];
 assert.deepEqual(positions([gold,drop]),[floor,['gold',160,198,true]]);
 assert.deepEqual(positions([{...gold,x:200},drop]),[floor,['gold',200,198,true]]);
 assert.deepEqual(positions([drop]),[floor]);
 assert.notDeepEqual(positions([gold,drop],[rect(190,175,10,45)]),positions([gold,drop]));
 const blocked=positions([drop],[rect(46,361,48,48)])[0];
 assert.ok(Math.hypot(blocked[1]-70,blocked[2]-385)<=65);
 assert.deepEqual(positions([drop]),[floor]);
});
test('QA-028 preserves both rewards for all 50 residents and prioritizes the selected owner',()=>{
 const ids=Array.from({length:50},(_,i)=>i+1);
 const items=ids.flatMap(uid=>['gold','sparkle'].map(kind=>({uid,x:160,y:250,kind,selected:uid===1})));
 const groups=localPickupPlan(room,[rect(136,226,48,48)],items);
 for(const kind of ['gold','sparkle']){
  const same=groups.filter(g=>g.kind===kind);
  assert.equal(same[0].uids[0],1);
  assert.deepEqual(same.flatMap(g=>g.uids).sort((a,b)=>a-b),ids);
 }
 const occupied=[];
 for(const {x,y} of groups){
  const area=rect(x-24,y-24,48,48);
  assert.ok(!occupied.some(b=>hits(area,b)));
  occupied.push(area);
 }
});
test('QA-028 dock moves only a covered star, leaving room for a reward pair',()=>{
 const home=rect(200,400,44,44),dock=rect(12,320,296,165);
 const original={...home};
 assert.equal(dockSeat(room,null,home,[]),null);
 assert.equal(dockSeat(room,dock,rect(100,180,44,44),[]),null);
 assert.deepEqual(dockSeat(room,dock,home,[dock,home]),{x:160,y:268,side:false});
 assert.deepEqual(home,original);
 assert.equal(dockSeat(room,dock,home,[room]),null);
});
test('QA-028 a narrow opening can hold both rewards beside the star',()=>{
 const dock=rect(12,320,296,165);
 const seat=dockSeat(room,dock,rect(200,400,44,44),[rect(0,0,320,160),rect(0,220,320,100)]);
 assert.ok(seat.side&&seat.y>=187&&seat.y<=193);
});

test('QA-028 temporary reward seating reserves a gold control and preserves the home',()=>{
 const home={cx:160,cy:420,hw:22,hh:22,...rect(160,420,44,44)};
 const fixture={left:80,right:240,top:350,bottom:480};
 const speech={left:0,right:320,top:200,bottom:350};
 const before={...home};
 const seat=rewardSeat(room,home,[fixture,home,speech],speech);
 assert.ok(seat&&seat.y+home.hh<fixture.top);
 const items=[{...seat,uid:1,selected:true,kind:'gold'}];
 const groups=localPickupPlan(room,[fixture,rect(seat.x,seat.y,44,44)],items);
 assert.deepEqual(groups.map(g=>[g.x-seat.x,g.y-seat.y]),[[0,-52]]);
 assert.deepEqual(home,before);
 assert.equal(rewardSeat(room,home,[room]),undefined);
});

test('QA-028 dense panel keeps the temporary pair clear of the floor drop and saved home',()=>{
 const home={uid:2,cx:80,cy:350,hw:17,hh:17,...rect(63,333,34,34)};
 const dock=rect(12,408,296,92),floor={kind:'sparkle',x:50,y:285};
 const obstacles=[home,dock,rect(101,285,42,45)];
 const before=structuredClone([obstacles,floor]);
 const seat=rewardSeat(room,home,obstacles,null,[floor]);
 assert.ok(seat);
 const items=[{...seat,uid:2,selected:true,kind:'gold'},{...floor,uid:1}];
 const groups=localPickupPlan(room,[...obstacles.slice(1),rect(seat.x-17,seat.y-17,34,34)],items);
 assert.deepEqual(groups.map(g=>[g.kind,g.x,g.y]),[['sparkle',50,285],['gold',seat.x,seat.y-52]]);
 assert.deepEqual([obstacles,floor],before);
});
