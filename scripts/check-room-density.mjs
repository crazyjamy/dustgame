// Run from the game root. Extract the comparison commit's web/ to a temporary folder first.
// node scripts/check-room-density.mjs perf /tmp/solar334base/web
// node scripts/check-room-density.mjs flow [reference-web-directory]
// node scripts/check-room-density.mjs latency reference-web-directory (50 stars, four paired runs)
// node scripts/check-room-density.mjs matrix
// node scripts/check-room-density.mjs soak
// node scripts/check-room-density.mjs trace   (click-only control)
// All runs use an isolated Chrome context and local files. Only matrix runs pages concurrently.
// A click sample ends on the second rAF callback, not on a hardware display timestamp.
import {chromium} from 'playwright-core';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {resolve,sep} from 'node:path';
import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const [mode,base]=process.argv.slice(2);
assert.ok(['perf','matrix','soak','trace','flow','latency'].includes(mode));
if(mode==='perf'||mode==='latency')assert.ok(base,'Pass the extracted reference web directory');
const browser=await chromium.launch({channel:'chrome'});
const origin='http://127.0.0.1:18952';
const cache=new Map();
async function open(n,width,lang,setting,old=false){
 const root=resolve(old?base:'web');
 const mobile=width<500;
 const page=await browser.newPage({viewport:{width,height:844},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',async r=>{
  const url=new URL(r.request().url());
  const path=resolve(root,url.pathname==='/'?'index.html':url.pathname.slice(1));
  if(url.origin!==origin||!path.startsWith(root+sep))return r.abort();
  try{
   if(!cache.has(path))cache.set(path,await readFile(path));
   let body=cache.get(path);
   // Expose read-only lifecycle probes in the intercepted response, never in the game bundle.
   if(path.endsWith('/room-touch.mjs'))body=body+'\nglobalThis.touchBusy=()=>[!!current,pending!=null];';
   if(path.endsWith('/live-star-motion.mjs'))body=body+'\nglobalThis.motionBusy=()=>!!liveMotionKind();globalThis.motionKind=liveMotionKind;';
   await r.fulfill({body,contentType:({mjs:'text/javascript',js:'text/javascript',html:'text/html',css:'text/css',svg:'image/svg+xml',png:'image/png',woff2:'font/woff2'})[path.split('.').pop()]||'application/octet-stream'});
  }catch{await r.abort()}
 });
 const s=sceneState(normalizeScene({mode:'denseRewards'}),Date.now());
 s.dusts=s.dusts.slice(0,n);
 s.dailySparkles.drops=s.dailySparkles.drops.slice(0,1);
 s.roomPositions.dust[1]={x:50,y:-30};
 s.roomPositions.dust[2]={x:37,y:-30};
 s.life.pairs=['1:2'];
 if(mode==='flow'||mode==='latency'){
  s.dailySparkles.drops=[];
  s.dusts.forEach(d=>d.sparkleDropDay=-1);
  await page.addInitScript(()=>{
   const animate=Element.prototype.animate;
   const drops=[];
   const active=()=>drops.filter(a=>a.playState==='running'&&a.effect.target.isConnected).length;
   Element.prototype.animate=function(frames,options){
    const animation=animate.call(this,frames,options);
    if(options?.id==='daily-drop'){
     drops.push(animation);
     if(drops.length===1)window.flow=new Promise(resolve=>setTimeout(resolve,180)).then(async()=>{
      const before=money(),falling=active(),frames=framesFor(1600);
      const collect=await hit('[data-daily-sparkle="1"]',true);
      const overlap=active(),owner=q('.drop-thanks')?.dataset.dust;
      await new Promise(r=>setTimeout(r,160));
      const touch=await hit('.room-dust.selected',true);
      const focus=!!q('.touch-focus'),stale=!!q('.drop-thanks');
      const flights=document.querySelectorAll('.currency-flight').length;
      return {before,falling,overlap,owner,focus,stale,flights,ms:[collect,touch].map(Math.round),frames:await frames};
     });
    }
    return animation;
   };
  });
 }
 await page.addInitScript(({s,lang,setting})=>{
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:setting==='reduced',visualEffects:setting!=='off',language:lang,introSeen:true}));
  window.money=()=>{const {gold,sparkles}=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return [gold,sparkles]};
  window.q=s=>document.querySelector(s);
  window.framesFor=async ms=>{
   const start=performance.now(),intervals=[];let prev=start;
   do{
    await new Promise(requestAnimationFrame);
    const now=performance.now();
    intervals.push(now-prev);prev=now;
   }while(prev-start<ms);
   return intervals;
  };
  window.hit=async (selector,pointer=false)=>{
   const el=q(selector);
   if(!el||el.disabled||el.closest('[inert]')||!el.checkVisibility({visibilityProperty:true}))throw Error('unavailable '+selector);
   // A bare click bypasses the game's pointerdown pause for ambient expressions.
   if(pointer)for(const type of ['pointerdown','pointerup']){
    el.dispatchEvent(new PointerEvent(type,{bubbles:true,isPrimary:true,pointerId:1,pointerType:'mouse',button:0}));
   }
   const start=performance.now();
   el.click();
   await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
   return performance.now()-start;
  };
 },{s,lang,setting});
 await page.goto(origin);
 await page.waitForSelector('.room-dust.selected',{timeout:8000});
 if(await page.locator('#modal .close:visible').count())await page.locator('#modal .close:visible').click();
 await page.waitForTimeout(mode==='matrix'?250:1000);
 const check=await page.evaluate(()=>[document.querySelectorAll('.room-dust').length,document.documentElement.classList.contains('reduce-motion'),document.documentElement.classList.contains('simple-effects'),document.documentElement.lang]);
 assert.deepEqual(check,[n,setting==='reduced',setting==='off',lang]);
 return {page,errors};
}
function stats(frames){
 const sorted=frames.slice(1).sort((a,b)=>a-b);
 const round=x=>Math.round(x*10)/10;
 return {count:sorted.length,p50:round(sorted[Math.floor(sorted.length*.5)]),p95:round(sorted[Math.floor(sorted.length*.95)]),max:round(sorted.at(-1)),over50:sorted.filter(x=>x>50).length};
}
async function round(page,old){
 const result=await page.evaluate(async ({old,pointer})=>{
  const clicks=[];
  const frames=framesFor(6800);
  clicks.push(await hit('.room-dust.selected',pointer));
  if(!q('#dustPopup .care-dock'))throw Error('missing panel');
  await new Promise(r=>setTimeout(r,2100));
  if(!old&&!q('.touch-invite'))throw Error('missing invite');
  clicks.push(await hit('.room-dust.selected',pointer));
  return {clicks:clicks.map(Math.round),frames:await frames};
 },{old,pointer:mode==='soak'});
 return {clicks:result.clicks,active:stats(result.frames)};
}
async function leave(page){
 await page.evaluate(()=>hit('.navigation [data-page="collection"]'));
 await page.waitForTimeout(400);
 const left=await page.evaluate(()=>[...window.touchBusy?.()||[],window.motionBusy(),document.querySelectorAll('.room-dust,.touch-veil,.touch-invite,.gift-expression,.neighbor-reply').length]);
 assert.ok(!left.some(Boolean),JSON.stringify(left));
 return left;
}
try{
 console.log(JSON.stringify({mode,browser:browser.version()}));
 if(mode==='flow'||mode==='latency'){
  const sizes=mode==='latency'?[50]:[9,24,50];
  for(const n of sizes){
   const order=mode==='latency'?[true,false,false,true,true,false,false,true]:base?(n===24?[false,true]:[true,false]):[false];
   for(const old of order){
    const {page,errors}=await open(n,390,'ko','normal',old);
    const {frames,...result}=await page.evaluate(()=>window.flow);
    await page.waitForSelector('.touch-invite',{timeout:4000});
    await page.evaluate(()=>hit('.touch-invite',true));
    await page.waitForSelector('.touch-focus',{state:'detached',timeout:5000});
    const after=await page.evaluate(()=>money());
    const left=await leave(page);
    console.log(JSON.stringify({n,old,...result,active:stats(frames),after,left}));
    if(!old){
     assert.ok(result.falling>0&&result.falling<=(n===9?3:n===24?2:1));
     assert.equal(result.overlap,0);
     assert.equal(result.flights,0);
    }
    assert.equal(result.owner,'1');
    assert.ok(result.focus&&!result.stale);
    assert.deepEqual(after,[result.before[0],result.before[1]+1]);
    assert.deepEqual(errors,[]);
    await page.close();
   }
  }
 }
 if(mode==='perf'){
  for(const n of [9,24,50])for(const old of n===24?[false,true]:[true,false]){
   const {page,errors}=await open(n,390,'ko','normal',old);
   const idle=stats(await page.evaluate(()=>framesFor(2400)));
   const active=await round(page,old);
   const left=await leave(page);
   assert.deepEqual(errors,[]);
   console.log(JSON.stringify({n,old,idle,...active,left}));
   await page.close();
  }
 }
 if(mode==='matrix'){
  await Promise.all([320,390,1280].map(async width=>{
   for(const n of [9,24,50])for(const lang of ['ko','en'])for(const setting of ['normal','reduced','off']){
    const key={n,width,lang,setting};
    let page;
    try{
     const opened=await open(n,width,lang,setting);
     page=opened.page;
     const before=await page.evaluate(()=>money());
     await page.evaluate(()=>hit('.room-dust.selected'));
     await page.waitForSelector('[data-touch-phase=greet]',{timeout:2500});
     assert.equal(await page.locator('.touch-still').count(),Number(setting!=='normal'));
     assert.equal(await page.locator('#dustPopup .dust-art').count(),0);
     assert.ok(await page.locator('#dustPopupName').isVisible());
     assert.equal(await page.locator('[data-collect-gold]:visible,[data-daily-sparkle]:visible').count(),0);
     await page.keyboard.press('Escape');
     await page.waitForSelector('.touch-focus',{state:'detached',timeout:1500});
     assert.deepEqual(await page.evaluate(()=>money()),before);
     await page.waitForTimeout(280);
     for(const [selector,i] of [['[data-collect-gold]',0],['[data-daily-sparkle]',1]]){
      await page.evaluate(s=>hit(s),selector);
      await page.waitForFunction(([i,val])=>money()[i]>val,[i,before[i]],{timeout:1800});
     }
     await page.evaluate(()=>hit('.room-dust.selected'));
     await leave(page);
     assert.deepEqual(opened.errors,[]);
     console.log(JSON.stringify({...key,ok:true}));
    }catch(e){console.log(JSON.stringify({...key,ok:false,error:e.message.slice(0,190)}));process.exitCode=1}
    finally{await page?.close()}
   }
  }));
 }
 if(mode==='trace'){
  const {page,errors}=await open(50,390,'ko','normal');
  await page.evaluate(()=>{
   window.events=[];
   const start=performance.now();
   const observer=new MutationObserver(()=>{
    const el=q('.live-emotion');
    const kind=motionKind()||'none';
    if(events.at(-1)?.kind!==kind)events.push({ms:Math.round(performance.now()-start),kind,friend:!!el?.matches('.neighbor-reply'),uid:el?.dataset.dust});
   });
   observer.observe(q('.room-playfield'),{subtree:true,childList:true,attributeFilter:['class']});
  });
  for(let i=1;i<=4;i++){
   await round(page,false);
   console.log(JSON.stringify({i,...await page.evaluate(()=>({kind:motionKind()||'none',touch:touchBusy(),count:document.querySelectorAll('.gift-expression').length}))}));
  }
  await page.waitForTimeout(2200);
  console.log(JSON.stringify(await page.evaluate(()=>events)));
  console.log(JSON.stringify({left:await leave(page)}));
  assert.deepEqual(errors,[]);
 }
 if(mode==='soak'){
  const {page,errors}=await open(50,390,'ko','normal');
  const start=Date.now();
  const wallet=await page.evaluate(()=>money());
  for(let i=1;i<=18;i++){
   const sample=await round(page,false);
   const after=await page.evaluate(()=>[...touchBusy(),motionBusy(),document.querySelectorAll('.touch-veil,.neighbor-reply,.gift-expression,[id^="room-light-"]').length]);
   assert.ok(!after.some(Boolean),JSON.stringify(after));
   assert.deepEqual(await page.evaluate(()=>money()),wallet);
   console.log(JSON.stringify({i,seconds:Math.round((Date.now()-start)/1000),...sample,after}));
  }
  await page.evaluate(()=>hit('.room-dust.selected'));
  await page.waitForSelector('.touch-invite');
  await page.evaluate(()=>hit('.touch-invite'));
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({left:await leave(page)}));
 }
}finally{await browser.close()}
