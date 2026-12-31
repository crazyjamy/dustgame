import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState,mix} from '../web/dust-engine.mjs';
import {depart} from '../web/star-trips.mjs';
import {smallWish} from '../web/dust-life.mjs';
import {moveRoomItem} from '../web/room-layout.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';

const browser=await chromium.launch({channel:'chrome'});
async function check(kind,width){
 const locale=width>=390?'en':'ko',simple=width===390,reduced=width===320||simple;
 const page=await browser.newPage({viewport:{width,height:width===320?568:812},locale,reducedMotion:width===320?'reduce':'no-preference'});
 page.setDefaultTimeout(7000);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now()),star=s.dusts[0];
 s.fairyOwned=true;s.roomLevel=30;star.xp=4;star.goldAt=Date.now()+90000;
 if(kind==='wish'){
  for(let uid=1;uid<=3;uid++){
   star.uid=uid;
   if(smallWish(s,star).kind===1)break;
  }
  s.nextUid=star.uid+1;s.selectedUid=star.uid;
  assert(moveRoomItem(s,'dust',star.uid,68,22).ok);
  assert(smallWish(s,star).ready);
 }else if(kind==='trip'){
  s.dusts.push({...star,uid:2});s.nextUid=3;
  assert(depart(s,s.dusts[1],1,'moon',()=>0,Date.now()-3600000,0));
  assert.equal(s.starTrips.trip.q,0);
 }else if(kind!=='intro'){
  s.roomLevel=1;star.xp=0;
  assert(mix(s,{},Date.now(),()=>kind==='repeat'?0:.75).ok);
  assert.equal(s.pending.id===star.id,kind==='repeat');

 }
 await page.addInitScript(([s,key,prefs])=>{
  if(s.pending)s.pending.end=Date.now()+2200;
  if(!localStorage.getItem('tiny-dust-club-v1')){
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
   localStorage.setItem(key,JSON.stringify(prefs));
  }
 },[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:!simple}]);
 if(!process.argv[2])await page.route('**/*',r=>{
  const u=new URL(r.request().url());
  return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort();
 });
 await page.goto(process.argv[2]||'http://localhost/index.html');
 if(kind==='intro'){
  for(let i=0;i<3;i++)await page.click('#firstDayContinue');
  const portraits=page.locator('[data-first-day-page]:not([hidden]) [data-panel-fairy]');
  await page.waitForTimeout(420);
  assert.deepEqual(await portraits.evaluateAll(nodes=>nodes.map(n=>n.dataset.mood)),['shy','joy','eager']);
  assert.equal(await page.locator('[data-first-day-page]:not([hidden]) [data-moa-rig] [data-joint="armL"]').count(),1);
  const names=()=>portraits.evaluateAll(nodes=>nodes.flatMap(n=>n.getAnimations({subtree:true}).map(a=>a.animationName)));
  for(const name of ['nari-card-wave','lumi-flutter','moa-wave'])assert.equal((await names()).includes(name),!reduced,name);
  if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/intro-'+width+'.png'});
  await page.click('#firstDayContinue');await page.click('#firstDayBack');
  assert.deepEqual(await portraits.evaluateAll(nodes=>nodes.map(n=>n.dataset.panelFairy)),['rest','rest','rest']);
  assert(!(await names()).includes('moa-wave'));
  await page.click('#beginPlaying');
  assert.deepEqual(errors,[]);
  await page.close();
  console.log(kind,width,'PASS');
  return;
 }
 await page.click('#beginPlaying');
 const close=()=>page.click('#modal .modal-heading .close');
 const shot=async name=>{
  if(process.env.SHOTS&&width===375)await page.screenshot({path:process.env.SHOTS+'/'+name+'.png'});
 };
 const panel=async (selector,mood,gesture)=>{
  const art=page.locator(selector);
  await art.waitFor();
  await page.waitForTimeout(450);
  const info=await art.evaluate(el=>{
   const r=el.getBoundingClientRect(),container=el.closest('.quest-receipt,.modal-body');
   const blocked=[...container.querySelectorAll('button,h3,p,.dust-art,.quest-caption')].some(node=>{
    const b=node.getBoundingClientRect();
    return b.width&&b.height&&r.left<b.right&&r.right>b.left&&r.top<b.bottom&&r.bottom>b.top;
   });
   return {mood:el.dataset.mood,inside:r.width>20&&r.left>=0&&r.right<=innerWidth&&!blocked,
    names:el.getAnimations({subtree:true}).map(a=>a.animationName)};
  });
  if(process.env.SHOTS)await page.screenshot({path:process.env.SHOTS+'/'+kind+'-'+width+'.png'});
  assert.equal(info.mood,mood);
  assert(info.inside,kind+' '+width);
  assert.equal(info.names.includes(gesture),!reduced,gesture);
 };
 const mood=(id,m)=>page.locator('.dust-room [data-fairy='+id+'][data-mood='+m+']').waitFor();
 if(kind==='wish'){
  await page.click('#roomQuestGuide');
  if(!await page.locator('[data-claim-wish]').first().isVisible())await page.click('[data-story-section=guide-rewards] summary');
  await page.click('[data-claim-wish]');
  await page.waitForFunction(()=>Object.keys(JSON.parse(localStorage.getItem('tiny-dust-club-v1')).life.requests).length>0);
  await page.locator('#toast.show').waitFor();
  assert.equal(await page.locator('.quest-receipt').count(),0);
  await close();
  await mood('nari','shy');
  await page.locator('[data-celebrating] .fairy-expression').waitFor();
  await shot('wish');
 }else if(kind==='trip'){
  await page.click('#adventureDoor');await page.click('[data-trip-collect]');
  await page.locator('.trip-return').waitFor();
  await page.locator('.quest-receipt').waitFor({state:'detached'});
  await panel('.return-guide','eager','lumi-flutter');
  await close();
  await mood('keeper','eager');
  assert.equal(await page.locator('[data-homecoming]').count(),1);
  await shot('trip');
 }else{
  if(kind==='failed')await page.evaluate(()=>{
   const write=Storage.prototype.setItem;
   Storage.prototype.setItem=function(key,value){
    if(key==='tiny-dust-club-v1'&&JSON.parse(value).dusts.length>1){
     window.saveFailed=true;
     throw new DOMException('Test','QuotaExceededError');
    }
    return write.call(this,key,value);
   };
  });
  const visit=page.locator('.sky-visit');
  await visit.waitFor();
  const progress=await visit.locator('small').first().innerText();
  assert.match(progress,kind==='repeat'?/같은 종 2마리|2 of this kind/:/첫 발견|First discovery/);
  if(kind==='failed'){
   assert(await page.evaluate(()=>window.saveFailed));
   assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).dusts.length),1);
  }
  if(kind==='repeat'||kind==='failed'){
   await page.waitForTimeout(600);
   assert.equal(await page.locator('.dust-room [data-resting]').count(),3);
  }else{
   await mood('keeper','surprise');await mood('fairy','eager');await mood('nari','shy');
   await shot('discovery');
   await page.waitForTimeout(1450);
   await mood('keeper',reduced?'surprise':'eager');
   await shot('settled');
   if(!reduced){
    for(const [id,pose] of [['fairy','eager'],['keeper','surprise'],['nari','shy']]){
     await page.waitForSelector('.dust-room [data-fairy='+id+'][data-gesture='+pose+']');
    }
    await page.waitForTimeout(900);
    await shot('discovery-poses');
   }else assert.equal(await page.locator('.dust-room [data-gesture]').count(),0);
  }
 }
 if(['discovery','repeat','failed'].includes(kind)){
  await page.locator('#visitNext').click();
  await page.locator('.sky-visit').waitFor({state:'detached'});
  if(kind!=='repeat'){
   assert.deepEqual(await page.locator('[data-story-seat]').evaluateAll(nodes=>nodes.map(n=>n.dataset.storySeat)),['2']);
   await close();
  }else await page.getByText(/취소|Cancel/,{exact:true}).last().click();
 }
 await page.waitForFunction(()=>document.querySelectorAll('.dust-room [data-resting]').length===3);
 assert.deepEqual(errors,[]);
 console.log(kind,width,'PASS');
 await page.close();
}
try{
 for(const kind of ['trip','wish','intro','discovery','repeat','failed']){
  const widths=['repeat','failed'].includes(kind)?[375,320]:[375,320,390,1280];
  await Promise.all(widths.map(width=>check(kind,width)));
 }
}finally{await browser.close()}
