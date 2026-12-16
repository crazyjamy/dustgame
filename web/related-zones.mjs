// Optional, non-mutating recommendation for the current crowded zone.
// Existing occupied zones and every explicit position remain untouched.
import {currentZone,zoneCount,starZone,propZone,placedProps,setStarZone,setPropZone} from './galaxy-zones.mjs?v=galaxy-stories-100-20261213';
import {lifeScene,FURNITURE_SPOTS} from './dust-life.mjs?v=galaxy-stories-100-20261213';
export function relatedZonePlan(s,mode='favorites'){
 if(!['friends','favorites'].includes(mode))return null;
 const active=currentZone(s),scene=lifeScene(s),local=[...scene.values()].filter(v=>starZone(v.d)===active);
 const props=placedProps(s),empty=Array.from({length:zoneCount(s.roomLevel)},(_,z)=>z).filter(z=>z!==active&&!s.dusts.some(d=>starZone(d)===z)&&!props.some(id=>propZone(s,id)===z));
 if(local.length<=9||!empty.length)return null;
 const localProps=new Set(props.filter(id=>propZone(s,id)===active));
 const favoriteGroups=new Map(),groups=[];
 for(const v of local){
  const id=v.profile.favorite.id;
  if(mode==='favorites'&&localProps.has(id)){
   if(!favoriteGroups.has(id)){const g={uids:[],props:[id]};favoriteGroups.set(id,g);groups.push(g);}
   favoriteGroups.get(id).uids.push(v.d.uid);
  }else groups.push({uids:[v.d.uid],props:[]});
 }
 const pairs=[...new Set(local.filter(v=>v.pair).map(v=>[v.d.uid,v.pair.other.uid].sort((a,b)=>a-b).join(':')))].map(key=>key.split(':').map(Number));
 const ids=new Set(local.map(v=>v.d.uid)),byUid=new Map(local.map(v=>[v.d.uid,v]));
 const remembered=[...new Set([...(s.life.pairs||[]),...(s.life.afterwords||[]).filter(e=>e.kind==='friend').map(e=>[e.uid,e.otherUid].sort((a,b)=>a-b).join(':'))])].map(k=>k.split(':').map(Number)).filter(([a,b])=>a!==b&&ids.has(a)&&ids.has(b));
 const edge=(a,b,[u,v])=>(a.uids.includes(u)&&b.uids.includes(v))||(a.uids.includes(v)&&b.uids.includes(u));
 const affinity=(a,b)=>pairs.filter(p=>edge(a,b,p)).length+(mode==='friends'?remembered.filter(p=>edge(a,b,p)).length*3:0);
 const favoriteAffinity=(a,b)=>a.uids.reduce((n,u)=>n+b.uids.filter(v=>{const id=byUid.get(u).profile.favorite.id;return localProps.has(id)&&id===byUid.get(v).profile.favorite.id;}).length,0);
 const join=(a,b)=>({uids:[...a.uids,...b.uids],props:[...a.props,...b.props]});
 // First keep favorites together; then consolidate current neighbor pairs where possible.
 for(;;){
  let best=null;
  for(let i=0;i<groups.length;i++)for(let j=i+1;j<groups.length;j++){
   const a=groups[i],b=groups[j],sum=a.uids.length+b.uids.length;
   if(sum>9)continue;
   const score=affinity(a,b)*1000+(mode==='friends'?favoriteAffinity(a,b)*10:0)+sum;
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
 if(mode==='friends')for(const id of localProps){
  const matches=g=>g.uids.filter(uid=>byUid.get(uid).profile.favorite.id===id).length;
  const best=assignments.reduce((a,b)=>matches(b)>matches(a)?b:a);
  if(matches(best))best.props.push(id);
 }
 const simulated=structuredClone(s);
 for(const g of assignments){
  for(const d of simulated.dusts)if(g.uids.includes(d.uid))setStarZone(d,g.zone);
  for(const id of g.props)setPropZone(simulated,id,g.zone);
 }
 // In the explicit friends-first plan, preview positions for previously automatic
 // stars only. Preserve every existing position and leave favorite mode unchanged.
 const positions={};
 if(mode==='friends'){
  const scene=lifeScene(simulated);
  const edgeKeys=new Set([...pairs,...remembered].map(p=>p.join(':')));
  const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
  for(const g of assignments){
   const members=g.uids,spots=new Map(members.map(uid=>[uid,scene.get(uid).spot]));
   const edges=[...edgeKeys].map(k=>k.split(':').map(Number)).filter(([a,b])=>members.includes(a)&&members.includes(b));
   if(!edges.length)continue;
   const countNear=()=>edges.filter(([a,b])=>distance(spots.get(a),spots.get(b))<=14).length;
   const initial=countNear();
   for(let pass=0;pass<3;pass++)for(const uid of members){
    if(s.roomPositions.dust[uid])continue;
    const friends=edges.filter(e=>e.includes(uid)).map(e=>e.find(v=>v!==uid));
    if(!friends.length)continue;
    const old=spots.get(uid),v=scene.get(uid),id=v.profile.favorite.id;
    const favorite=simulated.decorations.includes(id)&&propZone(simulated,id)===g.zone?simulated.roomPositions.furniture[id]||FURNITURE_SPOTS[id]:null;
    const score=p=>{
     const gap=Math.min(...members.filter(x=>x!==uid).map(x=>distance(p,spots.get(x))));
     if(gap<7)return -10000;
     const visualGap=Math.min(...members.filter(x=>x!==uid).map(x=>Math.hypot(p.x-spots.get(x).x,(p.y-spots.get(x).y)*.5)));
     return friends.filter(x=>distance(p,spots.get(x))<=14).length*100+(favorite&&distance(p,favorite)<=18?25:0)+Math.min(visualGap,16)*2-distance(p,old)*.04;
    };
    let best=old,bestScore=score(old);
    for(const anchor of [...friends.map(x=>spots.get(x)),...(favorite?[favorite]:[])]){
     for(let dx=-15;dx<=15;dx+=3)for(let dy=-15;dy<=15;dy+=3){
      const p={x:Math.max(8,Math.min(92,anchor.x+dx)),y:Math.max(-75,Math.min(90,anchor.y+dy))},value=score(p);
      if(value>bestScore){best=p;bestScore=value;}
     }
    }
    spots.set(uid,best);
   }
   if(countNear()>initial)for(const uid of members)if(!s.roomPositions.dust[uid]){
    positions[uid]=spots.get(uid);simulated.roomPositions.dust[uid]=positions[uid];
   }
  }
 }
 const next=lifeScene(simulated);
 const together=([a,b])=>destination.get(a)===destination.get(b);
 const near=([a,b])=>together([a,b])&&Math.hypot(next.get(a).spot.x-next.get(b).spot.x,next.get(a).spot.y-next.get(b).spot.y)<=14;
 const favoriteBefore=local.filter(v=>localProps.has(v.profile.favorite.id)).length;
 const favoriteTogether=local.filter(v=>localProps.has(v.profile.favorite.id)&&destination.get(v.d.uid)===propZone(simulated,v.profile.favorite.id)).length;
 return {active,mode,assignments,positions,favoriteBefore,favoriteTogether,favoriteNear:local.filter(v=>next.get(v.d.uid).near).length,pairsBefore:pairs.length,pairsTogether:pairs.filter(together).length,pairsNear:pairs.filter(near).length,rememberedBefore:remembered.length,rememberedTogether:remembered.filter(together).length,rememberedNear:remembered.filter(near).length};
}
export function applyRelatedZonePlan(s,expected){
 const plan=relatedZonePlan(s,expected?.mode);
 if(!plan||JSON.stringify(plan)!==JSON.stringify(expected))return false;
 for(const g of plan.assignments){
  for(const d of s.dusts)if(g.uids.includes(d.uid))setStarZone(d,g.zone);
  for(const id of g.props)setPropZone(s,id,g.zone);
 }
 for(const [uid,pos] of Object.entries(plan.positions))if(!s.roomPositions.dust[uid])s.roomPositions.dust[uid]=pos;
 return true;
}
