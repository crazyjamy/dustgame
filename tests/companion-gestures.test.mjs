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

test('all 24 gestures finish in ordinary rooms, including solo, permanent badges and night',()=>{
 for(const hour of [7,14,23])for(const visible of [all,new Set(['keeper','nari']),...Array.from(all,id=>new Set([id]))]){
  for(const ready of [none,all,new Set(['nari'])]){
   const d=fairyDirector(0,()=>hour),seen=new Map([...visible].map(id=>[id,new Set()]));
   for(let i=0;i<60;i++){
    const t=8000+i*6600;
    d.frame(t,visible,ready);
    for(const id of visible){
     const pose=d.gesture(id);
     if(!pose)continue;
     const delay=d.event(id)==='reply'?840:0;
     d.frame(t+delay+gestureDuration-1,visible,ready);
     assert.equal(d.gesture(id),pose);
     seen.get(id).add(pose);
    }
   }
   for(const [id,poses] of seen)assert.deepEqual(poses,new Set(gestureActions),id+' at '+hour);
  }
 }
});
test('care cycles per guide with all badges visible and never starts a claim',()=>{
 for(const [event,actions] of [['pet',['joy','shy','eager','sleep']],['gift',['proud','surprise','joy','eager']]]){
  const d=fairyDirector(0);
  let t=0;
  for(const action of [...actions,actions[0]])for(const id of all){
   d.signal(event,t);
   d.frame(t,all,all);
   assert.equal(d.event(id),event);
   assert.equal(d.gesture(id),action);
   t+=gestureDuration;
  }
 }
});
test('welcome and first discoveries preserve familiar and settling faces before full gestures',()=>{
 for(const event of ['welcome','discovery']){
  const d=fairyDirector(0,null,()=>true);
  d.signal(event,0);d.frame(0,all,none);
  d.frame(2699,all,none);
  for(const id of all)assert.equal(d.gesture(id),undefined);
  for(const t of [2700,5899]){
   d.frame(t,all,none);
   assert.deepEqual([...all].map(id=>d.gesture(id)),event==='welcome'?['wave','wave','wave']:['eager','surprise','shy']);
  }
  d.frame(5900,all,none);
  for(const id of all)assert.equal(d.gesture(id),undefined);
 }
});
