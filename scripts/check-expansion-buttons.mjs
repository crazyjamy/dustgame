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
  [320,'ko',99,true,true],[320,'en',99,false,true],[375,'ko',3,false,false],[320,'en',9,false,false],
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
  state.gold=level===3?435:next.goldCost-(goldReady?0:1);
  state.sparkles=level===3?10:next.cost-(sparklesReady?0:1);
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=s=>page.locator(s).first()[width<500?'tap':'click']();
  await click('#beginPlaying');
  await click('.navigation [data-page=shop]');
  if(!await page.locator('.shop-galaxy-disclosure[open]').count())await click('.shop-galaxy-line');
  for(const root of ['#main','#roomList']){
   if(root==='#roomList')await click('#main [data-quest-guide=progress]');
   const gather=page.locator(root+' .galaxy-expansion [data-guide-pet]');
   assert.equal(await gather.count(),Number(!goldReady&&!sparklesReady));
   const pair=page.locator(root+' .growth-prices');
   await pair.waitFor();
   await pair.scrollIntoViewIfNeeded();
   if(process.env.SHOTS)await pair.screenshot({path:resolve(process.env.SHOTS,root.slice(1)+width+locale+level+'.png')});
   assert.equal(await pair.locator(':scope > *').count(),2);
   assert.doesNotMatch(await pair.innerText(),/또는|\bor\b/);
   const [a,b]=await pair.locator('button').evaluateAll(nodes=>nodes.map(node=>{
    const {x,y,width,height}=node.getBoundingClientRect();
    return {x,y,width,height,overflow:node.scrollWidth-node.clientWidth};
   }));
   const colors=await pair.locator('.ui-icon').evaluateAll(icons=>icons.map(icon=>getComputedStyle(icon).color));
   assert.notEqual(colors[0],colors[1]);
   assert.equal(a.y,b.y);
   assert.ok(Math.abs(a.width-b.width)<1);
   assert.equal(a.height,b.height);
   assert.ok(a.height>=44&&a.overflow===0&&b.overflow===0);
   assert.equal(Math.round(b.x-a.x-a.width),8);
   for(const [key,ready,icon] of [['gold',goldReady,'gold'],['sparkles',sparklesReady,'sparkle']]){
    const button=pair.locator('[data-upgrade-room='+key+']');
    assert.equal(await button.isEnabled(),ready);
    assert.equal(await button.locator('[data-icon='+icon+']').count(),1);
    assert.match(await button.getAttribute('aria-label'),key==='gold'?/골드|gold/:/반짝이|sparkles/);
    assert.match(await button.innerText(),ready?/확장 후|After:/:/부족|Need/);
   }
  }
  if(!goldReady&&!sparklesReady){
   const before=await read();
   await click('#roomList .galaxy-expansion [data-guide-pet]');
   await page.locator('.pet-portrait').waitFor();
   const opened=await read();
   assert.equal(opened.roomLevel,before.roomLevel);
   assert.equal(opened.sparkles,before.sparkles);
   assert.equal(opened.gold,before.gold);
   const portrait=page.locator('.pet-portrait');
   await portrait.scrollIntoViewIfNeeded();
   await page.waitForTimeout(400);
   const rect=await portrait.boundingBox(),x=rect.x+rect.width/2,y=rect.y+rect.height/2;
   await page.mouse.move(x-16,y);
   await page.mouse.down();
   await page.mouse.move(x+16,y,{steps:5});
   await page.mouse.move(x-16,y,{steps:5});
   await page.mouse.up();
   await page.waitForFunction(n=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).sparkles>n,before.sparkles);
   await click('#modal [data-story-back]');
   const ready=(await read()).sparkles>=next.cost;
   await page.locator('#roomList .growth-prices').waitFor();
   assert.equal(await page.locator('#roomList [data-upgrade-room=sparkles]').isEnabled(),ready);
   assert.equal(await page.locator('#roomList .galaxy-expansion [data-guide-pet]').count(),Number(!ready));
   if(level===9)assert.ok(ready);
  }
  if(goldReady||sparklesReady){
   const currency=sparklesReady?'sparkles':'gold';
   const fromShop=width===320;
   if(fromShop)await click('#modal .close');
   await click((fromShop?'#main':'#roomList')+' [data-upgrade-room='+currency+']');
   await page.locator('[data-growth-result]').waitFor();
   const saved=await read();
   assert.equal(saved.roomLevel,level+1);
   if(fromShop&&level===99){
    assert.equal(await page.locator('.shop-galaxy-fold details,.shop-galaxy-fold [data-upgrade-room]').count(),0);
    await click('.shop-galaxy-fold [data-quest-guide=progress]');
    await page.locator('#roomList .galaxy-current').waitFor();
    assert.equal(await page.locator('#roomList .galaxy-expansion').count(),0);
   }
   assert.equal(saved.gold,state.gold-(currency==='gold'?next.goldCost:0));
   assert.equal(saved.sparkles,state.sparkles-(currency==='sparkles'?next.cost:0));
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',width,locale,level,goldReady,sparklesReady);
  await page.close();
 }
}finally{await browser.close()}
