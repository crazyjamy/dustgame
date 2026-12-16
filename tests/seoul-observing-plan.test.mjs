import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {sky,seoulSkyOptions,distantSkyOptions,light,observingNotebook,otherSkyCard,collectOtherSky,seoulObservationEvents,today,constellationFigure} from '../web/constellation.mjs';
import {editions,status,creditReturn,collectedChapters,completedPostcards,markChapterRead} from '../web/monthly-sky.mjs';
import {departSeoul,collectTrip,journal,depart} from '../web/star-trips.mjs';
import {skyPlan,shiftSkyDay,weekendDay} from '../web/sky-planning.mjs';
import {expeditionHistory} from '../web/expedition-history.mjs';

const time=d=>Date.parse(d+'T12:00:00Z'), day='2027-12-25', rng=()=>0;
const story=name=>editions.find(s=>s.name===name);
const fornax=story('화로자리');
const fresh=()=>createState(time(day));
const reload=s=>restore(JSON.stringify(s),time(day));
function send(s,name,date=day,now=time(date)){
 const op=seoulSkyOptions(date).find(x=>x.name===name);
 assert.ok(op);
 assert.ok(departSeoul(s,s.dusts[0],1,'',story(name).id,date,op.hour,rng,now));
 return journal(s).trip.end;
}
test('2027 representative rotation remains identical; added dark sky window expands all 50 Seoul species',()=>{
 const picks=new Map(),eligible=new Map(),weekends=new Map(),other=new Map();
 for(let i=0;i<365;i++){
  const d=shiftSkyDay('2027-01-01',i),name=sky(d)[0];
  picks.set(name,(picks.get(name)||0)+1);
  for(const o of seoulSkyOptions(d)){eligible.set(o.name,(eligible.get(o.name)||0)+1);if(weekendDay(d))weekends.set(o.name,(weekends.get(o.name)||0)+1);}
  for(const o of distantSkyOptions(d))other.set(o.name,(other.get(o.name)||0)+1);
 }
 assert.equal(picks.size,50);assert.equal(eligible.size,50);assert.equal(other.size,38);
 assert.equal([...picks.values()].filter(x=>x<5).length,13);
 assert.equal(picks.get('화로자리'),1);assert.equal(picks.get('바다뱀자리'),2);assert.equal(picks.get('큰개자리'),2);
 assert.equal(eligible.get('화로자리'),20);assert.equal(weekends.get('화로자리'),9);
 assert.equal(eligible.get('바다뱀자리'),67);assert.equal(eligible.get('큰개자리'),93);
 assert.equal(Math.min(...weekends.values()),9);assert.equal(Math.min(...other.values()),248);
 assert.ok(editions.every(s=>s.episodes.length===5&&s.letter));
 assert.deepEqual(seoulSkyOptions('2027-02-30'),[]);
 assert.ok(shiftSkyDay('2028-02-28',1)==='2028-02-29');
});
test('same date selected targets do not replace an existing representative receipt; return persists across midnight',()=>{
 let s=fresh();light(s,'old',true,day);creditReturn(s,'old',day,'crumb');
 const original=structuredClone(s.nightSky.days),other=seoulSkyOptions(day).find(x=>x.name!==sky(day)[0]);
 const second=seoulSkyOptions(day).find(x=>x.name!==other.name&&x.name!==sky(day)[0]);
 const end2=send(s,second.name,day,time(day));assert.ok(collectTrip(s,end2,rng).seoulObservation);
 const departTime=Date.parse(day+'T14:59:58Z'),end=send(s,other.name,day,departTime),trip=structuredClone(journal(s).trip);
 assert.equal(trip.seoulObservation.day,day);assert.ok(end>Date.parse(day+'T15:00:00Z'));
 s=restore(JSON.stringify(s),end);assert.deepEqual(journal(s).trip.seoulObservation,trip.seoulObservation);
 const prior=s.gold,r=collectTrip(s,end,rng);assert.ok(r.seoulObservation);
 assert.equal(s.gold,prior+5);assert.equal(r.seoulObservation.event.receivedDay,'2027-12-26');assert.deepEqual(s.nightSky.days,original);
 assert.equal(status(s,story(other.name),day).opened,1);assert.equal(s.nightSky.counts[other.name],1);
 assert.equal(collectedChapters(s,'2027-12-26').find(c=>c.story.name===other.name).date,'2027-12-26');
 s=reload(s);assert.equal(seoulObservationEvents(s).length,2);assert.deepEqual(s.nightSky.days,original);
 assert.equal(expeditionHistory(s).filter(e=>e.kind==='seoul').length,2);
 assert.equal(collectTrip(s,end,rng),false);
});
test('points cap separately from five original stories and a single completed postcard',()=>{
 let s=fresh();
 for(let i=0;i<5;i++){
  const end=send(s,fornax.name,day,time(day)+i*120000);
  const result=collectTrip(s,end,rng);
  assert.equal(result.seoulObservation.event.count,Math.min(i+1,3));
  assert.equal(result.seoulObservation.finishedSky,i===2?fornax.name:null);
 }
 s=reload(s);assert.equal(status(s,fornax,day).opened,5);assert.equal(s.nightSky.counts[fornax.name],3);
 assert.equal(completedPostcards(s,day).filter(p=>p.story.id===fornax.id).length,1);
 const obs=observingNotebook(s).notes.find(n=>n.name===fornax.name);
 assert.equal(obs.date,day);assert.equal(obs.observation.count,3);assert.equal(obs.observation.day,day);
 assert.ok(markChapterRead(s,fornax,0,day));const entry=structuredClone(s.monthlySky.entries[fornax.id]);
 assert.equal(departSeoul(s,s.dusts[0],1,'',fornax.id,day,21,rng,time(day)+900000),false);
 assert.deepEqual(reload(s).monthlySky.entries[fornax.id],entry);
 assert.equal(s.life.postcards.length,0);
});
test('invalid date, hour, distant target, busy slot and stored star cannot dispatch a selected Seoul trip',()=>{
 const s=fresh(),p=s.dusts[0];
 for(const [id,d,h] of [[fornax.id,'2027-12-26',21],[fornax.id,day,19],['Cru',day,21],[fornax.id,'2027-02-30',21]]){
  assert.equal(departSeoul(s,p,1,'',id,d,h,rng,time(day)),false);
 }
 p.stored=true;assert.equal(departSeoul(s,p,1,'',fornax.id,day,21,rng,time(day)),false);p.stored=false;
 const end=send(s,fornax.name);
 assert.equal(departSeoul(s,p,1,'',fornax.id,day,21,rng,time(day)),false);
 assert.equal(collectTrip(s,end-1,rng),false);
});
test('year boundary and duplicate event guard, with legacy state retained',()=>{
 let s=fresh();const date='2027-12-31',name=seoulSkyOptions(date)[0].name;
 const end=send(s,name,date,Date.parse(date+'T14:59:59Z'));
 const trip=structuredClone(journal(s).trip);
 assert.ok(collectTrip(s,end,rng).seoulObservation);
 assert.equal(seoulObservationEvents(s)[0].receivedDay,'2028-01-01');
 s=restore(JSON.stringify(s),end);journal(s).trip=trip;
 const wallet=s.gold;assert.equal(collectTrip(s,end,rng),false);assert.equal(s.gold,wallet);
});
test('planning supports whole catalog, weekend-only future dates, rare recommendation and complete filtering',()=>{
 const s=fresh(),all=skyPlan(s,day,{filter:'all'});assert.equal(all.length,88);
 const f=all.find(x=>x.id===fornax.id);assert.equal(f.next.day,day);assert.equal(f.option.hour,21);
 const fri='2027-12-24',week=skyPlan(s,fri,{weekend:true,filter:'all'});
 assert.ok(week.every(x=>!x.option));assert.ok(week.every(x=>weekendDay(x.next.day)));
 assert.equal(week.find(x=>x.id===fornax.id).next.day,day);
 for(let i=0;i<5;i++)creditReturn(s,'old',day,'crumb',fornax.id);
 s.nightSky={counts:{[fornax.name]:3},days:{}};
 assert.ok(!skyPlan(s,day,{filter:'unfinished'}).some(x=>x.id===fornax.id));
 const note=otherSkyCard(s,day).figure[0];assert.ok(collectOtherSky(s,day,note,day));
 assert.equal(status(s,story(note),day).opened,0);
});

test('DEV observation rehearsal has a near-complete eligible non-representative target and leaves production saves untouched',async()=>{
 const {sceneState,normalizeScene}=await import('../web/dev-trip-scenes.mjs');
 const s=sceneState(normalizeScene({mode:'skyPlanner'}),time(day));
 assert.equal(s.roomLevel,10);
 const entry=editions.find(x=>status(s,x,day).opened===4);
 assert.ok(entry);assert.notEqual(entry.name,sky(day)[0]);
 assert.ok(seoulSkyOptions(day).some(x=>x.name===entry.name));
 assert.equal(s.nightSky.counts[entry.name],constellationFigure(entry.name)[1].length-1);
});
