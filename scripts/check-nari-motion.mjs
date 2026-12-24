// Run from the game root, optionally passing the preview URL. Isolated saves only.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {resolve} from 'node:path';
import {createState} from '../web/dust-engine.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {readRoomMemory} from '../web/room-memory.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,height,locale,mode] of [[320,568,'ko','normal'],[375,812,'en','normal'],[390,844,'ko','first'],[375,812,'ko','earned'],[390,844,'ko','reduce'],[375,740,'en','simple'],[1280,820,'en','normal']]){
  const p=await browser.newPage({viewport:{width,height},locale,hasTouch:width<500,isMobile:width<500,reducedMotion:mode==='reduce'?'reduce':'no-preference'});
  p.setDefaultTimeout(12000);
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await p.route('**/*',route=>{
   const u=new URL(route.request().url());
   if(u.host!=='design.test')return route.abort();
   return route.fulfill({path:resolve('web','.'+u.pathname),...(u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{})}).catch(()=>route.abort());
  });
  const s=createState(Date.now());
  if(mode==='earned'){
   Object.assign(s.dusts[0],{xp:2,readStories:[0]});
  }else if(mode!=='first'){
   Object.assign(s,{roomLevel:3,gold:100,adventureCount:1,fairyOwned:true});
   Object.assign(s.dusts[0],{xp:2,readStories:[0]});
   s.collectionBook.target='soot';assert.ok(claimFurnitureQuest(s,'rug').ok);
   readRoomMemory(s,0);readRoomMemory(s,1);
  }
  await p.addInitScript(([key,prefs,state])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
  },[PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:mode!=='simple'},s]);
  await p.goto(process.argv[2]||'http://design.test/index.html');
  await p.click('#beginPlaying');await p.click('#roomQuestGuide');
  const guide=p.locator('#nari-panel-today #goalPanel .guide-intro .guide-fairy');
  await guide.waitFor();
  const snapshot=()=>guide.evaluate(el=>{
   const q=sel=>el.querySelector(sel);
   const rect=node=>{const {x,y,width,height}=node.getBoundingClientRect();return [x,y,width,height]};
   const shade=getComputedStyle(el,'::before');
   return {shadow:[shade.backgroundImage,shade.pointerEvents,+shade.opacity,shade.scale],layout:[el,el.parentElement.querySelector('h3'),el.closest('#goalPanel').querySelector('button')].map(rect),
    rings:[...el.querySelectorAll('.nari-ring')].map(r=>getComputedStyle(r).rotate),
    smile:getComputedStyle(q('.fairy-joy')).display==='none'?0:+getComputedStyle(q('.fairy-joy')).opacity,
    names:el.getAnimations({subtree:true}).map(a=>a.animationName).filter(Boolean)};
  });
  const animated=mode!=='reduce'&&mode!=='simple';
  await p.waitForTimeout(530);
  const start=await snapshot();
  if(process.env.SHOTS)await p.screenshot({path:resolve(process.env.SHOTS,width+'-'+mode+'-intro.png')});
  if(animated){
   assert.equal(start.smile,1);
   assert.equal(start.names.includes('nari-card-wave'),mode!=='earned');
   if(mode==='earned'){
    assert.ok(await guide.evaluate(el=>el.closest('.is-earned')!==null));
    assert.equal(await guide.evaluate(el=>getComputedStyle(el).transform),'none');
   }
   for(const name of ['guide-breath','nari-card-float','nari-roll','fairy-blink'])assert.ok(start.names.includes(name),name);
   assert.equal(start.names.filter(x=>x==='nari-orbit').length,2);
  }else assert.deepEqual(start.names,[]);
  await p.waitForTimeout(1250);
  const end=await snapshot();
  assert.deepEqual(start.layout,end.layout);
  assert.match(start.shadow[0],/radial-gradient/);
  assert.equal(start.shadow[1],'none');
  if(animated){
   assert.ok(start.names.includes('nari-card-shadow'));
   assert.ok(start.shadow[2]>end.shadow[2] && +start.shadow[3]>+end.shadow[3]);
  }else assert.deepEqual(end.shadow.slice(2),[1,'none']);
  assert.equal(end.smile,0);
  assert.equal(end.rings[0],end.rings[1]);
  if(animated)assert.notEqual(start.rings[0],end.rings[0]);
  if(process.env.SHOTS)await p.screenshot({path:resolve(process.env.SHOTS,width+'-'+mode+'-rest.png')});
  if(mode==='normal'){
   await p.click('#goalPanel [data-nari-next]');await p.waitForTimeout(570);
   assert.equal((await snapshot()).smile,0);
  }
  await p.click('#modal .close');
  await p.locator('#modal.hidden').waitFor({state:'attached'});
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({width,height,locale,mode,portrait:start.layout[0],shade:[start.shadow.slice(2),end.shadow.slice(2)],ring:[start.rings,end.rings],stable:true}));
  await p.close();
 }
}finally{await browser.close()}
