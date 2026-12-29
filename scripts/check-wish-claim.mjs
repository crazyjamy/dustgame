// 부탁의 고마움을 이어서 받을 때 알림이 다음 버튼을 막지 않는지 확인한다.
// node scripts/check-wish-claim.mjs [게임 주소]  · SHOTS=폴더면 화면을 남긴다.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {startClock} from '../web/economy.mjs';
import {syncCollection} from '../web/collection-book.mjs';
import {initLife,planWishes} from '../web/dust-life.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
const root=resolve('web'),KEY='tiny-dust-club-v1',COUNT=10;
const browser=await chromium.launch({channel:'chrome'});
function readySave(){
 const now=Date.now(),s=createState(now),ids=['crumb',...DUSTS.map(d=>d.id).filter(id=>id!=='crumb')].slice(0,12);
 Object.assign(s,{roomLevel:8,adventureCount:3,gold:500,sparkles:60});
 s.dusts=ids.map((id,i)=>({id,uid:i+1,xp:0,stored:false,nickname:'',readStories:[]}));
 for(const d of s.dusts)startClock(s,d,now);
 s.nextUid=ids.length+1;s.selectedUid=1;s.collectionBook.discovered=[];syncCollection(s);initLife(s,now);planWishes(s,now);
 for(const w of Object.values(s.life.wishPlan.stars))Object.assign(w,{kind:0,played:true});
 s.life.welcome=null;
 assert.equal(restore(JSON.stringify(s),now).dusts.length,ids.length);
 return s;
}
try{
 await Promise.all([[390,'ko'],[320,'ko'],[390,'en'],[320,'en'],[1280,'ko'],[390,'ko','reduced'],[390,'ko','failed'],[390,'ko','covered'],[320,'en','covered'],[390,'ko','end'],[320,'ko','other'],[320,'ko','other-reduced'],[320,'en','other']].map(async([width,locale,kind])=>{
  const name=[width,locale,kind].filter(Boolean).join(' ');
  const mobile=width<768,page=await browser.newPage({viewport:{width,height:kind?.startsWith('other')?568:mobile?740:800},isMobile:mobile,hasTouch:mobile,locale,reducedMotion:kind?.endsWith('reduced')?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });
  await page.addInitScript(([key,prefs,k,s])=>{localStorage.setItem(key,JSON.stringify(prefs));if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify(s));},[PREFS_KEY,{...defaultPreferences(),language:locale},KEY,readySave()]);
  const read=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY);
  const press=async(x,y)=>mobile?page.touchscreen.tap(x,y):page.mouse.click(x,y);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  await page.locator('#beginPlaying').click();
  await page.locator('#roomQuestGuide').click();
  await page.locator('[data-story-section=guide-rewards] summary').click();
  const claims=page.locator('#goalPanel [data-claim-wish]');
  await claims.first().waitFor();
  const start=(await read()).sparkles,total=await claims.count();
  if(kind==='failed'){
   await page.evaluate(()=>{const write=Storage.prototype.setItem;window.restoreWrite=()=>{Storage.prototype.setItem=write;};Storage.prototype.setItem=()=>{throw new DOMException('full','QuotaExceededError');};});
   await claims.first().click();
   await page.waitForFunction(()=>/저장하지 못했어요/.test(document.querySelector('#toastMessage').textContent));
   assert.equal((await read()).sparkles,start);
   assert.equal(await claims.count(),total);
   await page.evaluate(()=>window.restoreWrite());
  }
  // 알림이 뜨는 높이에 버튼이 있을 때, 목록 맨 끝에서 받을 때도 막히지 않아야 한다.
  if(kind==='covered')await claims.first().evaluate(e=>{e.closest('.modal-body').scrollTop+=e.getBoundingClientRect().top-(innerHeight-124);});
  if(kind==='end')await claims.first().evaluate(e=>{const m=e.closest('.modal-body');m.scrollTop=m.scrollHeight;});
  // 알림이 떠 있는 동안 그 아래에 가려진 다른 줄의 버튼을 눌러도 받아진다. 닫기 버튼은 계속 눌린다.
  if(kind?.startsWith('other')){
   await claims.first().click();await page.waitForTimeout(400);
   const covered=await claims.evaluateAll(list=>{const t=document.querySelector('#toast').getBoundingClientRect();
    const m=list[1].closest('.modal-body'),b=list[1].getBoundingClientRect();m.scrollTop+=b.top+b.height/2-(t.top+t.height/2);
    const e=list.find(b=>{const r=b.getBoundingClientRect(),y=r.top+r.height/2;return y>t.top&&y<t.bottom;});
    if(!e)return null;const r=e.getBoundingClientRect();return {uid:e.dataset.claimWish,x:r.left+r.width/2,y:r.top+r.height/2};});
   assert.ok(covered,'알림 아래에 다른 줄의 버튼이 있어야 한다');
   await press(covered.x,covered.y);
   await page.locator(`#goalPanel [data-claim-wish="${covered.uid}"]`).waitFor({state:'detached',timeout:1000});
   assert.equal((await read()).sparkles,start+6);
   await page.waitForTimeout(300);
   const x=await page.locator('#toastDismiss').boundingBox();await press(x.x+x.width/2,x.y+x.height/2);
   await page.waitForFunction(()=>!document.querySelector('#toast').classList.contains('show'));
   assert.equal((await read()).sparkles,start+6);
   assert.deepEqual(errors,[]);await page.close();console.log(name,'가려진 줄 받기·닫기 통과');return;
  }
  const order=kind==='end'?'last':'first';
  let taps=0;const t0=Date.now();
  for(let i=0;i<COUNT;i++){
   // 사람처럼 단추가 보이는 자리를 바로 누른다. 다른 것이 덮고 있으면 그것이 눌린다.
   const uid=await claims[order]().getAttribute('data-claim-wish'),b=page.locator(`#goalPanel [data-claim-wish="${uid}"]`);
   await b.scrollIntoViewIfNeeded();
   for(let k=0;k<5;k++){
    const r=await b.boundingBox();await press(r.x+r.width/2,r.y+r.height/2);taps++;
    if(await b.waitFor({state:'detached',timeout:700}).then(()=>true,()=>false))break;
   }
   assert.match(await page.locator('#toastMessage').innerText(),locale==='en'?/^Collected 3 sparkles\.$/:/^반짝이 3개를 받았어요\.$/);
   if(i===1&&process.env.SHOTS){await page.waitForTimeout(350);await page.screenshot({path:resolve(process.env.SHOTS,name.replaceAll(' ','-')+'.png')});}
  }
  const seconds=((Date.now()-t0)/1000).toFixed(1);
  const toast=await page.locator('#toast').evaluate(e=>{const r=e.getBoundingClientRect();return {left:r.left,right:innerWidth-r.right,lines:Math.round(document.querySelector('#toastMessage').getClientRects()[0].height)};});
  console.log(name,COUNT+'건',taps+'탭',seconds+'초',JSON.stringify(toast));
  assert.equal(await page.locator('.quest-receipt').count(),0);
  assert.equal((await read()).sparkles,start+COUNT*3);
  assert.equal(taps,COUNT,name+' · 알림이 다음 버튼을 막음');
  assert.ok(toast.left>=0&&toast.right>=0);
  await page.reload();
  assert.equal((await read()).sparkles,start+COUNT*3);
  assert.equal(Object.keys((await read()).life.requests).length,COUNT);
  assert.deepEqual(errors,[]);
  await page.close();
 }));
}finally{await browser.close()}
