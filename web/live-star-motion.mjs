import {growthProfiles,roomGain} from './room-star-growth.mjs?v=galaxy-stories-100-20261213';
import {usesRoomExpression,sampleRoomExpression,roomFrames,mountRoomLight,styleRoomFace} from './room-expression.mjs?v=galaxy-stories-100-20261213';
import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';
import {motionGate} from './star-emotion-policy.mjs?v=galaxy-stories-100-20261213';
import {idleGiftFace,mountGiftFace,sampleGiftFace} from './gift-face-tween.mjs?v=galaxy-stories-100-20261213';
import {giftMotion,emotionMotion} from './gift-motion.mjs?v=galaxy-stories-100-20261213';
import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';
const gate=motionGate();
export const stopLiveMotion=()=>gate.stop();
export const liveMotionKind=()=>gate.current?.kind;
// One interruptible idle slot covers every contributor, each with its own end time.
const pickups=new Map();
function beginPickup(host,clean){
 if(!pickups.size&&!gate.begin('idle',()=>{
  for(const cancel of pickups.values())cancel();
 }))return null;
 pickups.set(host,clean);
 const group=gate.current;
 return ()=>{
  pickups.delete(host);
  if(!pickups.size)gate.end(group);
 };
}
// Reuse the personality expressions, with a longer smile for small room portraits.
export function pickupMotion(d,direction,dense){
 const style=growthProfiles[d.id].style;
 const emotion={joy:'delight',wink:'amused',blush:'shy',sleep:'grateful',content:'happy'}[style];
 const plan=emotionMotion(d.id,emotion);
 const face=plan.targetFace;
 face.blush=style==='blush'?1:.8;
 if(style==='wink')face.eyes[direction>0?0:1]=[direction>0?41:59,48,3,4,0];
 const lift=(dense?.7:1)*(style==='joy'?13:style==='sleep'?5:9);
 const frame=(offset,y,angle,scale)=>({offset,transform:`translateY(${lift*y}px) rotate(${direction*angle}deg) scale(${scale})`});
 const frames=[frame(0,0,0,1),frame(.1,.2,0,.96),frame(.3,-1,style==='wink'?10:5,1.14),
  frame(.51,-.48,-3,1.08),frame(.68,-.62,2,1.09),frame(1,0,0,1)];
 plan.boundaries=[110,350,1090];
 return {duration:plan.duration,frames,sample:(base,t)=>sampleGiftFace(plan,base,t*plan.duration)};
}
// A floor pickup is a quiet, interruptible acknowledgement, never a pet or gift.
export function playDropThanks(host,d,motion,still){
 if(!host?.isConnected||(gate.current&&!pickups.size)||pickups.has(host)||host.dataset.dust!==String(d.uid))return false;
 const duration=motion.duration;
 if(d.xp>=4)return playLiveMotion(host,d,'idle','happy',still,false,{pickup:motion,duration});
 // Young stars keep their own eye paths and silhouette.
 let timer,tilt;
 const gaze=host.querySelector('.pet-gaze');
 gaze?.insertAdjacentHTML('beforeend','<g class="pickup-cheeks" fill="#e76588" opacity=".85"><ellipse cx="36" cy="54" rx="5" ry="3"/><ellipse cx="64" cy="54" rx="5" ry="3"/></g>');
 const clean=()=>{
  clearTimeout(timer);
  tilt?.cancel();
  gaze?.querySelector('.pickup-cheeks')?.remove();
  host.classList.remove('drop-thanks');
  finish();
 };
 const finish=beginPickup(host,clean);
 if(!finish)return false;
 host.classList.add('drop-thanks');
 timer=setTimeout(clean,duration);
 if(!still){
  tilt=host.querySelector('.dust-art')?.animate?.(motion.frames,{duration,easing:'ease-in-out'});
 }
 return true;
}
export function playLiveMotion(host,d,kind,emotion,reduced=false,preferred=false,touch=null){
 if(!host||!d||d.xp<4||!host.isConnected)return false;
 const gaze=host.querySelector('.pet-gaze'),pose=host.querySelector('.pet-pose')||host.querySelector('.dust-art');
 if(!gaze||!pose)return false;
 const rank=1+Math.floor(d.xp/2),base=idleGiftFace(DUSTS.find(x=>x.id===d.id),rank);
 const reaction=touch?.neighbor??touch?.pickup;
 const eligible=()=>{
  if(!reaction)return usesRoomExpression(host,d,touch?'idle':kind,emotion);
  if(touch.neighbor&&host.matches('.selected,.character-active'))return false;
  return host.dataset.dust===String(d.uid)&&!host.matches('.moving-item,.press-pending');
 };
 const custom=eligible();
 const plan=kind==='gift'?giftMotion(d.id,preferred,reduced):emotionMotion(d.id,emotion,reduced,custom?roomGain(rank):1);
 const wasDisabled=host.disabled;
 let raf=0,animation,renderer,light,timer=0,token,done=false;
 const clean=()=>{if(done)return;done=true;cancelAnimationFrame(raf);clearTimeout(timer);animation?.cancel();light?.remove();renderer?.reset();gaze.querySelector('.gift-expression')?.remove();host.classList.remove('live-emotion','neighbor-reply','drop-thanks');if(kind==='gift'&&host.tagName==='BUTTON')host.disabled=wasDisabled;if(touch?.pickup)token();else gate.end(token);};
 token=touch?.pickup?beginPickup(host,clean):gate.begin(kind,clean);if(!token)return false;
 try{
 // Read the art size before mounting the temporary SVG paths.
 const small=custom&&gaze.ownerSVGElement.clientWidth<=34;
 host.classList.add('live-emotion');
 if(touch?.neighbor)host.classList.add('neighbor-reply');
 if(touch?.pickup)host.classList.add('drop-thanks');
 if(kind==='gift'&&!reduced&&host.tagName==='BUTTON')host.disabled=true;
 renderer=mountGiftFace(gaze,base,rank);
 if(custom){
  if(!reaction&&!reduced&&pose.animate)light=mountRoomLight(gaze,emotion,d.id);
  styleRoomFace(gaze,d.id,small,!!light);
 }
 if(reduced||!pose.animate){renderer.draw(reaction?reaction.sample(base,.48):custom?sampleRoomExpression(base,emotion,.48,d.id,rank):sampleGiftFace({...plan,duration:0},base,0));const delay=touch?.duration??motionMs(getComputedStyle(host),'star-static-expression',1100);timer=setTimeout(clean,delay);return true;}

 const duration=touch?.duration??plan.duration,hold=touch?.hold??0;
 const body=touch?.reply?emotionMotion(d.id,'happy',false,roomGain(rank)):plan;
 // A greeting keeps the species' face and brings the star's own movement.
 const frames=touch?.greeting??(reaction?reaction.frames:custom?roomFrames(touch?.reply?'happy':emotion,body.frames,d.id,rank):plan.frames);
 animation=pose.animate(frames.map(f=>({...f,easing:'cubic-bezier(.42,0,.58,1)'})),{duration:duration+hold,fill:'none'});
 let lastTime;
 const tick=()=>{
  if(!host.isConnected||(custom&&!eligible()))return clean();
  const elapsed=Number(animation.currentTime)||0;
  const pause=duration*.69;
  const time=elapsed<=pause?elapsed:Math.max(pause,elapsed-hold);
  // Keep checking cancellation while the reply holds its expression.
  if(time===lastTime){raf=requestAnimationFrame(tick);return}
  lastTime=time;
  const ms=time*plan.duration/duration;
  const sample=reaction?reaction.sample(base,ms/plan.duration):custom?sampleRoomExpression(base,emotion,ms/plan.duration,d.id,rank):sampleGiftFace(plan,base,ms);
  renderer.draw(sample);light?.draw(sample);
  raf=requestAnimationFrame(tick);
 };
 raf=requestAnimationFrame(tick);animation.finished.then(clean,clean);return true;
 }catch{clean();return false;}
}
