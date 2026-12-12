// Zones are views of one galaxy. Storage, production and capacity remain global.
export const zoneCount=level=>1+Math.floor(level/10);
export const currentZone=s=>s.zones?.current??0;
export const starZone=d=>d?.zone??0;
export const propZone=(s,id)=>s.zones?.furniture?.[id]??0;
export const zoneLabel=(z,t)=>t('공간 '+(z+1),'Zone '+(z+1));
export const zoneTitle=(s,z,t)=>[zoneLabel(z,t),s.zones?.names?.[z]].filter(Boolean).join(' · ');
export const validName=name=>typeof name==='string'&&name.length<=16&&name===name.trim()&&!/[\p{Cc}\p{Cs}]/u.test(name);
export function renameZone(s,value){
 if(zoneCount(s.roomLevel)<2||typeof value!=='string'||!validName(value.trim()))return false;
 const z=currentZone(s),name=value.trim();
 if(name)(zones(s).names??={})[z]=name;
 else if(s.zones?.names)delete s.zones.names[z];
 return true;
}
export function placedProps(s){
 return [...s.decorations,...[0,1,2].filter(i=>s.starTrips?.placed?.[i]).map(i=>'trip-'+i)];
}
export function validateZones(s){
 const valid=z=>Number.isInteger(z)&&z>=0&&z<zoneCount(s.roomLevel);
 for(const d of [...s.dusts,...Object.values(s.departedStars||{}).map(a=>a.star)])
  if(d?.zone!==undefined&&!valid(d.zone))throw Error('invalid star zone');
 if(s.zones===undefined)return;
 const a=s.zones;
 if(!a||!valid(a.current)||!a.furniture||typeof a.furniture!=='object'||Array.isArray(a.furniture))throw Error('invalid zones');
 if(a.names!==undefined&&(!a.names||typeof a.names!=='object'||Array.isArray(a.names)||
   !Object.entries(a.names).every(([k,v])=>String(Number(k))===k&&valid(Number(k))&&v&&validName(v))))throw Error('invalid zone names');
 for(const [id,z] of Object.entries(a.furniture)){
  const owned=s.ownedFurniture.includes(id)||(/^trip-[0-2]$/.test(id)&&s.starTrips?.crafted?.[Number(id.slice(5))]);
  if(!owned||!valid(z))throw Error('invalid furniture zone');
 }
}
function zones(s){return s.zones??={current:0,furniture:{}};}
export function setPropZone(s,id,z=currentZone(s)){
 if(z===0){if(s.zones)delete s.zones.furniture[id];}
 else zones(s).furniture[id]=z;
}
export function setStarZone(d,z){
 if(z===0)delete d.zone;
 else d.zone=z;
}
export function viewZone(s,z){
 if(!Number.isInteger(z)||z<0||z>=zoneCount(s.roomLevel))return false;
 if(z!==currentZone(s))zones(s).current=z;
 return true;
}
export function transferZone(s,residents,keys,z){
 const active=currentZone(s);
 if(!keys.length||z===active||!Number.isInteger(z)||z<0||z>=zoneCount(s.roomLevel))return false;
 const stars=new Map(residents.filter(d=>starZone(d)===active).map(d=>['star-'+d.uid,d]));
 const props=new Set(placedProps(s).filter(id=>propZone(s,id)===active));
 if(!keys.every(k=>stars.has(k)||props.has(k)))return false;
 for(const key of keys){
  if(stars.has(key))setStarZone(stars.get(key),z);
  else setPropZone(s,key,z);
 }
 return viewZone(s,z);
}
export function distributeZones(s,residents){
 const count=zoneCount(s.roomLevel);
 if(count<2)return false;
 residents.forEach((d,i)=>setStarZone(d,i%count));
 placedProps(s).forEach((id,i)=>setPropZone(s,id,i%count));
 return viewZone(s,0);
}
// An unclaimed drop keeps its coordinates and last zone when its source leaves.
export function rememberDropZone(s,star){
 const drop=s.dailySparkles?.drops.find(d=>d.uid===star.uid);
 if(drop)drop.zone??=starZone(star);
}
export function visibleDrops(s){
 const homes=new Map(s.dusts.map(d=>[d.uid,starZone(d)]));
 return s.dailySparkles.drops.filter(d=>(d.zone??homes.get(d.uid)??starZone(s.departedStars?.[d.uid]?.star))===currentZone(s));
}
