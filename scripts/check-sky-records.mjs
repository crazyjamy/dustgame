import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
import {creditReturn,activeStory,markChapterRead} from '../web/monthly-sky.mjs';
import {today,light,recordSeoulObservation,seoulSkyOptions} from '../web/constellation.mjs';
import {depart} from '../web/star-trips.mjs';

const url=process.argv[2]||'http://127.0.0.1:8965/';
const browser=await chromium.launch({channel:'chrome'});
async function check(width,locale){
 const p=await browser.newPage({viewport:{width,height:800},locale,hasTouch:width<900,reducedMotion:'reduce'});
 p.setDefaultTimeout(6500);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 const now=Date.now(),day=today(now),s=createState(now-60000);
 const story=activeStory(s,day);
 for(let i=0;i<5;i++){
  creditReturn(s,'솔라',day,s.dusts[0].id);
  markChapterRead(s,story,i,day);
 }
 const options=seoulSkyOptions(day);
 const target=options.find(o=>o.name===story.name)||options[0];
 assert.ok(recordSeoulObservation(s,{id:'sky-record',name:target.name,hour:target.hours[0],day},'솔라',day));
 for(let i=0;i<40;i++)light(s,'솔라',false,day);
 assert.ok(depart(s,s.dusts[0],1,'moon',()=>0,now-60000));
 await p.addInitScript(([key,prefs,state])=>{
  localStorage.setItem(key,JSON.stringify(prefs));
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
 },[PREFS_KEY,{...defaultPreferences(),language:locale},s]);
 const snap=async name=>{
  await p.waitForTimeout(300);
  if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+width+locale+'.png'});
 };
 try{
  await p.goto(url);
  await p.click('#beginPlaying');
  await p.click('#adventureDoor');
  await p.click('.trip-tab[data-trip-tab=sky]');
  assert.equal(await p.locator('.sky-day-summary > [data-sky-collection]:visible').count(),0);
  const progress=p.locator('.sky-feature [data-sky-detail]');
  await progress.waitFor();
  if(await p.locator('#toast.show #toastDismiss').isVisible())await p.click('#toastDismiss');
  await snap('reward');
  await p.click('.sky-browse > summary');
  const rec=p.locator('.sky-plan-recommended .sky-plan-row'),row=p.locator('#skySelectedRecords .chapter-list-row').first();
  await p.locator('#skyPlanner').evaluate(el=>el.scrollIntoView({block:'start',behavior:'instant'}));
  await snap('plan');
  const spacing=await p.locator('#skyRegionResults').evaluate(el=>{
   const buttons=[...el.querySelectorAll('.sky-plan-row,[data-sky-more]')];
   const rect=b=>b.getBoundingClientRect();
   return buttons.slice(1).map((b,i)=>Math.round(rect(b).top-rect(buttons[i]).bottom));
  });
  assert.deepEqual(spacing,[8,8,8,8,8,8]);
  const compare=p.locator('.sky-compare-toggle > summary');
  assert.ok(await compare.evaluate(el=>el.offsetHeight>=56));
  const gap=await rec.evaluate(e=>e.getBoundingClientRect().top-e.previousElementSibling.getBoundingClientRect().bottom);
  assert.equal(gap,8);
  for(const control of [rec,row]){
   const metrics=await control.evaluate(el=>{
    const css=getComputedStyle(el);
    return {radius:css.borderRadius,background:css.backgroundColor,font:css.fontSize,
     fits:el.scrollWidth<=el.clientWidth&&el.clientHeight>=44};
   });
   assert.deepEqual(metrics,{radius:'12px',background:'rgba(0, 0, 0, 0)',font:'14px',fits:true});
  }
  await row.scrollIntoViewIfNeeded();
  await snap('list');
  if(width>=900){
   for(const [item,name] of [[rec,'recommend'],[row,'record']]){
    await item.hover();
    await snap(name);
    assert.ok(await item.evaluate(el=>getComputedStyle(el).backgroundColor!=='rgba(0, 0, 0, 0)'&&getComputedStyle(el).borderRadius==='12px'));
   }
  }
  await progress.click();
  const link=p.locator('.modal-body > [data-sky-collection]');
  await link.waitFor();
  assert.ok(await link.evaluate(el=>getComputedStyle(el,'::after').content!=='none'&&el.clientHeight>=44));
  await link.click();
  await p.waitForSelector('#collectionPanel [data-note-name][open]');
  await p.click('[data-missing=seoul] > summary');
  const missing=p.locator('[data-missing=seoul] [data-missing-sky]').first();
  await missing.scrollIntoViewIfNeeded();
  await snap('missing');
  await missing.click();
  await p.waitForSelector('.sky-story-detail .sky-plan-detail');
  assert.deepEqual(errors,[]);
  console.log(width,locale,'OK');
 }finally{await p.close()}
}
try{await Promise.all([check(390,'ko'),check(320,'en'),check(1280,'ko')])}finally{await browser.close()}
