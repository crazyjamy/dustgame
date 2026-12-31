// T-11: each star's own greeting. Run against a local build or the preview URL.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8311/',prefix=url.includes('/playground/dustgame')?'playground:':'',KEY=prefix+'tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(width){
 const quiet=width===430,en=width>=430,errors=[];
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko',reducedMotion:quiet?'reduce':'no-preference'});
 p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 const snap=async id=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+width+'-'+id+'.png'})};
 const read=()=>p.evaluate(KEY=>JSON.parse(localStorage.getItem(KEY)),KEY);
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.tap('#beginPlaying');await p.waitForTimeout(600);
 // An old save: six Solas with no greeting, one of them in storage, and a nicknamed Umbra.
 await p.evaluate(({KEY,en})=>{
  const s=JSON.parse(localStorage.getItem(KEY));s.roomLevel=25;
  for(const d of s.dusts)delete d.greeting;
  for(let uid=2;uid<=7;uid++)s.dusts.push({uid,id:uid===2?'soot':'crumb',nickname:uid===2?'콩이':'',xp:uid===4?4:0,stored:uid===7,readStories:[]});
  s.nextUid=8;s.sparkles=99;
  [[1,20,26],[2,50,34],[3,80,26],[4,20,56],[5,80,56],[6,50,12]].forEach(([u,x,y])=>s.roomPositions.dust[u]={x,y});
  localStorage.setItem(KEY,JSON.stringify(s));
  const k=KEY.replace('club','settings'),v=JSON.parse(localStorage.getItem(k));v.language=en?'en':'ko';localStorage.setItem(k,JSON.stringify(v));
 },{KEY,en});
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('.room-dust');await p.waitForTimeout(700);
 // Birth, with the nearest neighbour remembered.
 // 은하계가 차 있든 비어 있든 재료를 놓고 같은 별을 만난다.
 await p.evaluate(()=>(document.querySelector('.birth-slot')||document.querySelector('#glowTrigger')).click());await p.waitForSelector('#mixContent');
 for(const [k,v] of Object.entries({group:'daily',rarity:'common',essence:'moon'}))await p.tap('#pick-'+v);
 if(await p.locator('#placeMix').count()){await p.tap('#placeMix');await p.waitForSelector('#modal.hidden',{state:'attached'});await p.tap('#glowTrigger');}else await p.tap('#summon');await p.waitForSelector('.sky-visit');
 await p.waitForTimeout(1900);await snap('birth');
 await p.waitForTimeout(700);
 const born=await read(),child=born.dusts.find(d=>d.uid===8);
 const solas=born.dusts.filter(d=>d.id==='crumb');
 assert.equal(solas.length,7);assert.equal(new Set(solas.slice(0,6).map(d=>d.greeting)).size,6);
 assert.equal(solas[0].greeting,'spin');assert.ok(child.metBy,'first visitor saved');
 assert.ok(born.dusts.slice(0,7).every(d=>d.metBy===undefined));
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('.room-dust');await p.waitForTimeout(700);
 const again=await read();
 assert.deepEqual(again.dusts.map(d=>[d.uid,d.greeting,d.metBy]),born.dusts.map(d=>[d.uid,d.greeting,d.metBy]));
 // Tapping two Solas plays two different movements (a Lv.1 and a Lv.3 star).
 const seen=[];
 for(const uid of [1,4]){
  await p.evaluate(uid=>document.querySelector(`.room-dust[data-dust="${uid}"]`).click(),uid);
  await p.waitForSelector(`.room-dust[data-dust="${uid}"][data-touch-phase="greet"]`);
  await p.waitForTimeout(700);
  seen.push(await p.evaluate(uid=>document.querySelector(`.room-dust[data-dust="${uid}"]`).getAnimations({subtree:true}).filter(a=>a.effect.getKeyframes().some(k=>k.transformOrigin)).map(a=>JSON.stringify(a.effect.getKeyframes().map(k=>[k.rotate,k.scale,k.translate]))),uid));
  await snap('tap-'+uid);
  await p.waitForSelector('[data-touch-phase]',{state:'detached'});
 }
 if(quiet)assert.deepEqual(seen,[[],[]]);
 else{assert.equal(seen[0].length,1);assert.equal(seen[1].length,1);assert.notEqual(seen[0][0],seen[1][0]);}
 // Detail: resident, then the stored star.
 async function profile(uid,met){
  await p.tap('#modal [data-shared-story]');
  const row=p.locator('.star-greeting-group');await row.waitFor();
  assert.equal(await row.locator('.star-met-by').count(),met?1:0);
  assert.ok(await row.evaluate(el=>el.scrollWidth<=el.clientWidth&&el.closest('.modal-body').scrollWidth<=el.closest('.modal-body').clientWidth));
  await row.scrollIntoViewIfNeeded();await p.waitForTimeout(350);await snap('detail-'+uid);
  if(quiet)return assert.equal(await p.locator('[data-star-greet]').count(),0);
  assert.ok(await p.locator('[data-star-greet]').evaluate(b=>b.offsetHeight>=44));
  await p.tap('[data-star-greet]');await p.waitForTimeout(500);await snap('replay-'+uid);
  assert.ok(await p.evaluate(()=>{const a=document.querySelector('#modal .shared-book-profile .dust-art'),r=a.getBoundingClientRect(),m=document.querySelector('#modal .modal-body').getBoundingClientRect();return a.getAnimations().some(x=>x.id==='greeting')&&r.bottom>m.top+r.height/2;}));
 }
 await p.evaluate(()=>{const b=document.createElement('button');b.dataset.detail='crumb';b.dataset.detailUid=8;b.id='probe';document.querySelector('#main').append(b);b.click();b.remove();});
 await profile(8,true);
 const text=await p.innerText('.star-greeting-group');
 assert.match(text,en?/My greeting[\s\S]*First to say hello/:/내 인사[\s\S]*처음 반겨 준 별/);
 await p.tap('#modal .close');await p.waitForTimeout(400);
 await p.tap('nav [data-page="storage"]');await p.waitForTimeout(500);
 await p.locator('#storagePanel [data-detail-uid="7"]').first().tap();
 await profile(7,false);
 assert.deepEqual(errors,[]);
 console.log(width,'PASS',child.greeting,child.metBy.uid,text.replace(/\s+/g,' '));
}
try{await Promise.all([320,390,430,1280].map(check));}finally{await browser.close();}
