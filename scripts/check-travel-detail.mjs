import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
import {journal} from '../web/star-trips.mjs';
const url=process.argv[2]||'http://127.0.0.1:8965/';
const browser=await chromium.launch({channel:'chrome'});
async function run(width,locale,level){
 const p=await browser.newPage({viewport:{width,height:780},locale,hasTouch:width<900,reducedMotion:'reduce'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(7000);
 const saveKey='tiny-dust-club-v1';
 await p.goto(url);
 await p.click('#beginPlaying');
 await p.waitForTimeout(650);
 const load=async s=>{
  await p.evaluate(([k,prefs,key,state])=>{
   localStorage.setItem(k,JSON.stringify(prefs));
   localStorage.setItem(key,JSON.stringify(state));
  },[PREFS_KEY,{...defaultPreferences(),language:locale,introSeen:true},saveKey,s]);
  await p.reload();await p.waitForTimeout(600);
  if(await p.locator('#beginPlaying').isVisible()){await p.click('#beginPlaying');await p.waitForTimeout(500);}
 };
 const snap=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+width+locale+'.png'})};
 const state=createState(Date.now());
 state.roomLevel=3;
 const j=journal(state);
 j.crafted[0]=j.placed[0]=j.blueprints[0]=true;
 j.counts[0]=1;j.stock[0]=4;
 {
  j.counts[1]=level===1?1:0;
  j.levels[0]=level;
  await load(state);
  await p.click('nav [data-page="storage"]');
  await p.click('#storage-tab-furniture');
  await p.click('#storagePanel [data-trip-story="0"]');
  const row=p.locator('#modal [data-travel-book="0"]');
  await row.waitFor();
  await p.waitForTimeout(350);
  assert.ok(await p.locator('#modalTitle').evaluate(el=>el.scrollWidth<=el.clientWidth));
  await snap('level'+level+'-');
  assert.ok(await p.locator('#modal .travel-guide').evaluate(el=>el.scrollWidth<=el.clientWidth&&el.innerText.includes('4')));
  assert.equal(await p.locator('#modal .trip-discoveries-guide').count(),level-1);
  if(level===1){
   assert.match(await row.innerText(),/3 \/ 7/);
   assert.ok(await p.locator('.travel-unlock [data-icon="lock"]').isVisible());
   await row.click();
   await p.waitForSelector('#modal [data-travel-entry]');
   assert.equal(await p.locator('#modal [data-travel-entry]').count(),3);
  }else{
   assert.ok(await p.locator('#modal [data-design]').isVisible());
   await p.click('.trip-discoveries-guide summary');
   await p.waitForSelector('.trip-discoveries-guide li');
  }
 }
 assert.deepEqual(errors,[]);
 await p.close();
 console.log(width,locale,level,'OK');
}
try{for(const w of [390,320,1280])await Promise.all(['ko','en'].flatMap(l=>[1,2].map(level=>run(w,l,level))))}finally{await browser.close()}
