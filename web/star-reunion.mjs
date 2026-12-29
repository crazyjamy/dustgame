import {level} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {growthProfiles} from './room-star-growth.mjs?v=galaxy-stories-100-20261213';
import {greetingFrames} from './star-greetings.mjs?v=galaxy-stories-100-20261213';
import {REUNION_LINES} from './reunion-lines.mjs?v=galaxy-stories-100-20261213';
import {sayLine} from './room-scoot.mjs?v=galaxy-stories-100-20261213';

// T-13: a star meets the one that greeted it first, and both remember the day.
// It reads the saved first visitor only. Nothing is saved, rewarded or moved home.
export const REUNION_LEVEL=3; // Stars talk from this level, as in room-scoot.
export const REUNION_GAP=3; // Other scenes between two reunions.
export const REUNION_REACH=440; // Longest walk between the two, in CSS pixels.

// Pass only the stars in view. Never guess a friend or call one from elsewhere.
export function reunionPairs(scene,zone){
 const options=[];
 for(const {d} of scene.values()){
  const other=d.metBy&&scene.get(d.metBy.uid)?.d;
  if(!other||other===d||other.id!==d.metBy.id)continue;
  if((d.zone??0)!==zone||(other.zone??0)!==zone)continue;
  if(level(d.xp)<REUNION_LEVEL||level(other.xp)<REUNION_LEVEL)continue;
  options.push({id:'reunion',d,other,distance:0});
 }
 return options;
}

// One reunion per pair in a visit, with room for the other scenes in between.
export function reunionTurns(){
 const met=new Set(),key=c=>c.d.uid+'/'+c.other.uid;
 let wait=0;
 return {
  open:options=>wait?[]:options.filter(c=>!met.has(key(c))),
  started(){wait=REUNION_GAP;},
  other(){if(wait)wait--;},
  finished(choice){met.add(key(choice));}
 };
}

export function reunionWords({d,other},random=Math.random){
 const pick=(star,role)=>{const lines=REUNION_LINES[growthProfiles[star.id].style][role];return lines[Math.floor(random()*lines.length)]};
 return {first:pick(other,'first'),reply:pick(d,'reply')};
}

// Stand side by side on the line between them, away from other faces.
export function meetingPlace(p,q,others,left,right){
 const side=q.x<p.x?-1:1,half=(p.r+q.r)*.7,edge=half+Math.max(p.r,q.r)+4;
 let best;
 for(const t of [.6,.5,.7,.4,.8,.3]){
  const x=Math.min(right-edge,Math.max(left+edge,p.x+(q.x-p.x)*t)),y=p.y+(q.y-p.y)*t;
  const spots=[{x:x-side*half,y},{x:x+side*half,y}];
  const cost=others.reduce((n,o)=>n+spots.reduce((m,s)=>m+Math.max(0,o.r+p.r+4-Math.hypot(s.x-o.x,s.y-o.y)),0),0);
  if(!best||cost<best.cost)best={spots,cost};
 }
 return best.spots;
}

let active=null;
export const reuniting=()=>!!active;
export const cancelReunion=()=>active?.();
export function reunite(a,b,ms,choice,language,onFinish){
 if(active||!ms||!a?.isConnected||!b?.isConnected||a===b)return false;
 const field=a.closest('.room-playfield');
 if(!field)return false;
 const box=el=>{const r=el.querySelector('.dust-body').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,r:Math.min(r.width,r.height)/2}};
 const p=box(a),q=box(b),f=field.getBoundingClientRect();
 if(!p.r||!q.r||Math.hypot(q.x-p.x,q.y-p.y)>REUNION_REACH)return false;
 const others=[...field.querySelectorAll('.room-dust[data-dust]')].filter(el=>el!==a&&el!==b&&el.querySelector('.dust-body')).map(box);
 const [sa,sb]=meetingPlace(p,q,others,Math.max(0,f.left),Math.min(innerWidth,f.right));
 const animations=[],timers=[],marks=[];
 const later=(run,t)=>timers.push(setTimeout(run,ms*t));
 const animate=(el,frames,start,duration)=>animations.push(el.animate(frames,{delay:start*ms,duration:duration*ms,easing:'ease-in-out'}));
 const stop=()=>{
  if(active!==stop)return;
  active=null;timers.forEach(clearTimeout);animations.forEach(x=>x.cancel());marks.forEach(x=>x.remove());
  field.querySelector('.scoot-words')?.remove();
  for(const el of [a,b])el.classList.remove('visit-approach','reunion-star','greeting-smile');
 };
 active=stop;
 for(const [el,from,to,leave] of [[a,p,sa,.02],[b,q,sb,.08]]){
  const home='-50% -50%',near=`calc(-50% + ${to.x-from.x}px) calc(-50% + ${to.y-from.y}px)`;
  el.classList.add('visit-approach','reunion-star');
  animate(el,[{translate:home},{translate:home,offset:leave},{translate:near,offset:.26},{translate:near,offset:.8},{translate:home}],0,1);
 }
 const lift=el=>el.querySelector('.dust-lift');
 // The first visitor greets first, as on that day. Then both do its greeting.
 animate(lift(b),greetingFrames(choice.other),.28,.15);
 animate(lift(a),greetingFrames(choice.d),.45,.15);
 for(const el of [b,a])animate(lift(el),greetingFrames(choice.other),.62,.15);
 later(()=>b.classList.add('greeting-smile'),.28);
 later(()=>a.classList.add('greeting-smile'),.4);
 for(const el of [a,b]){
  const mark=document.createElement('span');
  mark.className='visit-spark';mark.setAttribute('aria-hidden','true');mark.textContent='♡';
  el.append(mark);marks.push(mark);
  animate(mark,[{opacity:0,translate:'0 4px'},{opacity:1,offset:.32},{opacity:0,translate:'0 -12px'}],.62,.17);
 }
 const words=reunionWords(choice),at=language==='en'?1:0;
 const say=(host,line,to,start,time)=>later(()=>sayLine(field,host,line[at],{x:to.x-f.left,y:to.y-f.top},ms*time,Math.max(p.r,q.r)*1.25+6),start);
 say(b,words.first,sb,.27,.23);
 say(a,words.reply,sa,.51,.29);
 later(()=>{stop();onFinish?.();},1);
 return true;
}
