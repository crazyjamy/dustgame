// Verify saved pet and gift interactions on isolated profiles.
import {journal} from '../web/star-trips.mjs';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';

const base=process.argv[2]||'http://127.0.0.1:8797/';
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale] of [[375,'ko'],[1280,'en']]){
  const p=await browser.newPage({viewport:{width,height:812},locale,isMobile:width<500,hasTouch:width<500});
  p.setDefaultTimeout(12000);
  const errors=[];p.on('pageerror',err=>errors.push(err.message));
  const s=createState(Date.now());
  s.roomLevel=30;s.fairyOwned=true;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()+90000;
  journal(s).stock=[6,6,6];
  await p.addInitScript(([state,key,prefs])=>{
   if(!localStorage.getItem('tiny-dust-club-v1')){
    localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
    localStorage.setItem(key,JSON.stringify(prefs));
   }
  },[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:true}]);
  await p.goto(base,{waitUntil:'domcontentloaded'});
  await p.click('#beginPlaying');
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  for(const action of ['joy','proud']){
   await p.waitForTimeout(600);
   if(!await p.locator('.dock-labeled[data-detail]').isVisible())await p.locator('[data-room-item=dust]').evaluate(el=>el.click());
   await p.click('.dock-labeled[data-detail]');
   if(action==='joy'){
    const before=(await saved()).sparkles;
    const box=await p.locator('.pet-portrait').boundingBox();
    const x=box.x+box.width/2,y=box.y+box.height/2;
    await p.mouse.move(x-18,y);
    await p.mouse.down();
    for(const dx of [18,-18,18])await p.mouse.move(x+dx,y,{steps:5});
    await p.mouse.up();
    await p.waitForFunction(n=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).sparkles>n,before);
   }else{
    await p.click('[data-star-gift]');
    await p.locator('.gift-choice').first().click();
    const first=p.locator('.gift-choice input[type=radio]').first();
    assert.ok(await first.isChecked());
    await first.press('ArrowDown');
    assert.ok(await p.locator('.gift-choice input[type=radio]').nth(1).isChecked());
    await p.keyboard.press('ArrowUp');
    assert.ok(await first.isChecked());
    if(process.env.SHOTS)await p.waitForTimeout(300);
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/gift'+width+locale+'.png'});
    await p.click('#giftConfirm');
    await p.waitForSelector('.pet-portrait');
    assert.equal((await saved()).starTrips.stock[0],5);
   }
   await p.click('#modal .modal-heading .close');
   const pose='svg[data-fairy][data-gesture='+action+']';
   await p.waitForSelector(pose);
   assert.equal(await p.locator(pose).count(),1);
   const id=await p.locator(pose).getAttribute('data-fairy');
   assert(await p.locator(pose).evaluate(svg=>{
    const r=svg.getBoundingClientRect();
    return svg.closest('button').contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2));
   }));
   assert.equal((await saved()).fairyVisits,undefined);
   if(process.env.SHOTS){
    await p.waitForTimeout(1050);
    await p.screenshot({path:process.env.SHOTS+'/care-'+action+'-'+width+'.png'});
   }
   await p.waitForSelector(pose,{state:'detached'});
   console.log('PASS',width,locale,id,action);
  }
  assert.deepEqual(errors,[]);
  await p.close();
 }
}finally{await browser.close()}
