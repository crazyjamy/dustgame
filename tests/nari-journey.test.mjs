import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,mix,finishMix,mergeDust,readStory,restore} from '../web/dust-engine.mjs';
import {nextGoal} from '../web/progression.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {depart,collectTrip} from '../web/star-trips.mjs';
import {firstJourney,journeyCard,timeLeft} from '../web/nari-journey.mjs';

const now=Date.now(),ko=k=>k,en=(_,e)=>e;
const stage=(s,at=now)=>firstJourney(s,nextGoal(s,at),at);
const render=(s,t=ko)=>journeyCard(s,stage(s),nextGoal(s,now),t,String);
function observe(random=0){
 const s=createState(now);
 mix(s,{},now,()=>random);
 finishMix(s,now+1500);
 return s;
}
function story(){
 const s=observe();
 mergeDust(s,1,2,now+1600);
 readStory(s,1,0);
 return s;
}

test('Observation only checks the matching step for an actual pair',()=>{
 const s=createState(now);
 assert.equal(stage(s).done,0);
 mix(s,{},now,()=>0);
 assert.match(render(s),/data-next-goal disabled/);
 const different=observe(.04);
 assert.equal(stage(different).done,1);
 assert.match(render(different,en),/Make room for a star/);
 const pair=observe();
 assert.equal(stage(pair).done,2);
 pair.dusts.forEach(d=>d.id=different.dusts[1].id);
 pair.dusts.forEach(d=>d.nickname='별이');
 assert.match(render(pair),/별이의 첫 이야기/);
 mergeDust(pair,1,2,now+1600);
 assert.equal(stage(pair).done,3);
 assert.equal(claimFurnitureQuest(pair,'rug').ok,false);
 readStory(pair,1,0);
 assert.equal(stage(pair).done,4);
});

test('A beacon is not a Planet Ring and a full room stores the reward once',()=>{
 const s=story();
 s.roomLevel=2;
 assert.ok(claimFurnitureQuest(s,'lamp').ok);
 assert.match(render(s),/받아서 놓기/);
 s.starTrips={placed:[true,true]};
 assert.match(render(s,en),/Claim and store/);
 const previous=structuredClone(s.decorations);
 assert.ok(claimFurnitureQuest(s,'rug').ok);
 assert.deepEqual(s.decorations,previous);
 const saved=restore(JSON.stringify(s),now+2000);
 assert.equal(claimFurnitureQuest(saved,'rug').ok,false);
 assert.deepEqual(stage(saved),{kind:'trip',done:0});
});

test('First return takes priority and disappears after collecting once and restoring',()=>{
 const s=story();
 claimFurnitureQuest(s,'rug');
 depart(s,s.dusts[0],2,'moon',()=>0,now+3000);
 const end=s.starTrips.trip.end;
 assert.equal(timeLeft(end,end-61000,en),'1:01 until return');
 assert.deepEqual(stage(s,end-1),{kind:'trip',done:1,end});
 assert.deepEqual(stage(s,end),{kind:'trip',done:2});
 assert.ok(collectTrip(s,end,()=>0));
 const saved=restore(JSON.stringify(s),end+1);
 assert.equal(stage(saved,end+1),null);
 assert.equal(collectTrip(saved,end+1),false);
 assert.equal(saved.gold,s.gold);
 assert.equal(saved.adventureCount,1);
});

test('Keep recovery actions for empty galaxies and stored stars',()=>{
 const s=createState(now);
 s.dusts[0].stored=true;
 assert.equal(stage(s),null);
 s.dusts=[];
 assert.equal(stage(s),null);
});

test('First action precedes the checklist and completed steps remain available on demand',()=>{
 const start=render(createState(now));
 assert.match(start,/data-next-goal[\s\S]*<ol>[\s\S]*aria-current="step"/);
 const claim=render(story());
 assert.match(claim,/<details class="journey-history" data-story-section="guide-complete">/);
 assert.equal(claim.match(/class="is-done"/g).length,4);
 assert.equal(claim.match(/data-claim-furniture/g).length,1);
 assert.doesNotMatch(claim,/첫 이야기를 읽었어요!/);
});

test('First reading uses a single action and only the three finished steps in history',()=>{
 const s=observe();
 mergeDust(s,1,2,now+1600);
 for(const [lang,action,reward] of [[ko,'첫 이야기 읽기','행성 고리'],[en,'Read the first story','Planet Ring']]){
  const html=render(s,lang);
  assert.equal(html.split(action).length,2);
  assert.equal(html.split(reward).length,2);
  assert.match(html,/3\/4/);
  assert.match(html,/data-next-goal[^>]*>[^<]+<\/button>\s*<details class="journey-history"/);
  assert.equal(html.match(/class="is-done"/g).length,3);
  assert.doesNotMatch(html,/data-claim-furniture|data-card-part="description"|class="is-next"/);
 }
});
