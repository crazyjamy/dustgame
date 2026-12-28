// Local only. Playwright supplies the web sources and a temporary DEV save.
import {chromium} from 'playwright-core';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const browser=await chromium.launch({channel:'chrome'});
const origin='http://127.0.0.1:18952';
import {toPlanetScreen} from '../web/room-layout.mjs';
const seat=process.argv.includes('--seat');
const thanks=process.argv.includes('--thanks');
const arrival=process.argv.includes('--arrival');
const floor=process.argv.includes('--floor');
const pickups=process.argv.includes('--pickups');
const resize=process.argv.includes('--resize');
const friends=process.argv.includes('--friends');
const screenshots=process.argv.slice(2).find(a=>!a.startsWith('--'));
try{
 for(const width of [390,320,1280]){
  const still=width===320&&!seat;
  const page=await browser.newPage({viewport:{width,height:width===320?640:844},isMobile:width<500,hasTouch:width<500});
  if(still)await page.emulateMedia({reducedMotion:'reduce'});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async r=>{
   const u=new URL(r.request().url());
   if(u.origin!==origin)return r.abort();
   const file=new URL('../web'+(u.pathname==='/'?'/index.html':u.pathname),import.meta.url);
   try{await r.fulfill({path:fileURLToPath(file),...(u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{})})}
   catch{await r.abort()}
  });
  const s=sceneState(normalizeScene({mode:'denseRewards'}),Date.now());
  if(seat){
   s.decorations=[];
   s.roomPositions.dust[1]={x:46,y:80};
   s.dailySparkles.drops=s.dailySparkles.drops.slice(0,1);
  }else if(thanks){
   if(width!==1280){
    s.dusts=s.dusts.slice(0,2);
    s.decorations=[];
    s.roomPositions.dust={1:{x:32,y:-20},2:{x:68,y:-20}};
    s.dailySparkles.drops=s.dailySparkles.drops.slice(0,2);
    s.dusts[0].xp=width===390?0:2;
   }
  }else if(arrival){
   s.dusts=s.dusts.slice(0,width===1280?50:1);
   s.decorations=[];
   if(width!==1280)s.roomPositions.dust={1:{x:43,y:-18}};
   s.dailySparkles.drops=[];
   s.dusts.forEach(d=>d.sparkleDropDay=-1);
   await page.addInitScript(()=>{
    window.arrivals=[];
    const animate=Element.prototype.animate;
    Element.prototype.animate=function(frames,opts){
     const a=animate.call(this,frames,opts);
     if(opts?.id==='daily-drop'){
      a.pause();
      window.arrivals.push(a);
     }
     return a;
    };
   });
  }else if(floor){
   s.dusts=s.dusts.slice(0,1);
   s.decorations=[];
   s.roomPositions.dust={1:{x:43,y:-18}};
   s.dailySparkles.drops=s.dailySparkles.drops.slice(0,1);
   Object.assign(s.dailySparkles.drops[0],{x:27,y:50});
  }else if(pickups){
   s.dusts=s.dusts.slice(0,9);
   s.dailySparkles.drops=[];
   s.dusts.forEach(d=>d.sparkleDropDay=-1);
  }else if(width===320&&!friends){
   s.dusts=s.dusts.slice(0,6);
   s.dusts[0].xp=0;
   // The dense fixture stacks all 50 drops at one shared position.
   s.dailySparkles.drops=s.dailySparkles.drops.slice(0,1);
  }
  if(width===1280)s.dusts[0].xp=10;
  if(friends){
   s.dusts=s.dusts.filter(d=>[1,2,3,13].includes(d.uid));
   s.decorations=[];
   s.dailySparkles.drops=[];
   s.roomPositions.dust={1:{x:50,y:-20},2:{x:36,y:-20},3:{x:77,y:20},13:{x:62,y:-20}};
   s.life.pairs=['1:2','1:13'];
  }
  await page.addInitScript(s=>{
   if(sessionStorage.seeded)return;
   sessionStorage.seeded='yes';
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
   localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,volume:35,motionReduced:false,visualEffects:true,language:'ko',introSeen:true}));
  },s);
  await page.goto(origin);
  await page.waitForSelector('.room-dust.selected');
  if(await page.locator('#modal .close:visible').count())await page.locator('#modal .close:visible').click();
  await page.waitForTimeout(500);
  const first=page.locator('.room-dust.selected');
  const phase=name=>page.waitForSelector('[data-touch-phase="'+name+'"]',{timeout:5000});
  const restored=()=>page.waitForSelector('.touch-focus',{state:'detached',timeout:6500});
  const wallet=()=>page.evaluate(()=>{const {gold,sparkles}=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return {gold,sparkles}});
  const before=await wallet();
  if(seat){
   const result=await first.evaluate(host=>{
    const center=()=>{const r=host.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]};
    const start=center();
    host.click();
    const prep=center();
    return {start,prep,seat:host.dataset.dockSeat,phase:host.dataset.touchPhase};
   });
   console.log(width,result);
   assert.ok(result.seat&&result.phase==='prepare');
   assert.ok(Math.hypot(...result.start.map((n,i)=>n-result.prep[i]))<3);
   await phase('invite');
   const star=await first.boundingBox(),dock=await page.locator('.care-dock').boundingBox();
   assert.ok(star.y+star.height<dock.y);
   await page.keyboard.press('Escape');
   await restored();
   assert.deepEqual(await wallet(),before);
   assert.deepEqual(errors,[]);
   await page.close();
   continue;
  }
  if(thanks){
   const reply=page.locator('.room-dust.drop-thanks');
   const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
   const initial=await saved();
   const collect=async uid=>{
    const button=page.locator('[data-daily-sparkle="'+uid+'"]');
    await button.click({timeout:4000});
    await reply.waitFor({timeout:2000});
    assert.equal(await reply.getAttribute('data-dust'),String(uid));
    assert.equal(await first.getAttribute('data-dust'),'1');
    await page.waitForTimeout(260);
    const info=await reply.evaluate(el=>({
     moving:el.getAnimations({subtree:true}).some(a=>!('animationName' in a)&&!('transitionProperty' in a)),
     face:!!el.querySelector('.gift-expression'),
     smile:getComputedStyle(el.querySelector('.eye-smile')).opacity
    }));
    console.log(width,uid,info);
    assert.equal(info.moving,!still);
    if(uid===1&&width!==1280)assert.equal(info.smile,'1');
    else assert.ok(info.face);
    if(screenshots)await page.screenshot({path:screenshots+'/thanks'+width+'-'+uid+'.png'});
    await reply.waitFor({state:'detached',timeout:2000});
    assert.equal(await page.locator('.room-dust .gift-expression').count(),0);
   };
   await collect(1);
   await collect(2);
   assert.deepEqual(await wallet(),{...before,sparkles:before.sparkles+2});
   const after=await saved();
   assert.deepEqual(after.dusts.map(d=>d.xp),initial.dusts.map(d=>d.xp));
   assert.deepEqual(after.life.pairs,initial.life.pairs);
   assert.deepEqual(after.dailySparkles.drops.map(d=>d.uid),initial.dailySparkles.drops.slice(2).map(d=>d.uid));
   await page.reload();
   await first.waitFor();
   assert.equal(await reply.count(),0);
   assert.deepEqual(await wallet(),{...before,sparkles:before.sparkles+2});
   assert.deepEqual(errors,[]);
   await page.close();
   continue;
  }
  if(arrival){
   const arrivals=()=>page.evaluate(()=>window.arrivals.map(a=>[a.effect.target.isConnected,a.effect.getTiming().duration,a.effect.getKeyframes().length]));
   const rows=await arrivals();
   console.log(width,rows,errors);
   assert.deepEqual(errors,[]);
   if(still)assert.equal(rows.length,0);
   else{
    assert.equal(rows.length,1);
    assert.ok(rows.every(([connected,duration])=>connected&&duration===700));
    if(width===390){
     assert.equal(rows[0][2],5);
     const button=page.locator('[data-daily-sparkle="1"]');
     const box=await button.boundingBox();
     for(const ms of [0,196,469,700]){
      await page.evaluate(ms=>window.arrivals[0].currentTime=ms,ms);
      assert.deepEqual(await button.boundingBox(),box);
      if(screenshots)await page.screenshot({path:screenshots+'/drop'+ms+'.png'});
     }
    }
    await page.evaluate(()=>window.arrivals.forEach(a=>a.finish()));
   }
   await page.reload();
   await first.waitFor();
   await page.waitForTimeout(400);
   assert.deepEqual(await arrivals(),[]);
   assert.deepEqual(await wallet(),before);
   if(width===390){
    await page.evaluate(()=>{
     const key='tiny-dust-club-v1',prefs='tiny-dust-settings-v1';
     const state=JSON.parse(localStorage.getItem(key));
     state.dailySparkles.drops=[];
     state.dusts[0].sparkleDropDay=-1;
     localStorage.setItem(key,JSON.stringify(state));
     localStorage.setItem(prefs,JSON.stringify({...JSON.parse(localStorage.getItem(prefs)),visualEffects:false}));
    });
    await page.reload();
    await page.waitForSelector('[data-daily-sparkle="1"]');
    assert.deepEqual(await arrivals(),[]);
   }
   assert.deepEqual(errors,[]);
   await page.close();
   continue;
  }
  if(floor){
   const button=page.locator('[data-daily-sparkle="1"]');
   const point=toPlanetScreen(s.dailySparkles.drops[0]);
   // The wide fixture shows three regions. This drop belongs to the centre one.
   if(width===1280)point.x=(100+point.x)/3;
   const inspect=async()=>{
    const r=await button.evaluate((b,p)=>{
     const a=b.parentElement.getBoundingClientRect(),c=b.getBoundingClientRect();
     const x=c.x+c.width/2,y=c.y+c.height/2;
     return {x,y,id:b.parentElement.id,hit:b.contains(document.elementFromPoint(x,y)),
      error:Math.hypot(x-a.x-p.x*a.width/100,y-a.y-p.y*a.height/100)};
    },point);
    console.log(width,r);
    assert.equal(r.id,'dailySparkleDrops');
    assert.ok(r.hit&&r.error<2);
    return r;
   };
   const start=await inspect(),home=await first.boundingBox();
   await page.evaluate(()=>{
    const key='tiny-dust-club-v1',state=JSON.parse(localStorage.getItem(key));
    state.roomPositions.dust[1]={x:69,y:-18};
    localStorage.setItem(key,JSON.stringify(state));
   });
   await page.reload();
   await first.waitFor();
   await page.waitForTimeout(500);
   assert.ok(Math.abs((await first.boundingBox()).x-home.x)>35);
   assert.deepEqual(await inspect(),start);
   await button.click();
   await page.waitForTimeout(650);
   assert.deepEqual(await wallet(),{...before,sparkles:before.sparkles+1});
   await page.reload();
   await first.waitFor();
   assert.equal(await button.count(),0);
   assert.deepEqual(errors,[]);
   await page.close();
   continue;
  }
  if(pickups){
   const report=await first.evaluate(el=>{
    const star=el.querySelector('.dust-hit-area').getBoundingClientRect();
    const bubble=el.querySelector('.life-bubble')?.getBoundingClientRect();
    const conflicts=bubble&&bubble.width?[...document.querySelectorAll('.room-dust:not(.selected) .dust-hit-area,.birth-glow,.galaxy-portal')].filter(other=>{
     const b=other.getBoundingClientRect();
     return b.left<bubble.right&&b.right>bubble.left&&b.top<bubble.bottom&&b.bottom>bubble.top;
    }).map(other=>[other.className,other.parentNode.dataset.dust]):[];
    const points=['data-collect-gold','data-daily-sparkle'].map(attr=>{
     const button=document.querySelector('['+attr+'="'+el.dataset.dust+'"]');
     const r=button.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
     return {floor:button.parentElement.id==='dailySparkleDrops',hit:button.contains(document.elementFromPoint(x,y)),distance:Math.round(Math.hypot(x-star.x-star.width/2,y-star.y-star.height/2))};
    });
    return {points,conflicts};
   });
   if(screenshots)await page.screenshot({path:screenshots+"/pickup"+width+".png"});
   console.log(width,JSON.stringify(report));
   assert.ok(report.points.every(p=>p.hit)&&report.points[0].distance<=82&&report.points[1].floor);
   assert.equal(report.conflicts.length,0);
   assert.deepEqual(errors,[]);
   await page.close();
   continue;
  }
  if(friends){
   const history=()=>page.evaluate(()=>{
    const {life,dusts}=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));
    return [life.pairs,life.journal.map(x=>x.id),dusts.map(x=>[x.uid,x.xp])];
   });
   const records=await history();
   const click=()=>first.evaluate(el=>el.click());
   await click();
   await phase('invite');
   await page.locator('.touch-invite').click();
   await restored();
   const friend=page.locator('.neighbor-reply');
   await friend.waitFor({timeout:2500});
   assert.equal(await friend.getAttribute('data-dust'),'13');
   assert.equal(await friend.locator('.gift-expression').count(),1);
   assert.equal(await friend.locator('[id^="room-light-"]').count(),0);
   assert.equal(await friend.evaluate(el=>el.querySelector('.dust-art').getAnimations().some(a=>a instanceof Animation&&a.effect.getTiming().duration>900)),!still);
   if(width===390){
    await page.waitForTimeout(350);
    if(screenshots)await page.screenshot({path:screenshots+'/friend390.png'});
    await page.locator('[data-dust="2"]').evaluate(el=>el.click());
    assert.equal(await friend.count(),0);
    await phase('invite');
    await restored();
    await page.waitForTimeout(900);
   }else await page.waitForTimeout(1700);
   assert.equal(await friend.count(),0);
   assert.equal(await page.locator('.gift-expression').count(),0);
   assert.deepEqual(await history(),records);
   assert.deepEqual(await wallet(),before);
   assert.deepEqual(errors,[]);
   console.log(width,'one nearest friend, cleanup, records and balances PASS');
   await page.close();
   continue;
  }
  // The dock can reorder groups. Compare the same star across the reply.
  const uid=await first.getAttribute('data-dust');
  const coin=page.locator('[data-collect-gold="'+uid+'"]');
  const drops=page.locator('[data-daily-sparkle]').first();
  const amount=await coin.getAttribute('aria-label');
  assert.ok(await coin.isVisible()&&await drops.isVisible());
  const click=()=>first.evaluate(el=>el.click());
  if(width===390){
   const hit=await first.locator('.dust-hit-area').boundingBox();
   await page.touchscreen.tap(hit.x+hit.width/2,hit.y+hit.height/2);
  }
  else await click();
  await phase('greet');
  if(resize){
   await page.evaluate(()=>window.dispatchEvent(new Event('resize')));
   assert.equal(await first.getAttribute('data-touch-phase'),'greet');
   await page.setViewportSize({width,height:610});
  }
  await click();
  assert.equal(await first.getAttribute('data-touch-phase'),'greet');
  assert.equal(await page.locator('#dustPopup .dust-art').count(),0);
  await phase('invite');
  assert.equal(await coin.isVisible()||await drops.isVisible(),false);
  assert.equal(await page.locator('.touch-still').count(),Number(still));
  if(resize){
   await page.setViewportSize({width:width+12,height:700});
   await page.waitForTimeout(480);
   assert.equal(await page.locator('.touch-veil').count(),1);
   const star=await first.boundingBox(),field=await page.locator('.room-playfield').boundingBox();
   const panel=await page.locator('#dustPopup .care-dock').boundingBox();
   assert.ok(Math.abs(star.x+star.width/2-field.x-field.width/2)<3,'center X');
   const y=Math.max(field.y+82,Math.min(field.y+field.height/2,panel.y-96));
   assert.ok(Math.abs(star.y+star.height/2-y)<3,'center Y');
  }
  const hint=await page.locator('.touch-invite').boundingBox();
  const dock=await page.locator('#dustPopup .care-dock').boundingBox();
  assert.ok(hint.y+hint.height<=dock.y-7.5,'QA-026 invitation clears the dock');
  assert.equal(await page.locator('.dock-caption').first().isVisible(),width>640);
  if(screenshots)await page.screenshot({path:screenshots+'/invite'+width+'.png'});
  if(width===320)await page.locator('.touch-invite').tap({timeout:2000});
  else if(width===390)await first.tap({timeout:2000});
  else await first.press('Enter');
  await phase('reply');
  if(resize){
   await page.setViewportSize({width,height:width===320?640:844});
   await page.waitForTimeout(150);
   assert.equal(await first.getAttribute('data-touch-phase'),'reply');
  }
  if(still){
   assert.equal(await page.locator('.gift-expression').count(),0);
   assert.equal(await first.locator('.eye-smile').first().evaluate(el=>getComputedStyle(el).opacity),'1');
  }else assert.equal(await first.locator('.gift-expression').count(),1);
  await restored();
  assert.deepEqual(await wallet(),before);
  assert.ok(await coin.isVisible()&&await drops.isVisible());
  assert.equal(await coin.getAttribute('aria-label'),amount);
  console.log(width,'reply and reward restoration PASS');
  if(resize&&width===390){
   for(const event of ['pagehide','visibilitychange']){
    await click();
    await phase('invite');
    await page.evaluate(event=>{
     if(event==='pagehide')window.dispatchEvent(new PageTransitionEvent(event,{persisted:true}));
     else{
      Object.defineProperty(document,'hidden',{configurable:true,value:true});
      document.dispatchEvent(new Event(event));
      delete document.hidden;
      document.dispatchEvent(new Event(event));
     }
    },event);
    assert.equal(await page.locator('.touch-veil,.touch-focus,.touch-invite,[data-touch-phase],.gold-slot[inert],.daily-sparkle-drops[inert]').count(),0);
    assert.deepEqual(await wallet(),before);
   }
   console.log('resize, pagehide and visibility cleanup PASS');
  }
  if(width===390){
   await click();
   await phase('invite');
   await restored();
   assert.equal(await page.locator('.gift-expression').count(),0);
   await click();
   await phase('greet');
   await page.locator('.room-dust:not(.selected)').first().evaluate(el=>el.click());
   await phase('invite');
   assert.equal(await page.locator('[data-touch-phase]').count(),1);
   const rect=await first.boundingBox();
   await page.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2);
   await page.mouse.down();
   await page.waitForSelector('.moving-item',{timeout:2000});
   await restored();
   await page.mouse.move(rect.x+35,rect.y+5);
   await page.evaluate(()=>document.dispatchEvent(new PointerEvent('pointercancel',{pointerId:1,bubbles:true})));
   await page.mouse.up();
   assert.equal(await page.locator('.moving-item,.touch-focus,.touch-veil').count(),0);
   assert.deepEqual(await wallet(),before);
   await page.waitForTimeout(600);
   console.log('timeout, switch, hold, drag cancellation PASS');
  }
  await page.keyboard.press('Escape');
  await page.waitForTimeout(500);
  const currentUid=await first.getAttribute('data-dust');
  await page.locator('[data-collect-gold="'+currentUid+'"]').click({timeout:3000});
  await page.waitForTimeout(450);
  assert.ok((await wallet()).gold>before.gold);
  await drops.click({timeout:3000});
  await page.waitForTimeout(450);
  assert.ok((await wallet()).sparkles>before.sparkles);
  assert.deepEqual(errors,[]);
  console.log(width,'gold and sparkle collection PASS');
  await page.close();
 }
}finally{await browser.close()}
