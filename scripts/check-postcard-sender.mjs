// T-18: the received card, the album and the star's own record name the sender.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {normalizeScene,sceneState} from '../web/dev-scenes.mjs';
const url=process.argv[2]||'http://127.0.0.1:8379/';
const browser=await chromium.launch({channel:'chrome'});
const LONG='가장먼저마중나온친구별이';
async function check(width,language,nickname){
 const errors=[],p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true});
 p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(650);
 const s=sceneState(normalizeScene({mode:'newCard',star:'crumb',rank:1}));
 s.dusts[0].nickname=nickname;s.adventureCount=1;
 await p.evaluate(({s,language})=>{
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({version:1,volume:35,sound:false,visualEffects:true,introSeen:true,motionReduced:false,language}));
 },{s,language});
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(900);
 const species=language==='en'?'Sola':'솔라';
 const want=language==='en'?'From '+(nickname?nickname+' the '+species:species+' #1'):species+(nickname?' ‘'+nickname+'’':' #1')+' 보냄';
 const card=async id=>{
  await p.waitForSelector('#modal .journal-postcard');await p.waitForTimeout(500);
  const m=await p.evaluate(()=>{const c=document.querySelector('#modal .journal-postcard'),t=c.querySelector('.postcard-signature>span:last-child'),r=t.getBoundingClientRect(),b=c.getBoundingClientRect(),d=c.querySelector('footer>small').getBoundingClientRect(),q=getComputedStyle(t);
   return {text:t.textContent,inside:r.left>=b.left&&r.right<=b.right&&d.right<=b.right,overlap:!(d.top>=r.bottom-1||d.left>=r.right-1),size:q.fontSize,weight:q.fontWeight,height:r.height,page:document.documentElement.scrollWidth<=innerWidth};});
  if(process.env.CAPTURE_DIR)await p.screenshot({path:`${process.env.CAPTURE_DIR}/${language}${width}-${id}.png`});
  console.log(width,language,id,JSON.stringify(m));
  assert.equal(m.text,want);assert.ok(m.inside&&!m.overlap&&m.page);
 };
 await p.evaluate(()=>{const b=document.createElement('button');b.id='checkCollect';b.dataset.tripCollect='';document.querySelector('#main').append(b);b.click();});
 await card('new');
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).life.postcards[0]);
 assert.deepEqual((await saved()).sender,{uid:1,nickname});
 // Rename the star outside the card: the album keeps the name from that day.
 await p.evaluate(()=>{const k='tiny-dust-club-v1',s=JSON.parse(localStorage.getItem(k));s.dusts[0].nickname='새이름';localStorage.setItem(k,JSON.stringify(s));});
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(900);
 await p.evaluate(()=>{const b=document.createElement('button');b.dataset.postcards='';document.querySelector('#main').append(b);b.click();});
 await p.locator('[data-postcard]').first().click();
 await card('album');
 // The star's own record says that this very star sent it.
 await p.evaluate(()=>{const b=document.createElement('button');b.dataset.sharedEntry='1|postcard:bookshelf';document.querySelector('#modal .modal-card').append(b);b.click();});
 await p.waitForSelector('#modal .shared-reader-label');
 assert.equal(await p.innerText('#modal .shared-reader-label'),language==='en'?'This star sent this postcard.':'이 별이 보낸 엽서예요.');
 await card('record');
 assert.deepEqual(errors,[]);await p.close();console.log(width,language,'OK');
}
const runs=[[320,'ko',LONG],[320,'en',LONG],[390,'ko',''],[390,'en','밤이'],[1280,'ko','밤이']];
const done=await Promise.allSettled(runs.map(r=>check(...r)));
await browser.close();
for(const d of done)if(d.status==='rejected'){console.error(d.reason);process.exitCode=1;}
