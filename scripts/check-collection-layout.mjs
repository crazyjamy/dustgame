// 모은 별의 별 도감·별자리·수집 탭에서 제목 글자와 간격을 잰다. node scripts/check-collection-layout.mjs <주소>
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {createState,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {creditReturn,editions} from '../web/monthly-sky.mjs';
import {observingNotebook,constellationFigure} from '../web/constellation.mjs';
const blank=observingNotebook({}),seoulFigures=blank.missingSeoul.map(x=>constellationFigure(x.name)),otherFigures=blank.missingOther.map(n=>[n]);
const url=process.argv[2]||'http://127.0.0.1:8391/',only=process.env.MEASURE;
const names=[...editions].filter(s=>seoulFigures.some(([n])=>n===s.name)).slice(4,9);
function state(kind){
 const now=Date.now(),day=new Date(now).toISOString().slice(0,10),s=createState(now);s.adventureCount=1;s.roomLevel=5;
 s.collectionBook.discovered=DUSTS.slice(0,13).map(d=>d.id);
 const steps=kind==='empty'?[]:kind==='early'?[2,1,1,1]:[5,5,3,2,1];
 steps.forEach((n,i)=>{for(let k=0;k<n;k++)creditReturn(s,'솔라',day,'crumb',names[i].id);});
 if(kind!=='empty'){s.nightSky={days:{},counts:Object.fromEntries(names.map(({name},i)=>[name,i<4?i+1:0]))};}
 if(kind==='rich'){for(const [name,stars] of seoulFigures.slice(0,6))s.nightSky.counts[name]=stars.length;for(const {name} of names.slice(0,2))s.nightSky.counts[name]=seoulFigures.find(([n])=>n===name)[1].length;
  s.otherSkyNotes={'2026-12-20':otherFigures[0][0],'2026-12-21':otherFigures[1][0]};}
 return restore(JSON.stringify(s),now);
}
const browser=await chromium.launch({channel:'chrome'}),fails=[];
const first=await browser.newPage({locale:'ko'});await first.goto(url);await first.click('#beginPlaying');await first.waitForTimeout(700);const started=await first.context().storageState();await first.close();
const jobs=[320,390,560,1280].flatMap(w=>['ko','en'].flatMap(l=>['empty','early','rich'].map(k=>[w,l,k])));
async function run([width,lang,kind]){
 const c=await browser.newContext({viewport:{width,height:844},isMobile:width<700,hasTouch:true,deviceScaleFactor:2,locale:lang,storageState:started}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url);await p.evaluate(({s,lang})=>{const k='tiny-dust-settings-v1';localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)),language:lang}));localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));},{s:state(kind),lang});
 await p.reload();await p.waitForTimeout(400);await p.tap('nav [data-page="collection"]');
 for(const tab of ['dust','sky','themes']){
  await p.tap('#collection-tab-'+tab);await p.waitForTimeout(450);
  const r=await p.evaluate(()=>{
   const root=document.querySelector('#collectionPanel'),box=e=>e.getBoundingClientRect(),font=e=>{const c=getComputedStyle(e);return [c.fontSize,c.fontWeight,c.lineHeight,c.color].join(' ');};
   const heads=[...root.querySelectorAll('h2[data-section-title]')].filter(e=>e.checkVisibility()).map(h=>{const top=h.closest('.section-head')||h,n=top.nextElementSibling;return {t:h.innerText.replace(/\s+/g,' '),font:font(h),small:h.querySelector('small')&&font(h.querySelector('small')),next:n?Math.round(box(n).top-box(top).bottom):null};});
   // 화면에 보이는 큰 덩어리의 위아래 간격
   const blocks=[...root.querySelectorAll(':scope > *, .sky-archive > section')].filter(e=>e.checkVisibility()&&!e.matches('.sky-archive:has(> section)')),gaps=blocks.slice(1).map((e,i)=>[blocks[i].className||blocks[i].tagName,e.className||e.tagName,Math.round(box(e).top-box(blocks[i]).bottom)]);
   const sum=root.querySelector('.dex-summary');return {sum:sum&&[font(sum),sum.childElementCount,Math.round(box(sum.nextElementSibling).top-box(sum).bottom)],heads,gaps,top:Math.round(box(root.firstElementChild).top-box(document.querySelector('.collection-switch')).bottom),rows:[...root.querySelectorAll('.sky-archive-list,.sky-notes-group,.sky-missing-group')].flatMap(l=>[...l.children].slice(1).map(e=>Math.round(box(e).top-box(e.previousElementSibling).bottom))),over:document.documentElement.scrollWidth-innerWidth,ko:document.documentElement.lang==='en'?(root.innerText.match(/[가-힣]+/g)||[]):[]};
  });
  const label=[width,lang,kind,tab].join(' ');
  if(only)console.log(label,JSON.stringify(r));
  if(process.env.CAPTURE_DIR){const h=await p.evaluate(()=>document.documentElement.scrollHeight);await p.setViewportSize({width,height:Math.min(2200,h)});await p.waitForTimeout(150);await p.screenshot({path:join(process.env.CAPTURE_DIR,label.replaceAll(' ','-')+'.png')});await p.setViewportSize({width,height:844});}
  if(!only)try{
   assert.ok(r.over<=0,'가로 넘침');assert.deepEqual(r.ko,[]);
   if(tab==='dust'){assert.match(r.sum[0],/^14px 400 22\.4px/,'만난 수 글자');assert.equal(r.sum[1],0,'한 가지 글자');assert.equal(r.sum[2],8,'만난 수 아래');}
   else assert.ok(r.heads.length,'구역 제목');
   for(const h of r.heads){assert.match(h.font,/^18px 700 26\.1px/,h.t+' 제목');if(h.small)assert.match(h.small,/^12px 400 18px/,h.t+' 수량');assert.equal(h.next,8,h.t+' 제목 아래');}
   assert.ok(r.rows.every(x=>x===8),'목록 줄 사이 '+r.rows);assert.equal(r.top,16,'탭과 첫 내용');
   if(tab!=='dust')for(const g of r.gaps)assert.equal(g[2],24,'구역 사이 '+g);
  }catch(e){fails.push(label);console.log('실패',label,e.message.split('\n')[0]);}
 }
 assert.deepEqual(errors,[]);await c.close();
}
try{await Promise.all([0,1,2,3].map(async()=>{while(jobs.length)await run(jobs.shift());}));}finally{await browser.close();}
assert.deepEqual(fails,[]);console.log('collection layout ok');
