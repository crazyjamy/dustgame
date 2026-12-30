import {uiIcon} from '../web/ui-icons.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {furnitureLimit,hasFurnitureSpace,placedCount} from '../web/furniture-space.mjs';
import {toggleFurniture,installed} from '../web/economy.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {journal,workshop,recipeQuantity} from '../web/star-trips.mjs';
function full(){
 const s=createState(0);
 s.ownedFurniture=['plant','rug'];
 s.furnitureLevels={plant:1,rug:2};
 s.decorations=['plant','rug'];
 s.adventureCount=1;
 return s;
}
test('slot progression is monotone and separate from stars',()=>{
 assert.deepEqual([1,2,4,10,25,50,80,90,100].map(furnitureLimit),[2,3,4,7,10,15,21,22,23]);
 for(let i=2;i<=100;i++)assert.ok([0,1].includes(furnitureLimit(i)-furnitureLimit(i-1)));
});
test('full galaxy still grants a quest item once and stores it',()=>{
 const s=full();s.roomLevel=3;s.ownedFurniture.push('lamp');s.decorations.push('lamp');s.furnitureLevels.lamp=1;
 assert.ok(claimFurnitureQuest(s,'basket').ok);
 assert.equal(claimFurnitureQuest(s,'basket').ok,false);
 assert.equal(installed(s,'basket'),false);
 assert.equal(toggleFurniture(s,'basket').reason,'full');
 assert.ok(toggleFurniture(s,'plant').ok);
 assert.ok(toggleFurniture(s,'basket').placed);
 assert.equal(placedCount(s),3);
});
test('crafted furniture shares slots and remains free to replace',()=>{
 const s=full(),j=journal(s);
 j.blueprints[0]=true;j.stock[0]=recipeQuantity;
 assert.ok(workshop(s,'craft',0));assert.equal(j.placed[0],false);
 assert.equal(workshop(s,'place',0),false);
 assert.ok(toggleFurniture(s,'rug').ok);assert.ok(workshop(s,'place',0));
 assert.equal(toggleFurniture(s,'rug').reason,'full');
 assert.ok(workshop(s,'place',0));assert.ok(toggleFurniture(s,'rug').placed);
 assert.equal(j.stock[0],0);assert.equal(s.gold,60);
});
test('legacy placements survive reload until voluntarily stored',()=>{
 const s=full(),j=journal(s);
 j.blueprints[0]=j.crafted[0]=j.placed[0]=true;j.levels[0]=3;
 const t=restore(JSON.stringify(s),1);
 assert.equal(placedCount(t),3);assert.equal(t.furnitureLevels.rug,2);
 assert.equal(t.starTrips.levels[0],3);assert.equal(t.gold,s.gold);
 assert.ok(workshop(t,'place',0));assert.equal(hasFurnitureSpace(t),false);
 t.roomLevel=2;assert.ok(workshop(t,'place',0));
 assert.equal(placedCount(restore(JSON.stringify(t),2)),3);
});

import {readFileSync} from 'node:fs';
import * as slots from '../web/furniture-space.mjs';
test('Korean and English controls keep storage, removal and the mobile available',()=>{
 const src=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const section=(start,end)=>src.split('function '+start)[1].split('function '+end)[0];
 const code=['furnitureSpaceText','shelfHeader','furnitureMissionRow'].map(name=>'function '+name+section(name,'')).join('\n');
 for(const lang of ['ko','en']){
  const ui=Function('state','tripCopy','esc','furnitureArt','uiIcon','displayCopy',...Object.keys(slots),code+';return {shelfHeader,furnitureSpaceText,furnitureMissionRow}')(full(),(ko,en)=>lang==='ko'?ko:en,x=>x,()=>'',uiIcon,x=>x,...Object.values(slots));
  assert.equal(ui.furnitureSpaceText(),(lang==='ko'?'설치물 자리':'Slots')+' 2 / 2');
  const store=ui.shelfHeader('a','',true,'data-furniture="rug"',2);
  assert.match(store,/data-icon="storage"/);
  assert.ok(store.includes('aria-label="a · '+(lang==='ko'?'보관하기':'Store')+'"'));
  assert.match(ui.shelfHeader('a','',false,'data-memory-decor'),/data-icon="home"/);
  assert.ok(ui.shelfHeader('a','',false,'data-trip-place="0"',1).includes(lang==='ko'?'>자리 가득 참<':'>No free slots<'));
  assert.match(ui.shelfHeader('a','',false,'data-trip-place="0"',1),/disabled/);
  assert.doesNotMatch(ui.shelfHeader('a','',true,'data-furniture="rug"',2),/disabled/);
  assert.doesNotMatch(ui.shelfHeader('a','',false,'data-memory-decor'),/disabled/);
  assert.match(ui.furnitureMissionRow({f:{id:'rug'},owned:true}),/data-icon="check"/);
  assert.ok(ui.furnitureMissionRow({f:{id:'rug'},ready:true}).includes(lang==='ko'?'받아서 보관':'Claim and store'));
 }
});
