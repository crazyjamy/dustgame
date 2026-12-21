// Optional browser QA: npm run build:web; serve web/dist on port 8793.
// Requires Playwright with Chromium installed separately; node tests/qa/bond-final-soak.mjs.
// COUNTS=9,24,50 SECONDS_PER=60 CYCLES=5; QA_URL and CHROMIUM_PATH optional.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from '../../web/dev-trip-scenes.mjs';
import {roomSpot} from '../../web/dust-life.mjs';
import {dropDailySparkles,sparkleDay} from '../../web/daily-sparkles.mjs';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const target=process.env.QA_URL||'http://127.0.0.1:8793/',countList=(process.env.COUNTS||'9,24,50').split(',').map(Number),seconds=Number(process.env.SECONDS_PER||60),cycles=Number(process.env.CYCLES||5);
if(!['127.0.0.1','localhost'].includes(new URL(target).hostname))throw new Error('Use a local test build so production saves are never affected');
if(!countList.every(n=>Number.isInteger(n)&&n>=2&&n<=50)||!Number.isFinite(seconds)||seconds<=0||!Number.isInteger(cycles)||cycles<1)throw new Error('Invalid QA parameters');
const executablePath=process.env.CHROMIUM_PATH;
const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{})});
const measureDom=()=>{const room=document.querySelector('.dust-room'),modal=document.querySelector('#modal');return {dom:document.querySelectorAll('*').length,room:room?.querySelectorAll('*').length??0,stars:room?.querySelectorAll('.room-dust').length??0,modal:modal?.querySelectorAll('*').length??0,modalHidden:modal?.classList.contains('hidden'),gold:room?.querySelectorAll('.gold-slot').length??0,drops:room?.querySelectorAll('.daily-sparkle').length??0,animations:room?.getAnimations({subtree:true}).filter(a=>a.playState==='running').length??0,docAnimations:document.getAnimations().filter(a=>a.playState==='running').length,selected:room?.querySelector('.room-dust.selected')?.dataset.dust,shadowLoops:room?[...room.querySelectorAll('.room-dust .dust-shadow')].filter(e=>getComputedStyle(e).animationName==='shadow-breathe').length:0,activeBubbles:room?[...room.querySelectorAll('.life-bubble')].filter(x=>x.textContent&&getComputedStyle(x).display!=='none'&&getComputedStyle(x).opacity!=='0').length:0};};
async function heap(p,client,collect=false){if(collect)await client.send('HeapProfiler.collectGarbage');const metrics=Object.fromEntries((await client.send('Performance.getMetrics')).metrics.map(x=>[x.name,x.value])),dom=await client.send('Memory.getDOMCounters');return {jsHeapMB:Math.round(metrics.JSHeapUsedSize/1048576*100)/100,heapTotalMB:Math.round(metrics.JSHeapTotalSize/1048576*100)/100,documents:dom.documents,nodes:dom.nodes,listeners:dom.jsEventListeners};}
async function run(count){
 const now=Date.now(),s=sceneState(normalizeScene({mode:'denseLife'}),now);s.dusts=s.dusts.slice(0,count);s.nextUid=51;
 for(const d of s.dusts){d.goldAt=now-120000;d.goldRemaining=1;d.goldBanked=0;d.pricedCycles=0;d.pricedUnits=0;d.sparkleDropDay=sparkleDay(now)-1;}
 dropDailySparkles(s,now,d=>roomSpot(s,d));
 const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});await ctx.route('**/*',r=>r.request().url().startsWith(target)?r.continue():r.abort());
 await ctx.addInitScript(s=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:false,visualEffects:true,language:'ko',introSeen:true}));}},s);
 const p=await ctx.newPage(),errs=[];p.on('pageerror',e=>errs.push(e.message));p.setDefaultTimeout(15000);
 const client=await ctx.newCDPSession(p);await client.send('Performance.enable');await client.send('HeapProfiler.enable');
 try{
 await p.goto(target);await p.waitForFunction(()=>!document.documentElement.classList.contains('booting'));
 if(await p.locator('#modal .close:visible').count())await p.locator('#modal .close:visible').click();
 await p.locator('.room-dust').first().waitFor();await p.waitForTimeout(3500);
 assert.equal(await p.locator('.room-dust').count(),count);
 const init={dom:await p.evaluate(measureDom),heap:await heap(p,client,true)};console.log('START '+JSON.stringify({count,init}));
 if(count>9){
   const shadows=await p.locator('.room-dust .dust-shadow').evaluateAll(es=>es.map(e=>({active:!!e.closest('.room-dust.selected,.room-dust.live-emotion,.room-dust.rubbing,.room-dust.happy'),animation:getComputedStyle(e).animationName})));
   assert.equal(shadows.length,count);assert.ok(shadows.some(x=>x.active&&x.animation==='shadow-breathe'));assert.ok(shadows.every(x=>x.active||x.animation==='none'));
 }
 const idle=await p.evaluate(async seconds=>{
 const room=document.querySelector('.dust-room');let frames=[],longTasks=[],mutations=0,starMutations=0,samples=[],running=true,last=performance.now(),start=last;
 const snap=()=>({at:Math.round((performance.now()-start)/1000),dom:document.querySelectorAll('*').length,room:room.querySelectorAll('*').length,animations:room.getAnimations({subtree:true}).filter(a=>a.playState==='running').length,stars:room.querySelectorAll('.room-dust').length,heapMB:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576*100)/100:null});
 const mo=new MutationObserver(recs=>{mutations+=recs.length;starMutations+=recs.filter(r=>r.target.closest?.('.room-dust')||r.target.parentElement?.closest('.room-dust')).length;});mo.observe(room,{attributes:true,childList:true,subtree:true,characterData:true});
 let po;try{po=new PerformanceObserver(list=>longTasks.push(...list.getEntries().map(e=>e.duration)));po.observe({entryTypes:['longtask']});}catch{}
 const frame=t=>{if(!running)return;frames.push(t-last);last=t;requestAnimationFrame(frame);};requestAnimationFrame(frame);samples.push(snap());const timer=setInterval(()=>samples.push(snap()),10000);
 await new Promise(r=>setTimeout(r,seconds*1000));running=false;clearInterval(timer);samples.push(snap());mo.disconnect();po?.disconnect();frames=frames.filter(x=>x>0).sort((a,b)=>a-b);
 const percentile=q=>Math.round(frames[Math.min(frames.length-1,Math.floor(frames.length*q))]*10)/10;
 return {elapsed:Math.round((performance.now()-start)/1000),samples,mutations,starMutations,frames:frames.length,p50:percentile(.5),p95:percentile(.95),p99:percentile(.99),max:Math.round(frames.at(-1)),over50:frames.filter(x=>x>50).length,longTasks:longTasks.length,maxLong:Math.round(Math.max(0,...longTasks))};
 },seconds);
 const afterIdle={dom:await p.evaluate(measureDom),heap:await heap(p,client,true)};console.log('IDLE '+JSON.stringify({count,idle,afterIdle}));
 const transitions=[];
 for(let i=0;i<cycles;i++){
   await p.locator('[data-page="storage"]').click();await p.locator('#denseDirectory').click();await p.locator('#denseDirectoryList').waitFor();
   const rows=await p.locator('[data-dense-select]').count();assert.equal(rows,count);
   const last=p.locator('[data-dense-select]').nth(i%count);const uid=await last.getAttribute('data-dense-select');await last.click();
   await p.waitForFunction(uid=>document.querySelector('.room-dust.selected')?.dataset.dust===uid,uid);
   await p.locator('#dustPopup [data-detail]:visible').first().click();await p.locator('#modal .pet-portrait').waitFor();
   await p.locator('#modal .close:visible').click();await p.locator('#modal.hidden').waitFor({state:'attached'});
   await p.getByRole('button',{name:'모은 별',exact:true}).click();await p.waitForFunction(()=>!document.querySelector('.dust-room'));
   await p.getByRole('button',{name:'별의 은하계',exact:true}).click();await p.locator('.room-dust').first().waitFor();await p.waitForTimeout(450);
   const dom=await p.evaluate(measureDom);assert.equal(dom.stars,count);assert.equal(dom.modal,0);
   transitions.push({i:i+1,dom,heap:await heap(p,client,true)});
   console.log('CYCLE '+JSON.stringify({count,...transitions.at(-1)}));
 }
 assert.deepEqual(errs,[]);
 console.log('RESULT '+JSON.stringify({count,seconds,cycles,init,idle,afterIdle,transitions,errors:errs}));
 }finally{await ctx.close();}
}
try{console.log('BROWSER '+browser.version());for(const count of countList)await run(count);}finally{await browser.close();}
