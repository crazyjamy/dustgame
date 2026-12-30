import {chromium} from 'playwright-core';
import {resolve,sep} from 'node:path';
import {readFileSync,existsSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';

const root=resolve(process.argv[2]||'.','web');
const {storyNavigation}=await import(pathToFileURL(resolve(root,'story-navigation.mjs')));
const {defaultPreferences,PREFS_KEY}=await import(pathToFileURL(resolve(root,"player-settings.mjs")));
const {createState}=await import(pathToFileURL(resolve(root,'dust-engine.mjs')));
const {journal}=await import(pathToFileURL(resolve(root,'star-trips.mjs')));
const {bondDayPhase}=await import(pathToFileURL(resolve(root,'daily-bond.mjs')));
// 선택한 Lv.5 이상 별은 (한국 날짜 + UID) % 4가 0인 날 일부러 말하지 않는다(baseline).
// 말풍선 배치 검사가 날짜에 따라 실패하지 않도록 첫 별이 말하는 날(phase 1)로 시계를 맞춘다.
const speakingDay=(uid,now=Date.now())=>{for(let k=0;k<4;k++){const t=now+k*86400000;if(bondDayPhase({uid},t)===1)return t;}throw new Error('phase 1 날짜 없음');};
const browser=await chromium.launch({channel:'chrome'});
let failures=0;
try {
  for(const width of [320,375,390,430,1280]) for(const locale of ['ko','en']){
    const page=await browser.newPage({viewport:{width,height:844},locale, reducedMotion:'reduce'});
    page.setDefaultTimeout(5000);
    try {
      await page.route('**/*',route=>{
        const u=new URL(route.request().url());
        const file=resolve(root,'.'+u.pathname);
        if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file)) return route.abort();
        return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
      });
      await page.addInitScript(([key,prefs])=>localStorage.setItem(key,JSON.stringify(prefs)),[PREFS_KEY,{...defaultPreferences(),language:locale}]);
      await page.goto('http://design.test/index.html');
      const start=page.locator('#beginPlaying');
      await start.waitFor();
      assert.match(await start.innerText(),locale==='en'?/Enter the galaxy/i:/은하계로 가기/);
      await start.click();
      await start.waitFor({state:'hidden'});
      await page.locator('#main').waitFor();
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'홈 가로 넘침');
      await page.locator('.navigation [data-page=shop]').click();
      const cover=page.locator('.gl-cover:has(> .level-horizon)');
      assert.ok(await cover.evaluate(el=>{
        const card=getComputedStyle(el),edge=getComputedStyle(el,'::before');
        const sky=getComputedStyle(el.querySelector('.level-horizon'));
        return card.boxShadow.includes('inset') && edge.boxShadow===card.boxShadow &&
          edge.borderRadius===card.borderRadius && Number(edge.zIndex)>Number(sky.zIndex);
      }),'별빛 공방의 공통 테두리가 지평선 위에 표시됨');
      const tabs=page.locator('.shop-tabs');
      const background=()=>tabs.evaluate(el=>getComputedStyle(el).backgroundColor);
      const transparent='rgba(0, 0, 0, 0)';
      assert.equal(await background(),transparent,'상점 탭 기본 배경');
      assert.ok(await tabs.evaluate(el=>el.scrollWidth<=el.clientWidth+1 &&
        [...el.querySelectorAll('[role=tab]')].every(t=>t.getBoundingClientRect().height>=48)),'상점 탭 너비와 터치 높이');
      await page.evaluate(()=>window.scrollTo({top:560,behavior:'instant'}));
      await page.locator('.shop-tabs.is-pinned').waitFor();
      assert.equal(await tabs.evaluate(el=>el.getBoundingClientRect().top),0);
      assert.notEqual(await background(),transparent,'상단 고정 중 목록 가림');
      await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
      await page.locator('.shop-tabs:not(.is-pinned)').waitFor();
      assert.equal(await background(),transparent,'고정 해제 후 상점 탭 배경');
      // Locked studio covers explain the level requirement without opening the growth map.
      assert.equal(await cover.locator('[data-icon=lock]').count(),1);
      assert.equal(await cover.getAttribute('data-studio'),null);
      await page.locator('#settings').click();
      await page.locator('[data-open-rooms]').click();
      await page.locator('#modal #roomList').waitFor();
      assert.equal(await page.locator('#modal :is([data-memory-back],[data-story-back])').count(),1);
      await page.locator('#modal .close').click();
      await page.locator('#modal').waitFor({state:'hidden'});
      await page.locator('.navigation [data-page=room]').click();
      await page.locator('.navigation [data-page=shop]').click();
      if(!await page.locator('.shop-galaxy-disclosure[open]').count())await page.locator('.shop-galaxy-line').click();
      await page.locator('[data-quest-guide=progress]').click();
      assert.equal(await page.locator('#modal [data-upgrade-room]').count(),2);
      assert.equal(await page.locator('#modal [data-open-rooms]').count(),0);
      assert.equal(await page.locator('#missionProgress .growth-levels').count(),0);
      await page.locator('#modal .close').click();
      await page.locator('#settings').click();
      await page.locator('#gameGuide').click();
      await page.locator('[data-economy]').click();
      const plan=page.locator('.economy-book .galaxy-plan');
      await plan.locator(':scope > summary').click();
      assert.equal(await plan.locator('.growth-levels:visible').count(),0);
      await plan.locator('[data-story-section=costs-1] > summary').click();
      await plan.locator('.growth-levels:visible').first().waitFor();
      assert.ok(await plan.locator('summary:visible').evaluateAll(rows=>rows.length>1&&rows.every(row=>
        row.querySelectorAll('svg').length===1&&getComputedStyle(row,'::after').content==='none'&&
        row.getBoundingClientRect().height>=44&&row.scrollWidth<=row.clientWidth+1
      )),'성장 단계의 화살표, 너비와 터치 높이');
      const styles=readFileSync(resolve(root,'index.html'),'utf8').match(/<link rel="stylesheet"[^>]+>/g);
      const nav=storyNavigation((ko,en)=>locale==='ko'?ko:en,null,'data-next','Star',1,2);
      await page.goto('about:blank');
      await page.setContent('<!doctype html><base href="http://design.test/">'+styles.join('')+
        '<div id="modal" class="modal" data-presentation="page"><div class="modal-card story-reader-page"><div class="modal-body">'+
        '<section data-card-surface="card"><button class="button secondary full" data-card-part="action">OK</button></section></div>'+nav+'</div></div>');
      const measure=target=>page.evaluate(size=>{
        if(size) document.documentElement.style.setProperty('--size-reading-target',size+'px');
        return [...document.querySelectorAll('button')].map(el=>{
          const r=el.getBoundingClientRect();
          return [r.width,r.height,r.x,r.right,el.scrollWidth>el.clientWidth+1];
        });
      },target);
      const initial=await measure(0);
      assert.equal(initial.length,4);
      assert.ok(initial.every(([w,h,x,end,overflow])=>w>=44&&h>=44&&x>=0&&end<=width+1&&!overflow),JSON.stringify(initial));
      for(let i=2;i<4;i++) assert.ok(initial[i-1][3]<=initial[i][2],'이야기 버튼 겹침');
      const action=page.locator('[data-card-part="action"]');
      const checkColor=async token=>{
        const ok=await action.evaluate((el,token)=>{
          const probe=document.createElement('span');
          probe.style.backgroundColor='var('+token+')';
          el.append(probe);
          const match=getComputedStyle(el).backgroundColor===getComputedStyle(probe).backgroundColor;
          probe.remove();
          return match;
        },token);
        assert.ok(ok,token+' 버튼 배경 불일치');
      };
      await page.addStyleTag({content:'*{transition:none!important;animation:none!important}'});
      await page.mouse.move(0,0);
      await checkColor('--color-button-neutral');
      await action.hover();
      await checkColor('--color-button-neutral-hover');
      await page.mouse.down();
      await checkColor('--color-button-neutral-pressed');
      await page.mouse.up();
      await action.evaluate(el=>el.disabled=true);
      await checkColor('--color-button-disabled');
      await action.evaluate(el=>el.disabled=false);
      const changed=await measure(52);
      assert.ok(changed[0][1]>=52,'카드 행동 버튼 토큰 미반영');
      const fixed=changed.slice(1).filter(([w,h])=>w<52||h<52).length;
      assert.equal(fixed,0,'이야기 버튼 --size-reading-target 미반영 '+fixed+'개');
      for(let i=2;i<4;i++) assert.ok(changed[i-1][3]<=changed[i][2],'토큰 변경 후 이야기 버튼 겹침');
      if(width===320){
        const now=speakingDay(createState(Date.now()).dusts[0].uid);
        await page.clock.setFixedTime(now);
        const state=createState(now);
        state.roomLevel=30;
        state.gold=1000;
        state.dusts[0].xp=4;
        state.ownedFurniture=['rug'];
        state.furnitureLevels.rug=2;
        journal(state).stock=[3,0,0];
        state.starGifts={version:1,preferences:{[state.dusts[0].id]:true},individuals:{}};
        await page.setViewportSize({width,height:568});
        const mature=createState(now);
        mature.roomLevel=20;
        mature.dusts[0].id='ripple';
        mature.dusts[0].xp=10;
        // 장면마다 새 이용자의 새 탭처럼 들어간다. 별은 한 탭에서 첫 인사를 한 번만 하고(room-speech),
        // 한 은하계 전환 백업(one-sky)은 다른 옛 기록이 들어오면 저장을 막기 때문이다.
        const newVisit=async save=>{
          await page.goto('http://design.test/favicon.svg');
          await page.evaluate(save=>{
            Object.keys(sessionStorage).filter(k=>k.includes(':speech:')).forEach(k=>sessionStorage.removeItem(k));
            localStorage.removeItem('tiny-dust-club-v1:pre-one-sky');
            localStorage.setItem('tiny-dust-club-v1',JSON.stringify(save));
          },save);
          await page.goto('http://design.test/index.html');
          await page.click('#beginPlaying');
        };
        await newVisit(mature);
        const ok=page.locator('[data-mature-note-ok]');
        await ok.waitFor();
        await page.waitForSelector('.selected .life-bubble');
        await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
        assert.ok(await page.evaluate(()=>{
          const rect=s=>document.querySelector(s).getBoundingClientRect();
          const room=rect('.dust-room'),speech=rect('.selected .life-bubble');
          return speech.height>0&&speech.top>=room.top&&speech.bottom<=room.bottom&&
            ['.birth-glow','.galaxy-portal','[data-mature-note-ok]'].every(selector=>{
              const r=rect(selector);
              return document.querySelector(selector).contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))&&
                (r.bottom<=speech.top||r.top>=speech.bottom||r.left>=speech.right||r.right<=speech.left);
            })&&[...document.querySelectorAll('.birth-slot,.navigation')].every(e=>{
              const r=e.getBoundingClientRect();
              return r.bottom<=speech.top||r.top>=speech.bottom||r.left>=speech.right||r.right<=speech.left;
            });
        }),'Lv.6 첫 안내에서 말풍선 또는 버튼이 가려짐');
        await ok.click();
        // The notice closes before the asynchronous save lock is acquired.
        await ok.waitFor({state:'hidden'});
        await page.waitForFunction(()=>
          JSON.parse(localStorage.getItem('tiny-dust-club-v1'))?.seenMatureHomeNote===true
        );
        await page.reload();
        await page.click('#beginPlaying');
        await page.waitForSelector('.room-dust.selected');
        await page.waitForTimeout(450);
        assert.equal(await ok.count(),0,'확인한 안내가 다시 표시됨');
        assert.equal(await page.locator('.selected .life-bubble').textContent(),'','새로고침 뒤 첫 인사를 되풀이함');

        await newVisit(state);
        await page.waitForSelector('.selected .life-bubble');
        await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
        assert.ok(await page.evaluate(()=>{
          const speech=document.querySelector('.selected .life-bubble').getBoundingClientRect();
          const button=document.querySelector('.birth-glow').getBoundingClientRect();
          return speech.height>0&&button.height>0&&(speech.bottom<=button.top||speech.top>=button.bottom);
        }),'선택한 별의 말풍선과 새 별 만나기 버튼이 겹침');
        // QA-015: 첫 인사와, 별을 눌렀을 때 나오는 긴 Lv.5 대사(라벤더)가 별빛 창가 이름표와 새 별 만나기를 가리지 않는다.
        const longest=createState(now);
        longest.roomLevel=20;
        longest.dusts[0].id='lavender';
        longest.dusts[0].xp=8;
        await newVisit(longest);
        await page.waitForSelector('.selected .life-bubble');
        const speechClear=selector=>page.evaluate(selector=>{
          const r=s=>document.querySelector(s).getBoundingClientRect(),speech=r(selector),room=r('.dust-room');
          const apart=b=>b.bottom<=speech.top||b.top>=speech.bottom||b.left>=speech.right||b.right<=speech.left;
          return {portal:apart(r('.galaxy-portal')),glow:apart(r('.birth-glow')),inside:speech.top>=room.top&&speech.left>=0&&speech.right<=innerWidth,width:Math.round(speech.width),text:document.querySelector(selector).textContent};
        },selector);
        await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
        const hello=await speechClear('.selected .life-bubble');
        assert.ok(hello.portal&&hello.glow&&hello.inside&&hello.width>0,'첫 인사 말풍선이 별빛 창가 또는 새 별 만나기를 가림 '+JSON.stringify(hello));
        const star=await page.locator('.room-dust.selected').boundingBox();
        await page.mouse.click(star.x+star.width/2,star.y+star.height/2);
        await page.waitForSelector('.touch-words');
        await page.waitForTimeout(450);
        const clear=await speechClear('.touch-words');
        assert.ok(clear.portal&&clear.glow&&clear.inside&&clear.width>=150,'긴 대사 말풍선이 별빛 창가 또는 새 별 만나기를 가림 '+JSON.stringify(clear));
        // 이후 단계는 위 state 기록(러그 보유)으로 이어진다.
        await newVisit(state);
        await page.waitForSelector('.selected .life-bubble');
        for(const selector of ['[data-page=storage]','#storage-tab-furniture','[data-furniture-story^=rug]','[data-design=rug]','[data-variant-choice=new]']){
          await page.locator(selector).first().click();
        }
        const choices=page.locator('.variant-preview:has([data-confirm-craft]) button');
        assert.equal(await choices.count(),2);
        for(const choice of await choices.all()){
          assert.ok(await choice.evaluate(el=>{
            const r=el.getBoundingClientRect();
            return [r.top+1,r.bottom-1].every(y=>el.contains(document.elementFromPoint(r.left+r.width/2,y)));
          }),'마지막 재료 선택 버튼이 가려짐');
        }
        assert.ok(await choices.first().evaluate(el=>el===document.activeElement));
      }
      console.log(width,locale,'홈 진입·카드·이야기 검사 통과');
    } catch(e) {
      failures++;
      console.error(width,locale,e.message.slice(0,300),await page.locator('body').innerText().catch(()=> '').then(s=>s.slice(0,80)));
      await page.screenshot({path:'design-'+width+'-'+locale+'.png'}).catch(()=>{});
    } finally {await page.close();}
  }
} finally {await browser.close();}
if(failures) process.exitCode=1;
