// T-23: 도감 → 종 소개 → 보관함(은하계·탐험·보관) → 은하계, 필터, 테마 핀과 재료 채우기를 실제로 눌러 본다.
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
 // 첫 귀환과 첫 설치물까지 마쳐야 나리가 여러 할 일을 권한다.
 s.adventureCount=1;s.ownedFurniture=['rug'];
 s.materials.rarity.rare=0;s.materials.essence.leaf=2;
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
  const load=async (target,sparkles=6)=>{
   await p.evaluate(({s,lang,target,sparkles})=>{
    const pref='tiny-dust-settings-v1';
    localStorage.setItem(pref,JSON.stringify({...JSON.parse(localStorage.getItem(pref)),language:lang}));
    s.collectionBook.target=target;s.sparkles=sparkles;localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
   },{s:state(),lang,target,sparkles});
   await p.reload({waitUntil:'load'});await p.waitForTimeout(500);
  };
  const snap=async name=>{await p.waitForTimeout(350);if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,`flow-${width}-${lang}-${name}.png`)});};
  const ok=async (label,root)=>{
   const r=await p.evaluate(root=>{const e=document.querySelector(root);return {over:document.documentElement.scrollWidth-innerWidth,
    small:[...e.querySelectorAll('button')].filter(b=>b.checkVisibility()&&b.getBoundingClientRect().height<43.5).map(b=>b.outerHTML.slice(0,90)),
    wide:[...e.querySelectorAll('*')].filter(x=>x.scrollWidth>x.clientWidth+2&&getComputedStyle(x).overflowX!=='visible'&&!x.closest('svg,select')).map(x=>x.className),
    ko:document.documentElement.lang==='en'?(e.innerText.match(/[가-힣]+/g)||[]):[]};},root);
   // 글자와 여백 가이드의 크기만 쓴다. 13px은 카드 하단 버튼에만 허용한다.
   const odd=await p.evaluate(root=>[...document.querySelector(root).querySelectorAll('*')].filter(e=>e.checkVisibility()&&!e.closest('svg,select,.random-seed')&&[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())).map(e=>[parseFloat(getComputedStyle(e).fontSize),e]).filter(([size,e])=>![12,14,16,18].includes(size)&&!(size>=20&&size<=24)&&!(size===13&&e.closest('.theme-goal-actions,.storage-actions'))).map(([size,e])=>size+' '+e.textContent.trim().slice(0,24)),root);
   assert.deepEqual(odd,[],label+' 가이드에 없는 글자 크기');
   // 짧은 이름은 단어 중간에서 끊기지 않고 자기 칸 안에 들어간다.
   const cut=await p.evaluate(root=>[...document.querySelector(root).querySelectorAll('.star-stages span')].filter(e=>e.childElementCount===0&&e.checkVisibility()).filter(e=>{const r=document.createRange(),t=e.firstChild;return t&&t.data.split(' ').some((w,i,a)=>{const from=a.slice(0,i).join(' ').length+(i?1:0);r.setStart(t,from);r.setEnd(t,from+w.length);return r.getClientRects().length>1||r.getBoundingClientRect().width>e.parentElement.getBoundingClientRect().width+.5;});}).map(e=>e.textContent),root);
   assert.deepEqual(cut,[],label+' 단어 끊김');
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
  // 테마 노트에서 핀 → 별 만나기에서 재료 채우기 → 부족분 구매 → 탄생 → 다음 추천
  const mixOpen=()=>p.evaluate(()=>document.querySelector('#glowTrigger').click());
  const values=()=>p.$$eval('#mixContent select',e=>e.map(x=>x.value));
  await load(null,200);
  const mains=()=>p.locator('#mixContent .button.primary').count();
  await mixOpen();await p.waitForSelector('.goal-row');await snap('5-suggested');await ok('처음','#mixContent');
  assert.equal(await mains(),1);assert.equal(await p.locator('#mixContent button').count(),3,'추천, 랜덤, 재료로 고르기');assert.equal(await p.locator('#mixContent select').count(),0);
  await p.tap('#mixMode');await p.waitForSelector('#mixContent select');assert.equal(await p.locator('#summon:disabled').count(),1);await snap('5b-picking');await ok('재료 고르기','#mixContent');
  await p.selectOption('#pick-group','daily');await p.selectOption('#pick-rarity','common');await p.selectOption('#pick-essence','moon');await p.waitForSelector('#summon:not(:disabled)');await snap('5c-ready');
  await p.tap('#recipeToggle');await p.waitForSelector('#mixRecipes:not([hidden])');await snap('5d-journal');await ok('조합 수첩','#mixContent');
  await p.tap('#mixRecipes [data-recipe="pink"]');await p.waitForSelector('#mixRecipes',{state:'hidden'});assert.deepEqual(await values(),['pop','common','spark']);
  await p.tap('#mixMode');await p.waitForSelector('#mixContent select',{state:'detached'});assert.equal(await p.locator('#summon:not(:disabled)').count(),1);
  await ok('추천','#modal .goal-row');
  assert.equal(await p.locator('.goal-row.is-pinned,.goal-row[data-recipe]').count(),0);
  await p.tap('.goal-row');await p.waitForSelector('#modal [data-collect-target="soot"]');
  await p.tap('#modal .close');await p.waitForSelector('#modal.hidden',{state:'attached'});
  await p.tap('nav [data-page="collection"]');await p.tap('[data-collection-tab="themes"]');
  await p.tap('#theme-card-neighbors [data-collect-target]');
  await p.waitForSelector('#theme-card-neighbors [data-recipe="soot"]');
  assert.equal(await p.locator('#modal.hidden').count(),1,'테마 노트에 머문다');
  assert.equal(await p.evaluate(()=>document.activeElement.dataset.recipe),'soot');
  await p.locator('#theme-card-neighbors').scrollIntoViewIfNeeded();await snap('6-theme');await ok('테마 노트','#theme-card-neighbors');
  await p.tap('[data-collection-tab="dust"]');await p.waitForSelector('.dust-tile.is-goal');await snap('7-dex-goal');
  await p.tap('nav [data-page="room"]');await p.waitForTimeout(300);
  await p.evaluate(()=>document.querySelector('#roomQuestGuide').click());await p.waitForSelector('#goalPanel');await snap('8-nari');await ok('나리','#goalPanel');
  for(let n=0;n<8&&!await p.locator('#goalPanel .goal-row').count();n++)await p.tap('[data-nari-next]');
  assert.equal(await p.locator('#goalPanel .goal-row.is-pinned').count(),1);await snap('9-nari-goal');await ok('나리 목표','#goalPanel');
  await p.tap('#modal .close');await p.waitForSelector('#modal.hidden',{state:'attached'});
  await mixOpen();await p.waitForSelector('.goal-row.is-pinned');
  assert.deepEqual(await values(),[],'창을 열기만 하면 랜덤이 기본이다');await snap('10-pinned');
  await p.tap('.goal-row');await p.waitForSelector('[data-bundle]');
  assert.deepEqual(await values(),['daily','rare','leaf']);
  assert.equal(await p.evaluate(()=>document.activeElement.hasAttribute('data-bundle')),true);
  assert.equal(await mains(),1);await snap('11-filled');await ok('별 만나기','#mixContent');
  await p.tap('[data-bundle]');await p.waitForSelector('#summon:not(:disabled)');
  assert.deepEqual(await values(),['daily','rare','leaf']);await p.waitForSelector('[data-bundle]',{state:'detached'});
  await p.tap('#summon');
  await p.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).collectionBook.discovered.includes('soot'));
  await p.waitForTimeout(900);await snap('12-born');
  await p.reload({waitUntil:'load'});await p.waitForTimeout(500);
  await mixOpen();await p.waitForSelector('.goal-row[data-detail="violet"]');
  // 반짝이가 모자라면 살 수 없고 별 쓰다듬기로 안내한다. 단서 창에서는 목표를 풀 수 있다.
  await load('soot',0);
  await mixOpen();await p.tap('.goal-row');await p.waitForSelector('#mixContent [data-guide-pet]');assert.equal(await mains(),1);
  assert.equal(await p.locator('#mixContent [data-bundle]').count(),0);await snap('13-short');await ok('반짝이 부족','#mixContent');
  await p.tap('#modal .close');await p.waitForSelector('#modal.hidden',{state:'attached'});
  await p.tap('nav [data-page="collection"]');await p.tap('.dust-tile.is-goal');await p.waitForSelector('#modal [data-clear-target]');await snap('14-clue');await ok('단서','#modal .detail-collect-target');
  await p.tap('#modal [data-clear-target]');await p.waitForSelector('#modal [data-collect-target="soot"]');
  await p.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).collectionBook.target===null);
  assert.equal(await p.locator('.dust-tile.is-goal').count(),0);
  assert.deepEqual(errors,[]);await p.close();console.log(width,lang,'ok');
 };
 const failures=[];
 await Promise.all([0,1,2,3].map(async()=>{while(cases.length){const c=cases.shift();try{await run(c);}catch(e){failures.push(c.join(' '));console.log(c.join(' '),'실패',e.message.split('\n').slice(0,14).join('\n'));}}}));
 assert.deepEqual(failures,[]);
}finally{await browser.close();}
console.log('species flow ok');
