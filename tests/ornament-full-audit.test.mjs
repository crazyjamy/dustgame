import test from 'node:test';
import assert from 'node:assert/strict';
import {furnitureArt} from '../web/icons.mjs';
import {designLayer,designs,designCost} from '../web/furniture-designs.mjs';
import {variants,variantLayer,applyVariant,selectedVariant} from '../web/ornament-variants.mjs';
import {journal,destinations} from '../web/star-trips.mjs';
import {createState,restore} from '../web/dust-engine.mjs';
import {FURNITURE} from '../web/economy.mjs';
const items=[...FURNITURE.map(x=>x.id),...destinations.map(x=>x.art)];
const now=Date.UTC(2026,11,11,1);
function setup(id,lv,stock){
 const s=createState(now),j=journal(s),i=destinations.findIndex(x=>x.art===id);
 j.stock=[stock,stock,stock];
 if(i>=0){j.crafted[i]=true;j.levels[i]=lv;j.placed[i]=true;}
 else{s.ownedFurniture=[id];s.furnitureLevels[id]=lv;s.decorations=[id];}
 return s;
}
test('all 23 ornaments render distinct nonempty layers and retain the 52x52 coordinate frame',()=>{
 assert.equal(items.length,23);assert.equal(new Set(items).size,23);
 for(const id of items)for(const lv of [2,10]){
  const base=furnitureArt(id,lv),old=designLayer(id),fresh=variantLayer(id);
  assert.match(base,/viewBox="0 0 52 52"/);assert.match(old,/<path d="[^"]+"/);assert.match(fresh,/<path d="[^"]+"/);
  assert.notEqual(old,fresh);assert.equal(variants[id].material,designs[id].material);assert.equal(variants[id].cost,3);
 }
});
test('23 ornaments across three levels and five stock states preserve ownership, placement and one-time costs',()=>{
 for(const id of items)for(const lv of [1,2,10])for(const stock of [0,1,2,3,6])for(const choice of ['old','new'])for(const affordable of [false,true]){
  const s=setup(id,lv,stock),j=journal(s),m=variants[id].material,cost=choice==='old'?designCost(designs[id]):3;
  const gold=choice==='old'?120:240;s.gold=gold-(affordable?0:1);
  const before=JSON.stringify(s),effects=JSON.stringify([s.furnitureLevels,s.decorations,j.levels,j.placed,s.sparkles]);
  const ok=applyVariant(s,id,choice);assert.equal(ok,lv>=2&&stock>=cost&&affordable,id);
  if(!ok){assert.equal(JSON.stringify(s),before);continue;}
  assert.equal(selectedVariant(s,id),choice);assert.equal(j.stock[m],stock-cost);assert.equal(s.gold,0);
  const r=restore(JSON.stringify(s),now);assert.equal(selectedVariant(r,id),choice);
  assert.ok(applyVariant(r,id,'base'));assert.ok(applyVariant(r,id,choice));assert.equal(journal(r).stock[m],stock-cost);
  assert.equal(JSON.stringify([r.furnitureLevels,r.decorations,journal(r).levels,journal(r).placed,r.sparkles]),effects);assert.equal(r.gold,0);
 }
});
