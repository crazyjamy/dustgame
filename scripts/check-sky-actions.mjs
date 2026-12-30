import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
import {creditReturn,activeStory,markChapterRead} from '../web/monthly-sky.mjs';
import {today,light} from '../web/constellation.mjs';

const url=process.argv[2]||'http://127.0.0.1:8965/';
const browser=await chromium.launch({channel:'chrome'});
async function check(width,locale,finished){
 const p=await browser.newPage({viewport:{width,height:800},locale,reducedMotion:'reduce'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(6500);
 const day=today(),s=createState(Date.now());
 const story=activeStory(s,day);
 if(finished==='direct'){
  s.dusts.push({...s.dusts[0],uid:2,id:'pink'});s.nextUid=3;
 }else if(finished){
  for(let i=0;i<5;i++){
   creditReturn(s,'솔라',day,s.dusts[0].id);
   markChapterRead(s,story,i,day);
  }
  for(let i=0;i<40;i++)light(s,'솔라',false,day);
 }
 await p.addInitScript(([key,prefs,state])=>{
  localStorage.setItem(key,JSON.stringify(prefs));
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
 },[PREFS_KEY,{...defaultPreferences(),language:locale},s]);
 await p.clock.install();
 await p.goto(url);
 const click=sel=>p.locator(sel).first().click();
 const snap=async name=>{
  await p.waitForTimeout(300);
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+width+locale+'.png'});
 };
 const sky=()=>click('.trip-tab[data-trip-tab=sky]');
 try{
  await click('#beginPlaying');
  await click('#adventureDoor');
  if(finished==='direct'){
   await p.waitForSelector('.departure-card');
   const single=async()=>assert.equal(await p.locator('.departure-card :is([data-trip-start],[data-seoul-start],[data-distant-start])').count(),1);
   await single();await snap('explore');
   await click('[data-trip-mode=chosen]');
   await single();await snap('chosen');
   await click('[data-trip-mode=observe]');
   await single();
   await click('[data-trip-region=distant]');
   assert.equal(await p.locator('.departure-card .primary').count(),0);
   assert.match(await p.locator('#tripSkies').innerText(),/Lv.10/);
   await click('[data-trip-region=seoul]');
   await click('[data-distant-all]');
   const tile=p.locator('.distant-grid [data-distant-pick]').nth(4);
   const id=await tile.getAttribute('data-distant-pick');
   await tile.click();
   await click('.departure-card [data-trip-who]');
   await click('[data-trip-who-pick="2"]');
   await single();
   const send=p.locator('#lumi-seoul [data-seoul-start]');
   assert.equal(await send.getAttribute('data-seoul-start'),id);
   assert.equal(await send.getAttribute('data-observation-day'),day);
   await send.scrollIntoViewIfNeeded();
   await snap('direct');
   assert.ok(await p.locator('.departure-card').evaluate(el=>el.scrollWidth<=el.clientWidth));
   await send.click();
   await p.waitForSelector('.trip-heading');
   assert.equal(await p.locator('.departure-card').count(),0);
   assert.deepEqual(errors,[]);
   console.log(width,locale,'direct OK');return;
  }
  await sky();
  assert.ok(await p.locator('.sky-browse[data-disclosure=card] > summary[data-card-surface=card]').evaluate(el=>el.offsetHeight>=56&&getComputedStyle(el).backgroundColor!=='rgba(0, 0, 0, 0)'));
  if(finished){
   await snap('complete');
   assert.equal(await p.locator('.sky-calendar .card-footer-action[data-sky-collection]:visible').count(),0);
   await click('.sky-browse > summary');
   await p.waitForSelector('#skyPlanner');
   await click('[data-sky-region=distant]');
   assert.equal(await p.locator('[data-region=seoul]').count(),0);
   await p.waitForSelector('[data-region=distant] .sky-plan-row');
   await snap('regions');
   await click('[data-sky-region=seoul]');
   await click('[data-region=seoul] [data-sky-plan]');
   await p.waitForSelector('.sky-plan-detail');
   assert.equal(await p.locator('.sky-plan-detail').evaluate(el=>getComputedStyle(el).boxShadow),'none');
   await snap('detail');
   await click('.sky-frequency summary');
   await p.waitForSelector('.sky-frequency p');
   await click('.sky-frequency summary');
   const id=await p.locator('[data-observe-plan]').getAttribute('data-observe-plan');
   assert.equal(await p.locator('[data-seoul-start]').count(),0);
   await click('[data-observe-plan]');
   assert.equal(await p.locator('[data-seoul-start]').getAttribute('data-seoul-start'),id);
   await click('[data-seoul-start]');
   await p.waitForSelector('.trip-tab[data-trip-tab=trip][aria-pressed=true]');
  }else{
   await snap('start');
   await click('[data-trip-plan=random]');
   await click('[data-trip-start]');
   await sky();
   await p.waitForSelector('.sky-calendar [data-sky-trip]');
   await p.clock.fastForward(30000);
   await click('[data-sky-trip]');
   await click('[data-trip-collect]');
   const letter='#modal .modal-body .primary[data-close-modal]';
   await p.waitForSelector('.trip-return, '+letter);
   if(await p.locator(letter).isVisible())await click(letter);
   await p.waitForSelector('.trip-return');
   await click('#modal .close');
   await click('#adventureDoor');
   await sky();
   await p.waitForSelector('#skyReadNext');
   await snap('read');
   await click('#skyReadNext');
   await p.waitForSelector('.month-reader');
   await click('#modal [data-story-back]');
   await p.waitForSelector('.sky-calendar [data-trip-plan=random]');
   assert.equal(await p.locator('#skyReadNext').count(),0);
  }
  assert.deepEqual(errors,[]);
  console.log(width,locale,finished?'complete':'read','OK');
 }catch(error){await snap('fail'+finished);console.error((await p.locator('#modal').innerText()).slice(0,200));throw error}
 finally{await p.close()}
}
try{
 for(const finished of ['direct',false,true])await Promise.all([check(390,'ko',finished),check(320,'en',finished)]);
}finally{await browser.close()}
