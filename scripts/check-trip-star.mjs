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
 if(card){
  await p.click('[data-trip-mode=observe]');await p.click('[data-trip-region=distant]');
 }else{
  await p.click('.sky-browse > summary');
  await p.selectOption('#skyPlanFilter','available');
  await p.click('[data-sky-region="'+kind+'"]');
  await p.click('[data-region="'+kind+'"] [data-sky-plan]');
  const prepare=p.locator('[data-observe-plan]');
  const id=await prepare.getAttribute('data-observe-plan');
  await prepare.click();
  assert.equal(await p.locator(send).getAttribute('data-'+kind+'-start'),id);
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
// Distant skies: three pictures, a grid with the rest, and nobody leaves until the send button.
async function skies(width,left){
 const en=width!==390,p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko'});p.setDefaultTimeout(15000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const read=()=>p.evaluate(KEY=>JSON.parse(localStorage.getItem(KEY)),KEY);
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(600);
 const open=async()=>{await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('.room-dust');await p.waitForTimeout(500);
  await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tripTab='trip';document.querySelector('#main').append(b);b.click();b.remove();});await p.click('[data-trip-mode=observe]');await p.click('[data-trip-region=distant]');await p.waitForSelector('#lumi-distant');};
 const set=credits=>p.evaluate(({KEY,en,credits})=>{const s=JSON.parse(localStorage.getItem(KEY));s.roomLevel=30;s.dusts[0].xp=10;
  s.monthlySky??={entries:{}};s.monthlySky.entries??={};for(const [id,n] of Object.entries(credits))s.monthlySky.entries[id]={travelers:Array(n).fill('솔라'),read:[]};
  localStorage.setItem(KEY,JSON.stringify(s));const k='tiny-dust-settings-v1',v=JSON.parse(localStorage.getItem(k));v.language=en?'en':'ko';localStorage.setItem(k,JSON.stringify(v));},{KEY,en,credits});
 await set({});await open();
 const total=left??await p.locator('.distant-more').innerText().then(t=>Number(t.match(/\d+/)[0]));
 const snap=async id=>{if(process.env.CAPTURE_DIR){await p.evaluate(()=>document.querySelector('#lumi-distant')?.scrollIntoView({block:'start'}));await p.waitForTimeout(500);await p.screenshot({path:process.env.CAPTURE_DIR+'/sky-'+width+'-'+(left??'all')+'-'+id+'.png'});}};
 const fits=()=>p.evaluate(()=>{const b=document.querySelector('#modal .modal-body');return b.scrollWidth<=b.clientWidth&&[...b.querySelectorAll('.distant-tile b,.distant-tile small,.distant-chooser .trip-destination-summary,.distant-more')].every(e=>e.scrollWidth<=e.clientWidth+1)});
 await p.locator('.distant-more').click();await p.waitForSelector('.distant-grid');
 const ids=await p.locator('.distant-grid .distant-tile').evaluateAll(b=>b.map(x=>x.dataset.distantPick));
 assert.ok(await fits());await snap('grid');
 // Leave only `left` skies unfinished, one of them begun.
 if(left!==undefined){
  await set(Object.fromEntries(ids.map((id,i)=>[id,i>=left?5:i===left-1?3:0])));await open();
  const tiles=await p.locator('#lumi-distant .distant-tile').evaluateAll(b=>b.map(x=>x.dataset.distantPick));
  assert.equal(await p.locator('.distant-more').count(),0);assert.equal(tiles.length,left);
  if(left){assert.equal(tiles[0],ids[left-1],'the story already begun leads');assert.equal(await p.locator('#lumi-distant .distant-tile small').first().innerText(),'3/5');}
  else assert.equal(await p.locator('#lumi-distant button').count(),0);
  assert.ok(await fits());await snap('left');
 }else{
  assert.equal(ids.length,total);assert.equal(new Set(ids).size,total);
  await p.locator('.distant-grid .distant-tile').nth(9).click();await p.waitForSelector('#lumi-distant');
  assert.equal(await p.locator('#lumi-distant .distant-tile').count(),3);
  assert.equal(await p.locator('#lumi-distant [aria-pressed="true"]').getAttribute('data-distant-pick'),ids[9]);
  await p.locator('#lumi-distant .distant-tile').nth(1).click();await p.waitForTimeout(150);
  assert.equal((await read()).starTrips?.trip??null,null,'picking a sky sends nobody');
  const chosen=await p.locator('#lumi-distant [aria-pressed="true"]').getAttribute('data-distant-pick');assert.equal(chosen,ids[1]);
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.distantPick),chosen);
  assert.ok(await p.locator('#lumi-distant button').evaluateAll(b=>b.every(x=>x.offsetHeight>=44)));
  if(en)assert.doesNotMatch(await p.locator('#lumi-distant').innerText(),/[가-힣]/);
  assert.ok(await fits());await snap('pick');
  await p.click('#lumi-distant [data-distant-start]');await p.waitForSelector('#modal .trip-heading');
  assert.equal((await read()).starTrips.trip.skyTarget,chosen);
 }
 assert.deepEqual(errors,[]);console.log('skies',width,left??'all','ok');await p.close();
}
// The practice scene opens at Galaxy Lv.10, on the distant card, with nothing to unlock first.
async function scene(width){
 const p=await browser.newPage({viewport:{width,height:844},isMobile:width<1000,hasTouch:true,locale:'ko'});p.setDefaultTimeout(15000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const row=p.locator('#modal .trip-star-choice'),stars=[['linen',10],['pink',10],['petal',4],['soot',0]];
 // The public site has no practice mode, so the same five stars go straight into a new save there.
 const practice=/vercel|127\.0\.0\.1/.test(url);
 const start=async()=>{
  if(practice){
   if(await p.locator('[data-dev-restart]').count())await p.locator('[data-dev-restart]').first().click();
   else{await p.goto(url+'?dev=1',{waitUntil:'domcontentloaded'});await p.waitForSelector('#devSceneType');await p.selectOption('#devSceneType','tripStar');
    assert.equal(await p.locator('#devSceneStar').isVisible(),false);await p.click('#devSceneForm [type="submit"], #devSceneForm .button.primary');}
   return row.waitFor();
  }
  await p.goto(url,{waitUntil:'domcontentloaded'});if(await p.locator('#beginPlaying').count())await p.tap('#beginPlaying');await p.waitForTimeout(600);
  await p.evaluate(({KEY,stars})=>{const s=JSON.parse(localStorage.getItem(KEY));s.roomLevel=10;s.dusts=[{...s.dusts[0],xp:10}];s.selectedUid=s.dusts[0].uid;s.starTrips.trip=null;
   stars.forEach(([id,xp],i)=>s.dusts.push({uid:i+20,id,xp,nickname:'',stored:false,readStories:[]}));s.nextUid=30;localStorage.setItem(KEY,JSON.stringify(s));},{KEY,stars});
  await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('.room-dust');await p.waitForTimeout(500);
  await p.evaluate(()=>{const b=document.createElement('button');b.dataset.tripTab='trip';document.querySelector('#main').append(b);b.click();b.remove();});await p.click('[data-trip-mode=observe]');await p.click('[data-trip-region=distant]');await row.waitFor();
 };
 await start();
 assert.match(await row.innerText(),/솔라/);await p.waitForTimeout(400);
 if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/scene-'+width+'.png'});
 await p.click('[data-trip-who]');await p.locator('[data-trip-who-pick]').nth(1).click();await row.waitFor();
 assert.match(await row.innerText(),/타이탄/);
 await p.locator('#modal [data-distant-start]').first().click();await p.waitForSelector('#modal .trip-heading');
 assert.match(await p.locator('#modal .trip-heading').first().innerText(),/타이탄/);
 // The starlight window only shows stories; trips are sent from Lumi's notebook.
 await p.click('#modal .close');await start();await p.click('#modal .close');
 await p.waitForTimeout(500);await p.evaluate(()=>document.querySelector('[data-starlight-window]').click());await p.waitForSelector('#windowStoryChoice');
 assert.equal(await p.locator('#modal :is(.distant-tile,[data-distant-start],[data-trip-tab])').count(),0);
 await p.click('#modal .close');await start();
 await p.locator('#modal .distant-tile').nth(2).click();const sky=await p.locator('#modal .distant-tile[aria-pressed="true"]').getAttribute('data-distant-pick');
 await p.locator('.distant-more').click();await p.locator('.distant-grid .distant-tile').nth(5).click();await row.waitFor();
 assert.notEqual(await p.locator('#modal .distant-tile[aria-pressed="true"]').getAttribute('data-distant-pick'),sky);
 await p.click('[data-trip-who]');await p.locator('[data-trip-who-pick]').nth(1).click();await row.waitFor();
 assert.match(await row.innerText(),/타이탄/);
 await p.locator('#modal [data-distant-start]').first().click();await p.waitForSelector('#modal .trip-heading');
 assert.match(await p.locator('#modal .trip-heading').first().innerText(),/타이탄/);
 assert.deepEqual(errors,[]);console.log('scene',width,'ok');await p.close();
}
const jobs=[[320,'seoul'],[320,'distant'],[390,'seoul'],[390,'distant'],[430,'seoul'],[1280,'seoul'],[1280,'distant'],[390,'seoul','one'],[320,'distant','one'],[390,'distant','card'],[320,'distant','card']];
let failed=0;
await Promise.all([0,1,2].map(async()=>{for(let j;j=jobs.shift();)await check(...j).catch(e=>{failed++;console.log('FAIL',j.join('-'),e.message.slice(0,400));});}));
const more=[[320],[390],[1280],[390,2],[320,0]];
await Promise.all([0,1].map(async()=>{for(let j;j=more.shift();)await skies(...j).catch(e=>{failed++;console.log('FAIL skies',j.join('-'),e.message.slice(0,500));});}));
for(const w of [390,1280])await scene(w).catch(e=>{failed++;console.log('FAIL scene',w,e.message.slice(0,400));});
await browser.close();process.exitCode=failed?1:0;
