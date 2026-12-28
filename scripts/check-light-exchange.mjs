import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8379/';
const browser=await chromium.launch({channel:'chrome'});
async function check(width){
 const reduced=width===430,errors=[];
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,reducedMotion:reduced?'reduce':'no-preference'});
 p.setDefaultTimeout(24000);
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.tap('#beginPlaying');await p.waitForTimeout(650);
 const save=()=>p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return [s.gold,s.sparkles,s.dusts,s.roomPositions]});
 const before=await save();
 await p.goto(url+'?dev=1',{waitUntil:'domcontentloaded'});
 await p.selectOption('#devSceneType','lightPlay');await p.tap('#devOpenScene');
 const snap=async id=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+width+'-'+id+'.png'})};
 await p.waitForTimeout(1000);await snap('before');
 if(reduced){
  await p.waitForTimeout(11500);
  assert.equal(await p.locator('.light-exchange').count(),0);
 }else{
  await p.waitForSelector('.light-exchange');
  assert.equal(await p.locator('.light-friend').count(),2);
  assert.equal(await p.locator('.light-exchange').evaluate(el=>getComputedStyle(el).pointerEvents),'none');
  await p.waitForTimeout(875);await snap('send');
  if(width===320){
   await p.locator('.light-friend').last().tap();
   assert.equal(await p.locator('.light-exchange,.light-friend').count(),0);
   await snap('tap');
  }else{
   await p.waitForSelector('.light-friend.greeting-smile');
   await p.waitForTimeout(950);await snap('back');
   await p.waitForSelector('.light-friend[data-dust="1"].greeting-smile');
   await p.waitForTimeout(340);await snap('smile');
   await p.waitForSelector('.light-exchange',{state:'detached'});
   assert.equal(await p.locator('.light-friend').count(),0);
  }
 }
 if(await p.locator('#modal .close').isVisible())await p.tap('#modal .close');
 await p.tap('#devHomeTools [data-dev-scenes]');await p.waitForTimeout(450);
 await p.locator('#practiceMode').evaluate(el=>el.click());
 await p.waitForFunction(()=>!sessionStorage.getItem('dustgame-practice-mode'));
 await p.waitForTimeout(850);
 assert.deepEqual(await save(),before);assert.deepEqual(errors,[]);
 console.log(width,'PASS');await p.close();
}
try{
 for(const r of await Promise.allSettled([320,390,430,1280].map(check)))if(r.status==='rejected'){console.error(r.reason);process.exitCode=1}
}finally{await browser.close()}
