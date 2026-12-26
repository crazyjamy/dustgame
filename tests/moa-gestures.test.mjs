import test from 'node:test';
import assert from 'node:assert/strict';
import {moaDuration,moaActions} from '../web/moa-gestures.mjs';
import {fairyDirector} from '../web/fairy-moods.mjs';
import {normalizeScene,sceneState} from '../web/dev-trip-scenes.mjs';

const all=new Set(['fairy','keeper','nari']),none=new Set();
test('DEV previews every gesture, independent of badges and without a reward signal',()=>{
 const d=fairyDirector(0);
 assert.equal(moaDuration,3200);
 assert.equal(new Set(moaActions).size,8);
 for(const [i,name] of moaActions.entries()){
  const start=i*4000;
  d.rehearse(name,start);
  for(const t of [0,2700,3199]){
   d.frame(start+t,all,all);
   assert.equal(d.gesture('fairy'),name);
   assert.equal(d.event('fairy'),'rehearse');
   assert.equal(d.started('fairy'),start);
  }
  assert.equal(d.frame(start+3200,all,all).fairy,'joy');
  assert.equal(d.gesture('fairy'),undefined);
 }
 d.rehearse('gold',34000);
 assert.equal(d.event('fairy'),undefined);
});
test('room surprise finishes before returning to idle and yields to saved gold',()=>{
 const d=fairyDirector(0);
 d.signal('merge',1);d.frame(2,all,none);
 d.frame(3201,all,none);assert.equal(d.gesture('fairy'),'surprise');
 d.frame(3202,all,none);assert.equal(d.gesture('fairy'),undefined);
 d.rehearse('proud',3300);d.signal('gold',3500);d.frame(3510,all,none);
 assert.equal(d.gesture('fairy'),undefined);
 assert.equal(d.event('fairy'),'gold');
 assert.equal(d.frame(6210,all,none).fairy,'calm');
});
test('same face can accompany a wave, a discovery or a familiar greeting',()=>{
 const d=fairyDirector(0);
 d.signal('welcome',0);d.frame(1,all,none);assert.equal(d.gesture('fairy'),'wave');
 d.signal('discovery',2);d.frame(3,all,none);assert.equal(d.gesture('fairy'),undefined);
 const familiar=fairyDirector(0,null,()=>true);
 familiar.signal('welcome',0);familiar.frame(1,all,none);
 assert.equal(familiar.gesture('fairy'),undefined);assert.equal(familiar.warm('fairy'),true);
});
test('a waiting partner never causes a second idle gesture or a shortened wave',()=>{
 const d=fairyDirector(0);d.frame(8000,all,none);
 d.frame(11200,all,none);
 assert.equal(d.event('keeper'),'reply');
 d.frame(12039,all,none);assert.equal(d.event('fairy'),'wave');
 d.frame(12040,all,none);assert.equal(d.event('fairy'),undefined);
 d.frame(14500,all,none);assert.equal(d.event('keeper'),undefined);
});
test('Moa practice owns only a synthetic fairy and has a valid selected star',()=>{
 const s=sceneState(normalizeScene({mode:'moaGestures'}));
 assert.equal(s.fairyOwned,true);assert.equal(s.dusts.length,1);
 assert.equal(s.selectedUid,s.dusts[0].uid);
});
