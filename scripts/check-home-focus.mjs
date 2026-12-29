// 화면 정리 4~6: node scripts/check-home-focus.mjs [주소] · 나리 점, 별 선택 창, 별 상세에서 보관, 커진 별끼리의 겹침
import {chromium} from 'playwright-core';
import {createState,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {startClock} from '../web/economy.mjs';
const url=process.argv[2]||'http://127.0.0.1:8477/',out=process.env.CAPTURE_DIR,now=Date.now(),pool=DUSTS.map(d=>d.id);
function build(ids,xp){
 const s=createState(now);s.roomLevel=30;s.adventureCount=9;s.fairyOwned=true;s.dusts=[];s.nextUid=1;
 ids.forEach((id,i)=>{const d={id,uid:s.nextUid++,xp:xp[i%xp.length],stored:false,nickname:'',readStories:[]};startClock(s,d,now);s.dusts.push(d);});
 s.selectedUid=1;s.collectionBook.discovered=[...new Set(ids)];
 s.ownedFurniture=['rug','plant','teacup'];s.furnitureLevels={rug:1,plant:1,teacup:1};s.decorations=['rug','plant','teacup'];
 return JSON.stringify(restore(JSON.stringify(s),now));
}
const pair=build([pool[0],pool[0],pool[3],pool[5]],[4,4,10,2]);
const crowds=[3,6,9,10,20,30,50].map(n=>[n,build(Array.from({length:n},(_,i)=>pool[i%pool.length]),[10,4,1,8])]);
const browser=await chromium.launch({channel:'chrome'}),bad=[],rows=[];
await Promise.all([[320,568,'en'],[375,667,'ko'],[390,844,'en'],[390,844,'ko'],[430,932,'ko'],[1280,800,'en']].map(async([width,height,lang])=>{
 const tag=width+' '+lang,c=await browser.newContext({viewport:{width,height},isMobile:width<700,hasTouch:true,locale:lang,reducedMotion:'reduce'}),p=await c.newPage();
 const fail=x=>bad.push(tag+' '+x);
 p.on('pageerror',e=>fail('오류 '+e.message));
 await p.goto(url);await p.waitForTimeout(300);if(await p.locator('#beginPlaying:visible').count())await p.tap('#beginPlaying');await p.waitForTimeout(300);
 const load=async save=>{await p.evaluate(([s,l])=>{for(const k of Object.keys(localStorage))if(k.startsWith('tiny-dust-club-v1'))localStorage.removeItem(k);localStorage.setItem('tiny-dust-club-v1',s);const k='tiny-dust-settings-v1';localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)||'{}'),language:l}));},[save,lang]);await p.reload();await p.waitForSelector('.room-dust');if(/[가-힣]/.test(await p.locator('#roomQuestGuide').getAttribute('aria-label'))!==(lang==='ko'))fail('언어가 다름');await p.waitForTimeout(150);};
 const tap=async uid=>{await p.locator(`[data-dust="${uid}"]`).tap();await p.waitForSelector('#dustPopup .care-dock');await p.waitForTimeout(250);};
 await load(pair);
 const dot=await p.locator('#roomQuestGuide .quest-reward-dot').evaluate(e=>[e.textContent,e.getBoundingClientRect().width,getComputedStyle(e).backgroundColor].join()).catch(()=>'없음');
 if(dot!==',8,rgb(241, 211, 151)')fail('나리 점 '+dot);
 if(!/\d/.test(await p.locator('#roomQuestGuide').getAttribute('aria-label')))fail('나리 이름에 개수 없음');
 const glow=await p.locator('#glowTrigger').evaluate(e=>[e.innerText.trim(),e.getAttribute('aria-label')]);
 if(glow[0]||!/(랜덤으로 만나기|Meet a surprise star)/.test(glow[1]))fail('탄생 빛 '+glow);
 await tap(1);
 if(await p.locator('#dustPopup [data-store]').count())fail('선택 창에 보관이 남음');
 if(!await p.locator('#dustPopup .button.primary[data-open-merge]').count())fail('짝이 있는데 강조 없음');
 await p.keyboard.press('Escape');await p.waitForTimeout(400);
 await tap(4);
 const merge=p.locator('#dustPopup [data-open-merge]');
 if(await merge.count()&&await merge.evaluate(e=>e.classList.contains('primary')))fail('짝이 없는데 강조');
 if(out)await p.screenshot({path:`${out}/focus-${width}-${lang}.png`});
 await p.locator('nav [data-page="storage"]').tap();await p.waitForTimeout(300);
 const guide=await p.locator('#main').innerText();if(!/(별 상세에서 ‘보관하기’|Open a star’s profile and choose Store)/.test(guide))fail('빈 보관함 안내 '+guide.slice(0,120));
 await p.locator('nav [data-page="room"]').tap();await p.waitForTimeout(300);await tap(4);
 const small=await p.locator('#dustPopup .compact-actions button').evaluateAll(a=>a.filter(e=>{const r=e.getBoundingClientRect();return r.width<44||r.height<44}).length);
 if(small)fail('44px보다 작은 버튼 '+small);
 await p.locator('#dustPopup [data-detail]').tap();await p.locator('#modal [data-store="4"]').tap();await p.waitForTimeout(500);
 if(await p.locator('[data-dust="4"]').count())fail('별 상세에서 보관되지 않음');
 // 별 그림의 겹침: 원래 크기(1배)와 지금 크기를 같은 자리에서 비교한다
 for(const [n,save] of crowds){
  await load(save);
  const r=await p.evaluate(()=>{
   const room=document.querySelector('.dust-room');
   const measure=()=>{const a=[...document.querySelectorAll('.room-dust:not([data-beyond])')].map(e=>{const b=e.querySelector('.dust-body>path').getBoundingClientRect();return {x:b.x+b.width/2,y:b.y+b.height/2,r:Math.min(b.width,b.height)/2};});let hit=0,deep=0;a.forEach((p,i)=>a.slice(i+1).forEach(q=>{const o=p.r+q.r-Math.hypot(p.x-q.x,p.y-q.y);if(o>1)hit++;deep=Math.max(deep,o/(2*Math.min(p.r,q.r)));}));return [hit,Math.round(deep*100),Math.round(a.reduce((s,p)=>s+p.r*2,0)/a.length)];};
   const now=measure();room.style.setProperty('--home-star-scale','1');const base=measure();room.style.removeProperty('--home-star-scale');return {now,base};
  });
  rows.push(`${tag} ${n}마리 겹친 쌍 ${r.base[0]}→${r.now[0]} 깊이 ${r.base[1]}→${r.now[1]}% 몸 ${r.base[2]}→${r.now[2]}px`);
  if(r.now[1]>50)fail(`${n}마리 별이 절반 넘게 겹침 ${r.now[1]}%`);
  if(out&&[9,30].includes(n))await p.screenshot({path:`${out}/focus-${width}-${lang}-${n}.png`});
 }
 await c.close();
}));
await browser.close();
if(process.env.VERBOSE)console.log(rows.sort().join('\n'));
if(bad.length){console.error(bad.join('\n'));process.exit(1);}
console.log('PASS 나리 점 · 선택 창 · 별 상세 보관 · 별 겹침 7가지 × 6환경');
