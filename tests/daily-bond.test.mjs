import test from 'node:test';
import assert from 'node:assert/strict';
import {english} from '../web/english.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {growthBond} from '../web/growth-bond.mjs';
import {dailyBond,bondDayPhase,dailyStoryBond} from '../web/daily-bond.mjs';
import {normalizeScene,sceneState,bondDailyEntries,bondDailyPhase} from '../web/dev-trip-scenes.mjs';
import {localDay} from '../web/dust-life.mjs';
import {level,restore} from '../web/dust-engine.mjs';
import {aftermathFor,roomStoryReaction} from '../web/story-aftermath.mjs';
import {preferredMaterial} from '../web/star-gifts.mjs';
import {destinations} from '../web/star-trips.mjs';
const DAY=86400000,now=Date.UTC(2026,11,16,3);
const phase3=(d)=>{let t=now;while(bondDayPhase(d,t)!==3)t+=DAY;return t;};
for(const {id} of DUSTS)test(id+' — everyday cycle, actual memories, unchanged progress across six growth stages',()=>{
 for(let rank=1;rank<=6;rank++){
  const sc=normalizeScene({mode:'bondGrowth',star:id,rank}),s=sceneState(sc,now),d=s.dusts[0],before=JSON.stringify(s),base=growthBond(id,rank);
  const cues=Array.from({length:4},(_,i)=>dailyBond(s,d,rank,now,i));
  assert.deepEqual(cues[0],{...base,kind:'baseline'});
  assert.equal(new Set(cues.map(c=>c.text)).size,4);
  assert.equal(new Set(cues.map(c=>c.en??english(c.text))).size,4);
  for(const c of cues.slice(1)){
   assert.equal(c.kind,'everyday');
   assert.equal(c.motion,base.motion);assert.equal(c.speech,base.speech);
   assert.ok(c.text&&c.en&&!/[가-힣]/.test(c.en));
  }
  for(let n=0;n<31;n++){
    const t=now+n*DAY,c=dailyBond(s,d,rank,t);
    assert.deepEqual(dailyBond(s,d,rank,t+60_000),c);
    assert.notEqual(dailyBond(s,d,rank,t+DAY).text,c.text);
    const restored=restore(before,now);
    assert.deepEqual(dailyBond(restored,restored.dusts[0],rank,t),c);
  }
  assert.equal(JSON.stringify(s),before);
 }
 for(const {id:entry} of bondDailyEntries){
   const sc=normalizeScene({mode:'bondDaily',star:id,rank:6,entry}),s=sceneState(sc,now),d=s.dusts[0],before=JSON.stringify(s),rank=level(d.xp),phase=bondDailyPhase(sc);
   const voice=dailyBond(s,d,rank,now,phase),r=roomStoryReaction(s,d,{near:true}),story=dailyStoryBond(d,rank,r,phase);
   if(entry==='friendMemory'){
    const other=s.dusts[1],r=roomStoryReaction(s,d,{other});
    assert.equal(r.tone,'friend');
    assert.equal(phase,1);
    const cue=dailyStoryBond(d,rank,r,phase);
    assert.equal(cue.text,r.friendName+', '+aftermathFor(d).voice);
    assert.ok(cue.en.startsWith(english(r.friendName)+', '));
    assert.doesNotMatch(cue.en,/[가-힣]/);
    assert.equal(dailyStoryBond(d,2,r,phase),null);
    assert.equal(dailyStoryBond(d,rank,r,3),null);
    assert.notEqual(roomStoryReaction(s,d,{other:{...other,uid:999}}).tone,'friend');
   }
   if(entry==='thirdDay')assert.equal(phase,2);
   if(['firstGift','favoriteGift','placeMemory'].includes(entry))assert.equal(voice.kind,entry);
   if(entry==='favoriteGift')assert.ok(voice.text.includes(destinations[preferredMaterial(id)].material));
   if(entry==='firstGift')for(const dest of destinations)assert.ok(!voice.text.includes(dest.material));
   if(['afterword','routeMemory','completeMemory'].includes(entry)){assert.ok(story?.text);assert.notEqual(story.text,r.text);assert.ok(story.en&&!/[가-힣]/.test(story.en));}
   assert.equal(JSON.stringify(s),before);const restored=restore(before,now);assert.deepEqual(dailyBond(restored,restored.dusts[0],rank,now,phase),voice);
 }
});
test('observed records must belong to the individual, not the species; today and future are not old memories',()=>{
 const sc=normalizeScene({mode:'bondDaily',star:'crumb',rank:6,entry:'favoriteGift'}),s=sceneState(sc,now),d=s.dusts[0],g=s.starGifts.individuals[d.uid];
 assert.equal(dailyBond(s,d,6,now,3).kind,'favoriteGift');
 const copy={...d,uid:d.uid+1};assert.equal(dailyBond(s,copy,6,now,3).kind,'everyday');
 assert.equal(dailyBond(s,{...d,id:'soot'},6,now,3).kind,'everyday');
 assert.equal(dailyBond(s,d,2,now,3).kind,'everyday');
 g.firstAt=now;g.favoriteAt=now;assert.equal(dailyBond(s,d,6,now,3).kind,'everyday');
 g.firstAt=now+DAY;g.favoriteAt=now+DAY;assert.equal(dailyBond(s,d,6,now,3).kind,'everyday');
 g.firstAt=null;g.favoriteAt=null;assert.equal(dailyBond(s,d,6,now,3).kind,'everyday');
 s.life.memories.push(String(d.uid));assert.equal(dailyBond(s,d,6,now,3).kind,'placeMemory');
 g.firstAt=now-2*DAY;g.favoriteAt=now-2*DAY;assert.equal(dailyBond(s,d,6,now,3).kind,'favoriteGift');
});
test('day boundary, no extra visits, same-day stability; recorded friend voice remains highest priority',()=>{
 const s=sceneState(normalizeScene({mode:'bondGrowth',star:'crumb',rank:6}),now),d=s.dusts[0];
 const b=Date.UTC(2026,11,16,15);assert.notEqual(localDay(b-1),localDay(b));assert.notEqual(bondDayPhase(d,b-1),bondDayPhase(d,b));
 assert.deepEqual(dailyBond(s,d,6,b),dailyBond(s,d,6,b+DAY*28));
 const r={text:'움브라, 오늘은 네 속도로 쉬어볼까?',tone:'friend'};
 for(let phase=0;phase<4;phase++)assert.equal(dailyStoryBond(d,6,r,phase),null);
 assert.equal(dailyStoryBond(d,6,{text:'',tone:'route'},1),null);
 const t=phase3(d);assert.equal(bondDayPhase(d,t),3);
});
