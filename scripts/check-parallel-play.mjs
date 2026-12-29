// Use isolated contexts, including when running against the preview deployment.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {planWishes} from '../web/dust-life.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
const url=process.argv[2]||'http://127.0.0.1:8764/';

async function run(mode,width,language){
 const browser=await chromium.launch({channel:'chrome'});
 try{
  const mobile=width<768,errors=[];
  const p=await browser.newPage({viewport:{width,height:844},locale:language,isMobile:mobile,hasTouch:true});
  p.on('pageerror',e=>{console.error(e.message);errors.push(e.message)});
  const s=createState();
  s.roomLevel=10;
  const spots=mode==='near'?[38,60]:mode==='lights'?[8,27,73,92]:mode==='mixed'?[10,69,89]:[11,89];
  s.dusts=spots.map((x,i)=>({...s.dusts[0],uid:i+1,id:i?'soot':'crumb'}));
  s.nextUid=spots.length+1;
  spots.forEach((x,i)=>s.roomPositions.dust[i+1]={x,y:42});
  for(const id of mode==='lights'?[]:mode==='mixed'?['rug']:['rug','cushion']){
   s.ownedFurniture.push(id);s.decorations.push(id);s.furnitureLevels[id]=1;
   s.roomPositions.furniture[id]={x:spots[id==='rug'?0:1],y:52};
  }
  planWishes(s);
  await p.addInitScript(([key,prefs,state])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
  },[PREFS_KEY,{...defaultPreferences(),language},s]);
  await p.route('**/*',route=>route.request().url().startsWith(url)?route.continue():route.abort());
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await p.waitForTimeout(700);
  if(mobile)await p.tap('#beginPlaying');else await p.click('#beginPlaying');
  console.log('enter',mode);
  const scenes=p.locator('.light-exchange,.ring-rider');
  const t=Date.now();
  await scenes.first().waitFor({timeout:24000}).catch(async e=>{
   console.log(mode,await p.locator('body').innerText().then(t=>t.slice(-150)),await p.evaluate(()=>document.hidden));throw e;
  });
  const started=Date.now();
  const count=await scenes.count(),lights=await p.locator('.light-exchange').count();
  console.log(mode,width,started-t,count,lights,errors);
  assert.equal(count,mode==='near'?1:2);
  if(mode!=='near')assert.equal(lights,mode==='lights'?2:mode==='mixed'?1:0);
  if(mode==='mixed'||mode==='lights'){
   await p.locator('#roomQuestGuide').click();
   assert.equal(await p.locator('.light-exchange,.light-friend,.ring-rider,[data-playing-at]').count(),0);
  }else{
   await scenes.first().waitFor({state:'detached',timeout:7000});
   if(mode==='rides'){
    await p.waitForFunction(()=>Object.values(JSON.parse(localStorage.getItem('tiny-dust-club-v1')).life.wishPlan.stars).every(w=>w.played),null,{timeout:3000});
    const after=await p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
    assert.equal(after.sparkles,s.sparkles);
    assert.deepEqual(after.roomPositions,s.roomPositions);
    await scenes.first().waitFor({timeout:60000});
    const gap=Date.now()-started;
    console.log('interval',gap);
    assert.ok(gap>=39500&&gap<60000);
   }
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
}

// Run one visible galaxy at a time so hidden pages never pause the idle timer.
for(const args of [['mixed',375,'en'],['near',320,'ko'],['lights',1280,'en'],['rides',390,'ko']]){
 if(!process.argv[3]||process.argv[3]===args[0])await run(...args);
}
