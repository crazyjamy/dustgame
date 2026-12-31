// T-14 browser check: who comes, layout, greeting order, instant buttons, reduced motion, saves.
import {today,sky,light} from '../web/constellation.mjs';
import {creditReturn} from '../web/monthly-sky.mjs';
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {normalizeScene,sceneState} from '../web/dev-trip-scenes.mjs';
const url=process.argv[2]||'http://127.0.0.1:8379/',dir=process.env.CAPTURE_DIR;
const browser=await chromium.launch({channel:'chrome'});
const LONG='가장먼저마중나온친구별이';
const cases=[['ko390',390],['ko320',320,'ko',LONG],['en320',320,'en',LONG],['en390',390,'en'],['ko1280',1280],['fast',390],['reduced',390],['alone',390],['first',390],['newDesign',390],['complete',390],['pointsOnly',390],['alreadyComplete',390]];
async function check([name,width,language='ko',nickname='']){
 const errors=[],p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,reducedMotion:name==='reduced'?'reduce':'no-preference'});
 p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});if(await p.locator('#beginPlaying:visible').count())await p.tap('#beginPlaying');await p.waitForTimeout(650);
 const s=sceneState(normalizeScene({mode:'returnFriend',star:'crumb',entry:'soot'}));
 s.dusts[1].nickname=nickname;
 s.starTrips.blueprints[0]=name!=='newDesign';
 const day=today();
 if(['complete','pointsOnly','alreadyComplete'].includes(name)){
  const points=sky(day)[1].length;
  for(let i=0;i<points-(name==='alreadyComplete'?0:1);i++)light(s,'솔라',false,day);
  const chapters=name==='pointsOnly'?0:name==='complete'?4:5;
  for(let i=0;i<chapters;i++)creditReturn(s,'솔라',day,'crumb');
 }
 if(['fast','en390','ko390','ko320'].includes(name))s.starTrips.stock[0]=2;
 if(name==='en390'){
  s.ownedFurniture=['rug','plant'];s.decorations=['rug','plant'];
  s.furnitureLevels={rug:1,plant:1};
 }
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
 const special=['first','newDesign','complete'].includes(name);
 assert.equal(await p.locator('.trip-return .return-guide').count(),Number(special),name);
 if(special)assert.ok(await p.locator('.return-guide').isVisible());
 const layout=await p.locator('.trip-return').evaluate(report=>{
  const sections=[...report.querySelectorAll(':scope > .trip-return-card')];
  return {
   flat:sections.map(el=>{
    const style=getComputedStyle(el);
    return style.backgroundColor==='rgba(0, 0, 0, 0)'&&style.backgroundImage==='none'&&style.boxShadow==='none'&&style.borderWidth==='0px'&&style.padding==='0px';
   }),
   gap:parseFloat(getComputedStyle(report).rowGap),
   fits:report.scrollWidth<=report.clientWidth+1
  };
 });
 assert.deepEqual(layout.flat,name==='alreadyComplete'?[true]:[true,true]);
 assert.ok(layout.fits&&layout.gap>=20&&layout.gap<=24,JSON.stringify(layout));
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
   const q=x=>document.querySelector('#modal '+x),r=e=>{if(!e)return null;const b=e.getBoundingClientRect();return {x:b.x,y:b.y,right:b.right,bottom:b.bottom,w:b.width,h:b.height}};
   const t=q('.trip-heading>div'),line=t.lastElementChild,h=r(q('.trip-heading')),card=r(q('.trip-return-card')),c=getComputedStyle(line);
   return {line:line.textContent,size:c.fontSize,weight:c.fontWeight,lines:Math.round(r(line).h/parseFloat(c.lineHeight)),heading:h,text:r(t),friend:r(q('.return-friend')),star:r(q('.trip-homecoming')),lumi:r(q('.return-guide')),card,scroll:document.documentElement.scrollWidth<=innerWidth,story:r(q('[data-month-read]'))};
  });
  console.log(name,m.line,m.size,m.weight,m.lines+'줄','머리',Math.round(m.heading.h),'글',Math.round(m.text.w),'버튼y',Math.round(m.story?.y??0));
  assert.ok(m.scroll&&m.text.x>=m.friend.right&&(special?m.lumi.x>=m.text.right-1&&m.lumi.right<=m.card.right:m.text.right<=m.card.right+1));
  assert.equal(await p.locator('.trip-return :is([data-visit-star],[data-trip-tab],[data-trip-design])').count(),0);
  const craft=p.locator('.return-design [data-trip-craft="0"]');
  assert.equal(await craft.count(),s.starTrips.stock[0]===2?1:0);
  if(name==='fast'||name==='en390'){
   if(name==='fast'){
    await p.evaluate(()=>{
     const write=Storage.prototype.setItem;
     Storage.prototype.setItem=function(k,v){
      if(k==='tiny-dust-club-v1'&&JSON.parse(v).starTrips?.crafted[0]){
       Storage.prototype.setItem=write;
       throw new Error('Simulated save failure');
      }
      return write.call(this,k,v);
     };
    });
    await craft.click();
    await p.waitForSelector('#toast.show');
    assert.equal(await craft.count(),1);
    assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).starTrips.stock[0]),3);
   }
   assert.ok(await craft.evaluate(el=>el.offsetHeight>=48));
   await craft.click();
   await p.waitForSelector('.return-design .return-ticket[role=status] .return-stamp');
   assert.equal(await craft.count(),0);
   assert.match(await p.innerText('.return-ticket'),name==='fast'?/은하계에 놓았어요[\s\S]*제작 완료/:/Saved in storage[\s\S]*Crafted/);
   if(name==='fast')await p.locator('#toast.show').waitFor({state:'hidden'});
   await p.waitForTimeout(350);
   if(dir)await p.screenshot({path:`${dir}/${name}-crafted.png`});
   await p.click('.trip-return [data-month-read]');
   await p.waitForSelector('.month-reader');
   await p.click('[data-reader-list]');
   await p.waitForSelector('.trip-return .return-design [role=status]');
   assert.equal(await craft.count(),0);
   await p.reload();await p.waitForSelector('#adventureDoor');
  }
 }
 if(dir){await p.waitForTimeout(name==='fast'?0:500);await p.screenshot({path:`${dir}/${name}.png`});}
 if(dir&&name==='ko390')for(const n of [1,2,3,4]){await p.waitForTimeout(330);await p.screenshot({path:`${dir}/${name}-${n}.png`});}
 const after=await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
 if(name==='fast'||name==='en390'){
  assert.equal(after.starTrips.crafted[0],true);
  assert.equal(after.starTrips.placed[0],name==='fast');
  assert.equal(after.starTrips.stock[0],0);
  assert.ok(Object.values(after.monthlySky.entries).some(entry=>entry.read?.includes(0)));
 }
 assert.equal(after.adventureCount,s.adventureCount+1);
 assert.deepEqual(after.dusts.map(d=>[d.uid,d.xp,d.stored,d.metBy]),s.dusts.map(d=>[d.uid,d.xp,d.stored,d.metBy]));
 assert.deepEqual(errors,[]);await p.close();console.log(name,'PASS');
}
const done=[];
for(let i=0;i<cases.length;i+=5)done.push(...await Promise.allSettled(cases.slice(i,i+5).map(check)));
await browser.close();
done.forEach((d,i)=>{if(d.status==='rejected'){console.log(cases[i][0],'FAIL',d.reason.message.slice(0,300));process.exitCode=1;}});
