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
 for(const [width,locale] of [[375,'ko'],[320,'en'],[390,'ko'],[1280,'en'],[414,'ko']]){
  const reduced=width===320,effects=width!==414;
  const page=await browser.newPage({viewport:{width,height:740},isMobile:width<768,hasTouch:width<768,locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>{console.log(e.stack);errors.push(e.message)});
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
  const stored=width===390,near=width===1280;
  if(stored)state.decorations=[];
  if(width===375)state.oneSky={version:1,home:0,storage:0,dust:{1:0},furniture:{rug:2}};
  state.roomPositions.dust[1]=near?{x:44,y:65}:{x:8,y:12};
  state.roomPositions.furniture.rug={x:50,y:66};
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:effects},state]);
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=async s=>page.locator(s).first().click();
  await page.goto(process.argv[2]||'http://design.test/index.html');
  await click('#beginPlaying');
  await click('#roomQuestGuide');
  const wish=page.locator('[data-place-wish="1"]');
  await click('[data-story-section=guide-wishes] summary');
  console.log(width,await wish.textContent());
  await wish.click();
  if(!reduced&&effects)await page.locator('[data-playing-at=rug]').waitFor({timeout:3000});
  const claim=page.locator('[data-claim-wish="1"]');
  await claim.waitFor();
  console.log(width,await claim.innerText(),errors);
  if(width===375)assert.equal((await read()).oneSky.dust[1],2);
  assert.ok((await read()).life.wishPlan.stars[1].played);
  assert.ok((await read()).decorations.includes('rug'));
  if(near)assert.deepEqual((await read()).roomPositions.dust[1],state.roomPositions.dust[1]);
  const before=(await read()).sparkles;
  await claim.click();
  // 부탁의 고마움은 화면을 덮지 않고 알림으로만 알린다.
  await page.locator('#toast.show[data-kind=sparkle]').waitFor();
  assert.match(await page.locator('#toastMessage').innerText(),/반짝이 3개를 받았어요|Collected 3 sparkles/);
  assert.equal(await page.locator('.quest-receipt').count(),0);
  assert.equal((await read()).sparkles,before+3);
  await page.reload();
  await click('#beginPlaying');
  await click('#roomQuestGuide');
  assert.equal(await claim.count(),0);
  assert.equal(await wish.count(),0);
  assert.equal((await read()).sparkles,before+3);
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close()}
