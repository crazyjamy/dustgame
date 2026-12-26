// Compare a reference build with a candidate using isolated profiles, e.g.
// node scripts/check-fairy-style.mjs http://localhost:8801/ http://localhost:8802/
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';

const [reference,candidate]=process.argv.slice(2);
assert(reference&&candidate);
const browser=await chromium.launch({channel:'chrome'});
async function run(url,width,locale){
 const p=await browser.newPage({viewport:{width,height:812},locale,isMobile:width<700,hasTouch:width<700});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const s=createState(Date.now());
 s.roomLevel=30;s.fairyOwned=true;s.dusts[0].xp=4;s.dusts[0].goldAt=Date.now()-1000;
 for(let uid=2;uid<=50;uid++)s.dusts.push({...s.dusts[0],uid});
 s.nextUid=51;
 await p.addInitScript(([state,key,prefs])=>{
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
  localStorage.setItem(key,JSON.stringify(prefs));
 },[s,PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:true}]);
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');
 await p.waitForSelector('#fairyCollect [data-resting]');
 assert.equal(await p.locator('.room-dust').count(),50);
 const geometry=()=>p.evaluate(()=>{
  const box=el=>{
   const {x,y,width,height}=el.getBoundingClientRect();
   return [x,y,width,height];
  };
  return [...document.querySelectorAll('#main,#main > :first-child,#collectionPanel,#collectionPanel > *,#roomQuestGuide,#toast')].map(box);
 });
 const sizes=[await geometry()];
 if(width===375){
  const c=await p.context().newCDPSession(p);
  const updates=[];
  c.on('Tracing.dataCollected',({value})=>{
   for(const e of value)if(e.name==='UpdateLayoutTree'&&e.args.elementCount)updates.push(e.args.elementCount);
  });
  await c.send('Tracing.start',{categories:'devtools.timeline'});
  // Change the same SVG children as a face transition, without waiting for an idle turn.
  const elements=await p.evaluate(async()=>{
   const svgNS='http://www.w3.org/2000/svg';
   const faces=[...document.querySelectorAll('.dust-room svg[data-fairy] .fairy-expression')];
   if(faces.length!==3)throw Error('Missing portrait');
   for(let i=0;i<12;i++){
    await new Promise(requestAnimationFrame);
    const face=faces[i%3];
    const copy=[...face.children].map(el=>el.cloneNode(true));
    if(!copy.length)copy.push(document.createElementNS(svgNS,'g'));
    face.replaceChildren(...copy);
    face.getBoundingClientRect();
   }
   return document.querySelectorAll('*').length;
  });
  const done=new Promise(r=>c.once('Tracing.tracingComplete',r));
  await c.send('Tracing.end');await done;
  assert(updates.length>0);
  const large=updates.filter(n=>n>elements/2).length;
  console.log(JSON.stringify({elements,large,peak:Math.max(...updates)}));
  if(url===candidate)assert.equal(large,0);
 }
 await p.emulateMedia({reducedMotion:'reduce'});
 await p.click('.navigation [data-page=collection]');
 for(const tab of ['dust','sky','postcards','themes']){
  await p.click('[data-collection-tab='+tab+']');
  await p.waitForSelector('#collectionPanel > *');
  await p.evaluate(()=>document.fonts.ready);
  sizes.push(await geometry());
 }
 assert.deepEqual(errors,[]);
 await p.close();
 return sizes;
}
try{
 for(const [width,locale] of [[375,'ko'],[1280,'en']]){
  const before=await run(reference,width,locale);
  const after=await run(candidate,width,locale);
  assert.deepEqual(after,before);
  console.log('PASS',width,locale,'toast, guide, four collection tabs');
 }
}finally{await browser.close()}
