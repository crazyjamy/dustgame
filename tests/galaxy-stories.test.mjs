import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {ROOMS,ROOM_CHAPTERS,claimRoomChapter} from '../web/rooms.mjs';
import {galaxyStory,galaxyStoryRead,readGalaxyStory,galaxyStoryProgress,galaxyStoryGroups} from '../web/galaxy-stories.mjs';
import {encodeSave,decodeSave,hasConcurrentProgress} from '../web/save-files.mjs';
import {defaultPreferences} from '../web/player-settings.mjs';
import {upgradeRoom} from '../web/economy.mjs';
test('100 unique stories, original 11 sources and 89 complete Korean and English records',()=>{
 const records=ROOMS.map(r=>galaxyStory(r.level));
 assert.equal(new Set(records.map(r=>r.title)).size,100);
 assert.equal(records.filter(r=>r.chapter).length,10);
 assert.equal(records[0].title,ROOMS[0].storyTitle);assert.equal(records[0].body,ROOMS[0].story);
 for(const r of records){
  assert.ok(r.title&&r.body);
  if(r.chapter){assert.deepEqual(r.chapter,ROOM_CHAPTERS.find(c=>c.level===r.level));assert.equal(r.title,r.chapter.title);assert.equal(r.body,r.chapter.body);}
  else if(r.level>1){assert.ok(r.enTitle&&r.enBody);assert.doesNotMatch(r.enTitle+r.enBody,/[가-힣]/);}
 }
 for(const invalid of [0,-1,101,2.5,'2',null,undefined])assert.equal(galaxyStory(invalid),null);
});
test('every reached level unlocks exactly its own story including after an actual expansion',()=>{
 const s=createState(0);s.gold=1e9;
 for(let level=1;level<=100;level++){
  assert.equal(s.roomLevel,level);
  assert.equal(galaxyStoryProgress(s).firstUnread,level);
  assert.equal(readGalaxyStory(s,level+1),false);
  assert.equal(galaxyStoryGroups(s).flatMap(g=>g.levels).length,level);
  assert.equal(readGalaxyStory(s,level),true);
  assert.equal(readGalaxyStory(s,level),true);
  assert.deepEqual(galaxyStoryProgress(s),{unlocked:level,read:level,unread:0,firstUnread:null});
  if(level<100)assert.ok(upgradeRoom(s,'gold',level+1,0).ok);
 }
 assert.equal(s.roomGrowth.storyRead.length,90);assert.equal(s.roomGrowth.read.length,10);
});
test('new and prologue reading changes only reading records, never grants claims or currency',()=>{
 const s=createState(0);s.roomLevel=100;
 const before=structuredClone(s);
 for(let n=1;n<=100;n++){
  assert.ok(readGalaxyStory(s,n));
  if(n%10!==0)assert.equal(claimRoomChapter(s,n).ok,false);
 }
 assert.ok(hasConcurrentProgress(s,before,before));
 s.roomGrowth.storyRead=[];s.roomGrowth.read=[];assert.deepEqual(s,before);
});
test('legacy saves keep all previous reads, rewards, decor and other progress on reload/export',()=>{
 const s=createState(0);s.roomLevel=25;delete s.roomGrowth.storyRead;
 s.roomGrowth.read=[10,20];s.roomGrowth.claimed=[10];s.roomGrowth.decor=10;
 const loaded=restore(JSON.stringify(s),0);
 assert.deepEqual(loaded.roomGrowth.storyRead,[]);
 assert.deepEqual(loaded.roomGrowth.read,[10,20]);assert.deepEqual(loaded.roomGrowth.claimed,[10]);assert.equal(loaded.roomGrowth.decor,10);
 assert.equal(galaxyStoryRead(loaded,10),true);assert.equal(galaxyStoryProgress(loaded).firstUnread,1);
 for(const n of [25,1,2])assert.ok(readGalaxyStory(loaded,n));
 assert.equal(claimRoomChapter(loaded,10).ok,false);assert.equal(claimRoomChapter(loaded,20).ok,true);
 const imported=decodeSave(encodeSave(loaded,defaultPreferences(),0),0).state;
 assert.deepEqual(imported.roomGrowth,loaded.roomGrowth);
 assert.equal(claimRoomChapter(imported,20).ok,false);
 assert.equal(galaxyStoryProgress(imported).firstUnread,3);
});
test('malformed new read records rejected without touching existing reward state',()=>{
 for(const value of [null,{},[0],[10],[101],[2,2],['2'],[2.5],[26]]){
  const s=createState(0);s.roomLevel=25;s.roomGrowth.storyRead=value;
  assert.throws(()=>restore(JSON.stringify(s),0),/invalid galaxy story reads/);
 }
});

