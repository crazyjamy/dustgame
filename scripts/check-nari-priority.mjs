// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

import {THEMES} from '../web/collection-book.mjs';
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
  Object.assign(state,{roomLevel:3,adventureCount:1,fairyOwned:true,gold:100});
  Object.assign(state.dusts[0],{xp:4,readStories:[0]});
  assert.ok(claimFurnitureQuest(state,'rug').ok);
  const theme=THEMES[0].id;
  state.collectionBook.discovered=[...THEMES[0].members];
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
  };
  const enter=async()=>{
   if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
   await click('#roomQuestGuide');
  };
  const lead=async action=>{
   await show(action);
   assert.equal(await page.locator('.nari-stack > .nari-current-goal').getAttribute('data-goal'),action);
   assert.equal(await page.locator('.nari-deck[open]').count(),0);
   if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,'priority-'+action+width+'.png')});
  };
  await enter();
  await lead('theme-ready');
  await click('[data-open-theme="'+theme+'"]');
  await click('[data-claim-theme="'+theme+'"]');
  await page.waitForFunction(id=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).collectionBook.claimed.includes(id),theme);
  await page.reload();
  await enter();
  await lead('read');
  await click('[data-goal=read] [data-chapter]');
  await page.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).dusts[0].readStories.includes(1));
  await page.reload();
  await enter();
  await lead('discover');
  await click('.nari-deck > summary');
  assert.equal(await page.locator('[data-goal=theme-ready],[data-goal=read]').count(),0);
  assert.equal((await read()).collectionBook.claimed.filter(id=>id===theme).length,1);
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale);
  await page.close();
 }));
}finally{await browser.close()}
