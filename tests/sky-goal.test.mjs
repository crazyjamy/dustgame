import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {skyPlan,firstSkyCandidate,completedSkyCount,clearFinishedGoal,shiftSkyDay,weekendDay} from '../web/sky-planning.mjs';
import {editions,creditReturn,creditSeoulReturn,seoulNeeds} from '../web/monthly-sky.mjs';
import {collectOtherSky,otherSkyCard} from '../web/constellation.mjs';

for(const [month,expected] of [['01',16],['07',17]]){
 test('First weekend goal survives reload and clears at completion, month '+month,()=>{
  const start='2027-'+month+'-01';
  let s=createState(),finished;
  for(let i=0;i<30;i++){
   const day=shiftSkyDay(start,i);
   if(!weekendDay(day))continue;
   const rows=skyPlan(s,day,{weekend:true});
   if(!s.firstSkyGoal){
    const before=JSON.stringify(s),candidate=firstSkyCandidate(rows,true);
    assert.equal(JSON.stringify(s),before);
    if(month==='01')assert.equal(candidate.name,'백조자리');
    s.firstSkyGoal=candidate.id;
   }
   const goal=s.firstSkyGoal;
   s=restore(JSON.stringify(s));
   assert.equal(s.firstSkyGoal,goal);
   const row=rows.find(r=>r.id===goal&&r.option)||rows.find(r=>r.option);
   if(row.seoul)assert.ok(creditSeoulReturn(s,{skyTarget:row.id,seoulObservation:{name:row.name,hour:row.option.hour,id:day,day}},'솔라',day,1));
   else assert.ok(creditReturn(s,'솔라',day,1,row.id));
   clearFinishedGoal(s,day);
   if(!s.firstSkyGoal){finished=i+1;break;}
  }
  assert.equal(finished,expected);
  assert.equal(completedSkyCount(s,start),1);
 });
}
test('Unlocked, visible and feasible goals only, unknown saves are harmless',()=>{
 const rows=skyPlan({},'2027-02-06',{weekend:true});
 assert.equal(firstSkyCandidate(rows,false).seoul,true);
 assert.equal(firstSkyCandidate(rows,true).seoul,false);
 assert.equal(firstSkyCandidate(rows.map(r=>({...r,opportunities30:0})),true),undefined);
 const s={firstSkyGoal:'not-an-id'};clearFinishedGoal(s,'2027-02-06');assert.deepEqual(s,{});
});
test('Free notes and weekend forecasts do not credit stories',()=>{
 const s={},day='2027-01-03';
 for(const d of ['2027-01-01','2027-01-02',day])assert.ok(collectOtherSky(s,d,otherSkyCard(s,d).figure[0],d));
 const next=(d,name,weekend=false)=>skyPlan(s,d,{weekend}).find(r=>r.name===name).next.day;
 assert.equal(s.otherSkyNotes[day],'현미경자리');
 assert.equal(next(day,'현미경자리'),'2027-03-09');
 assert.equal(next('2027-01-15','조각가자리'),'2027-05-05');
 assert.equal(next('2027-01-15','조각가자리',true),'2027-05-08');
 assert.equal(s.monthlySky,undefined);
});
test('Completion requires all Seoul points even with all 440 chapters and an empty filter',()=>{
 const day='2027-01-01',s={nightSky:{counts:{},days:{}}};
 for(const st of editions){
  const n=seoulNeeds(s,st,day);
  if(n)s.nightSky.counts[st.name]=n.total;
  for(let i=0;i<5;i++)creditReturn(s,'솔라',day,1,st.id);
 }
 s.nightSky.counts['백조자리']--;
 assert.equal(skyPlan(s,day,{weekend:true,filter:'available'}).length,0);
 assert.equal(completedSkyCount(s,day),87);
 s.nightSky.counts['백조자리']++;
 assert.equal(completedSkyCount(s,day),88);
 assert.deepEqual(skyPlan(s,day),[]);
});
