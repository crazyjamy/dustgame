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
