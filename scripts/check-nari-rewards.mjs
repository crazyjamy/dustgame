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
  state.gold=100;
  state.adventureCount=1;
  state.fairyOwned=true;
  state.dusts[0].xp=2;
  state.dusts[0].readStories=[0];

  assert.ok(claimFurnitureQuest(state,'rug').ok);
  readRoomMemory(state,0);
  readRoomMemory(state,1);
  state.roomLevel=10;
  state.furnitureLevels.rug=2;
  readRoomMemory(state,2);
  readRoomMemory(state,3);
  state.collectionBook.discovered=['crumb','soot','pink','puff','violet'];
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);

  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=async s=>page.locator(s).first().click();
  let card;
  const check=async name=>{
   const action=({chapter:'room-chapter',ready:'room-chapter',last:'memory',theme:'theme-ready'})[name];
   card=page.locator('[data-goal="'+action+'"]');
   if(await page.locator('.nari-deck:not([open])').count())await click('.nari-deck > summary');
   await card.scrollIntoViewIfNeeded();
   await page.waitForTimeout(500);
   console.log(width,name,(await card.innerText()).replaceAll('\n',' '));
   assert.equal(await card.evaluate(e=>e.scrollWidth-e.clientWidth),0);
   if(process.env.SHOTS&&width===375)await page.screenshot({path:resolve(process.env.SHOTS,name+'.png')});
  };
  await click('#beginPlaying');
  await click('#roomQuestGuide');
  const guide=()=>click('#roomQuestGuide');
  const receipt=page.locator('.quest-receipt');
  const capture=async name=>{
   await receipt.waitFor();
   await page.waitForTimeout(400);
   console.log(name,(await receipt.innerText()).replaceAll('\n',' '));
   if(process.env.SHOTS&&width===375)await page.screenshot({path:resolve(process.env.SHOTS,name+'.png')});
   if(reduced)assert.equal(await receipt.locator('.quest-medal i').count(),0);
   await receipt.click();
  };
  await check('chapter');
  assert.equal(await card.locator('.step-done').count(),1);
  await click('.nari-current-goal [data-room-story="10"]');
  await page.locator('[data-room-reward="10"]').waitFor();
  await click('[data-story-back]');
  await check('ready');
  assert.equal(await card.locator('.step-done').count(),2);
  const amount=(await read()).materials.essence.spark;
  const claim=page.locator('[data-room-reward="10"]');
  assert.equal(await claim.count(),1);
  await claim.evaluate(b=>{b.click();b.click()});
  await capture('ornament');
  assert.equal(await page.locator('.nari-deck[open]').count(),1);
  assert.equal(await page.locator('#goalPanel [data-room-reward="10"]').count(),0);
  await page.locator('#goalPanel [data-goal=room] button:focus').waitFor({timeout:2000});
  assert.equal((await read()).materials.essence.spark,amount+3);
  await check('last');
  const last=page.locator('.nari-current-goal [data-memory-chapter="5"]');
  if(width===390){
   await page.evaluate(()=>{
    const write=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
     if(k==='tiny-dust-club-v1'&&JSON.parse(v).roomMemory.claimed){
      Storage.prototype.setItem=write;
      throw new Error('Simulated save failure');
     }
     return write.call(this,k,v);
    };
   });
   await last.click();
   await page.waitForTimeout(400);
   assert.equal((await read()).roomMemory.claimed,false);
   assert.equal(await receipt.count(),0);
  }
  await last.click();
  await capture('mobile');
  await click('#modal .close');
  await guide();
  await check('theme');
  await click('.nari-current-goal [data-open-theme=neighbors]');
  await click('[data-claim-theme=neighbors]');
  await capture('frame');
  await page.reload();
  if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
  await guide();
  const saved=await read();
  assert.equal(saved.materials.essence.spark,amount+3);
  assert.deepEqual(saved.roomGrowth.claimed,[10]);
  assert.equal(saved.roomMemory.claimed,true);
  assert.deepEqual(saved.collectionBook.claimed,['neighbors']);
  assert.equal(await page.locator('[data-room-reward="10"],.quest-receipt').count(),0);
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale);
  await page.close();
 }
}finally{await browser.close()}
