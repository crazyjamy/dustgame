import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';

const url=process.argv[2]||'http://127.0.0.1:8368/';
const browser=await chromium.launch({channel:'chrome'});
try{
 await Promise.all([320,390,430,1280].map(async width=>{
  const en=width>=430;
  const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(15000);
  await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
  const snap=async name=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,width+'-'+name+'.png')});};
  const search=p.locator('#storedSearch'), clear=p.locator('.stored-search button');
  const ids=()=>p.locator('.storage-card:visible [data-take-out]').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.takeOut)));
  const scroll=()=>p.evaluate(()=>scrollY);
  await p.goto(url,{waitUntil:'domcontentloaded'});
  await p.tap('#beginPlaying');
  await p.waitForTimeout(650);
  for(const count of [4,5,20]){
   await p.evaluate(({count,en})=>{
    const key='tiny-dust-club-v1',s=JSON.parse(localStorage.getItem(key));
    const pref='tiny-dust-settings-v1',settings=JSON.parse(localStorage.getItem(pref));
    settings.language=en?'en':'ko';localStorage.setItem(pref,JSON.stringify(settings));
    s.dusts=s.dusts.slice(0,1);
    for(let uid=2;uid<=count+1;uid++)s.dusts.push({uid,id:uid===2?'pink':'crumb',stored:true,nickname:uid===20?'달빛':'',readStories:[],xp:0});
    s.nextUid=count+2;localStorage.setItem(key,JSON.stringify(s));
   },{count,en});
   await p.reload({waitUntil:'domcontentloaded'});
   await p.tap('nav [data-page="storage"]');
   await p.waitForSelector('.storage-card');
   await p.waitForTimeout(350);
   assert.equal(await search.count(),count>=5?1:0);
   assert.equal((await ids()).length,count);
  }
  const before=await ids();
  await snap('list');
  await p.evaluate(()=>window.scrollTo(0,850));
  await p.waitForTimeout(250);
  const top=await scroll();
  assert.ok(top>300);
  await snap('scroll');
  await p.tap('#storedSearch');
  await search.fill('달빛');
  assert.deepEqual(await ids(),[20]);
  await snap('match');
  await search.fill(en?'soLA':'솔라');
  assert.deepEqual(await ids(),before.slice(1));
  await search.fill('없는이름');
  assert.deepEqual(await ids(),[]);
  assert.match(await p.innerText('.stored-result'),en?/No matching/:/찾는 별/);
  await snap('none');
  await search.fill('2');assert.deepEqual(await ids(),[2]);
  await search.fill('#20');assert.deepEqual(await ids(),[20]);
  await clear.tap();
  await p.waitForTimeout(250);
  assert.deepEqual(await ids(),before);
  assert.ok(Math.abs(top-await scroll())<3, width+' scroll '+top+' -> '+await scroll());
  await search.fill('달');
  await p.tap('[data-detail-uid="20"]');
  await p.waitForSelector('#modal .close');
  await p.tap('#modal .close');
  assert.deepEqual(await ids(),[20]);
  await p.tap('#storage-tab-furniture');
  const slots=await p.evaluate(()=>['.shelf-count','[data-quest-guide="furniture"]'].map(q=>{const e=document.querySelector('#storagePanel .shelf-head '+q),r=e.getBoundingClientRect();return {size:getComputedStyle(e).fontSize,mid:r.top+r.height/2,right:r.right};}));
  assert.deepEqual(slots.map(x=>x.size),['14px','14px']);assert.ok(Math.abs(slots[0].mid-slots[1].mid)<2&&slots[1].right<=width-15);
  await p.tap('#storage-tab-stars');
  assert.equal(await search.inputValue(),'');
  // 머리 줄: 보관 수와 은하계 빈자리, 링크 모두 14px. 보관 수와 링크는 같은 줄, 검색 칸은 그 아래.
  const head=await p.evaluate(()=>{
   const at=q=>{const e=document.querySelector('#storagePanel '+q),r=e.getBoundingClientRect();return {size:getComputedStyle(e).fontSize,mid:r.top+r.height/2,top:r.top,bottom:r.bottom,right:r.right};};
   return {count:at('.shelf-count'),link:at('#denseDirectory'),search:at('.stored-search')};
  });
  assert.deepEqual([head.count.size,head.link.size],['14px','14px']);
  assert.ok(Math.abs(head.count.mid-head.link.mid)<2);
  assert.ok(head.search.top>=head.link.bottom+7&&head.link.right<=width);
  await p.tap('#denseDirectory');
  assert.equal(await p.locator('[data-dense-select]').count(),1);
  assert.deepEqual(errors,[]);
  console.log(width,'PASS');
 }));
}finally{await browser.close()}
