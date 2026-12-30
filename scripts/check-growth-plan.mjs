// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale] of [[474,'ko'],[320,'ko'],[320,'en'],[1280,'en']]){
  const reduced=width===320;
  const page=await browser.newPage({hasTouch:width<500,viewport:{width,height:740},locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  const state=createState(Date.now());
  state.roomLevel=3;
  state.adventureCount=1;
  state.fairyOwned=true;
  state.dusts[0].xp=2;
  state.dusts[0].readStories=[0];
  state.roomGrowth.storyRead=[1,2,3];
  state.gold=50000;
  state.sparkles=0;
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  const click=s=>page.locator(s).first()[width<500?'tap':'click']();
  await click('#beginPlaying');
  await click('.navigation [data-page=shop]');
  if(!await page.locator('.shop-galaxy-disclosure[open]').count())await click('.shop-galaxy-line');
  await click('[data-quest-guide="progress"]:visible');
  const plan=page.locator('.galaxy-plan');
  await click('.galaxy-plan > summary');
  await plan.locator('.gl-stop').first().waitFor();
  if(process.env.SHOTS)await plan.screenshot({path:resolve(process.env.SHOTS,'plan-'+locale+width+'.png'),animations:'disabled'});
  const shown=await plan.innerText();
  console.log(width,await plan.evaluate(e=>[e.clientWidth,e.clientHeight]),shown);
  assert.match(shown,/Lv\.5–9/);
  assert.doesNotMatch(shown,/Lv\.1–9|Lv\.11|3,600/);
  if(locale==='en')assert.doesNotMatch(shown,/[가-힣]/);
  await click('[data-story-section="costs-1"] > summary');
  await plan.locator('[data-story-section=costs-1] tbody').waitFor();
  assert.equal(await plan.locator('tbody tr:visible').count(),5);
  assert.match(await plan.innerText(),/3,600/);
  await click('[data-story-section="galaxy-later"] > summary');
  await click('[data-story-section="room-10"] > summary');
  await click('[data-story-section="costs-10"] > summary');
  await plan.locator('[data-story-section=costs-10] tbody').waitFor();
  assert.equal(await plan.locator('tbody tr:visible').count(),15);
  assert.equal(await plan.evaluate(e=>e.scrollWidth-e.clientWidth),0);
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close()}
