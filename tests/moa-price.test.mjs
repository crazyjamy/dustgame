import {paymentLabel} from '../web/price-label.mjs';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {buyFairy,FAIRY_PRICE,collectAllGold} from '../web/economy.mjs';
import {nextGoal} from '../web/progression.mjs';
import {english} from '../web/english.mjs';
const now=1797000000000;
test('Moa costs 80 once and keeps the wallet and collection action after reload',()=>{
 assert.equal(FAIRY_PRICE,80);
 for(const balance of [79,80,120]){
  const s=createState(now);s.sparkles=balance;
  const old=structuredClone(s);
  assert.equal(buyFairy(s).ok,balance>=80);
  if(balance<80){assert.deepEqual(s,old);continue;}
  const saved=restore(JSON.stringify(s),now+60000);
  assert.equal(saved.fairyOwned,true);
  assert.equal(buyFairy(saved).ok,false);
  assert.equal(saved.sparkles,balance-80);
  assert.equal(saved.gold,old.gold);
  assert.ok(collectAllGold(saved,now+60000).ok);
 }
});
test('existing owners retain Moa without an extra debit or credit',()=>{
 const s=createState(now);s.fairyOwned=true;s.sparkles=17;
 const old=restore(JSON.stringify(s),now);
 assert.ok(old.fairyOwned);assert.equal(old.sparkles,17);
 assert.equal(buyFairy(old).ok,false);assert.equal(old.sparkles,17);
});
test('Nari and the English invite button agree on the new price',()=>{
 const s=createState(now);
 s.roomLevel=2;s.dusts[0].xp=2;s.dusts[0].readStories=[0];s.ownedFurniture=['rug'];s.adventureCount=1;
 for(const n of [79,80]){
  s.sparkles=n;
  const goal=nextGoal(s,now);
  assert.equal(goal.id,'fairy');assert.equal(goal.cost,80);
  assert.equal(goal.missing,80-n);
  assert.equal(goal.cta,n===79?'반짝이 모으러 가기':'작은 상점으로');
 }
 assert.equal(english('반짝이 '+FAIRY_PRICE+'개 · 요정 데려오기'),'Invite Moa for 80 sparkles');
 assert.ok(buyFairy(s).ok);assert.notEqual(nextGoal(s,now).id,'fairy');
});

test('the shop shows the invitation until purchase and hides the whole card for returning owners',()=>{
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 const definition=source.slice(source.indexOf('function fairyShopCard()')).split('\nfunction ',1)[0];
 const card=new Function('state','FAIRY_PRICE','icon','tripCopy','paymentLabel',definition+';return fairyShopCard()');
 const s=createState(now);
 const render=state=>card(state,FAIRY_PRICE,()=>'',ko=>ko,paymentLabel);
 s.sparkles=79;
 assert.match(render(s),/id="buyFairy" disabled/);
 s.sparkles=80;
 assert.match(render(s),/id="buyFairy"/);
 assert.ok(buyFairy(s).ok);
 assert.equal(render(s),'');
 assert.equal(render(restore(JSON.stringify(s),now)),'');
});
