// Transient room gesture. No save, reward or progression writes.
import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';
import {greetingFrames} from './star-greetings.mjs?v=galaxy-stories-100-20261213';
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
export function touchRoomStar(host,d,still,hint,state,onReturn,origin,voice){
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
 // The home seat can move with the dock. Keep the original drift, never
 // measure a new origin from the enlarged star midway through a transition.
 const driftX=rect.left+rect.width/2-room.left-host.offsetLeft;
 const driftY=rect.top+rect.height/2-room.top-host.offsetTop;
 function layout(){
  if(!panel.isConnected||!host.isConnected||!host.matches('.selected'))return cancel();
  const box=field.getBoundingClientRect(),dock=panel.getBoundingClientRect().top;
  const left=host.offsetLeft,top=host.offsetTop,width=host.offsetWidth;
  const height=prompt.isConnected?prompt.offsetHeight:0;
  const parentTop=prompt.isConnected?panel.parentNode.getBoundingClientRect().top:0;
  const center=Math.max(box.top+82,Math.min(box.top+box.height/2,dock-96));
  host.style.setProperty('--touch-x',(box.width/2-left-driftX)+'px');
  host.style.setProperty('--touch-y',(center-box.top-top-driftY)+'px');
  host.style.setProperty('--touch-scale',Math.min(2.6,Math.max(1,88/width)));
  const below=Math.min(center+66,dock-8-height);
  const inviteBelow=below>=center+40;
  if(words.isConnected){
   const y=center-58-words.offsetHeight;
   if(y<box.top+4||prompt.isConnected&&!inviteBelow)words.remove();
   else words.style.top=(y-panel.parentNode.getBoundingClientRect().top)+'px';
  }
  if(!prompt.isConnected)return;
  const y=inviteBelow?below:center-66-height;
  prompt.style.setProperty('--hint-top',(Math.max(box.top+8,y)-parentTop)+'px');
 }
 const label=host.getAttribute('aria-label');
 const veil=document.createElement('div');
 veil.className='touch-veil';
 const words=document.createElement('span');
 words.className='touch-words';
 let wordTimer;
 const prompt=document.createElement('button');
 prompt.type='button';
 prompt.className='touch-invite';
 prompt.textContent=hint;
 prompt.onclick=reply;
 veil.setAttribute('aria-hidden','true');
 // Read the initial position before changing the overlay or pickup layers.
 // ResizeObserver keeps the same calculation for later viewport changes.
 layout();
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
 let timer,young;
 const observer=new ResizeObserver(layout);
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
  clearTimeout(wordTimer);words.remove();
  if(liveMotionKind()==='pet')stopLiveMotion();
  young?.cancel();
  for(const item of pickups){
   item.inert=false;
   if(!still&&item.childElementCount&&item.isConnected)item.animate([{opacity:0},{opacity:1}],{duration:200});
  }
  observer.disconnect();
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
  observer.disconnect();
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
  clearTimeout(wordTimer);words.remove();
  const line=voice?.(reply);
  if(line){
   words.textContent=line;
   panel.parentNode.append(words);
   layout();
   wordTimer=setTimeout(()=>words.remove(),motionMs(style,'toast-read-time'))
  }
  if(rank>=3){
   if(liveMotionKind()==='pet')stopLiveMotion();
   playLiveMotion(host,d,'pet',reply?'love':'happy',still,false,{duration,hold,reply,...(reply?{}:{greeting:greetingFrames(d)})});
  }else if(!still){
   // The first tap gets this star's own greeting. The answer stays a small nod.
   const angle=rank===1?-3:-5;
   young=host.querySelector('.dust-art').animate(reply?[{rotate:'0deg'},{rotate:angle+'deg'},{rotate:'0deg'}]:greetingFrames(d),{duration,easing:'ease-in-out'});
  }
  after(duration+hold,reply?back:invite);
 }
 function invite(){
  host.dataset.touchPhase='invite';
  panel.parentNode.append(prompt);
  layout();
  observer.observe(prompt);
  host.setAttribute('aria-label',label+' · '+hint);
  after(wait,back);
 }
 function reply(){
  if(host.dataset.touchPhase!=='invite')return;
  if(document.activeElement===prompt)host.focus({preventScroll:true});
  observer.unobserve(prompt);
  prompt.remove();
  host.setAttribute('aria-label',label);
  perform(true);
 }
 host.classList.toggle('touch-young',rank<3);
 current={host,cancel,reply};
 observer.observe(field);
 observer.observe(panel);
 host.dataset.touchPhase='prepare';
 after(still?0:240,()=>perform(false));
}
