// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {readRoomMemory} from '../web/room-memory.mjs';
const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale] of [[375,'ko'],[320,'en'],[390,'ko'],[1280,'en']]){
  const reduced=width===320;
  const page=await browser.newPage({viewport:{width,height:740},locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  const state=createState(Date.now());
  state.roomLevel=width===390?50:3;
  state.gold=100;
  state.adventureCount=1;
  state.fairyOwned=true;
  state.dusts[0].xp=2;
  state.dusts[0].readStories=[0];
  state.collectionBook.target='soot';
  assert.ok(claimFurnitureQuest(state,'rug').ok);
  readRoomMemory(state,0);
  readRoomMemory(state,1);
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);

  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=async s=>page.locator(s).first().click();
  let card;
  const show=async action=>{
   const toggle=page.locator('.nari-deck:not([open]) > summary');
   if(await toggle.isVisible())await toggle.click();
   card=page.locator('[data-goal="'+action+'"]');
   await card.scrollIntoViewIfNeeded();
  };
  const check=async name=>{
   await page.waitForTimeout(500);
   console.log(width,name,(await card.innerText()).replaceAll('\n',' '));
   assert.equal(await card.evaluate(e=>e.scrollWidth-e.clientWidth),0);
   if(process.env.SHOTS&&width===375)await page.screenshot({path:resolve(process.env.SHOTS,name+'.png')});
  };
  await click('#beginPlaying');
  await click('#roomQuestGuide');
  const preview=page.locator('.nari-stack > .nari-current-goal');
  await preview.waitFor();
  assert.equal(await page.locator('.nari-current-goal:visible').count(),1);
  await show('clue');
  const total=await page.locator('.nari-current-goal').count();
  assert.ok(total>3);
  assert.equal(await page.locator('.nari-current-goal:visible').count(),total);
  assert.equal(await page.locator('.nari-deck details').count(),0);
  await show('discover');
  assert.equal(await card.locator('[data-detail=pink]').count(),1);
  await click('[data-fold-goals]');
  await preview.waitFor();
  assert.equal(await page.locator('.nari-current-goal:visible').count(),1);
  card=preview;
  await check('chosen');
  assert.equal(await card.locator('.quest-supplies li').count(),3);
  await click('.nari-current-goal [data-recipe=soot]');
  // 재료가 모두 있으면 창 없이 은하계의 빛으로 간다.
  await page.locator('#modal.hidden').waitFor({state:'attached'});
  await page.locator('#glowTrigger.is-ready .silhouette').waitFor();
  await click('#roomQuestGuide');
  await show('upgrade');
  await check('upgrade');
  assert.match(await card.locator('.quest-preview').innerText(),/100/);
  await click('[data-nari-upgrade=rug]');
  const upgrade=page.locator('#storagePanel [data-upgrade-furniture=rug]');
  await upgrade.waitFor();
  assert.ok(await upgrade.isEnabled());
  assert.equal(await upgrade.locator('.currency-price').innerText(),'100');
  assert.equal(await upgrade.locator('[data-icon=gold]').count(),1);
  assert.ok(await upgrade.evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  assert.equal((await read()).gold,100);
  const confirm=width===375;
  if(confirm){
   await upgrade.click();
   await page.locator('.quest-receipt').waitFor();
   assert.match(await page.locator('.quest-receipt').innerText(),/쉼터의 기억 조각/);
   await page.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).furnitureLevels.rug===2);
  }
  await page.reload();
  if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
  await click('#roomQuestGuide');
  await show('clue');
  await card.locator('[data-recipe=soot]').waitFor();
  const saved=await read();
  assert.equal(saved.collectionBook.target,'soot');
  assert.equal(saved.furnitureLevels.rug,confirm?2:1);
  assert.equal(saved.gold,confirm?0:100);
  if(confirm){
  await show('memory');
  await check('memory');
   assert.equal(await card.locator('.quest-chapters .step-done').count(),2);
   await click('.nari-current-goal [data-memory-chapter="3"]');
   await page.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).roomMemory.read.includes(2));
  }
  if(!confirm){
  await show('room');
  await check('expansion');
   assert.equal(await card.locator('.quest-cost').count(),2);
  }
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale);
  await page.close();
 }
}finally{await browser.close()}
