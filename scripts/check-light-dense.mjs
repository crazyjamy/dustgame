import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
const b=await chromium.launch({channel:'chrome'}),url=process.argv[2]||'http://127.0.0.1:8379/',key='tiny-dust-club-v1';
try{
const p=await b.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(900);
const s=sceneState(normalizeScene({mode:'denseLife'}));
s.decorations=[];s.dusts.forEach((d,i)=>{s.roomPositions.dust[d.uid]={x:6+9.7*(i%10),y:4+16*Math.floor(i/10)}});
await p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key,s]);await p.reload({waitUntil:'domcontentloaded'});
await p.waitForSelector('.room-dust');
assert.equal(await p.locator('.room-dust').count(),50);
const start=Date.now();
await p.waitForSelector('.light-exchange',{timeout:30000});
console.log('50 stars, first exchange after',Date.now()-start,'ms');
assert.equal(await p.locator('.light-friend').count(),2);
assert.equal(await p.locator('.light-exchange').count(),1);
assert.equal(await p.locator('.scooting,[data-playing-at]').count(),0);
await p.waitForTimeout(850);
if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/dense.png'});
await p.waitForSelector('.light-exchange',{state:'detached'});
assert.deepEqual(errors,[]);
console.log('dense normal PASS');
}finally{await b.close()}
