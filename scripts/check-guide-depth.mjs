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
  const ground=art.querySelector('.guide-ground');
  const lift=art.querySelector('.guide-lift');
  const [shade]=ground.getAnimations(),[body]=lift.getAnimations();
  const center=el=>{const r=el.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]};
  const sample=f=>{
   for(const a of [shade,body])if(a){a.pause();a.currentTime=f*a.effect.getTiming().duration}
   return {anchor:center(ground),button:center(button),y:center(lift)[1],opacity:+getComputedStyle(ground).opacity};
  };
  return {id,visible:getComputedStyle(ground).display,pointer:getComputedStyle(ground).pointerEvents,
   cycles:[shade,body].map(a=>a?.effect.getTiming().duration||0),low:sample(0),high:sample(id==='#roomQuestGuide'?.29:.5)};
 }),ids);
 const still=mode==='reduce'||mode==='simple';
 for(const {id,visible,pointer,cycles,low,high} of results){
  assert.equal(visible,'inline');assert.equal(pointer,'none');
  assert.deepEqual(low.button,high.button);
  assert.ok(low.anchor.every((v,i)=>Math.abs(v-high.anchor[i])<.1),id);
  if(still){assert.deepEqual(cycles,[0,0]);assert.deepEqual(low,high)}
  else{
   assert.ok(cycles[0]>0 && cycles[0]===cycles[1],id);
   assert.ok(high.y<low.y && high.opacity<low.opacity,id);
  }
 }
 if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+width+'.png'});
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({width,locale,mode,results}));
 await p.close();
}));}finally{await b.close()}
