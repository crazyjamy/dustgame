// Real wall-clock mixed play soak. Only isolated localhost saves.
// Build: npm run build:web; serve web/dist on localhost:8797; requires separately installed Playwright Chromium.
// Run: COUNTS=9,24,50 SECONDS_PER=600 CHECKPOINT_SECONDS=60 node tests/qa/bond-long-play.mjs
// Optional WIDTH, QA_URL, CHROMIUM_PATH, CHROMIUM_ARGS (JSON array). Frame samples are descriptive, not device FPS certification.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from '../../web/dev-trip-scenes.mjs';
import {roomSpot} from '../../web/dust-life.mjs';
import {dropDailySparkles,sparkleDay} from '../../web/daily-sparkles.mjs';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const target=process.env.QA_URL||'http://127.0.0.1:8797/',countList=(process.env.COUNTS||'9,24,50').split(',').map(Number),seconds=+(process.env.SECONDS_PER||600),interval=+(process.env.CHECKPOINT_SECONDS||60),width=+(process.env.WIDTH||390);
assert.ok(['127.0.0.1','localhost'].includes(new URL(target).hostname));
assert.ok(countList.every(n=>Number.isInteger(n)&&n>=2&&n<=50)&&Number.isFinite(seconds)&&seconds>0&&Number.isFinite(interval)&&interval>=10);
const executablePath=process.env.CHROMIUM_PATH,args=process.env.CHROMIUM_ARGS?JSON.parse(process.env.CHROMIUM_ARGS):[];
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args});
const dom=()=>{const room=document.querySelector('.dust-room'),modal=document.querySelector('#modal');return {dom:document.querySelectorAll('*').length,room:room?.querySelectorAll('*').length??0,stars:room?.querySelectorAll('.room-dust').length??0,modal:modal?.querySelectorAll('*').length??0,modalHidden:modal?.classList.contains('hidden'),inert:!!document.querySelector('.app-shell')?.inert,animations:room?.getAnimations({subtree:true}).filter(a=>a.playState==='running').length??0,docAnimations:document.getAnimations().filter(a=>a.playState==='running').length,careDock:room?.querySelectorAll('#dustPopup *').length??0,expressionNodes:room?.querySelectorAll('.gift-expression *,.gift-expression').length??0,liveEmotions:room?.querySelectorAll('.room-dust.live-emotion').length??0,shadowLoops:[...room?.querySelectorAll('.room-dust .dust-shadow')||[]].filter(e=>getComputedStyle(e).animationName==='shadow-breathe').length,selected:room?.querySelector('.room-dust.selected')?.dataset.dust,gold:room?.querySelectorAll('.gold-slot').length??0,drops:room?.querySelectorAll('.daily-sparkle').length??0};};
async function snap(p,client){await client.send('HeapProfiler.collectGarbage');const metrics=Object.fromEntries((await client.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value])),mem=await client.send('Memory.getDOMCounters');return {dom:await p.evaluate(dom),heapMB:+(metrics.JSHeapUsedSize/1048576).toFixed(2),nodes:mem.nodes,listeners:mem.jsEventListeners,documents:mem.documents};}
async function sample(p,duration){return p.evaluate(async duration=>{
 const start=performance.now();let last=null,frames=[],tasks=[],running=true,raf;
 const frame=t=>{if(!running)return;if(last!==null)frames.push(t-last);last=t;raf=requestAnimationFrame(frame);};raf=requestAnimationFrame(frame);
 let po;try{po=new PerformanceObserver(list=>tasks.push(...list.getEntries().map(e=>e.duration)));po.observe({entryTypes:['longtask']});}catch{}
 await new Promise(r=>setTimeout(r,duration));running=false;cancelAnimationFrame(raf);if(po){tasks.push(...po.takeRecords().map(e=>e.duration));po.disconnect();}
 const elapsed=performance.now()-start;frames.sort((a,b)=>a-b);const pct=q=>frames.length?+frames[Math.min(frames.length-1,Math.floor(frames.length*q))].toFixed(1):null;
 return {elapsed:+(elapsed/1000).toFixed(2),frames:frames.length,p50:pct(.5),p95:pct(.95),p99:pct(.99),over50:frames.filter(n=>n>50).length,longTasks:tasks.length,maxLong:+Math.max(0,...tasks).toFixed(1)};
 },duration);}
