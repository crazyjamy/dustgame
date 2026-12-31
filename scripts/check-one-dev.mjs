// Use fresh browser contexts only. Never access the player's browser profile.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createState,createTempoState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
const url=process.argv[2]||'http://127.0.0.1:8873/';
const prefix=url.includes('/playground/')?'playground:':'',key=prefix+'tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(mode,width,lang){
 const p=await browser.newPage({hasTouch:true,viewport:{width,height:844},locale:lang});
 p.setDefaultTimeout(10000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const old=createState(Date.now()-25000),other=createTempoState();
 old.gold=431;other.gold=777;
 const data={[prefix+PREFS_KEY]:JSON.stringify({...defaultPreferences(),language:lang}),'tiny-dust-club-v1:E:launch':'public-sentinel'};
 if(mode==='both')data[key]=JSON.stringify(old);
 if(mode!=='fresh')data[key+':E']=JSON.stringify(other);
 await p.addInitScript(data=>{
  if(localStorage.getItem('one-dev-fixture'))return;
  localStorage.setItem('one-dev-fixture','1');
  for(const [k,v] of Object.entries(data))localStorage.setItem(k,v);
 },data);
 const get=k=>p.evaluate(k=>localStorage.getItem(k),k);
 const read=async()=>JSON.parse(await get(key));
 async function enter(path,first=false){
  await p.goto(url+path);if(first)await p.tap('#beginPlaying');await p.waitForSelector('.room-playfield');await p.waitForTimeout(450);
  assert.equal(new URL(p.url()).searchParams.has('tempo'),false);
 }
 try{
  await enter(mode==='both'?'?tempo=E&from=old#room':'',true);
  if(mode==='both')assert.ok(p.url().endsWith('?from=old#room'));
  if(mode==='fresh'){
   await p.locator('.birth-slot,#glowTrigger').first().tap();
   await p.tap('#placeMix');
   await p.waitForSelector('#glowTrigger.is-calling');
   await p.tap('#glowTrigger');
   await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k))?.pending,key);
   const {pending}=await read();assert.equal(pending.end-pending.start,5000);
  }
  if(mode==='both'){
   assert.equal(await get(key+':before-unify'),data[key]);
   const coin=p.locator('[data-collect-gold="1"]');
   await coin.waitFor();
   const box=await coin.boundingBox();
   await p.touchscreen.tap(box.x+box.width/2,box.y+box.height/2);
   await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).gold===432,key);
   await p.tap('#settings');await p.tap('#previousDevSave');
   assert.match(await p.innerText('#modal'),/777/);
   assert.equal((await read()).gold,432);
  }
  await enter(mode==='both'?'':'?tempo=E');
  const s=await read();
  assert.equal(s.tempo.version,1);assert.equal(s.gold,{fresh:60,both:432,other:777}[mode]);
  if(mode==='fresh'){
   await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).dusts.length===2,key);
   assert.equal((await read()).pending,null);
  }
  if(mode==='both'){
   assert.equal(await p.locator('[data-collect-gold="1"]').count(),0);
   await p.goto(url+'?dev=1&tempo=E');
   await p.waitForSelector('#practiceMode',{state:'attached'});
   assert.ok(await p.isChecked('#practiceMode'));
   await p.locator('#practiceMode').evaluate(el=>el.click());
   await p.waitForSelector('#practiceMode:not(:checked)',{state:'attached'});
   assert.equal((await read()).gold,432);
  }
  assert.equal(await get(key+':E'),data[key+':E']??null);
  assert.equal(await get('tiny-dust-club-v1:E:launch'),'public-sentinel');
  assert.deepEqual(errors,[]);
  console.log(mode,width,lang,'OK');
 }catch(e){console.log(mode,errors,p.url(),(await p.innerText('body')).slice(0,250));throw e;}
 finally{await p.close()}
}
try{await Promise.all([check('both',390,'ko'),check('other',1280,'en'),check('fresh',390,'ko')]);}
finally{await browser.close()}
