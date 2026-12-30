// 모은 별의 별 도감·별자리·수집 탭에서 제목 글자와 간격을 잰다. node scripts/check-collection-layout.mjs <주소>
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {createState,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {QUESTS} from '../web/adventures.mjs';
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
 // 엽서: 첫 장소 몇 장, 많을 때는 두 장소와 나리·첫 귀환 엽서까지
 const card=(d,q,i)=>({id:d.id+':'+q.id,dustId:d.id,route:q.id,title:'돌 사이로 보인 작은 불빛',text:'잘 지내.',at:now-i*6e4});
 if(kind!=='empty')s.life.postcards=[0,3,7].map(i=>card(DUSTS[i],QUESTS[0],i));
 if(kind==='rich'){s.life.postcards.push(...DUSTS.slice(1,12).map((d,i)=>card(d,QUESTS[1],i+20)));s.nariObservation=2;}
 return restore(JSON.stringify(s),now);
}
const browser=await chromium.launch({channel:'chrome'}),fails=[];
const first=await browser.newPage({locale:'ko'});await first.goto(url);await first.click('#beginPlaying');await first.waitForTimeout(700);const started=await first.context().storageState();await first.close();
const widths=process.env.WIDTHS?.split(',').map(Number)||[320,390,560,1280];
const jobs=widths.flatMap(w=>['ko','en'].flatMap(l=>['empty','early','rich'].map(k=>[w,l,k])));
async function run([width,lang,kind]){
 const c=await browser.newContext({viewport:{width,height:844},isMobile:width<700,hasTouch:true,deviceScaleFactor:2,locale:lang,storageState:started}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url);await p.evaluate(({s,lang})=>{const k='tiny-dust-settings-v1';localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)),language:lang}));localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));},{s:state(kind),lang});
 await p.reload();await p.waitForTimeout(400);await p.tap('nav [data-page="collection"]');
 const look=q=>p.evaluate(q=>[true,false].map(on=>{const e=[...document.querySelectorAll(q)].find(b=>(b.getAttribute('aria-pressed')||b.getAttribute('aria-selected'))===String(on));if(!e)return null;const c=getComputedStyle(e);return [c.fontSize,c.fontWeight,c.color,c.backgroundColor,c.borderTopColor,c.borderTopWidth,c.borderRadius].join(' ');}),q);
 let dexLook;
 for(const tab of ['dust','sky','themes','postcards']){
  await p.tap('#collection-tab-'+tab);await p.waitForTimeout(450);if(tab==='dust')dexLook=await look('.dust-filters button');
  const r=await p.evaluate(()=>{
   const root=document.querySelector('#collectionPanel'),box=e=>e.getBoundingClientRect(),font=e=>{const c=getComputedStyle(e);return [c.fontSize,c.fontWeight,c.lineHeight,c.color].join(' ');};
   const heads=[...root.querySelectorAll('h2[data-section-title]')].filter(e=>e.checkVisibility()).map(h=>{const top=h.closest('.section-head')||h,n=top.nextElementSibling;return {t:h.innerText.replace(/\s+/g,' '),font:font(h),small:h.querySelector('small')&&font(h.querySelector('small')),next:n?Math.round(box(n).top-box(top).bottom):null};});
   // 화면에 보이는 큰 덩어리의 위아래 간격
   const blocks=[...root.querySelectorAll(':scope > *, .sky-archive > section')].filter(e=>e.checkVisibility()&&!e.matches('.sky-archive:has(> section)')),gaps=blocks.slice(1).map((e,i)=>[blocks[i].className||blocks[i].tagName,e.className||e.tagName,Math.round(box(e).top-box(blocks[i]).bottom)]);
   return {heads,gaps,top:Math.round(box(root.firstElementChild).top-box(document.querySelector('.collection-switch')).bottom),rows:[...root.querySelectorAll('.sky-archive-list,.sky-notes-group,.sky-missing-group')].flatMap(l=>[...l.children].slice(1).map(e=>Math.round(box(e).top-box(e.previousElementSibling).bottom))),over:document.documentElement.scrollWidth-innerWidth,ko:document.documentElement.lang==='en'?(root.innerText.match(/[가-힣]+/g)||[]):[]};
  });
  const label=[width,lang,kind,tab].join(' ');
  if(only)console.log(label,JSON.stringify(r));
  if(process.env.CAPTURE_DIR){const h=await p.evaluate(()=>document.documentElement.scrollHeight);await p.setViewportSize({width,height:Math.min(2200,h)});await p.waitForTimeout(150);await p.screenshot({path:join(process.env.CAPTURE_DIR,label.replaceAll(' ','-')+'.png')});await p.setViewportSize({width,height:844});}
  if(!only)try{
   assert.ok(r.over<=0,'가로 넘침');assert.deepEqual(r.ko,[]);
   if(!['dust','postcards'].includes(tab))assert.ok(r.heads.length,'구역 제목');
   for(const h of r.heads){assert.match(h.font,/^18px 700 26\.1px/,h.t+' 제목');if(h.small)assert.match(h.small,/^12px 400 18px/,h.t+' 수량');assert.equal(h.next,8,h.t+' 제목 아래');}
   assert.ok(r.rows.every(x=>x===8),'목록 줄 사이 '+r.rows);assert.equal(r.top,16,'탭과 첫 내용');
   if(!['dust','postcards'].includes(tab))for(const g of r.gaps)assert.equal(g[2],24,'구역 사이 '+g);
  }catch(e){fails.push(label);console.log('실패',label,e.message.split('\n')[0]);}
 }
 // 추억 앨범: 수집·미수집 필터, 장소 바꾸기, 칸 누르기
 try{
  const tiles=(root='#postcardResults')=>p.evaluate(root=>[...document.querySelectorAll(root+' .mini-postcard')].map(e=>{const b=e.getBoundingClientRect(),n=e.querySelector('b'),q=n.getBoundingClientRect(),m=e.querySelector('.postcard-stamp').getBoundingClientRect(),t=e.querySelector('small');return {num:t.textContent,got:e.matches('button'),x:Math.round(b.left),w:Math.round(b.width),h:Math.round(b.height),clip:n.scrollWidth>n.clientWidth+1||t.scrollWidth>t.clientWidth+1||q.bottom>b.bottom+1||e.scrollHeight>e.clientHeight+1,hit:q.top<m.bottom-1};}),root);
  const same=(list,cols)=>{for(const t of list){assert.equal(t.w+'×'+t.h,list[0].w+'×'+list[0].h,'같은 크기 '+t.num);assert.ok(!t.clip,'글자 잘림 '+t.num);assert.ok(!t.hit,'우표와 이름 겹침 '+t.num);}if(width<640&&list.length>=cols)assert.equal(new Set(list.map(t=>t.x)).size,cols,'칸 수');};
  const cols=width<353||lang==='en'&&width<416?2:3;
  // 위쪽은 종류 한 줄, 장소와 필터 한 줄
  const top=await p.evaluate(()=>{const b=q=>document.querySelector(q)?.getBoundingClientRect(),k=b('.album-filters'),c=b('.postcard-controls'),s=b('#postcardPlace'),f=b('#postcardFilters'),r=b('#postcardResults'),box=b('#postcardKindPanel');return {kinds:k.height,first:k.top-b('.collection-switch').bottom,gap:b('#storyPostcards').top-k.bottom,below:r.top-c.bottom,row:f?.width?Math.abs(s.top+s.height/2-f.top-f.height/2):0,right:(f?.width?f:s).right-box.right};});
  assert.ok(top.kinds<60,'종류 한 줄');assert.equal(Math.round(top.first),16);assert.equal(Math.round(top.gap),16);assert.equal(Math.round(top.below),16);
  if(!(lang==='en'&&width<400))assert.ok(top.row<2,'장소와 필터 한 줄 '+top.row);if(width<700&&top.row<2)assert.ok(Math.abs(top.right)<1,'오른쪽 끝 '+top.right);
  const kindLook=await look('.album-filters button');for(const i of [0,1])if(dexLook[i])assert.equal(kindLook[i],dexLook[i],'종류 탭과 별 도감 필터 모양');
  const ends=await p.evaluate(()=>[...document.querySelectorAll('.album-choice')].map(e=>[getComputedStyle(e).borderRadius,getComputedStyle(e).overflow,...[...e.children].map(b=>getComputedStyle(b).borderRadius+' '+getComputedStyle(b).fontSize)]));
  for(const [outer,clip,...cells] of ends){assert.notEqual(outer,'0px');assert.equal(clip,'hidden');assert.ok(cells.every(x=>x==='0px 13px'),'필터 칸 '+cells);}
  const press=id=>p.tap('[data-postcard-filter="'+id+'"]').then(()=>p.waitForTimeout(150));
  const shot=async n=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,[width,lang,kind,n].join('-')+'.png')});};
  let list=await tiles();same(list,cols);assert.equal(list.length,50);assert.deepEqual(list.map(t=>+t.num),[...Array(50)].map((_,i)=>i+1),'번호순');
  const got=list.filter(t=>t.got).length;assert.equal(got,{empty:0,early:3,rich:3}[kind]);
  if(!got)assert.equal(await p.locator('[data-postcard-filter]').count(),0);
  else{
   await press('got');list=await tiles();same(list,cols);assert.equal(list.length,got);assert.ok(list.every(t=>t.got));
   await press('missing');list=await tiles();same(list,cols);assert.equal(list.length,50-got);assert.ok(list.every(t=>!t.got));
   await p.locator('#postcardResults .mini-postcard').first().tap();await p.waitForTimeout(300);assert.ok(!await p.locator('#modal .modal-card').isVisible(),'못 모은 엽서는 열리지 않는다');
   await press('all');await p.tap('[data-postcard]');await p.waitForSelector('#modal .journal-postcard',{timeout:3000});await p.keyboard.press('Escape');await p.waitForTimeout(400);
   await p.selectOption('#postcardPlace','all');await p.waitForTimeout(200);list=await tiles();same(list,cols);assert.equal(list.length,50*QUESTS.length);await shot('all-places');
  }
  assert.equal(await p.locator('.album-filters [role=tab]').count(),2);
  await p.tap('#postcard-tab-stories');
  const row=p.locator('#album-category-galaxy');
  const metrics=await row.evaluate(e=>{
   const r=e.getBoundingClientRect(),i=e.querySelector('.guide-symbol').getBoundingClientRect();
   const hover=getComputedStyle(e,'::before');
   return [r.height,i.width,i.height,i.left-r.left,i.top-r.top,hover.inset,hover.borderRadius];
  });
  assert.deepEqual(metrics,[76,44,44,16,16,'8px','12px'],'이야기 분류와 강조 여백');
  await row.tap();
  const gaps=await p.locator('.album-episode + .album-episode').evaluateAll(rows=>rows.map(e=>e.getBoundingClientRect().top-e.previousElementSibling.getBoundingClientRect().bottom));
  assert.ok(gaps.length&&gaps.every(g=>g===8),'은하계 이야기 행 사이 8px');
  await p.tap('#postcard-tab-adventure');

  await p.tap('#storyPostcards summary');await p.waitForTimeout(500);await shot('story');list=await tiles('#storyPostcards');same(list,2);assert.equal(list.length,kind==='rich'?4:1);
  assert.equal(await p.locator('#storyPostcards .unread-dot').count(),kind==='rich'?0:1);
  await p.tap('[data-nari-observe]');await p.waitForSelector('#modal .journal-postcard',{timeout:3000});
 }catch(e){fails.push([width,lang,kind,'album'].join(' '));console.log('실패',width,lang,kind,'album',e.message.split('\n').slice(0,3).join(' '));}
 assert.deepEqual(errors,[]);await c.close();
}
try{await Promise.all([0,1,2,3].map(async()=>{while(jobs.length)await run(jobs.shift());}));}finally{await browser.close();}
assert.deepEqual(fails,[]);console.log('collection layout ok');
