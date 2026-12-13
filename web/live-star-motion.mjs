import {motionMs} from './motion-time.mjs?v=public-511-1-nari-empty-20261213';
import {motionGate} from './star-emotion-policy.mjs?v=public-511-1-nari-empty-20261213';
import {idleGiftFace,mountGiftFace,sampleGiftFace} from './gift-face-tween.mjs?v=public-511-1-nari-empty-20261213';
import {giftMotion,emotionMotion} from './gift-motion.mjs?v=public-511-1-nari-empty-20261213';
import {DUSTS} from './dust-data.mjs?v=public-511-1-nari-empty-20261213';
const gate=motionGate();
export const stopLiveMotion=()=>gate.stop();
export const liveMotionKind=()=>gate.current?.kind;
export function playLiveMotion(host,d,kind,emotion,reduced=false,preferred=false){
 if(!host||!d||d.xp<4||!host.isConnected)return false;
 const gaze=host.querySelector('.pet-gaze'),pose=host.querySelector('.pet-pose')||host.querySelector('.dust-art');
 if(!gaze||!pose)return false;
 const rank=1+Math.floor(d.xp/2),base=idleGiftFace(DUSTS.find(x=>x.id===d.id),rank);
 const plan=kind==='gift'?giftMotion(d.id,preferred,reduced):emotionMotion(d.id,emotion,reduced);
 const wasDisabled=host.disabled;
 let raf=0,animation,renderer,timer=0,token,done=false;
 const clean=()=>{if(done)return;done=true;cancelAnimationFrame(raf);clearTimeout(timer);animation?.cancel();renderer?.reset();gaze.querySelector('.gift-expression')?.remove();host.classList.remove('live-emotion');if(kind==='gift'&&host.tagName==='BUTTON')host.disabled=wasDisabled;gate.end(token);};
 token=gate.begin(kind,clean);if(!token)return false;
 host.classList.add('live-emotion');if(kind==='gift'&&!reduced&&host.tagName==='BUTTON')host.disabled=true;
 try{renderer=mountGiftFace(gaze,base,rank);
 if(reduced||!pose.animate){renderer.draw(sampleGiftFace({...plan,duration:0},base,0));const delay=motionMs(getComputedStyle(host),'star-static-expression',1100);timer=setTimeout(clean,delay);return true;}
 animation=pose.animate(plan.frames.map(f=>({...f,easing:'cubic-bezier(.42,0,.58,1)'})),{duration:plan.duration,fill:'none'});
 const tick=()=>{if(!host.isConnected)return clean();renderer.draw(sampleGiftFace(plan,base,Number(animation.currentTime)||0));raf=requestAnimationFrame(tick);};
 raf=requestAnimationFrame(tick);animation.finished.then(clean,clean);return true;
 }catch{clean();return false;}
}
