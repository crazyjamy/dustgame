// Exercise the real room scheduler. Fast-forward only the browser clock between turns.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
import {gestureActions} from '../web/fairy-motion.mjs';

const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale] of [[375,'ko'],[1280,'en']]){
  const p=await browser.newPage({viewport:{width,height:812},locale,isMobile:width===375,hasTouch:width===375});
  const errors=[];p.on('pageerror',err=>errors.push(err.message));
  const now=Date.now(),s=createState(now);
  s.roomLevel=30;s.fairyOwned=true;s.dusts[0].xp=4;s.dusts[0].goldAt=now-1000;
  await p.addInitScript(([state,key,prefs])=>{
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
   localStorage.setItem(key,JSON.stringify(prefs));
  },[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:true}]);
  await p.clock.install({time:now});
  await p.goto(process.argv[2]||'http://127.0.0.1:8797/',{waitUntil:'domcontentloaded'});
  await p.click('#beginPlaying');
  await p.waitForSelector('#fairyCollect [data-resting]');
  const seen={fairy:new Set(),keeper:new Set(),nari:new Set()};
  const complete=()=>Object.values(seen).every(poses=>poses.size===gestureActions.length);
  for(let i=0;i<55&&!complete();i++){
   await p.clock.fastForward(i===0?8300:6700);
   await p.clock.runFor(90);
   const frame=await p.locator('.dust-room svg[data-fairy][data-gesture]').evaluateAll(svgs=>svgs.map(svg=>{
    const r=svg.getBoundingClientRect(),button=svg.closest('button');
    return [svg.dataset.fairy,svg.dataset.gesture,button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)),!!button.dataset.badge];
   }));
   for(const [id,action,visible,badge] of frame){
    assert(visible,id+' '+action);
    if(id==='fairy')assert(badge);
    assert(gestureActions.includes(action));
    seen[id].add(action);
   }
  }
  for(const [id,poses] of Object.entries(seen)){
   assert.deepEqual(poses,new Set(gestureActions),id);
   console.log('PASS',width,locale,id,[...poses].join(','));
  }
  assert.deepEqual(errors,[]);
  await p.close();
 }
}finally{await browser.close()}
