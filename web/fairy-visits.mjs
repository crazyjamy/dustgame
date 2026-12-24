// Cosmetic only. Count one successful reward per guide per Korean calendar day.
const ids=['fairy','keeper','nari'];
const limit=3;
const dayAt=now=>Math.floor((now+9*3600000)/86400000);
function valid(row){
 return Number.isSafeInteger(row?.day)&&row.day>=0&&row.day<=100000000&&
  Number.isInteger(row.count)&&row.count>0&&row.count<=limit;
}
export function restoreFairyVisits(state){
 if(state.fairyVisits===undefined)return;
 const clean={};
 for(const id of ids){
  const row=state.fairyVisits?.[id];
  if(valid(row))clean[id]={day:row.day,count:row.count};
 }
 if(Object.keys(clean).length)state.fairyVisits=clean;
 else delete state.fairyVisits;
}
export function rememberFairyVisit(state,id,now=Date.now()){
 if(!ids.includes(id))return;
 const day=dayAt(now),prev=state.fairyVisits?.[id];
 if(prev&&(day<=prev.day||prev.count===limit))return;
 state.fairyVisits??={};
 state.fairyVisits[id]={day,count:(prev?.count??0)+1};
}
export function familiarFairy(state,id){
 const row=state.fairyVisits?.[id];
 return valid(row)&&row.count===limit;
}
