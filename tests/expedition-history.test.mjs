import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createState,restore} from '../web/dust-engine.mjs';
import {depart,collectTrip,pendingReturns} from '../web/star-trips.mjs';
import {startAdventure,claimAdventure} from '../web/adventures.mjs';
import {expeditionHistory,unreadStories,EXPEDITION_PAGE_SIZE,appendExpeditionReturn} from '../web/expedition-history.mjs';
import {creditReturn,collectedChapters,activeStory,markChapterRead} from '../web/monthly-sky.mjs';
import {storyRow} from '../web/story-timeline.mjs';
import {today} from '../web/constellation.mjs';
const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const day='2026-12-10',now=Date.parse(day+'T12:00:00Z');
test('new receipts preserve actual loot, destination, type, and do not duplicate upon repeated claim',()=>{
 for(const kind of ['random','chosen','distant']){
  const s=createState(now);
  assert.ok(depart(s,s.dusts[0],1,'leaf',()=>.8,now,kind==='random'?null:0));
  if(kind==='distant')s.starTrips.trip.skyTarget='Ori';
  assert.equal(collectTrip(s,now),false);
  const end=s.starTrips.trip.end, before={gold:s.gold,sparkles:s.sparkles};
  assert.ok(collectTrip(s,end,()=>.8));assert.equal(collectTrip(s,end),false);
  const [r]=expeditionHistory(s);
  assert.equal(expeditionHistory(s).length,1);
  assert.equal(r.kind,kind);assert.equal(r.at,end);assert.equal(r.dustId,'crumb');
  assert.equal(r.loot.find(x=>x.label==='골드').amount,s.gold-before.gold);
  assert.equal(r.loot.find(x=>x.label==='반짝이')?.amount||0,s.sparkles-before.sparkles);
  assert.equal(r.loot.find(x=>x.label==='소행성 암석 조각').amount,1);
  assert.deepEqual(expeditionHistory(restore(JSON.stringify(s),end)),[r]);
  assert.equal(pendingReturns(s,end),0);
 }
});
test('legacy expeditions are logged exactly once with existing reward amounts; old saves remain loadable',()=>{
 const s=createState(now);
 assert.equal(expeditionHistory(restore(JSON.stringify(s),now)).length,0);
 const trip=startAdventure(s,1,'bookshelf',now);assert.ok(trip.ok);
 const claim=claimAdventure(s,1,trip.quest.end);assert.ok(claim.ok);
 assert.equal(claimAdventure(s,1,trip.quest.end).ok,false);
 const [r]=expeditionHistory(s);assert.equal(r.kind,'legacy');
 assert.deepEqual(r.loot.filter(x=>x.key),claim.rewards.materials.map(([key,id,amount])=>({key,id,amount})));
 assert.deepEqual(expeditionHistory(restore(JSON.stringify(s),trip.quest.end)),[r]);
});
test('four record conditions, next unread episode and final removal use actual render functions',()=>{
 const state=createState(now);
 const lead=source.slice(source.indexOf('function calendarLead('),source.indexOf('function renderObservingNotebook'));
 const start=source.indexOf("}else if(tab==='discover'){",source.indexOf('function openTrips('));
 const body=source.slice(start+"}else if(tab==='discover'){".length,source.indexOf('\n }\n const panel=',start));
 const ctx={state,today:()=>day,activeStory,collectedChapters,unreadStories,storyRow,tripCopy:ko=>ko,displayCopy:x=>x,Date,ready:0,tripReady:false,now,body:'',legacyTravelers:()=>'',expeditionLog:()=>'<section>탐험 일지</section>'};
 vm.createContext(ctx);vm.runInContext(lead,ctx);
 function render(ready){ctx.ready=ready;ctx.tripReady=!!ready;ctx.body='<section>귀환 보상 카드</section>';vm.runInContext('{'+body+'}',ctx);return [...ctx.body.matchAll(/받을 수 있는 보상|새로 열린 이야기|탐험 일지/g)].map(m=>m[0]);}
 assert.deepEqual(render(0),['탐험 일지']);assert.deepEqual(render(1),['받을 수 있는 보상','탐험 일지']);
 const {story}=creditReturn(state,'솔라',day,'crumb');creditReturn(state,'솔라',day,'crumb');
 assert.deepEqual(render(0),['새로 열린 이야기','탐험 일지']);assert.deepEqual(render(1),['받을 수 있는 보상','새로 열린 이야기','탐험 일지']);
 assert.match(ctx.body,/새로 열린 이야기 · 2/);assert.match(ctx.body,new RegExp('data-month-read="'+story.id+'-0"'));
 markChapterRead(state,story,0,day);render(0);assert.match(ctx.body,new RegExp('data-month-read="'+story.id+'-1"'));
 const fakeCard={querySelector:selector=>selector==='.sky-unread'?{set outerHTML(value){fakeCard.refreshed=value},remove(){fakeCard.removed=true}}:null};
 vm.runInContext('refreshRecordStory',ctx)(fakeCard);assert.match(fakeCard.refreshed,new RegExp('data-month-read="'+story.id+'-1"'));
 markChapterRead(state,story,1,day);vm.runInContext('refreshRecordStory',ctx)(fakeCard);assert.ok(fakeCard.removed);
 assert.deepEqual(render(0),['탐험 일지']);
 assert.match(source,/if\(card.querySelector\('\.trip-tab\[data-trip-tab="discover"\]\[aria-pressed="true"\]'\)\)refreshRecordStory\(card\)/);
});

