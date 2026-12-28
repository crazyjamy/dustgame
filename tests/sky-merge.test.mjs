import {test} from 'node:test';
import assert from 'node:assert/strict';
import {meetingPoints,mergePose} from '../web/sky-merge.mjs';

test('merge labels have room above the controls, even for overlapping or offscreen stars',()=>{
 for(const width of [320,390,1280]){
  const spot={x:width-10,y:550};
  for(const pair of [[spot,spot],[spot,null],[null,null]]){
   const {points:[a,b],size}=meetingPoints(width,70,300,pair);
   assert.ok(Math.abs(a.x-b.x)>size*1.5);
   for(const p of [a,b])assert.ok(p.x>=size/2&&p.x<=width-size/2&&p.y<=300-size/2);
   assert.equal(spot.y,550);
  }
 }
});
test('both stars approach, smile together, then the keeper settles at its starting point',()=>{
 for(const x of [-500,-125,120,600]){
  const poses=Array.from({length:181},(_,i)=>mergePose(i*16,x,80,24,21));
  assert.equal(poses[0].ax,0*Math.sign(x));
  assert.equal(poses[0].fade,1);
  assert.ok(poses.some(p=>p.ax*x>0&&p.bx*x<0&&p.smileA&&p.smileB&&p.fade===1));
  const end=poses.at(-1);
  assert.ok(end.done&&end.blend===1&&end.fade===0&&Math.hypot(end.ax,end.ay)<.001);
 }
});
