// Isolated saves. Verify that a purchase fills the recipe without starting a birth.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {bundleQuote} from '../web/economy-support.mjs';
import {getDust} from '../web/dust-engine.mjs';
const url=process.argv[2]||'http://127.0.0.1:8965/',key='tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(mode,width){
 const en=width===1280||width===430;
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,reducedMotion:'reduce',locale:en?'en':'ko'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(9000);
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');await p.waitForTimeout(650);
 const s=sceneState(normalizeScene({mode:'merge',star:'crumb',rank:3}));
 s.roomPositions.dust={1:{x:30,y:32},2:{x:70,y:48}};
 s.roomLevel=3;
 if(mode==='stored')s.dusts[1].stored=true;
 else if(mode==='away')s.adventures=[{uid:2,route:'bookshelf',start:Date.now(),end:Date.now()+20000,duration:20000,partySize:1,starLevel:3}];
 else s.dusts[1].id='pink';
 if(mode!=='ready'){
  s.materials.essence.moon=1;
  if(mode!=='partial')s.materials.group.daily=s.materials.rarity.common=0;
 }
 s.sparkles=mode==='short'?0:100;
 s.fairyOwned=mode==='discount';
 const q=bundleQuote(s,getDust('crumb'));
 await p.evaluate(({s,key,en})=>{
  localStorage.setItem(key,JSON.stringify(s));
  const prefs='tiny-dust-settings-v1';
  localStorage.setItem(prefs,JSON.stringify({...JSON.parse(localStorage.getItem(prefs)),language:en?'en':'ko'}));
 },{s,key,en});
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(800);
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const point=await p.locator('.room-dust[data-dust="1"]').boundingBox();
 await p.touchscreen.tap(point.x+point.width/2,point.y+point.height/2);
 await p.tap('[data-open-merge="1"]');
 const next=p.locator('[data-merge-next]');
 try{
  if(mode==='stored'){
   await p.waitForSelector('[data-merge-preview] .merge-zone');
   assert.equal(await next.count(),0);
   await p.tap('[data-merge-preview]');
   await p.waitForSelector('[data-commit-merge]');
   assert.deepEqual((await read()).materials,s.materials);
   console.log('PASS',mode,width);
   return;
  }
  await next.waitFor();
  const snap=async name=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+mode+width+name+'.png'})};
  await snap('');
  assert.equal(await p.locator('#skyMerge [data-page="storage"]').count(),0);
  assert.equal(await p.locator('.merge-needs:not(.is-ready) li').count(),mode==='away'?0:q?.needs.length??0);
  const box=await next.boundingBox();
  assert.ok(box.y+box.height<=p.viewportSize().height+1);
  if(mode==='partial')assert.match(await next.innerText(),/Buy missing items/);
  if(mode==='short')assert.match(await next.innerText(),/반짝이 모으기/);
  if(mode==='discount')assert.ok(q.discount>0);
  const before=await read();
  assert.equal(before.sparkles,s.sparkles);
  if(mode!=='ready')await next.tap();
  if(mode==='away'||mode==='short'){
   await p.waitForSelector('#modal:visible');
   assert.deepEqual((await read()).materials,before.materials);
  }else{
   await p.waitForSelector('.merge-needs.is-ready [data-icon="check"]');
   const rows=p.locator('.merge-needs.is-ready li');
   assert.deepEqual(await rows.locator('b').allTextContents(),en?['1','1','3']:['1개','1개','3개']);
   if(!en)assert.deepEqual(await rows.locator(':scope > span:not(:has(svg))').allTextContents(),['포근','보통','달빛']);
   assert.match(await next.innerText(),en?/Review recipe/:/조합하러 가기/);
   await snap('ready');
   const after=await read();
   assert.equal(after.sparkles,before.sparkles-(q?.total??0));
   for(const n of q?.needs??[])before.materials[n.key][n.id]+=n.missing;
   assert.deepEqual(after.materials,before.materials);
   assert.equal(after.dusts.length,2);
   assert.ok(!after.pending);
   await next.tap();await p.waitForSelector('#mixContent');
   await p.reload({waitUntil:'domcontentloaded'});
   assert.deepEqual((await read()).materials,after.materials);
   assert.equal((await read()).sparkles,after.sparkles);
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',mode,width,q?.total??0);
 }catch(e){console.error(mode,errors,await p.locator('body').innerText().then(s=>s.slice(-240)));throw e}
 finally{await p.close()}
}
try{
 await Promise.all([check('buy',320),check('partial',1280),check('short',390)]);
 await Promise.all([check('ready',390),check('ready',430)]);
 await Promise.all([check('stored',390),check('away',430),check('discount',320)]);
}finally{await browser.close()}
