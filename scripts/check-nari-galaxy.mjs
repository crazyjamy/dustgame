// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

import {ROOMS} from '../web/rooms.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale] of [[375,'ko'],[320,'en'],[1280,'en']]){
  const reduced=width===320;
  const page=await browser.newPage({hasTouch:width<500,viewport:{width,height:740},locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  const state=createState(Date.now());
  state.roomLevel=9;
  state.adventureCount=1;
  state.fairyOwned=true;
  state.dusts[0].xp=2;
  state.dusts[0].readStories=[0];
  assert.ok(claimFurnitureQuest(state,'rug').ok);
  state.roomGrowth.storyRead=[1,2,3,4,5,6,7,8];
  state.gold=50000;
  state.sparkles=0;
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=s=>page.locator(s).first()[width<500?'tap':'click']();
  const show=async action=>{
   const card=page.locator('[data-goal="'+action+'"]');
   await card.waitFor({state:'attached'});
   if(!await card.isVisible())await click('.nari-deck > summary');
   await card.scrollIntoViewIfNeeded();
   assert.equal(await card.evaluate(e=>e.scrollWidth-e.clientWidth),0);
   const label=await card.innerText();
   if(locale==='en')assert.doesNotMatch(label,/[가-힣]/);
   console.log(width,label.replaceAll('\n',' '));
  };
  const focused=async selector=>{
   await page.locator(selector+':focus').waitFor({timeout:2500});
   const visible=await page.locator(selector+':focus').evaluate(b=>{
    const box=b.getBoundingClientRect(),body=b.closest('.modal-body').getBoundingClientRect();
    return box.top>=body.top-1&&box.bottom<=body.bottom+1;
   });
   assert.ok(visible,selector);
  };
  await click('#beginPlaying');
  await click('#roomQuestGuide');
  await show('galaxy-story');
  await click('#goalPanel [data-room-story="9"]');
  await click('[data-story-back]');
  await focused('.nari-deck:not([open]) > summary');
  await show('room');
  assert.equal(await page.locator('[data-goal="galaxy-story"]').count(),0);
  await click('[data-goal="room"] button');
  const payment='#roomList [data-upgrade-room="gold"][data-target-level="10"]';
  await page.locator(payment).first().waitFor();
  assert.equal((await read()).gold,state.gold);
  await click(payment);
  await page.locator('[data-growth-result]').waitFor();
  const paid=await read();
  assert.equal(paid.roomLevel,10);
  assert.equal(paid.gold,state.gold-ROOMS[9].goldCost);
  assert.equal(paid.sparkles,0);
  await click('[data-story-back]');
  await focused('[data-goal=room-chapter] button');
  await show('room-chapter');
  await click('#goalPanel [data-room-story="10"]');
  await click('[data-story-back]');
  await focused('[data-goal=room-chapter] button');
  await show('room-chapter');
  assert.equal(await page.locator('#goalPanel [data-room-reward="10"]').count(),1);
  await show('room');
  await click('[data-goal="room"] button');
  await page.locator('#roomList [data-room-reward="10"]').first().waitFor();
  await click('#modal .close');
  await click('nav [data-page="collection"]');
  await click('#collection-tab-postcards');
  await click('#postcard-tab-stories');
  await click('#album-category-galaxy');
  await click('#album-galaxy-10[data-story-reward-ready]');
  await click('#modal [data-room-reward="10"]');
  await click('.quest-receipt');
  await page.reload();
  if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
  await click('#roomQuestGuide');
  await show('room');
  const saved=await read();
  assert.deepEqual(saved.roomGrowth.claimed,[10]);
  assert.deepEqual(saved.roomGrowth.read,[10]);
  assert.ok(saved.roomGrowth.storyRead.includes(9));
  assert.equal(saved.gold,paid.gold);
  assert.equal(saved.materials.essence.spark,paid.materials.essence.spark+3);
  assert.equal(await page.locator('#goalPanel [data-room-reward], #goalPanel [data-room-story]').count(),0);
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale);
  await page.close();
 }
}finally{await browser.close()}
