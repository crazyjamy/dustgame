import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {ROOMS,roomCapacity} from '../web/rooms.mjs';
import {upgradeRoom} from '../web/economy.mjs';

test('both early expansions charge only the chosen wallet and persist through a reload',()=>{
 for(const first of ['gold','sparkles']) for(const second of ['gold','sparkles']){
  let s=createState(0);
  s.gold=900;
  s.sparkles=300;
  const wallets={gold:s.gold,sparkles:s.sparkles};
  for(const [currency,level,gold,sparkles] of [[first,2,240,80],[second,3,660,220]]){
   assert.equal(upgradeRoom(s,currency,level).ok,true);
   wallets[currency]-=currency==='gold'?gold:sparkles;
   s=restore(JSON.stringify(s),0);
   assert.equal(roomCapacity(s),level*2);
   assert.deepEqual({gold:s.gold,sparkles:s.sparkles},wallets);
   assert.equal(upgradeRoom(s,currency,level).ok,false);
  }
  s.gold=100000;
  const before=structuredClone(s);
  assert.equal(upgradeRoom(s,'gold',4).ok,true);
  assert.equal(s.gold,before.gold-2400);assert.equal(s.sparkles,before.sparkles);
 }
});
test('partial balances cannot be combined and the other wallet is never used automatically',()=>{
 const s=createState(0);
 for(const level of [2,3]){
  s.roomLevel=level-1;
  s.gold=ROOMS[level-1].goldCost-1;
  s.sparkles=ROOMS[level-1].cost-1;
  const before=structuredClone(s);
  for(const currency of ['gold','sparkles','other']) assert.equal(upgradeRoom(s,currency,level).ok,false);
  assert.deepEqual(s,before);
  s.gold++;
  assert.equal(upgradeRoom(s,'sparkles',level).ok,false);
  assert.equal(upgradeRoom(s,'gold',level).ok,true);
  assert.equal(s.gold,0);
 }
});

test('all later expansions charge exactly one wallet, reject insufficient funds and preserve save',()=>{
 for(let level=4;level<=100;level++){
  const r=ROOMS[level-1];
  assert.ok(r.goldCost>ROOMS[level-2].goldCost);
  for(const currency of ['gold','sparkles']){
   let s=createState(0);s.roomLevel=level-1;s.gold=r.goldCost-1;s.sparkles=r.cost-1;
   const before=structuredClone(s);
   assert.equal(upgradeRoom(s,currency,level).ok,false);assert.deepEqual(s,before);
   s[currency]++;assert.ok(upgradeRoom(s,currency,level).ok);
   assert.equal(s[currency],0);
   const other=currency==='gold'?'sparkles':'gold';
   assert.equal(s[other],before[other]);
   s=restore(JSON.stringify(s),0);assert.equal(s.roomLevel,level);assert.equal(s[currency],0);
   assert.equal(upgradeRoom(s,currency,level).ok,false);
  }
 }
 assert.equal(ROOMS[3].goldCost,2400);assert.equal(ROOMS[24].goldCost,30980);
});

import {goldAmount,goldInterval} from '../web/economy.mjs';
import {goldExpansionCost,homeCount,hasHomeSpace} from '../web/rooms.mjs';
import {isAway} from '../web/adventures.mjs';
import {furnitureLimit,placedCount} from '../web/furniture-space.mjs';
import {readFileSync} from 'node:fs';

test('gold ramp smooths full Sola production times up to 50 stars without changing other prices',()=>{
 const s=createState(0),d=s.dusts[0];
 let previous=0,total=0;
 for(const r of ROOMS.slice(1)){
  const l=r.level;
  assert.equal(r.capacity,l*2);
  assert.equal(r.cost,l<=6?[0,0,80,220,480,900,1500][l]:1500+225*(l-6));
  const prior=l<=3?[0,0,240,660][l]:Math.round((r.cost*5+100*(l-4))/10)*10;
  if(l>=5&&l<=24)assert.ok(r.goldCost<prior);
  else assert.equal(r.goldCost,prior);
  if(l>25)continue;
  total+=r.goldCost;
  s.roomLevel=l-1;
  const minutes=r.goldCost*goldInterval(s,d)/(60000*roomCapacity(s)*goldAmount(s,d));
  assert.ok(minutes>previous&&(!previous||minutes-previous<=15));
  previous=minutes;
 }
 assert.equal(total,350910);
 assert.deepEqual([1,4,5,6,10,25,100,101].map(goldExpansionCost),[undefined,2400,3600,4800,9720,30980,122850,undefined]);
});

test('expansion text counts returning stars, shows both payment outcomes in both languages',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const code=src.slice(src.indexOf('function starSpaceCounts'),src.indexOf('function shopGalaxyCard'))+src.slice(src.indexOf('function roomPriceText'),src.indexOf('function growthLevelTable'))+src.slice(src.indexOf('function currentGalaxyDetails'),src.indexOf('function expansionCard'));
 for(const language of ['ko','en']){
  const s=createState(0);
  s.roomLevel=5;s.gold=4900;s.sparkles=1499;
  s.dusts.push({...s.dusts[0],uid:2,stored:true});s.starTrips={trip:{uid:1}};
  const ui=Function('state','userPrefs','tripCopy','uiIcon','homeCount','isAway','furnitureLimit','placedCount','esc','displayCopy',code+';return {currentGalaxyDetails,roomPaymentControls,roomCostText}')(s,{language},(ko,en)=>language==='ko'?ko:en,()=>'',homeCount,isAway,furnitureLimit,placedCount,x=>x,x=>x);
  const text=ui.currentGalaxyDetails(ROOMS[4]);
  assert.match(text,/1 \/ 10[^]*(귀환 자리 1개 포함|1 reserved for return)/);
  assert.doesNotMatch(text,/빈자리|free spaces|최고 Lv|Max Lv/);
  const html=ui.roomPaymentControls(ROOMS[5]);
  assert.match(html,/data-upgrade-room="gold"[\s\S]+100[\s\S]+data-upgrade-room="sparkles"[^>]*disabled/);
  assert.match(ui.roomCostText(ROOMS[5]),/4,800.*1,500/);
  assert.ok(hasHomeSpace(s));
  assert.ok(upgradeRoom(s,'gold',6).ok);
  assert.equal(s.gold,100);assert.equal(s.sparkles,1499);
  assert.match(ui.currentGalaxyDetails(ROOMS[5]),/1 \/ 12[^]*(귀환 자리 1개 포함|1 reserved for return)/);
 }
});
