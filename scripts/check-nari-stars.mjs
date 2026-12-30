// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

import {materialNeeds} from '../web/collection-book.mjs';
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
  state.sparkles=300;
  state.collectionBook.discovered=['crumb','pink','puff','violet'];
  for(const n of materialNeeds(state,'soot'))state.materials[n.key][n.id]=n.need;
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
  const enter=async()=>{
   if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
   await click('#roomQuestGuide');
  };
  const born=async count=>{
   await click('#glowTrigger.is-ready');
   await page.waitForFunction(n=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).dusts.length===n,count);
   await page.reload();
   await enter();
  };
  await click('#beginPlaying');
  await click('nav [data-page="collection"]');
  await click('#collection-tab-themes');
  await click('#theme-card-neighbors [data-collect-target="soot"]');
  await click('nav [data-page="room"]');
  await enter();
  await show('clue');
  assert.equal(await page.locator('[data-goal="clue"] .quest-preview').count(),1);
  await click('[data-goal="clue"] [data-recipe="soot"]');
  await born(2);
  await show('repeat');
  await show('theme-ready');
  await show('room');
  const costs=page.locator('.quest-cost');
  assert.equal(await costs.count(),2);
  const colors=await costs.evaluateAll(items=>items.map(e=>getComputedStyle(e).backgroundColor));
  assert.notEqual(colors[0],colors[1]);
  assert.equal(await costs.first().locator('[data-icon=check]').count(),1);
  assert.equal(await costs.last().locator('[data-icon=check]').count(),0);
  if(process.env.SHOTS)await page.locator('[data-goal=room]').screenshot({path:process.env.SHOTS+'/'+width+'-room.png'});
  await click('[data-goal=repeat] [data-recipe=soot]');
  const quote=JSON.parse(await page.locator('[data-bundle]').getAttribute('data-bundle'));
  assert.equal((await read()).sparkles,state.sparkles);
  await click('[data-bundle]');
  await click('#placeMix');
  await born(3);
  assert.equal((await read()).sparkles,state.sparkles-quote.total);
  await show('pair');
  await click('[data-goal=pair] [data-open-merge]');
  await click('[data-merge-preview]');
  assert.equal((await read()).dusts.length,3);
  await click('[data-commit-merge]');
  await page.locator('#skyMerge [data-chapter]').waitFor();
  await click('[data-dismiss-merge]');
  await enter();
  await show('read');
  await click('[data-goal=read] [data-chapter]');
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).dusts.some(d=>d.id==='soot'&&d.readStories.includes(0)));
  await page.reload();
  await enter();
  await show('repeat');
  await show('theme-ready');
  await click('[data-open-theme=neighbors]');
  await click('[data-claim-theme=neighbors]');
  await click('.quest-receipt');
  await page.reload();
  await enter();
  assert.deepEqual((await read()).collectionBook.claimed,['neighbors']);
  assert.equal((await read()).collectionBook.target,'soot');
  assert.equal(await page.locator('[data-goal=theme-ready],[data-goal=read]').count(),0);
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale);
  await page.close();
 }
}finally{await browser.close()}
