import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
const browser=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://127.0.0.1:8795/';
try{
 await Promise.all(['keeper','nari'].map(async id=>{
  const p=await browser.newPage({viewport:{width:375,height:812},hasTouch:true,isMobile:true,locale:'ko',reducedMotion:'no-preference'});
  p.setDefaultTimeout(15000);
  const errors=[];p.on('pageerror',err=>errors.push(err.message));
  const s=createState(Date.now());
  s.fairyOwned=true;s.roomLevel=30;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()+120000;
  if(id==='nari'){
   // Leave the return unclaimed. Lumi should not greet through her badge.
   s.ownedFurniture=['lamp','hourglass','glassjar','musicbox'];
   s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;
   const t=Date.now()-30000;s.adventures=[{uid:2,route:'bookshelf',start:t,end:t+20000}];
  }
  await p.addInitScript(([s,key,prefs])=>{
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
   localStorage.setItem(key,JSON.stringify(prefs));
  },[s,PREFS_KEY,{...defaultPreferences(),language:'ko',visualEffects:true}]);
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await p.click('#beginPlaying');
  await p.waitForSelector('#fairyCollect [data-resting]');
  const partner=p.locator('.dust-room [data-fairy='+id+']');
  const pose=()=>partner.evaluate(svg=>svg.querySelector('[data-joint=armR]').getAttribute('transform'));
  const initial=await pose();
  await p.waitForFunction(()=>document.querySelector('#fairyCollect [data-greeting=wave]'));
  assert.equal(await partner.getAttribute('data-greeting'),'reply');
  assert.equal(await p.locator('[data-greeting=reply]').count(),1);
  await p.waitForTimeout(340);
  assert.equal(await pose(),initial);
  await p.waitForTimeout(1630);
  assert.notEqual(await pose(),initial);
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/reply-'+id+'.png'});
  await p.waitForTimeout(1500);
  assert.equal(await partner.getAttribute('data-gesture'),'wave');
  await p.waitForSelector('[data-greeting]',{state:'detached'});
  assert.equal(await pose(),initial);
  assert.deepEqual(errors,[]);
  console.log(id,'reply delay, movement, return PASS');
  await p.close();
 }));
}finally{await browser.close()}
