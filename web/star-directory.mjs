// A dense room shares touch targets, never balances. Each tap claims one UID.
export function nextRoomReward(entries,selectedUid){
 return entries.find(d=>d.uid===selectedUid)??entries[0];
}

// QA-022: the shared gold/sparkle pickups use one spot (gold left, sparkle right of it).
// Candidates are percentages of the room layer; the first one whose two targets (plus a gap)
// clear every blocker wins, otherwise the one with the least overlapping area.
// A 5×6 grid over the sky, nearest to the original spot (50%, 38%) first.
export const PICKUP_SPOTS=[38,30,46,22,54,14].flatMap(y=>[50,38,62,26,74].map(x=>[x,y]))
 .sort((a,b)=>Math.hypot(a[0]-50,(a[1]-38)*1.5)-Math.hypot(b[0]-50,(b[1]-38)*1.5));
export function pickupSpot(box,blockers,{size=48,step=32,gap=6,spots=PICKUP_SPOTS}={}){
 const half=size/2;
 const overlap=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
 let best=spots[0],bestScore=Infinity;
 for(const [x,y] of spots){
  const cx=box.left+box.width*x/100,cy=box.top+box.height*y/100;
  if(cx-step-half<box.left||cx+step+half>box.right||cy-half<box.top||cy+half>box.bottom)continue;
  const targets=[-step,step].map(dx=>({left:cx+dx-half-gap,right:cx+dx+half+gap,top:cy-half-gap,bottom:cy+half+gap}));
  const score=Math.round(targets.reduce((n,t)=>n+blockers.reduce((m,r)=>m+overlap(t,r),0),0));
  if(score<bestScore){best=[x,y];bestScore=score;}
  if(!score)break;
 }
 return best;
}

// Plan only the visible rewards. Keep balances and collection IDs separate even
// when several nearby stars need to take turns using one touch target.
export function localPickupPlan(box,blockers,items,size=48){
 const half=size/2,step=size+4,used=[...blockers],groups=[];
 const fits=(x,y)=>x-half>=box.left&&x+half<=box.right&&y-half>=box.top&&y+half<=box.bottom&&
  !used.some(b=>x+half+3>b.left&&x-half-3<b.right&&y+half+3>b.top&&y-half-3<b.bottom);
 const near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 // Use a star's base position, not a snapshot partway through its drift.
 // For controls on the same slot only their relative positions matter.
 function target(item,ox,oy){
  const x=item.x+ox,y=item.y+oy,drift=item.drift||0;
  const area={left:x-half+Math.min(0,drift),right:x+half+Math.max(0,drift),
   top:y-half-(drift?9:0),bottom:y+half+(drift?9:0)};
  if(area.left<box.left||area.right>box.right||area.top<box.top||area.bottom>box.bottom)return;
  if(used.some(b=>{
   if(b.uid===item.uid&&b.cx!==undefined)return x+half+2>b.cx-b.hw&&x-half-2<b.cx+b.hw&&y+half+2>b.cy-b.hh&&y-half-2<b.cy+b.hh;
   return area.right+2>b.left&&area.left-2<b.right&&area.bottom+2>b.top&&area.top-2<b.bottom;
  }))return;
  return {x,y,area};
 }
 function attach(item,{x,y,area}){
  groups.push({kind:item.kind,x,y,anchor:item,uids:[item.uid],attached:true});
  used.push({...area,uid:item.uid,cx:x,cy:y,hw:half,hh:half});
 }
 const pending=[];
 const pairs=new Map();
 for(const item of items){
  if(!pairs.has(item.uid))pairs.set(item.uid,{});
  pairs.get(item.uid)[item.kind]=item;
 }
 for(const {gold,sparkle} of pairs.values()){
  if(gold&&sparkle){
   const tryPair=(left,right,y)=>{
    const a=target(gold,left,y);
    if(!a)return false;
    const b=target(sparkle,right,y);
    if(!b)return false;
    attach(gold,a);attach(sparkle,b);
    return true;
   };
   // Straddle the birth glow instead of jumping above the speech bubble.
   if(tryPair(-step/2,step/2,-step)||tryPair(-step,step,-step)||
      tryPair(-step,step,-step*.75)||tryPair(-step,step,-step/2))continue;
   const search=(start,end,range)=>{
    for(let row=start;row<=end;row++){
     for(let i=0;i<=range*2;i++){
      const shift=i%2?-(i+1)/2:i/2;
      if(tryPair((shift-2)*step/4,(shift+2)*step/4,-row*step/4))return true;
     }
    }
    return false;
   };
   // Prefer a nearby pair to a distant row above a panel or fixture.
   const found=search(4,6,4)||tryPair(-step,step,-step/4)||tryPair(-step,step,0)||
    (gold.selected&&(search(0,6,8)||search(-4,-1,6)||search(7,10,8)||
      (box.width>=420&&search(0,10,16))||search(11,Math.ceil(box.height/(step/4)),8)));
   if(found)continue;
  }
  for(const item of [gold,sparkle]){
   if(!item)continue;
   const sign=item.kind==='gold'?-1:1;
   const side=sign*step/2;
   const offsets=gold&&sparkle
    ?[[side,-step],[2*side,-step],[2*side,0],[0,-step],[-side,-step],[-2*side,0]]
    :[[0,-step],[side,-step],[-side,-step],[2*side,0],[-2*side,0]];
   let best;
   for(const [x,y] of offsets)if((best=target(item,x,y)))break;
   if(best)attach(item,best);else pending.push(item);
  }
 }
 // Never stack controls. If local space runs out, keep a named queue per
 // currency. Its first UID is the only one a tap can collect.
 for(const item of pending){
  const same=groups.filter(g=>g.kind===item.kind);
  const closest=same.sort((a,b)=>near(a,item)-near(b,item))[0];
  if(closest&&near(closest,item)<=step*1.5&&!item.selected){
   closest.uids.push(item.uid);continue;
  }
  let best=null,distance=Infinity;
  for(let i=-6;i<=6;i++)for(let j=-6;j<=1;j++){
   const r=i*i+j*j;
   if(r>36||r>=distance)continue;
   const x=item.x+i*step/4,y=item.y+j*step/4;
   if(fits(x,y)){best={x,y};distance=r}
  }
  if(!best&&closest&&!item.selected&&(pairs.size>2||near(closest,item)<step*3)){closest.uids.push(item.uid);continue}
  if(!best){
   for(let y=box.top+half;y<=box.bottom-half;y+=step/4){
    for(let x=box.left+half;x<=box.right-half;x+=step/4){
     const r=Math.hypot(x-item.x,y-item.y);
     if(r<distance&&fits(x,y)){best={x,y};distance=r}
    }
   }
   if(!best){
    if(!closest)return null;
    closest.uids.unshift(item.uid);continue;
   }
  }
  const {x,y}=best;
  groups.push({kind:item.kind,x,y,anchor:item,uids:[item.uid]});
  used.push({left:x-half,right:x+half,top:y-half,bottom:y+half});
 }
 return groups;
}

