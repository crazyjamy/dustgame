import {getDust} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {growthProfiles} from './room-star-growth.mjs?v=galaxy-stories-100-20261213';
import {starLight} from './star-art.mjs?v=galaxy-stories-100-20261213';

// The same colour ramp and expressions as the resident artwork.
// [beat, tilt toward friend, horizontal step, lift]
const beats={
 content:[[.35,5,1,1],[.58,10,2,-2],[.78,5,1,1]],
 wink:[[.27,-4,0,1],[.53,13,3,4],[.76,7,2,1]],
 blush:[[.28,-9,-3,-1],[.52,-6,-2,0],[.79,6,1,2]],
 joy:[[.22,4,0,-2],[.47,-8,1,9],[.67,3,0,0],[.83,6,1,3]],
 sleep:[[.35,3,0,-1],[.61,10,1,-3],[.85,5,1,0]]
};
export function lightProfile(id){
 const {color,rarity}=getDust(id),{style}=growthProfiles[id];
 const ramp=starLight(color,rarity);
 // Dark stars carry the lavender reflection from the lower edge of their art.
 const dark=color.slice(1).match(/../g).every(hex=>parseInt(hex,16)<140);
 return {color,ink:dark?ramp[2][1]:color,style,beats:beats[style]};
}

// QA-042: automatic places are about 20 apart, wider than the 14 used for a
// friendship. Without a friend in the scene, light may reach the nearest star.
export const LIGHT_REACH=30;
function nearestStar(scene,v,zone){
 let best=null,gap=LIGHT_REACH;
 for(const x of scene.values()){
  if(x===v||(x.d.zone??0)!==zone||!x.world||!v.world)continue;
  const far=Math.hypot(x.world.x-v.world.x,x.world.y-v.world.y);
  if(far<=gap&&(!best||far<gap)){best=x.d;gap=far;}
 }
 return best;
}
// lifeScene already applies the storage, expedition and zone rules. Pass only
// the stars in view, so a friend beyond the edge does not take the turn.
// This pair is for the scene alone: friendships, stories and journal keep 14.
export function lightPairs(scene,zone){
 const options=[],seen=new Set();
 for(const v of scene.values()){
  const {d,pair}=v;
  if((d.zone??0)!==zone)continue;
  const friend=pair?.other,here=friend&&friend.uid!==d.uid&&scene.get(friend.uid)?.d===friend&&(friend.zone??0)===zone;
  const other=here?friend:nearestStar(scene,v,zone);
  if(!other)continue;
  const key=[Math.min(d.uid,other.uid),Math.max(d.uid,other.uid)].join('/');
  if(seen.has(key))continue;
  seen.add(key);
  options.push({id:'light',d,other,distance:0});
 }
 return options;
}

// A soft stroke with a fading tail. No collectible sprite, button or touch target.
const active=new Set();
export const exchanging=()=>active.size>0;
export const cancelExchange=()=>{for(const stop of active)stop()};
export function exchange(a,b,ms,pair){
 if(active.size>=2||!ms||!a?.isConnected||!b?.isConnected||a===b)return false;
 if([a,b].some(el=>el.matches('.light-friend,.ring-rider')))return false;
 const hosts=[a,b],points=hosts.map(host=>{
  const r=host.querySelector('.dust-body').getBoundingClientRect();
  return {x:r.left+r.width/2,y:r.top+r.height/2,r:Math.min(r.width,r.height)/2};
 });
 const [p,q]=points,dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy);
 if(len<Math.max(22,(p.r+q.r)*.8)||points.some(v=>!v.r||v.x<0||v.y<0||v.x>innerWidth||v.y>innerHeight))return false;
 const first=lightProfile(pair.d.id),reply=lightProfile(pair.other.id);
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.classList.add('light-exchange');svg.setAttribute('aria-hidden','true');
 document.body.append(svg);
 const animations=[],timers=[];
 function restFace(el){
  el.classList.remove('greeting-smile');
  delete el.dataset.lightReply;
  el.querySelector('.light-cheeks')?.remove();
 }
 const later=(f,t)=>timers.push(setTimeout(f,ms*t));
 const animate=(el,frames,start,duration)=>animations.push(el.animate(frames,{duration:duration*ms,delay:start*ms,easing:'ease-in-out'}));
 const stop=()=>{
  active.delete(stop);timers.forEach(clearTimeout);animations.forEach(x=>x.cancel());svg.remove();
  for(const el of hosts){
   el.classList.remove('light-friend');
   restFace(el);
  }
 };
 for(const el of hosts)el.classList.add('light-friend');
 const side=dx<0?-1:1;
 const bend=Math.min(78,Math.max(52,len*.9));
 function send(from,to,sign,delay,profile){
  const cx=(p.x+q.x)/2+dy/len*bend*sign,cy=(p.y+q.y)/2-dx/len*bend*sign;
  // Keep both faces clear even when neighbours nearly touch.
  function edge(v){
   const gain=Math.min(.42,v.r*.92/Math.hypot(cx-v.x,cy-v.y));
   return [v.x+(cx-v.x)*gain,v.y+(cy-v.y)*gain].join(' ');
  }
  for(const [width,tail,opacity,ink] of [[12,.36,.22,profile.ink],[5,.28,.95,profile.ink],[1.5,.12,.94,'white']]){
   const path=document.createElementNS(svg.namespaceURI,'path');
   path.setAttribute('d','M'+edge(from)+' Q'+cx+' '+cy+' '+edge(to));
   path.setAttribute('pathLength','1');path.setAttribute('stroke',ink);
   path.setAttribute('stroke-width',width);path.setAttribute('stroke-dasharray',tail+' 2');
   path.style.opacity='0';svg.append(path);
   animate(path,[{strokeDashoffset:String(tail),opacity:0},{offset:.24,opacity},{offset:.76,opacity},{strokeDashoffset:'-1',opacity:0}],delay,.30);
  }
 }
 send(p,q,side,.07,first);
 send(q,p,-side,.45,reply);
 const rest={rotate:'0deg',translate:'0 0'};
 function respond(host,profile,direction,start,duration){
  const frames=profile.beats.map(([offset,tilt,x,y])=>({offset,rotate:direction*tilt+'deg',translate:direction*x+'px '+(-y)+'px'}));
  animate(host.querySelector('.dust-lift'),[rest,...frames,rest],start,duration);
  later(()=>{
   host.dataset.lightReply=profile.style;
   if(profile.style==='blush'){
    host.querySelector('.pet-gaze')?.insertAdjacentHTML('beforeend','<g class="light-cheeks" fill="#e76588" opacity=".72"><ellipse cx="35" cy="55" rx="5" ry="3"/><ellipse cx="65" cy="55" rx="5" ry="3"/></g>');
   }
   host.classList.add('greeting-smile');
  },start+.035);
  later(()=>restFace(host),start+duration);
 }
 animate(a.querySelector('.dust-lift'),[rest,{rotate:side*9+'deg',translate:side*3+'px -2px'},rest],0,.23);
 respond(b,reply,-side,.31,.27);
 respond(a,first,side,.71,.285);
 active.add(stop);
 later(stop,1);
 return true;
}