test('short growth records reuse compact reader context and native disclosures',async()=>{
 const {readFileSync}=await import('node:fs');
 const js=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const css=readFileSync(new URL('../web/galaxy-looks.css',import.meta.url),'utf8');
 assert.match(js,/const cover=[^\n]+shared-reader-context galaxy-story-context/);
 assert.match(js,/if\(focusKey\?\.\[0\]==='roomStory'[^\n]+requestAnimationFrame/);
 assert.match(css,/\.galaxy-stories\[data-card-surface="card"\] \{ padding: var\(--space-panel\)/);
 assert.match(css,/\.galaxy-archive\[open\] \+ \.galaxy-shortcuts \{ display: none;/);
 assert.match(css,/\.galaxy-stories details\[open\] > summary.chapter-list-row > \.ui-icon \{ transform: rotate\(90deg\)/);
});

test('Nari and the map share one episode list with separate unread and claim states',async()=>{
 const {readFileSync}=await import('node:fs');
 const {storyRow,storyStep,recordGroup,disclosureSummary}=await import('../web/story-timeline.mjs');
 const {english}=await import('../web/english.mjs');
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const code=source.slice(source.indexOf('function galaxyStoryTitle('),source.indexOf('function roomListContent('));
 for(const en of [false,true]){
  const state=createState(0);
  state.roomLevel=20;
  const context={galaxyMapStart:null,albumDot:"*",icon:()=>"",uiIcon:()=>"",ornamentArt:()=>"",esc:x=>x,state,ROOM_CHAPTERS,galaxyStory,galaxyStoryGroups,galaxyStoryProgress,galaxyStoryRead,
   storyRow,storyStep,recordGroup,disclosureSummary,displayCopy:en?english:x=>x,tripCopy:(ko,eng)=>en?eng:ko};
  const render=Function(...Object.keys(context),code+';return (start=null)=>{galaxyMapStart=start;const pending=pendingGalaxyRewards();return galaxyRewardCards(pending)+galaxyStoryRows(pending)}')(...Object.values(context));
  const summary=()=>render().replace(/<details class="ui-disclosure galaxy-archive"[\s\S]*<\/details>/,'');
  for(let n=1;n<=20;n++)if(n!==10&&n!==20)readGalaxyStory(state,n);
  assert.match(summary(),/data-room-story="10" data-galaxy-next-story/);
  assert.doesNotMatch(summary(),/data-story-reward-ready/);
  readGalaxyStory(state,10);
  assert.match(summary(),/data-room-story="20" data-galaxy-next-story/);
  assert.match(summary(),/data-room-reward="10"/);
  assert.ok(summary().includes(en?'<strong>×3</strong>':'<strong>3개</strong>'));
  assert.doesNotMatch(summary(),/galaxy-rewards/);
  readGalaxyStory(state,20);
  const before=structuredClone(state);
  const html=render();
  assert.deepEqual(state,before);
  assert.match(summary(),/galaxy-rewards/);
  assert.equal(summary().match(/data-room-reward=/g).length,2);
  assert.doesNotMatch(html,/data-galaxy-next-story|data-room-story="21"/);
  assert.equal(html.match(/class="album-episode"/g).length,10);
  if(en)assert.doesNotMatch(html,/[가-힣]/);
  assert.ok(claimRoomChapter(state,10).ok);
  assert.doesNotMatch(summary(),/galaxy-rewards|data-room-reward="10"/);
  assert.match(render(1),en?/Reward claimed/:/보상 받음/);
  assert.ok(claimRoomChapter(state,20).ok);
  assert.doesNotMatch(render(),/galaxy-shortcuts|data-story-reward-ready|data-room-reward=/);
 }
});

test('galaxy reader reward and first memory use the shared minimum action target',async()=>{
 const {readFileSync}=await import('node:fs');
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const reader=source.slice(source.indexOf('function openGalaxyStory('),source.indexOf("storyModal('room-chapter'",source.indexOf('function openGalaxyStory(')));
 for(const hook of ['data-room-reward','data-room-memory']){
  const button=reader.match(new RegExp('<button[^>]*'+hook+'[^>]*>'))?.[0];
  assert.ok(button?.includes('data-card-part="action"'),hook);
 }
});
