import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore,getDust} from '../web/dust-engine.mjs';
import {collectGold,collectAllGold,goldProduction} from '../web/economy.mjs';
import {bundleQuote,buyBundle,giftFirst,distantSeconds} from '../web/economy-support.mjs';
import {giveStarGift,preferredMaterial} from '../web/star-gifts.mjs';
import {depart,collectTrip} from '../web/star-trips.mjs';

test('Moa first snapshot sums fractions across individual collections and reload',()=>{
 let s=createState(0);s.fairyOwned=true;s.roomLevel=99;
 s.dusts.push({...structuredClone(s.dusts[0]),uid:2});s.nextUid=3;
 const all=collectAllGold(structuredClone(s),120000);
 assert.equal(all.bonus,9);
 const one=collectGold(s,1,120000);
 assert.equal(one.bonus,4);
 s=restore(JSON.stringify(s),120000);
 assert.equal(collectGold(s,2,140000).bonus,5);
 assert.equal(collectAllGold(s,300000).bonus,undefined);
 assert.ok(collectAllGold(s,15*3600000).bonus);
 s.roomLevel=100;
 assert.equal(collectAllGold(s,39*3600000).bonus,undefined);
});
test('discount is atomic, expires at KST midnight and never credits spare change',()=>{
 let s=createState(0);const d=getDust('crumb'),v={group:d.group,rarity:d.rarity,essence:d.essence};
 assert.equal(bundleQuote(s,v,0),null);
 s.materials.essence[v.essence]=0;
 assert.equal(bundleQuote(s,v,0).discount,0);
 s.fairyOwned=true;s.sparkles=100;
 const q=bundleQuote(s,v,0);
 assert.equal(q.discount,Math.min(20,q.gross));
 assert.equal(buyBundle(s,v,'stale',0),false);
 assert.equal(buyBundle(s,v,JSON.stringify(q),0),true);
 assert.equal(s.sparkles,100-q.total);
 assert.equal(buyBundle(s,v,JSON.stringify(q),0),false);
 s=restore(JSON.stringify(s),1);s.materials.essence[v.essence]=0;
 assert.equal(bundleQuote(s,v,53999999).discount,0);
 s.sparkles=0;
 assert.equal(buyBundle(s,v,JSON.stringify(bundleQuote(s,v,1)),1),false);
 assert.equal(bundleQuote(s,v,54000000).discount,q.discount);
});
test('gift suggestion respects discovery, stock and daily history',()=>{
 const s=createState(0),star=s.dusts[0];star.xp=4;
 const i=preferredMaterial(star.id),o={material:i,cost:2,stock:2,gold:1};
 assert.equal(giftFirst(s,o,0),undefined);
 s.starGifts={version:1,preferences:{[star.id]:true},individuals:{}};
 assert.equal(giftFirst(s,o,0),star);
 assert.equal(giftFirst(s,{...o,stock:3},0),undefined);
 s.starTrips={stock:[2,2,2]};
 assert.ok(giveStarGift(s,1,i,0).ok);
 assert.equal(giftFirst(s,o,1),undefined);
});
test('distant time uses reduced duration, old timer persists and idle clock only resumes once',()=>{
 assert.deepEqual([20,45,90,67.5].map(distantSeconds),[90,90,135,101.25]);
 let s=createState(0);
 depart(s,s.dusts[0],1,'moon',()=>0,45000,0);
 Object.assign(s.starTrips.trip,{duration:120,end:165000});
 assert.equal(goldProduction(s,s.dusts[0],180000).cycles,3);
 s=restore(JSON.stringify(s),180000);
 assert.equal(s.starTrips.trip.end,165000);
 assert.ok(collectTrip(s,200000));
 assert.equal(collectGold(s,1,200000).amount,4);
 assert.equal(collectTrip(s,200000),false);
});

import {windReduction} from '../web/furniture.mjs';
test('Distant sky preview and departure share exact millisecond durations across all wind levels',()=>{
 const expected=[135,130.95,128.25,124.2,121.5,117.45,114.75,110.7,108,103.95,101.25];
 for(const [level,seconds] of expected.entries()){
  const factor=1-windReduction(level)/100;
  assert.equal(distantSeconds(90*factor),seconds);
  assert.equal(distantSeconds(45*factor),90);
  assert.equal(distantSeconds(20*factor),90);
  assert.equal(Math.round(distantSeconds(90*factor)*1000),[135000,130950,128250,124200,121500,117450,114750,110700,108000,103950,101250][level]);
 }
});
