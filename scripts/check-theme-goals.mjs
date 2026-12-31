import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createTempoState} from '../web/dust-engine.mjs';
import {THEMES} from '../web/collection-book.mjs';
import {DUSTS} from '../web/dust-data.mjs';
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
 s.collectionBook.discovered=THEMES.find(t=>t.id==='moon').members.slice(0,-1);
 await p.addInitScript(([key,s,pref,settings])=>{
  if(localStorage.getItem(key))return;
  if(key.startsWith('playground:'))localStorage.setItem(key+':fresh-start-20261231','done');
  localStorage.setItem(key,JSON.stringify(s));
  localStorage.setItem(pref,JSON.stringify(settings));
 },[key,s,prefix+PREFS_KEY,{...defaultPreferences(),language}]);
 const shot=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'-'+name+'.png'})};
 const open=async()=>{
  await p.tap('.navigation [data-page="collection"]');await p.tap('#collection-tab-themes');
  await p.waitForSelector('#theme-card-moon');await p.waitForTimeout(450);
 };
 try{
  await p.goto(url);await p.tap('#beginPlaying');await p.waitForTimeout(650);await open();
  const ids=()=>p.locator('.theme-grid [id^="theme-card-"]').evaluateAll(cards=>cards.map(c=>c.id));
  assert.deepEqual(await ids(),['theme-card-moon','theme-card-neighbors','theme-card-forest']);
  assert.match(await p.innerText('#theme-card-moon .theme-progress'),language==='ko'?/한 종류 남음/:/One left/);
  await shot('closest');
  const card=p.locator('#theme-card-forest');
  const top=()=>card.evaluate(el=>el.getBoundingClientRect().top);
  const member=card.locator('[data-detail="soot"]');
  assert.ok((await member.innerText()).includes('#'+DUSTS.find(d=>d.id==='soot').dexNo));
  await card.locator('[data-collect-target="soot"]').evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
  for(const [action,next] of [['collect-target','recipe'],['clear-target','collect-target'],['collect-target','recipe']]){
   const before=await top();
   await card.locator('[data-'+action+'="soot"]').tap();
   await card.locator('[data-'+next+'="soot"]').waitFor();
   await p.waitForTimeout(380);
   assert.ok(Math.abs(before-await top())<=1,'card moved '+(await top()-before));
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  }
  await shot('goal');
  await p.reload();await p.waitForSelector('.room-playfield');await open();
  await card.locator('[data-recipe="soot"]').waitFor();
  assert.equal(await p.evaluate(k=>JSON.parse(localStorage.getItem(k)).collectionBook.target,key),'soot');
  await member.tap();
  await p.waitForSelector('#modal [data-recipe="soot"]');
  assert.deepEqual(errors,[]);console.log(width,language,'OK');
 }catch(err){await shot('fail');throw err}finally{await p.close()}
}
try{await Promise.all([check(390,'ko'),check(320,'en'),check(1280,'ko')])}finally{await browser.close()}
