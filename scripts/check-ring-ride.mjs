import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
const url=process.argv[2]||'http://127.0.0.1:8379/',key='tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(width){
 const en=width>=430,reduce=width===430;
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko',reducedMotion:reduce?'reduce':'no-preference'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(22000);
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 const snap=async tag=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,width+'-'+tag+'.png')})};
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.tap('#beginPlaying');await p.waitForTimeout(550);
 await p.evaluate(({en,key})=>{
  const s=JSON.parse(localStorage.getItem(key));
  s.ownedFurniture=['rug'];s.furnitureLevels.rug=1;s.decorations=['rug'];s.dusts[0].xp=2;s.dusts[0].readStories=[0];
  localStorage.setItem(key,JSON.stringify(s));
  const pref='tiny-dust-settings-v1',v=JSON.parse(localStorage.getItem(pref));
  v.language=en?'en':'ko';localStorage.setItem(pref,JSON.stringify(v));
 },{en,key});
 await p.reload({waitUntil:'domcontentloaded'});
 const ride=p.locator('[data-ring-ride]');
 const rug=p.locator('.decor-rug');
 const saved=()=>p.evaluate(key=>{const s=JSON.parse(localStorage.getItem(key));return [s.roomPositions,s.gold,s.sparkles,s.dusts.map(d=>[d.uid,d.xp,d.stored]),s.decorations]},key);
 async function tapRing(){
  await rug.waitFor();
  await p.waitForTimeout(500);
  const b=await rug.boundingBox();
  await p.touchscreen.tap(b.x+b.width*.22,b.y+b.height*.53);
  await p.waitForSelector('#furnitureActions');
 }
 await rug.waitFor();
 const before=await saved();
 const lift=p.locator('.room-dust .dust-lift').first();
 const size=()=>lift.evaluate(el=>parseFloat(getComputedStyle(el).scale)||1);
 const normal=await size();
 async function checkTiming(){
  const times=await p.locator('.ring-rider').evaluate(host=>{
   const orbit=host.getAnimations().find(a=>a.effect.getKeyframes().some(f=>f.translate));
   const frames=orbit.effect.getKeyframes(),ms=orbit.effect.getTiming().duration;
   const start=frames[1].computedOffset,end=frames.at(-2).computedOffset;
   return [start,end-start,1-end].map(f=>Math.round(f*ms));
  });
  assert.deepEqual(times,[486,2700,486]);
 }
 if(width===390||width===1280){
  const bubble=p.locator('.room-dust.selected .life-bubble');
  assert.equal(await bubble.isVisible(),false,'no repeated greeting on reload');
  const focus=await p.evaluate(()=>document.activeElement?.id);
  await p.waitForSelector('.ring-rider');
  await checkTiming();
  await p.waitForTimeout(1150);
  const scale=(await size())/normal;
  assert.ok(scale>.44&&scale<.69);
  assert.equal(await p.evaluate(()=>document.activeElement?.id),focus);
  assert.equal(await bubble.isVisible(),false);
  await snap('auto');
  await p.waitForSelector('.ring-rider',{state:'detached'});
  assert.equal(await size(),normal);
  await bubble.waitFor({state:'visible',timeout:1000});
  assert.match(await bubble.innerText(),/포근해|cozy/i);
  await snap('line');
  await bubble.waitFor({state:'hidden',timeout:3500});
  await snap('rest');
  assert.deepEqual(await saved(),before);
 }else if(reduce){
  assert.equal(await p.waitForSelector('.ring-rider',{timeout:14500}).catch(e=>{if(e.name!=='TimeoutError')throw e;return null}),null);
 }
 await tapRing();
 await p.waitForTimeout(width===320?14500:350);
 assert.equal(await p.locator('.ring-rider').count(),0);
 await snap('dock');
 assert.match(await ride.innerText(),en?/Sola.*Ride the ring/:/솔라.*고리 타기/);
 await ride.tap();
 if(reduce){
  await p.waitForSelector('#toastMessage');
  assert.match(await p.innerText('#toastMessage'),/cozy/);
  assert.equal(await p.locator('.ring-rider').count(),0);
  assert.equal(await p.locator('.greeting-smile').count(),1);
  await snap('still');
 }else{
  await p.waitForSelector('.ring-rider');
  const x=()=>p.locator('.room-dust').evaluate(el=>el.getBoundingClientRect().left);
  await checkTiming();
  await p.waitForTimeout(1150);assert.ok(await size()<.8*normal);const first=await x();await snap('orbit');
  await p.waitForTimeout(1300);
  assert.ok(await x()-first>20,'one lap at '+width);
  await p.waitForSelector('.ring-rider',{state:'detached'});
  assert.deepEqual(await saved(),before);
  if(width===390||width===1280)assert.equal(await p.locator('.life-bubble:visible').count(),0,'no duplicate ring line');
  await tapRing();await ride.tap();
  await p.waitForSelector('.ring-rider');
  await p.tap('nav [data-page="storage"]');
  await p.waitForSelector('#storagePanel');
  await p.tap('nav [data-page="room"]');
  assert.equal(await p.locator('.ring-rider').count(),0);
 }
 await p.reload({waitUntil:'domcontentloaded'});
 await rug.waitFor();
 assert.deepEqual(await saved(),before);
 if(width===390){
  await p.tap('#togglePlacement');
  await p.waitForSelector('.placement-mode');
  await rug.tap();
  await p.waitForTimeout(500);
  assert.equal(await ride.count(),0);
  await p.tap('#togglePlacement');
  await p.waitForSelector('.care-mode');
  const body=await p.locator('.room-dust .dust-body').boundingBox();
  await p.touchscreen.tap(body.x+body.width/2,body.y+body.height/2);
  await p.waitForSelector('#dustPopup .care-dock');
  await p.evaluate(()=>{
   const k='tiny-dust-settings-v1',v=JSON.parse(localStorage.getItem(k));
   v.visualEffects=false;localStorage.setItem(k,JSON.stringify(v));
  });
  await p.reload({waitUntil:'domcontentloaded'});
  await tapRing();
  assert.equal(await ride.count(),0);
 }
 assert.deepEqual(errors,[]);
 console.log(width,'PASS');
 await p.close();
}
try{await Promise.all([320,390,430,1280].map(check));}finally{await browser.close()}
