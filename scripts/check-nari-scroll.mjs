// Run from the repository root. Pass a preview URL to exercise the deployed bundle.
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
const root=resolve('web');
import {chromium} from 'playwright-core';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
const browser=await chromium.launch({channel:'chrome'});
try{
  for(const [width,locale] of [[375,'ko'],[320,'en'],[1280,'ko']]){
    const p=await browser.newPage({viewport:{width,height:width===1280?600:568},locale,hasTouch:width<768,reducedMotion:'reduce'});
    p.setDefaultTimeout(12000);
    p.on('pageerror',e=>{console.error(e.message);process.exitCode=1;});
    await p.addInitScript(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[PREFS_KEY,{...defaultPreferences(),language:locale}]);
    if(!process.argv[2])await p.route('**/*',route=>{
            const u=new URL(route.request().url());
            const file=resolve(root,'.'+u.pathname);
            if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file)) return route.abort();
            return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
          });
          await p.goto(process.argv[2]||'http://design.test/index.html');
    const click=async s=>p.locator(s).first().click(),close=()=>click('#modal .close'),nav=k=>click('.navigation [data-page='+k+']');
    console.log(await p.locator('script[type=module]').first().getAttribute('src'));await click('#beginPlaying'); await click('#roomQuestGuide');

    const session=await p.context().newCDPSession(p);
    const scroll=async (label)=>{
     const body=p.locator('#modal .modal-body');
     const bounds=await body.boundingBox();
     const x=Math.round(bounds.x+bounds.width*0.6),y=Math.round(bounds.y+bounds.height*0.85);
     await p.mouse.move(x,y);
     // The guide includes the entire economy reference after the level table.
     const attempts=await body.evaluate(e=>Math.ceil(e.scrollHeight/e.clientHeight)*2+2);
     for(let i=0;i<attempts;i++){
      if(width<768){
       const touch=(type,dy)=>session.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y:y-dy}]});
       await touch('touchStart',0);
       for(let n=1;n<=6;n++)await touch('touchMove',n*45);
       await touch('touchEnd',0);
      }else await p.mouse.wheel(0,2000);
      await p.waitForTimeout(260);
      if(await body.evaluate(e=>e.scrollTop+e.clientHeight>=e.scrollHeight-1))break;
     }
     const metrics=await body.evaluate(e=>[getComputedStyle(e).overflowY,e.scrollTop,e.scrollHeight-e.clientHeight,e.scrollWidth-e.clientWidth]);
     console.log(width,label,metrics);
     if(process.env.SHOTS)await p.screenshot({path:resolve(process.env.SHOTS,label+width+'.png')});
     if(metrics[0]!=='auto'||metrics[1]<metrics[2]-1||metrics[3]>1||(label!=='clues'&&metrics[2]<=0))process.exitCode=1;
    };
    if(process.env.SHOTS)await p.screenshot({path:resolve(process.env.SHOTS,'start'+width+'.png')});
    await click('[data-story-section=guide-wishes] summary');
    await click('[data-story-section=guide-memory] summary');
    await scroll('nari');await close();
    await nav('collection');await click('.dust-tile[data-detail]');await scroll('clues');await close();
    await nav('storage');await click('#storage-tab-furniture');await click('[data-quest-guide=furniture]');await scroll('furniture');await close();
    await nav('shop');await click('.shop-galaxy-line');await click('[data-quest-guide=progress]');
    await scroll('map');await close();
    await click('#settings');await click('#gameGuide');await click('[data-economy]');await click('.galaxy-plan > summary');await click('[data-story-section=costs-1] > summary');await scroll('costs');await close();
    await p.close();
  }
}finally{await browser.close()}
