// Inspect native form semantics and status icons with disposable local saves.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {startDesk} from '../web/desk-exploration.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
const url=process.argv[2]||'http://127.0.0.1:8965/';
const browser=await chromium.launch({channel:'chrome'});
async function run(width,locale){
 const p=await browser.newPage({viewport:{width,height:780},locale,hasTouch:width<900,reducedMotion:'reduce'});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.setDefaultTimeout(7000);
 const saveKey='tiny-dust-club-v1';
 await p.goto(url);
 await p.click('#beginPlaying');
 await p.waitForTimeout(650);
 const load=async s=>{
  await p.evaluate(([k,prefs,key,state])=>{
   localStorage.setItem(k,JSON.stringify(prefs));
   localStorage.setItem(key,JSON.stringify(state));
  },[PREFS_KEY,{...defaultPreferences(),language:locale,introSeen:true},saveKey,s]);
  await p.reload();await p.waitForTimeout(600);
  if(await p.locator('#beginPlaying').isVisible()){await p.click('#beginPlaying');await p.waitForTimeout(500);}
 };
 const snap=async name=>{if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+width+locale+'.png'})};
 const state=createState(Date.now());
 state.roomLevel=10;
 Object.assign(state.dusts[0],{xp:2,readStories:[0]});
 assert.ok(claimFurnitureQuest(state,'rug').ok);
 await load(state);
 await p.click('#settings');await p.click('#gameGuide');await p.click('#guide');await p.waitForSelector('.guide-list');
 const titles=p.locator('.guide-list p > b');
 assert.equal(await titles.locator('.ui-icon').count(),12);
 if(locale==='en')assert.doesNotMatch((await titles.allInnerTexts()).join(''),/[가-힣]/);
 await snap('guide');
 await p.click('#modal .close');
 await p.click('.navigation [data-page=storage]');await p.click('#storage-tab-furniture');
 await p.click('#storagePanel [data-quest-guide=furniture]');
 const done=p.locator('#furniture-mission-rug [data-icon=check]');
 await done.waitFor({state:'attached'});
 assert.equal(await done.count(),1);
 console.log('PASS',width,locale,'guide and mission');
 const migrated=await p.evaluate(key=>JSON.parse(localStorage.getItem(key)),saveKey);
 assert.ok(startDesk(migrated,1).ok);
 migrated.deskRun.pushed=true;
 await load(migrated);
 await p.click('#adventureDoor');await p.click('[data-desk-resume]');
 await p.waitForSelector('#deskGoalPush [data-icon=check]');
 assert.equal(await p.locator('#deskGoalSecret [data-icon=incomplete]').count(),1);
 await snap('desk');
 assert.deepEqual(errors,[]);
 console.log('PASS',width,locale,'survey');
 await p.close();
}
try{await Promise.all([run(375,'ko'),run(1280,'en')])}finally{await browser.close()}
