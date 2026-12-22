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
