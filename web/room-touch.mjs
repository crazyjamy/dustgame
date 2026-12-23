// Transient room gesture. No save, reward or progression writes.
import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';
import {playLiveMotion,stopLiveMotion,liveMotionKind} from './live-star-motion.mjs?v=galaxy-stories-100-20261213';

import {nearestFriend,neighborMotion} from './room-neighbor.mjs?v=galaxy-stories-100-20261213';

let current,pending;
export function cancelNeighbor(){
 clearTimeout(pending);
 pending=null;
 if(liveMotionKind()==='idle'&&document.querySelector('.neighbor-reply'))stopLiveMotion();
}
function afterReply(state,host,d,still){
 if(!state||document.hidden||!host.isConnected)return;
 const field=host.closest('.room-playfield');
 const panel=field.querySelector('#dustPopup .care-dock');
 if(!panel)return;
 function pick(){
  if(document.hidden||liveMotionKind()||!host.matches('.selected')||!panel.isConnected)return;
  const hosts=new Map([...field.querySelectorAll('.room-dust')].map(el=>[Number(el.dataset.dust),el]));
  const bottom=panel.getBoundingClientRect().top;
  const friend=nearestFriend(state,d.uid,uid=>{
   const el=hosts.get(uid);
   if(!el||el.matches('.character-active,.press-pending,.moving-item,.happy,.rubbing,.live-emotion'))return false;
   const box=el.getBoundingClientRect();
   return box.width>0&&box.height>0&&box.top>=0&&box.bottom<=bottom;
  });
  if(!friend)return;
  const other=hosts.get(friend.uid);
  const a=host.getBoundingClientRect(),b=other.getBoundingClientRect();
  const direction=a.left+a.width/2>=b.left+b.width/2?1:-1;
  return {friend,other,motion:neighborMotion(friend,direction,hosts.size>9)};
 }
 const first=pick();
 if(!first)return;
 pending=setTimeout(()=>{
  pending=null;
  const next=pick();
  if(!next||next.other!==first.other)return;
  const {friend,other,motion}=next;
  playLiveMotion(other,friend,'idle','happy',still,false,{neighbor:motion,duration:still?850:motion.duration});
 },first.motion.delay);
}
export function cancelRoomTouch(){
 cancelNeighbor();
 current?.cancel();
}
export function touchRoomStar(host,d,still,hint,state,onReturn,origin){
 if(!host||!d||host.dataset.dust!==String(d.uid))return;
 if(current?.host===host){current.reply();return}
 cancelRoomTouch();
 if(['gift','story'].includes(liveMotionKind()))return;
 stopLiveMotion();
 const field=host.closest('.room-playfield'),panel=field?.querySelector('#dustPopup .care-dock');
 if(!panel)return;
 const style=getComputedStyle(host),rank=1+Math.floor(d.xp/2);
 const wait=motionMs(style,'pet-invite-window',2600);
 const staticReply=motionMs(style,'pet-reply-display',850);
 const pace=rank===6?1.25:1;
 const rect=host.getBoundingClientRect(),room=field.getBoundingClientRect();
 const dx=room.left+room.width/2-rect.left-rect.width/2;
 const dy=Math.max(room.top+82,Math.min(room.top+room.height*.5,panel.getBoundingClientRect().top-96))-rect.top-rect.height/2;
 const label=host.getAttribute('aria-label');
 const veil=document.createElement('div');
 veil.className='touch-veil';
 const prompt=document.createElement('button');
 prompt.type='button';
 prompt.className='touch-invite';
 prompt.textContent=hint;
 prompt.onclick=reply;
 veil.setAttribute('aria-hidden','true');
 const pickups=[...field.querySelectorAll('.daily-sparkle-drops:not([inert]),.gold-slot:not([inert])')];
 for(const item of pickups){
  item.inert=true;
  if(!still&&item.childElementCount)item.animate([{opacity:1},{opacity:0}],{duration:240});
 }
 field.append(veil);
 field.classList.toggle('touch-still',still);
 field.classList.add('touch-focus');
 // The dock can change the return position. Start at the point actually tapped.
 if(origin&&!still&&host.hasAttribute('data-dock-seat')){
  host.style.setProperty('--touch-from-x',(origin.left+origin.width/2-rect.left-rect.width/2)+'px');
  host.style.setProperty('--touch-from-y',(origin.top+origin.height/2-rect.top-rect.height/2)+'px');
 }
 host.style.setProperty('--touch-x',dx+'px');
 host.style.setProperty('--touch-y',dy+'px');
 host.style.setProperty('--touch-scale',Math.min(2.6,Math.max(1,88/rect.width)));
 let timer,young,observer;
 function after(ms,fn){
  clearTimeout(timer);
  timer=setTimeout(()=>{
   if(!host.isConnected||!host.matches('.selected')||!panel.isConnected)return cancel();
   fn();
  },ms);
 }
 function cancel(){
  if(current?.host!==host)return;
  current=null;
  clearTimeout(timer);
  if(liveMotionKind()==='pet')stopLiveMotion();
  young?.cancel();
  for(const item of pickups){
   item.inert=false;
   if(!still&&item.childElementCount&&item.isConnected)item.animate([{opacity:0},{opacity:1}],{duration:200});
  }
  observer?.disconnect();
  prompt.remove();
  veil.remove();
  field.classList.remove('touch-focus','touch-still');
  delete host.dataset.touchPhase;
  host.classList.remove('touch-young');

  host.setAttribute('aria-label',label);
  for(const key of ['x','y','scale','from-x','from-y'])host.style.removeProperty('--touch-'+key);
 }
 function back(){
  const answered=host.dataset.touchPhase==='reply';
  if(document.activeElement===prompt)host.focus({preventScroll:true});
  observer?.disconnect();
  prompt.remove();
  host.dataset.touchPhase='return';
  after(still?0:340*pace,()=>{
   cancel();
   onReturn?.();
   if(answered)afterReply(state,host,d,still);
  });
 }
 function perform(reply){
  const duration=still?staticReply:reply?1450*pace:1450;
  const hold=reply&&!still?380*pace:0;
  host.dataset.touchPhase=reply?'reply':'greet';
  if(rank>=3){
   if(liveMotionKind()==='pet')stopLiveMotion();
   playLiveMotion(host,d,'pet',reply?'love':'happy',still,false,{duration,hold,reply});
  }else if(!still){
   const angle=(rank===1?3:5)*(reply?-1:1);
   young=host.querySelector('.dust-art').animate([{rotate:'0deg'},{rotate:angle+'deg'},{rotate:'0deg'}],{duration,easing:'ease-in-out'});
  }
  after(duration+hold,reply?back:invite);
 }
 function invite(){
  host.dataset.touchPhase='invite';
  panel.parentNode.append(prompt);
  // Measure after the dock's entrance and text wrapping have settled.
  function placeHint(){
   const star=host.getBoundingClientRect();
   const center=star.top+star.height/2;
   const height=prompt.offsetHeight;
   const bottom=panel.getBoundingClientRect().top-8;
   const top=field.getBoundingClientRect().top+8;
   const y=center+66+height<=bottom?center+66:center-66-height;
   prompt.style.setProperty('--hint-top',(Math.max(top,y)-panel.parentNode.getBoundingClientRect().top)+'px');
  }
  placeHint();
  observer=new ResizeObserver(placeHint);
  observer.observe(field);
  observer.observe(panel);
  observer.observe(prompt);
  host.setAttribute('aria-label',label+' · '+hint);
  after(wait,back);
 }
 function reply(){
  if(host.dataset.touchPhase!=='invite')return;
  if(document.activeElement===prompt)host.focus({preventScroll:true});
  observer?.disconnect();
  prompt.remove();
  host.setAttribute('aria-label',label);
  perform(true);
 }
 host.classList.toggle('touch-young',rank<3);
 current={host,cancel,reply};
 host.dataset.touchPhase='prepare';
 after(still?0:240,()=>perform(false));
}
