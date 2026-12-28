import test from 'node:test';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {lifeScene} from '../web/dust-life.mjs';
import {ringPoint,ringRider,ringClock,ridingScale} from '../web/ring-ride.mjs';

function setup(){
 const s=createState();
 s.decorations=['rug'];
 s.roomPositions.dust[1]={x:68,y:66};
 return s;
}
const pick=s=>ringRider(lifeScene(s),s.dusts,s.selectedUid);
test('the existing 18-unit favourite radius includes its boundary',()=>{
 const s=setup();
 assert.equal(pick(s).uid,1);
 s.roomPositions.dust[1].x=69;
 assert.equal(pick(s),undefined);
});
test('stored, absent, other-zone and different favourite stars do not ride',()=>{
 for(const edit of [s=>s.dusts[0].stored=true,s=>s.adventures.push({uid:1}),s=>s.dusts[0].zone=1,s=>s.dusts[0].id='pink',s=>s.decorations=[]]){
  const s=setup();edit(s);
  assert.equal(pick(s),undefined);
 }
});
test('one selected rider, falling back to visible order without editing the state',()=>{
 const s=setup();
 s.dusts.push({...s.dusts[0],uid:2});s.roomPositions.dust[2]={x:42,y:66};
 s.selectedUid=2;
 const before=structuredClone(s);
 assert.equal(pick(s).uid,2);
 assert.equal(ringRider(lifeScene(s),s.dusts,3).uid,1);
 assert.deepEqual(s,before);
});
test('a closed lap follows the original tilted ring',()=>{
 const a=ringPoint(.25),b=ringPoint(1.25);
 assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<1e-6);
 assert.ok(ringPoint(0).y<ringPoint(.5).y);
 assert.ok(Math.abs(Math.hypot(ringPoint(0).x-26,ringPoint(0).y-27)-22)<1e-6);
});
test('interaction renews the quiet period and either kind of ride delays autoplay',()=>{
 const clock=ringClock();
 clock.pause(1000);
 assert.equal(clock.ready(5999),false);
 clock.pause(4000);
 assert.equal(clock.ready(8999),false);
 assert.equal(clock.ready(9000),true);
 clock.played(9000);
 clock.pause(14000);
 assert.equal(clock.ready(53999),false);
 assert.equal(clock.ready(54000),true);
});
test('the art shrinks to fit the rim and retains a readable minimum',()=>{
 assert.equal(ridingScale(20,100),.73);
 assert.equal(ridingScale(50,100),.62);
 assert.equal(ridingScale(90,90),.55);
});
