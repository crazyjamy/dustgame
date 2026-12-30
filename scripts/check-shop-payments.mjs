// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale,ready] of [[320,"ko",false],[320,"en",true],[375,"ko",true],[1280,"en",false]]){
  const reduced=width===320;
  const page=await browser.newPage({hasTouch:width<500,viewport:{width,height:width===320?480:740},locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  const state=createState(Date.now());
  state.roomLevel=10;
  state.fairyOwned=false;
  Object.assign(state.dusts[0],{xp:2,readStories:[0]});
  assert.ok(claimFurnitureQuest(state,'rug').ok);
  state.furnitureLevels.rug=2;
  state.sparkles=ready?90:1;
  state.gold=ready?15006:5;
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=s=>page.locator(s).first()[width<500?'tap':'click']();
  async function check(selector,icon,price,shot){
   const button=page.locator(selector).first();
   await button.waitFor();
   assert.equal(await button.isEnabled(),ready);
   const label=button.locator('.currency-price');
   assert.equal(await label.locator('[data-icon='+icon+']').count(),1);
   assert.equal(await label.innerText(),price);
   assert.match(await label.getAttribute('aria-label'),icon==='gold'?/골드|gold/:/반짝이|sparkles/);
   if(!ready&&icon==='sparkle')assert.match(await button.innerText(),/부족|Need/);
   if(process.env.SHOTS)await button.screenshot({path:resolve(process.env.SHOTS,shot+width+locale+'.png')});
   assert.ok(await button.evaluate(b=>b.scrollWidth<=b.clientWidth+1&&b.getBoundingClientRect().height>=44));
  }
  await click('#beginPlaying');
  await click('.navigation [data-page=shop]');
  await check('#buyFairy','sparkle','80','moa');
  if(ready){
   await click('#buyFairy');
   await page.locator('#buyFairy').waitFor({state:'detached'});
   assert.equal((await read()).sparkles,10);
  }
  await click('.gl-cover[data-studio]');
  assert.equal(await page.locator('[data-look-pick=lilac] [data-icon=gold]').count(),1);
  await click('[data-look-pick=lilac]');
  assert.equal(await page.locator('.gl-options .gl-selected').count(),1);
  const mark=page.locator('[data-look-pick=lilac] [data-icon=check]');
  assert.ok(await mark.isVisible());
  assert.equal((await mark.boundingBox()).width,20);
  if(process.env.SHOTS)await page.locator('.gl-options').screenshot({path:resolve(process.env.SHOTS,'looks'+width+locale+'.png')});
  await check('[data-look-action=lilac]','gold','15,000','studio');
  if(ready){
   await click('[data-look-action=lilac]');
   await page.locator('[data-look-commit=lilac]').waitFor();
   assert.equal((await read()).gold,15006);
   await click('[data-look-commit=lilac]');
   await page.locator('[data-look-pick=lilac][data-equipped=true]').waitFor();
   assert.equal((await read()).gold,6);
  }
  await click('#modal .close');
  await click('#shop-tab-trip');
  await check('[data-trip-buy="0"]','gold','6','rock');
  await check('[data-trip-buy="1"]','sparkle','2','crystal');
  if(ready){
   await click('[data-trip-buy="0"]');
   await page.locator('[data-trip-buy="0"]:disabled').waitFor();
   assert.equal((await read()).gold,0);
   assert.equal((await read()).sparkles,10);
   await click('[data-trip-buy="1"]');
   await page.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).sparkles===8);
  }
  await click('#shop-tab-materials');
  await check('[data-buy-material^="group:"]','sparkle','8','material');
  assert.ok(await page.locator('[data-buy-material]').evaluateAll(rows=>rows.every(b=>b.scrollWidth<=b.clientWidth+1)));
  assert.match(await page.locator('[data-buy-material]').first().getAttribute('aria-label'),/1개 구매|Buy 1/);
  if(ready){
   await click('[data-buy-material^="group:"]');
   await page.locator('[data-buy-material^="group:"]:disabled').first().waitFor();
  }
  assert.equal((await read()).sparkles,ready?0:1);
  await click('.navigation [data-page=storage]');
  await click('#storage-tab-furniture');
  await click('#storagePanel [data-furniture-story="rug:1"]');
  await click('#modal [data-design=rug]');
  const prices=page.locator('.ornament-picker .currency-price');
  await prices.first().waitFor();
  assert.equal(await prices.count(),2);
  assert.equal(await page.locator('[data-variant-choice]:enabled').count(),0);
  if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,'ornaments'+width+locale+'.png')});
  assert.deepEqual(errors,[]);
  console.log('PASS',width,locale,ready);
  await page.close();
 }
}finally{await browser.close()}
