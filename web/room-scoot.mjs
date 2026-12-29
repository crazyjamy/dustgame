import {motionMs} from './motion-time.mjs?v=galaxy-stories-100-20261213';
import {escapeText as esc} from './story-text.mjs?v=galaxy-stories-100-20261213';
import {SCOOT_LINES} from './scoot-lines.mjs?v=galaxy-stories-100-20261213';

// 위쪽 별과, 재료 자리 가까이에 있는 별의 말풍선은 아래로 내린다.
export const speechBelow=(y,slots)=>y<28||slots&&y<70;

// T-20: a star that covers another one steps aside. This only changes where the
// star is shown. Saved spots, friendships and favourite places keep using roomSpot.
const HIT=22, ROOM=8, MOVERS=3;
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const need=(a,b)=>Math.max(HIT,(a.size+b.size)*.45);

// The selected star keeps its place, then the ones the player placed by hand.
const stays=(a,b)=>Number(b.selected)-Number(a.selected)||Number(b.placed)-Number(a.placed)||a.uid-b.uid;

// A large automatic grid is tight everywhere. Only make room around the selected
// star and hand-placed stars there, instead of setting the whole grid in motion.
function crowded(a,b,at,dense){
 if(dense&&!a.selected&&!b.selected&&!a.placed&&!b.placed)return false;
 return gap({...a,...at},b)<need(a,b);
}

function findSpot(star,others,{width,height,dense,blocked=[],soft=[]},room=ROOM){
 const reach=Math.max(48,star.size*2.4),edge=Math.max(16,star.size/2+4);
 // Clear the stars it was covering without crowding anyone else more than before.
 const floors=others.map(o=>{
  const now=gap(star,o),least=need(star,o);
  return [o,now<least?least+room:Math.min(least+(dense?0:room),now)];
 });
 let best=null;
 for(let r=6;r<=reach;r+=4)for(let i=0;i<24;i++){
  const angle=i*Math.PI/12,x=star.x+Math.cos(angle)*r,y=star.y+Math.sin(angle)*r,p={x,y};
  if(x<edge||x>width-edge||y<edge||y>height-edge)continue;
  const hits=b=>x>b.left-HIT&&x<b.right+HIT&&y>b.top-HIT&&y<b.bottom+HIT;
  if(blocked.some(hits))continue;
  if(floors.some(([o,least])=>gap(p,o)<least-1e-6))continue;
  const cost=r+Math.abs(y-star.y)*.5+(soft.some(hits)?16:0);
  if(!best||cost<best.cost)best={x,y,cost};
 }
 return best&&{x:best.x,y:best.y};
}

// stars: {uid,x,y,size,selected,placed,home:{x,y}} in room pixels. home is the
// spot without any stepping aside; x and y are where the star is shown now.
export function scootMoves(list,{dense=false,...room}){
 const stars=list.map(s=>({...s})),moves=[];
 for(const s of [...stars].sort(stays)){
  if(s.selected||gap(s,s.home)<1)continue;
  if(stars.some(o=>o!==s&&crowded(s,o,s.home,dense)))continue;
  Object.assign(s,s.home);moves.push({uid:s.uid,...s.home,home:true});
 }
 const settled=[];
 for(const s of [...stars].sort(stays)){
  const covers=settled.some(o=>crowded(s,o,null,dense));
  settled.push(s);
  if(!covers||s.selected||moves.some(m=>m.uid===s.uid)||moves.filter(m=>!m.home).length>=MOVERS)continue;
  const others=stars.filter(o=>o!==s),area={...room,dense};
  // A packed corner may only have room to stop covering the other star.
  const spot=findSpot(s,others,area)||findSpot(s,others,area,1);
  if(!spot)continue;
  Object.assign(s,spot);moves.push({uid:s.uid,...spot,home:false});
 }
 return moves;
}

// Percent positions by star. An entry only counts while its home spot is unchanged,
// so moving, merging or rearranging a star drops it without any clean-up call.
const shown=new Map();
const same=(a,b)=>Math.abs(a.x-b.x)<.05&&Math.abs(a.y-b.y)<.05;
export function shownSpot(uid,home){
 const entry=shown.get(uid);
 if(entry&&!same(entry.home,home)){shown.delete(uid);return home;}
 return entry?.at||home;
}
export const resetScoot=()=>{shown.clear();spoken.clear();pending='';};

const spoken=new Set(),running=new Set();
let pending='',quietUntil=0,wordTimer;
const slotOf=host=>host.nextElementSibling?.matches('.gold-slot')?host.nextElementSibling:null;

export function cancelScoot(host=null){
 for(const run of [...running]){
  if(host&&run.host!==host)continue;
  if(host){
   // Stop under the finger: keep the star exactly where it is drawn now.
   const field=host.closest('.room-playfield').getBoundingClientRect(),k=run.progress();
   const at={x:run.to.x-run.dx*(1-k)*100/field.width,y:run.to.y-run.dy*(1-k)*100/field.height};
   shown.set(run.uid,{home:run.home,at});
   run.anchor(at);
  }
  run.stop();
 }
}