async function cycle(p,count,index){
 const closeMs=[];
 async function waitClosed(){const start=Date.now();await p.waitForFunction(()=>document.querySelector('#modal')?.classList.contains('hidden')&&!document.querySelector('#modal').childElementCount&&!document.querySelector('.app-shell')?.inert,null,{timeout:30000});closeMs.push(Date.now()-start);}
 await p.locator('[data-page="storage"]').click();await p.locator('#denseDirectory').click();await p.locator('#denseDirectoryList').waitFor();
 const rows=p.locator('[data-dense-select]');assert.equal(await rows.count(),count);
 const target=rows.nth(index%count),uid=await target.getAttribute('data-dense-select');await target.click();
 await p.waitForFunction(uid=>document.querySelector('.room-dust.selected')?.dataset.dust===uid,uid);await waitClosed();
 await p.locator('#dustPopup [data-detail]:visible').first().click();await p.locator('#modal .pet-portrait').waitFor();
 await p.locator('#modal .close:visible').click();await waitClosed();
 await p.getByRole('button',{name:'모은 별',exact:true}).click();await p.waitForFunction(()=>!document.querySelector('.dust-room'));
 await p.getByRole('button',{name:'별의 은하계',exact:true}).click();await p.locator('.room-dust').first().waitFor();
 // Return to the same selected UID for comparable checkpoints.
 if(uid!=='1'){await p.locator('[data-page="storage"]').click();await p.locator('#denseDirectory').click();await p.locator('[data-dense-select="1"]').click();await p.waitForFunction(()=>document.querySelector('.room-dust.selected')?.dataset.dust==='1');await waitClosed();}
 await p.waitForTimeout(1500);
 const d=await p.evaluate(dom);assert.equal(d.stars,count);assert.equal(d.modal,0);assert.equal(d.modalHidden,true);assert.equal(d.inert,false);assert.equal(d.selected,'1');return closeMs;
}
async function run(count){
 const now=Date.now(),s=sceneState(normalizeScene({mode:'denseLife'}),now);s.dusts=s.dusts.slice(0,count);s.nextUid=51;
 for(const d of s.dusts){d.goldAt=now-120000;d.goldRemaining=1;d.goldBanked=0;d.pricedCycles=0;d.pricedUnits=0;d.sparkleDropDay=sparkleDay(now)-1;}
 dropDailySparkles(s,now,d=>roomSpot(s,d));
 const ctx=await browser.newContext({viewport:{width,height:844},isMobile:true,hasTouch:true});
 await ctx.route('**/*',r=>r.request().url().startsWith(target)?r.continue():r.abort());
 await ctx.addInitScript(s=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:false,visualEffects:true,language:'ko',introSeen:true}));}},s);
 const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(30000);const client=await ctx.newCDPSession(p);await client.send('Performance.enable');await client.send('HeapProfiler.enable');
 try{
  await p.goto(target);await p.waitForFunction(()=>!document.documentElement.classList.contains('booting'));if(await p.locator('#modal .close:visible').count())await p.locator('#modal .close:visible').click();await p.locator('.room-dust').first().waitFor();await p.waitForTimeout(3500);
  assert.equal(await p.locator('.room-dust').count(),count);const start=Date.now(),init=await snap(p,client);console.log('START '+JSON.stringify({count,seconds,interval,width,init}));
  const checkpoints=[];let i=0;
  do {
    const frame=await sample(p,Math.min(25000,Math.max(5000,interval*1000-12000)));
    const closeMs=await cycle(p,count,(i*7+1)%count);
    const expected=start+Math.min(seconds,++i*interval)*1000;const remain=expected-Date.now();if(remain>0)await p.waitForTimeout(remain);
    const after=await snap(p,client);assert.equal(after.dom.stars,count);assert.equal(after.dom.modal,0);assert.equal(after.dom.selected,'1');
    assert.deepEqual(errors,[]);const record={i,elapsed:+((Date.now()-start)/1000).toFixed(1),frame,closeMs,after};checkpoints.push(record);console.log('CHECK '+JSON.stringify({count,...record}));
  }while(Date.now()-start<seconds*1000);
  // Verify persisted identities and stored records survive reload without modifying a user save.
  const before=await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  await p.reload();await p.waitForFunction(()=>!document.documentElement.classList.contains('booting'));if(await p.locator('#modal .close:visible').count())await p.locator('#modal .close:visible').click();await p.locator('.room-dust').first().waitFor();await p.waitForTimeout(2000);
  const after=await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  assert.deepEqual(after.dusts.map(d=>[d.uid,d.id,d.xp,d.stored,d.readStories]),before.dusts.map(d=>[d.uid,d.id,d.xp,d.stored,d.readStories]));assert.equal(after.sparkles,before.sparkles);assert.equal(after.gold,before.gold);assert.deepEqual(after.starGifts,before.starGifts);assert.deepEqual(after.starTrips.stock,before.starTrips.stock);assert.deepEqual(errors,[]);
  const reload=await snap(p,client);console.log('RESULT '+JSON.stringify({count,seconds,width,init,checkpoints,reload,errors}));
 }finally{await ctx.close();}
}
try{console.log('BROWSER '+browser.version());for(const count of countList)await run(count);}finally{await browser.close();}
