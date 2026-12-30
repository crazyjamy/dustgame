// Run with an optional preview URL. Use an isolated browser context for every save.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';

import {DUSTS} from '../web/dust-data.mjs';
import {readGalaxyStory} from '../web/galaxy-stories.mjs';
import {claimRoomChapter} from '../web/rooms.mjs';
import {readRoomMemory} from '../web/room-memory.mjs';
import {completeObservation,completeCompanionFarewell} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {THEMES,materialNeeds} from '../web/collection-book.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 await Promise.all([[375,'ko'],[320,'en'],[1280,'en']].map(async ([width,locale])=>{
  for(const scene of ['materials','growth','final']){
  const reduced=width===320;
  const page=await browser.newPage({hasTouch:width<500,viewport:{width,height:740},locale,reducedMotion:reduced?'reduce':'no-preference'});
  page.setDefaultTimeout(12000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });

  const state=createState(Date.now());
  Object.assign(state,{roomLevel:scene==='materials'?3:100,adventureCount:1,fairyOwned:true,gold:100,sparkles:0});
  Object.assign(state.dusts[0],{xp:2,readStories:[0]});
  assert.ok(claimFurnitureQuest(state,'rug').ok);
  if(scene==='materials'){
   for(const group of Object.values(state.materials))for(const id in group)group[id]=0;
   for(const {key,id,need} of materialNeeds(state,'pink'))state.materials[key][id]=need;
  }else{
   state.furnitureLevels.rug=2;
   for(let i=0;i<5;i++)assert.ok(readRoomMemory(state,i).ok);
   for(let n=1;n<=100;n++){
    assert.ok(readGalaxyStory(state,n));
    if(n%10===0)assert.ok(claimRoomChapter(state,n).ok);
   }
   for(const {id} of DUSTS.slice(1)){
    const d={uid:state.nextUid++,id,stored:false,nickname:'',xp:10,readStories:[0,1,2,3,4]};
    state.dusts.push(d);
    assert.ok(completeObservation(state,d.uid,readableRecords(state,d)));
    assert.ok(completeCompanionFarewell(state,d.uid,readableRecords(state,d)));
   }
   state.collectionBook.claimed=THEMES.map(t=>t.id);
   if(scene==='final')Object.assign(state.dusts[0],{xp:10,readStories:[0,1,2,3,4]});
  }
  await page.addInitScript(([key,prefs,s])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   if(!localStorage.getItem('tiny-dust-club-v1'))localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  },[PREFS_KEY,{...defaultPreferences(),language:locale},state]);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  const click=s=>page.locator(s).first()[width<500?'tap':'click']();
  const enter=async()=>{
   if(await page.locator('#beginPlaying').isVisible())await click('#beginPlaying');
   await click('#roomQuestGuide');
  };
  const lead=async action=>{
   const card=page.locator('#goalPanel .nari-current-goal').first();
   await card.waitFor();
   assert.equal(await card.getAttribute('data-goal'),action,await card.innerText());
   await page.waitForTimeout(480);
   const text=await card.innerText();
   if(locale==='en')assert.doesNotMatch(text,/[가-힣]/);
   assert.ok(await card.evaluate(el=>el.scrollWidth<=el.clientWidth));
   console.log(width,action,text.replaceAll('\n',' '));
   if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,action+width+'.png')});
   return card;
  };
  await enter();
  if(scene==='materials'){
   await lead('discover');
   await click('[data-goal=discover] [data-detail=pink]');
   await page.locator('.star-profile-body').waitFor();
   assert.deepEqual((await read()).materials,state.materials);
  }else if(scene==='growth'){
   const card=await lead('growth-detail');
   assert.match(await card.innerText(),/49\/50/);
   await click('[data-goal=growth-detail] [data-detail-uid="1"]');
   await page.locator('.pet-portrait').waitFor();
  }else{
   await lead('farewell');
   await click('[data-goal=farewell] button');
   await click('[data-final-observation="1"]');
   await click('[data-final-confirm="1"]');
   await page.waitForFunction(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')).finalObservations.crumb);
   await page.reload();
   await enter();
   await lead('galaxy-complete');
   assert.equal(await page.locator('[data-goal=room],[data-goal=farewell],[data-goal=discover]').count(),0);
   await click('[data-goal=galaxy-complete] button');
   await page.locator('#album-category-galaxy').waitFor();
   assert.equal(Object.keys((await read()).finalObservations).length,DUSTS.length);
   await click('#settings');
   await click('[data-open-rooms]');
   assert.equal(await page.locator('.galaxy-milestones').count(),0);
   await click('.galaxy-archive > summary');
   await page.selectOption('#galaxyMapRange','11');
   const episode='.map-records [data-room-story="20"]';
   await click(episode);
   await click('[data-story-back]');
   await page.locator(episode).waitFor();
   assert.equal(await page.inputValue('#galaxyMapRange'),'11');
   assert.equal(await page.locator('.map-records progress').getAttribute('value'),'100');
   assert.equal(await page.locator('.map-records .album-episode').count(),10);
   assert.ok(await page.locator('.map-records').evaluate(e=>e.scrollWidth<=e.clientWidth));
   if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,'range'+width+'.png')});
   for(const [start,direction,target,range] of [[20,'next',21,'21'],[21,'previous',20,'11']]){
    await click('.map-records [data-room-story="'+start+'"]');
    await click('.reader-'+direction);
    await page.locator('.reader-count').filter({hasText:target+' / 100'}).waitFor();
    await click('[data-reader-list]');
    await page.locator('.galaxy-archive[open] .map-records [data-room-story="'+target+'"]:focus').waitFor();
    assert.equal(await page.inputValue('#galaxyMapRange'),range);
   }
  }
  assert.deepEqual(errors,[]);
  await page.close();
  }
 }));
}finally{await browser.close()}
