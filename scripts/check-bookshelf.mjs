// Isolated browser contexts only. No existing player profile or save is touched.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {DUSTS} from '../web/dust-data.mjs';
import {createState,restore} from '../web/dust-engine.mjs';
import {FURNITURE} from '../web/economy.mjs';
import {creditReturn,editions} from '../web/monthly-sky.mjs';
import {journal} from '../web/star-trips.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';

const url=process.argv[2]||'http://127.0.0.1:8196/';
function library(){
 const s=createState();
 s.roomLevel=100;
 s.adventureCount=5;
 Object.assign(s.dusts[0],{xp:10,readStories:[0,1]});
 for(const d of DUSTS.slice(1))s.dusts.push({uid:s.nextUid++,id:d.id,xp:10,stored:true,readStories:[]});
 s.ownedFurniture=FURNITURE.map(f=>f.id);
 s.furnitureLevels=Object.fromEntries(s.ownedFurniture.map(k=>[k,10]));
 s.decorations=['bookshelf'];
 for(const e of editions)for(let i=0;i<5;i++)creditReturn(s,'솔라','2026-12-31','crumb',e.id);
 const j=journal(s);j.counts.fill(1);j.crafted.fill(true);j.levels.fill(10);
 s.readingDesk={latest:'star-crumb',marks:{'star-crumb':{chapter:1}}};
 return restore(JSON.stringify(s));
}
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,language] of [[390,'ko'],[320,'en'],[1280,'ko']]){
  const p=await browser.newPage({viewport:{width,height:844},locale:language,reducedMotion:'reduce',hasTouch:true});
  p.setDefaultTimeout(5500);
  const errors=[];
  p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
  const click=sel=>p.locator(sel).first().click();
  const shot=async name=>{
   await p.waitForTimeout(250);
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+width+'.png'});
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
   assert.ok(await p.evaluate(()=>[...document.querySelectorAll('.modal-body,.shelf-book,.book-contents')].every(e=>e.scrollWidth<=e.clientWidth+1)),name);
  };
  const prefix=url.includes('/playground/dustgame')?'playground:':'';
  const key=prefix+'tiny-dust-club-v1';
  const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
  await p.addInitScript(([k,prefs,lang])=>{if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify({...prefs,language:lang}));},[prefix+PREFS_KEY,defaultPreferences(),language]);
  await p.goto(url);await click('#beginPlaying');
  const shelf=async()=>{await click('nav [data-page="collection"]');await click('#collection-tab-stories');};
  const close=async()=>{if(await p.locator('#bookList').count())await click('[data-dismiss-list]');await click('#modal .close');await p.waitForSelector('#modal.hidden',{state:'attached'});};
  await shelf();await shot('initial');
  assert.equal(await p.locator('.collection-record-tabs button').count(),4);
  assert.equal(await p.locator('button.shelf-book').count(),2);
  assert.equal(await p.locator('.shelf-book.is-missing').count(),161);
  assert.match(await p.locator('.shelf-tools h2').innerText(),/2 \/ 163/);
  assert.equal(await p.locator('.shelf-tools [data-sky-collection]').count(),0);
  assert.equal(await p.locator('#continueBook').count(),0);
  await click('#volume-home-galaxy');await click('[data-reader-list]');await shot('locked');
  assert.ok(await p.locator('#bookList').evaluate(el=>el.matches(':modal')));
  assert.ok(await p.locator('.story-reader-page').isVisible());
  await p.keyboard.press('Escape');
  assert.equal(await p.locator('#bookList').count(),0);
  await click('[data-reader-list]');await p.mouse.click(4,4);
  assert.equal(await p.locator('#bookList').count(),0);
  await click('[data-reader-list]');
  assert.equal(await p.locator('.book-contents > button[data-book-page]').count(),0);
  assert.equal(await p.locator('.book-pages.growth-timeline > .growth-step.is-locked').count(),1);
  assert.doesNotMatch(await p.locator('.book-pages').innerText(),/Lv\.|^0[12]/m);
  await close();
  await click('#volume-home-memory');await click('[data-reader-list]');await close();
  assert.deepEqual((await read()).roomMemory.read,[0]);
  await click('#collection-tab-postcards');assert.equal(await p.locator('.mini-postcard').count(),152);
  await click('#collection-tab-themes');await shot('sets');
  await p.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,library()]);
  await p.reload();await shelf();await shot('shelf');
  assert.equal(await p.locator('.shelf-book').count(),163);
  assert.equal(await p.locator('.shelf-book').evaluateAll(es=>es.filter(e=>e.offsetTop===es[0].offsetTop).length),width===1280?5:3);
  if(language==='en')assert.doesNotMatch(await p.locator('.bookshelf').innerText(),/[가-힣]/);
  if(width===320)await p.setViewportSize({width,height:500});
  const before=await read();
  await click('#volume-star-crumb');await shot('resume');await click('.reader-next');await shot('next');
  assert.equal(await p.locator('#modal :is(.next-story-hint,.journey-afterword,[data-quest-guide])').count(),0);
  const offset=await p.locator('#modal .modal-body').evaluate(el=>{el.scrollTop=100;return el.scrollTop;});
  await p.waitForTimeout(300);
  await click('[data-reader-list]');await shot('toc');
  const earned=await read();
  assert.equal(earned.sparkles,before.sparkles+5);
  assert.deepEqual(earned.dusts[0].readStories,[0,1,2]);
  await close();await p.reload();await shelf();
  assert.equal(await p.locator('#volume-star-crumb').getAttribute('data-start'),'2');
  await click('#volume-star-crumb');await p.waitForSelector('[data-reader-list]');
  await p.waitForTimeout(300);
  assert.equal(await p.locator('#modal .modal-body').evaluate(el=>el.scrollTop),offset);
  if(width===320)assert.ok(offset>0);
  await click('[data-reader-list]');
  await p.goBack();await p.waitForSelector('#bookList',{state:'detached'});
  assert.equal(await p.locator('#modal .modal-body').evaluate(el=>el.scrollTop),offset);
  await click('.reader-previous');await click('[data-reader-list]');
  await click('.book-pages [data-book-page="2"]');await p.waitForSelector('[data-reader-list]');await close();assert.equal((await read()).sparkles,earned.sparkles);
  await p.setViewportSize({width,height:844});
  await click('[data-book-search="open"]');await p.fill('#bookQuery',language==='en'?'Mist in the scabbard':'칼집의 안개');await shot('search');
  await click('#volume-sky-Ori');await shot('orion');
  await click('.reader-next');await click('[data-reader-list]');await shot('orionToc');
  assert.deepEqual((await read()).monthlySky.entries.Ori.read,[2,3]);
  await close();await click('[data-book-search="close"]');
  for(const id of ['item-rug','travel-woodStool','home-galaxy']){
   await click('#volume-'+id);
   await click('.reader-next');await click('[data-reader-list]');await shot(id);await close();
  }
  const now=await read();
  assert.deepEqual(now.readingDesk.items.rug,[0,1]);
  assert.deepEqual(now.starTrips.storyReads,['trip-0','trip-1']);
  assert.deepEqual(now.roomGrowth.storyRead,[1,2]);
  await click('#collection-tab-dust');await click('[data-species="crumb"]');await click('#modal [data-volume="star-crumb"]');await shot('starLink');
  await click('[data-story-back]');await p.waitForSelector('.species-page');await close();
  await click('#collection-tab-stories');for(const sel of ['nav [data-page=room]','#adventureDoor','#modal [data-trip-tab=sky]','.sky-browse > summary','.sky-browse [data-sky-collection=stories]'])await click(sel);await p.waitForSelector('#collection-tab-sky');await click('#collection-tab-sky');await p.waitForSelector('.bookshelf');
  assert.deepEqual(errors,[]);console.log('PASS',width,language);await p.close();
 }
}finally{await browser.close();}
