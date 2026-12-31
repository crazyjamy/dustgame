import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {createState} from '../web/dust-engine.mjs';
import {blueprintCard} from '../web/journal-components.mjs';
import {destinations,journal,tripGold,workshop,recipeQuantity} from '../web/star-trips.mjs';
const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const code=ui.slice(ui.indexOf('function blueprintClue('),ui.indexOf('function canSendTo('))+ui.slice(ui.indexOf('function destinationCards('),ui.indexOf('function departureOptions('));
function render(s){const context={state:s,destinations,tripGold,recipeQuantity,tripCopy:k=>k,esc:k=>k,displayCopy:k=>k,furnitureArt:()=>'',icon:()=>'',uiIcon:()=>'',roomResidents:()=>s.dusts,canSendTo:()=>true,hasFurnitureSpace:()=>true,destinationCondition:()=>'',groupedProgressCards:(a,b,wrap)=>wrap([...a,...b])};return vm.runInNewContext(code+'\ndestinationCards',context)(journal(s));}
function card(s,i){return render(s).match(new RegExp('<article id="lumi-place-'+i+'"[\\s\\S]*?</article>'))[0];}
test('each uncrafted blueprint shows required recipe; crafted cards show only stock and remaining discoveries',()=>{
 for(let i=0;i<destinations.length;i++){
  const s=createState(),j=journal(s);j.blueprints[i]=true;j.stock[i]=3;
  assert.match(card(s,i),/3 \/ 3개/);assert.match(card(s,i),/material-stamps/);
  assert.ok(workshop(s,'craft',i));const html=card(s,i);assert.match(html,/보유 0개/);assert.doesNotMatch(html,/필요 3|material-stamps|탐험 골드 \+0/);assert.match(html,/남은 탐험 이야기 2개/);assert.match(html,/강화하면 탐험 골드 증가/);
  j.counts[2*i]=j.counts[2*i+1]=1;assert.doesNotMatch(card(s,i),/남은 탐험 이야기/);
 }
});
test('crafted placement effect uses actual gold calculation and distinguishes inactive storage',()=>{
 for(let i=0;i<destinations.length;i++){
  const s=createState(),j=journal(s);j.blueprints[i]=j.crafted[i]=true;j.levels[i]=3;j.placed[i]=true;assert.match(card(s,i),/은하계 배치 중<\/b><p>탐험 골드 \+2/);j.placed[i]=false;assert.match(card(s,i),/보관 중<\/b><p>현재 배치 효과 없음/);assert.doesNotMatch(card(s,i),/탐험 골드 \+0/);
 }
});
test('collection uses a one-time craft ticket and keeps exploration and story actions separate',()=>{
 for(let i=0;i<destinations.length;i++){
  const s=createState(),j=journal(s);
  j.stock[i]=recipeQuantity;
  assert.doesNotMatch(card(s,i),/return-ticket/);
  j.blueprints[i]=true;j.stock[i]--;
  assert.doesNotMatch(card(s,i),/return-ticket/);
  j.stock[i]++;
  const ready=card(s,i);
  assert.match(ready,/class="return-ticket">[\s\S]*재료 3개 사용[\s\S]*바로 설치/);
  assert.match(ready,/class="button secondary full action-large" data-card-part="action" data-trip-craft=/);
  assert.doesNotMatch(ready,/return-stamp|data-trip-plan/);
  assert.ok(workshop(s,'craft',i));
  const used=card(s,i);
  assert.match(used,/return-stamp[\s\S]*제작 완료/);
  assert.match(used,/data-trip-story=/);
  assert.match(used,/data-trip-plan=/);
  assert.doesNotMatch(used,/data-trip-craft|재료 3개 사용/);
  const shop=blueprintCard(destinations[i],{index:i,discovered:true,stock:recipeQuantity,required:recipeQuantity});
  assert.match(shop,/class="button primary full action-large"[^>]*data-trip-craft=/);
 }
});
