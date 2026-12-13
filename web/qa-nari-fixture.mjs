// Preview-only test fixture, never part of the public application.
import {createState,restore,mix,storeDust} from './dust-engine.mjs?v=galaxy-stories-100-20261213';
import {DUSTS} from './dust-data.mjs?v=galaxy-stories-100-20261213';
import {completeObservation,completeCompanionFarewell,remainingSpecies,inviteStar} from './star-lifecycle.mjs?v=galaxy-stories-100-20261213';
import {readableRecords} from './star-records.mjs?v=galaxy-stories-100-20261213';
import {startAdventure} from './adventures.mjs?v=galaxy-stories-100-20261213';
export function makeFixture(count,scenario='empty',now=Date.now()){
 if(![1,49,50].includes(count))throw Error('Invalid count');
 const s=createState(now);s.nariObservation=2;
 for(const [i,info] of DUSTS.slice(0,count).entries()){
  const d=i?{uid:s.nextUid++,id:info.id,stored:false,nickname:'',xp:0,readStories:[]}:s.dusts[0];
  if(i)s.dusts.push(d);
  Object.assign(d,{xp:10,readStories:[0,1,2,3,4],nickname:'QA 별 '+d.uid});
  if(!completeObservation(s,d.uid,readableRecords(s,d),now)||!completeCompanionFarewell(s,d.uid,readableRecords(s,d),now))throw Error('Fixture farewell failed');
 }
 const state=restore(JSON.stringify(s),now);
 if(state.dusts.length||remainingSpecies(state).length!==50-count)throw Error('Fixture mismatch');
 if(scenario==='pending'){
  if(!mix(state,{},now,()=>0).ok)throw Error('Fixture pending failed');
  state.pending.end=now+120000;
 }else if(scenario==='stored'||scenario==='away'){
  if(!inviteStar(state,1,now).ok)throw Error('Fixture recall failed');
  const r=scenario==='stored'?storeDust(state,1,now):startAdventure(state,1,'bookshelf',now);
  if(!r.ok)throw Error('Fixture '+scenario+' failed');
 }else if(scenario!=='empty')throw Error('Invalid scenario');
 return state;
}
export function summarizeFixture(s){
 return {completed:Object.keys(s.finalObservations||{}).length,departed:Object.keys(s.departedStars||{}).length,remaining:remainingSpecies(s).map(d=>d.id),owned:s.dusts.map(d=>({uid:d.uid,id:d.id,xp:d.xp,nickname:d.nickname,readStories:d.readStories,stored:d.stored})),pending:s.pending?.id||null,nextUid:s.nextUid,gold:s.gold,sparkles:s.sparkles,materials:s.materials};
}
