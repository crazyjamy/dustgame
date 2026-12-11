import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {createState,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {giveStarGift,giftStatus,preferredMaterial,reserveWarning} from '../web/star-gifts.mjs';
import {giftVoices,giftVoicesEn} from '../web/star-gift-voices.mjs';
import {destinations,journal,workshop,depart,collectTrip} from '../web/star-trips.mjs';
import {applyVariant} from '../web/ornament-variants.mjs';
const now=Date.UTC(2026,11,11,14,59);
test('50 species × all materials × five growth states × four inventory states',()=>{
 for(const d of DUSTS)for(const i of [0,1,2])for(const xp of [0,2,4,8,10])for(const stock of [0,1,3,4]){
  const s=createState(now),star=s.dusts[0];star.id=d.id;star.xp=xp;const j=journal(s);j.stock=[0,0,0];j.stock[i]=stock;
  const before=JSON.stringify(s),economy=JSON.stringify([s.gold,s.sparkles,star.xp,s.materials]);
  const r=giveStarGift(s,star.uid,i,now);assert.equal(r.ok,xp>=4&&stock>0);
  if(!r.ok){assert.equal(JSON.stringify(s),before);continue;}
  assert.equal(r.preferred,preferredMaterial(d.id)===i);assert.equal(r.discovered,r.preferred);
  for(const voices of [giftVoices,giftVoicesEn])assert.ok(voices[d.id][r.preferred?1:0]);
  assert.equal(j.stock[i],stock-1);assert.equal(JSON.stringify([s.gold,s.sparkles,star.xp,s.materials]),economy);
  const loaded=restore(JSON.stringify(s),now);assert.equal(giftStatus(loaded,star.uid,now).done,true);assert.equal(giveStarGift(loaded,star.uid,i,now).ok,false);
  assert.equal(giftStatus(loaded,star.uid,now+60000).done,false);
 }
});
test('all 3 material pools conserve resources through actual purchase, expedition, ornament and furniture crafting',()=>{
 for(let i=0;i<3;i++){
  const s=createState(now);s.gold=1000;s.sparkles=1000;s.dusts[0].xp=10;const j=journal(s),star=s.dusts[0];j.stock=[0,0,0];
  for(let n=0;n<6;n++)assert.ok(workshop(s,'buy',i));assert.equal(j.stock[i],6);
  assert.ok(depart(s,star,6,'dew',()=>0,now,i));assert.equal(giveStarGift(s,star.uid,i,now).ok,false);
  assert.ok(collectTrip(s,j.trip.end,()=>0));assert.equal(j.stock[i],7);
  assert.ok(giveStarGift(s,star.uid,i,now).ok);assert.equal(j.stock[i],6);
  const id=['rug','lamp','hourglass'][i];s.ownedFurniture=[id];s.furnitureLevels[id]=2;
  assert.equal(reserveWarning(s,i,3),false);assert.ok(applyVariant(s,id,'new'));assert.equal(j.stock[i],3);
  assert.equal(reserveWarning(s,i,1),true);assert.ok(workshop(s,'craft',i));assert.equal(j.stock[i],0);assert.equal(reserveWarning(s,i,1),false);
  assert.equal(workshop(s,'craft',i),false);assert.ok(applyVariant(s,id,'base'));assert.ok(applyVariant(s,id,'new'));assert.equal(j.stock[i],0);
  const loaded=restore(JSON.stringify(s),now);assert.equal(journal(loaded).stock[i],0);assert.equal(journal(loaded).crafted[i],true);
 }
});
test('real workshop handler rolls back failed save before rendering success',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const start=src.indexOf("else {const action=['buy','craft','place','upgrade']");
 const body=src.slice(start+5,src.indexOf('\n if(ok){save();render();openTrips',start));
 const s=createState(now);journal(s).stock=[3,0,0];journal(s).blueprints[0]=true;
 const before=JSON.stringify(s),messages=[];let rendered=false;
 const ctx={state:s,b:{hasAttribute:x=>x==='data-trip-craft',getAttribute:()=>0},workshop,structuredClone,save:()=>false,toast:x=>messages.push(x),tripCopy:ko=>ko,render:()=>{rendered=true},ok:false};
 vm.createContext(ctx);vm.runInContext('(function()'+body+')()',ctx);
 assert.equal(JSON.stringify(ctx.state),before);assert.equal(rendered,false);assert.match(messages[0],/저장하지 못했어요/);
 assert.match(src,/j.stock.every\(n=>n<1\)/);
 assert.match(src,/stock>=cost&&reserveWarning/);
 assert.match(src,/destinations\[i\]\.furniture\+' 제작에는 3개/);
});
