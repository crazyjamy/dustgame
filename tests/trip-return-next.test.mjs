import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {createState,getDust,level} from '../web/dust-engine.mjs';
import {roomResidents} from '../web/adventures.mjs';
import {journal,destinations,recipeQuantity,designLevel,canVisit,pendingReturns} from '../web/star-trips.mjs';
import {designs,designCost,ornamentGoldCost} from '../web/furniture-designs.mjs';
import {variants} from '../web/ornament-variants.mjs';
import {giftStatus,giveStarGift} from '../web/star-gifts.mjs';
const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const body=ui.slice(ui.indexOf('function canSendTo('),ui.indexOf('function destinationCards('));
const helper=state=>vm.runInNewContext(body+'\nreturnNextAction',{state,journal,destinations,recipeQuantity,designLevel,canVisit,pendingReturns,roomResidents,getDust,level,designs,designCost,ornamentGoldCost,variants,giftStatus,tripCopy:k=>k,displayCopy:k=>k,dustName:p=>p.id,destinationCondition:d=>'Lv.'+d.level});
function setup(){const s=createState(),j=journal(s);j.stock[0]=3;return {s,j};}
test('story takes precedence over ready crafting, with a second explicit route and no spending',()=>{
 const {s,j}=setup();j.blueprints[0]=true;const before=JSON.stringify(s);
 const next=helper(s)(0,s.dusts[0],{opened:true,story:{id:'cassiopeia'}},{opened:5},null);
 assert.match(next.main.attr,/cassiopeia-4/);assert.match(next.secondary.attr,/trip-design="0"/);
 assert.equal(JSON.stringify(s),before);
});
test('new design, ready crafting, shortage, and ineligible stars are distinguished',()=>{
 const {s,j}=setup(),next=helper(s);assert.equal(next(0).main.label,'도안 단서 보기');
 j.blueprints[0]=true;assert.equal(next(0).main.label,'제작하러 가기');
 j.stock[0]=2;assert.match(next(0).main.attr,/trip-plan="0"/);
 j.blueprints[2]=true;j.stock[2]=1;assert.match(next(2).hint,/Lv.5/);
 s.dusts[0].stored=true;assert.ok(next(0).hint);
});
test('other eligible stars can support preparation; gift and ornament respect availability',()=>{
 const {s,j}=setup(),next=helper(s);j.blueprints[2]=true;j.stock[2]=1;
 s.dusts.push({uid:2,id:'crumb',xp:10,stored:false,readStories:[]});
 assert.match(next(2).main.attr,/trip-plan="2"/);
 j.crafted[0]=true;j.blueprints[0]=true;j.levels[0]=2;s.gold=10000;
 assert.match(next(0).main.attr,/data-design/);
 s.gold=0;assert.match(next(0).main.attr,/data-star-gift="2"/);
 j.stock[0]=0;assert.equal(next(0).main,undefined);
});
test('return always shows reward result before final story and uses existing story parent capture',()=>{
 assert.doesNotMatch(ui,/maybeShowFinalStory|if\(completed&&openMonthlyEpisode/);
 assert.match(ui,/returnFromPostcard=result/);
 assert.match(ui,/class="trip-return-actions"[^>]*data-story-list-origin="sky-expedition"/);
 assert.match(ui,/key:'sky-detail',origin:'sky-expedition'/);
 assert.match(ui,/if\(b.closest\('\.sky-unread, \.trip-return, \.sky-plan-recommended'\)\)readFromStoryRow/);
 assert.match(ui,/if\(!await save\(true\)\)\{state=snapshot;toast[\s\S]{0,250}render\(\);\s*if\(letter\)/);
});
test('completed furniture with empty stock offers only uses available after collection',async()=>{
 const {giveStarGift}=await import('../web/star-gifts.mjs');
 const {s,j}=setup(),p=s.dusts[0];p.xp=6;
 j.crafted[0]=true;j.blueprints[0]=true;j.levels[0]=1;j.stock[0]=0;
 const next=helper(s);
 assert.match(next(0).materialHint,/보유 0개.*선물/);
 assert.equal(next(0).main,undefined);
 j.stock[0]++;
 assert.match(next(0).main.attr,/data-star-gift/);
 assert.ok(giveStarGift(s,p.uid,0).ok);
 assert.match(next(0).materialHint,/보유 0개.*귀환 보상으로 1개/);
 assert.doesNotMatch(next(0).materialHint,/선물/);
 j.stock[0]++;
 assert.match(next(0).hint,/선물은 모두 전했어요/);
});
test('departure copy says one trip is enough or none is needed, and return copy is unchanged',()=>{
 const at=(stock,given)=>{
  const s=createState(),j=journal(s);
  j.blueprints[0]=j.crafted[0]=true;j.stock[0]=stock;s.dusts[0].xp=10;
  if(given){j.stock[0]++;assert.ok(giveStarGift(s,s.dusts[0].uid,0).ok);}
  return helper(s)(0);
 };
 const need=at(0,false);
 assert.match(need.departureHint,/보유 0개 · 이번 탐험 한 번이면 .+에게 선물할 수 있어요/);
 assert.match(need.materialHint,/귀환 보상을 받으면/);
 for(const stock of [0,2])assert.equal(at(stock,true).departureHint,'오늘 줄 수 있는 선물은 모두 전했어요. 탐험은 쉬어도 괜찮아요.');
 assert.match(at(2,true).materialHint,/남은 재료는 내일/);
 assert.equal(at(1,false).departureHint,undefined);
 const departure=ui.slice(ui.indexOf('function departureOptions('),ui.indexOf('function distantTime('));
 assert.match(departure,/next\.departureHint\?\?next\.materialHint/);
});
