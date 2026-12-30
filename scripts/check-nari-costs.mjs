// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

import {readRoomMemory} from '../web/room-memory.mjs';
import {ROOMS} from '../web/rooms.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale,level,goldReady,sparklesReady] of [
  [320,'ko',99,true,true],[320,'en',99,false,true],[375,'ko',3,false,false],
  [375,'ko',99,true,false],[1280,'en',99,true,true]
 ]){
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
  state.roomLevel=level;
  state.adventureCount=1;
  state.fairyOwned=true;
  Object.assign(state.dusts[0],{xp:2,readStories:[0]});
  assert.ok(claimFurnitureQuest(state,'rug').ok);
  state.furnitureLevels.rug=2;
  for(let i=0;i<3;i++)assert.ok(readRoomMemory(state,i).ok);
  const next=ROOMS[level];
  state.gold=level===3?470:next.goldCost-(goldReady?0:1);
  state.sparkles=level===3?0:next.cost-(sparklesReady?0:1);
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=s=>page.locator(s).first()[width<500?'tap':'click']();
  await click('#beginPlaying');
  await click('#roomQuestGuide');
  const card=page.locator('[data-goal=room]');
  if(!await card.isVisible())await click('.nari-deck > summary');
  const footer=page.locator('[data-fold-goals]');
  await page.waitForTimeout(450);
  assert.equal(await footer.count(),1);
  assert.ok(await footer.evaluate(button=>{
   const body=button.closest('.modal-body'),last=button.previousElementSibling;
   const r=button.getBoundingClientRect();
   return button.matches('.deck-list > :last-child')&&last.matches('.nari-current-goal')&&
    r.top>=last.getBoundingClientRect().bottom&&r.top>=body.getBoundingClientRect().bottom&&r.height>=44;
  }));
  const memory=page.locator('[data-goal=memory]');
  await memory.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  const lines=await memory.locator('.quest-chapters i').evaluateAll(segments=>segments.map(i=>{
   const r=i.getBoundingClientRect();
   return [getComputedStyle(i).backgroundColor,getComputedStyle(i.previousElementSibling).backgroundColor,
    Math.abs(i.previousElementSibling.getBoundingClientRect().right-r.left)<1&&Math.abs(i.nextElementSibling.getBoundingClientRect().left-r.right)<1&&r.width>0];
  }));
  assert.equal(lines.length,4);
  assert.ok(lines.every(([color,prev,joined],index)=>joined&&(color===prev)===(index<2)),JSON.stringify(lines));
  if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,'progress-'+width+locale+level+'.png')});
  await card.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  if(process.env.SHOTS)await card.screenshot({path:resolve(process.env.SHOTS,'cost-'+width+locale+level+'.png')});
  const costs=card.locator('.quest-cost');
  assert.equal(await costs.count(),2);
  for(const [i,have,need,ready] of [[0,state.gold,next.goldCost,goldReady],[1,state.sparkles,next.cost,sparklesReady]]){
   const row=costs.nth(i);
   assert.equal(await row.locator('.currency-price').innerText(),need.toLocaleString('en-US'));
   const gap=(need-have).toLocaleString('en-US');
   assert.equal(await row.locator('small').innerText(),ready?(locale==='ko'?'확장 가능':'Ready'):(locale==='ko'?gap+' 부족':'Need '+gap+' more'));
   assert.equal(await row.locator('[data-icon=check]').count(),Number(ready));
   assert.equal(await row.evaluate(el=>el.classList.contains('funded')),ready);
   assert.ok(await row.evaluate(el=>{
    const line=el.querySelector('small'),label=el.querySelector('b');
    return getComputedStyle(el).backgroundColor!==getComputedStyle(el.closest('[data-goal]')).backgroundColor&&
     getComputedStyle(label).backgroundColor==='rgba(0, 0, 0, 0)'&&line.scrollWidth<=line.clientWidth&&
     line.offsetHeight<=Math.ceil(parseFloat(getComputedStyle(line).lineHeight))+1;
   }));
  }
  const buttons=page.locator('#goalPanel [data-goal] > button');
  for(const b of await buttons.all())assert.equal(await b.getAttribute('aria-describedby'),await b.locator('..').locator('h3').getAttribute('id'));
  await click('[data-story-section=guide-memory] > summary');
  await click('.memory-guide > summary');
  await footer.evaluate(button=>button.scrollIntoView({block:"end",behavior:"instant"}));
  await page.waitForTimeout(300);
  assert.ok(await footer.evaluate(button=>{
   const body=button.closest('.modal-body').getBoundingClientRect(),r=button.getBoundingClientRect();
   return r.top>=body.top-1&&r.bottom<=body.bottom+1&&button.previousElementSibling.getBoundingClientRect().bottom<=r.top;
  }));
  if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,'end-'+width+locale+level+'.png')});
  const fold='.nari-deck > summary';
  for(const keyboard of [false,true]){
   if(keyboard){
    await page.locator(fold).press('Enter');
    await page.locator('.deck-list button:focus').waitFor({timeout:2500});
   }
   assert.equal(await page.locator(fold).isVisible(),false);
   await click('[data-fold-goals]');
   await page.waitForTimeout(450);
   assert.equal(await page.locator('.nari-deck[open]').count(),0);
   assert.equal(await footer.isVisible(),false);
   assert.equal(await page.locator('.memory-guide[open]').count(),1);
   assert.equal(await page.locator('[data-goal]:visible').count(),1);
   assert.ok(await page.locator('.nari-stack > .nari-current-goal').evaluate(c=>{
    const body=c.closest('.modal-body').getBoundingClientRect();
    const b=c.querySelector('button').getBoundingClientRect();
    return b.top>=body.top&&b.bottom<=body.bottom&&c.scrollWidth<=c.clientWidth;
   }));
  }
  if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,'fold-'+width+locale+level+'.png')});
  const saved=await read();
  assert.deepEqual([saved.roomLevel,saved.gold,saved.sparkles],[level,state.gold,state.sparkles]);
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale,level);
  await page.close();
 }
}finally{await browser.close()}