test('record view hides legacy surveys without changing saved history or eligibility',async()=>{
 const {sharedRecords}=await import('../web/star-records.mjs');
 const {furnitureQuest}=await import('../web/furniture-quests.mjs');
 const state=createState(now);
 state.deskArchive={version:1,clears:1,records:[{uid:1,dustId:'crumb',name:'솔라',at:now,complete:true,items:['cotton']}]};
 state.adventureCount=1;
 const snapshot=JSON.stringify(state);
 const ctx={state,EXPEDITION_PAGE_SIZE,userPrefs:{language:'ko'},expeditionHistory,tripCopy:ko=>ko,uiIcon:()=>'',journalDateGroups:(rows,render)=>rows.map(render).join(''),Intl};
 vm.createContext(ctx);
 vm.runInContext(source.slice(source.indexOf('function expeditionLog('),source.indexOf("\ndocument.addEventListener('change'",source.indexOf('function expeditionLog('))),ctx);
 const html=vm.runInContext('expeditionLog()',ctx);
 assert.match(html,/탐험 일지/);assert.match(html,/탐험 0회/);assert.match(html,/아직 탐험 기록이 없어요/);
 assert.doesNotMatch(html,/직접 탐사|외곽 관측소|완주/);
 assert.ok(!sharedRecords(state,state.dusts[0]).flatMap(s=>s.entries).some(r=>r.kind==='desk'));
 assert.equal(JSON.stringify(state),snapshot);
 const loaded=restore(snapshot,now);
 assert.equal(loaded.deskArchive.records.length,1);
 assert.equal(loaded.adventureCount,1);
 assert.equal(furnitureQuest(loaded,'terrarium').locked,true);loaded.roomLevel=80;
 assert.ok(furnitureQuest(loaded,'terrarium').ready);
});

test('latest 30 receipts are kept on append and restore; pagination renders 5 at a time',()=>{
 const state=createState(now);
 for(let i=0;i<35;i++)appendExpeditionReturn(state,{at:now+i,dust:state.dusts[0],kind:'random',destination:'Test '+i,result:'return',loot:[]});
 state.adventureCount=35;
 assert.equal(state.expeditionHistory.length,30);
 assert.equal(state.expeditionHistory[0].at,now+34);
 assert.equal(state.expeditionHistory.at(-1).at,now+5);
 const oversized={...state,expeditionHistory:[...state.expeditionHistory,{...state.expeditionHistory[0],at:now-1}]};
 const restored=restore(JSON.stringify(oversized),now+35);
 assert.equal(restored.expeditionHistory.length,30);assert.equal(restored.adventureCount,35);
 const ctx={state,EXPEDITION_PAGE_SIZE,userPrefs:{language:'ko'},expeditionHistory,tripCopy:ko=>ko,uiIcon:()=>'',journalDateGroups:(rows,render)=>rows.map(render).join(''),Intl,practiceStories:[],displayCopy:x=>x,getDust:()=>null,esc:x=>x,rewardGroup:()=>'',expeditionLootChip:()=>'',notificationRow:r=>'<article>'+r.title+'</article>'};
 vm.createContext(ctx);
 vm.runInContext(source.slice(source.indexOf('function expeditionLog('),source.indexOf("\ndocument.addEventListener('change'",source.indexOf('function expeditionLog('))),ctx);
 for(const n of [5,10,15,20,25,30]){
  const html=vm.runInContext('expeditionLog('+n+')',ctx);
  assert.equal((html.match(/<article>/g)||[]).length,n);
  assert.match(html,/탐험 35회/);
  assert.equal(html.includes('data-expedition-more'),n<30);
  assert.match(html,/Test 34/);assert.doesNotMatch(html,/Test 4<\/article>/);
 }
});
