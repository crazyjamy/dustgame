import {chromium} from 'playwright-core';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8735/';
const b=await chromium.launch({channel:'chrome'});
try{
 for(const width of [390,320,430,1280]){
 const p=await b.newPage({viewport:{width,height:width===320?568:844},hasTouch:true,isMobile:width<1000,reducedMotion:width===430?'reduce':'no-preference'});
 p.setDefaultTimeout(18000);
 const errors=[];p.on('pageerror',e=>{console.log(e.message);errors.push(e.message)});
 await p.route('**/*',r=>r.request().url().startsWith(url)&&r.request().method()==='GET'?r.continue():r.abort());
 const snap=async label=>p.screenshot({path:(process.env.CAPTURE_DIR||'/tmp')+'/'+width+'-one-'+label+'.png'});
 await p.goto(url,{waitUntil:"domcontentloaded"});await p.tap('#beginPlaying');await p.waitForTimeout(700);await snap('new');
 const key='tiny-dust-club-v1';
 const saved=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 const c=await p.context().newCDPSession(p);
 const finger=(phase,x,y)=>c.send('Input.dispatchTouchEvent',{type:'touch'+phase,touchPoints:phase==='End'?[]:[{x,y,id:0}]});
 const solo=p.locator('.room-dust').first();
 const bubble=solo.locator('.life-bubble');
 const speechBox=()=>solo.evaluate(el=>{
  const star=el.getBoundingClientRect(),b=el.querySelector('.life-bubble').getBoundingClientRect();
  const hits=[...document.querySelectorAll('.birth-glow,.birth-slot,.birth-glow small,.galaxy-portal')].some(item=>{
   const r=item.getBoundingClientRect();
   return b.left<r.right&&b.right>r.left&&b.bottom>r.top&&b.top<r.bottom
  });
  return {above:b.bottom<star.top+star.height/2,dx:b.left+b.width/2-star.left-star.width/2,dy:b.bottom-star.top,hits}
 });
 const firstSpeech=await speechBox();
 assert(await bubble.isVisible()&&firstSpeech.above&&!firstSpeech.hits&&Math.abs(firstSpeech.dx)<2,JSON.stringify(firstSpeech));
 if(width<1200){
  await finger('Start',170,200);await finger('Move',130,200);await p.waitForTimeout(70);
  const during=await speechBox();
  assert(Math.abs(firstSpeech.dx-during.dx)<2&&Math.abs(firstSpeech.dy-during.dy)<2,'greeting follows the star');
  await finger('Move',170,200);await finger('End');await p.waitForTimeout(250)
 }
 const uid=await solo.getAttribute('data-dust');
 const r=await solo.boundingBox(),x0=r.x+r.width/2,y0=r.y+r.height/2;
 await finger('Start',x0,y0);await p.waitForTimeout(760);
 await finger('Move',x0+38,y0-24);await p.waitForTimeout(100);await finger('End');
 await p.waitForTimeout(350);
 const moved=await saved();
 assert(moved.roomPositions.dust[uid],'long-press placement');
 assert.equal(moved.oneSky.dust[uid],1);
 await p.reload();await p.waitForTimeout(600);
 assert.deepEqual((await saved()).roomPositions.dust[uid],moved.roomPositions.dust[uid]);
 const field=p.locator('.one-sky'),slider=p.locator('.sky-pan'),birth=p.locator('.birth-glow');
 const progress=()=>field.evaluate(el=>Number(el.style.getPropertyValue('--sky-progress')));
 const wide=width>=1200;
 assert.equal(await p.locator('[data-pan-sky]').count(),0);
 assert.equal(await slider.isVisible(),!wide);
 const beacon=p.locator('.topbar .sky-beacon');
 const brightness=()=>beacon.evaluate(el=>Number(getComputedStyle(el).opacity));
 assert.equal(await field.locator('.sky-pan').count(),0);
 assert.equal(await brightness(),0);
 assert.equal(await slider.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
 const arc=p.locator('.galaxy-sky .planet-arc');
 const peak=async()=>{const r=await arc.boundingBox();return r.x+r.width/2};
 const centered=async()=>assert(Math.abs(await peak()-width/2)<1);
 await centered();
 assert((await arc.boundingBox()).width>=width*3);
 const birthBox=await birth.boundingBox(),start=birthBox.x,bx=start+birthBox.width/2,by=birthBox.y+birthBox.height/2;
 const site=field.locator('.birth-glow,.birth-slot');
 const positionsOfSite=()=>site.evaluateAll(els=>els.map(el=>el.getBoundingClientRect().x));
 const original=await positionsOfSite();
 assert.equal(await bubble.isVisible(),false,'no second greeting on reload');
 assert.equal(original.length,4);
 await finger('Start',bx,by);await finger('Move',bx-52,by);await p.waitForTimeout(80);
 assert.equal(await birth.isVisible(),true);
 const shifted=await positionsOfSite();
 assert(shifted.every((left,i)=>Math.abs(left-original[i]+(wide?0:52))<2));
 if(!wide){
  await p.waitForTimeout(100);
  assert.equal(await brightness(),1);
  const line=await beacon.locator('span').boundingBox(),bar=await p.locator('.topbar').boundingBox();
  assert(Math.abs(line.y-bar.y-bar.height)<2);
  assert(await beacon.locator('span').evaluate(el=>parseFloat(getComputedStyle(el,'::after').left)>el.clientWidth/3));
  await snap('beacon')
 }
 await finger('End');await p.waitForTimeout(250);
 assert.equal(await birth.isVisible(),true);
 assert.equal(!!(await saved()).pending,false);
 assert.equal((await saved()).dusts.length,1);
 assert(Math.abs((await birth.boundingBox()).x-start+(wide?0:52))<2);
 if(!wide){
  // The site stays lit during pauses. Only pickup buttons are hidden.
  const track=await slider.boundingBox(),cx=track.x+track.width/2,cy=track.y+5;
  await p.mouse.move(cx,cy);await p.mouse.down();
  for(const dx of [3,-3,0]){
   await p.mouse.move(cx+dx,cy);await p.waitForTimeout(320);
   assert.equal(await birth.isVisible(),true);
   assert.equal(await field.locator('.birth-slot:visible').count(),3);
   assert.equal(await field.locator('.daily-sparkle-drops:visible').count(),0)
  }
  await p.mouse.up();await p.waitForTimeout(1150);
  assert.equal(await brightness(),0);
  assert.equal(await slider.evaluate(el=>getComputedStyle(el).pointerEvents),'none');
  assert.equal(await birth.isVisible(),true);
  if(width===390){
   await slider.fill('75');await p.waitForTimeout(350);
   const edge=await birth.boundingBox();
   assert(edge.x<0&&edge.x+edge.width>0&&await birth.isVisible());
   await snap('edge')
  }
  await slider.press('End');await p.waitForTimeout(350);
  assert(await site.evaluateAll(els=>els.every(el=>el.getBoundingClientRect().right<=0)));
  assert.equal(await bubble.isVisible(),false,'no orphan speech at the edge');
  await snap('right');
  const travel=width===430?0:width*.385;
  assert(Math.abs(await peak()-(width/2-travel))<1);
  await slider.press('Home');await p.waitForTimeout(250);
  assert(Math.abs(await peak()-(width/2+travel))<1);
  await slider.fill('50');await p.waitForTimeout(350);
  assert.equal(await bubble.isVisible(),false,'panning back must not repeat the greeting');
  assert.equal(await birth.isVisible(),true);
 }
 await centered();
 if(width===390){
  await p.tap('.birth-slot.is-group');
  await p.locator('[data-pick="group"]:not(.is-empty)').first().tap();
  await p.tap('#placeMix');await p.waitForTimeout(550);
  assert.match(await birth.innerText(),/고른 재료로 만나기/);
  await finger('Start',bx,by);await finger('Move',bx+64,by);await p.waitForTimeout(180);
  assert.equal(await field.locator('.birth-slot.is-set:visible').count(),1);
  assert(Math.abs((await birth.boundingBox()).x-start-64)<2);
  await snap('matching');await finger('End');await p.waitForTimeout(450);
  assert.equal(!!(await saved()).pending,false);
  assert.equal((await saved()).dusts.length,1);
  assert.match(await birth.innerText(),/고른 재료로 만나기/)
 }
 const s=sceneState(normalizeScene({mode:'zones',star:'lemon'}));
 s.roomLevel=31;
 for(let i=s.dusts.length;i<62;i++)s.dusts.push({...structuredClone(s.dusts[0]),uid:i+1,stored:false});
 s.nextUid=63;s.selectedUid=2;
 await p.evaluate(({s,width})=>{
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({...JSON.parse(localStorage.getItem('tiny-dust-settings-v1')),version:1,volume:35,visualEffects:true,language:width>400?'en':'ko',started:true}));
 },{s,width});
 await p.reload();await p.waitForTimeout(900);await snap('dense');
 console.log(width,await p.locator('.one-sky').count(),await p.locator('.room-dust').count(),await p.locator('.room-dust:not([data-beyond])').count());
 assert.equal(await p.locator('.room-dust').count(),50);
 assert.equal(await p.locator('[data-zones]').count(),0);
 assert.deepEqual(await p.evaluate(k=>JSON.parse(localStorage.getItem(k+':pre-one-sky')),key),JSON.parse(JSON.stringify(s)));
 const box=await p.locator('.room-dust.selected').boundingBox();
 const a=box.x+box.width/2,y=box.y+box.height/2;

 const before=await progress(),positions=(await saved()).roomPositions;
 await finger('Start',a,y);await finger('Move',a-60,y);await p.waitForTimeout(100);await finger('End');await p.waitForTimeout(350);
 assert.deepEqual((await saved()).roomPositions,positions);
 assert(wide?(await progress())===before:(await progress())>before);assert.equal((await saved()).selectedUid,2);
 if(wide){
  assert.equal(await p.locator('.room-dust[data-beyond]').count(),0);
  assert.equal(await field.evaluate(f=>{
   const r=f.querySelector('#adventureDoor').getBoundingClientRect();
   return [...f.querySelectorAll('.room-dust')].filter(el=>{
    const b=el.getBoundingClientRect(),x=b.x+b.width/2,y=b.y+b.height/2;
    return x>r.left&&x<r.right&&y>r.top&&y<r.bottom
   }).length
  }),0,'Lumi should not cover automatically placed stars');
  await p.setViewportSize({width:800,height:844});await p.waitForTimeout(250);
  await p.mouse.move(320,300);await p.mouse.wheel(180,0);await p.waitForTimeout(350);
  assert((await progress())>.5);
  await p.setViewportSize({width,height:844});await p.waitForTimeout(250);
  assert.equal(await p.locator('.room-dust[data-beyond]').count(),0);
  assert.deepEqual((await saved()).roomPositions,positions)
 }else{
  await slider.press('End');await p.waitForTimeout(350);
  assert.equal(await progress(),1)
 }
 await p.tap('nav [data-page="storage"]');assert.equal(await beacon.count(),0);await p.tap('#denseDirectory');
 await p.tap('[data-dense-select="62"]');await p.waitForTimeout(600);
 assert.equal((await saved()).selectedUid,62);
 assert(await p.locator('.room-dust[data-dust="62"]:not([data-beyond])').count());
 await snap('found');
 await p.reload();await p.waitForTimeout(850);
 assert.equal((await saved()).dusts.length,62);
 assert.equal((await saved()).oneSky.home,62);
 assert.equal((await saved()).oneSky.storage,500);
 assert.equal((await saved()).selectedUid,62);
 assert.deepEqual(errors,[]);
 await p.close()
 }
}finally{await b.close()}
