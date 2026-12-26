import {chromium} from 'playwright-core';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
await Promise.all([[375,'ko','batch'],[1280,'en','batch'],[320,'ko','reduce'],[390,'en','simple'],[360,'ko','single']].map(async ([width,locale,mode])=>{
 const p=await b.newPage({viewport:{width,height:812},locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 p.setDefaultTimeout(12500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());s.fairyOwned=true;s.roomLevel=30;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()-1000;
 s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;const t=Date.now()-30000;s.adventures=[{uid:2,route:'bookshelf',start:t,end:t+20000}];
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const moa=p.locator('#fairyCollect');
 await p.locator('#fairyCollect [data-mood=joy]').waitFor();
 const box=await moa.boundingBox();
 const before=await p.locator('#gold').innerText();
 const shot=async label=>{
  if(process.env.SHOTS)await p.screenshot({path:resolve(process.env.SHOTS,width+'-'+label+'.png')});
 };
 const checkPose=async action=>{
  const pose=await moa.evaluate(btn=>{
   const svg=btn.querySelector('.comet-moa');
   const rest=svg.querySelector('[data-moa-rest]:not([display="none"])');
   const joints={body:'torso',crown:'head','foot-left':'footL','foot-right':'footR'};
   const bounds=name=>(rest?rest.querySelector('[data-joint="'+joints[name]+'"]'):svg.querySelector('.moa-'+name)).getBoundingClientRect();
   const body=bounds('body'),crown=bounds('crown');
   const joined=['foot-left','foot-right'].every(name=>{
    const r=bounds(name);
    return r.top<body.bottom && r.left<body.right && r.right>body.left;
   });
   const motions=(rest||svg.querySelector('.fairy-pose')).getAnimations({subtree:true}).map(a=>a.animationName);
   return {newRest:!!rest,joined,height:crown.height/svg.getBoundingClientRect().height,motions};
  });
  assert.ok(pose.joined && pose.height>.6,JSON.stringify(pose));
  const moving=!['simple','reduce'].includes(mode);
  assert.equal(pose.newRest,!(action&&mode!=='single'));
  assert.equal(pose.motions.filter(n=>n==='moa-paddle').length,moving?2:0);
  assert.equal(pose.motions.includes('moa-peek'),moving);
  assert.equal(pose.motions.includes('moa-embrace'),action&&mode==='batch');
 };
 await checkPose(false);await shot('ready');
 const sample=()=>p.evaluate(()=>{
 const m=document.querySelector('#fairyCollect svg'),g=document.querySelector('.currency-gain');
 return {mood:m.dataset.mood,shade:getComputedStyle(m.querySelector('.moa-warm')).stopColor,
 anim:m.getAnimations({subtree:true}).filter(a=>a.animationName==='moa-glint').length,
 gap:g?m.getBoundingClientRect().left-g.getBoundingClientRect().right:null,
 gold:document.querySelector('#gold').textContent,disabled:m.closest('button').disabled};
 });
 if(mode==='single'){const coin=await p.locator('[data-collect-gold]').first().boundingBox();await p.mouse.click(coin.x+coin.width/2,coin.y+coin.height/2)}else await moa.click();
 if(mode!=='single')await p.locator('#fairyCollect [data-mood=proud]').waitFor();
 // Read the shorter-lived amount before waiting for the arm gesture.
 const gain=await sample();
 if(mode!=='single')assert.ok(gain.gap!==null&&gain.gap>=0);
 await p.waitForTimeout(590);
 const peak=await sample();
 console.log(run,width,mode,JSON.stringify(peak));
 await checkPose(true);await shot('hug');
 assert.equal(peak.mood,mode==='single'?'calm':'proud');
 assert.equal(peak.anim,mode==='batch'?1:0);
 if(mode!=='single'){assert.notEqual(peak.shade,'rgb(195, 123, 137)')}
 assert.equal(peak.disabled,true);assert.notEqual(peak.gold,before);
 await p.mouse.click(box.x+box.width/2,box.y+box.height/2);
 await p.waitForTimeout(580);await checkPose(true);await shot('open');
 await p.waitForTimeout(2070);await checkPose(false);await shot('rest');
 const after=await sample();
 assert.equal(after.gold,peak.gold);assert.equal(after.mood,'calm');assert.equal(after.shade,'rgb(195, 123, 137)');
 assert.deepEqual(await moa.boundingBox(),box);
 if(width===375){
 await p.reload({waitUntil:'domcontentloaded'});
 await p.locator('#fairyCollect [data-mood]').waitFor();
 assert.equal((await sample()).gold,peak.gold);
 assert.notEqual((await sample()).mood,'proud');
 }
 assert.deepEqual(errors,[]);
 console.log(width,'PASS');
}));
}finally{await b.close()}
