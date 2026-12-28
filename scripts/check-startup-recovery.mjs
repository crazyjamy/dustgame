// 게임 파일을 못 받았을 때 한 번만 새로고침해 회복하는지 본다. node scripts/check-startup-recovery.mjs <주소>
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8391/',browser=await chromium.launch({channel:'chrome'}),gone={status:404,contentType:'text/html',body:'not found'};
const SAVE='recovery-check';
async function run(name,{module,page:doc,entry,docs,ok=true}){
 const c=await browser.newContext({viewport:{width:390,height:844},locale:'ko'}),p=await c.newPage();let loads=0,n=0;
 p.on('request',r=>{if(r.isNavigationRequest())loads++;});
 await p.route(/\/game-[0-9a-f]+\.mjs$/,r=>{const script=r.request().resourceType()==='script',i=n++;return (module||(()=>null))({script,i,url:r.request().url()})?r.fulfill(module({script,i,url:r.request().url()})):r.continue();});
 if(doc)await p.route(u=>u.href===url,async r=>{const first=r.request().isNavigationRequest()&&loads===1;if(!first)return r.continue();const a=await r.fetch();return r.fulfill({response:a,body:(await a.text()).replace(/game-[0-9a-f]+\.mjs/,'game-0000000000000000.mjs')});});
 await c.addInitScript(k=>localStorage.getItem(k)||localStorage.setItem(k,'keep'),SAVE);
 await p.goto(url,{waitUntil:'commit'});
 if(ok){await p.waitForSelector('#beginPlaying',{timeout:20000});assert.equal(await p.locator('#startup button').isVisible(),false);}
 else await p.waitForSelector('#startup button:visible',{timeout:14000});
 await p.waitForTimeout(ok?800:3000);
 assert.equal(loads,docs,name+' · 첫 화면을 연 횟수');assert.equal(await p.evaluate(k=>localStorage.getItem(k),SAVE),'keep');
 if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/startup-'+entry+'.png'});
 await c.close();console.log('통과',name);
}
const results=await Promise.allSettled([
 run('평소',{entry:'normal',docs:1}),
 run('새 첫 화면 · 파일이 잠시 뒤 준비됨',{entry:'late',module:({i})=>i<3?gone:null,docs:2}),
 run('파일 자리에서 화면이 옴',{entry:'html',module:({i})=>i<2?{status:200,contentType:'text/html',body:'<!doctype html>'}:null,docs:2}),
 run('저장된 옛 첫 화면 · 옛 파일은 지워짐',{entry:'old',page:true,module:({url})=>url.includes('game-0000000000000000')?gone:null,docs:2}),
 run('파일이 끝내 없음 · 새로고침하지 않음',{entry:'missing',module:()=>gone,docs:1,ok:false}),
 run('확인은 되지만 실행은 계속 실패 · 한 번만',{entry:'broken',module:({script})=>script?gone:null,docs:2,ok:false}),
]);
await browser.close();
for(const r of results)if(r.status==='rejected')console.log('실패',r.reason.message.slice(0,300));
assert.ok(results.every(r=>r.status==='fulfilled'));
