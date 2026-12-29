// QA-045: automatic star spots are planned without knowing the screen size, so on a phone a star
// could stand under Nari, Moa, Lumi, the placement button or a birth slot, and tapping it opened
// them instead.
// A star that would be covered is shown at the nearest clear spot. Display only: saved spots,
// friendships and favourite places keep using roomSpot, and hand-placed stars are never moved.
const GAP=6,NEAR=44,CORE=6;
export function clearSpot({x,y},{half,blockers,others=[],width,height}){
 // The birth light and its slots share the sky with the stars. They only have to leave the middle
 // of a star free to tap (core), so the usual gathering around the light stays as it was.
 const hits=(px,py)=>blockers.some(b=>{const r=(b.core?CORE:half)+GAP;return px+r>b.left&&px-r<b.right&&py+r>b.top&&py-r<b.bottom;});
 if(!hits(x,y))return {x,y};
 // Do not crowd another star more than the first spot did.
 const floors=others.map(o=>[o,Math.min(NEAR,Math.hypot(x-o.x,y-o.y))]);
 const reach=Math.max(width,height)/2;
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
 return {x,y};
}
