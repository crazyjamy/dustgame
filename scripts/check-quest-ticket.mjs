import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {createState} from '../web/dust-engine.mjs';
import {syncCollection} from '../web/collection-book.mjs';

const browser=await chromium.launch({channel:'chrome'});
const url=process.argv[2]||'http://127.0.0.1:8386/';
const prefix=url.includes('/playground/dustgame/')?'playground:':'';
async function check(width,language,mode){
 const p=await browser.newPage({viewport:{width,height:800},hasTouch:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(8000);
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.goto(url);await p.click('#beginPlaying');await p.waitForTimeout(650);
 const s=createState(),full=mode==='store',locked=mode==='locked';
 const first=mode==='first',id=first?'rug':'plant';
 s.dusts[0].id=locked?'soot':first?'crumb':'sprout';
 if(first)s.dusts[0].readStories=[0];
 s.dusts[0].xp=6;
 s.adventureCount=2;
 s.collectionBook.discovered=[...new Set(['crumb',s.dusts[0].id])];
 syncCollection(s);
 if(full){s.ownedFurniture=['rug','lamp'];s.decorations=['rug','lamp'];s.furnitureLevels={rug:1,lamp:1};}
 const key=prefix+'tiny-dust-club-v1';
 await p.evaluate(({s,language,prefix,key})=>{
  localStorage.setItem(key,JSON.stringify(s));
  localStorage.setItem(prefix+'tiny-dust-settings-v1',JSON.stringify({version:1,volume:35,sound:false,visualEffects:false,introSeen:true,motionReduced:true,language}));
 },{s,language,prefix,key});
 await p.reload();await p.waitForSelector('.room-dust');await p.waitForTimeout(500);
 await p.locator('.room-dust').first().tap({force:true});
 await p.click('#dustPopup [data-detail]');
 await p.click('[data-star-favorite]');
 await p.click('.star-preference-body [data-quest-guide]');
 const detail=p.locator('.furniture-quest-detail');
 await detail.waitFor();
 const shot=async stage=>{
  await p.waitForTimeout(350);
  console.log(width,mode,stage,await detail.innerText());
  assert.ok(await detail.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
  if(process.env.CAPTURE_DIR)await p.locator('.modal-card').screenshot({path:process.env.CAPTURE_DIR+'/claim-'+width+'-'+mode+'-'+stage+'.png'});
 };
 await shot('before');
 if(locked){
  assert.equal(await detail.locator('.return-ticket').count(),0);
  await detail.locator('[data-quest-guide=progress]').waitFor();
 }else{
  const button=detail.locator('[data-claim-furniture='+id+']');
  assert.ok(await button.evaluate(e=>e.offsetHeight>=48));
  assert.match(await button.innerText(),full?/보관|store/:/놓기|place/);
  await button.click();
  if(first){
   await p.waitForSelector('.furniture-story-art');
   await p.locator('.quest-receipt').click();
   await p.click('#modal [data-story-back]');
  }
  const stamp=detail.locator('[role=status] .return-stamp');
  await stamp.waitFor();
  assert.match(await stamp.innerText(),/획득 완료|Claimed/);
  assert.equal(await button.count(),0);
  await shot('after');
  await p.reload();await p.waitForSelector('.room-dust');
  const saved=await p.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
  assert.equal(saved.ownedFurniture.filter(item=>item===id).length,1);
  assert.equal(saved.decorations.includes(id),!full);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS',width,language,mode);
 await p.close();
}
try{
 const results=await Promise.allSettled([check(390,'ko','place'),check(320,'en','store'),check(1280,'ko','store'),check(320,'ko','locked'),check(390,'ko','first')]);
 for(const r of results)if(r.status==='rejected'){console.error(r.reason);process.exitCode=1;}
}finally{await browser.close();}
