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
 s.furnitureLevels.lamp=1;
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
  assert.equal(await p.locator('button.shelf-book[data-volume]').count(),2);
  assert.equal(await p.locator('.shelf-book.is-missing').count(),161);
  assert.equal(await p.locator('#collection-tab-stories').innerText(),language==='ko'?'책장':'Bookshelf');
  assert.equal(await p.locator('.shelf-tools h2,.is-missing .volume :is(b,small)').count(),0);
  assert.match(await p.locator('.shelf-tools > small').innerText(),/2 \/ 163/);
  assert.equal(await p.locator('.shelf-tools [data-sky-collection]').count(),0);
  assert.equal(await p.locator('#continueBook').count(),0);
  const initial=await read();
  assert.equal(await p.locator('button[data-book-hint]').count(),161);
  for(const [id,pattern] of [
   ['star-crumb',/#01.*(솔라|Sola)[^]*Lv.2/],
   ['star-soot',/미발견 별|Undiscovered star/],
   ['sky-Ori',/서울 관측 원정|Seoul observing expedition/],
   ['sky-Sco',/Lv.10/],
   ['item-lamp',/Lv.2/],
   ['travel-shellLamp',/Lv.3[^]*(이슬|Dew)/]
  ]){
   await click('[data-book-hint="'+id+'"]');await shot('hint-'+id);
   const hint=await p.locator('.book-hint').innerText();
   assert.equal(await p.locator('#modal').getAttribute('data-presentation'),'compact');
   assert.ok(await p.locator('.book-hint').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
   assert.match(hint,pattern);
   if(language==='en')assert.doesNotMatch(hint,/[가-힣]/);
   assert.equal(await p.locator('#modal [data-reader-controls],#modal [data-book-page]').count(),0);
   await close();
  }
  const hinted=await read();
  for(const field of ['readingDesk','sparkles','roomMemory','roomGrowth','monthlySky','ownedFurniture'])
   assert.deepEqual(hinted[field],initial[field]);
  await click('#volume-home-galaxy');await click('[data-reader-list]');await shot('locked');
  assert.ok(await p.locator('#bookList').evaluate(el=>el.matches(':modal')));
  assert.ok(await p.locator('.story-reader-page').isVisible());
  await p.keyboard.press('Escape');
  assert.equal(await p.locator('#bookList').count(),0);
  await click('[data-reader-list]');await p.mouse.click(4,4);
  assert.equal(await p.locator('#bookList').count(),0);
  await click('[data-reader-list]');
  assert.equal(await p.locator('.book-contents > button[data-book-page]').count(),0);
  assert.equal(await p.locator('.book-pages.growth-timeline > .growth-step.is-locked').count(),99);
  assert.equal(await p.locator('.reader-count').innerText(),'1 / 100');
  assert.equal(await p.locator('.book-pages li').count(),100);
  assert.equal(await p.locator('.book-pages .is-locked button').count(),0);
  await p.locator('.book-pages li').last().scrollIntoViewIfNeeded();
  assert.ok(await p.locator('.book-list-scroll').evaluate(el=>el.scrollTop>0));
  assert.doesNotMatch(await p.locator('.book-pages').innerText(),/Lv\.|^0[12]/m);
  await close();
  await click('#volume-home-memory');await click('[data-reader-list]');await close();
  assert.deepEqual((await read()).roomMemory.read,[0]);
  await click('#collection-tab-postcards');assert.equal(await p.locator('.mini-postcard').count(),152);
  await click('#collection-tab-themes');await shot('sets');
  await p.evaluate(([k,s])=>localStorage.setItem(k,JSON.stringify(s)),[key,library()]);
  await p.reload();await shelf();await shot('shelf');
  assert.equal(await p.locator('.shelf-book').count(),163);
  assert.equal(await p.locator('.shelf-book').evaluateAll(es=>es.filter(e=>e.offsetTop===es[0].offsetTop).length),width===1280?5:width===320?2:3);
  for(const tag of ['b','small'])assert.equal(await p.locator('.shelf-book .volume > '+tag).count(),163);
  assert.ok(await p.locator('.volume-titled').evaluateAll(covers=>covers.every(c=>{
   const title=c.querySelector('b'),count=c.querySelector('small');
   return c.scrollHeight<=c.clientHeight+1&&title.scrollWidth<=title.clientWidth+1&&
    title.getBoundingClientRect().bottom<=count.getBoundingClientRect().top+1&&
    c.querySelector('.volume-art').clientHeight>0;
  })));
  const stars=p.locator('.volume-titled .volume-art > .dust-art');
  assert.ok(await stars.count()>=50);
  assert.ok(await stars.evaluateAll(arts=>arts.every(art=>{
   const slot=art.parentElement.getBoundingClientRect(),svg=art.querySelector('svg').getBoundingClientRect();
   return svg.width>0&&svg.height>0&&svg.left>=slot.left-1&&svg.right<=slot.right+1&&
    svg.top>=slot.top-1&&svg.bottom<=slot.bottom+1&&Math.abs(svg.left+svg.right-slot.left-slot.right)<=2;
  })),'Star illustrations fit their cover and stay centered');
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
  await click('#volume-item-lamp');
  assert.equal(await p.locator('.reader-count').innerText(),'1 / 10');
  assert.doesNotMatch(await p.locator('#modal .modal-body > .help-text').innerText(),/1 \/ 10/);
  assert.ok(await p.locator('.reader-next').isDisabled());
  await click('[data-reader-list]');await shot('lamp');
  assert.equal(await p.locator('#bookListTitle small').innerText(),language==='ko'?'1 / 10편 열림':'1 / 10 unlocked');
  assert.equal(await p.locator('.book-pages > .growth-step.is-locked').count(),9);
  await close();
  const now=await read();
  assert.deepEqual(now.readingDesk.items.rug,[0,1]);
  assert.deepEqual(now.starTrips.storyReads,['trip-0','trip-1']);
  assert.deepEqual(now.roomGrowth.storyRead,[1,2]);
  await click('#volume-home-galaxy');await click('[data-reader-list]');
  await click('.book-pages [data-book-page="99"]');
  assert.equal(await p.locator('.reader-count').innerText(),'100 / 100');
  await click('[data-reader-list]');await shot('endBook');
  assert.ok(await p.locator('.book-list-scroll').evaluate(el=>{
   const active=el.querySelector('[aria-current="page"]');
   return active.dataset.bookPage==='99'&&active.getBoundingClientRect().bottom<=el.getBoundingClientRect().bottom+1;
  }));
  await close();
  await click('#collection-tab-dust');await click('[data-species="crumb"]');await click('#modal [data-volume="star-crumb"]');await shot('starLink');
  await click('[data-story-back]');await p.waitForSelector('.species-page');await close();
  await click('#collection-tab-stories');for(const sel of ['nav [data-page=room]','#adventureDoor','#modal [data-trip-tab=sky]','.sky-browse > summary','.sky-browse [data-sky-collection=stories]'])await click(sel);await p.waitForSelector('#collection-tab-sky');await click('#collection-tab-sky');await p.waitForSelector('.bookshelf');
  assert.deepEqual(errors,[]);console.log('PASS',width,language);await p.close();
 }
}finally{await browser.close();}
