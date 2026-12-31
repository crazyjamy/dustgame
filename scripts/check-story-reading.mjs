// Read through a star’s profile and revisit the same observation from the album.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
import {STORIES} from '../web/dust-data.mjs';
const root=resolve('web'),browser=await chromium.launch({channel:'chrome'});
try{
 await Promise.all([[390,'ko'],[320,'en'],[320,'ko'],[1280,'en']].map(async ([width,locale])=>{
 const page=await browser.newPage({viewport:{width,height:width===320?620:880},hasTouch:true,locale,reducedMotion:'reduce'});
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
 Object.assign(s.dusts[0],{xp:4,readStories:[0]});
 s.life.memories.push('1');
 const prefix=process.argv[2]?.includes('/playground/dustgame')?'playground:':'';
 const saveKey=prefix+'tiny-dust-club-v1';
 await page.addInitScript(([key,prefs,s,saveKey])=>{
  localStorage.setItem(key,JSON.stringify(prefs));
  if(!localStorage.getItem(saveKey))localStorage.setItem(saveKey,JSON.stringify(s));
 },[prefix+PREFS_KEY,{...defaultPreferences(),language:locale},s,saveKey]);
 const click=selector=>page.locator(selector).first().click();
 const shot=async name=>{
  await page.waitForTimeout(300);
  assert.ok(await page.locator('.modal-body').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,name+width+locale+'.png')});
 };
 const checkTypography=async()=>{
  const metrics=await page.locator('#modal p.story-body').evaluate(body=>{
   const style=getComputedStyle(body);
   const gaps=[...body.querySelectorAll('.story-passage + .story-passage')].map(el=>getComputedStyle(el).marginBlockStart);
   return {font:style.fontSize,line:style.lineHeight,gaps};
  });
  assert.equal(metrics.font,'16px');
  assert.equal(metrics.line,'29.6px');
  assert.ok(metrics.gaps.length>0&&metrics.gaps.every(gap=>gap==='14px'),JSON.stringify(metrics));
 };
 const saved=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),saveKey);
 await page.goto(process.argv[2]||'http://design.test/index.html');
 await click('#beginPlaying');
 await page.waitForTimeout(700);
 await page.locator('.room-dust[data-dust="1"]').tap({force:true});
 await click('#dustPopup [data-detail]');
 await click('#modal [data-shared-story="1"]');
 await page.waitForSelector('[data-shared-entry="1|memory:favorite"]',{state:'attached'});
 const row='.growth-step [data-shared-entry="1|growth:1"]';
 await page.locator(row).scrollIntoViewIfNeeded();
 await shot('list');
 assert.equal(await page.locator('.growth-timeline .is-locked .chapter-list-row').count(),3);
 await click(row);
 const note=page.locator('#modal .observation-note');
 await note.waitFor();
 await checkTypography();
 await shot('story');
 const observation=await note.innerText();
 assert.match(observation,/NASA/);
 const source=STORIES[s.dusts[0].id][1].source[1];
 assert.equal(await note.locator('a').getAttribute('href'),source);
 assert.equal(await page.locator('.shared-reader-label').count(),0);
 await page.locator('.modal-body').evaluate(el=>el.scrollTop=el.scrollHeight);
 await shot('note');
 assert.deepEqual((await saved()).dusts[0].readStories,[0,1]);
 await click('[data-reader-list]');
 await page.waitForSelector(row);
 await click('#modal .close');
 await click('nav [data-page="collection"]');
 await click('#collection-tab-stories');
 await click('#volume-star-crumb');
 await page.waitForSelector('.book-contents');
 assert.equal(await page.locator('.book-contents [data-shared-story]').count(),0);
 assert.ok((await saved()).life.memories.includes('1'));
 await click('.book-pages [data-book-page="1"]');
 await note.waitFor();
 await checkTypography();
 await page.locator('.modal-body').evaluate(el=>el.scrollTop=el.scrollHeight);
 await shot('album');
 const bottom=(await note.boundingBox());
 const controls=await page.locator('[data-reader-controls]').boundingBox();
 assert.ok(bottom.y+bottom.height<=controls.y-8);
 assert.equal(await note.innerText(),observation);
 assert.equal(await note.locator('a').getAttribute('href'),source);
 await click('.reader-previous');
 await page.waitForSelector('.reader-previous:disabled');
 assert.equal(await note.count(),1);
 assert.deepEqual((await saved()).dusts[0].readStories,[0,1]);
 assert.deepEqual(errors,[]);
 console.log('PASS',width,locale);
 await page.close();
 }));
}finally{await browser.close()}
