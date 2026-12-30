// T-14 browser check: who comes, layout, greeting order, instant buttons, reduced motion, saves.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {normalizeScene,sceneState} from '../web/dev-trip-scenes.mjs';
const url=process.argv[2]||'http://127.0.0.1:8379/',dir=process.env.CAPTURE_DIR;
const browser=await chromium.launch({channel:'chrome'});
const LONG='가장먼저마중나온친구별이';
const cases=[['ko390',390],['ko320',320,'ko',LONG],['en320',320,'en',LONG],['en390',390,'en'],['ko1280',1280],['fast',390],['reduced',390],['alone',390],['first',390]];
async function check([name,width,language='ko',nickname='']){
 const errors=[],p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,reducedMotion:name==='reduced'?'reduce':'no-preference'});
 p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});if(await p.locator('#beginPlaying:visible').count())await p.tap('#beginPlaying');await p.waitForTimeout(650);
 const s=sceneState(normalizeScene({mode:'returnFriend',star:'crumb',entry:'soot'}));
 s.dusts[1].nickname=nickname;
 if(name==='alone')s.dusts[1].stored=true;
 if(name==='first')s.adventureCount=0;
 await p.evaluate(({s,language})=>{
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,volume:35,sound:false,visualEffects:true,introSeen:true,motionReduced:false,language}));
 },{s,language});
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(900);
 await p.click('#adventureDoor');await p.click('[data-trip-collect]');
 await p.waitForSelector('#modal .trip-return');
 assert.ok((await p.innerText('.trip-heading h3')).includes(language==='en'?'Sola':'솔라'));
 assert.equal(await p.locator('.trip-return .material-stamps').count(),0);
 const count=await p.locator('#modal .return-friend').count();
 const moving=()=>p.evaluate(()=>[...document.querySelectorAll('#modal .trip-homecoming,#modal .return-friend')].map(e=>e.firstElementChild.getAnimations().filter(a=>!(a instanceof CSSAnimation)).map(a=>({delay:a.effect.getTiming().delay,duration:a.effect.getTiming().duration}))));
 if(name==='alone'){
  assert.equal(count,0);assert.equal(await p.locator('#modal .trip-heading [data-card-part=meta]').count(),0);
 }else{
  assert.equal(count,1);
  if(name==='first'){assert.equal(await p.locator('.quest-receipt').count(),1);assert.equal((await moving()).flat().length,0);await p.locator('.quest-receipt').click();await p.waitForTimeout(300);}
  const run=await moving();
  if(name==='reduced')assert.equal(run.flat().length,0);
  else{assert.equal(run.flat().length,2);assert.ok(run[0][0].delay<run[1][0].delay,'돌아온 별이 먼저');}
  const m=await p.evaluate(()=>{
   const q=x=>document.querySelector('#modal '+x),r=e=>{const b=e.getBoundingClientRect();return {x:b.x,y:b.y,right:b.right,bottom:b.bottom,w:b.width,h:b.height}};
   const t=q('.trip-heading>div'),line=t.lastElementChild,h=r(q('.trip-heading')),card=r(q('.trip-return-card')),c=getComputedStyle(line);
   return {line:line.textContent,size:c.fontSize,weight:c.fontWeight,lines:Math.round(r(line).h/parseFloat(c.lineHeight)),heading:h,text:r(t),friend:r(q('.return-friend')),star:r(q('.trip-homecoming')),lumi:r(q('.return-guide')),card,scroll:document.documentElement.scrollWidth<=innerWidth,visit:r(q('[data-visit-star]'))};
  });
  console.log(name,m.line,m.size,m.weight,m.lines+'줄','머리',Math.round(m.heading.h),'글',Math.round(m.text.w),'버튼y',Math.round(m.visit.y));
  assert.ok(m.scroll&&m.text.x>=m.friend.right&&m.lumi.x>=m.text.right-1&&m.lumi.right<=m.card.right);
  if(name==='fast'){await p.locator('#modal [data-visit-star]').click();await p.waitForTimeout(400);assert.ok(await p.evaluate(()=>document.querySelector('#modal').classList.contains('hidden')));}
 }
 if(dir){await p.waitForTimeout(name==='fast'?0:500);await p.screenshot({path:`${dir}/${name}.png`});}
 if(dir&&name==='ko390')for(const n of [1,2,3,4]){await p.waitForTimeout(330);await p.screenshot({path:`${dir}/${name}-${n}.png`});}
 const after=await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
 assert.equal(after.adventureCount,s.adventureCount+1);
 assert.deepEqual(after.dusts.map(d=>[d.uid,d.xp,d.stored,d.metBy]),s.dusts.map(d=>[d.uid,d.xp,d.stored,d.metBy]));
 assert.deepEqual(errors,[]);await p.close();console.log(name,'PASS');
}
const done=await Promise.allSettled(cases.map(check));
await browser.close();
done.forEach((d,i)=>{if(d.status==='rejected'){console.log(cases[i][0],'FAIL',d.reason.message.slice(0,300));process.exitCode=1;}});
