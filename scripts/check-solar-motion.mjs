// Local only. Playwright supplies the web sources and a temporary DEV save.
import {chromium} from 'playwright-core';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {readFileSync,writeFileSync} from 'node:fs';
const browser=await chromium.launch({channel:'chrome'});
const entry=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8').match(/'(.\/live-star-motion.mjs[^']*)'/)[1];
const origin='http://127.0.0.1:18952';
try{
 const growth=process.argv.includes('--growth');
 for(const rank of growth?[1,2,3,4,5,6]:[5])for(const width of growth?[390]:[320,390,1280]){
  const page=await browser.newPage({viewport:{width,height:844},isMobile:width<500,hasTouch:width<500});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async r=>{
   const u=new URL(r.request().url());
   if(u.origin!==origin)return r.abort();
   const file=new URL('../web'+(u.pathname==='/'?'/index.html':u.pathname),import.meta.url);
   try{await r.fulfill({path:fileURLToPath(file),...(u.pathname.endsWith('.mjs')?{contentType:'text/javascript'}:{})})}
   catch{await r.abort()}
  });
  const s=sceneState(normalizeScene({mode:'denseLife'}),Date.now());
  if(growth)for(const d of s.dusts)d.xp=(rank-1)*2;
  const ids=['crumb','mint','soot','pink','dew','night'];
  if(width!==390)s.dusts=s.dusts.filter(d=>ids.includes(d.id));
  await page.addInitScript(({s,width})=>{
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
   localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,sound:false,language:width<500?'ko':'en',introSeen:true}));
  },{s,width});
  await page.goto(origin);
  const selected=page.locator('.room-dust.selected');
  await selected.waitFor({timeout:6000});
  if(await page.locator('#modal .close:visible').count())await page.locator('#modal .close:visible').click();
  await page.waitForTimeout(450);
  if(growth){
   assert.equal(new Set(s.dusts.map(d=>d.id)).size,50);
   await page.evaluate(async({entry,stars,rank})=>{
    const {playLiveMotion,stopLiveMotion}=await import(entry);
    stopLiveMotion();
    document.querySelector('.room-dust.selected')?.classList.remove('selected');
    for(const d of stars){
     const host=document.querySelector('.room-dust[data-dust="'+d.uid+'"]');
     const check=(ok,msg)=>{if(!ok)throw Error(d.id+' Lv.'+rank+' '+msg)};
     check(host,'missing');
     const art=host.querySelector('.dust-art');
     check(art.querySelectorAll('.eye-open').length===2,'eyes');
     check(!!art.querySelector('circle[fill*="-bud"]')===(rank===2),'bud');
     host.classList.add('selected');
     for(const emotion of ['happy','angry','sad','surprise','love']){
      check(playLiveMotion(host,d,'idle',emotion)===(rank>=3),'gate');
      check(!!art.querySelector('[id^="room-light-"]')===(rank>=3),'light');
      stopLiveMotion();
      check(!art.querySelector('.gift-expression,[id^="room-light-"]'),'cleanup');
     }
     host.classList.remove('selected');
    }
   },{entry,stars:s.dusts,rank});
   assert.deepEqual(errors,[]);
   console.log('Lv.',rank,'PASS 50 × 5 start/stop');
   await page.close();
   continue;
  }
  const frames=await page.evaluate(async({stars,entry})=>{
   const {playLiveMotion,stopLiveMotion}=await import(entry);

   const check=(v,msg)=>{if(!v)throw Error(msg)};
   const next=()=>new Promise(r=>requestAnimationFrame(r));
   const samples=[];
   const snapshot=()=>{const s=JSON.parse(localStorage.getItem('tiny-dust-club-v1'));return JSON.stringify([s.gold,s.sparkles,s.dusts.map(x=>[x.uid,x.xp])])};
   const before=snapshot();
   document.querySelector('.room-dust.selected')?.classList.remove('selected');
   for(const d of stars){
   const host=document.querySelector('.room-dust[data-dust="'+d.uid+'"]');
   check(host,'missing '+d.id);
   host.classList.add('selected');
   const svg=host.querySelector('.dust-art svg');
   if(innerWidth===320)svg.style.width='34px';
   const compact=svg.clientWidth<=34;
   if(innerWidth===320)check(svg.clientWidth===34,'34px');
   if(innerWidth===390)check(Math.abs(svg.getBoundingClientRect().width-28.56)<.1,'28.56px');
   const layer=()=>host.querySelector('radialGradient[id^="room-light-"]');
   const clean=()=>check(!layer()&&!host.querySelector('.gift-expression')&&!host.classList.contains('live-emotion'),'cleanup');
   check(host.dataset.dust===String(d.uid),'selected UID');
   const shape=svg.querySelector('.dust-body > path').getAttribute('d');
   for(const [emotion,t] of Object.entries({happy:.34,angry:.55,sad:.52,surprise:.24,love:.65})){
    stopLiveMotion();
    check(playLiveMotion(host,d,'idle',emotion),'start '+emotion);
    check(layer()&&host.querySelectorAll('.gift-expression').length===1,'single face '+emotion);
    const pose=host.querySelector('.pet-pose')||host.querySelector('.dust-art');
    const a=pose.getAnimations().find(a=>a.effect.getTiming().duration===1450);
    check(a,'animation');a.pause();a.currentTime=t*1450;await next();await next();
    check(host.querySelector('.gift-expression').getAttribute('opacity')==='1','peak');
    check(host.querySelector('.dust-eyes').style.opacity==='0','base eyes');
    check(host.querySelector('.gift-expression').hasAttribute('transform')===compact,'compact');
    check(!/NaN|Infinity/.test(svg.outerHTML),'geometry');
    check(svg.querySelector('clipPath[id^="room-light-"] path').getAttribute('d')===shape,'silhouette');
    if(d.id==='dew')check(svg.querySelector('.dust-body > g[pointer-events] path').getAttribute('stroke-opacity')==='0','drop rim');
    samples.push(svg.outerHTML);
    host.classList.remove('selected');await next();clean();host.classList.add('selected');
    check(playLiveMotion(host,d,'return',emotion,true),'static');
    check(!layer()&&host.querySelector('.gift-expression'),'static face');
    stopLiveMotion();clean();
   }
   check(playLiveMotion(host,d,'idle','calm')&&!layer(),'fallback');stopLiveMotion();
   if(d.id!=='crumb'){host.classList.remove('selected');continue}
   check(playLiveMotion(host,d,'idle','happy'),'restart');
   await new Promise(resolve=>setTimeout(resolve,1600));clean();host.classList.remove('selected');
   }
   check(before===snapshot(),'balance or growth changed');
   return samples;
  },{entry,stars:s.dusts.filter(d=>ids.includes(d.id))});
  assert.deepEqual(errors,[]);
  if(process.argv[2]&&width<500)writeFileSync(process.argv[2],JSON.stringify(frames));
  console.log(width,'PASS · 30 animated / 30 static, selection loss, fallback, completion, saved gold/sparkles/XP');
  await page.close();
 }
}finally{await browser.close()}
