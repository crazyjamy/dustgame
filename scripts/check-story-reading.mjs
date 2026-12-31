// Read through a star’s profile and revisit the same observation from the album.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {addAfterword} from '../web/story-aftermath.mjs';
import {keepPostcard} from '../web/dust-life.mjs';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
import {STORIES} from '../web/dust-data.mjs';
const root=resolve('web'),browser=await chromium.launch({channel:'chrome'});
try{
 await Promise.all([[390,'ko'],[320,'en'],[320,'ko'],[1280,'en']].map(async ([width,locale])=>{
 const page=await browser.newPage({viewport:{width,height:width===320?620:880},hasTouch:true,locale,reducedMotion:'reduce'});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(10000);
 const serve=route=>{
  const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
  if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
  return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
 };
 if(!process.argv[2])await page.route('**/*',serve);
 const s=createState(Date.now());
 Object.assign(s,{roomLevel:3,adventureCount:1,fairyOwned:true,gold:100});
 Object.assign(s.dusts[0],{xp:4,readStories:[0]});
 s.life.memories.push('1');
 addAfterword(s,s.dusts[0],'favorite',Date.now());
 for(const route of ['bookshelf','window','moonpath'])keepPostcard(s,s.dusts[0],route);
 const prefix=process.argv[2]?.includes('/playground/dustgame')?'playground:':'';
 const saveKey=prefix+'tiny-dust-club-v1';
 await page.addInitScript(([key,prefs,s,saveKey])=>{
  localStorage.setItem(key,JSON.stringify(prefs));
  if(!localStorage.getItem(saveKey))localStorage.setItem(saveKey,JSON.stringify(s));
 },[prefix+PREFS_KEY,{...defaultPreferences(),language:locale},s,saveKey]);
 const click=selector=>page.locator(selector).first().click();
 const shot=async name=>{
  await page.waitForTimeout(300);
  assert.ok(await page.locator('.modal-body').evaluate(el=>el.scrollWidth<=el.clientWidth+1));
  if(process.env.SHOTS)await page.screenshot({path:resolve(process.env.SHOTS,name+width+locale+'.png')});
 };
 const checkTypography=async()=>{
  const metrics=await page.locator('#modal p.story-body').evaluate(body=>{
   const style=getComputedStyle(body);
   const gaps=[...body.querySelectorAll('.story-passage + .story-passage')].map(el=>getComputedStyle(el).marginBlockStart);
   return {font:style.fontSize,line:style.lineHeight,gaps};
  });
  assert.equal(metrics.font,'16px');
  assert.equal(metrics.line,'29.6px');
  assert.ok(metrics.gaps.length>0&&metrics.gaps.every(gap=>gap==='14px'),JSON.stringify(metrics));
 };
 const saved=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),saveKey);
 await page.goto(process.argv[2]||'http://design.test/index.html');
 await click('#beginPlaying');
 await page.waitForTimeout(700);
 await page.locator('.room-dust[data-dust="1"]').tap({force:true});
 await click('#dustPopup [data-detail]');
 await page.waitForSelector('.star-library');
 await shot('profile');
 assert.equal(await page.locator('.star-library .profile-new').count(),2);
 assert.equal(await page.locator('.star-library .letter-face small').innerText(),'#003');
 assert.equal(await page.locator('.star-profile-body .star-greeting-group').count(),0);
 await click('#modal [data-shared-story="1"]');
 await page.waitForSelector('[data-shared-entry="1|memory:favorite"]',{state:'attached'});
 assert.equal(await page.locator('#record-heading-growth,.shared-record-section .volume,.growth-timeline,[data-shared-entry*="|growth:"],.shared-book-clue').count(),0);
 assert.deepEqual((await saved()).dusts[0].readStories,[0]);
 await shot('personal');
 assert.equal(await page.locator('[data-shared-entry="1|afterword:favorite"]').count(),1);
 assert.equal(await page.locator('.shared-detail-return,.mini-postcard').count(),0);
 assert.equal(await page.locator('.star-greeting-group').count(),1);
 await click('[data-story-back]');
 await click('[data-star-letters]');
 const cards=page.locator('#modal .mini-postcard');
 assert.equal(await cards.count(),3);
 await cards.first().scrollIntoViewIfNeeded();await shot('profileCards');
 assert.deepEqual(await cards.locator('small').allTextContents(),['#001','#002','#003']);
 for(let i=0;i<3;i++){
  await cards.nth(i).click();await page.waitForSelector('.journal-postcard');
  assert.ok((await page.locator('.journal-postcard').innerText()).includes('#00'+(i+1)));
  await click('[data-reader-list]');
 }
 assert.equal(await cards.locator('.unread-dot').count(),0);
 await click('[data-story-back]');
 assert.equal(await page.locator('[data-star-letters] .profile-new').count(),0);
 assert.ok((await saved()).life.postcards.every(p=>!p.unread));
 const row='#modal [data-shared-entry="1|growth:1"]';
 await page.waitForSelector(row);
 await shot('list');
 await click(row);
 const note=page.locator('#modal .observation-note');
 await note.waitFor();
 await checkTypography();
 await shot('story');
 const observation=await note.innerText();
 assert.match(observation,/NASA/);
 const source=STORIES[s.dusts[0].id][1].source[1];
 assert.equal(await note.locator('a').getAttribute('href'),source);
 assert.equal(await page.locator('.shared-reader-label').count(),0);
 await page.locator('.modal-body').evaluate(el=>el.scrollTop=el.scrollHeight);
 await shot('note');
 assert.deepEqual((await saved()).dusts[0].readStories,[0,1]);
 const listButton=page.locator('[data-reader-list]');
 assert.equal(await listButton.locator('[data-icon=journal]').count(),1);
 assert.match(await listButton.getAttribute('aria-label'),/이야기 목록|Story list/);
 assert.ok(await listButton.evaluate(el=>el.scrollWidth<=el.clientWidth&&el.clientHeight>=42));
 await click('[data-reader-list]');
 await page.waitForSelector('#bookList [data-book-page="1"]');
 assert.equal(await page.locator('#bookList .growth-step').count(),5);
 await click('#bookList [data-book-page="0"]');
 await click('.reader-next');
 assert.deepEqual((await saved()).dusts[0].readStories,[0,1]);
 await click('[data-story-back]');
 await page.waitForSelector('.profile-book');
 assert.equal(await page.locator('.profile-book .profile-new').count(),0);
 await click('#modal .close');
 await click('nav [data-page="collection"]');
 await click('#collection-tab-stories');
 await click('#volume-star-crumb');
 await note.waitFor();
 const reader=await page.locator('.story-reader-page').elementHandle();
 assert.equal(await page.locator('#modal :is(.next-story-hint,.journey-afterword,[data-quest-guide])').count(),0);
 await click('[data-reader-list]');
 await page.waitForSelector('.book-contents');
 assert.equal(await page.locator('.book-contents [data-shared-story]').count(),0);
 assert.ok((await saved()).life.memories.includes('1'));
 await click('.book-pages [data-book-page="1"]');
 assert.ok(await reader.evaluate(el=>el.isConnected));
 await note.waitFor();
 await checkTypography();
 await page.locator('.modal-body').evaluate(el=>el.scrollTop=el.scrollHeight);
 await shot('album');
 const bottom=(await note.boundingBox());
 const controls=await page.locator('[data-reader-controls]').boundingBox();
 assert.ok(bottom.y+bottom.height<=controls.y-8);
 assert.equal(await note.innerText(),observation);
 assert.equal(await note.locator('a').getAttribute('href'),source);
 await click('.reader-previous');
 await page.waitForSelector('.reader-previous:disabled');
 assert.equal(await note.count(),1);
 assert.deepEqual((await saved()).dusts[0].readStories,[0,1]);
 await click('#modal .close');await page.waitForSelector('#modal.hidden',{state:'attached'});
 const fresh=createState();Object.assign(fresh,{roomLevel:3,adventureCount:1,fairyOwned:true});fresh.dusts[0].id='sugar';
 const partial=width===390||width===1280;
 const two=width===320&&locale==='ko';
 if(two){
  keepPostcard(fresh,fresh.dusts[0],'bookshelf');
  keepPostcard(fresh,fresh.dusts[0],'window');
 }
 if(partial){
  keepPostcard(fresh,fresh.dusts[0],'bookshelf');
  fresh.dusts.push({uid:2,id:'crumb',xp:0,stored:true,readStories:[]});
  fresh.nextUid=3;fresh.life.pairs.push('1:2');
 }
 const blank=await browser.newPage({viewport:page.viewportSize(),hasTouch:true,locale,reducedMotion:'reduce'});
 if(!process.argv[2])await blank.route('**/*',serve);
 blank.setDefaultTimeout(10000);
 blank.on('pageerror',e=>errors.push(e.message));
 await blank.addInitScript(([k,value,pref,settings])=>{
  if(!localStorage.getItem(k))localStorage.setItem(k,JSON.stringify(value));localStorage.setItem(pref,JSON.stringify(settings));
 },[saveKey,fresh,prefix+PREFS_KEY,{...defaultPreferences(),language:locale}]);
 await blank.goto(page.url());await blank.click('#beginPlaying');
 await blank.waitForTimeout(700);
 await blank.locator('.room-dust[data-dust="1"]').tap({force:true});
 await blank.click('#dustPopup [data-detail]');
 await blank.waitForSelector('[data-star-book-hint]');
 if(process.env.SHOTS)await blank.screenshot({path:resolve(process.env.SHOTS,'first'+width+locale+'.png')});
 assert.equal(await blank.locator('.letter-stack').getAttribute('data-letters'),partial?'1':two?'2':'0');
 if(two)assert.equal(await blank.locator('.letter-face small').innerText(),'#110');
 await blank.click('[data-star-book-hint]');await blank.waitForSelector('.book-hint');await blank.click('[data-story-back]');
 await blank.click('[data-star-letters]');
 await blank.waitForSelector('#modal .postcard-book');
 assert.equal(await blank.locator('#modal .mini-postcard.is-missing').count(),partial?2:two?1:3);
 if(partial)assert.equal(await blank.locator('button.mini-postcard small').innerText(),'#109');
 await blank.click('[data-story-back]');
 await blank.click('#modal [data-shared-story="1"]');
 await blank.waitForSelector('.shared-story-dialog .shared-book-profile');
 assert.equal(await blank.locator('.growth-step,.mini-postcard.is-missing,.first-meeting,#record-heading-growth,#record-heading-place').count(),0);
 assert.equal(await blank.locator('.mini-postcard').count(),0);
 assert.equal(await blank.locator('.shared-record-section').count(),partial?1:0);

 assert.ok(await blank.locator('.shared-book-profile p').innerText());
 if(process.env.SHOTS)await blank.screenshot({path:resolve(process.env.SHOTS,'zero'+width+locale+'.png')});
 if(partial){
  await blank.click('#modal .close');
  await blank.click('nav [data-page="collection"]');
  await blank.click('#collection-tab-postcards');
  const tile=blank.locator('[data-postcard="sugar:bookshelf"]');
  assert.equal(await tile.locator('.unread-dot').count(),1);
  await tile.click();await blank.waitForSelector('.journal-postcard');
  assert.equal(await tile.locator('.unread-dot').count(),0);
  await blank.reload();await blank.waitForSelector('.room-dust');
  assert.ok(await blank.evaluate(k=>JSON.parse(localStorage.getItem(k)).life.postcards.every(p=>!p.unread),saveKey));
 }
 await blank.close();
 assert.deepEqual(errors,[]);
 console.log('PASS',width,locale);
 await page.close();
 }));
}finally{await browser.close()}
