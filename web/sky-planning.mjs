// Forecasts use the game's observing geometry, never weather or a real-world observation claim.
import {seoulSkyOptions,distantSkyOptions,isSeoulFigure,validSkyDay} from './constellation.mjs?v=galaxy-stories-100-20261213';
import {editions,status,seoulNeeds} from './monthly-sky.mjs?v=galaxy-stories-100-20261213';
const step=86400000;
export const weekendDay=day=>[0,6].includes(new Date(day+'T12:00:00Z').getUTCDay());
export function shiftSkyDay(day,offset){
 if(!validSkyDay(day))return null;
 const date=new Date(Date.parse(day+'T12:00:00Z')+offset*step).toISOString().slice(0,10);
 return validSkyDay(date)?date:null;
}
export function skyPlan(state,day,{weekend=false,filter='unfinished',onlyId=null}={}){
 if(!validSkyDay(day))return [];
 const list=editions.filter(s=>!onlyId||s.id===onlyId).map(story=>{
  const seoul=isSeoulFigure(story.name),needs=seoulNeeds(state,story,day),chapters=status(state,story,day).opened;
  return {id:story.id,name:story.name,seoul,chapters,points:needs?.points,total:needs?.total,
   remaining:needs?.remaining??5-chapters,opportunities30:0,opportunities60:0,next:null,option:null};
 }).filter(x=>filter!=='unfinished'||x.remaining>0);
 const byName=new Map(list.map(x=>[x.name,x]));
 // First 60 days give a stable rarity measure. Scan further only until every row has its next date.
 for(let offset=0;offset<=366;offset++){
  const date=shiftSkyDay(day,offset);
  if(!date)break;
  if(weekend&&!weekendDay(date))continue;
  const options=[...(list.some(x=>x.seoul)?seoulSkyOptions(date):[]),...(list.some(x=>!x.seoul)?distantSkyOptions(date):[])];
  for(const option of options){
   const item=byName.get(option.name);
   if(!item)continue;
   if(!offset)item.option=option;
   if(offset<30)item.opportunities30++;
   if(offset<60)item.opportunities60++;
   if(!item.next)item.next={day:date,...option};
  }
  if(offset>=59&&(filter==='available'||list.every(x=>x.next)))break;
 }
 return list.filter(x=>filter!=='available'||x.option).sort((a,b)=>
  Number(Boolean(b.option))-Number(Boolean(a.option))||
  a.opportunities30-b.opportunities30||a.opportunities60-b.opportunities60||
  a.remaining-b.remaining||a.name.localeCompare(b.name,'ko'));
}

// Completion is independent of the visible date, filter and free comparison notes.
export function completedSkyCount(state,day){
 return editions.filter(s=>status(state,s,day).cardReady&&!seoulNeeds(state,s,day)?.remaining).length;
}
export function firstSkyCandidate(rows,distantUnlocked){
 return rows.find(x=>x.option&&(x.seoul||distantUnlocked)&&x.remaining>0&&
  x.remaining<=5&&x.opportunities30>=x.remaining);
}
export function clearFinishedGoal(state,day){
 if(state.firstSkyGoal && (completedSkyCount(state,day)>0||!editions.some(s=>s.id===state.firstSkyGoal)))delete state.firstSkyGoal;
}
