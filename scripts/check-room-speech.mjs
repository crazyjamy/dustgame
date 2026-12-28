import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8735/';
const browser=await chromium.launch({channel:'chrome'});
try{
 await Promise.all([320,390,1280].map(async width=>{
  const page=await browser.newPage({viewport:{width,height:width===320?568:844},hasTouch:true,isMobile:width<1000,reducedMotion:width===320?'reduce':'no-preference'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(7000);
  await page.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
  const snap=async phase=>{if(process.env.CAPTURE_DIR)await page.screenshot({path:process.env.CAPTURE_DIR+'/'+width+'-'+phase+'.png'})};
  await page.goto(url);
  await page.tap('#beginPlaying');
  const bubble=page.locator('.room-dust.selected .life-bubble'),star=page.locator('.room-dust.selected');
  const words=page.locator('.touch-words'),hint=page.locator('.touch-invite');
  await bubble.waitFor();
  const hello=await bubble.innerText();
  await snap('entry');
  await page.waitForTimeout(2200);assert(await bubble.isVisible());
  await bubble.waitFor({state:'hidden',timeout:1600});
  await page.waitForTimeout(2300);
  assert(!(await bubble.isVisible()));await snap('quiet');
  const tap=async()=>{const r=await star.boundingBox();await page.touchscreen.tap(r.x+r.width/2,r.y+r.height/2)};
  await tap();await words.waitFor();
  assert.notEqual(await words.innerText(),hello);await page.waitForTimeout(450);await snap('select');
  await hint.waitFor();
  assert(await words.isVisible());
  const a=await words.boundingBox(),b=await hint.boundingBox();
  assert(a.y+a.height<=b.y);
  await snap('invite');
  await words.waitFor({state:'hidden',timeout:3000});assert(await hint.isVisible());
  await hint.tap();await words.waitFor();await snap('reply');
  await page.waitForSelector('[data-touch-phase]',{state:'detached'});
  await page.keyboard.press('Escape');await page.waitForTimeout(550);
  await tap();await hint.waitFor();
  assert.equal(await words.count(),0);
  await page.reload();await star.waitFor();await page.waitForTimeout(450);
  assert(!(await bubble.isVisible()));
  assert.deepEqual(errors,[]);
  console.log(width,'PASS');await page.close()
 }))
}finally{await browser.close()}
