// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,locale] of [[474,'ko'],[375,'ko'],[320,'ko'],[320,'en'],[1280,'en']]){
  const reduced=width===320;
  const page=await browser.newPage({hasTouch:width<500,viewport:{width,height:740},locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  const state=createState(Date.now());
  state.roomLevel=3;
  state.adventureCount=1;
  state.fairyOwned=width!==474;
  state.dusts[0].xp=2;
  state.dusts[0].readStories=[0];
  state.roomGrowth.storyRead=[1,2,3];
  state.gold=262;
  state.sparkles=10;
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale,visualEffects:width!==375},state]);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  const click=s=>page.locator(s).first()[width<500?'tap':'click']();
  await click('#beginPlaying');
  await click('.navigation [data-page=shop]');
  const shot=async name=>{
   if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,name+'-'+locale+width+'.png'),animations:'disabled'});
  };
  await page.locator('.gl-cover').waitFor();
  await page.locator('#shopPanel .gl-cover [data-icon=lock]').waitFor();
  assert.equal(await page.locator('#shopPanel .gl-cover[data-studio]').count(),0);
  await shot('shop');
  if(!await page.locator('.shop-galaxy-disclosure[open]').count())await click('.shop-galaxy-line');
  const shop=page.locator('.shop-galaxy-fold');
  assert.equal(await shop.locator('details details,.galaxy-current').count(),0);
  assert.equal(await shop.locator('.shop-galaxy-price').isVisible(),false);
  await shop.locator('.growth-unlock').waitFor();
  await page.waitForTimeout(450);
  const footer=shop.locator('[data-quest-guide=progress]');
  const divider=await footer.evaluate(el=>{
   const button=getComputedStyle(el),line=getComputedStyle(el,'::before');
   return {border:button.borderTopWidth,visible:line.content!=='none'&&line.backgroundColor!=='rgba(0, 0, 0, 0)',height:el.getBoundingClientRect().height};
  });
  assert.equal(divider.border,'0px');
  assert.ok(divider.visible&&divider.height>=44);
  assert.match(await shop.locator('.expansion-preview').innerText(),locale==='ko'?/열리는 이야기 · 조용한 밤의 온기/:/Story unlock · /);
  await shot('shop-open');
  const preview=await shop.locator('.galaxy-expansion').innerText();
  await click('[data-quest-guide="progress"]:visible');
  await page.locator('#missionProgress [data-upgrade-room]').first().waitFor();
  assert.equal(await page.locator('#missionProgress [data-story-section=galaxy-plan]').count(),0);
  await click('#missionProgress .galaxy-archive > summary');
  await page.locator('#missionProgress .map-records').scrollIntoViewIfNeeded();
  await page.locator('#missionProgress .expansion-preview .room-next-unlocks').waitFor();
  assert.equal(await page.locator('#missionProgress .galaxy-expansion').innerText().then(t=>t.split('\n').slice(1).join('\n')),preview);
  await shot('nari');
  await click('#missionProgress .map-records [data-room-story="2"]');
  await click('[data-story-back]');
  await page.locator('#missionProgress .galaxy-archive[open] .album-episode').first().waitFor();
  await click('#modal .close');
  await click('#settings');
  await click('[data-open-rooms]');
  const path=page.locator('#roomList .growth-path');
  await path.locator('.galaxy-current').waitFor();
  await shot('map');
  assert.equal(await page.locator('#roomList .growth-balance,#roomList [data-story-section=galaxy-plan]').count(),0);
  assert.equal(await page.locator('#roomList [data-upgrade-room]:disabled').count(),2);
  assert.match(await page.locator('#roomList .growth-prices').innerText(),/2,138/);
  assert.equal(await path.locator('summary').count(),0);
  assert.equal(await page.locator('#roomList .galaxy-expansion .growth-unlock').count(),1);
  const [top,line,bottom]=await Promise.all(['.growth-path','.galaxy-milestones','.galaxy-expansion'].map(selector=>page.locator('#roomList '+selector).boundingBox()));
  const [current,next]=await Promise.all(['.galaxy-current b','.galaxy-expansion .expansion-preview b'].map(selector=>page.locator('#roomList '+selector).boundingBox()));
  assert.ok(Math.abs(line.y-current.y-current.height/2)<3&&Math.abs(line.y+line.height-next.y-next.height/2)<3,JSON.stringify({current,line,next}));
  assert.ok(line.x+12<Math.min(current.x,next.x)&&top.y+top.height<bottom.y);
  const ring=await page.locator('.galaxy-milestones').evaluate(e=>({
   dots:['::before','::after'].map(p=>parseFloat(getComputedStyle(e,p).width)),
   frames:e.querySelector('i').getAnimations().find(a=>a.animationName==='galaxy-current-ring')?.effect.getKeyframes().map(k=>k.transform)
  }));
  assert.ok(ring.dots[0]>ring.dots[1]&&ring.dots[1]>0);
  if(reduced||width===375)assert.equal(ring.frames,undefined);
  else assert.ok(ring.frames.includes('scale(1.5)')&&ring.frames.includes('scale(3)'));
  await click('.galaxy-archive > summary');
  await page.locator('.galaxy-archive progress').waitFor();
  assert.equal(await page.locator('.galaxy-archive .album-episode').count(),3);
  await page.locator('.galaxy-archive').scrollIntoViewIfNeeded();
  await shot('archive');
  await click('.galaxy-archive > summary');
  await path.locator('p').waitFor();
  assert.equal(await path.locator('p').evaluate(e=>getComputedStyle(e).wordBreak),'keep-all');
  assert.equal(await page.locator('#roomList .galaxy-expansion details').count(),0);
  await page.locator('#roomList .room-next-unlocks').waitFor();
  await shot('details');
  assert.equal(await path.evaluate(e=>e.scrollWidth-e.clientWidth),0);
  await click('#modal .close');
  await click('#settings');
  await click('#gameGuide');
  await click('[data-economy]');
  const plan=page.locator('.economy-book .galaxy-plan');
  assert.equal(await plan.locator('tbody tr').count(),100);
  await click('.galaxy-plan > summary');
  await plan.locator('.gl-stop').first().waitFor();
  if(process.env.SHOTS)await plan.screenshot({path:resolve(process.env.SHOTS,'plan-'+locale+width+'.png'),animations:'disabled'});
  const shown=await plan.innerText();
  console.log(width,await plan.evaluate(e=>[e.clientWidth,e.clientHeight]),shown);
  assert.match(shown,/Lv\.1–9/);
  assert.doesNotMatch(shown,/Lv\.11|3,600/);
  if(locale==='en')assert.doesNotMatch(shown,/[가-힣]/);
  await click('[data-story-section="costs-1"] > summary');
  await plan.locator('[data-story-section=costs-1] tbody').waitFor();
  assert.equal(await plan.locator('tbody tr:visible').count(),9);
  assert.match(await plan.innerText(),/3,600/);
  if(locale==='en')assert.doesNotMatch(await plan.innerText(),/[가-힣]/);
  await plan.locator('tr[aria-current]').scrollIntoViewIfNeeded();
  await shot('costs');
  await click('[data-story-section="galaxy-later"] > summary');
  await click('[data-story-section="room-10"] > summary');
  await click('[data-story-section="costs-10"] > summary');
  await plan.locator('[data-story-section=costs-10] tbody').waitFor();
  assert.equal(await plan.locator('tbody tr:visible').count(),19);
  assert.equal(await plan.evaluate(e=>e.scrollWidth-e.clientWidth),0);
  assert.deepEqual(errors,[]);
  await page.close();
 }
}finally{await browser.close()}
