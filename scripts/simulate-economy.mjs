// Synthetic new games. All spending is gold, no pets, trips, gifts, merges
// or story rewards. Draws are free and unweighted, using a reproducible seed.
// Collect manually every 30 minutes. Refill spaces and buy upgrades on visits.
import {createState,mix,finishMix,restore} from '../web/dust-engine.mjs';
import {ROOMS,collectGold,upgradeRoom,upgradeFurniture} from '../web/economy.mjs';
import {canUpgrade,upgradeCost} from '../web/furniture.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {homeCount,roomCapacity} from '../web/rooms.mjs';

function play(strategy,seed){
 const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
 let time=0,s=createState(time);
 const visits={};
 for(let turn=0;turn<=1500;turn++){
  for(const d of s.dusts)collectGold(s,d.uid,time);
  if(strategy!=='none')for(const id of ['lamp','cushion','hourglass']){
   if(!s.ownedFurniture.includes(id))claimFurnitureQuest(s,id,time);
   while(canUpgrade(s,s.furnitureLevels[id])&&s.gold>=upgradeCost(s,id))
    if(!upgradeFurniture(s,id,time).ok)throw Error('upgrade');
  }
  const next=ROOMS[s.roomLevel];
  if(s.gold>=next.goldCost){
   if(!upgradeRoom(s,'gold',next.level,time).ok)throw Error('expansion');
   s=restore(JSON.stringify(s),time);
   if([2,5,10,15,25,50,80,100].includes(s.roomLevel))visits[s.roomLevel]=turn;
   if(s.roomLevel===100)return visits;
  }
  const target=strategy==='half'?Math.max(2,roomCapacity(s)/2):roomCapacity(s);
  while(homeCount(s)<target){
   if(!mix(s,{},time,random).ok)throw Error('mix');
   time+=1400;
   finishMix(s,time);
  }
  time+=1800000;
 }
 throw Error('did not reach Lv.100');
}
for(const strategy of ['none','full','half']){
 const rows=Array.from({length:5},(_,i)=>play(strategy,i+1));
 const result={};
 for(const level of Object.keys(rows[0])){
  const sorted=rows.map(r=>r[level]).sort((a,b)=>a-b);
  result[level]=[sorted[0],sorted[2],sorted[4]];
 }
 console.log(strategy,JSON.stringify(result));
}
