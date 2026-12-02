import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {journal} from '../web/star-trips.mjs';
test('every furniture ornament unlocks at Lv.2, charges once and survives reload', async()=>{
 const {designs,designCost,designLayer}=await import('../web/furniture-designs.mjs');
 const {destinations,applyFurnitureDesign}=await import('../web/star-trips.mjs');
 const {FURNITURE}=await import('../web/economy.mjs');
 const ids=[...FURNITURE.map(f=>f.id),...destinations.map(d=>d.art)];
 assert.deepEqual(Object.keys(designs).sort(),ids.sort());
 for(const id of ids){
  let s=createState(),j=journal(s);
  const i=destinations.findIndex(d=>d.art===id);
  j.stock.fill(5);
  if(i<0){s.ownedFurniture=[id];s.furnitureLevels={[id]:1};}
  else {j.crafted[i]=true;j.levels[i]=1;}
  assert.equal(applyFurnitureDesign(s,id,true),false);
  if(i<0)s.furnitureLevels[id]=2;
  else j.levels[i]=2;
  const {material}=designs[id],cost=designCost(designs[id]);
  j.stock[material]=cost-1;
  assert.equal(applyFurnitureDesign(s,id,true),false);
  j.stock[material]=cost;
  assert.equal(applyFurnitureDesign(s,id,true),true);
  assert.equal(j.stock[material],0);
  assert.ok(designLayer(id).includes(designs[id].path));
  s=restore(JSON.stringify(s));j=journal(s);
  assert.equal(j.ornaments[id],'equipped');
  assert.equal(applyFurnitureDesign(s,id,false),true);
  assert.equal(j.ornaments[id],'stored');
  assert.equal(applyFurnitureDesign(s,id,true),true);
  assert.equal(j.stock[material],0);
 }
});
