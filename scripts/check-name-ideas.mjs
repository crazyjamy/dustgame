// T-03: nickname suggestions. Run against a local build or the hosted URL.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {MOOD_NAMES,STAR_NAMES} from '../web/name-ideas.mjs';

const url=process.argv[2]||'http://127.0.0.1:8301/',KEY='tiny-dust-club-v1',PREF='tiny-dust-settings-v1';
const browser=await chromium.launch({channel:'chrome'});
let failed=0;
try{
 await Promise.all([[320,568],[390,844],[430,932,true],[1280,800,true],[390,844,true,true]].map(async([width,height,en=false,reduce=false])=>{
  const label=`${width} ${en?'en':'ko'}${reduce?' reduced':''}`,at=en?1:0;
  try{
   const p=await browser.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko',reducedMotion:reduce?'reduce':'no-preference'});
   p.setDefaultTimeout(8000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
   const snap=name=>process.env.CAPTURE_DIR?p.screenshot({path:join(process.env.CAPTURE_DIR,`${label.replaceAll(' ','-')}-${name}.png`)}):null;
   const names=()=>p.evaluate(KEY=>JSON.parse(localStorage.getItem(KEY)).dusts.map(d=>d.nickname),KEY);
   const own=STAR_NAMES.crumb[at].split(' '),mood=MOOD_NAMES['조용한 관찰자'][at].split(' ');
   await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(600);
   // Star 1 is Lv.5, star 2 already uses one of its own names, star 3 is Lv.4.
   await p.evaluate(({KEY,PREF,en,taken})=>{
    const s=JSON.parse(localStorage.getItem(KEY));s.dusts[0].xp=8;
    s.dusts.push({uid:2,id:'soot',stored:true,nickname:taken,readStories:[],xp:8},{uid:3,id:'pink',stored:false,nickname:'',readStories:[],xp:6});
    s.nextUid=4;localStorage.setItem(KEY,JSON.stringify(s));
    const v=JSON.parse(localStorage.getItem(PREF));v.language=en?'en':'ko';localStorage.setItem(PREF,JSON.stringify(v));
   },{KEY,PREF,en,taken:own[0]});
   await p.reload({waitUntil:'domcontentloaded'});
   const input=p.locator('#nicknameInput'),dice=p.locator('#suggestNickname'),note=p.locator('#nicknameError');
   const detail=async uid=>{await p.waitForSelector(`.room-dust[data-dust="${uid}"]`);await p.waitForTimeout(500);await p.locator(`.room-dust[data-dust="${uid}"]`).tap({force:true});await p.locator('#dustPopup [data-detail]').first().tap();await p.waitForSelector('#modal:not(.hidden) .star-identity');};
   const open=async()=>{await detail(1);await p.locator('#modal [data-rename="1"]').tap();await dice.waitFor();await p.waitForTimeout(350);};
   await open();
   assert.equal(await input.inputValue(),'');await snap('open');
   const box=await dice.boundingBox(),field=await input.boundingBox();
   assert.ok(box.height>=44&&box.width>=44,JSON.stringify(box));assert.ok(field.width>=120,String(field.width));
   assert.ok(box.x+box.width<=width&&Math.abs(box.y-field.y)<2);
   const seen=[];
   for(let i=0;i<14;i++){await dice.tap();seen.push(await input.inputValue());}
   assert.equal(new Set(seen).size,14);
   assert.deepEqual(seen.slice(0,2).sort(),own.slice(1).sort());
   assert.deepEqual(seen.slice(2).sort(),[...mood].sort());
   assert.ok((await note.innerText()).includes(seen.at(-1)));
   assert.equal(await p.evaluate(()=>document.activeElement.id==='nicknameInput'),false);
   assert.ok(await p.evaluate(()=>{const m=document.querySelector('#modal .modal-card')||document.querySelector('#modal');return m.scrollWidth<=m.clientWidth+1;}));
   await snap('idea');
   assert.deepEqual(await names(),['',own[0],'']);
   // Closing keeps the old name; saving uses the one in the field.
   await p.locator('#modal .close').tap();await p.waitForTimeout(400);
   assert.deepEqual(await names(),['',own[0],'']);
   await p.reload({waitUntil:'domcontentloaded'});await open();
   await dice.tap();const pick=await input.inputValue();
   await p.locator('#nicknameForm [type="submit"]').tap();await p.waitForTimeout(500);
   assert.deepEqual(await names(),[pick,own[0],'']);
   await p.reload({waitUntil:'domcontentloaded'});await open();
   assert.equal(await input.inputValue(),pick);
   await input.fill(en?'My star':'직접 지은 이름');assert.equal(await note.innerText(),'');
   await p.locator('#nicknameForm [type="submit"]').tap();await p.waitForTimeout(500);
   assert.equal((await names())[0],en?'My star':'직접 지은 이름');
   await p.reload({waitUntil:'domcontentloaded'});await detail(3);
   assert.equal(await p.locator('#modal [data-rename]').count(),0);
   assert.deepEqual(errors,[]);
   console.log('PASS',label,seen.slice(0,4).join(' '),'→',pick);await p.close();
  }catch(e){failed++;console.log('FAIL',label,e.message.slice(0,500));}
 }));
}finally{await browser.close();}
if(failed)process.exitCode=1;
