import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {gestureActions} from '../web/fairy-motion.mjs';
const url=new URL(process.argv[2]||'http://127.0.0.1:8795/');
url.searchParams.set('dev','1');
const browser=await chromium.launch({channel:'chrome'});
const shots=process.env.SHOTS;
try{
 for(const kind of ['lumi','nari']){
  await Promise.all([[375,'ko'],[320,'ko'],[1280,'en']].map(async ([width,locale])=>{
   const reduced=width===320;
   const p=await browser.newPage({viewport:{width,height:reduced?640:812},locale,isMobile:width<500,hasTouch:width<500,reducedMotion:reduced?'reduce':'no-preference'});
   p.setDefaultTimeout(14000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto(url.href,{waitUntil:'domcontentloaded'});
   await p.selectOption('#devSceneType',kind+'Gestures');
   await p.click('#devSceneForm button[type=submit]');
   const art=p.locator('.dust-room [data-companion='+kind+']');
   await art.waitFor();
   const box=await art.boundingBox();
   const saved=()=>p.evaluate(()=>localStorage.getItem('tiny-dust-club-v1'));
   const before=await saved();
   const read=()=>art.evaluate(svg=>{
    const joint=k=>svg.querySelector('[data-joint="'+k+'"]');
    const pose=k=>joint(k).getAttribute('transform');
    const visible=k=>joint(k).getBoundingClientRect().width>0;
    const lumi=svg.dataset.companion==='lumi';
    const torso=svg.querySelector('.guide-torso').getBoundingClientRect();
    const joined=['footL','footR'].every(key=>{
     const foot=joint(key).getBoundingClientRect();
     return foot.top<torso.bottom&&foot.right>torso.left&&foot.left<torso.right;
    });
    return {joined,action:svg.dataset.gesture,arms:pose('armL')+pose('armR'),
     detail:lumi?joint('wingL').getAttribute('d'):pose('gem'),
     valid:visible('eyes')&&visible('armL')&&visible('armR')&&visible('head')&&!/NaN|undefined|Infinity/.test(svg.outerHTML),
     aligned:lumi||pose('back')===pose('front'),fold:lumi&&Number(joint('veil').getAttribute('opacity'))};
   });
   const poses=new Set();
   for(const [i,action] of gestureActions.entries()){
    await p.selectOption('#devHomeTools [data-moa-choice]',action);
    await p.click('#devHomeTools [data-moa-play]');
    await p.waitForTimeout(310);
    const a=await read();
    await p.waitForTimeout([805,615,1090,675,1550,1160,840,1140][i]);
    const b=await read();
    assert.deepEqual(errors,[]);
    assert.equal(b.action,action);
    assert(a.joined&&b.joined&&a.valid&&b.valid&&a.aligned&&b.aligned,JSON.stringify({kind,width,a,b}));
    assert.equal(a.detail===b.detail,reduced,kind+width+action);
    if(kind==='lumi'&&action==='shy')assert(b.fold>.8);
    poses.add(b.arms);
    if(shots&&width===375)await p.screenshot({path:shots+'/'+kind+'-'+action+'.png'});
    if(i===0||i===4){
     const resumed=await p.evaluate(kind=>{
      document.querySelector('button[data-page=room]').click();
      return document.querySelector('.dust-room [data-companion='+kind+']').dataset.gesture;
     },kind);
     assert.equal(resumed,action);
    }
    if(!i){
     await p.waitForTimeout(1650);
     assert.equal((await read()).action,action);
     await p.waitForFunction(kind=>!document.querySelector('.dust-room [data-companion='+kind+'][data-gesture]'),kind);
    }
   }
   assert.equal(poses.size,8);
   assert.equal(await saved(),before);
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
   assert.deepEqual(await art.boundingBox(),box);
   assert.deepEqual(errors,[]);
   console.log(kind,width,locale,reduced?'static':'motion',box.width,'8 poses PASS');
   await p.close();
  }));
 }
}finally{await browser.close()}
