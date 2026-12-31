import {third} from '../web/furniture.mjs';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {GROUPS,RARITIES,ESSENCES} from '../web/dust-data.mjs';
import {destinations} from '../web/star-trips.mjs';
import {icon} from '../web/icons.mjs';
import {uiIcon} from '../web/ui-icons.mjs';
import {escapeText as esc} from '../web/story-text.mjs';
const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const ctx={third,GROUPS,RARITIES,ESSENCES,destinations,icon,uiIcon,esc,displayCopy:x=>x,tripCopy:ko=>ko,state:{},firstExpeditionBonus:()=>2,activeLevel:(_,id)=>({blanket:2,basket:1,postbox:3}[id]||0),basketEssenceBonus:x=>x};
vm.createContext(ctx);
vm.runInContext(source.slice(source.indexOf('function rewardAmount('),source.indexOf('function rewardChips(')),ctx);
test('past receipts use existing reward component and material/currency art without modifying data',()=>{
 const items=[{label:'골드',amount:5},{label:'소행성 암석 조각',amount:1},{key:'essence',id:'leaf',amount:1},{label:'반짝이',amount:2},{label:'<unknown>',amount:4}];
 ctx.items=items;
 const before=JSON.stringify(items),html=vm.runInContext("rewardGroup(items.map(expeditionLootChip),'획득한 보상')",ctx);
 assert.match(html,/reward-chip-group/);
 assert.match(html,/data-kind="gold".*골드 \+5/);
 assert.match(html,/소행성 암석 조각 \+1/);
 assert.match(html,/혜성 얼음 \+1/);
 assert.match(html,/data-kind="sparkle".*반짝이 \+2/);
 assert.match(html,/&lt;unknown&gt; \+4/);
 assert.equal(JSON.stringify(items),before);
 assert.equal(vm.runInContext("rewardGroup([],'none')",ctx),'');
});
test('preview preserves conditional labels and selected essence indication',()=>{
 const html=vm.runInContext("expeditionBonusPreview({postcard:true,includeBase:true,essenceId:'leaf'})",ctx);
 for(const label of ['귀환 반짝이 +1','주 정수 +1','오늘 첫 귀환 시 반짝이 +2','새 엽서일 때 반짝이 +3'])assert.ok(html.includes(label),label);
 const random=vm.runInContext("expeditionBonusPreview({includeBase:true})",ctx);
 assert.match(random,/data-icon="recipe"/);
 assert.doesNotMatch(random,/새 엽서일 때/);
 assert.match(source,/rewardGroup\(rewards,tripCopy\('획득한 보상'/);
 assert.match(source,/rewardGroup\(e.loot.map\(expeditionLootChip\)/);
});

test('chosen destination preview uses dispatch duration and matching furniture gold',async()=>{
 const {createState}=await import('../web/dust-engine.mjs');
 const {tripDuration,canPlanLong,longMinutes,longMaterials}=await import('../web/trip-duration.mjs');
 const {depart,collectTrip,journal,tripGold}=await import('../web/star-trips.mjs');
 const state=createState(100000);
 state.ownedFurniture=['windchime'];state.decorations=['windchime'];state.furnitureLevels={windchime:1};
 const j=journal(state);j.crafted[1]=true;j.levels[1]=3;j.placed[1]=true;
 const preview=vm.createContext({...ctx,state,journal,tripDuration,canPlanLong,longMinutes,longMaterials,tripGold,canSendTo:()=>true,tripButton:()=>'',dustName:()=>'타이탄',disclosureSummary:()=>''});
 vm.runInContext(source.slice(source.indexOf('function destinationDiscoveries('),source.indexOf('function travelDetail(')),preview);
 vm.runInContext(source.slice(source.indexOf('function destinationChoice('),source.indexOf('function openTrips(')),preview);
 const html=vm.runInContext('departureOptions(state.dusts[0],1)',preview);
 assert.match(html,/data-trip-plan="1" aria-pressed="true"/);
 assert.doesNotMatch(html,/data-trip-plan="random"/);
 assert.equal((html.match(/aria-pressed="true"/g)||[]).length,1);
 assert.match(html,/소요 시간 43.65초/);
 assert.doesNotMatch(html,/data-long-start/);
 const e=(await import('../web/dust-engine.mjs')).createTempoState(100000);
 preview.state=e;
 assert.doesNotMatch(vm.runInContext('departureOptions(state.dusts[0],0)',preview),/data-long-start/);
 e.adventureCount=1;
 const choices=vm.runInContext('departureOptions(state.dusts[0],0)',preview);
 assert.match(choices,/소요 시간 20초/);
 for(const m of longMinutes)assert.ok(choices.includes('data-field="'+m+'"'));
 assert.match(choices,/data-long-start disabled/);
 assert.doesNotMatch(vm.runInContext('departureOptions(state.dusts[0],null)',preview),/data-long-start/);
 preview.state=state;
 assert.match(html,/감람석 결정 \+1/);assert.match(html,/골드 \+10/);
 const random=vm.runInContext('departureRewards(state.dusts[0],null)',preview);
 const observation=vm.runInContext('departureRewards(state.dusts[0],null,true)',preview);
 for(const rewards of [random,observation]){
  assert.match(rewards,/골드 \+5–10/);
  assert.match(rewards,/탐험 재료 \+1/);
 }
 assert.match(random,/새 엽서일 때/);
 assert.doesNotMatch(observation+html,/새 엽서일 때/);
 assert.ok(depart(state,state.dusts[0],3,'dew',()=>0,100000,1));
 assert.equal(j.trip.end,143650);
 const gold=state.gold;assert.ok(collectTrip(state,j.trip.end));assert.equal(state.gold-gold,10);
});

test('destination mission clues distinguish unlock, repeat, legacy designs and completion',()=>{
 const ui=vm.createContext({...ctx,disclosureSummary:(title,label)=>title+' '+label});
 vm.runInContext(source.slice(source.indexOf('function destinationDiscoveries('),source.indexOf('function travelDetail(')),ui);
 for(const [i,d] of destinations.entries()){
  const j={counts:Array(6).fill(0),blueprints:Array(3).fill(false),crafted:Array(3).fill(false)};
  const render=()=>ui.destinationDiscoveries(i,j);
  assert.match(render(),/0 \/ 2/);
  assert.ok(render().includes(d.quests[0])&&render().includes(d.quests[1]));
  assert.ok(render().includes(d.furniture+' 도안'));
  j.counts[2*i+1]=3;
  assert.match(render(),/1 \/ 2/);
  assert.match(render(),/data-icon="check"/);
  j.crafted[i]=true;
  assert.ok(!render().includes(d.furniture+' 도안'));
  j.crafted[i]=false;
  j.blueprints[i]=true;
  assert.ok(!render().includes(d.furniture+' 도안'));
  j.counts[2*i]=1;
  assert.match(render(),/2 \/ 2/);
  assert.doesNotMatch(render(),/details|미발견/);
 }
});
