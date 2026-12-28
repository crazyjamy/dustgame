// Exercise each installed prop with an isolated browser save.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {DUSTS} from '../web/dust-data.mjs';
import {personality} from '../web/dust-life.mjs';
import {playIds,playCopy} from '../web/furniture-play.mjs';
const url=process.argv[2]||'http://127.0.0.1:8379/',key='tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
const queue=playIds.slice();
async function check(width){
 const en=width>=430,errors=[];
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko'});
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(12000);
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(600);
 const initial=await p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
 async function prepare(id,group=false){
  const species=DUSTS.find(d=>personality(d.id).favorite.id===id)?.id||'crumb';
  await p.evaluate(({key,initial:s,en,id,species,group})=>{
   const pref='tiny-dust-settings-v1',v=JSON.parse(localStorage.getItem(pref));
   v.language=en?'en':'ko';localStorage.setItem(pref,JSON.stringify(v));
   s.roomLevel=10;
   s.dusts[0].id=species;
   s.roomPositions.dust[1]={x:62,y:57};
   s.roomPositions.furniture[id]={x:50,y:52};
   if(id.startsWith('trip-')){
    const j=s.starTrips,i=Number(id.slice(5));
    j.crafted[i]=j.placed[i]=j.blueprints[i]=true;j.levels[i]=1;
   }else{
    s.ownedFurniture=[id];s.decorations=[id];s.furnitureLevels[id]=1;
   }
   if(group){
    s.dusts.push({...s.dusts[0],uid:2},{...s.dusts[0],uid:3,id:'sprout'});
    s.nextUid=4;s.roomPositions.dust[2]={x:37,y:52};s.roomPositions.dust[3]={x:30,y:15};
    s.decorations.push('plant');s.ownedFurniture.push('plant');s.furnitureLevels.plant=1;
    s.roomPositions.furniture.plant={x:15,y:18};
   }
   localStorage.setItem(key,JSON.stringify(s));
  },{key,initial,en,id,species,group});
  await p.reload({waitUntil:'domcontentloaded'});
  await p.waitForSelector('.decor[data-room-id="'+id+'"]');
  await p.waitForTimeout(400);
 }
 const save=()=>p.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));return [s.roomPositions,s.dusts,s.gold,s.sparkles,s.decorations]},key);
 const snap=async name=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,name+'.png')});};
 async function tap(id){
  const el=p.locator('.decor[data-room-id="'+id+'"]');
  const r=await el.boundingBox();
  await p.touchscreen.tap(r.x+r.width*.32,r.y+r.height*.48);
  const button=p.locator('[data-furniture-play]');
  await button.waitFor();
  assert.equal(await button.count(),1);
  assert.ok((await button.innerText()).includes(playCopy(id,(ko,eng)=>en?eng:ko)));
  return button;
 }
 for(let id;id=queue.shift();){
  try{
   await prepare(id);
   const before=await save();
   const button=await tap(id);
   await button.tap();
   await p.waitForSelector('[data-playing-at="'+id+'"]');
   await p.waitForTimeout(1430);
   assert.equal(await p.locator('[data-playing-at]').count(),1);
   if(id!=='rug')assert.equal(await p.locator('.decor svg path[pathLength="1"]').count(),1);
   await snap(id);
   await p.waitForSelector('[data-playing-at]',{state:'detached'});
   assert.equal(await p.locator('.decor svg path[pathLength="1"]').count(),0);
   const line=p.locator('.life-bubble[data-speaking="moment"]');
   assert.equal(await line.count(),1);
   assert.equal(await line.innerText(),playCopy(id,(ko,eng)=>en?eng:ko,true));
   assert.deepEqual(await save(),before);
   assert.deepEqual(errors,[]);
   console.log(width,id,'PASS');
  }catch(e){await snap('failed-'+id);throw new Error(id+' '+errors.join(' ')+' '+e.message)}
 }
 if(width===390){
  await prepare('rug',true);
  const before=await save();
  const t=Date.now();
  await p.waitForSelector('[data-playing-at]',{timeout:22500});
  assert.ok(Date.now()-t>=9000);
  assert.equal(await p.locator('[data-playing-at]').count(),1);
  await p.waitForTimeout(1200);await snap('group');
  await p.waitForSelector('[data-playing-at]',{state:'detached'});
  const button=await tap('rug');
  assert.match(await button.innerText(),/#1/);
  await button.tap();
  await p.waitForSelector('[data-playing-at="rug"]');
  await p.tap('nav [data-page="storage"]');
  assert.equal(await p.locator('[data-playing-at]').count(),0);
  assert.deepEqual(await save(),before);assert.deepEqual(errors,[]);
  console.log('multiple props + duplicates + interruption PASS');
 }
 await p.close();
}
try{
 const result=await Promise.allSettled([320,390,430,1280].map(check));
 for(const r of result)if(r.status==='rejected'){console.error(r.reason);process.exitCode=1}
}finally{await browser.close()}
