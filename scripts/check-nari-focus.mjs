// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState,mix,finishMix} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {readRoomMemory} from '../web/room-memory.mjs';
import {readRoomChapter} from '../web/rooms.mjs';
const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 await Promise.all([[320,480,'ko'],[320,568,'en'],[375,667,'ko'],[1280,600,'en']].map(async ([width,height,locale])=>{
 for(const scene of ['new','pair','ring','trip','target','chapter','memory']){
  const reduced=width===320;
  const page=await browser.newPage({viewport:{width,height},locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  const state=createState(Date.now());
  if(scene==='pair'){
   const now=Date.now()-3000;
   mix(state,{},now,()=>0);
   finishMix(state,now+1500);
  }else if(scene!=='new'){
   Object.assign(state.dusts[0],{xp:2,readStories:[0]});
   if(scene!=='ring')assert.ok(claimFurnitureQuest(state,'rug').ok);
   if(scene==='memory'){
    Object.assign(state,{roomLevel:3,adventureCount:1,fairyOwned:true});
    state.furnitureLevels.rug=2;
    for(let i=0;i<4;i++)assert.ok(readRoomMemory(state,i).ok);
   }
   if(scene==='target'||scene==='chapter'){
    Object.assign(state,{roomLevel:10,adventureCount:1,fairyOwned:true});
    if(scene==='chapter')readRoomChapter(state,10);
    else state.collectionBook.target='soot';
   }
  }
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  await page.locator('#beginPlaying').click();
  await page.locator('#roomQuestGuide').click();
  await page.locator('#goalPanel').waitFor();
  await page.mouse.move(1,1);
  await page.waitForTimeout(reduced?200:650);
  const info=await page.locator('#goalPanel').evaluate(el=>{
   const body=el.closest('.modal-body'),bounds=body.getBoundingClientRect();
   const buttons=el.querySelectorAll(':scope > section > button:is(.primary,.reward), :scope > .nari-stack > section > button:is(.primary,.reward)');
   const button=buttons[0],r=button.getBoundingClientRect();
   return {buttons:buttons.length,top:Math.round(r.top-bounds.top),space:Math.round(bounds.bottom-r.bottom),
    height:Math.round(r.height),overflow:body.scrollWidth-body.clientWidth,scroll:body.scrollTop,label:button.innerText};
  });
  console.log(width,locale,scene,JSON.stringify(info));
  if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,scene+'-'+width+'-'+locale+'.png')});

  assert.equal(info.buttons,1);
  assert.ok(info.overflow<=1&&info.height>=44&&info.top>=0&&info.space>=0&&info.scroll===0,JSON.stringify(info));
  if(scene==='ring'){
   const history=page.locator('.journey-history');
   assert.equal(await history.locator('li:visible').count(),0);
   await history.locator('summary').click();
   await history.locator('.is-done').last().waitFor();
   assert.equal(await history.locator('.is-done:visible').count(),4);
   await history.locator('summary').click();
   assert.equal(await page.locator('#goalPanel [data-claim-furniture=rug]').count(),1);
  }else if(scene==='new'){
   await page.locator('#goalPanel [data-next-goal]').click();
   await page.locator('#modal.hidden').waitFor({state:'attached'});await page.waitForFunction(()=>document.activeElement.id==='glowTrigger');
  }else if(scene==='pair'){
   await page.locator('#goalPanel [data-next-goal]').click();
   await page.locator('[data-commit-merge]').waitFor();
  }else if(scene==='memory'){
   if(await page.locator('.nari-deck').count())await page.click('.nari-deck > summary');
   if(await page.locator('.deck-more [data-memory-chapter]').count())await page.click('.deck-more > summary');
   await page.locator('.nari-current-goal [data-memory-chapter="5"]').click();
   await page.locator('.quest-receipt').waitFor();
  }else if(scene==='trip'){
   await page.locator('#goalPanel [data-open-adventure]').click();
   await page.locator('[data-trip-start]').waitFor();
  }
  assert.deepEqual(errors,[]);
  await page.context().close();
 }
 }));
}finally{await browser.close()}
