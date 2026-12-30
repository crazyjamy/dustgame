// QA-045: automatic star spots are planned without knowing the screen size, so on a phone a star
// could stand under Nari, Moa, Lumi, the placement button or a birth slot, and tapping it opened
// them instead.
// A star that would be covered is shown at the nearest clear spot. Display only: saved spots,
// friendships and favourite places keep using roomSpot, and hand-placed stars are never moved.
// QA-051: the new spot must also leave the middle of each decoration free (avoid), or a star that
// stepped away from Nari could land on the Navigation Beacon and take its taps. Avoid only steers
// where a moved star goes: a star that was not covered keeps its spot, even beside a decoration.
const GAP=6,NEAR=44,CORE=6;
export function clearSpot({x,y},{half,blockers,avoid=[],others=[],width,height}){
 // The birth light and its slots share the sky with the stars. They only have to leave the middle
 // of a star free to tap (core), so the usual gathering around the light stays as it was.
 const hitsAny=list=>(px,py)=>list.some(b=>{const r=(b.core?CORE:half)+GAP;return px+r>b.left&&px-r<b.right&&py+r>b.top&&py-r<b.bottom;});
 if(!hitsAny(blockers)(x,y))return {x,y};
 // Do not crowd another star more than the first spot did.
 const floors=others.map(o=>[o,Math.min(NEAR,Math.hypot(x-o.x,y-o.y))]);
 const reach=Math.max(width,height)/2;
 // With no spot that also clears the decorations, a spot clear of the buttons is still better.
 for(const hits of (avoid.length?[hitsAny([...blockers,...avoid]),hitsAny(blockers)]:[hitsAny(blockers)])){
  for(const friendly of [true,false]){
   for(let r=2;r<=reach;r+=2){
    let best=null;
    for(let i=0;i<32;i++){
     const angle=i*Math.PI/16,px=x+Math.cos(angle)*r,py=y+Math.sin(angle)*r;
     if(px<half||px>width-half||py<half||py>height-half||hits(px,py))continue;
     if(friendly&&floors.some(([o,least])=>Math.hypot(px-o.x,py-o.y)<least-1e-6))continue;
     const room=Math.min(Infinity,...others.map(o=>Math.hypot(px-o.x,py-o.y)));
     if(!best||room>best.room)best={x:px,y:py,room};
    }
    if(best)return {x:best.x,y:best.y};
   }
  }
 }
 return {x,y};
}
// QA-051: the middle half of a decoration, which a moved star must not cover.
export function decorCore(r){
 const w=(r.right-r.left)/4,h=(r.bottom-r.top)/4,cx=(r.left+r.right)/2,cy=(r.top+r.bottom)/2;
 return {left:cx-w,right:cx+w,top:cy-h,bottom:cy+h};
}
