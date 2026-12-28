// T-22: choose who goes before a Seoul or distant trip. Run against a local build or the preview URL.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8322/',KEY='tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(width,kind,mode='many'){
 const en=width===320||width===430,name=[width,kind,mode].join('-'),errors=[];
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko'});
 p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 const read=()=>p.evaluate(KEY=>JSON.parse(localStorage.getItem(KEY)),KEY);
 const fits=()=>p.evaluate(()=>{const b=document.querySelector('#modal .modal-body');return b.scrollWidth<=b.clientWidth&&[...b.querySelectorAll('.trip-star-choice *,.trip-star-list *')].every(e=>e.closest('svg,.record-art')||e.getBoundingClientRect().right<=innerWidth)});
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(600);
 await p.evaluate(({KEY,en,mode})=>{
  const s=JSON.parse(localStorage.getItem(KEY));s.roomLevel=30;s.dusts[0].xp=10;
  if(mode!=='one')[['pink',10],['soot',1,en?'Longnickname':'아주긴별명이에요'],['linen',10],['petal',4],['linen',10,'',true]].forEach(([id,xp,nickname='',stored=false],i)=>s.dusts.push({uid:i+2,id,nickname,xp,stored,readStories:[]}));
  s.nextUid=7;localStorage.setItem(KEY,JSON.stringify(s));
  const k='tiny-dust-settings-v1',v=JSON.parse(localStorage.getItem(k));v.language=en?'en':'ko';localStorage.setItem(k,JSON.stringify(v));
 },{KEY,en,mode});
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('.room-dust');await p.waitForTimeout(600);
 const card=mode==='card';
 // The open notebook reaches the same screens that the night sky and the Explore tab do.
 await p.evaluate(tab=>{const b=document.createElement('button');b.dataset.tripTab=tab;document.querySelector('#main').append(b);b.click();b.remove();},card?'trip':'sky');
 await p.waitForSelector('#modal .trip-book');await p.waitForTimeout(400);
 const send=`#modal [data-${kind}-start]`;
 if(!card){
  const ids=await p.evaluate(()=>[...new Set([...document.querySelectorAll('#modal [data-sky-plan]')].map(x=>x.dataset.skyPlan))]);
  let found=false;
  for(const id of ids){
   await p.evaluate(id=>document.querySelector(`#modal [data-sky-plan="${id}"]`).click(),id);await p.waitForSelector('.sky-story-detail');
   if(await p.locator(send).count()){found=true;break;}
   await p.locator('#modal [data-story-back]').first().click();await p.waitForSelector('#modal .trip-book');
  }
  assert.ok(found,name+' has a sky to visit today');
 }
 const row=p.locator('#modal .trip-star-choice');
 assert.equal(await row.count(),1);assert.match(await row.innerText(),en?/Sola/:/솔라/);
 assert.match(await row.innerText(),kind==='seoul'?/20\u2060–\u206090/:/90\u2060–\u2060135/);assert.ok(await fits(),name+' row fits');
 let uid=1;
 if(mode==='one')assert.equal(await p.locator('[data-trip-who]').count(),0);
 else{
  assert.ok(await p.locator('[data-trip-who]').evaluate(b=>b.offsetHeight>=44));
  // Back without choosing changes nothing.
  await p.locator('[data-trip-who]').click();await p.waitForSelector('.trip-star-list');
  assert.deepEqual(await p.locator('[data-trip-who-pick]').evaluateAll(b=>b.map(x=>+x.dataset.tripWhoPick)),[1,4,2,5,3]);
  assert.ok(await fits(),name+' list fits');
  if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+name+'-list.png'});
  await p.locator('#modal [data-story-back]').first().click();await row.waitFor();
  assert.equal((await read()).selectedUid,1);
  uid=kind==='seoul'?3:4;
  await p.locator('[data-trip-who]').click();await p.locator(`[data-trip-who-pick="${uid}"]`).click();await row.waitFor();
  assert.match(await row.innerText(),uid===3?/Longnickname|아주긴별명이에요/:/Titan|타이탄/);
  assert.equal(await p.evaluate(()=>document.activeElement.hasAttribute('data-trip-who')),true);
  assert.ok(await fits(),name+' changed row fits');
 }
 await p.waitForTimeout(400);if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+name+'.png'});
 await p.locator(send).first().click();await p.waitForSelector('#modal .trip-heading');
 const s=await read(),t=s.starTrips.trip;
 assert.equal(t.uid,uid,name+' sends the shown star');assert.equal(!!t.seoulObservation,kind==='seoul');assert.ok(t.skyTarget);
 if(uid===3)assert.equal(Math.floor(t.q/2),0);
 assert.ok(kind==='distant'?t.duration>=90&&t.duration<=135:t.duration>=20&&t.duration<=90);
 assert.deepEqual(errors,[]);console.log(name,'ok');await p.close();
}
// The practice scene opens at Galaxy Lv.10, on the distant card, with nothing to unlock first.
async function scene(width){
 const p=await browser.newPage({viewport:{width,height:844},isMobile:width<1000,hasTouch:true,locale:'ko'});p.setDefaultTimeout(15000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url+'?dev=1',{waitUntil:'domcontentloaded'});
 await p.waitForSelector('#devSceneType');await p.selectOption('#devSceneType','tripStar');
 assert.equal(await p.locator('#devSceneStar').isVisible(),false);
 await p.click('#devOpenScene');const row=p.locator('#modal .trip-star-choice');await row.waitFor();
 assert.match(await row.innerText(),/솔라/);await p.waitForTimeout(400);
 if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/scene-'+width+'.png'});
 await p.click('[data-trip-who]');await p.locator('[data-trip-who-pick]').nth(1).click();await row.waitFor();
 assert.match(await row.innerText(),/타이탄/);
 await p.locator('#modal [data-distant-start]').first().click();await p.waitForSelector('#modal .trip-heading');
 assert.match(await p.locator('#modal .trip-heading').first().innerText(),/타이탄/);
 assert.deepEqual(errors,[]);console.log('scene',width,'ok');await p.close();
}
const jobs=[[320,'seoul'],[320,'distant'],[390,'seoul'],[390,'distant'],[430,'seoul'],[1280,'seoul'],[1280,'distant'],[390,'seoul','one'],[320,'distant','one'],[390,'distant','card'],[320,'distant','card']];
let failed=0;
await Promise.all([0,1,2].map(async()=>{for(let j;j=jobs.shift();)await check(...j).catch(e=>{failed++;console.log('FAIL',j.join('-'),e.message.slice(0,400));});}));
for(const w of [390,1280])await scene(w).catch(e=>{failed++;console.log('FAIL scene',w,e.message.slice(0,400));});
await browser.close();process.exitCode=failed?1:0;
