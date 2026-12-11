import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,mix,finishMix,mergeDust,readStory,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {journal,depart,collectTrip,workshop,tripSeconds} from '../web/star-trips.mjs';
import {giveStarGift,giftStatus} from '../web/star-gifts.mjs';
import {applyVariant,selectedVariant} from '../web/ornament-variants.mjs';
import {createIdleRotation} from '../web/star-emotion-policy.mjs';
import {socialEmotion,storyEmotion} from '../web/story-emotions.mjs';
const now=Date.UTC(2026,11,11,0);
test('new player actual mix, merge, story, expedition, first gift and reload',()=>{
 let s=createState(now);const d=s.dusts[0],recipe=DUSTS.find(x=>x.id===d.id);
 assert.equal(giftStatus(s,d.uid,now).eligible,false);
 for(let i=0;i<2;i++){
  const t=now+i*10000;
  assert.ok(mix(s,{group:recipe.group,rarity:recipe.rarity,essence:recipe.essence},t).ok);
  const born=finishMix(s,t+1500).dust;
  assert.ok(mergeDust(s,d.uid,born.uid,t+2000).ok);
 }
 assert.equal(d.xp,4);assert.ok(readStory(s,d.uid,0).ok);
 assert.ok(depart(s,d,3,recipe.essence,()=>0,now+30000,0));
 assert.equal(giftStatus(s,d.uid,now+30001).eligible,false);
 assert.ok(collectTrip(s,now+30000+tripSeconds[0]*1000,()=>0));
 assert.ok(giveStarGift(s,d.uid,0,now+60000).ok);
 s=restore(JSON.stringify(s),now+70000);
 assert.equal(giftStatus(s,d.uid,now+70000).done,true);assert.equal(journal(s).stock[0],0);assert.ok(s.dusts[0].readStories.includes(0));
});
test('long idle session rotates every available star without identical consecutive face',()=>{
 for(const count of [1,2,4,5,6,10]){
  const rot=createIdleRotation(),candidates=DUSTS.slice(0,count).map((d,i)=>({d:{...d,uid:i+1,xp:4}}));
  const seen=new Map(),last=new Map();
  for(let i=0;i<120;i++){
   const {d}=rot.choose(candidates),p=rot.next(d,seed=>socialEmotion('nap',seed));
   assert.notEqual(p.emotion,last.get(d.uid));last.set(d.uid,p.emotion);
   if(!seen.has(d.uid))seen.set(d.uid,new Set());seen.get(d.uid).add(p.emotion);p.commit();
  }
  assert.equal(seen.size,count);for(const v of seen.values())assert.ok(v.size>=3);
 }
});
test('legacy player upgrades ornament after restore without consuming old ownership',()=>{
 let s=createState(now);s.gold=240;s.dusts[0].xp=8;s.ownedFurniture=['rug'];s.furnitureLevels.rug=2;const j=journal(s);j.stock=[6,0,0];j.ornaments={rug:'equipped'};
 s=restore(JSON.stringify(s),now);assert.equal(selectedVariant(s,'rug'),'old');
 assert.ok(applyVariant(s,'rug','new'));assert.equal(journal(s).stock[0],3);
 assert.ok(applyVariant(s,'rug','old'));s=restore(JSON.stringify(s),now+1000);assert.equal(selectedVariant(s,'rug'),'old');
 assert.ok(applyVariant(s,'rug','new'));assert.equal(journal(s).stock[0],3);
});
