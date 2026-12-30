// Exercise the three main paths without starting a mix or dispatching a star.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {journal} from '../web/star-trips.mjs';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

const root=resolve('web'),browser=await chromium.launch({channel:'chrome'});
try{
 await Promise.all([[390,'ko'],[320,'en'],[320,'ko'],[1280,'en']].map(async ([width,locale])=>{
 const page=await browser.newPage({viewport:{width,height:width===320?620:880},hasTouch:true,locale,reducedMotion:'reduce'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(10000);
 if(!process.argv[2])await page.route('**/*',route=>{
  const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
  if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
  return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
 });
 const s=createState(Date.now());
 Object.assign(s,{roomLevel:3,adventureCount:1,fairyOwned:true,gold:100});
 Object.assign(s.dusts[0],{xp:4,readStories:[0]});
 assert.ok(claimFurnitureQuest(s,'rug').ok);
 if(width===320){s.materials.essence.moon=0;s.materials.essence.leaf=0;}
 if(width!==320)journal(s).stock[0]=2;
 await page.addInitScript(([key,prefs,s])=>{
  localStorage.setItem(key,JSON.stringify(prefs));
  if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
 },[PREFS_KEY,{...defaultPreferences(),language:locale},s]);
 const click=selector=>page.locator(selector).first().click();
 const shot=async name=>{
  await page.waitForTimeout(300);
  assert.ok(await page.locator('.modal-body').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  const actions=await page.locator('#modal button.button.full:visible').evaluateAll(items=>items.map(el=>{
   const r=el.getBoundingClientRect(),style=getComputedStyle(el);
   return {text:el.innerText,h:r.height,font:style.fontSize,large:el.matches('.primary,.reward,.action-large'),overflow:el.scrollWidth-el.clientWidth};
  }));
  for(const a of actions){
   assert.ok(a.h>=(a.large?48:44)&&a.font==='14px'&&a.overflow<=1,JSON.stringify({width,locale,name,a}));
  }
  if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,name+width+locale+'.png')});
 };
 await page.goto(process.argv[2]||'http://design.test/index.html');
 await click('#beginPlaying');
 await page.waitForTimeout(650);
 await click('#roomQuestGuide');
 await shot('goals');
 await click('#goalPanel .nari-deck > summary');
 assert.equal(await page.locator('.deck-list .nari-current-goal > .primary').count(),0);
 await shot('more');
 await click('#modal .close');
 await click('#adventureDoor');
 await click('.lumi-options summary');
 const choices=page.locator('.lumi-options [data-trip-plan]');
 assert.equal(await choices.count(),4);
 assert.equal(await page.locator('.lumi-options [aria-pressed=true]').getAttribute('data-trip-plan'),'random');
 assert.equal(await page.locator('.lumi-options button:disabled').count(),2);
 await choices.last().scrollIntoViewIfNeeded();
 await shot('choices');
 await click('.lumi-options [data-trip-plan="0"]');
 await page.waitForSelector('[data-trip-start="0"]');
 await shot('trip');
 await click('.trip-discoveries-guide summary');
 await page.locator('.trip-discoveries-guide ul').scrollIntoViewIfNeeded();
 await shot('missions');
 assert.equal(await page.locator('.trip-discoveries-guide li').count(),2);
 await click('.lumi-options summary');
 assert.equal(await page.locator('.lumi-options [aria-pressed=true]').getAttribute('data-trip-plan'),'0');
 await click('.lumi-options [data-trip-plan=random]');
 await page.waitForSelector('[data-trip-start=""]');
 await click('#modal .close');
 await page.waitForTimeout(400);
 await page.locator('.room-dust[data-dust="1"]').tap({force:true});
 await click('#dustPopup [data-detail]');
 await shot('profile');
 await click('[data-star-gift="1"]');
 await page.waitForSelector('#giftForm');
 await shot('gift');
 if(width===320){
  assert.equal(await page.locator('#giftConfirm').count(),0);
  await click('#giftForm [data-open-adventure]');
  await page.waitForSelector('.trip-book');
  await click('#modal .close');
  await page.waitForTimeout(450);
  await page.locator('.room-dust[data-dust="1"]').tap({force:true});
  await click('#dustPopup [data-detail]');
 }else{
  assert.ok(await page.locator('#giftConfirm').isDisabled());
  await click('#giftForm input:enabled');
  assert.ok(await page.locator('#giftConfirm').isEnabled());
  await click('#modal [data-story-back]');
 }
 await click('[data-star-growth]');
 await shot('growth');
 const recipe=page.locator('.star-growth-body [data-recipe="crumb"]');
 assert.equal(await page.locator('.star-materials .material-short').count(),width===320?1:0);
 if(width===320){
  assert.match(await recipe.innerText(),/부족한 재료|missing materials/);
  await recipe.click();
  await page.waitForSelector('#mixContent');
 }
 await click('#modal .close');
 await click('nav [data-page="collection"]');
 await click('[data-species="crumb"]');
 await shot('species');
 await click('#modal .close');
 await click('.dust-tile.undiscovered[data-detail=soot]');
 await shot('hint');
 assert.doesNotMatch(await page.locator('.detail-collect-target').innerText(),/움브라|Umbra/);
 const id=await page.locator('[data-collect-target]').first().getAttribute('data-collect-target');
 assert.equal(await page.locator('.detail-collect-target [data-collect-target] [data-icon=pin]').count(),1);
 await click('[data-collect-target]');
 await page.waitForSelector('.detail-collect-target [data-recipe="'+id+'"]');
 await shot('goal');
 if(width===320)assert.match(await page.locator('.detail-collect-target [data-recipe]').innerText(),/부족한 재료|missing materials/);
 await click('.detail-collect-target [data-clear-target]');
 await page.waitForSelector('.detail-collect-target [data-collect-target]');
 await click('#detailMix');
 await page.waitForSelector('#mixContent');
 await click('#modal .close');
 await click('#collection-tab-themes');
 const target=page.locator('.theme-card [data-collect-target]').first();
 const recommended=await target.getAttribute('data-collect-target');
 await target.click();
 await page.waitForSelector('.theme-card [data-recipe="'+recommended+'"]');
 await click('.theme-card [data-clear-target="'+recommended+'"]');
 await page.locator('#lumi-place-0').scrollIntoViewIfNeeded();
 assert.equal(await page.locator('#lumi-place-0 .material-stamps > span').count(),3);
 await page.waitForTimeout(400);
 if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,'design'+width+locale+'.png')});
 const after=await page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
 assert.ok(!after.collectionBook.target&&!after.pending);
 assert.equal(after.sparkles,s.sparkles);
 assert.equal(journal(after).stock[0],width===320?0:2);
 assert.deepEqual(errors,[]);
 console.log('PASS',width,locale);
 await page.close();
 }));
}finally{await browser.close()}