// While the care panel is open, reserve room for the original star and
// its two touch targets. Never write the temporary position to the save.
export function dockSeat(box,panel,home,blockers){
 if(!panel||home.bottom+12<=panel.top||home.left>=panel.right||home.right<=panel.left)return null;
 const limit=panel.top-52;
 const center=(box.left+box.right)/2;
 for(const clearance of [54,80,30]){
  for(let y=limit;y>=box.top+110;y-=6){
   for(let i=0;i<=Math.ceil(box.width/12);i++){
    const x=center+(i%2?-(i+1):i)*6;
    if(x-clearance<box.left+4||x+clearance>box.right-4)continue;
    const top=y-(clearance===54?80:27);
    const bottom=y+(clearance===80?27:32);
    if(!blockers.some(b=>b!==home&&x+clearance>b.left&&x-clearance<b.right&&top<b.bottom&&bottom>b.top))return {x,y,side:clearance===80};
   }
  }
 }
 return null;
}

// A crowded automatic seat may put a reward above the whole conversation.
// Search outward for the nearest clear row, keeping the saved home untouched.
export function rewardSeat(box,home,blockers,speech){
 const clear=(x,y,w,h)=>x-w>=box.left&&x+w<=box.right&&y-h>=box.top&&y+h<=box.bottom&&
  !blockers.some(b=>b!==home&&b!==speech&&x+w>b.left&&x-w<b.right&&y+h>b.top&&y-h<b.bottom);

 let best,score=Infinity;
 for(let dy=0;dy<=Math.min(216,home.cy-box.top-80);dy+=8){
  if(dy*dy>=score)break;
  const y=home.cy-dy;
  for(let dx=-144;dx<=144;dx+=4){
   const distance=dx*dx+dy*dy,x=home.cx+dx;
   if(distance>=score||!clear(x,y,home.hw+3,home.hh+3)||!clear(x,y-52,54,26))continue;
   best={x,y};
   score=distance;
  }
 }
 return best;
}

// A shared pickup can change owner or be replaced while the finger stays put.
// Reserve through the save. A failed claim immediately releases its hit area.
export function createPickupGuard(now=()=>performance.now()){
 const interval=300;
 let recent=[];
 return async function claim(button,event,collect){
  const gold=button.dataset.collectGold;
  const uid=gold||button.dataset.dailySparkle;
  const contains=(r,x,y)=>x>=r.left&&x<r.right&&y>=r.top&&y<r.bottom;
  const {left,top,right,bottom}=button.getBoundingClientRect();
  const x=event.detail?event.clientX:(left+right)/2;
  const y=event.detail?event.clientY:(top+bottom)/2;
  // A click can be queued while the main thread is busy. Older WebKit
  // timestamps may use an epoch clock instead of performance.now().
  const current=now();
  const time=event.detail&&event.timeStamp>0&&event.timeStamp<=current?event.timeStamp:current;
  recent=recent.filter(r=>time<r.until);
  if(recent.some(r=>contains(r,x,y)&&(r.pending||r.uid!==uid||
    (event.detail&&r.gold!==!!gold&&r.other&&!contains(r.other,x,y)))))return false;
  // Preserve direct collection of both currencies. Only protect a second
  // currency if it moved under the tap while the first one was collected.
  const attr=gold?'data-daily-sparkle':'data-collect-gold';
  const other=button.closest?.('.room-playfield')?.querySelector('['+attr+'="'+uid+'"]')?.getBoundingClientRect();
  const area={uid,gold:!!gold,other,left,top,right,bottom,pending:true,until:Infinity};
  recent.push(area);
  try{
   if(!await collect())return false;
   area.until=now()+interval;
   area.pending=false;
   return true;
  }finally{
   if(area.pending)recent=recent.filter(r=>r!==area);
  }
 };
}
