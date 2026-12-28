// T-23: 도감 → 종 소개 → 보관함(은하계·탐험·보관) → 은하계, 필터, 조합 창의 수집 목표를 실제로 눌러 본다.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {createState,restore} from '../web/dust-engine.mjs';
import {startAdventure} from '../web/adventures.mjs';
import {completeObservation,completeCompanionFarewell} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';

const url=process.argv[2]||'http://127.0.0.1:8368/';
const state=()=>{
 const now=Date.now();let s=createState(now);
 s.roomLevel=5;
 s.dusts[0].xp=3;
 const add=(id,extra={})=>{const d={uid:s.nextUid++,id,stored:false,nickname:'',xp:0,readStories:[],...extra};s.dusts.push(d);return d;};
 // 새 별의 골드 시계는 불러올 때 채워진다. 만들다 만 별이 섞이지 않게 먼저 한 번 불러온다.
 const goneUid=add('puff',{xp:10,readStories:[0,1,2,3,4],nickname:'구름'}).uid;
 add('crumb',{stored:true,xp:1});const awayUid=add('crumb').uid;add('pink',{stored:true});
 s=restore(JSON.stringify(s),now);
 for(const d of s.dusts)if(!s.collectionBook.discovered.includes(d.id))s.collectionBook.discovered.push(d.id);
 const gone=s.dusts.find(d=>d.uid===goneUid);
 assert.ok(completeObservation(s,gone.uid,readableRecords(s,gone),now));
 assert.ok(completeCompanionFarewell(s,gone.uid,readableRecords(s,gone),now));
 assert.ok(startAdventure(s,awayUid,'bookshelf',now).ok);
 s.selectedUid=1;return restore(JSON.stringify(s),now);
};
const browser=await chromium.launch({channel:'chrome'});
try{
 const local=p=>p.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 const first=await browser.newPage({viewport:{width:390,height:844},locale:'ko'});
 await local(first);await first.goto(url,{waitUntil:'load'});
 await first.click('#beginPlaying');await first.waitForTimeout(800);
 const started=await first.context().storageState();await first.close();
 const cases=[320,390,430,1280].flatMap(w=>['ko','en'].map(l=>[w,l]));
 const run=async([width,lang])=>{
  const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<700,hasTouch:true,deviceScaleFactor:2,locale:lang,storageState:started});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(12000);
  await local(p);await p.goto(url,{waitUntil:'load'});
  const load=async target=>{
   await p.evaluate(({s,lang,target})=>{
    const pref='tiny-dust-settings-v1';
    localStorage.setItem(pref,JSON.stringify({...JSON.parse(localStorage.getItem(pref)),language:lang}));
    s.collectionBook.target=target;localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
   },{s:state(),lang,target});
   await p.reload({waitUntil:'load'});await p.waitForTimeout(500);
  };
  const snap=async name=>{await p.waitForTimeout(350);if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,`flow-${width}-${lang}-${name}.png`)});};
  const ok=async (label,root)=>{
   const r=await p.evaluate(root=>{const e=document.querySelector(root);return {over:document.documentElement.scrollWidth-innerWidth,
    small:[...e.querySelectorAll('button')].filter(b=>b.checkVisibility()&&b.getBoundingClientRect().height<43.5).map(b=>b.outerHTML.slice(0,90)),
    wide:[...e.querySelectorAll('*')].filter(x=>x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).overflowX!=='visible'&&!x.closest('svg,select')).map(x=>x.className),
    ko:document.documentElement.lang==='en'?(e.innerText.match(/[가-힣]+/g)||[]):[]};},root);
   assert.ok(r.over<=0,label);assert.deepEqual(r.small,[],label+' 터치 크기');assert.deepEqual(r.wide,[],label+' 넘침');assert.deepEqual(r.ko.filter(x=>x!=='구름'),[],label+' 영어 화면의 한국어');
  };
  await load('soot');
  await p.tap('nav [data-page="collection"]');await p.waitForSelector('.dust-tile');
  assert.deepEqual(await p.$$eval('.dust-filters button',b=>b.map(e=>[e.dataset.dustFilter,Number(e.querySelector('small').textContent)])),[['all',50],['missing',47],['grown',1]]);
  await snap('1-dex');await ok('도감','#collectionPanel .dex-summary');
  await p.tap('[data-dust-filter="grown"]');assert.equal(await p.locator('.dust-tile').count(),1);
  await p.tap('.dust-tile');await p.waitForSelector('#modal .farewell-memory-card');await snap('2-departed');
  assert.equal(await p.locator('[data-species-stars]').count(),0);
  await p.tap('#modal .close');await p.waitForSelector('#modal.hidden',{state:'attached'});
  await p.tap('[data-dust-filter="all"]');
  await p.tap('[data-species="crumb"]');await p.waitForSelector('#modal .species-page');await snap('3-species');await ok('종 소개','#modal .species-page');
  await p.tap('[data-species-stars="crumb"]');await p.waitForSelector('.species-shelf');await p.waitForTimeout(350);await snap('4-storage');await ok('종별 보관함','#storagePanel');assert.doesNotMatch(await p.locator('#storagePanel').innerText(),/· ·/);
  assert.equal(await p.locator('.species-shelf .storage-card').count(),3);
  assert.equal(await p.locator('#modal.hidden').count(),1);
  assert.equal(await p.evaluate(()=>scrollY),0);
  await p.tap('[data-species-return]');await p.waitForSelector('.dust-tile');
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.species),'crumb');
  await p.tap('[data-species="crumb"]');await p.tap('[data-species-stars="crumb"]');
  await p.tap('[data-storage-all]');assert.equal(await p.locator('.species-shelf').count(),0);
  assert.equal(await p.locator('.storage-card').count(),2);
  await p.tap('nav [data-page="collection"]');await p.tap('[data-species="crumb"]');await p.tap('[data-species-stars="crumb"]');
  await p.tap('[data-visit-star="1"]');await p.waitForSelector('#dustPopup .care-dock');
  // 조합 창 목표: 미발견 별은 단서로
  await p.evaluate(()=>document.querySelector('#glowTrigger').click());await p.waitForSelector('.mix-goal');await snap('5-goal-unknown');await ok('조합 목표','#modal .mix-goal');
  await p.tap('.mix-goal');await p.waitForSelector('#modal .detail-collect-target');assert.equal(await p.locator('[data-collect-target]').count(),0);await snap('6-clue');
  await p.tap('#modal [data-story-back]');await p.waitForSelector('.mix-goal');
  // 만난 별은 조합을 채운다
  await load('pink');
  await p.evaluate(()=>document.querySelector('#glowTrigger').click());await p.tap('.mix-goal');await p.waitForTimeout(200);
  assert.deepEqual(await p.$$eval('#mixContent select',e=>e.map(x=>x.value)),['pop','common','spark']);await snap('7-goal-known');
  assert.deepEqual(errors,[]);await p.close();console.log(width,lang,'ok');
 };
 const failures=[];
 await Promise.all([0,1,2,3].map(async()=>{while(cases.length){const c=cases.shift();try{await run(c);}catch(e){failures.push(c.join(' '));console.log(c.join(' '),'실패',e.message.split('\n').slice(0,14).join('\n'));}}}));
 assert.deepEqual(failures,[]);
}finally{await browser.close();}
console.log('species flow ok');
