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
 await Promise.all([[375,'ko'],[320,'en'],[1280,'en']].map(async ([width,locale])=>{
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
  state.roomLevel=3;
  state.adventureCount=1;
  state.fairyOwned=true;
  state.dusts[0].xp=2;
  state.dusts[0].readStories=[0];
  for(const id of ['rug','lamp','basket']){
   assert.ok(claimFurnitureQuest(state,id).ok);
   state.furnitureLevels[id]=2;
  }
  state.gold=100;
  state.collectionBook.target='soot';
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
   if(await card.evaluate(e=>!!e.closest('details:not([open])')))await click('.nari-deck:not([open]) > summary');
   await card.waitFor({state:'visible'});
   await card.scrollIntoViewIfNeeded();
   assert.equal(await card.evaluate(e=>e.scrollWidth-e.clientWidth),0);
   const label=await card.innerText();
   assert.ok(label.trim());
   if(locale==='en')assert.doesNotMatch(label,/[가-힣]/);
   console.log(width,label.replaceAll('\n',' '));
   if(process.env.SHOTS)await card.screenshot({path:resolve(process.env.SHOTS,width+'-'+action+(action==='placement'?'-'+await card.locator('button').getAttribute('data-nari-place'):'')+'.png')});
  };
  const enter=async()=>{
   if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
   await click('#roomQuestGuide');
  };
  await click('#beginPlaying');
  await click('#roomQuestGuide');
  const home=async()=>{
   await click('nav [data-page=room]');
   await click('#roomQuestGuide');
  };
  await show('furniture-goal');
  await click('[data-goal=furniture-goal] button');
  await page.locator('#furnitureQuestTitle').waitFor();
  await click('#modal [data-story-back]');
  await page.locator('.nari-deck[open] [data-goal=furniture-goal] button:focus').waitFor({timeout:2500});
  await click('[data-goal=clue] [data-recipe=soot]');
  await click('#glowTrigger.is-ready');
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).dusts.length===2);
  await page.reload();
  await enter();
  await click('[data-story-section=guide-rewards] summary');
  const claim=page.locator('#goalPanel [data-claim-furniture=plant]');
  assert.equal(await claim.count(),1);
  await claim.waitFor({state:"visible"});
  assert.match(await claim.innerText(),locale==='ko'?/보관/:/store/i);
  await claim.evaluate(b=>{b.click();b.click();});
  await click('.quest-receipt');
  const stored=await read();
  assert.equal(stored.ownedFurniture.filter(id=>id==='plant').length,1);
  assert.ok(!stored.decorations.includes('plant'));
  await show('placement');
  await click('[data-nari-place=placed]');
  await page.locator('#storagePanel [data-furniture=rug]').waitFor();
  assert.deepEqual((await read()).decorations,stored.decorations);
  await click('#storagePanel [data-furniture=rug]');
  await home();
  await show('placement');
  await click('[data-nari-place=plant]');
  await click('#storagePanel [data-furniture=plant]');
  await home();
  await show('upgrade');
  await click('[data-nari-upgrade=plant]');
  const pay=page.locator('#storagePanel [data-upgrade-furniture=plant]');
  await pay.waitFor();
  assert.equal((await read()).gold,100);
  await pay.click();
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).furnitureLevels.plant===2);
  await page.reload();
  await enter();
  const saved=await read();
  assert.equal(saved.gold,0);
  assert.ok(saved.decorations.includes('plant')&&!saved.decorations.includes('rug'));
  assert.equal(saved.collectionBook.target,'soot');
  assert.equal(await page.locator('#goalPanel [data-claim-furniture=plant], #goalPanel [data-nari-upgrade=plant]').count(),0);
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale);
  await page.close();
 }));
}finally{await browser.close()}
