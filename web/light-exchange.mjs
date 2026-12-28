// lifeScene already applies the friend distance, storage, expedition and zone rules.
// Reuse its pairs rather than doing a second neighbour search in a full room.
export function lightPairs(scene,zone){
 const options=[],seen=new Set();
 for(const {d,pair} of scene.values()){
  const other=pair?.other;
  if(!other||d.uid===other.uid||(d.zone??0)!==zone||scene.get(other.uid)?.d!==other||(other.zone??0)!==zone)continue;
  const key=[Math.min(d.uid,other.uid),Math.max(d.uid,other.uid)].join('/');
  if(seen.has(key))continue;
  seen.add(key);
  options.push({id:'light',d,other,distance:0});
 }
 return options;
}

// A soft stroke with a fading tail. No collectible sprite, button or touch target.
let stop;
export const exchanging=()=>!!stop;
export const cancelExchange=()=>stop?.();
export function exchange(a,b,ms){
 if(stop||!ms||!a?.isConnected||!b?.isConnected||a===b)return false;
 const hosts=[a,b],points=hosts.map(host=>{
  const r=host.querySelector('.dust-body').getBoundingClientRect();
  return {x:r.left+r.width/2,y:r.top+r.height/2,r:Math.min(r.width,r.height)/2};
 });
 const [p,q]=points,dx=q.x-p.x,dy=q.y-p.y,len=Math.hypot(dx,dy);
 if(len<Math.max(22,(p.r+q.r)*.8)||points.some(v=>!v.r||v.x<0||v.y<0||v.x>innerWidth||v.y>innerHeight))return false;
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.classList.add('light-exchange');svg.setAttribute('aria-hidden','true');
 document.body.append(svg);
 const animations=[],timers=[];
 const later=(f,t)=>timers.push(setTimeout(f,ms*t));
 const animate=(el,frames,start,duration)=>animations.push(el.animate(frames,{duration:duration*ms,delay:start*ms,easing:'ease-in-out'}));
 stop=()=>{
  stop=null;timers.forEach(clearTimeout);animations.forEach(x=>x.cancel());svg.remove();
  for(const el of hosts)el.classList.remove('light-friend','greeting-smile');
 };
 for(const el of hosts)el.classList.add('light-friend');
 const side=dx<0?-1:1;
 const bend=Math.min(78,Math.max(52,len*.9));
 function send(from,to,sign,delay,color){
  const cx=(p.x+q.x)/2+dy/len*bend*sign,cy=(p.y+q.y)/2-dx/len*bend*sign;
  // Keep both faces clear even when neighbours nearly touch.
  function edge(v){
   const gain=Math.min(.42,v.r*.92/Math.hypot(cx-v.x,cy-v.y));
   return [v.x+(cx-v.x)*gain,v.y+(cy-v.y)*gain].join(' ');
  }
  for(const [width,tail,opacity,ink] of [[11,.32,.14,color],[5,.23,.68,color],[2,.13,1,'white']]){
   const path=document.createElementNS(svg.namespaceURI,'path');
   path.setAttribute('d','M'+edge(from)+' Q'+cx+' '+cy+' '+edge(to));
   path.setAttribute('pathLength','1');path.setAttribute('stroke',ink);
   path.setAttribute('stroke-width',width);path.setAttribute('stroke-dasharray',tail+' 2');
   path.style.opacity='0';svg.append(path);
   animate(path,[{strokeDashoffset:String(tail),opacity:0},{offset:.24,opacity},{offset:.76,opacity},{strokeDashoffset:'-1',opacity:0}],delay,.30);
  }
 }
 send(p,q,side,.07,'#8ce5f4');
 send(q,p,-side,.45,'#e2beff');
 const rest={rotate:'0deg',translate:'0 0'};
 animate(a,[rest,{rotate:side*11+'deg',translate:side*3+'px -2px'},rest],0,.23);
 animate(b,[rest,{rotate:-side*9+'deg',translate:'0 -7px'},rest],.31,.22);
 later(()=>b.classList.add('greeting-smile'),.35);
 later(()=>b.classList.remove('greeting-smile'),.55);
 animate(a,[rest,{rotate:-side*6+'deg',translate:'0 -5px'},rest],.72,.27);
 later(()=>a.classList.add('greeting-smile'),.74);
 later(cancelExchange,1);
 return true;
}
