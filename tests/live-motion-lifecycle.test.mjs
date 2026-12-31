import test from 'node:test';
import assert from 'node:assert/strict';
import {pickupMotion,playDropThanks,playLiveMotion,stopLiveMotion,liveMotionKind} from '../web/live-star-motion.mjs';
import {idleGiftFace,mountGiftFace} from '../web/gift-face-tween.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {PRIORITY,motionGate} from '../web/star-emotion-policy.mjs';

test('all 25 priority pairs reject or preempt exactly once; stale completion cannot stop a successor',()=>{
 for(const a of Object.keys(PRIORITY))for(const b of Object.keys(PRIORITY)){
  const gate=motionGate();let cancelled=0;
  const first=gate.begin(a,()=>{cancelled++;gate.end(first)});
  const second=gate.begin(b,()=>{});
  assert.equal(Boolean(second),PRIORITY[b]>PRIORITY[a]);
  assert.equal(cancelled,Number(Boolean(second)));
  if(second){gate.end(first);assert.equal(gate.current,second);}
  else assert.equal(gate.current,first);
  gate.stop();assert.equal(gate.current,null);
 }
});

function node(tag='g'){
 const classes=new Set(),attrs={},n={tagName:tag,children:[],style:{opacity:''},attrs,
  classList:{contains:k=>classes.has(k),add:k=>classes.add(k),remove:k=>classes.delete(k)},
  append(c){c.parent=this;this.children.push(c)},remove(){this.parent.children=this.parent.children.filter(c=>c!==this)},
  getAttribute(k){return attrs[k]??null},
  setAttribute(k,v){attrs[k]=String(v);if(k==='class')classes.add(v)},
  querySelector(s){return this.children.find(c=>c.classList.contains(s.slice(1)))||null},
  ownerDocument:{createElementNS:(_,t)=>node(t)}};
 return n;
}
test('real live renderer restores face opacity and button state on finish, interruption, rejection, reduced motion and detachment',async()=>{
 const initial={requestAnimationFrame:globalThis.requestAnimationFrame,cancelAnimationFrame:globalThis.cancelAnimationFrame,getComputedStyle:globalThis.getComputedStyle};
 const pending=new Map();let serial=0;
 globalThis.requestAnimationFrame=cb=>{pending.set(++serial,cb);return serial};
 globalThis.cancelAnimationFrame=id=>pending.delete(id);
 globalThis.getComputedStyle=()=>({getPropertyValue:()=> '1ms'});
 const make=()=>{
  const host=node('BUTTON'),gaze=node(),pose=node(),original=node();
  gaze.classList.add('pet-gaze');pose.classList.add('pet-pose');original.style.opacity='0.4';gaze.append(original);host.append(gaze);host.append(pose);
  host.disabled=false;host.isConnected=true;let resolve,reject,cancels=0;
  const finished=new Promise((a,b)=>{resolve=a;reject=b});
  const animation={currentTime:600,finished,cancel(){cancels++;reject(Error('cancelled'))}};
  pose.animate=()=>animation;
  return {host,gaze,pose,original,resolve,reject,animation,cancels:()=>cancels};
 };
 const d={id:DUSTS[0].id,xp:8};
 const clean=x=>{assert.equal(x.host.disabled,false);assert.equal(x.original.style.opacity,'0.4');assert.equal(x.gaze.querySelector('.gift-expression'),null);assert.equal(x.host.classList.contains('live-emotion'),false);};
 const tick=()=>{const jobs=[...pending.values()];pending.clear();jobs.forEach(cb=>cb())};
 try{
  let x=make();assert.ok(playLiveMotion(x.host,d,'gift',null,false,true));assert.equal(x.host.disabled,true);tick();assert.equal(Number(x.original.style.opacity),0);
  x.resolve();await Promise.resolve();clean(x);assert.equal(pending.size,0);
  x=make();assert.ok(playLiveMotion(x.host,d,'idle','sleepy'));tick();
  const y=make();assert.ok(playLiveMotion(y.host,d,'gift',null));clean(x);assert.equal(x.cancels(),1);
  await Promise.resolve();assert.equal(liveMotionKind(),'gift');assert.equal(playLiveMotion(x.host,d,'story','sad'),false);
  y.reject(Error('external'));await Promise.resolve();clean(y);assert.equal(liveMotionKind(),undefined);
  x=make();assert.ok(playLiveMotion(x.host,d,'story','surprise'));x.host.isConnected=false;tick();clean(x);
  x=make();assert.ok(playLiveMotion(x.host,d,'gift',null,true));assert.equal(x.host.disabled,false);stopLiveMotion();clean(x);
  assert.equal(pending.size,0);assert.equal(liveMotionKind(),undefined);
 }finally{stopLiveMotion();Object.assign(globalThis,initial);}
});

