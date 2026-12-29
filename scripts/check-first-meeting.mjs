// 처음 시작 → 첫날 안내 → 빛 누르기 → 첫 별 탄생: node scripts/check-first-meeting.mjs [주소]
import {chromium} from 'playwright-core';
import {defaultPreferences} from '../web/player-settings.mjs';
const url=process.argv[2]||'http://127.0.0.1:8477/',out=process.env.CAPTURE_DIR,bad=[];
const browser=await chromium.launch({channel:'chrome'});
await Promise.all([[320,568,'ko'],[320,568,'en'],[390,844,'ko'],[390,844,'en'],[1280,800,'ko'],[1280,800,'en']].map(async([width,height,lang])=>{
 const tag=width+' '+lang,fail=x=>bad.push(tag+' '+x),c=await browser.newContext({viewport:{width,height},isMobile:width<700,hasTouch:true,locale:lang}),p=await c.newPage();
 p.on('pageerror',e=>fail('오류 '+e.message));
 try{
  await p.goto(url);await p.waitForSelector('#beginPlaying');
  // 언어만 바꾸고 게임 기록은 지워 다시 처음부터 시작한다
  await p.evaluate(v=>{for(const n of Object.keys(localStorage))if(n.startsWith('tiny-dust-club-v1'))localStorage.removeItem(n);localStorage.setItem('tiny-dust-settings-v1',JSON.stringify(v));},{...defaultPreferences(),language:lang});
  await p.reload();await p.waitForSelector('#beginPlaying');
  await p.tap('#firstDayContinue');await p.waitForTimeout(400);
  const page=await p.locator('[data-first-day-page]:not([hidden])').innerText();
  if(!(lang==='ko'?/은하계 가운데 빛을 누르면 새 별이 태어나요/:/Tap the light in the middle of your galaxy/).test(page))fail('안내 문구 '+page);
  if(lang==='en'&&/[가-힣]/.test(page))fail('영어 안내에 한국어');
  const over=await p.evaluate(()=>[...document.querySelectorAll('[data-first-day-page]:not([hidden]) *')].some(e=>e.getBoundingClientRect().right>innerWidth+1));
  if(over)fail('안내가 옆으로 넘침');
  if(out)await p.screenshot({path:`${out}/first-${width}-${lang}-guide.png`});
  await p.tap('#beginPlaying');await p.waitForSelector('#glowTrigger');await p.waitForTimeout(900);
  const want=lang==='ko'?'빛을 눌러 새 별 만나기':'Tap the light to meet a star';
  const look=await p.evaluate(()=>{
   const g=document.querySelector('#glowTrigger'),s=g.querySelector('small'),r=s?.getBoundingClientRect();
   const hit=r&&[...document.querySelectorAll('.room-dust .dust-body>path,.decor,#roomQuestGuide,#adventureDoor,#togglePlacement,.birth-slot,.life-bubble:not(:empty)')].filter(e=>{const b=e.getBoundingClientRect();return getComputedStyle(e).visibility!=='hidden'&&b.width&&b.left<r.right&&b.right>r.left&&b.top<r.bottom&&b.bottom>r.top;}).map(e=>e.id||e.getAttribute('class')||e.tagName);
   return {text:s?.innerText,name:g.getAttribute('aria-label'),first:g.classList.contains('is-first'),inside:r&&r.left>=0&&r.right<=innerWidth,hit};
  });
  if(look.text!==want||look.name!==want||!look.first||!look.inside||look.hit.length)fail('첫 안내 '+JSON.stringify(look));
  if(out)await p.screenshot({path:`${out}/first-${width}-${lang}-home.png`});
  await p.tap('#glowTrigger');
  await p.waitForFunction(()=>document.querySelectorAll('.room-dust').length>1||document.querySelector('#modal:not(.hidden)'),null,{timeout:45000});
  await p.waitForTimeout(1500);
  if(out)await p.screenshot({path:`${out}/first-${width}-${lang}-met.png`});
  await p.reload();await p.waitForSelector('#glowTrigger');await p.waitForTimeout(500);
  const after=await p.locator('#glowTrigger').evaluate(e=>[e.innerText.trim(),e.classList.contains('is-first'),document.querySelectorAll('.room-dust').length]);
  // 자리가 가득 차면 PC에는 원래 있던 ‘새 별 만나기’가 나온다
  if(after[0]===want||after[1]||after[2]!==2)fail('첫 만남 뒤 '+after);
 }catch(e){fail(e.message.split('\n')[0]);}
 await c.close();
}));
await browser.close();
if(bad.length){console.error(bad.join('\n'));process.exit(1);}
console.log('PASS 첫날 안내 · 첫 만남 안내 · 탄생 뒤 사라짐 6환경');
