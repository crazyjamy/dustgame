// Start in isolated player profiles. Check real shop, familiar collection and DEV exit.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';

const base=process.argv[2]||'http://127.0.0.1:8793/';
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale,owned] of [[375,'ko',false],[375,'ko',true],[1280,'en',false]]){
  const p=await browser.newPage({viewport:{width,height:812},locale,isMobile:width<500,hasTouch:width<500});
  p.setDefaultTimeout(12000);
  const errors=[];p.on('pageerror',err=>errors.push(err.message));
  const s=createState(Date.now());
  s.roomLevel=30;s.fairyOwned=owned;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()-1000;
  if(owned)s.fairyVisits={fairy:{day:Math.floor(Date.now()/86400000),count:3}};
  await p.addInitScript(([state,key,prefs])=>{
   if(!localStorage.getItem('tiny-dust-club-v1')){
    localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
    localStorage.setItem(key,JSON.stringify(prefs));
   }
  },[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:true}]);
  await p.goto(base,{waitUntil:'domcontentloaded'});
  await p.click('#beginPlaying');
  const check=async selector=>{
   const art=p.locator(selector+' svg[data-moa-rig]');
   await art.waitFor();
   assert.equal(await art.locator('[data-joint="head"]').count(),1);
   assert.equal(await art.locator('.moa-crown').count(),0);
   assert(await art.locator('[data-joint="fairy-eyes"]').isVisible());
  };
  if(!owned){
   await p.click('.navigation [data-page=shop]');
   await check('.fairy-portrait');
   await p.locator('.fairy-portrait').hover();
   await p.waitForSelector('.fairy-portrait [data-mood=shy]');
   await check('.fairy-portrait');
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/shop-'+width+'.png'});
  }else{
   await check('#fairyCollect');
   const before=await p.locator('#gold').innerText();
   await p.click('#fairyCollect');
   await p.waitForSelector('#fairyCollect [data-familiar=gold][data-beaming]');
   await check('#fairyCollect');
   const gold=await p.locator('#gold').innerText();
   assert.notEqual(gold,before);
   await p.waitForSelector('#fairyCollect [data-gesture=joy]:not([data-familiar])');
   await p.waitForSelector('#fairyCollect [data-resting]');
   const url=new URL(base);url.searchParams.set('dev','1');
   await p.goto(url.href,{waitUntil:'domcontentloaded'});
   await p.selectOption('#devSceneType','moaGestures');await p.click('#devSceneForm button[type=submit]');
   await p.click('#devHomeTools [data-moa-play]');
   await p.waitForSelector('#fairyCollect [data-gesture]');
   await p.click('#devHomeTools [data-dev-scenes]');
   await Promise.all([p.waitForEvent('domcontentloaded'),p.locator('#practiceMode').uncheck()]);
   await p.waitForSelector('#practiceMode:not(:checked)',{state:'attached'});
   assert.equal(await p.locator('#gold').innerText(),gold);
   assert.equal(await p.locator('#devHomeTools [data-moa-play]').count(),0);
  }
  assert.deepEqual(errors,[]);
  console.log(width,locale,owned?'familiar + DEV exit':'shop','PASS');
  await p.close();
 }
}finally{await browser.close()}
