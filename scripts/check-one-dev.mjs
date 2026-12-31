// Use fresh browser contexts only. Never access the player's browser profile.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createState,createTempoState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
const url=process.argv[2]||'http://127.0.0.1:8873/';
const prefix='playground:',key=prefix+'tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(mode,width,lang){
 const p=await browser.newPage({hasTouch:true,viewport:{width,height:844},locale:lang});
 p.setDefaultTimeout(16000);
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const old=createState(Date.now()-25000),other=createTempoState();
 old.gold=431;other.gold=777;
 const data={[prefix+PREFS_KEY]:JSON.stringify({...defaultPreferences(),language:lang}),'tiny-dust-club-v1:E:launch':'public-sentinel'};
 if(mode==='both'){
  data[key]=JSON.stringify(old);
  data[key+':before-unify']=JSON.stringify(old);
  data[key+':pre-one-sky']='sky';
  data[prefix+'tiny-dust-before-import-v1']='backup';
 }
 if(mode!=='fresh')data[key+':E']=JSON.stringify(other);
 await p.addInitScript(([data,key,prefix,mode])=>{
  if(localStorage.getItem('one-dev-fixture'))return;
  localStorage.setItem('one-dev-fixture','1');
  for(const [k,v] of Object.entries(data))localStorage.setItem(k,v);
  if(mode==='both'){
   sessionStorage.setItem(key,'old scene');
   sessionStorage.setItem(prefix+'dustgame-practice-mode','on');
  }
 },[data,key,prefix,mode]);
 const get=k=>p.evaluate(k=>localStorage.getItem(k),k);
 const read=async()=>JSON.parse(await get(key));
 async function enter(path,first=false){
  await p.goto(url+path);if(first){await p.waitForSelector('#beginPlaying');await p.waitForTimeout(450);await p.tap('#beginPlaying');}await p.waitForSelector('.room-playfield');await p.waitForTimeout(450);
  assert.equal(new URL(p.url()).searchParams.has('tempo'),false);
 }
 try{
  await enter(mode==='both'?'?tempo=E&from=old#room':'',true);
  if(mode==='both')assert.ok(p.url().endsWith('?from=old#room'));
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k))?.tempo,key);
  const s=await read();
  assert.equal(s.tempo.version,1);
  assert.equal(s.gold,60);assert.equal(s.sparkles,6);
  assert.deepEqual(s.dusts.map(d=>d.id),['crumb']);
  assert.equal(s.dusts[0].goldRemaining,60000);
  for(const k of [key+':E',key+':before-unify',key+':pre-one-sky',prefix+'tiny-dust-before-import-v1'])assert.equal(await get(k),null);
  assert.equal(await p.evaluate(k=>sessionStorage.getItem(k),key),null);
  await p.locator('.birth-slot,#glowTrigger').first().tap();
  await p.tap('#placeMix');
  await p.waitForSelector('#glowTrigger.is-calling');
  await p.tap('#glowTrigger');
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k))?.pending,key);
  const {pending}=await read();assert.equal(pending.end-pending.start,5000);
  await enter(mode==='both'?'':'?tempo=E');
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).dusts.length===2,key);
  assert.equal((await read()).pending,null);
  if(mode==='both'){
   await p.goto(url+'?dev=1&tempo=E');
   await p.waitForSelector('#practiceMode',{state:'attached'});
   assert.ok(await p.isChecked('#practiceMode'));
   await p.locator('#practiceMode').evaluate(el=>el.click());
   await p.waitForSelector('#practiceMode:not(:checked)',{state:'attached'});
   assert.equal((await read()).dusts.length,2);
  }
  assert.equal(await get('tiny-dust-club-v1:E:launch'),'public-sentinel');
  assert.deepEqual(errors,[]);
  console.log(mode,width,lang,'OK');
 }catch(e){await p.screenshot({path:'/tmp/reset-'+mode+'.png'});console.log(mode,errors,p.url(),(await p.innerText('body')).slice(0,250));throw e;}
 finally{await p.close()}
}
try{await check('both',390,'ko');await check('other',1280,'en');await check('fresh',390,'ko');}
finally{await browser.close()}
