import test from 'node:test';
import assert from 'node:assert/strict';
import {icon} from '../web/icons.mjs';
import {gestureActions,gestureDuration} from '../web/fairy-motion.mjs';
import {fairyDirector} from '../web/fairy-moods.mjs';
import {normalizeScene,sceneState} from '../web/dev-trip-scenes.mjs';
const all=new Set(['fairy','keeper','nari']),none=new Set();

for(const [id,kind,reward] of [['keeper','lumi','return'],['nari','nari','mission']]){
 test(kind+' has one complete portrait for both static cards and gestures',()=>{
  for(const cls of ['','receipt-guide']){
   const svg=icon(id,cls);
   assert.ok(svg.includes('data-companion="'+kind+'"'));
   for(const part of ['torso','head','face','armL','armR','footL','footR',...(id==='keeper'?['wingL','wingR','veil']:['front','back','gem'])]){
    assert.equal(svg.split('data-joint="'+part+'"').length,2);
   }
   assert.doesNotMatch(svg,/NaN|undefined|Infinity/);
  }
 });
 test(kind+' rehearses eight complete gestures even with a ready badge',()=>{
  const mode=kind+'Gestures',scene=normalizeScene({mode});
  assert.equal(scene.mode,mode);
  const s=sceneState(scene);
  assert.equal(s.dusts.length,1);
  assert.equal(s.fairyOwned,true);
  for(const action of gestureActions){
   const d=fairyDirector(0);
   d.rehearse(action,0,id);
   d.frame(gestureDuration-1,all,all);
   assert.equal(d.gesture(id),action);
   assert.equal(d.gesture('fairy'),undefined);
   d.frame(gestureDuration,all,all);
   assert.equal(d.gesture(id),undefined);
  }
 });
 test(kind+' takes an idle turn, then yields to its saved reward',()=>{
  const d=fairyDirector(0),solo=new Set([id]);
  const mood=d.frame(8000,solo,none)[id];
  assert.equal(d.gesture(id),mood);
  d.signal(reward,8050);d.frame(8100,solo,none);
  assert.equal(d.event(id),reward);
  assert.equal(d.gesture(id),undefined);
  d.frame(10800,solo,none);
  assert.equal(d.event(id),undefined);
 });
 test(kind+' alone answers Moa and finishes at 4.04s',()=>{
  const d=fairyDirector(0),available=new Set(['fairy',id]);
  d.frame(8000,available,none);
  d.frame(12039,available,none);
  assert.equal(d.gesture(id),'wave');
  assert.equal(d.event(id),'reply');
  d.frame(12040,available,none);
  assert.equal(d.event(id),undefined);
  assert.equal(d.gesture('fairy'),undefined);
 });
}
