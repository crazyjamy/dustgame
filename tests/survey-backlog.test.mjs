import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createState,restore,inRoom} from '../web/dust-engine.mjs';
import {startDesk,finishDesk} from '../web/desk-exploration.mjs';
import {furnitureQuest,claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {depart,collectTrip,journal} from '../web/star-trips.mjs';
import {startAdventure,claimAdventure} from '../web/adventures.mjs';
import {takeFirstExpeditionBonus} from '../web/furniture.mjs';
const now=Date.parse('2026-12-10T00:00:00Z');
function owned(s,level=4){s.ownedFurniture.push('terrarium');s.furnitureLevels.terrarium=level;s.decorations.push('terrarium');return s;}
test('new condition credits past returns and grandfathered survey completion; claimed furniture is not duplicated',()=>{
 const s=createState(now);s.adventureCount=9;assert.equal(furnitureQuest(s,'terrarium').ready,false);
 s.adventureCount=10;assert.equal(furnitureQuest(s,"terrarium").ready,false);s.roomLevel=80;assert.ok(furnitureQuest(s,'terrarium').ready);
 s.adventureCount=0;s.deskArchive.clears=1;assert.ok(furnitureQuest(s,'terrarium').ready);
 assert.ok(claimFurnitureQuest(s,'terrarium',now).ok);assert.equal(claimFurnitureQuest(s,'terrarium',now).ok,false);
 const restored=restore(JSON.stringify(s),now);assert.equal(restored.furnitureLevels.terrarium,1);assert.equal(restored.deskArchive.clears,1);
});
test('legacy run restores and early return preserves collected reward, star, and old records, once only',()=>{
 const s=createState(now);s.gold=123;assert.ok(startDesk(s,1,now).ok);
 Object.assign(s.deskRun,{x:5.5,y:11.5,picked:['cotton']});
 const loaded=restore(JSON.stringify(s),now);assert.equal(inRoom(loaded).length,0);
 const before=loaded.materials.group.daily;assert.equal(finishDesk(loaded,now).ok,false);
 assert.ok(finishDesk(loaded,now,{legacyReturn:true}).ok);
 assert.equal(loaded.materials.group.daily,before+1);assert.equal(loaded.gold,123);assert.equal(inRoom(loaded).length,1);
 assert.equal(finishDesk(loaded,now,{legacyReturn:true}).ok,false);assert.equal(loaded.deskArchive.records.length,1);
 assert.equal(restore(JSON.stringify(loaded),now).deskArchive.records[0].items[0],'cotton');
});
test('completed legacy run retains original complete rewards and eligibility',()=>{
 const s=owned(createState(now));assert.ok(startDesk(s,1,now).ok);
 Object.assign(s.deskRun,{picked:['cotton','leaf','dew'],pushed:true,secret:true});
 const before=s.sparkles;const r=finishDesk(s,now,{legacyReturn:true});assert.ok(r.complete);assert.equal(s.sparkles,before+4);assert.equal(s.deskArchive.clears,1);
 assert.equal(s.adventureCount,1);
});
test('daily sample bonus is shared across distant and other timed returns and retained on reload',()=>{
 let s=owned(createState(now));assert.ok(depart(s,s.dusts[0],1,'moon',()=>0,now));
 journal(s).trip.skyTarget='Cru';journal(s).trip.chosen=true;
 let before=s.sparkles;assert.ok(collectTrip(s,now+20000,()=>0));assert.equal(s.sparkles-before,4);
 s=restore(JSON.stringify(s),now+20000);assert.ok(startAdventure(s,1,'bookshelf',now+30000).ok);
 assert.equal(claimAdventure(s,1,now+50000).rewards.sparkles,2);assert.equal(takeFirstExpeditionBonus(s,now+60000),0);
 const midnight=Date.parse('2026-12-10T15:00:00Z');assert.equal(takeFirstExpeditionBonus(s,midnight),4);assert.equal(takeFirstExpeditionBonus(s,midnight+1),0);
 assert.equal(s.furnitureLevels.terrarium,4);
});
test('new entries hidden, legacy resume remains while history is hidden',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.doesNotMatch(src,/data-desk-start>/);assert.match(src,/data-desk-legacy-return/);
 assert.match(src,/state.deskRun\?`<button[^\n]+data-trip-tab="survey"/);assert.doesNotMatch(src,/data-desk-history|function deskHistoryPanel/);
});
