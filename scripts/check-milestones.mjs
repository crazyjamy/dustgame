// Isolated saves only. Advance the browser clock across the timed birth.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createTempoState} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {completeObservation} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

const url=process.argv[2]||'http://127.0.0.1:8196/';
const prefix=url.includes('/playground/')?'playground:':'',key=prefix+'tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(width,lang,kind){
 const quiet=kind===20;
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},locale:lang,hasTouch:true,reducedMotion:quiet?'reduce':'no-preference'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(13000);
 const shot=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+kind+'-'+width+'-'+name+'.png'})};
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const tap=selector=>p.tap(selector);
 const s=createTempoState();
 if(kind==='story'){
  s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;
 }else{
  s.collectionBook.discovered=DUSTS.filter(d=>d.id!=='pink').slice(0,kind-1).map(d=>d.id);
  if(kind===50){
   Object.assign(s.dusts[0],{xp:10,readStories:[0,1,2,3,4]});
   assert.ok(completeObservation(s,1,readableRecords(s,s.dusts[0])));
  }
  await p.clock.install();
 }
 await p.addInitScript(([key,s,pref,settings])=>{
  if(localStorage.getItem(key))return;
  if(key.startsWith("playground:"))localStorage.setItem(key+":fresh-start-20261231","done");
  localStorage.setItem(key,JSON.stringify(s));localStorage.setItem(pref,JSON.stringify(settings));
 },[key,s,prefix+PREFS_KEY,{...defaultPreferences(),language:lang}]);
 try{
  await p.goto(url);await tap('#beginPlaying');await p.waitForTimeout(700);
  if(kind==='story'){
   const star=await p.locator('.room-dust[data-dust="1"] .dust-body').boundingBox();
   await p.touchscreen.tap(star.x+star.width/2,star.y+star.height/2);
   await tap('[data-open-merge="1"]');
   await tap('[data-commit-merge]');
   await tap('#skyMerge [data-chapter]');
   await p.waitForSelector('.story-reader-page [data-reader-list]');
   await p.waitForTimeout(500);await shot('story');
   assert.equal(await p.locator('#modal .observation-note').count(),1);
   assert.equal(await p.locator('#modal :is(.journey-afterword,.next-story-hint)').count(),0);
   const article=await p.locator('.story-body').elementHandle();
   await tap('[data-reader-list]');await p.waitForSelector('#bookList[open]');
   await shot('contents');
   assert.equal(await p.locator('#bookList .growth-step').count(),5);
   assert.equal(await p.locator('#bookList .growth-step.is-locked').count(),4);
   assert.doesNotMatch(await p.innerText('#bookList'),/Lv\.|후일담|Afterwords/);
   await tap('[data-dismiss-list]');
   assert.ok(await article.evaluate(el=>el.isConnected));
   assert.deepEqual((await read()).dusts[0].readStories,[0]);
  }else{
   await tap('#birth-group');
   for(const pick of ['pop','common','spark'])await tap('#pick-'+pick);
   await tap('#placeMix');await p.waitForSelector('#modal.hidden',{state:'attached'});
   await tap('#glowTrigger');await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).pending,key);
   const pending=(await read()).pending;
   assert.equal(pending.id,'pink');
   await p.clock.fastForward(pending.end-pending.start+500);
   await p.waitForSelector('.discovery-honors');await p.waitForTimeout(2100);
   const honors=await p.innerText('.discovery-honors');
   assert.match(honors,kind===50?/별 도감 완성|Star catalog complete/:new RegExp(kind+'종 발견|'+kind+' kinds discovered'));
   assert.match(honors,/작은 이웃들|Little Neighbors/);
   assert.equal(await p.locator('.discovery-stars .ui-icon').count(),kind===50?5:1);
   assert.ok(await p.locator('.visit-words').evaluate(e=>e.scrollHeight<=e.clientHeight+1&&e.scrollWidth<=e.clientWidth+1));
   assert.equal(await p.locator('[data-visit-theme] .ui-icon').count(),0);
   await shot('honors');
   const claim=kind===10||kind===20;
   if(claim){
    await tap('[data-visit-theme="neighbors"]');
    const action='[data-claim-theme="neighbors"]';
    await p.waitForSelector(action);
    assert.equal(await p.locator(action).evaluate(el=>el===document.activeElement),true);
    assert.deepEqual((await read()).collectionBook.claimed,[]);
    await p.waitForSelector('#collection-tab-themes.has-reward');
    await p.waitForTimeout(400);
    assert.equal(await p.locator('#collectionPanel h2 small').first().innerText(),'1/3');
    await shot('ready');
    await tap(action);
    await p.waitForSelector('[data-theme-decor="neighbors"]',{state:'attached'});
    assert.equal(await p.locator('#collection-tab-themes.has-reward').count(),0);
   }else{
    await tap('.navigation [data-page="collection"]');
    await p.waitForSelector('[data-species="pink"]');await p.waitForTimeout(450);
    assert.equal(await p.locator('.catalog-complete').count(),Number(kind===50));
    assert.equal(await p.locator('.dust-tile.is-grown').count(),Number(kind===50));
    await shot('grid');
    await p.waitForSelector('#collection-tab-themes.has-reward');
   }
   await p.reload();await p.waitForSelector('.room-playfield');
   assert.equal(await p.locator('.discovery-honors').count(),0);
   const saved=await read();
   assert.equal(saved.collectionBook.discovered.length,kind);
   assert.deepEqual(saved.collectionBook.claimed,claim?['neighbors']:[]);
   if(claim){
    assert.ok(saved.collectionBook.placed.includes('neighbors'));
    await tap('.navigation [data-page="collection"]');
    await tap('#collection-tab-themes');
    assert.equal(await p.locator('[data-claim-theme="neighbors"]').count(),0);
    assert.equal(await p.locator('#collection-tab-themes.has-reward').count(),0);
   }
  }
  assert.deepEqual(errors,[]);console.log(kind,width,lang,'OK');
 }catch(e){
  await shot('fail');console.log(kind,width,errors,(await p.innerText('body')).slice(-180));throw e;
 }finally{await p.close()}
}
try{
 for(const kind of [10,20,'story',50,30,40]){
  const cases=kind==='story'||kind===50?[[390,'ko'],[320,'en']]:kind===20?[[320,'en']]:[[390,'ko']];
  await Promise.all(cases.map(([width,lang])=>check(width,lang,kind)));
 }
}finally{await browser.close()}
