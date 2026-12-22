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
 const offsets=[[0,-1],[-1,-1],[1,-1],[-1,0],[1,0],[0,1],[-1,1],[1,1]];
 const place=(item,x,y)=>{
  groups.push({kind:item.kind,x,y,anchor:item,uids:[item.uid]});
  used.push({left:x-half,right:x+half,top:y-half,bottom:y+half});
 };
 // Reserve the preferred positions before trying either side of crowded stars.
 let pending=items;
 for(const [dx,dy] of offsets){
  pending=pending.filter(item=>{
   const sign=item.kind==='gold'?1:-1;
   const x=item.x+dx*step*sign,y=item.y+dy*step*sign;
   if(!fits(x,y))return true;
   place(item,x,y);
   return false;
  });
 }
 if(!pending.length)return groups;
 // Try smaller lateral adjustments when a wall or an installation blocks
 // the regular grid. Group only rewards of the same kind in this neighborhood.
 for(const item of pending){
  const closest=groups.filter(g=>g.kind===item.kind&&near(g.anchor,item)<=step*1.5&&near(g,item)<=step*2)
   .sort((a,b)=>near(a,item)-near(b,item))[0];
  if(closest){closest.uids.push(item.uid);continue;}
  let best=null,distance=Infinity;
  for(let i=-10;i<=10;i++)for(let j=-10;j<=10;j++){
   const r=i*i+j*j;
   if(r>100||r>=distance)continue;
   const x=item.x+i*step/4,y=item.y+j*step/4;
   if(fits(x,y)){best={x,y};distance=r;}
  }
  // A single blocked star must not move every other pickup. Try remaining
  // safe sky positions for this reward before using the room-wide fallback.
  if(!best){
   best=PICKUP_SPOTS.map(([u,v])=>({x:box.left+box.width*u/100,y:box.top+box.height*v/100}))
    .filter(p=>fits(p.x,p.y)).sort((a,b)=>near(a,item)-near(b,item))[0];
   if(!best)return null;
  }
  place(item,best.x,best.y);
 }
 return groups;
}
