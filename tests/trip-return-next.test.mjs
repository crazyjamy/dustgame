import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {createState,getDust,level} from '../web/dust-engine.mjs';
import {roomResidents} from '../web/adventures.mjs';
import {journal,destinations,recipeQuantity,designLevel,canVisit,pendingReturns} from '../web/star-trips.mjs';
import {designs,designCost,ornamentGoldCost} from '../web/furniture-designs.mjs';
import {variants} from '../web/ornament-variants.mjs';
import {giftStatus} from '../web/star-gifts.mjs';
const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const body=ui.slice(ui.indexOf('function canSendTo('),ui.indexOf('function destinationCards('));
const helper=state=>vm.runInNewContext(body+'\nreturnNextAction',{state,journal,destinations,recipeQuantity,designLevel,canVisit,pendingReturns,roomResidents,getDust,level,designs,designCost,ornamentGoldCost,variants,giftStatus,tripCopy:k=>k,displayCopy:k=>k,dustName:p=>p.id,destinationCondition:d=>'Lv.'+d.level});
function setup(){const s=createState(),j=journal(s);j.stock[0]=3;return {s,j};}
test('story stays available without a duplicate craft link or automatic spending',()=>{
 const {s,j}=setup();j.blueprints[0]=true;const before=JSON.stringify(s);
 const next=helper(s)(0,s.dusts[0],{opened:true,story:{id:'cassiopeia'}},{opened:5},null);
 assert.equal(next.main.icon,'story');assert.match(next.main.attr,/cassiopeia-4/);assert.equal(next.secondary,undefined);
 assert.equal(JSON.stringify(s),before);
});
test('new design, ready crafting, shortage, and ineligible stars are distinguished',()=>{
 const {s,j}=setup(),next=helper(s);assert.equal(next(0).main.label,'도안 단서');assert.equal(next(0).main.icon,'detail');
 j.blueprints[0]=true;assert.equal(next(0).main,undefined);assert.match(next(0).materialHint,/재료가 모였어요/);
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
test('completed discovery guidance matches actual stock, ornament cost and individual gift day',async()=>{
 const {sceneState,normalizeScene}=await import('../web/dev-trip-scenes.mjs');
 const scene=mode=>sceneState(normalizeScene({mode}));
 const short=scene('afterShort');
 assert.match(helper(short)(0).materialHint,/소행성 암석 조각 1개/);
 const ornament=scene('afterOrnament');
 const ready=helper(ornament)(0);
 assert.match(ready.materialHint,/장식을 만들 수/);
 assert.match(ready.main.attr,/data-design="woodStool"/);
 ornament.gold=119;
 assert.match(helper(ornament)(0).main.attr,/data-star-gift/);
 const done=scene('afterGift'),before=JSON.stringify(done);
 const next=helper(done)(0);
 assert.equal(next.main,undefined);
 assert.match(next.hint,/오늘 줄 수 있는 선물은 모두/);
 assert.equal(JSON.stringify(done),before);
});
test('exhausted materials suggest a future gift only when a recipient can receive it',async()=>{
 const {sceneState,normalizeScene}=await import('../web/dev-trip-scenes.mjs');
 for(const mode of ['stockEmpty','stockGiftDone']){
  const s=sceneState(normalizeScene({mode})),j=journal(s),next=helper(s);
  assert.equal(j.stock[0],0);
  const before=next(0);
  assert.match(before.materialHint,/보유 0개/);
  assert.equal(before.materialHint.includes('선물'),mode==='stockEmpty');
  assert.equal(before.main,undefined);
  j.stock[0]++;
  assert.equal(Boolean(next(0).main),mode==='stockEmpty');
 }
});
test('departure copy says one trip is enough or none is needed, and return copy is unchanged',async()=>{
 const {sceneState,normalizeScene}=await import('../web/dev-trip-scenes.mjs');
 const at=mode=>helper(sceneState(normalizeScene({mode})))(0);
 const need=at('stockEmpty');
 assert.match(need.departureHint,/보유 0개 · 이번 탐험 한 번이면 .+에게 선물할 수 있어요/);
 assert.match(need.materialHint,/귀환 보상을 받으면/);
 for(const mode of ['stockGiftDone','afterGift'])assert.equal(at(mode).departureHint,'오늘 줄 수 있는 선물은 모두 전했어요. 탐험은 쉬어도 괜찮아요.');
 assert.match(at('afterGift').materialHint,/남은 재료는 내일/);
 assert.equal(at('afterShort').departureHint,undefined);
 const departure=ui.slice(ui.indexOf('function departureOptions('),ui.indexOf('function tripReach('));
 assert.match(departure,/next\.departureHint\?\?next\.materialHint/);
});
test('return links to the exact unlocked episode and labels it in both languages',()=>{
 const {s}=setup(),story={id:'Cep',episodes:[['첫 편'],['오늘의 불빛']]};
 for(const en of [false,true]){
  const next=vm.runInNewContext(body+'\nreturnNextAction',{state:s,journal,destinations,recipeQuantity,tripCopy:(k,e)=>en?e:k,displayCopy:()=> 'Today’s light'});
  const action=next(0,s.dusts[0],{opened:true,story},{opened:2},'Cep').main;
  assert.match(action.attr,/data-month-read="Cep-1"/);
  assert.equal(action.label,en?'Read episode 2 · Today’s light':'2화 〈오늘의 불빛〉 읽기');
 }
});
test('return shows one design hint appropriate to discovery, stock and crafting',()=>{
 const code=ui.slice(ui.indexOf('function returnDesignNote('),ui.indexOf('function canSendTo('));
 const ctx={state:{},destinations,hasFurnitureSpace:()=>true};
 const note=vm.runInNewContext(code+'\nreturnDesignNote',{...ctx,recipeQuantity,disclosureSummary:x=>x,displayCopy:x=>x,esc:x=>x,tripCopy:k=>k,blueprintClue:()=> '단서'});
 const first=note(0,2,true,false,true);
 assert.match(first,/작은 돌의자.*도안 발견.*암석 조각 1개/);
 assert.doesNotMatch(first,/보유|필요|material-stamps/);
 assert.match(note(0,2,false,false,false),/<details class="ui-disclosure return-clue">작은 돌의자 도안 얻는 법<p>단서<\/p><\/details>/);
 assert.doesNotMatch(first,/<details/);
 assert.doesNotMatch(first+note(0,3,false,false,false),/data-trip-craft/);
 assert.match(note(0,3,true,false,false),/class="return-ticket">[\s\S]*class="button secondary full action-large"/);
 assert.doesNotMatch(first,/return-ticket/);
 assert.match(note(0,3,true,false,false),/소행성 암석 조각 3개 사용 · 바로 설치[\s\S]*data-trip-craft="0">제작하기/);
 assert.doesNotMatch(note(0,4,true,false,false),/도안 발견|더 모으면/);
 assert.equal(note(0,3,true,true,false),'');
});
