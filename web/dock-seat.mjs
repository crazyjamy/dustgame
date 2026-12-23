// QA-028 (3-40): while the care panel is open, reserve room for the selected star
// and its touch targets above the panel. Never write the temporary position to the save.
// Same search as the test build's star-directory.mjs dockSeat (codex/vercel-preview 9edb5e2).
// A separate module so a cached star-directory.mjs from an earlier release cannot miss the export.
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
