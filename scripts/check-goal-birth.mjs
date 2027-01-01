import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createTempoState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

const url=process.argv[2]||'http://127.0.0.1:8196/';
const prefix=url.includes('/playground/')?'playground:':'', key=prefix+'tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(width,language){
 const p=await browser.newPage({locale:language,viewport:{width,height:width===320?568:844},hasTouch:true});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(9500);
 const s=createTempoState();
 await p.clock.install();
 s.materials.essence.leaf=1;
 s.sparkles=width===1280?1:20;
 await p.addInitScript(([key,s,pref,settings])=>{
  if(localStorage.getItem(key))return;
  if(key.startsWith('playground:'))localStorage.setItem(key+':fresh-start-20261231','done');
  localStorage.setItem(key,JSON.stringify(s));
  localStorage.setItem(pref,JSON.stringify(settings));
 },[key,s,prefix+PREFS_KEY,{...defaultPreferences(),language}]);
 const shot=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'-'+name+'.png'})};
 const saved=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const capture=async name=>{
  await p.waitForTimeout(400);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  await shot(name);
 };
 try{
  await p.goto(url);await p.tap('#beginPlaying');await p.waitForTimeout(700);
  await p.tap('.navigation [data-page="collection"]');
  await p.tap('#dustFilterResults [data-detail="soot"]');
  await p.tap('#modal [data-collect-target="soot"]');
  await p.waitForSelector('.goal-materials');
  assert.match(await p.innerText('#modalTitle'),/#02/);
  assert.match(await p.innerText('.goal-materials'),/12/);
  await capture('details');
  await p.tap('#modal [data-recipe="soot"]');
  await p.waitForSelector('#mixGoal');
  assert.match(await p.innerText('#mixGoal'),/#02/);
  assert.match(await p.innerText('#mixStatus'),/#02/);
  assert.equal((await saved()).sparkles,s.sparkles);
  assert.match(await p.innerText('#mixStatus'),/×4/);
  await capture('mix');
  if(width===1280){
   await p.tap('.mix-action [data-guide-pet]');
   await p.waitForSelector('.pet-portrait');
   assert.equal((await saved()).sparkles,1);
  }else{
   await p.tap('.mix-action [data-bundle]');
   await p.waitForSelector('#placeMix:enabled');
   assert.equal((await saved()).sparkles,8);
   await p.tap('#placeMix');
   await p.waitForSelector('#modal.hidden',{state:'attached'});
   assert.match(await p.getAttribute('#glowTrigger','aria-label'),/#02/);
   await capture('glow');
   await p.tap('#glowTrigger');
   await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).pending,key);
   const pending=(await saved()).pending;
   assert.equal(pending.id,'soot');
   await p.clock.fastForward(pending.end-pending.start+500);
   await p.waitForSelector('[data-visit-clue="pink"]');
   await p.waitForTimeout(1500);
   await capture('reached');
   assert.match(await p.innerText('.discovery-label'),/목표 달성|Goal reached/);
   await p.tap('[data-visit-clue="pink"]');
   await p.waitForSelector('#modal [data-collect-target="pink"]');
   await p.reload();await p.waitForSelector('.room-playfield');
   const after=await saved();
   assert.equal(after.collectionBook.target,'soot');
   assert.equal(after.dusts.filter(d=>d.id==='soot').length,1);
   assert.equal(after.materials.essence.leaf,0);
   assert.equal(after.sparkles,8);
  }
  assert.deepEqual(errors,[]);console.log(width,language,'OK');
 }catch(e){console.log(width,errors);await shot('fail');throw e}finally{await p.close()}
}
try{await Promise.all([check(390,'ko'),check(320,'en'),check(1280,'ko')])}finally{await browser.close()}
