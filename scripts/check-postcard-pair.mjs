// T-04: two postcards from the same place. Run against a local build or the hosted URL.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {DUSTS} from '../web/dust-data.mjs';
import {personalPostcard} from '../web/postcard-voices.mjs';

const url=process.argv[2]||'http://127.0.0.1:8301/',KEY='tiny-dust-club-v1',PREF='tiny-dust-settings-v1';
const browser=await chromium.launch({channel:'chrome'});
let failed=0;
try{
 await Promise.all([[320,568],[390,844],[430,932,true],[1280,800],[1280,800,true],[390,844,true,true]].map(async([width,height,en=false,reduce=false])=>{
  const label=`${width} ${en?'en':'ko'}${reduce?' reduced':''}`;
  try{
   const p=await browser.newPage({viewport:{width,height},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko',reducedMotion:reduce?'reduce':'no-preference'});
   p.setDefaultTimeout(8000);
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
   const snap=name=>process.env.CAPTURE_DIR?p.screenshot({path:join(process.env.CAPTURE_DIR,`${label.replaceAll(' ','-')}-${name}.png`)}):null;
   const letters=()=>p.evaluate(KEY=>JSON.stringify(JSON.parse(localStorage.getItem(KEY)).life.postcards),KEY);
   const card=(id,route,at)=>({id:id+':'+route,dustId:id,route,title:'엽서 '+id,text:personalPostcard(id,route,'빛을 따라 걸었어요.'),at});
   // Every species has written from the solar wind route; one letter came from the greenhouse.
   const all=[...DUSTS.map((d,i)=>card(d.id,'window',1e12+i*1000)),card('pink','bookshelf',1e12)];
   await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(600);
   const seed=postcards=>p.evaluate(({KEY,PREF,en,postcards})=>{
    const s=JSON.parse(localStorage.getItem(KEY));s.life.postcards=postcards;s.roomLevel=10;localStorage.setItem(KEY,JSON.stringify(s));
    const v=JSON.parse(localStorage.getItem(PREF));v.language=en?'en':'ko';localStorage.setItem(PREF,JSON.stringify(v));
   },{KEY,PREF,en,postcards});
   const open=async id=>{
    await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(500);
    await p.evaluate(()=>document.querySelector('[data-page="collection"]').click());await p.waitForTimeout(300);
    await p.evaluate(()=>[...document.querySelectorAll('[data-collection-tab="postcards"],[data-postcards]')][0]?.click());
    await p.locator(`[data-postcard="${id}"]`).first().click();await p.waitForSelector('#modal .postcard-pair');await p.waitForTimeout(400);
   };
   await seed(all);await open('crumb:window');
   const cards=p.locator('#modal .journal-postcard'),picks=p.locator('#modal [data-read-with]');
   assert.equal(await cards.count(),1);
   assert.equal(await picks.count(),DUSTS.length-1);
   assert.equal(await p.locator('#modal [data-read-with][aria-pressed="true"]').count(),0);
   await snap('one');
   const before=await letters();
   const soot=p.locator('[data-read-with="soot:window"]'),pink=p.locator('[data-read-with="pink:window"]');
   const size=await soot.boundingBox();assert.ok(size.height>=44&&size.width>=44,JSON.stringify(size));
   await soot.click();await p.waitForTimeout(700);
   assert.equal(await cards.count(),2);
   let fit='beside';if(width<1000)fit='second';
   const [a,b]=[await cards.nth(0).boundingBox(),await cards.nth(1).boundingBox()];
   if(width>=1000)assert.ok(Math.abs(a.y-b.y)<2&&b.x>a.x+a.width-1,'side by side');
   else{
    assert.ok(b.y>=a.y+a.height,'stacked');
    const view=await p.locator('#modal .modal-body').evaluate(el=>{const r=el.getBoundingClientRect();return {top:r.top,bottom:r.bottom};});
    if(b.y+b.height-a.y<=view.bottom-view.top){assert.ok(a.y>=view.top-1&&b.y+b.height<=view.bottom+1,'both letters in view');fit='both';}
    else assert.ok(b.y>=view.top-1&&b.y<view.top+40,'second letter starts the view '+b.y);
   }
   for(const n of [0,1])assert.ok(parseFloat(await cards.nth(n).locator('.postcard-body').evaluate(el=>getComputedStyle(el).fontSize))>=16);
   assert.ok(a.width>=240&&b.width>=240);
   assert.ok(await p.evaluate(()=>[...document.querySelectorAll('#modal .modal-card,#modal .modal-body')].every(m=>m.scrollWidth<=m.clientWidth+1)));
   await snap('two');
   // Another star replaces the second letter; the same star closes it.
   await pink.click();await p.waitForTimeout(500);
   assert.equal(await cards.count(),2);assert.equal(await pink.getAttribute('aria-pressed'),'true');assert.equal(await soot.getAttribute('aria-pressed'),'false');
   if(en)assert.doesNotMatch(await p.locator('#modal').innerText(),/에서 온 다른|함께 읽을|보냄/);
   await pink.click();assert.equal(await cards.count(),1);
   assert.equal(await letters(),before);
   // Alone at its place: no chooser.
   await open('pink:bookshelf').catch(async e=>{throw e;});
   assert.equal(await picks.count(),0);assert.equal(await cards.count(),1);
   assert.deepEqual(errors,[]);
   console.log('PASS',label,`${Math.round(a.width)}+${Math.round(b.width)}px`,fit);await p.close();
  }catch(e){failed++;console.log('FAIL',label,e.message.slice(0,500));}
 }));
}finally{await browser.close();}
if(failed)process.exitCode=1;
