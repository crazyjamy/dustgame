// Run against the built preview (or a local web server). Each case gets a fresh browser profile.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {moaActions} from '../web/moa-gestures.mjs';
const base=process.argv[2]||'http://127.0.0.1:8791/';
const browser=await chromium.launch({channel:'chrome'});
const shots=process.env.SHOTS;
try{
 await Promise.all([[375,'ko'],[1280,'en'],[320,'ko']].map(async([width,locale])=>{
  const reduced=width===320;
  const page=await browser.newPage({viewport:{width,height:width===320?640:812},locale,hasTouch:width<500,isMobile:width<500,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('requestfailed',r=>{if(r.resourceType()==='stylesheet')errors.push(r.url())});
  page.on('pageerror',e=>errors.push(e.message));
  const url=new URL(base);url.searchParams.set('dev','1');
  await page.goto(url.href,{waitUntil:'domcontentloaded'});
  await page.selectOption('#devSceneType','moaGestures');
  await page.click('#devSceneForm button[type=submit]');
  const art=page.locator('#fairyCollect > svg');
  await art.waitFor();
  await page.waitForFunction(()=>document.querySelector('#fairyCollect > svg').getBoundingClientRect().width=== (innerWidth>=1000?72:52));
  const box=await art.boundingBox();
  const saved=()=>page.evaluate(()=>localStorage.getItem('tiny-dust-club-v1'));
  const before=await saved();
  const read=()=>art.evaluate(svg=>{
   const el=n=>svg.querySelector('[data-joint="'+n+'"]');
   const arm=el('armL'),head=el('head');
   return {action:svg.dataset.gesture,pose:arm.getAttribute('transform')+el('armR').getAttribute('transform'),
    tail:el('moa-tail').firstElementChild.getAttribute('d'),
    valid:arm.getBoundingClientRect().width>0&&head.getBoundingClientRect().height>0&&!/NaN|Infinity/.test(svg.outerHTML)};
  });
  const poses=new Set();
  for(const [i,action] of moaActions.entries()){
   await page.selectOption('#devHomeTools [data-moa-choice]',action);
   await page.click('#devHomeTools [data-moa-play]');
   await page.waitForTimeout(340);
   const a=await read();assert.equal(a.action,action);assert(a.valid);
   await page.waitForTimeout([800,600,1060,660,1540,1140,810,1130][i]);
   const b=await read();assert.equal(b.action,action);assert(b.valid);
   assert.equal(a.tail===b.tail,reduced);
   poses.add(b.pose);
   if(shots&&width===375){
    await page.screenshot({path:shots+'/'+action+'.png'});
   }
   // Rebuild the room mid-action. The very first replacement must have the
   // current pose, even before the periodic room tick runs.
   if([0,1,4].includes(i)){
    const first=await page.evaluate(()=>{
     document.querySelector('button[data-page=room]').click();
     const svg=document.querySelector('#fairyCollect > svg');
     return [svg.dataset.gesture,svg.hasAttribute('data-moa-rig'),svg.querySelectorAll('[data-joint="head"]').length,!!svg.querySelector('.moa-crown')];
    });
    assert.deepEqual(first,[action,true,1,false]);
   }
   if(i===0){
    await page.waitForTimeout(1740);
    assert.equal((await read()).action,action);
    await page.waitForFunction(()=>!document.querySelector('#fairyCollect [data-gesture]'));
   }
  }
  assert.equal(poses.size,8);
  assert.equal(await saved(),before);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  assert.deepEqual(await art.boundingBox(),box);
  assert.deepEqual(errors,[]);
  console.log(width,locale,reduced?'static':'animated',box.width,'8 poses PASS');
  await page.close();
 }));
}finally{await browser.close()}
