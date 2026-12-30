// Nari: the pieces and the reading sequence can advance independently.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {readRoomMemory} from '../web/room-memory.mjs';
import {materialNeeds} from '../web/collection-book.mjs';
const root=resolve('web'),browser=await chromium.launch({channel:'chrome'});
try{
 await Promise.all([[467,'ko'],[320,'en'],[320,'ko'],[1280,'en']].map(async ([width,locale])=>{
 const page=await browser.newPage({viewport:{width,height:width===320?620:880},locale,reducedMotion:'reduce'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(10000);
 if(!process.argv[2])await page.route('**/*',route=>{
  const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
  if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
  return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
 });
 const s=createState(Date.now());
 Object.assign(s,{roomLevel:3,adventureCount:1,fairyOwned:true,gold:100});
 Object.assign(s.dusts[0],{xp:2,readStories:[0]});
 s.collectionBook.target='soot';
 materialNeeds(s,'soot').forEach(({key,id,need},i)=>s.materials[key][id]=i?0:need);
 assert.ok(claimFurnitureQuest(s,'rug').ok);
 readRoomMemory(s,0);
 await page.addInitScript(([key,prefs,s])=>{
  localStorage.setItem(key,JSON.stringify(prefs));
  if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
 },[PREFS_KEY,{...defaultPreferences(),language:locale},s]);
 const click=selector=>page.locator(selector).first().click();
 const shot=async name=>{
  await page.waitForTimeout(300);
  assert.ok(await page.locator('.modal-body').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,name+width+locale+'.png')});
 };
 const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
 await page.goto(process.argv[2]||'http://design.test/index.html');
 await click('#beginPlaying');
 await click('#roomQuestGuide');
 await page.waitForSelector('#goalPanel .quest-supplies');
 await shot('supplies');
 assert.equal(await page.locator('.quest-supplies:visible .needs-item').count(),2);
 const memory='[data-story-section=guide-memory]';
 await click(memory+' > summary');
 await page.locator('.memory-guide').scrollIntoViewIfNeeded();
 await shot('read');
 assert.equal(await page.locator('.memory-condition:visible').count(),0);
 await click('.memory-guide summary');
 await page.locator('.memory-conditions').scrollIntoViewIfNeeded();
 await shot('checklist');
 assert.equal(await page.locator('.memory-condition.is-complete').count(),2);
 assert.deepEqual((await saved()).roomMemory.read,[0]);
 assert.equal(await page.locator('#goalPanel [data-memory-chapter="2"]').count(),1);
 await click('.nari-deck > summary');
 await click('.deck-list [data-memory-chapter="2"]');
 await page.waitForSelector('.memory-chapter');
 await click('[data-reader-list]');
 await page.waitForSelector('.memory-book .growth-timeline');
 await shot('book');
 assert.deepEqual((await saved()).roomMemory.read,[0,1]);
 await click('[data-story-back]');
 await page.locator('#goalPanel').waitFor();
 assert.equal(await page.locator('.nari-deck[open] [data-nari-upgrade=rug]:focus').count(),1);
 assert.equal(await page.locator(memory+'[open] .memory-guide[open]').count(),1);
 await page.locator('.memory-guide').scrollIntoViewIfNeeded();
 await shot('task');
 assert.equal(await page.locator('#goalPanel [data-nari-upgrade=rug]').count(),1);
 await click('.deck-list [data-nari-upgrade=rug]');
 await page.waitForSelector('#storagePanel [data-upgrade-furniture=rug]');
 assert.equal((await saved()).gold,100);
 assert.deepEqual(errors,[]);
 console.log('PASS',width,locale);
 await page.close();
 }));
}finally{await browser.close()}
