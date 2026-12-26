// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState,mix,finishMix} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale] of [[375,'ko'],[320,'en'],[390,'ko'],[1280,'en']]){
  const reduced=width===320;
  const page=await browser.newPage({viewport:{width,height:740},deviceScaleFactor:width===375?3:1,locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  // Start with a matching pair and Moa.
  const now=Date.now()-3000,state=createState(now);
  mix(state,{},now,()=>0);
  finishMix(state,now+1500);
  state.fairyOwned=true;
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:width!==390},state]);

  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=async s=>page.locator(s).first().click();
  const progress=async expected=>{
   const track=page.locator('.nari-track');
   await track.waitFor();
   assert.ok((await track.innerText()).includes(expected));
   assert.equal(await track.evaluate(e=>e.scrollWidth-e.clientWidth),0);
  };
  await click('#beginPlaying');
  await click('#roomQuestGuide');
  await progress('2/4');
  await click('[data-next-goal]');
  await click('[data-confirm-merge]');
  await click('#readLater');
  await page.locator('#roomQuestGuide [data-mood=proud]').waitFor();
  const growth=page.locator('.dust-room [data-growth]');
  const enabled=!reduced&&width!==390;
  assert.equal(await growth.count(),enabled?3:0);
  if(enabled){
   const names=await growth.evaluateAll(arts=>arts.flatMap(el=>el.getAnimations({subtree:true}).map(a=>a.animationName)));
   assert.equal(await page.locator('#fairyCollect [data-moa-rig][data-gesture=surprise]').count(),1);
   for(const name of ['lumi-leap','nari-trace'])assert(names.includes(name),name);
  }
  assert.equal(await page.locator('[data-celebrating],[data-homecoming]').count(),0);
  const saved=await read();
  assert.equal(saved.dusts[0].xp,2);
  assert.deepEqual(saved.fairyVisits,state.fairyVisits);
  if(process.env.SHOTS&&width===375){
   for(const [name,ms] of [['moa',520],['lumi',420],['nari',480]]){
    await page.waitForTimeout(ms);
    await page.screenshot({path:resolve(process.env.SHOTS,name+'.png')});
   }
  }
  if(width===1280)await page.keyboard.press('Escape');
  await page.waitForFunction(()=>document.querySelectorAll('.dust-room [data-resting]').length===3,null,{timeout:width===1280?900:3500});
  assert.equal(await growth.count(),0);
  await page.reload();
  await click('#beginPlaying');
  await page.waitForTimeout(300);
  assert.equal(await growth.count(),0);
  assert.deepEqual(errors,[]);
  console.log(width,locale,enabled?'motion':'static','PASS');
  await page.close();
 }
}finally{await browser.close()}
