import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {journal,depart,collectTrip,workshop,tripSeconds} from '../web/star-trips.mjs';
import {giveStarGift,preferredMaterial,reserveWarning} from '../web/star-gifts.mjs';
import {giftVoices,giftVoicesEn} from '../web/star-gift-voices.mjs';
import {giftMotion} from '../web/gift-motion.mjs';
const start=Date.UTC(2026,11,11,0);
test('seven days of real expedition returns and optional gifts preserve crafting path',()=>{
 const results=[];
 for(const gifts of [0,1,2]){
  let s=createState(start);s.dusts[0].xp=4;
  let craftedDay=null,spent=0;
  for(let day=0;day<7;day++){
   const now=start+day*86400000;
   for(let n=0;n<2;n++){
    assert.ok(depart(s,s.dusts[0],3,'leaf',()=>0,now+n*100000,0));
    assert.ok(collectTrip(s,now+n*100000+tripSeconds[0]*1000,()=>0));
   }
   if(gifts===1||gifts===2&&journal(s).stock[0]>3){if(giveStarGift(s,1,0,now+300000).ok)spent++;}
   if(craftedDay===null&&workshop(s,'craft',0))craftedDay=day+1;
   s=restore(JSON.stringify(s),now+300000);
  }
  results.push([craftedDay,spent,journal(s).stock[0]]);
 }
 assert.deepEqual(results,[[2,0,11],[3,7,4],[2,5,6]]);
});
test('all species have unique bilingual voice pairs and two discernible gift reactions',()=>{
 for(const voices of [giftVoices,giftVoicesEn]){
  assert.equal(new Set(DUSTS.map(d=>voices[d.id].join('|'))).size,50);
  for(const d of DUSTS)assert.notEqual(voices[d.id][0],voices[d.id][1]);
 }
 for(const d of DUSTS){const a=giftMotion(d.id),b=giftMotion(d.id,true);assert.notEqual(a.face,b.face);assert.notDeepEqual(a.frames,b.frames);assert.ok([0,1,2].includes(preferredMaterial(d.id)));}
});
test('late game six actual returns per day supports three gifts, or preserves nothing at full consumption',()=>{
 for(const dailyGifts of [3,6]){
  let s=createState(start);
  const species=[0,1,2].map(i=>DUSTS.find(d=>preferredMaterial(d.id)===i));
  s.dusts=Array.from({length:6},(_,i)=>({uid:i+1,id:species[i%3].id,xp:10,stored:false,readStories:[]}));
  s.nextUid=7;
  for(let day=0;day<7;day++){
   const now=start+day*86400000;
   for(let i=0;i<3;i++)for(let n=0;n<2;n++){
    const t=now+(i*2+n)*100000;
    assert.ok(depart(s,s.dusts[0],6,'dew',()=>0,t,i));
    assert.ok(collectTrip(s,t+tripSeconds[i]*1000,()=>0));
   }
   for(let i=0;i<dailyGifts;i++)assert.ok(giveStarGift(s,i+1,i%3,now+700000).ok);
   s=restore(JSON.stringify(s),now+700000);
  }
  assert.deepEqual(journal(s).stock,dailyGifts===3?[7,7,7]:[0,0,0]);
 }
});
