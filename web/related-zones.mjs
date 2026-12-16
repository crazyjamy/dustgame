// Optional, non-mutating recommendation for the current crowded zone.
// Existing occupied zones and every explicit position remain untouched.
import {currentZone,zoneCount,starZone,propZone,placedProps,setStarZone,setPropZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {lifeScene} from './dust-life.mjs?v=galaxy-stories-100-20261213';
export function relatedZonePlan(s){
 const active=currentZone(s),scene=lifeScene(s),local=[...scene.values()].filter(v=>starZone(v.d)===active);
 const props=placedProps(s),empty=Array.from({length:zoneCount(s.roomLevel)},(_,z)=>z).filter(z=>z!==active&&!s.dusts.some(d=>starZone(d)===z)&&!props.some(id=>propZone(s,id)===z));
 if(local.length<=9||!empty.length)return null;
 const localProps=new Set(props.filter(id=>propZone(s,id)===active));
 const favoriteGroups=new Map(),groups=[];
 for(const v of local){
  const id=v.profile.favorite.id;
  if(localProps.has(id)){
   if(!favoriteGroups.has(id)){const g={uids:[],props:[id]};favoriteGroups.set(id,g);groups.push(g);}
   favoriteGroups.get(id).uids.push(v.d.uid);
  }else groups.push({uids:[v.d.uid],props:[]});
 }
 const pairs=[...new Set(local.filter(v=>v.pair).map(v=>[v.d.uid,v.pair.other.uid].sort((a,b)=>a-b).join(':')))].map(key=>key.split(':').map(Number));
 const affinity=(a,b)=>pairs.filter(([u,v])=>(a.uids.includes(u)&&b.uids.includes(v))||(a.uids.includes(v)&&b.uids.includes(u))).length;
 const join=(a,b)=>({uids:[...a.uids,...b.uids],props:[...a.props,...b.props]});
 // First keep favorites together; then consolidate current neighbor pairs where possible.
 for(;;){
  let best=null;
  for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){
   const a=groups[i],b=groups[j],sum=a.uids.length+b.uids.length;
   if(sum>9)continue;
   const score=affinity(a,b)*100+sum;
   if(!best||score>best.score)best={i,j,score};
  }
  if(!best)break;
  groups[best.i]=join(groups[best.i],groups[best.j]);groups.splice(best.j,1);
 }
 const zones=[active,...empty];
 // If few spaces are unlocked, use the smallest groups first. Nine is a recommendation, not a cap.
 while(groups.length>zones.length){
  let best=null;
  for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){
   const a=groups[i],b=groups[j],score=(a.uids.length+b.uids.length)*100-affinity(a,b);
   if(!best||score<best.score)best={i,j,score};
  }
  groups[best.i]=join(groups[best.i],groups[best.j]);groups.splice(best.j,1);
 }
 if(groups.length<2)return null;
 groups.sort((a,b)=>b.uids.length-a.uids.length);
 const assignments=groups.map((g,i)=>({...g,zone:zones[i]}));
 const destination=new Map(assignments.flatMap(g=>g.uids.map(uid=>[uid,g.zone])));
 const favoriteTogether=local.filter(v=>localProps.has(v.profile.favorite.id)).length;
 const pairsTogether=pairs.filter(([a,b])=>destination.get(a)===destination.get(b)).length;
 return {active,assignments,favoriteTogether,pairsBefore:pairs.length,pairsTogether};
}
export function applyRelatedZonePlan(s,expected){
 const plan=relatedZonePlan(s);
 if(!plan||JSON.stringify(plan)!==JSON.stringify(expected))return false;
 for(const g of plan.assignments){
  for(const d of s.dusts)if(g.uids.includes(d.uid))setStarZone(d,g.zone);
  for(const id of g.props)setPropZone(s,id,g.zone);
 }
 return true;
}
