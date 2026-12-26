import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
for(const [width,locale,mode] of [[375,'ko',1],[390,'en',9],[360,'ko',24],[320,'ko',50]]){
 const p=await b.newPage({viewport:{width,height:812},hasTouch:true,isMobile:true,locale,reducedMotion:'no-preference'});
 p.setDefaultTimeout(12500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());s.fairyOwned=true;s.roomLevel=30;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()+120000;
 for(let i=2;i<=mode;i++)s.dusts.push({...s.dusts[0],uid:i});s.nextUid=mode+1;
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:true}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const ids=['#fairyCollect','#adventureDoor','#roomQuestGuide'];
 await p.waitForFunction(()=>document.querySelectorAll('.dust-room [data-resting]').length===3);
 await p.click('#roomQuestGuide');await p.waitForSelector('#goalPanel .guide-fairy');await p.waitForTimeout(600);await p.click('#modal .close');await p.waitForTimeout(300);
 const centers=async selectors=>p.evaluate(sel=>sel.map(id=>{const r=document.querySelector(id).getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}),selectors);
 const [moa,lumi,nari]=await centers(ids);
 const read=()=>p.evaluate(()=>[...document.querySelectorAll('[data-watching]')].map(el=>[el.dataset.fairy,el.dataset.mood,getComputedStyle(el.querySelector('.fairy-eyes')).translate,getComputedStyle(el.querySelector('.fairy-attitude')).rotate]));
 const client=await p.context().newCDPSession(p);
 const touch=(type,x,y)=>client.send('Input.dispatchTouchEvent',{type,touchPoints:x===undefined?[]:[{x,y,id:1}]});
 const first='.room-dust.selected';
 const arm=p.locator('#fairyCollect [data-moa-rig] [data-joint="armL"]');
 const original=await arm.getAttribute('d');
 const [star]=await centers([first]);
 console.log(width,'room',mode,await p.locator('.room-dust').count());
 await touch('touchStart',...star);
 await touch('touchMove',star[0]-30,star[1]-15);
 for(const [point,id,anim] of [[lumi,'keeper','lumi-shelter'],[nari,'nari','nari-guide-light'],[moa,'fairy','moa-reach-star']]){
  await touch('touchMove',point[0]-55,point[1]);
  await p.waitForTimeout(400);
  const near=await p.evaluate(()=>[...document.querySelectorAll('[data-near-star]')].map(el=>[el.dataset.fairy,el.getAnimations({subtree:true}).map(a=>a.animationName)]));
  assert.deepEqual(near.map(x=>x[0]),[id]);
  assert(near[0][1].includes(anim),anim);
  if(id==='fairy')assert.notEqual(await arm.getAttribute('d'),original);
  if(process.env.SHOTS&&width===375)await p.screenshot({path:process.env.SHOTS+'/near-'+id+'.png'});
 }
 await touch('touchMove',moa[0]-75,moa[1]);
 await p.waitForTimeout(450);
 assert.deepEqual((await read()).map(v=>v[0]),['fairy']);
 const middle=(moa[1]+nari[1])/2;
 for(let i=0;i<10;i++){
  await touch('touchMove',moa[0]-58,middle+(i%2?2:-2));
  assert.deepEqual((await read()).map(v=>v[0]),['fairy']);
 }
 await touch('touchMove',nari[0]-58,nari[1]);
 await p.waitForTimeout(220);console.log(width,moa,nari,await centers(['.moving-item']),await read());
 assert.deepEqual((await read()).map(v=>v[0]),['nari']);
 await touch('touchCancel');
 await p.waitForTimeout(550);
 assert.equal(await p.locator('[data-near-star]').count(),0);
 assert.deepEqual(await read(),[]);
 assert.equal(await arm.getAttribute('d'),original);
 assert.equal(await p.locator('.moving-item').count(),0);
 assert.deepEqual(errors,[]);
 console.log(width,'PASS');
 await p.close();}
}finally{await b.close()}
