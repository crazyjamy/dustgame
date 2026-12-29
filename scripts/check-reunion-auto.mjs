// T-13 with ordinary saves: 9, 10, 30 and 50 stars in their automatic places.
// Past nine stars the three screens fill in turn, so a neighbour is three births away.
// The last case is a real birth: the visitor it remembers must share its screen.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8379/',KEY='tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
await Promise.all([9,10,30,50,'birth'].map(async name=>{
 const birth=name==='birth',n=birth?12:name,step=n>9?3:1;
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(26000);
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(700);
 const save=await p.evaluate(({KEY,n,step})=>{
  const s=JSON.parse(localStorage.getItem(KEY)),ids=['crumb','soot','pink','puff','violet','petal','sprout'];
  s.dusts=Array.from({length:n},(_,i)=>({uid:i+1,id:ids[i%7],nickname:'',xp:4+i%4,stored:false,readStories:[],...(i>=step&&{metBy:{uid:i+1-step,id:ids[(i-step)%7],nickname:''}})}));
  s.nextUid=n+1;s.selectedUid=1;s.roomLevel=100;return JSON.stringify(s);
 },{KEY,n,step});
 // Written before the game reads it, so leaving the page cannot put the old save back.
 await p.addInitScript(({KEY,save})=>{if(!sessionStorage.seeded){sessionStorage.seeded=1;localStorage.setItem(KEY,save)}},{KEY,save});
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForSelector('.room-dust');
 if(birth){
  await p.waitForTimeout(900);
  await p.evaluate(()=>(document.querySelector('.birth-slot')||document.querySelector('#glowTrigger')).click());await p.waitForSelector('#mixContent');
  for(const v of ['daily','common','moon'])await p.tap('#pick-'+v);
  if(await p.locator('#placeMix').count()){await p.tap('#placeMix');await p.waitForSelector('#modal.hidden',{state:'attached'});await p.tap('#glowTrigger');}else await p.tap('#summon');
  await p.waitForSelector('.sky-visit');await p.waitForTimeout(7000);
  const [child,visitor]=await p.evaluate(KEY=>{const d=JSON.parse(localStorage.getItem(KEY)).dusts.at(-1);return [d.uid,d.metBy?.uid]},KEY);
  const x=await p.evaluate(ids=>ids.map(id=>document.querySelector('.room-dust[data-dust="'+id+'"]').getBoundingClientRect().x),[child,visitor]);
  assert.ok(Math.abs(x[0]-x[1])<390,JSON.stringify([child,visitor,x]));
  console.log('탄생 PASS',child+'번을',visitor+'번이 반김',Math.round(Math.abs(x[0]-x[1]))+'px');return p.close();
 }
 const read=()=>p.evaluate(KEY=>{const s=JSON.parse(localStorage.getItem(KEY));return JSON.stringify([s.sparkles,s.roomPositions,s.dusts.map(d=>[d.uid,d.xp,d.metBy])])},KEY);
 await p.waitForTimeout(1500);const before=await read();
 await p.waitForSelector('.reunion-star');
 assert.equal(await p.locator('.reunion-star').count(),2);assert.equal(await p.locator('.light-exchange,.ring-rider').count(),0);
 await p.waitForSelector('.scoot-words');
 const pair=await p.locator('.reunion-star').evaluateAll(es=>es.map(e=>+e.dataset.dust).sort((a,b)=>a-b));
 assert.equal(pair[1]-pair[0],step,'처음 반겨 준 별끼리만');
 if(process.env.CAPTURE_DIR){await p.waitForTimeout(400);await p.screenshot({path:process.env.CAPTURE_DIR+'/auto'+n+'.png'});}
 await p.waitForSelector('.reunion-star',{state:'detached'});
 assert.equal(await read(),before,'저장된 자리, 성장, 반짝이 유지');assert.deepEqual(errors,[]);
 console.log(n,'마리 PASS',pair.join('·'));await p.close();
}));
await browser.close();
