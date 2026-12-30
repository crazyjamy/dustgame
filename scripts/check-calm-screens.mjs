// 별빛 창가·골드 대기 시간·상점 미획득 설치물 정리를 실제 화면에서 확인한다. node scripts/check-calm-screens.mjs <주소>
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {sceneState} from '../web/dev-scenes.mjs';
import {restore} from '../web/dust-engine.mjs';
const url=process.argv[2]||'http://127.0.0.1:8391/',KEY='tiny-dust-club-v1',dir=process.env.CAPTURE_DIR;
const now=Date.now(),mid=sceneState({mode:'zones',star:'lemon',rank:3,entry:'greeting'},now);mid.adventureCount=3;
const early=sceneState({mode:'shelterReady',star:'lemon',rank:1,entry:'greeting'},now);
const save=s=>JSON.stringify(restore(JSON.stringify(s),now));
const browser=await chromium.launch({channel:'chrome'});let failed=0;
async function run([w,lang]){
 const c=await browser.newContext({viewport:{width:w,height:w===320?568:844},isMobile:w<700,hasTouch:true,deviceScaleFactor:1.5,locale:lang}),errors=[];
 const open=async s=>{const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));
  await p.route('**/*',r=>r.request().url().startsWith(new URL(url).origin)?r.continue():r.abort());
  await p.goto(url);if(await p.locator('#beginPlaying:visible').count())await p.tap('#beginPlaying');await p.waitForTimeout(500);
  await p.evaluate(({KEY,s,lang})=>{for(const k of Object.keys(localStorage))if(k.startsWith(KEY))localStorage.removeItem(k);localStorage.setItem(KEY,s);const k='tiny-dust-settings-v1';localStorage.setItem(k,JSON.stringify({...JSON.parse(localStorage.getItem(k)||'{}'),language:lang}));},{KEY,s:save(s),lang});
  await p.reload();await p.waitForSelector('.room-dust');await p.waitForTimeout(700);return p;};
 const shot=(p,n)=>dir&&p.screenshot({path:`${dir}/${w}-${lang}-${n}.png`});
 const modal=p=>p.locator('#modal:not(.hidden)').count();
 // Lv.10 전 창가는 팝업 대신 짧은 알림
 let p=await open(early);await p.evaluate(()=>document.querySelector('[data-starlight-window]').click());await p.waitForTimeout(400);
 assert.equal(await modal(p),0,'잠긴 창가 팝업');assert.match(await p.locator('#toastMessage').innerText(),/Lv\.10/);await shot(p,'locked');await p.close();
 p=await open(mid);
 await p.evaluate(()=>document.querySelector('[data-starlight-window]').click());await p.waitForSelector('#windowStoryChoice');await p.waitForTimeout(400);await shot(p,'window');
 assert.equal(await p.locator('#modal :is([data-trip-tab],[data-distant-start],[data-distant-pick])').count(),0);
 assert.ok(await p.locator('#modal .growth-timeline > *').count()===5);await p.locator('#modal .close').tap();
 await p.evaluate(()=>document.querySelector('.app-shell [data-badge]').click());await p.click('[data-trip-mode=observe]');await p.click('[data-trip-region=distant]');await p.waitForSelector('#modal [data-distant-start]');
 assert.equal(await p.locator('#modal [data-trip-tab="sky"]').count(),1);await p.locator('#modal .close').tap();await p.waitForTimeout(400);
 // 대기 시간은 눌러도 아무 창도 열지 않고, 별 선택 창도 닫히지 않는다
 await p.locator('.room-dust').first().tap({force:true});await p.waitForSelector('#dustPopup .compact-income');await p.waitForTimeout(700);
 const t=await p.evaluate(()=>{const e=document.querySelector('.compact-income'),b=e.getBoundingClientRect(),n=document.querySelector('#dustPopup [data-detail]').getBoundingClientRect();return {label:e.getAttribute('aria-label'),mid:Math.abs(b.y+b.height/2-n.y-n.height/2),gap:n.x-b.right,cursor:getComputedStyle(e).cursor};});
 assert.match(t.label,lang==='ko'?/초 뒤 골드$|골드 받기 가능$/:/^Gold in \d+s$|gold ready to collect$/);assert.ok(t.mid<=1,'세로 가운데 '+t.mid);assert.ok(t.gap>=0);assert.notEqual(t.cursor,'pointer');await shot(p,'dock');
 await p.locator('.compact-income').tap();await p.waitForTimeout(300);assert.equal(await modal(p),0);assert.equal(await p.locator('#dustPopup .care-dock').count(),1);
 // 상점: 조건은 줄에, 받기 버튼은 채운 것만
 await p.reload();await p.waitForSelector('.room-dust');await p.tap('nav [data-page="shop"]');await p.waitForTimeout(500);
 const rows=()=>p.evaluate(()=>[...document.querySelectorAll('.furniture-card-compact')].map(e=>({id:e.querySelector('[data-furniture-story]').dataset.furnitureStory,claim:e.querySelector('[data-claim-furniture]')?.getBoundingClientRect().height,why:e.querySelector('p')?.innerText,over:[...e.querySelectorAll('*')].some(x=>!x.closest('svg')&&x.getBoundingClientRect().right>e.getBoundingClientRect().right+1)})));
 const before=await rows(),ready=before.filter(r=>r.claim);assert.ok(ready.length&&ready.length<before.length);
 for(const r of before){assert.ok(!!r.claim!==!!r.why,r.id);assert.ok(!r.over,r.id+' 넘침');if(r.claim)assert.ok(r.claim>=43.9,'버튼 높이 '+r.claim);if(lang==='en'&&r.why)assert.doesNotMatch(r.why,/[가-힣]/);}
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 if(dir){const h=await p.evaluate(()=>document.documentElement.scrollHeight);await p.locator('#shopPanel').screenshot({path:`${dir}/${w}-${lang}-shop.png`});console.log('상점 높이',w,lang,h);}
 const y=await p.evaluate(()=>{document.querySelector('[data-claim-furniture]').scrollIntoView({block:'center'});return scrollY;});
 const id=ready[0].id.split(':')[0];await p.locator(`[data-claim-furniture="${id}"]`).tap();await p.waitForTimeout(700);
 assert.equal(await modal(p),0,'받은 뒤 팝업');assert.equal((await rows()).length,before.length-1);const y2=await p.evaluate(()=>scrollY),max=await p.evaluate(()=>document.documentElement.scrollHeight-innerHeight);// 줄이 사라진 만큼 브라우저가 조금 맞추는 것은 허용하고, 처음으로 튀는 것만 막는다
 assert.ok(Math.abs(y2-Math.min(y,max))<=48,`보던 자리 ${y}→${y2} 최대 ${max}`);await shot(p,'claimed');
 const has=()=>p.evaluate(([k,id])=>JSON.parse(localStorage.getItem(k)).ownedFurniture.filter(x=>x===id).length,[KEY,id]);
 assert.equal(await has(),1);await p.reload();await p.waitForSelector('.room-dust');assert.equal(await has(),1,'새로고침 뒤 유지');
 assert.deepEqual(errors,[]);await c.close();console.log('ok',w,lang);
}
const jobs=[320,390,430,1280].flatMap(w=>['ko','en'].map(l=>[w,l]));
await Promise.all([0,1,2,3].map(async()=>{for(let j;j=jobs.shift();)await run(j).catch(e=>{failed++;console.log('FAIL',j.join('-'),e.message.slice(0,500));});}));
await browser.close();assert.equal(failed,0);console.log('calm screens ok');
