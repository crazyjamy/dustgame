// T-13 browser check. DEV scene, tap to stop, reduced motion, once per visit, saves untouched.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8379/';
const browser=await chromium.launch({channel:'chrome'});
const only=process.env.ONLY?.split(',');
const cases=[['ko390',390],['en320',320,'en'],['ko1280',1280],['tap',390],['reduced',390],['once',390],['small',320,'en','night','honey'],['dense',390]].filter(([name])=>!only||only.includes(name));
async function check([name,width,language='ko',star='crumb',entry='soot']){
 const errors=[],p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,locale:language,reducedMotion:name==='reduced'?'reduce':'no-preference'});
 p.setDefaultTimeout(24000);p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.tap('#beginPlaying');await p.waitForTimeout(650);
 await p.evaluate(language=>{const k='tiny-dust-settings-v1',v=JSON.parse(localStorage.getItem(k));v.language=language;for(const store of [localStorage,sessionStorage])store.setItem(k,JSON.stringify(v))},language); // DEV reads its own copy from this tab.
 const save=()=>p.evaluate(()=>localStorage.getItem('tiny-dust-club-v1'));
 const before=await save();
 await p.goto(url+'?dev=1',{waitUntil:'domcontentloaded'});
 if(name==='dense'){
  await p.selectOption('#devSceneType','denseLife');
 }else{
  await p.selectOption('#devSceneType','reunion');
  await p.selectOption('#devSceneStar',star);await p.selectOption('#devSceneEntry',entry);
 }
 await p.tap('#devSceneForm button[type=submit]');
 const snap=async id=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+name+'-'+id+'.png'})};
 const stars=()=>p.evaluate(()=>[...document.querySelectorAll('.room-dust[data-dust]')].map(e=>{const r=e.querySelector('.dust-body').getBoundingClientRect();return {uid:e.dataset.dust,x:r.x+r.width/2,y:r.y+r.height/2,r:Math.min(r.width,r.height)/2}}));
 const words=()=>p.evaluate(()=>{const e=document.querySelector('.scoot-words');if(!e)return null;const r=e.getBoundingClientRect(),c=getComputedStyle(e);return {text:e.textContent,x:r.x,right:r.right,y:r.y,bottom:r.bottom,size:c.fontSize,shown:c.visibility}});
 if(name==='reduced'){
  await p.waitForTimeout(12500);assert.equal(await p.locator('.reunion-star').count(),0);
 }else if(name==='dense'){
  // No saved first visitors here: the older plays go on as before.
  await p.waitForSelector('.light-exchange,.ring-rider',{state:'attached'});assert.equal(await p.locator('.reunion-star').count(),0);
 }else{
  await p.waitForSelector('.reunion-star');
  assert.equal(await p.locator('.reunion-star').count(),2);
  assert.equal(await p.locator('.light-exchange,.ring-rider').count(),0);
  if(name==='tap'){
   await p.waitForSelector('.scoot-words');
   const hit=(await stars())[0];await p.touchscreen.tap(hit.x,hit.y);await p.waitForTimeout(150);
   assert.equal(await p.locator('.reunion-star,.visit-spark').count(),0);
   await snap('tap');
  }else{
   const seen=[];
   for(let i=0;i<2;i++){
    await p.waitForFunction(old=>{const e=document.querySelector('.scoot-words');return e&&!old.includes(e.textContent)},seen.map(w=>w.text));
    await p.waitForTimeout(350);
    const w=await words();seen.push(w);await snap('word'+i);
    assert.equal(w.shown,'visible');assert.ok(w.x>=0&&w.right<=width,JSON.stringify(w));
    for(const s of await stars())assert.ok(s.x+s.r*.8<w.x||s.x-s.r*.8>w.right||s.y+s.r*.8<w.y||s.y-s.r*.8>w.bottom,'말풍선이 별을 가림 '+JSON.stringify([w,s]));
   }
   const [a,b]=await stars();assert.ok(Math.hypot(a.x-b.x,a.y-b.y)>(a.r+b.r)*.9,'얼굴 겹침');
   assert.ok(seen.every(w=>language==='en'?!/[가-힣]/.test(w.text):/[가-힣]/.test(w.text)),JSON.stringify(seen));
   await p.waitForTimeout(500);await snap('together');
   await p.waitForSelector('.reunion-star',{state:'detached'});
   assert.equal(await p.locator('.scoot-words,.visit-spark,.visit-approach,.greeting-smile').count(),0);
   console.log(name,seen.map(w=>w.text+' ('+w.size+')').join(' / '));
   if(name==='once'){
    // The next scene, 40 seconds after this one began, is an older play.
    await p.waitForSelector('.light-exchange,.ring-rider',{state:'attached',timeout:42000});
    assert.equal(await p.locator('.reunion-star').count(),0);
   }
  }
 }
 assert.equal(await save(),before,'일반 기록 유지');assert.deepEqual(errors,[]);
 console.log(name,'PASS');await p.close();
}
const results=await Promise.allSettled(cases.map(check));
await browser.close();
results.forEach((r,i)=>{if(r.status==='rejected')console.log(cases[i][0],'FAIL',r.reason.message.slice(0,500))});
if(results.some(r=>r.status==='rejected'))process.exitCode=1;
