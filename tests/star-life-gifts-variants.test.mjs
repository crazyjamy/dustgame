import test from 'node:test';import assert from 'node:assert/strict';
import {createState,restore,mergeDust} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {emotionFor,motionGate,eligibleEmotion} from '../web/star-emotion-policy.mjs';
import {emotionNames} from '../web/gift-face-tween.mjs';
import {giveStarGift,giftStatus,preferredMaterial,mergeGiftHistory,inheritGiftDay,reserveWarning} from '../web/star-gifts.mjs';
import {giftVoices,giftVoicesEn} from '../web/star-gift-voices.mjs';
import {variants,applyVariant,selectedVariant} from '../web/ornament-variants.mjs';
import {journal} from '../web/star-trips.mjs';
import {sharedRecords} from '../web/star-records.mjs';
const now=Date.UTC(2026,11,11,14,59);
test('emotion selection is personality-specific, safe and transient; gate priority and cleanup',()=>{
 const counts=new Set();
 for(const d of DUSTS)for(const kind of ['idle','return','discovery','pet'])for(let i=0;i<12;i++){
  const e=emotionFor(d.id,kind,i);assert.ok(Object.hasOwn(emotionNames,e));assert.ok(!['sad','cry','angry','fear','lonely','disgust'].includes(e));counts.add(e);
 }
 assert.ok(counts.size>=20);assert.equal(eligibleEmotion({xp:2}),false);assert.equal(eligibleEmotion({xp:10}),true);
 const g=motionGate(),cancel=[];const idle=g.begin('idle',()=>cancel.push('idle'));assert.equal(g.begin('idle',()=>{}),null);
 const gift=g.begin('gift',()=>cancel.push('gift'));assert.deepEqual(cancel,['idle']);g.end(idle);assert.equal(g.current,gift);assert.equal(g.begin('pet',()=>{}),null);g.stop();assert.deepEqual(cancel,['idle','gift']);assert.equal(g.current,null);
});
test('all 50 gifts use approved mapping and voices, once per Korean date; no currency or growth changes',()=>{
 const tally=[0,0,0];for(const d of DUSTS){const s=createState(now);s.dusts[0].id=d.id;s.dusts[0].xp=4;journal(s).stock=[3,3,3];
 const i=preferredMaterial(d.id);tally[i]++;assert.equal(giftVoices[d.id].length,2);assert.equal(giftVoicesEn[d.id].length,2);const prev=[s.gold,s.sparkles,s.dusts[0].xp,s.gifts];
 const r=giveStarGift(s,1,i,now);assert.ok(r.preferred&&r.discovered);assert.equal(s.starTrips.stock[i],2);assert.deepEqual([s.gold,s.sparkles,s.dusts[0].xp,s.gifts],prev);
 assert.equal(giveStarGift(s,1,i,now).ok,false);assert.equal(giftStatus(s,1,now+60000).done,false);
 const restored=restore(JSON.stringify(s),now);assert.equal(giftStatus(restored,1,now).done,true);assert.equal(sharedRecords(restored,restored.dusts[0]).flatMap(x=>x.entries).filter(x=>x.key.startsWith('gift:')).length,2);
 assert.ok(giveStarGift(restored,1,i,now+60000).ok);
 }assert.deepEqual(tally,[20,15,15]);
});
test('gift eligibility, reserve, merge and farewell day transfer',()=>{
 const s=createState(now);journal(s).stock=[3,3,3];assert.equal(giveStarGift(s,1,0,now).ok,false);s.dusts[0].xp=4;
 assert.equal(reserveWarning(s,0,1),true);s.dusts[0].stored=true;assert.equal(giveStarGift(s,1,0,now).ok,false);s.dusts[0].stored=false;s.adventures=[{uid:1}];assert.equal(giveStarGift(s,1,0,now).ok,false);s.adventures=[];
 assert.equal(giveStarGift(s,1,1,now).ok,true);s.starGifts.individuals[2]={id:'crumb',day:Math.floor((now+9*3600000)/86400000),firstAt:now-1000,favoriteAt:now-1000};mergeGiftHistory(s,1,2);assert.equal(s.starGifts.individuals[1].firstAt,now-1000);assert.equal(s.starGifts.individuals[2],undefined);inheritGiftDay(s,1,3);assert.equal(s.starGifts.individuals[3].day,s.starGifts.individuals[1].day);assert.equal(s.starGifts.individuals[3].firstAt,null);
});
test('all 23 variants preserve existing ownership, effects, and storage; one-time cost and free switching',()=>{
 assert.equal(Object.keys(variants).length,23);const totals=[0,0,0];for(const [id,v] of Object.entries(variants)){
 const s=createState(now),j=journal(s);s.gold=240;j.stock=[10,10,10];s.ownedFurniture=[id];s.furnitureLevels[id]=2;
 const n=['woodStool','shellLamp','moonShelf'].indexOf(id);if(n>=0){s.ownedFurniture=[];delete s.furnitureLevels[id];j.crafted[n]=true;j.levels[n]=2;}
 j.ornaments={[id]:'equipped'};assert.equal(selectedVariant(s,id),'old');const levels=JSON.stringify(s.furnitureLevels);
 assert.equal(applyVariant(s,id,'new'),true,id);totals[v.material]+=3;assert.equal(j.stock[v.material],7);assert.equal(j.ornaments[id],'stored');assert.equal(selectedVariant(s,id),'new');
 assert.equal(applyVariant(s,id,'base'),true);assert.equal(applyVariant(s,id,'old'),true);assert.equal(applyVariant(s,id,'new'),true);assert.equal(j.stock[v.material],7);assert.equal(JSON.stringify(s.furnitureLevels),levels);
 const restored=restore(JSON.stringify(s),now);assert.equal(selectedVariant(restored,id),'new');
 }assert.deepEqual(totals,[24,27,18]);
});
test('legacy save roundtrip and failed material actions do not spend or create ownership',()=>{
 const s=createState(now);s.dusts[0].xp=4;const j=journal(s);j.stock=[0,0,0];delete s.starGifts;delete j.newOrnaments;
 const restored=restore(JSON.stringify(s),now);assert.equal(restored.starGifts,undefined);
 const before=JSON.stringify(restored);
 for(const i of [0,1,2])assert.equal(giveStarGift(restored,1,i,now).ok,false);
 assert.equal(JSON.stringify(restored),before);
 for(const id of Object.keys(variants))assert.equal(applyVariant(restored,id,'new'),false);
 assert.equal(JSON.stringify(restored),before);
});
