// T-20: neighbours that cover each other step aside. Run against a local build or the preview URL.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';

const url=process.argv[2]||'http://127.0.0.1:8301/',KEY='tiny-dust-club-v1';
const SPECIES=['crumb','soot','pink','puff','violet','star','milk','toast','sprout','moss'];
const browser=await chromium.launch({channel:'chrome'});
async function open({width,n=3,pos={},en=false,reduce=false,mutate='',xp=4}){
 const page=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko',reducedMotion:reduce?'reduce':'no-preference'});
 page.setDefaultTimeout(20000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await page.goto(url,{waitUntil:'domcontentloaded'});
 await page.tap('#beginPlaying');await page.waitForTimeout(500);
 await page.evaluate(({KEY,SPECIES,n,pos,en,mutate,xp})=>{
  const s=JSON.parse(localStorage.getItem(KEY));
  for(let uid=2;uid<=n;uid++)s.dusts.push({uid,id:SPECIES[(uid-1)%10],stored:false,nickname:'',readStories:[],xp});
  s.nextUid=n+1;s.roomLevel=Math.max(s.roomLevel,Math.ceil(n/2));
  Object.assign(s.roomPositions.dust,pos);
  if(mutate)new Function('s',mutate)(s);
  localStorage.setItem(KEY,JSON.stringify(s));
  if(en){const p='tiny-dust-settings-v1',v=JSON.parse(localStorage.getItem(p));v.language='en';localStorage.setItem(p,JSON.stringify(v));}
 },{KEY,SPECIES,n,pos,en,mutate,xp});
 await page.reload({waitUntil:'domcontentloaded'});
 await page.waitForSelector('.room-dust');
 return Object.assign(page,{failures:errors});
}
const at=(page,uid)=>page.evaluate(uid=>{const f=document.querySelector('.room-playfield').getBoundingClientRect(),r=document.querySelector(`.room-dust[data-dust="${uid}"]`).getBoundingClientRect();return {x:r.x+r.width/2-f.x,y:r.y+r.height/2-f.y,px:r.x+r.width/2,py:r.y+r.height/2};},uid);
const gap=async(page,a,b)=>{const [p,q]=[await at(page,a),await at(page,b)];return Math.hypot(p.x-q.x,p.y-q.y);};
const saved=page=>page.evaluate(KEY=>JSON.parse(localStorage.getItem(KEY)).roomPositions,KEY);
// Which star actually receives a tap at the drawn center of each star.
const reach=(page,uids)=>page.evaluate(uids=>uids.filter(uid=>{const r=document.querySelector(`.room-dust[data-dust="${uid}"]`).getBoundingClientRect();return document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.closest('.room-dust')?.dataset.dust===String(uid);}).length,uids);
const settled=page=>page.waitForFunction(()=>!document.querySelector('.scooting'));
const snap=(page,name)=>process.env.CAPTURE_DIR?page.screenshot({path:join(process.env.CAPTURE_DIR,name+'.png')}):null;
const pair={1:{x:45,y:50},2:{x:50,y:50},3:{x:80,y:20}};

const cases={
 async pair320(){return pairCase(320)},
 async pair390(){return pairCase(390)},
 async pair430en(){return pairCase(430,true)},
 async pair1280en(){return pairCase(1280,true)},
 async reduced(){
  const page=await open({width:390,pos:pair,reduce:true});
  await page.waitForSelector('.scoot-words');
  assert.equal(await page.locator('.scooting').count(),0);
  assert.ok(await gap(page,1,2)>=29);
  return page;
 },
 async young(){
  // Lv.1 and Lv.2 stars do not talk yet; they step aside quietly.
  const page=await open({width:390,pos:pair,xp:2});let words=0;
  for(let i=0;i<40;i++){words+=await page.locator('.scoot-words').count();await page.waitForTimeout(200);}
  assert.equal(words,0);assert.ok(await gap(page,1,2)>=29);assert.equal(await reach(page,[1,2]),2);
  return page;
 },
 async home(){
  // Tapping the gold/storage flow rebuilds the room; the star must not jump back or repeat its line.
  const page=await open({width:390,pos:pair});
  await page.waitForSelector('.scoot-words');await settled(page);
  const before=await at(page,2);
  await page.tap('nav [data-page="storage"]');await page.tap('nav [data-page="room"]');
  await page.waitForSelector('.room-dust');
  assert.ok(Math.abs((await at(page,2)).x-before.x)<=23);
  assert.ok(await page.evaluate(()=>parseFloat(document.querySelector('.room-dust[data-dust="2"]').style.left))>50);
  // Drag the neighbour away: the other star returns to the spot the player chose.
  const p=await at(page,1);
  await page.mouse.move(p.px,p.py);await page.mouse.down();await page.waitForTimeout(700);
  await page.mouse.move(p.px-60,p.py+40,{steps:6});await page.mouse.up();
  await page.waitForFunction(()=>Math.abs(parseFloat(document.querySelector('.room-dust[data-dust="2"]').style.left)-50)<.2);
  const s=await saved(page);
  assert.deepEqual(s.dust[2],pair[2]);assert.ok(s.dust[1].x<40);
  return page;
 },
 async placement(){
  const page=await open({width:390,pos:pair});
  await page.waitForSelector('.scoot-words');await settled(page);
  await page.evaluate(()=>{const b=[...document.querySelectorAll('.room-gesture-tools button,.care-mode button')].find(b=>/배치/.test(b.ariaLabel||b.textContent));b.click();});
  await page.waitForSelector('.placement-mode');
  assert.equal(await page.evaluate(()=>document.querySelector('.room-dust[data-dust="2"]').style.left),'50%');
  await page.waitForTimeout(4500);
  assert.equal(await page.evaluate(()=>document.querySelector('.room-dust[data-dust="2"]').style.left),'50%');
  return page;
 },
 async press(){
  // A press during the walk stops the star under the finger instead of jumping.
  const page=await open({width:390,pos:pair});
  await page.waitForSelector('.scooting');await page.waitForTimeout(1500);
  const p=await at(page,2);
  await page.mouse.move(p.px,p.py);await page.mouse.down();
  const q=await at(page,2);
  assert.ok(Math.hypot(p.x-q.x,p.y-q.y)<5,JSON.stringify([p,q]));
  assert.equal(await page.locator('.scooting').count(),0);
  await page.mouse.up();
  return page;
 },
 async dense(){
  // The selected star of a 50-star room gets space; the rest of the grid stays still.
  const page=await open({width:320,n:50,pos:{1:{x:50,y:50},4:{x:50,y:50}}});
  const uids=Array.from({length:50},(_,i)=>i+1),spots=()=>page.evaluate(()=>[...document.querySelectorAll('.room-dust')].map(e=>[e.style.left,e.style.top].join()));
  const a=await spots(),r0=await reach(page,uids);
  await page.waitForTimeout(8500);
  const b=await spots(),moved=a.filter((v,i)=>v!==b[i]).length,r1=await reach(page,uids);
  console.log('dense moved',moved,'tappable centers',r0,'→',r1);
  assert.ok(moved>=1&&moved<=6);assert.ok(r1>=r0);
  await snap(page,'dense');
  return page;
 }
};
async function pairCase(width,en=false){
 const pos=width===1280?{1:{x:49,y:50},2:{x:50,y:50},3:{x:80,y:20}}:pair;
 const page=await open({width,pos,en}),before=await saved(page),r0=await reach(page,[1,2]);
 assert.ok(await gap(page,1,2)<30);
 const line=await page.waitForSelector('.scoot-words'),text=await line.innerText();
 assert.match(text,en?/Tight spot!/:/자리가 좁네!/);
 const box=await line.boundingBox();
 assert.ok(box.x>=0&&box.x+box.width<=width);
 await page.waitForTimeout(500);await snap(page,width+'-words');
 await settled(page);await page.waitForTimeout(100);
 const d=await gap(page,1,2),r1=await reach(page,[1,2]);
 assert.ok(d>=29&&d<60,String(d));assert.equal(r1,2);
 await snap(page,width+'-after');
 assert.deepEqual(await saved(page),before);
 // Same neighbours: it neither moves nor talks again.
 await page.waitForSelector('.scoot-words',{state:'detached'});
 await page.waitForTimeout(4500);
 assert.equal(await page.locator('.scoot-words').count(),0);
 console.log(width,'gap',Math.round(d),'tappable',r0,'→',r1);
 return page;
}
try{
 const queue=Object.entries(cases);let failed=0;
 await Promise.all(Array.from({length:4},async()=>{for(let c;c=queue.shift();){try{const page=await c[1]();assert.deepEqual(page.failures,[]);await page.close();console.log('PASS',c[0]);}catch(e){failed++;console.log('FAIL',c[0],e.message.slice(0,400));}}}));
 if(failed)process.exitCode=1;
}finally{await browser.close();}
