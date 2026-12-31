import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {THEMES} from '../web/collection-book.mjs';

const url=process.argv[2]||'http://127.0.0.1:8386/';
const prefix=url.includes('/playground/dustgame/')?'playground:':'';
const browser=await chromium.launch({channel:'chrome'});
async function check(theme,width,language){
 const p=await browser.newPage({viewport:{width,height:840},hasTouch:true,reducedMotion:'reduce'});
 const errors=[];
 p.setDefaultTimeout(9000);
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url);await p.click('#beginPlaying');await p.waitForTimeout(650);
 const s=createState(),key=prefix+'tiny-dust-club-v1';
 s.collectionBook.discovered=[...new Set(['crumb',...theme.members])];
 await p.evaluate(({s,language,prefix,key})=>{
  localStorage.setItem(key,JSON.stringify(s));
  localStorage.setItem(prefix+'tiny-dust-settings-v1',JSON.stringify({version:1,volume:35,sound:false,visualEffects:false,introSeen:true,motionReduced:true,language}));
 },{s,language,prefix,key});
 const open=async()=>{
  await p.reload();await p.click('nav [data-page="collection"]');await p.click('#collection-tab-themes');
 };
 const card=p.locator('#theme-card-'+theme.id),claim=card.locator('[data-claim-theme]'),manage=card.locator('[data-theme-decor]');
 const shot=async stage=>{
  await card.scrollIntoViewIfNeeded();await p.waitForTimeout(350);
  assert.ok(await card.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
  if(process.env.CAPTURE_DIR)await card.screenshot({path:process.env.CAPTURE_DIR+'/theme-'+width+'-'+stage+'.png'});
 };
 const verify=async placed=>{
  await manage.waitFor();
  assert.equal(await card.locator('.return-ticket,[data-claim-theme]').count(),0);
  assert.match(await manage.innerText(),placed?/장식 보관하기|Store decoration/:/은하계에 다시 놓기|Place in galaxy/);
  await p.waitForFunction(({key,id,placed})=>{
   const b=JSON.parse(localStorage.getItem(key)).collectionBook;
   return b.claimed.filter(x=>x===id).length===1&&b.placed.includes(id)===placed;
  },{key,id:theme.id,placed});
 };
 await open();
 assert.equal(await p.locator('.theme-prize .return-ticket').count(),1);
 await shot('ready');
 assert.ok(await claim.evaluate(e=>e.offsetHeight>=48&&e.scrollWidth<=e.clientWidth+1));
 await card.locator('.return-ticket b').click();
 await claim.click();await p.click('.quest-receipt');
 await verify(true);await shot('claimed');
 await manage.click();await verify(false);
 await open();await verify(false);await shot('stored');
 await manage.click();await verify(true);
 await open();await verify(true);
 assert.deepEqual(errors,[]);console.log('PASS',theme.id,width,language);
 await p.close();
}
try{
 const results=await Promise.allSettled(THEMES.map((t,i)=>check(t,[390,320,1280][i],i===1?'en':'ko')));
 for(const r of results)if(r.status==='rejected'){console.error(r.reason);process.exitCode=1;}
}finally{await browser.close();}
