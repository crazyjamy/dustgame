// QA-045·046: node scripts/check-room-clear.mjs [주소] · 자동으로 선 별을 실제로 눌러 별 선택 창이 열리는지, 보상 버튼이 노랑인지 본다
import {chromium} from 'playwright-core';
import {createState,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {personality} from '../web/dust-life.mjs';
import {startClock} from '../web/economy.mjs';
const url=process.argv[2]||'http://127.0.0.1:8477/',out=process.env.CAPTURE_DIR,now=Date.now();
const byFav={};for(const d of DUSTS)byFav[personality(d.id).favorite.id]??=d.id;
const favs=Object.keys(byFav),pool=DUSTS.map(d=>d.id);
function build(ids,own,first,placed){
 const s=createState(now);s.roomLevel=30;s.adventureCount=9;s.fairyOwned=true;s.dusts=[];s.nextUid=first;
 for(const id of ids){const d={id,uid:s.nextUid++,xp:8,stored:false,nickname:'',readStories:[]};startClock(s,d,now);s.dusts.push(d);}
 s.selectedUid=s.dusts[0].uid;s.collectionBook.discovered=[...new Set(ids)];
 s.ownedFurniture=own;s.furnitureLevels=Object.fromEntries(own.map(f=>[f,1]));s.decorations=[...own];
 if(placed)s.roomPositions.dust[s.dusts[0].uid]=placed;
 return JSON.stringify(restore(JSON.stringify(s),now));
}
const cases=[];
for(const f of favs)for(const u of [1,2])cases.push([f+'/'+u,build([byFav[f]],[f],u)]);
for(const n of [3,6,9,10,20,30])for(const u of [1,2])cases.push([n+'마리/'+u,build(pool.slice(0,n),favs.slice(0,9),u)]);
const browser=await chromium.launch({channel:'chrome'}),bad=[];let taps=0;
const load=async(p,save)=>{await p.evaluate(s=>{for(const k of Object.keys(localStorage))if(k.startsWith('tiny-dust-club-v1'))localStorage.removeItem(k);localStorage.setItem('tiny-dust-club-v1',s);},save);await p.reload();await p.waitForSelector('.room-dust');await p.waitForTimeout(80);};
await Promise.all([[320,568],[375,667],[390,844],[430,932],[1280,800]].map(async([width,height])=>{
 const c=await browser.newContext({viewport:{width,height},isMobile:width<700,hasTouch:true,locale:'ko',reducedMotion:'reduce'}),p=await c.newPage();
 p.on('pageerror',e=>bad.push(width+' 오류 '+e.message));
 await p.goto(url);if(await p.locator('#beginPlaying:visible').count())await p.tap('#beginPlaying');await p.waitForTimeout(300);
 // 보상을 알리려고 잠깐 옮겨 앉은 별(data-dock-seat)은 한가운데가 눌리는지만 본다
 const covered=()=>p.evaluate(()=>{const r=[];for(const q of ['#roomQuestGuide','#togglePlacement','#adventureDoor','#fairyCollect']){const n=document.querySelector(q)?.getBoundingClientRect();if(n?.width)for(const e of document.querySelectorAll('.room-dust:not([data-beyond])')){const s=e.getBoundingClientRect();if(e.hasAttribute('data-dock-seat'))continue;if(Math.min(s.right,n.right)-Math.max(s.left,n.left)>1&&Math.min(s.bottom,n.bottom)-Math.max(s.top,n.top)>1)r.push(q+'×'+e.dataset.dust+' '+[n.left,n.top,s.left,s.top].map(Math.round));}}for(const e of document.querySelectorAll('.room-dust:not([data-beyond])')){const s=e.getBoundingClientRect(),t=document.elementFromPoint(s.x+s.width/2,s.y+s.height/2)?.closest('.birth-slot,.birth-glow,#roomQuestGuide,#togglePlacement,#adventureDoor,#fairyCollect');if(t)r.push(t.id+'가 덮음×'+e.dataset.dust);}return r;});
 for(const [name,save] of cases){
  await load(p,save);
  for(const x of await covered())bad.push(`${width} ${name} ${x}`);
  // 한 마리일 때 별 한가운데를 눌러 본다
  if(name.includes('마리'))continue;
  const b=await p.locator('.room-dust').first().boundingBox();
  await p.touchscreen.tap(b.x+b.width/2,b.y+b.height/2);taps++;
  try{await p.waitForSelector('#dustPopup .care-dock',{timeout:2500});}catch{bad.push(`${width} ${name} 별을 눌러도 선택 창이 안 열림`);}
  if(!await p.evaluate(()=>document.querySelector('#modal').classList.contains('hidden')))bad.push(`${width} ${name} 다른 창이 열림`);
 }
 // 화면을 돌려도 비켜 선다
 await load(p,build([byFav.cushion],['cushion'],1));
 await p.setViewportSize({width:width===320?390:320,height:width===320?844:568});await p.waitForTimeout(400);
 for(const x of await covered())bad.push(`${width} 크기 바꿈 ${x}`);
 await p.setViewportSize({width,height});await p.waitForTimeout(400);
 for(const x of await covered())bad.push(`${width} 크기 되돌림 ${x}`);
 if(out)await p.screenshot({path:`${out}/${width}-star.png`});
 // 직접 놓은 별은 그대로
 await load(p,build([byFav.cushion],['cushion'],1,{x:80,y:84}));
 const left=await p.locator('.room-dust').first().evaluate(e=>parseFloat(e.style.left));
 const want=50+30*Math.max(1/3,Math.min(1,400/width));if(Math.abs(left-want)>.6)bad.push(`${width} 직접 놓은 별이 움직임 ${left}`);
 // 상점의 받기는 노랑
 await p.click('.navigation [data-page="shop"]');
 const claim=p.locator('#main .button.reward:visible').first();await claim.waitFor({timeout:4000}).catch(()=>{});
 const look=await claim.evaluate(e=>[getComputedStyle(e).backgroundColor,getComputedStyle(e).color].join()).catch(()=>'없음');
 if(!look.startsWith('rgb(241, 211, 151)'))bad.push(`${width} 상점 받기 색 ${look}`);
 if(out){await claim.scrollIntoViewIfNeeded();await p.waitForTimeout(300);await p.screenshot({path:`${out}/${width}-shop.png`});}
 await c.close();
}));
await browser.close();
if(bad.length){console.error(bad.join('\n'));process.exit(1);}
console.log(`PASS 자리 ${cases.length}가지 × 5폭 · 탭 ${taps}번 · 크기 바꿈 · 직접 놓은 별 · 보상 색`);
