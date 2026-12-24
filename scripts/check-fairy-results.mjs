import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState,mix} from '../web/dust-engine.mjs';
import {depart} from '../web/star-trips.mjs';
import {smallWish} from '../web/dust-life.mjs';
import {moveRoomItem} from '../web/room-layout.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';

const browser=await chromium.launch({channel:'chrome'});
async function check(kind,reduced=false){
 const width=reduced?320:375;
 const page=await browser.newPage({viewport:{width,height:812},locale:'ko',reducedMotion:reduced?'reduce':'no-preference'});
 page.setDefaultTimeout(7000);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now()),star=s.dusts[0];
 s.fairyOwned=true;s.roomLevel=30;star.xp=4;star.goldAt=Date.now()+90000;
 if(kind==='wish'){
  for(let uid=1;uid<=3;uid++){
   star.uid=uid;
   if(smallWish(s,star).kind===1)break;
  }
  s.nextUid=star.uid+1;s.selectedUid=star.uid;
  assert(moveRoomItem(s,'dust',star.uid,68,22).ok);
  assert(smallWish(s,star).ready);
 }else if(kind==='trip'){
  s.dusts.push({...star,uid:2});s.nextUid=3;
  assert(depart(s,s.dusts[1],1,'moon',()=>0,Date.now()-3600000,0));
  assert.equal(s.starTrips.trip.q,0);
 }else{
  assert(mix(s,{},Date.now(),()=>kind==='repeat'?0:.75).ok);
  assert.equal(s.pending.id===star.id,kind==='repeat');

 }
 await page.addInitScript(([s,key,prefs])=>{
  if(s.pending)s.pending.end=Date.now()+2200;
  if(!localStorage.getItem('tiny-dust-club-v1')){
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
   localStorage.setItem(key,JSON.stringify(prefs));
  }
 },[s,PREFS_KEY,{...defaultPreferences(),language:'ko'}]);
 if(!process.argv[2])await page.route('**/*',r=>{
  const u=new URL(r.request().url());
  return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort();
 });
 await page.goto(process.argv[2]||'http://localhost/index.html');
 await page.click('#beginPlaying');
 const close=()=>page.click('#modal .modal-heading .close');
 const shot=async name=>{
  if(process.env.SHOTS&&!reduced)await page.screenshot({path:process.env.SHOTS+'/'+name+'.png'});
 };
 const mood=(id,m)=>page.locator('.dust-room [data-fairy='+id+'][data-mood='+m+']').waitFor();
 if(kind==='wish'){
  await page.click('#roomQuestGuide');
  if(!await page.locator('[data-claim-wish]').first().isVisible())await page.click('[data-story-section=guide-rewards] summary');
  await page.click('[data-claim-wish]');
  await page.waitForFunction(()=>Object.keys(JSON.parse(localStorage.getItem('tiny-dust-club-v1')).life.requests).length>0);
  await close();
  await mood('nari','shy');
  await page.locator('[data-celebrating] .fairy-expression').waitFor();
  await shot('wish');
 }else if(kind==='trip'){
  await page.click('#adventureDoor');await page.click('[data-trip-collect]');
  await page.locator('.trip-return').waitFor();
  await close();
  await mood('keeper','eager');
  assert.equal(await page.locator('[data-homecoming]').count(),1);
  await shot('trip');
 }else{
  if(kind==='failed')await page.evaluate(()=>{
   const write=Storage.prototype.setItem;
   Storage.prototype.setItem=function(key,value){
    if(key==='tiny-dust-club-v1'&&JSON.parse(value).dusts.length>1){
     window.saveFailed=true;
     throw new DOMException('Test','QuotaExceededError');
    }
    return write.call(this,key,value);
   };
  });
  await page.waitForSelector('#welcome');
  if(kind==='failed')assert(await page.evaluate(()=>window.saveFailed));
  await close();
  if(kind==='repeat'||kind==='failed'){
   await page.waitForTimeout(600);
   assert.equal(await page.locator('.dust-room [data-resting]').count(),3);
  }else{
   await mood('keeper','surprise');await mood('fairy','eager');await mood('nari','shy');
   await shot('discovery');
   await page.waitForTimeout(1450);
   await mood('keeper',reduced?'surprise':'eager');
   await shot('settled');
  }
 }
 await page.waitForFunction(()=>document.querySelectorAll('.dust-room [data-resting]').length===3);
 assert.deepEqual(errors,[]);
 console.log(kind,width,'PASS');
 await page.close();
}
try{
 for(const kind of ['discovery','trip','wish','repeat','failed']){
  await Promise.all([check(kind),check(kind,true)]);
 }
}finally{await browser.close()}
