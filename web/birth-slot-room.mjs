// QA-044: the three birth slots sit on fixed spots around the birth light, and a placed decor
// (the Solar Wind Detector by default on small screens) can sit under one of them. Then a tap on
// the decor opened the material picker. A slot that overlaps a decor or another room control steps
// to the nearest clear spot inside the room; with nothing in the way it stays where it is.
const hits=(r,blockers,gap)=>blockers.some(b=>r.left<b.right+gap&&r.right>b.left-gap&&r.top<b.bottom+gap&&r.bottom>b.top-gap);
export function birthSlotNudge(slot,blockers,bounds,{gap=4,step=4,max=64}={}){
 if(!hits(slot,blockers,gap))return [0,0];
 const cx=(slot.left+slot.right)/2,cy=(slot.top+slot.bottom)/2;
 const near=blockers.filter(b=>hits(slot,[b],gap));
 const bx=near.reduce((n,b)=>n+(b.left+b.right)/2,0)/near.length,by=near.reduce((n,b)=>n+(b.top+b.bottom)/2,0)/near.length;
 const sx=cx>=bx?1:-1,sy=cy>=by?1:-1;
 for(let d=step;d<=max;d+=step){
  for(const [dx,dy] of [[sx*d,0],[0,sy*d],[-sx*d,0],[0,-sy*d]]){
   const r={left:slot.left+dx,right:slot.right+dx,top:slot.top+dy,bottom:slot.bottom+dy};
   if(r.left<bounds.left||r.right>bounds.right||r.top<bounds.top||r.bottom>bounds.bottom)continue;
   if(!hits(r,blockers,gap))return [dx,dy];
  }
 }
 return [0,0];
}
