import {firstSteps} from './progression.mjs?v=galaxy-stories-100-20261213';
import {homeCount,roomCapacity} from './rooms.mjs?v=galaxy-stories-100-20261213';
import {completedSpecies,farewellStatus} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import {isAway} from './adventures.mjs?v=galaxy-stories-100-20261213';
import {mergeCandidates,takeOutDust,storeDust,mergeDust} from './dust-engine.mjs?v=galaxy-stories-100-20261213';

const unstarted=d=>d.xp<2&&!d.unknownStoryHistory&&Array.isArray(d.readStories)&&!d.readStories.length;
export function storagePair(s){
 const p=s.storagePair;
 if(Array.isArray(p?.uids)&&p.uids.length===(p.stage==='taken'?2:p.stage==='merged'?1:0)&&p.uids.length){
  const stars=p.uids.map(uid=>s.dusts.find(d=>d.uid===uid));
  if(stars.every(d=>d&&d.id===p.id&&!d.stored&&!isAway(s,d.uid))&&
     (p.stage==='merged'?stars[0].xp===2:stars[0]!==stars[1]&&stars.every(unstarted)))return {stage:p.stage,stars};
 }
 if(s.importedCats||!s.collectionBook||s.collectionBook.target||!firstSteps(s).every(x=>x.done)||roomCapacity(s)-homeCount(s)<2)return null;
 const blocked=new Set(Object.values(s.departedStars||{}).map(e=>e.star.id)),first=new Map();
 for(const d of s.dusts){
  if(!d.stored&&!isAway(s,d.uid)&&(farewellStatus(s,d)==='ready'||mergeCandidates(s,d.uid).length))return null;
  if(!unstarted(d)||completedSpecies(s,d.id))blocked.add(d.id);
 }
 for(const d of s.dusts){
  if(!d.stored||blocked.has(d.id)||isAway(s,d.uid))continue;
  if(first.has(d.id))return {stage:'offer',stars:[first.get(d.id),d]};
  first.set(d.id,d);
 }
 return null;
}
export const pairKey=p=>p&&[p.stage,...p.stars.map(d=>d.uid)].join(':');

// Only publish a complete transaction. A failed second move cannot strand the first star.
export function pairChange(s,key,action,now=Date.now()){
 const p=storagePair(s);
 if(!p||key!==pairKey(p))return null;
 const next=structuredClone(s),uids=p.stars.map(d=>d.uid),id=p.stars[0].id;
 if(action==='take'&&p.stage==='offer'){
  if(!uids.every(uid=>takeOutDust(next,uid,now).ok))return null;
  next.storagePair={stage:'taken',id,uids};
 }else if(action==='merge'&&p.stage==='taken'){
  if(!mergeDust(next,...uids,now).ok)return null;
  next.storagePair={stage:'merged',id,uids:[uids[0]]};
 }else if(p.stage!=='offer'&&(action==='rest'||action==='keep')){
  if(action==='rest'&&!uids.every(uid=>storeDust(next,uid,now).ok))return null;
  delete next.storagePair;
 }else return null;
 return next;
}
