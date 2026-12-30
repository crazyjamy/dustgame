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
  const page=await browser.newPage({viewport:{width,height:740},locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  // Seed just the matching pair. All unlocks and claims go through game controls.
  const now=Date.now()-3000,state=createState(now);
  mix(state,{},now,()=>0);
  finishMix(state,now+1500);
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);
  await page.clock.install();
  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=async s=>page.locator(s).first().click();
  const shot=async name=>{
   if(process.env.SHOTS&&width===375){
    if(name!=='received')await page.waitForTimeout(650);
    await page.screenshot({path:resolve(process.env.SHOTS,name+'.png')});
   }
  };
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
  await click('[data-commit-merge]');
  if(width===375||width===320){
   await page.waitForSelector('#skyMerge [data-chapter]');
   await page.reload();
   await page.waitForTimeout(650);
   if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
   await click('#roomQuestGuide');
   await progress('3/4');
   const track=page.locator('.nari-track');
   assert.equal(await track.locator('.journey-history:not([open]) li.is-done').count(),3);
   await shot('first-read');
   await click('.nari-track [data-next-goal]');
  }else await click('#skyMerge [data-chapter]');
  await click('[data-quest-guide=today]');
  await progress('4/4');
  await page.mouse.move(1,1);
  await page.waitForTimeout(350);
  await shot('ring');
  const ring=page.locator('[data-claim-furniture=rug]');
  assert.equal(await ring.count(),1);
  assert.match(await ring.evaluate(b=>getComputedStyle(b).backgroundImage),/linear-gradient/);
  if(width===390){
   // Block one save and ensure retrying is safe.
   await page.evaluate(()=>{
    const write=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
     if(k==='tiny-dust-club-v1'&&JSON.parse(v).ownedFurniture.includes('rug')){
      Storage.prototype.setItem=write;
      throw new Error('Simulated write failure');
     }
     return write.call(this,k,v);
    };
   });
   await ring.click();
   await page.waitForTimeout(400);
   assert.deepEqual((await read()).ownedFurniture,[]);
   assert.equal(await page.locator('.quest-receipt').count(),0);
  }
  await ring.evaluate(b=>{b.click();b.click()});
  const receipt=page.locator('.quest-receipt');
  await receipt.waitFor();
  assert.match(await receipt.innerText(),/행성 고리|Planet Ring/);
  if(reduced)assert.equal(await receipt.locator('.quest-medal i').count(),0);
  await page.waitForTimeout(400);
  await shot('received');
  await receipt.click();
  await click('[data-quest-guide=today]');
  await progress('0/3');
  await click('[data-open-adventure]');
  await click('[data-trip-start]');
  await click('#modal .close');
  await click('#roomQuestGuide');
  await progress('1/3');
  await page.clock.fastForward(23000);
  await page.locator('[data-return-time]').waitFor({state:'detached'});
  await progress('2/3');
  await shot('return');
  const before=await read();
  await click('[data-open-adventure]');
  await click('[data-trip-collect]');
  await receipt.waitFor();
  const result=await read();
  assert.ok(result.gold>before.gold);
  await page.reload();
  await page.waitForSelector('#beginPlaying',{state:'attached'});
  const saved=await read();
  assert.equal(saved.adventureCount,1);
  assert.equal(saved.gold,result.gold);
  assert.deepEqual(saved.ownedFurniture,['rug']);
  assert.deepEqual(saved.dusts[0].readStories,[0]);
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale,saved.gold);
  await page.close();
 }
}finally{await browser.close()}