// clear keeps the line off a speaker that is moving while it talks.
export function sayLine(field,host,text,target,ms,clear=0){
 field.querySelector('.scoot-words')?.remove();
 clearTimeout(wordTimer);
 const el=document.createElement('span');
 el.className='scoot-words';el.setAttribute('aria-hidden','true');el.textContent=text;
 field.append(el);
 const box=field.getBoundingClientRect(),w=el.offsetWidth,h=el.offsetHeight;
 const rects=[...field.querySelectorAll('.room-dust .dust-body,.galaxy-portal,.birth-glow,.room-dust.selected .life-bubble,button:not(.room-dust)')]
  .map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height)
  .map(r=>({left:r.left-box.left,right:r.right-box.left,top:r.top-box.top,bottom:r.bottom-box.top}));
 const base=Math.max(6,Math.min(box.width-w-6,target.x-w/2));
 let best;
 for(const x of [base,Math.max(6,base-w/3),Math.min(box.width-w-6,base+w/3)])for(const lift of [20,32,46,62,80].filter(n=>n>=Math.min(80,clear))){
  for(const y of [target.y-lift-h,target.y+lift]){
   if(y<6||y+h>box.height-6)continue;
   const cost=rects.reduce((n,r)=>n+(x<r.right&&x+w>r.left&&y<r.bottom&&y+h>r.top?100:0),0)+lift+(y>target.y?18:0)+Math.abs(x-base)*.8;
   if(!best||cost<best.cost)best={x,y,cost,below:y>target.y};
  }
 }
 if(!best){el.remove();return;}
 el.style.left=best.x+'px';el.style.top=best.y+'px';
 // The tail points at the speaker even when the line has to sit to one side.
 el.dataset.below=String(best.below);
 el.style.setProperty('--tail-x',Math.max(14,Math.min(w-14,target.x-best.x))+'px');
 wordTimer=setTimeout(()=>el.remove(),ms);
}

// Called from the two-second life tick while the room is idle. speakers maps the
// stars old enough to talk (uid) to their species; younger stars step aside quietly.
export function tickScoot({field,homes,selectedUid,placed,speakers,dense,quiet,language,onMove}){
 if(running.size)return;
 const box=field.getBoundingClientRect(),{width,height}=box;
 if(!width||!height)return;
 const px=p=>({x:p.x*width/100,y:p.y*height/100});
 const hosts=new Map(),stars=[];
 for(const host of field.querySelectorAll('.room-dust[data-dust]:not([data-beyond])')){
  const uid=Number(host.dataset.dust),home=homes.get(uid);
  if(!home)continue;
  // The reward seat of the selected star is temporary too; measure where it is.
  const seat=host.hasAttribute('data-dock-seat')&&{x:parseFloat(host.style.getPropertyValue('--seat-x')),y:parseFloat(host.style.getPropertyValue('--seat-y'))};
  const at=seat||px({x:parseFloat(host.style.left),y:parseFloat(host.style.top)});
  const body=host.querySelector('.dust-body>path')?.getBoundingClientRect();
  hosts.set(uid,host);
  stars.push({uid,...at,size:Math.min(host.offsetWidth,body?.width||0),selected:uid===selectedUid,placed:placed.has(uid),home:shown.has(uid)?px(home):{x:at.x,y:at.y}});
 }
 const rects=selector=>[...field.querySelectorAll(selector)].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height)
  .map(r=>({left:r.left-box.left,right:r.right-box.left,top:r.top-box.top,bottom:r.bottom-box.top}));
 const moves=scootMoves(stars,{width,height,dense,
  blocked:rects('button:not(.room-dust,.decor,[data-pickup-key],.daily-sparkle,.gold-bubble),a[href]'),
  soft:rects('.decor')});
 // Wait for a second look, so a star that is only passing by does not react.
 const key=moves.map(m=>m.uid+(m.home?'h':'s')).join();
 if(!key||key!==pending){pending=key;return;}
 pending='';
 const style=getComputedStyle(field),beat=motionMs(style,'duration-extra-long4',1000);
 const now=Date.now(),talker=now<quietUntil?null:moves.find(m=>!m.home&&speakers.has(m.uid)&&!spoken.has(m.uid));
 for(const move of moves){
  const host=hosts.get(move.uid),slot=slotOf(host),home=homes.get(move.uid);
  const from=stars.find(s=>s.uid===move.uid);
  const to={x:move.x*100/width,y:move.y*100/height};
  const anchor=p=>{for(const el of [host,slot])if(el){el.style.left=p.x+'%';el.style.top=p.y+'%';el.style.setProperty('--room-x',p.x+'cqw');el.dataset.speechBelow=String(speechBelow(p.y,!!field.querySelector('.birth-slot')));}};
  if(move.home)shown.delete(move.uid);else shown.set(move.uid,{home,at:to});
  anchor(to);
  if(quiet)continue;
  const dx=move.x-from.x,dy=move.y-from.y,delay=move===talker?beat*.7:0;
  const frames=[{translate:-dx+'px '+-dy+'px'},{translate:'0px 0px'}];
  const options={duration:beat*2.4,delay,fill:'backwards',easing:style.getPropertyValue('--motion-easing-gesture').trim()||'ease-in-out',composite:'add'};
  const animations=[host,slot].filter(Boolean).map(el=>el.animate(frames,options));
  host.classList.add('scooting');
  const run={uid:move.uid,host,home,to,dx,dy,anchor,
   progress:()=>animations[0].effect.getComputedTiming().progress??0,
   stop(){if(!running.delete(run))return;for(const a of animations)a.cancel();host.classList.remove('scooting');}};
  running.add(run);
  animations[0].finished.then(()=>{run.stop();if(host.isConnected&&!running.size)onMove();},()=>{});
 }
 if(talker){
  spoken.add(talker.uid);quietUntil=now+beat*24;
  sayLine(field,hosts.get(talker.uid),SCOOT_LINES[speakers.get(talker.uid)][language==='en'?1:0],talker,beat*4.2);
 }
 if(quiet)onMove();
}
