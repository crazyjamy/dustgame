import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {seoulSkyOptions,distantSkyOptions} from '../web/constellation.mjs';
import {editions} from '../web/monthly-sky.mjs';
const url=process.argv[2]||'http://127.0.0.1:8965/';
const browser=await chromium.launch({channel:'chrome'});
async function check(width,locale){
 const p=await browser.newPage({viewport:{width,height:width===320?640:844},locale,isMobile:width<1000,hasTouch:width<1000,reducedMotion:'reduce'});
 const errors=[];
 p.setDefaultTimeout(10000);
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');await p.waitForTimeout(650);
 await p.evaluate(locale=>{
  const k='tiny-dust-settings-v1',prefs=JSON.parse(localStorage.getItem(k));
  prefs.language=locale;localStorage.setItem(k,JSON.stringify(prefs));
 },locale);
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(650);
 const snap=async id=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+width+locale+id+'.png'})};
 try{
  await p.click('#adventureDoor');
  await p.click('#modal [data-trip-tab="sky"]');
  const planner=p.locator('#skyPlanner'),summary=p.locator('.sky-browse > summary');
  const top=async()=>{await planner.evaluate(e=>e.scrollIntoView({block:'start',behavior:'instant'}));await p.waitForTimeout(350)};
  assert.equal(await planner.isVisible(),false);await snap('closed');
  const arrow=()=>summary.locator('[data-icon="next"]').evaluate(e=>[e.getBoundingClientRect().width,getComputedStyle(e).transform]);
  const closed=await arrow();await summary.click();
  const setGoal=planner.locator('[data-first-sky]:not([data-first-sky=""])');
  if(await setGoal.count()){
   await setGoal.click();
   await planner.locator('[data-first-sky=""]').click();
   await setGoal.waitFor();
  }
  await top();await snap('open');
  const opened=await arrow();
  assert.equal(closed[0],20);assert.notEqual(closed[1],opened[1]);
  const row=planner.locator('.sky-plan-rows .sky-plan-row').first();
  assert.match(await row.getAttribute('aria-label'),/Stories|이야기/);
  assert.equal(await row.locator('[data-icon="story"]').count(),1);
  assert.equal((await row.locator('[data-icon="next"]').boundingBox()).width,20);
  assert.ok(await planner.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
  const regions=planner.locator('.selection-filters.sky-regions');
  const distant=regions.locator('[data-sky-region=distant]');
  assert.equal(await distant.getAttribute('aria-controls'),'skyRegionResults');
  assert.ok(await regions.evaluate(el=>el.scrollWidth<=el.clientWidth));
  if(width>=1000){
   for(const [control,name] of [[distant,'filter'],[row,'row']]){
    const before=await control.evaluate(el=>getComputedStyle(el).backgroundColor);
    await control.hover();
    await p.waitForTimeout(350);
    const style=await control.evaluate(el=>[getComputedStyle(el).backgroundColor,getComputedStyle(el).borderRadius]);
    console.log(name,before,style);
    assert.notEqual(style[0],before);
    assert.ok(parseFloat(style[1])>0);
    await snap(name);
   }
  }
  const checkDate=async()=>{
   const day=await p.inputValue('#skyDate');
   const region=await planner.locator('[data-sky-region][aria-pressed=true]').getAttribute('data-sky-region');
   const expected=new Set((region==='seoul'?seoulSkyOptions:distantSkyOptions)(day).map(x=>x.name));
   const shown=await planner.locator('.sky-plan-row').evaluateAll(rows=>rows.map(el=>el.dataset.skyPlan));
   assert.ok(shown.length>0&&shown.every(id=>expected.has(editions.find(x=>x.id===id).name)));
   assert.equal(new Set(shown).size,shown.length);
  };
  await distant.press('Enter');
  await planner.locator('[data-region=distant]').waitFor();await checkDate();
  assert.ok(await distant.evaluate(el=>el===document.activeElement&&el.getAttribute('aria-pressed')==='true'));
  await regions.locator('[data-sky-region=seoul]').press('Space');
  const more=planner.locator('[data-sky-more="seoul"]');
  await more.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  const shown=async()=>assert.equal(Number((await more.innerText()).match(/(\d+)\//)[1]),await planner.locator('.sky-plan-row').count());
  await shown();
  await more.click();
  await planner.locator('[data-region="seoul"] .sky-plan-row').nth(9).waitFor();
  assert.equal(await planner.locator('[data-region="seoul"] .sky-plan-row').count(),10);
  await shown();
  assert.ok(await p.locator('.sky-plan-rows button:focus').count());
  assert.equal(await p.locator('#skyPlanFilter,#skyPlanWeekend,.sky-plan-row time').count(),0);
  await checkDate();
  await p.locator('.sky-five-days button').last().click();
  await checkDate();
  await top();await snap('date');
  await p.click('.sky-today-button');await checkDate();
  await row.click();await p.waitForSelector('.sky-story-detail');
  assert.equal((await p.locator('#modal [data-story-back] [data-icon="previous"]').first().boundingBox()).width,20);
  await p.click('#modal [data-story-back]');await planner.waitFor();
  assert.deepEqual(errors,[]);console.log('PASS',width,locale);
 }catch(e){await snap('fail');console.log(width,errors,(await p.locator('body').innerText()).slice(-190));throw e}
 finally{await p.close()}
}
try{
 await Promise.all([check(390,'ko'),check(320,'en')]);
 await Promise.all([check(320,'ko'),check(1280,'en')]);
}finally{await browser.close()}
