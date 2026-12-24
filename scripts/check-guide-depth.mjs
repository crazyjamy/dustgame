import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
const b=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://localhost:8531/index.html';
const run=process.argv[2]?'live':'local';
try{
await Promise.all([[375,'ko','normal'],[1280,'en','normal'],[320,'ko','reduce'],[390,'en','simple']].map(async ([width,locale,mode])=>{
 const p=await b.newPage({viewport:{width,height:812},hasTouch:width<600,isMobile:width<600,locale,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
 p.setDefaultTimeout(12500);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());s.fairyOwned=true;s.roomLevel=30;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()+120000;
 await p.addInitScript(([s,key,prefs])=>{if(!localStorage.getItem('tiny-dust-club-v1')){localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));localStorage.setItem(key,JSON.stringify(prefs))}},[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'}]);
 if(run==='local')await p.route('**/*',r=>{const u=new URL(r.request().url());return u.hostname==='localhost'?r.fulfill({path:'web'+u.pathname,...u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{}}):r.abort()});
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 const ids=['#fairyCollect','#adventureDoor','#roomQuestGuide'];
 await p.waitForFunction(()=>document.querySelectorAll('.dust-room [data-resting]').length===3);
 const results=await p.evaluate(ids=>ids.map(id=>{
  const button=document.querySelector(id);
  const art=button.querySelector('.fairy-art');
  const lift=art.querySelector('.guide-lift');
  const motions=lift.getAnimations();
  const parts=art.getAnimations({subtree:true});
  const torso=art.querySelector('.guide-torso');
  const jointNames=parts.map(a=>a.animationName).filter(name=>/^(lumi-(peek|flutter|kick)|nari-(glance|ponder|reach))$/.test(name));
  let attached=true;
  const center=el=>{const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]};
  const sample=t=>{
   for(const a of parts){a.pause();a.currentTime=t}
   if(torso){
    const r=torso.getBoundingClientRect();
    for(const el of art.querySelectorAll('.guide-foot-left,.guide-foot-right,.guide-head>path:first-child')){
     const b=el.getBoundingClientRect();
     attached&&=b.top<r.bottom && b.bottom>r.top && b.right>r.left && b.left<r.right;
    }
   }
   const m=lift.getCTM(),v=art.getCTM();
   const pt=new DOMPoint(28,26).matrixTransform(v.inverse().multiply(m));
   return [pt.x-28,pt.y-26,...center(button)];
  };
  const frames=Array.from({length:41},(_,i)=>sample(i*250));
  const range=frames[0].map((_,i)=>Math.max(...frames.map(f=>f[i]))-Math.min(...frames.map(f=>f[i])));
  return {id,jointNames,attached,ground:!!art.querySelector('.guide-ground'),cycles:motions.map(a=>a.effect.getTiming().duration),range};
 }),ids);
 const still=mode==='reduce'||mode==='simple';
 for(const {id,jointNames,attached,ground,cycles,range} of results){
  assert.ok(attached,id);
  const expected=id==='#adventureDoor'?['lumi-peek','lumi-flutter','lumi-kick','lumi-kick']:
   id==='#roomQuestGuide'?['nari-ponder','nari-glance','nari-reach']:[];
  assert.deepEqual(jointNames.sort(),still?[]:expected.sort());
  assert.equal(ground,false);
  assert.deepEqual(range.slice(2),[0,0]);
  if(still){assert.deepEqual(cycles,[]);assert.deepEqual(range,[0,0,0,0])}
  else{
   assert.equal(cycles.length,2);assert.notEqual(cycles[0],cycles[1]);
   assert.ok(range[0]>4 && range[0]<8 && range[1]>3 && range[1]<6,JSON.stringify({id,range}));
  }
 }
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'.png'});
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({width,locale,mode,results}));
 await p.close();
}));}finally{await b.close()}
