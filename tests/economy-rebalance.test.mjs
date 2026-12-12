import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore,pet,storeDust,takeOutDust} from '../web/dust-engine.mjs';
import {FURNITURE,collectGold,collectAllGold,toggleFurniture,upgradeFurniture,upgradeRoom,goldProduction} from '../web/economy.mjs';
import {claimFurnitureQuest,furnitureQuest,unlockGalaxy} from '../web/furniture-quests.mjs';
import {upgradeGalaxy,furnitureEffect} from '../web/furniture.mjs';
import {depart,collectTrip,workshop,journal} from '../web/star-trips.mjs';
import {english} from '../web/english.mjs';
function own(s,id,level=1,t=0){
 s.ownedFurniture.push(id);s.furnitureLevels[id]=level;
 assert.ok(toggleFurniture(s,id,t).placed);
}
const reload=(s,t)=>restore(JSON.stringify(s),t);
test('earned cycles keep their original value through placement, upgrades, removal, expansion and reload',()=>{
 let s=createState(0);s.roomLevel=15;s.gold=50000;
 const earned=goldProduction(s,s.dusts[0],1800000).amount;
 own(s,'hourglass',10,1800000);
 assert.equal(collectGold(s,1,1800000).amount,earned);
 own(s,'cushion',1,1800000);
 assert.ok(upgradeFurniture(s,'cushion',1900000).ok);
 assert.ok(toggleFurniture(s,'hourglass',2000000).ok);
 assert.ok(upgradeRoom(s,'gold',16,2000000).ok);
 s=reload(s,2000000);
 assert.equal(collectGold(s,1,2100000).amount,Math.floor(10*(1.18+1.21+1.06)));
 assert.equal(collectGold(s,1,2100000).ok,false);
});
test('a new galaxy bonus cannot reprice the previous 30 minutes',()=>{
 const s=createState(0);s.gold=1000;
 upgradeRoom(s,'gold',2,0);upgradeRoom(s,'gold',3,1800000);
 assert.equal(collectGold(s,1,1800000).amount,90);
 assert.equal(collectGold(s,1,1820000).amount,2);
});
test('whole and fractional gold are independent of claim frequency',()=>{
 for(const step of [20000,300000,1800000]){
  let s=createState(0);s.roomLevel=5;own(s,'cushion',3);
  for(let t=step;t<=1800000;t+=step){collectGold(s,1,t);s=reload(s,t);}
  assert.equal(s.gold-60,196);
  assert.equal(s.dusts[0].pricedUnits,20);
 }
});
test('16 stars, one receiver: same reward every 20 seconds, 5 minutes or half hour',()=>{
 for(const step of [20000,300000,1800000]){
  let s=createState(0);s.roomLevel=20;s.fairyOwned=true;
  s.dusts=Array.from({length:16},(_,i)=>({...s.dusts[0],uid:i+1}));s.nextUid=17;
  own(s,'musicbox',3);
  for(let t=step;t<=1800000;t+=step){collectAllGold(s,t);s=reload(s,t);}
  assert.equal(s.sparkles-6,18);
  assert.equal(collectAllGold(s,1800000).ok,false);
  assert.equal(collectAllGold(s,9000000).sparkles,18);
 }
});
test('receiver pauses through a trip, storage and removal; no bonus for last-second placement',()=>{
 let s=createState(0);s.roomLevel=20;
 own(s,'musicbox',3,300000);
 assert.equal(collectGold(s,1,300000).sparkles,0);
 assert.ok(depart(s,s.dusts[0],1,'leaf',()=>.99,400000,0));
 s=reload(s,500000);
 assert.ok(collectTrip(s,1000000));
 storeDust(s,1,1100000);takeOutDust(s,1,1800000);
 toggleFurniture(s,'musicbox',1850000);toggleFurniture(s,'musicbox',2500000);
 assert.equal(collectGold(s,1,2540000).sparkles,0);
 assert.equal(collectGold(s,1,2560000).sparkles,3);
});
test('daily pet bonus is per star across reload and resets at Korean midnight',()=>{
 const now=Date.parse('2026-12-12T14:59:00Z');
 let s=createState(now);own(s,'plant',10,now);
 assert.equal(pet(s,now).amount,6);s=reload(s,now);
 assert.equal(pet(s,now+1100).amount,1);
 assert.equal(pet(s,now+60000).amount,6);
});
test('all furniture gates, cumulative counts and translated conditions',()=>{
 const s=createState(0);
 for(const [level,total] of [[1,2],[3,4],[5,6],[10,9],[15,11],[25,14],[35,16],[50,18],[70,19],[80,20]]){
  assert.equal(Object.values(unlockGalaxy).filter(x=>x<=level).length,total);
 }
 for(const {id} of FURNITURE){
  s.roomLevel=unlockGalaxy[id]-1;
  assert.equal(claimFurnitureQuest(s,id).ok,false);
  assert.doesNotMatch(english(furnitureQuest(s,id).condition),/[가-힣]/);
  for(let lv=1;lv<=10;lv++)assert.doesNotMatch(english(furnitureEffect({...s,ownedFurniture:[id],furnitureLevels:{[id]:lv}},id)),/[가-힣]/);
 }
});
test('regular and crafted upgrade limits check before charging at each tier',()=>{
 const s=createState(0);s.gold=100000;
 own(s,'rug');const j=journal(s);j.crafted[0]=true;j.levels[0]=1;
 for(let l=2;l<=10;l++){
  s.roomLevel=upgradeGalaxy[l]-1;const before=structuredClone(s);
  assert.equal(upgradeFurniture(s,'rug').ok,false);
  assert.equal(workshop(s,'upgrade',0),false);assert.deepEqual(s,before);
  s.roomLevel++;assert.ok(upgradeFurniture(s,'rug').ok);
  assert.ok(workshop(s,'upgrade',0));
 }
 assert.equal(s.gold,100000-39350-900);
 assert.equal(restore(JSON.stringify(s),0).furnitureLevels.rug,10);
});
import {DUSTS} from '../web/dust-data.mjs';
test('fully grown legendary star keeps high-value production when bonuses are removed',()=>{
 let s=createState(0);s.roomLevel=100;
 const d=s.dusts[0];d.id=DUSTS.find(x=>x.rarity==='legend').id;d.xp=10;
 own(s,'cushion',10);own(s,'hourglass',10);
 const expected=goldProduction(s,d,1800000).amount;
 toggleFurniture(s,'hourglass',1800000);
 s=reload(s,1800000);
 assert.equal(collectGold(s,1,1800000).amount,expected);
});
test('companion growth credit accumulates without speeding up repeated petting',()=>{
 const s=createState(0),d=s.dusts[0];
 s.finalObservations[d.id]={kind:'observation'};own(s,'teacup',10);
 assert.ok(pet(s,0).ok);assert.equal(pet(s,1099).ok,false);
 assert.ok(pet(s,1100).ok);assert.equal(d.xp,1);assert.equal(d.careBonus,0);
});
test('receiver upgrade does not increase time already earned',()=>{
 const s=createState(0);s.roomLevel=20;s.gold=1000;
 own(s,'musicbox',1);assert.ok(upgradeFurniture(s,'musicbox',300000).ok);
 assert.equal(collectGold(s,1,600000).sparkles,3);
});
