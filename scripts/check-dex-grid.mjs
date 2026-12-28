// T-23: 별 도감이 휴대폰에서 네 칸, 번호순으로 보이고 칸을 누르면 상세가 열리는지 확인한다.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {DUSTS} from '../web/dust-data.mjs?v=public-growth35-20261215';

const url=process.argv[2]||'http://127.0.0.1:8368/';
const browser=await chromium.launch({channel:'chrome'});
try{
 const local=p=>p.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 // 시작 안내는 한 번만 거치고 그 저장을 모든 화면이 나눠 쓴다.
 const first=await browser.newPage({viewport:{width:390,height:844},locale:'ko'});
 await local(first);await first.goto(url,{waitUntil:'load'});
 await first.click('#beginPlaying');await first.waitForTimeout(800);
 const started=await first.context().storageState();await first.close();
 const cases=[320,360,390,430,768,1280].flatMap(width=>['ko','en'].map(lang=>[width,lang]));
 const run=async([width,lang])=>{
  const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<700,hasTouch:true,deviceScaleFactor:2,locale:lang,storageState:started});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(15000);
  await local(p);await p.goto(url,{waitUntil:'load'});
  for(const known of [2,25,50]){
   const ids=DUSTS.filter((_,i)=>known===50||(known===25?i%2===0:i===0||i===30)).map(d=>d.id);
   await p.evaluate(({ids,lang})=>{
    const key='tiny-dust-club-v1',s=JSON.parse(localStorage.getItem(key)),pref='tiny-dust-settings-v1';
    localStorage.setItem(pref,JSON.stringify({...JSON.parse(localStorage.getItem(pref)),language:lang}));
    s.dusts=ids.map((id,i)=>({uid:i+1,id,stored:i>0,nickname:'',readStories:[],xp:i%5}));
    // 한 은하계의 보관 한도 안에서 50종을 담는다.
    if(s.oneSky)s.oneSky.storage=Math.max(s.oneSky.storage,60);
    s.nextUid=ids.length+1;s.selectedUid=1;s.collectionBook.discovered=ids;
    localStorage.setItem(key,JSON.stringify(s));
   },{ids,lang});
   await p.reload({waitUntil:'load'});
   await p.tap('nav [data-page="collection"]').catch(async e=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,`fail-${width}-${lang}-${known}.png`)});throw e;});await p.waitForSelector('.dust-tile');await p.waitForTimeout(500);
   const r=await p.evaluate(()=>{
    const t=[...document.querySelectorAll('.dust-tile')],b=t.map(e=>e.getBoundingClientRect());
    return {n:t.length,nums:t.map(e=>parseInt(e.querySelector('.card-num').textContent)),cols:b.filter(x=>Math.abs(x.top-b[0].top)<2).length,
     min:Math.min(...b.map(x=>Math.min(x.width,x.height))),height:Math.round(document.querySelector('#dustFilterResults').getBoundingClientRect().height),
     over:document.documentElement.scrollWidth-innerWidth,
     uneven:b.filter(x=>Math.abs(x.width-x.height)>.5||Math.abs(x.width-b[0].width)>.5).length,
     spill:t.filter(e=>{const o=e.getBoundingClientRect();return [...e.querySelectorAll('.card-name,.card-num')].some(c=>{const i=c.getBoundingClientRect();return i.bottom>o.bottom-1||i.top<o.top+1;});}).map(e=>e.textContent),
     clip:t.filter(e=>e.scrollWidth>e.clientWidth+1).length,
     broken:[...document.querySelectorAll('.card-name')].filter(e=>{const words=e.textContent.trim().split(/\s+/);const c=document.createElement('canvas').getContext('2d');c.font=getComputedStyle(e).font;return Math.max(...words.map(w=>c.measureText(w).width))>e.parentElement.clientWidth-parseFloat(getComputedStyle(e.parentElement).paddingLeft)*2;}).map(e=>e.textContent)};
   });
   console.log(width,lang,known,JSON.stringify({...r,nums:undefined}));
   assert.equal(r.n,50);assert.deepEqual(r.nums,[...Array(50)].map((_,i)=>i+1));
   if(width<640)assert.equal(r.cols,4);else assert.ok(r.cols>4);
   assert.equal(r.uneven,0,'모든 칸은 같은 크기의 정사각형');assert.deepEqual(r.spill,[]);assert.ok(r.min>=44);assert.ok(r.over<=0);assert.equal(r.clip,0);// 320px 영어 화면만 하이픈 줄바꿈을 허용한다.
   if(!(width===320&&lang==='en'))assert.deepEqual(r.broken,[]);
   if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,`${width}-${lang}-${known}.png`)});
  }
  await p.tap('.dust-tile >> nth=0');await p.waitForSelector('#modal .species-page');
  await p.tap('#modal .close');
  assert.deepEqual(errors,[]);await p.close();
 };
 // 네 화면씩 동시에 본다.
 await Promise.all([0,1,2,3].map(async()=>{while(cases.length)await run(cases.shift());}));
}finally{await browser.close();}
console.log('dex grid ok');
