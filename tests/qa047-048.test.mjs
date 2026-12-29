import test from 'node:test';
import assert from 'node:assert/strict';
import {DUSTS} from '../web/dust-data.mjs';
import {createState} from '../web/dust-engine.mjs';
import {observeLife,journalCards} from '../web/dust-life.mjs';
import {depart} from '../web/star-trips.mjs';
import {nextGoal} from '../web/progression.mjs';
import {firstJourney,journeyCard} from '../web/nari-journey.mjs';
import {english} from '../web/english.mjs';

const now=Date.UTC(2026,11,29);
test('QA-047 the first expedition keeps its own button in a full galaxy',()=>{
 const s=createState(now);
 s.dusts.push({...s.dusts[0],uid:2,id:'pink',readStories:[]});s.nextUid=3;
 const label=(at,t)=>journeyCard(s,firstJourney(s,nextGoal(s,at),at),nextGoal(s,at),t,String).match(/<button class="button full[^>]*>([^<]+)/)[1];
 const ko=k=>k,en=(_,e)=>e;
 assert.equal(label(now,ko),'별 자리 정하기');
 depart(s,s.dusts[1],2,'moon',()=>0,now);
 const end=s.starTrips.trip.end;
 assert.equal(label(end-1,ko),'탐험 소식 보기');assert.equal(label(end-1,en),'Check expedition progress');
 assert.equal(label(end,ko),'귀환 보상 보기');assert.equal(label(end,en),'View return rewards');
});

const closed=name=>(name.charCodeAt(name.length-1)-44032)%28>0;
const meet=(a,b)=>{
 const s=createState(now);
 s.dusts=[a,b].map((d,i)=>({...s.dusts[0],uid:i+1,id:d.id,readStories:[]}));s.nextUid=3;
 s.roomPositions.dust[1]=s.roomPositions.dust[2]={x:45,y:50};
 return observeLife(s,now).find(e=>e.title==='둘이 함께한 첫 순간');
};
test('QA-048 a first meeting uses the right particle for all fifty names and reads in English',()=>{
 for(const [i,a] of DUSTS.entries()){
  const b=DUSTS[(i+1)%DUSTS.length],e=meet(a,b);
  assert.ok(e,a.name);
  assert.ok(e.text.startsWith(a.name+(closed(a.name)?'과 ':'와 ')+b.name+', '),e.text);
  assert.doesNotMatch(english(e.text),/[가-힣]/);
 }
});
test('QA-048 saved meetings are corrected on display without rewriting the save',()=>{
 for(const [i,a] of DUSTS.entries()){
  const b=DUSTS[(i+7)%DUSTS.length],old={...meet(a,b),text:`${a.name}와 ${b.name}, 서로의 그림자를 따라 빙글빙글 놀았어요.`};
  const before=JSON.stringify(old),[card]=journalCards([old]);
  assert.ok(card.text.startsWith(a.name+(closed(a.name)?'과 ':'와 ')+b.name+', '),card.text);
  assert.equal(JSON.stringify(old),before);
 }
});
test('QA-048 older records without pair keys still join their epilogue in both spellings',()=>{
 for(const p of ['와','과']){
  const meeting={kind:'friend',title:'둘이 함께한 첫 순간',text:`프리즘성${p} 중력파, 서로의 온기에 기대어 나란히 잠들었어요.`,at:now,seen:false};
  const story={kind:'friend',title:'프리즘성의 후일담 · 프리즘성과 중력파',text:'',storyUid:1,afterwordKind:'friend',at:now,seen:false};
  const cards=journalCards([story,meeting]);
  assert.equal(cards.length,1);assert.equal(cards[0].linkedStories[0],story);assert.match(cards[0].text,/^프리즘성과 중력파,/);
 }
});
