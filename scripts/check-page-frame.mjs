// 모든 전체 화면 창이 같은 바탕·여백·제목·링크를 쓰는지 잰다. 새 창을 만들면 PAGES에 한 줄 추가한다. node scripts/check-page-frame.mjs <주소>
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {sceneState} from '../web/dev-scenes.mjs';
import {restore} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
const url=process.argv[2]||'http://127.0.0.1:8391/',KEY='tiny-dust-club-v1',now=Date.now();
const state=sceneState({mode:'zones',star:'lemon',rank:3,entry:'greeting'},now);state.adventureCount=3;
const save=JSON.stringify(restore(JSON.stringify(state),now));
const star=['.room-dust','#dustPopup [data-detail]'],shop='nav [data-page=shop]',book='nav [data-page=collection]',store='nav [data-page=storage]',guide=['#settings','#gameGuide'];
const PAGES={
 shop:[shop],materials:[shop,'[data-shop-tab=materials]'],tripMaterials:[shop,'[data-shop-tab=trip]'],studio:[shop,'.gl-cover'],furnitureStory:[shop,'[data-furniture-story]'],
 dex:[book],species:[book,'.dust-card'],themes:[book,'[data-collection-tab=themes]'],storage:[store],storedFurniture:[store,'[data-storage-tab=furniture]'],
 nari:['[data-quest-guide]'],trip:['.app-shell [data-badge]'],sky:['.app-shell [data-badge]','#modal [data-trip-tab=sky]'],log:['.app-shell [data-badge]','#modal [data-trip-tab=discover]'],
 settings:['#settings'],guide,quickStart:[...guide,'#modal [data-quick-start]'],help:[...guide,'#guide'],economy:[...guide,'[data-economy]'],effects:[...guide,'#furnitureEffectsSettings'],sound:['#settings','#soundSettings'],licenses:['#settings','#licenses'],
 growthMap:['#settings','[data-open-rooms]'],star,growth:[...star,'#modal [data-star-growth]'],gift:[...star,'#modal [data-star-gift]'],story:[...star,'#modal [data-shared-entry]'],window:['[data-starlight-window]'],journal:['[data-life-book]'],
 dexSky:[book,'[data-collection-tab=sky]'],album:[book,'[data-collection-tab=postcards]']
};
const browser=await chromium.launch({channel:'chrome'}),fails=[];
async function run(name,steps,lang,width){
 const c=await browser.newContext({viewport:{width,height:844},reducedMotion:'reduce'}),p=await c.newPage(),id=[name,lang,width].join('-');p.setDefaultTimeout(8000);p.on('pageerror',e=>fails.push(id+' '+e.message));
 try{
  await p.addInitScript(([K,s,P,prefs])=>{if(!sessionStorage.seeded){sessionStorage.seeded=1;localStorage.clear();localStorage.setItem(K,s);localStorage.setItem(P,JSON.stringify(prefs));}},[KEY,save,PREFS_KEY,{...defaultPreferences(),language:lang}]);
  await p.goto(url);if(await p.locator('#beginPlaying:visible').count())await p.click('#beginPlaying');await p.waitForSelector('.room-dust');await p.waitForTimeout(500);
  for(const s of steps){await p.evaluate(s=>{const l=[...document.querySelectorAll(s)],e=l.find(x=>x.checkVisibility())||l[0];if(!e)throw Error('없음 '+s);e.click();},s);await p.waitForTimeout(450);}
  if(process.env.CAPTURE_DIR)await p.screenshot({path:`${process.env.CAPTURE_DIR}/${id}.png`});
  const bad=await p.evaluate(()=>{
   const out=[],probe=document.createElement('i');document.body.append(probe);const token=(prop,v)=>{probe.style.cssText=prop+':var('+v+')';return getComputedStyle(probe).getPropertyValue(prop);};
   const css=(e,k)=>getComputedStyle(e).getPropertyValue(k),card=document.querySelector('#modal:not(.hidden) > .modal-card'),scope=card||document.querySelector('#main');
   if(card&&document.querySelector('#modal').dataset.presentation==='page'){
    if(css(card,'background-color')!==token('background-color','--color-surface-panel'))out.push('창 바탕 '+css(card,'background-color'));
    const body=card.querySelector('.modal-body'),first=body.firstElementChild;if(first&&css(first,'margin-top')!=='0px')out.push('첫 여백 '+css(first,'margin-top'));
    if(body.scrollWidth>body.clientWidth+1)out.push('가로 넘침');
   }
   for(const e of scope.querySelectorAll('[data-section-title]'))if(e.checkVisibility()&&css(e,'font-weight')!=='700')out.push('구역 제목 굵기 '+e.innerText.slice(0,20));
   for(const e of scope.querySelectorAll('.detail-link'))if(e.checkVisibility()){if(css(e,'font-size')!=='14px')out.push('링크 크기 '+css(e,'font-size')+' '+e.innerText.slice(0,20));if(css(e,'color')!==token('color','--color-link'))out.push('링크 색 '+e.innerText.slice(0,20));}
   for(const e of scope.querySelectorAll('.needs-review.theme-card,.needs-review:is([data-card-surface=card],[data-card-surface=group])'))if(e.checkVisibility()&&css(e,'border-top-left-radius')!==token('border-top-left-radius','--radius-card'))out.push('보상 카드 모서리');
   const plan=scope.querySelector('.economy-book .galaxy-plan');if(plan&&css(plan,'background-color')!==token('background-color','--color-surface-raised'))out.push('펼침 줄 카드 면');
   for(const e of scope.querySelectorAll('.page-tabs > button')){const v=[css(e,'font-size'),css(e,'min-height'),css(e,'border-bottom-width'),!!e.querySelector('svg')].join();if(v!=='14px,48px,2px,false')out.push('탭 모양 '+v);const on=e.matches('[aria-selected=true],[aria-pressed=true]');if(on&&css(e,'border-bottom-color')!==token('color','--color-accent-highlight'))out.push('탭 밑줄 '+css(e,'border-bottom-color'));if(e.scrollWidth>e.clientWidth+1||e.getBoundingClientRect().height>49)out.push('탭 글자 넘침 '+e.innerText);}
   for(const e of scope.querySelectorAll('.filter-choice'))if(e.checkVisibility()&&e.scrollWidth>e.clientWidth+1)out.push('필터 글자 넘침 '+e.innerText);
   for(const l of scope.querySelectorAll('[role=tablist]:not(.album-filters)'))if(!l.matches('.page-tabs'))out.push('공통 탭 아님 '+l.className);
   for(const e of scope.querySelectorAll('details.ui-disclosure > summary,[data-disclosure=card] > summary')){if(!e.checkVisibility())continue;const card=e.parentElement.dataset.disclosure==='card',t=e.querySelector('b')||e,v=css(t,'font-size')+'/'+css(t,'font-weight'),h=e.getBoundingClientRect().height;if(v!==(card?'16px/700':'14px/600')||h<(card?56:44))out.push('펼침 줄 '+v+' '+h+' '+e.innerText.slice(0,16));}
   const tabs=!card&&scope.querySelector('.page-tabs');if(tabs&&tabs.getBoundingClientRect().top>90)out.push('탭이 맨 위가 아님 '+tabs.getBoundingClientRect().top);
   probe.remove();return out;
  });
  for(const b of bad)fails.push(id+' '+b);
 }catch(e){fails.push(id+' '+e.message.slice(0,160));}
 await c.close();
}
const jobs=[['ko',390],['en',320]].flatMap(([l,w])=>Object.entries(PAGES).map(([n,s])=>[n,s,l,w]));for(const n of ['nari','studio','window','economy'])jobs.push([n,PAGES[n],'ko',1280]);
const total=jobs.length;await Promise.all(Array.from({length:5},async()=>{for(let j;j=jobs.shift();)await run(...j);}));
{ // 골드 버튼은 확장·모아가 있는 탭을 열고, 아래 메뉴는 마지막 탭을 기억한다.
 const p=await browser.newPage({viewport:{width:390,height:844}}),tab=()=>p.locator('.shop-tabs [aria-selected=true]').getAttribute('data-shop-tab');
 await p.addInitScript(([K,s])=>localStorage.setItem(K,s),[KEY,save]);await p.goto(url);if(await p.locator('#beginPlaying:visible').count())await p.click('#beginPlaying');await p.waitForSelector('.room-dust');
 const hit=s=>p.evaluate(s=>document.querySelector(s).click(),s);
 await hit('nav [data-page=shop]');await hit('[data-shop-tab=materials]');if(await p.locator('.shop-galaxy-fold,.fairy-shop-card').count())fails.push('재료 탭에 확장·모아 카드');
 await hit('nav [data-page=room]');await hit('nav [data-page=shop]');if(await tab()!=='materials')fails.push('메뉴가 마지막 탭을 잊음 '+await tab());
 await hit('nav [data-page=room]');await hit('.gold-wallet');if(await tab()!=='furniture')fails.push('골드 버튼이 다른 탭을 엶 '+await tab());
 if(await p.locator('#shopPanel > .shop-galaxy-fold').count()!==1)fails.push('꾸미기 탭에 확장 카드 없음');
 await p.close();
}
await browser.close();for(const f of fails)console.log('FAIL',f);assert.equal(fails.length,0);console.log('page frame ok',total);
