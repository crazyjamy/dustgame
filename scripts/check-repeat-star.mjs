// Nari's clue for meeting a star again. Run after build:web, with an optional preview URL.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
const root=resolve('web/dist'),shots=process.env.SHOTS;
const browser=await chromium.launch({channel:'chrome'});
async function check([width,locale,full=false]){
 const context=await browser.newContext({viewport:{width,height:844},locale,reducedMotion:'reduce'});
 const page=await context.newPage(),errors=[];
 page.setDefaultTimeout(12000);
 page.on('pageerror',e=>errors.push(e.message));
 if(!process.argv[2])await page.route('**/*',route=>{
  const u=new URL(route.request().url()),file=resolve(root,'.'+(u.pathname==='/'?'/index.html':u.pathname));
  if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
  return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
 });
 const s=createState(Date.now());
 Object.assign(s,{roomLevel:full?1:5,adventureCount:1,fairyOwned:true});
 Object.assign(s.dusts[0],{xp:2,readStories:[0]});
 assert.ok(claimFurnitureQuest(s,'rug').ok);
 s.dusts.push({...structuredClone(s.dusts[0]),uid:s.nextUid++,id:'soot',xp:0,readStories:[]});
 s.selectedUid=2;
 for(const kind of Object.values(s.materials))for(const id in kind)kind[id]=9;
 await page.addInitScript(([key,prefs,s])=>{
  localStorage.setItem(key,JSON.stringify(prefs));
  if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
 },[PREFS_KEY,{...defaultPreferences(),language:locale,introSeen:true},s]);
 const click=selector=>page.locator(selector).first().click();
 const fits=async()=>assert.equal(await page.evaluate(()=>[...document.querySelectorAll('#modal *')].some(e=>e.getBoundingClientRect().right>innerWidth+1)),false);
 const shot=name=>shots&&page.screenshot({path:`${shots}/repeat-${locale}-${width}-${name}.png`});
 await page.goto(process.argv[2]||'http://design.test/');
 await page.waitForTimeout(800);
 if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
 await click('#roomQuestGuide');
 // Nari's own card, reached with the existing "Another task" button.
 const card=page.locator('.nari-current-goal'),find=async selector=>{
  let steps=0;
  while(steps<9&&!await card.locator(selector).count()){await click('[data-nari-next]');steps++;}
  assert.equal(await card.locator(selector).count(),1,selector);
  return steps;
 };
 const steps=await find(full?'[data-open-storage]':'[data-repeat-star]');
 assert.match(await card.innerText(),locale==='ko'?/움브라를 한 번 더 만나기/:/Meet Umbra again/);
 await fits();await page.waitForTimeout(300);await shot(full?'full':'today');
 if(full){
  assert.match(await card.innerText(),locale==='ko'?/다른 별을 보관해 자리를 만들어요/:/Store another star to make room/);
  await click('.nari-current-goal [data-open-storage]');
  await page.locator('#storagePanel').waitFor();
  assert.deepEqual(errors,[]);
  console.log('OK',width,locale,'full galaxy, steps',steps);
  return context.close();
 }
 await click('.nari-current-goal [data-repeat-star]');
 await page.locator('.star-growth-dialog [data-recipe=soot]').waitFor();
 await click('#modal [data-story-back]');
 await card.waitFor();
 for(let i=0;i<8&&!await page.locator('#modal [data-quest-guide=collection]').count();i++)await click('[data-nari-next]');
 await click('#modal [data-quest-guide=collection]');
 const clue=page.locator('[data-repeat-star]');
 await clue.waitFor();
 assert.equal(await clue.count(),1);
 assert.match(await clue.innerText(),locale==='ko'?/움브라를 한 번 더 만나기\s+같은 별이 찾아오면 다음 이야기가 열려요\./:/Meet Umbra again\s+When a matching star joins, the next story opens\./);
 assert.ok((await clue.boundingBox()).height>=44);
 const gap=await page.evaluate(()=>document.querySelector('[data-repeat-star]').closest('.record-list-group').getBoundingClientRect().top-document.querySelector('#missionCollection').getBoundingClientRect().bottom);
 assert.ok(gap>=12,'gap '+gap);
 await clue.scrollIntoViewIfNeeded();await fits();await page.waitForTimeout(300);await shot('clue');
 await clue.click();
 await page.locator('.star-growth-dialog [data-recipe=soot]').waitFor();await fits();await page.waitForTimeout(300);await shot('growth');
 // Back returns to the clue, not to the room.
 await click('#modal [data-story-back]');
 await clue.waitFor();
 await clue.click();
 await click('.star-growth-dialog [data-recipe=soot]');
 await page.waitForTimeout(400);await shot('mix');
 const before=await page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
 assert.equal(before.dusts.length,2);
 assert.deepEqual(errors,[]);
 console.log('OK',width,locale,'steps',steps);
 await context.close();
}
try{await Promise.all([[390,'ko'],[320,'en'],[320,'ko'],[1280,'en'],[390,'ko',true],[320,'en',true]].map(check));}finally{await browser.close()}