test('repeating a face leaves its SVG untouched and hidden details follow the eyes when revealed',()=>{
 const gaze=node(),original=node(),face=idleGiftFace(DUSTS[0],5);
 original.style.opacity='0.6';
 gaze.append(original);
 const renderer=mountGiftFace(gaze,face,5);
 const layer=gaze.querySelector('.gift-expression');
 let writes=0;
 function watch(el){
  const set=el.setAttribute;
  el.setAttribute=(k,v)=>{writes++;set(k,v)};
  el.children.forEach(watch);
 }
 watch(layer);
 const sample={face:{...face,shine:0,brow:0},opacity:1};
 renderer.draw(sample);
 writes=0;
 renderer.draw(sample);
 assert.equal(writes,0);
 const eye=sample.face.eyes[0],shine=layer.children[4],brow=layer.children[5];
 eye[0]+=2;
 renderer.draw(sample);
 assert.equal(shine.attrs.opacity,'0');
 assert.equal(brow.attrs.opacity,'0');
 sample.face.shine=.8;
 sample.face.brow=-.5;
 renderer.draw(sample);
 assert.equal(shine.children[0].attrs.cx,String(eye[0]-1));
 assert.ok(brow.attrs.d.startsWith('M'+(eye[0]-3)+' '));
 assert.equal(brow.attrs.opacity,'0.5');
 writes=0;
 renderer.draw(sample);
 assert.equal(writes,0);
 renderer.reset();
 assert.equal(original.style.opacity,'0.6');
 renderer.draw(sample);
 assert.equal(Number(original.style.opacity),0);
});

test('a young drop owner yields to touch, keeps its own face and respects the active motion',()=>{
 const host=node('BUTTON'),d={uid:17,xp:2};
 host.isConnected=true;
 host.dataset={dust:'17'};
 const motion={duration:1100};
 try{
  assert.equal(playDropThanks(host,{...d,uid:18},motion,false),false);
  assert.ok(playDropThanks(host,d,motion,true));
  assert.equal(liveMotionKind(),'idle');
  assert.ok(host.classList.contains('drop-thanks'));
  assert.equal(playDropThanks(host,d,motion,false),false);
  const other=node('BUTTON');
  other.isConnected=true;
  other.dataset={dust:'18'};
  assert.ok(playDropThanks(other,{...d,uid:18},motion,true));
  assert.ok(host.classList.contains('drop-thanks'));
  assert.ok(other.classList.contains('drop-thanks'));
  stopLiveMotion();
  assert.equal(other.classList.contains('drop-thanks'),false);
  stopLiveMotion();
  assert.equal(host.classList.contains('drop-thanks'),false);
  assert.equal(liveMotionKind(),undefined);
 }finally{stopLiveMotion()}
});

test('all 50 pickup faces hold a distinct smile or wink with visible cheeks, then release',()=>{
 const expressions=new Set();
 for(const d of DUSTS){
  const base=idleGiftFace(d,4);
  const motion=pickupMotion(d,1,false);
  const peak=motion.sample(base,.48);
  assert.equal(peak.opacity,1);
  assert.ok(peak.face.blush>=.8,d.id);
  assert.notDeepEqual(peak.face.eyes,base.eyes);
  assert.deepEqual(motion.sample(base,.7),peak);
  assert.equal(motion.sample(base,1).opacity,0);
  assert.ok(motion.duration>=1300);
  expressions.add(JSON.stringify(peak.face.eyes));
 }
 assert.ok(expressions.size>=5);
});
