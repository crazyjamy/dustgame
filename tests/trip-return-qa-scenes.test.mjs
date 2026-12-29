import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {normalizeScene,sceneState} from '../web/dev-trip-scenes.mjs';
import {restore} from '../web/dust-engine.mjs';
import {journal,collectTrip,destinations} from '../web/star-trips.mjs';
import {activeStory,creditReturn,status,completedPostcards} from '../web/monthly-sky.mjs';
import {giftStatus,giveStarGift} from '../web/star-gifts.mjs';
const now=Date.UTC(2026,11,14,10),day='2026-12-14';
const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
test('fifth story and ready furniture are simultaneously earned by actual collection',()=>{
 let s=sceneState(normalizeScene({mode:'returnFinal'}),now),story=activeStory(s,day);
 assert.equal(status(s,story,day).credits,4);assert.equal(journal(s).stock[0],2);
 assert.ok(collectTrip(s,now,()=>0));assert.ok(creditReturn(s,'솔라',day,'crumb').opened);
 s=restore(JSON.stringify(s),now);
 assert.equal(journal(s).stock[0],3);assert.equal(s.monthlySky.entries[story.id].finalPending,true);
 assert.equal(completedPostcards(s,day).filter(x=>x.story.id===story.id).length,1);
});
test('gift rehearsal permits exactly one gift with no other reward',()=>{
 let s=sceneState(normalizeScene({mode:'returnGift'}),now);
 assert.ok(collectTrip(s,now,()=>0));assert.equal(journal(s).stock[0],1);
 const gold=s.gold;assert.ok(giftStatus(s,s.dusts[0].uid,now).eligible);
 assert.ok(giveStarGift(s,s.dusts[0].uid,0,now).ok);
 assert.equal(s.gold,gold);assert.ok(!giveStarGift(s,s.dusts[0].uid,0,now).ok);
});
test('other star rehearsal has a selected ineligible star and eligible returning dew star',()=>{
 let s=sceneState(normalizeScene({mode:'returnAlternate'}),now);
 assert.equal(s.selectedUid,s.dusts[1].uid);assert.equal(journal(s).trip.uid,s.dusts[0].uid);
 assert.equal(Math.floor(journal(s).trip.q/2),1);assert.ok(collectTrip(s,now,()=>0));
 s=restore(JSON.stringify(s),now);assert.equal(s.selectedUid,s.dusts[1].uid);
 assert.equal(journal(s).stock[1],1);assert.equal(s.dusts[0].id,'linen');
});
test('UX labels use the actual quest, actual ornament target, placement and active trip bonus',()=>{
 assert.match(source,/function blueprintClue\(d\)[\s\S]{0,200}d\.quests\[0\]/);
 assert.match(source,/variants\[ornament\]\.name\+' 장식 살펴보기'/);
 assert.match(source,/tripGold\(state,i\)-d\.gold/);
 assert.match(source,/!known\?\x60<p data-card-part="description">\$\{esc\(blueprintClue\(d\)\)\}/);
});

test('Legacy rewards preserve a resident by UID even for identical stars, with one payout across reload',async()=>{
 const {startAdventure,claimAdventure}=await import('../web/adventures.mjs');
 const {createState}=await import('../web/dust-engine.mjs');
 const s=createState(now);
 const other={...s.dusts[0],uid:s.nextUid++};
 s.dusts.push(other);
 assert.ok(startAdventure(s,1,'bookshelf',now).ok);
 assert.equal(s.selectedUid,other.uid);
 assert.ok(claimAdventure(s,1,now+20000).ok);
 const loaded=restore(JSON.stringify(s),now+20000);
 assert.equal(loaded.selectedUid,other.uid);
 const before=structuredClone(loaded);
 assert.equal(claimAdventure(loaded,1,now+20000).ok,false);
 assert.deepEqual(loaded,before);
});

test('Missing, away or stored selection falls back to the returning star, never pays twice',()=>{
 for(const invalid of ['missing','away','stored']){
  const s=sceneState(normalizeScene({mode:'returnAlternate'}),now);
  if(invalid==='missing')s.selectedUid=999;
  if(invalid==='away')s.adventures.push({uid:s.selectedUid,end:now+1000});
  if(invalid==='stored')s.dusts[1].stored=true;
  assert.ok(collectTrip(s,now,()=>0));
  assert.equal(s.selectedUid,s.dusts[0].uid);
  const before=structuredClone(s);
  assert.equal(collectTrip(s,now),false);
  assert.deepEqual(s,before);
 }
});
