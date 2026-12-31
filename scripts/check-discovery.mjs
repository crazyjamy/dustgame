// Only isolated browser saves. Trigger actual recipe births from the room.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
const url=process.argv[2]||'http://127.0.0.1:8196/';
const prefix=url.includes('/playground/dustgame')?'playground:':'',key=prefix+'tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(width,lang,mode){
 const deep=mode==='deep',species=deep?'dandelion':'pink';
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},hasTouch:true,locale:lang,reducedMotion:mode==='quiet'?'reduce':'no-preference'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(9000);
 const s=createState(),shot=async label=>{if(process.env.SHOTS)await p.screenshot({path:join(process.env.SHOTS,mode+width+'-'+label+'.png')})};
 if(mode==='stored'){
  s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;
 }
 if(mode==='known')s.collectionBook.discovered.push('pink');
 await p.addInitScript(([k,s,pk,prefs])=>{if(!localStorage.getItem(k)){localStorage.setItem(k,JSON.stringify(s));localStorage.setItem(pk,JSON.stringify(prefs))}},[key,s,prefix+PREFS_KEY,{...defaultPreferences(),language:lang}]);
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 await p.goto(url);await p.tap('#beginPlaying');await p.waitForTimeout(600);
 await p.evaluate(()=>(document.querySelector('.birth-slot')||document.querySelector('#glowTrigger')).click());
 await p.waitForSelector('#mixContent');
 for(const pick of mode==='duplicate'?['daily','common','moon']:deep?['dream','common','stardust']:['pop','common','spark'])await p.tap('#pick-'+pick);
 if(await p.locator('#placeMix').count()){await p.tap('#placeMix');await p.waitForSelector('#modal.hidden',{state:'attached'});await p.tap('#glowTrigger');}else await p.tap('#summon');
 await p.waitForSelector('.sky-visit');const first=!['known','duplicate'].includes(mode);
 assert.equal(await p.locator('.first-discovery').count(),Number(first));
 if(first){
  assert.match(await p.innerText('.discovery-label'),deep?/No\.45/:/No\.03/);
  assert.equal(await p.innerText('.discovery-meter b'),mode==='quiet'?'2 / 50':'1 / 50');
  assert.equal(await p.locator('.discovery-track span').evaluate(el=>el.getAnimations().length>0),mode!=='quiet');
  await p.waitForFunction(()=>document.querySelector('.discovery-meter b')?.textContent==='2 / 50');
  assert.ok(await p.locator('.discovery-intro').isVisible());
 }else assert.match(await p.innerText('.visit-words'),mode==='known'?/다시 만난 별/:/2 of this kind/);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);

 await shot('reveal');
 console.log(mode,width,(await p.innerText('.visit-words')).replaceAll('\n',' '),(await read()).collectionBook.discovered);
 await p.waitForSelector('#visitNext:visible');await shot('end');
 const expected=mode==='duplicate'?['crumb']:['crumb',species];
 assert.deepEqual((await read()).collectionBook.discovered,expected);
 if(mode==='stored'){
  await p.tap('#visitStored');
  await p.waitForSelector('.storage-card.just-met [data-detail-uid="3"]');
 }else if(first){
  await p.tap('#visitMeet');await p.waitForSelector('.star-detail');
  if(!deep)assert.match(await p.innerText('.star-detail'),lang==='ko'?/로제타/:/Rosetta/);
  await p.keyboard.press('Escape');
  await p.tap('[data-page="collection"]');
  const fresh=p.locator('.dust-tile.is-fresh');
  await fresh.waitFor();
  await p.waitForTimeout(500);
  assert.equal(await fresh.getAttribute('data-species'),species);
  assert.match(await fresh.locator('.card-num').innerText(),deep?/45/:/03/);
  assert.equal(await fresh.locator('[data-icon="sparkle"]').count(),1);
  assert.equal(await p.locator('.dust-tile').count(),50);
  assert.ok(await fresh.evaluate(el=>el.getBoundingClientRect().bottom<=document.querySelector('.navigation').getBoundingClientRect().top));
  assert.equal(await p.evaluate(()=>scrollY>0),deep);
  await shot('catalog');
  await p.tap('#collection-tab-stories');
  await p.tap('#collection-tab-dust');
  assert.equal(await fresh.count(),0);
  assert.match(await p.innerText('.catalog-progress'),/2.50/);
 }else {
  await p.tap('#visitNext');
  assert.equal(await p.locator('.sky-visit').count(),0);
  await p.keyboard.press('Escape');
  await p.tap('.navigation [data-page="collection"]');
  await p.waitForSelector('.dust-tile');
  assert.equal(await p.locator('.dust-tile.is-fresh').count(),0);
 }
 assert.equal(await p.locator('.sky-visit').count(),0);
 await p.reload();await p.waitForSelector('#beginPlaying, [data-page="collection"]:visible');if(await p.locator('#beginPlaying').isVisible())await p.tap('#beginPlaying');await p.waitForTimeout(500);
 assert.equal(await p.locator('.sky-visit').count(),0);
 assert.deepEqual((await read()).collectionBook.discovered,expected);
 assert.deepEqual(errors,[]);await p.close();
}
try{await Promise.all([[390,'ko','first'],[320,'en','first'],[320,'ko','quiet'],[390,'en','stored'],[1280,'ko','known'],[430,'en','duplicate'],[320,'en','deep'],[390,'ko','deep']].map(args=>check(...args)))}finally{await browser.close()}
