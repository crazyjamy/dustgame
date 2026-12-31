// Only isolated browser saves. Trigger actual recipe births from the room.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {createState} from '../web/dust-engine.mjs';
import {defaultPreferences,PREFS_KEY} from '../web/player-settings.mjs';
const url=process.argv[2]||'http://127.0.0.1:8196/';
const prefix=url.includes('/playground/dustgame')?'playground:':'',key=prefix+'tiny-dust-club-v1';
const browser=await chromium.launch({channel:'chrome'});
async function check(width,lang,mode){
 const pair=mode==='pair'||mode==='many',repeat=pair||mode==='duplicate'||mode==='storedRepeat';
 const deep=mode==='deep',species=deep?'dandelion':'pink';
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},hasTouch:true,locale:lang,reducedMotion:mode==='quiet'?'reduce':'no-preference'});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(9000);
 const s=createState(),shot=async label=>{if(process.env.SHOTS)await p.screenshot({path:join(process.env.SHOTS,mode+width+'-'+label+'.png')})};
 if(mode==='short')s.materials.essence.spark=0;
 if(mode==='stored'||mode==='random'){
  s.collectionBook.target='soot';
  s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;
 }
 if(pair||mode==='storedRepeat'){
  s.dusts[0].xp=2;s.dusts[0].readStories=[0];
  if(mode!=='pair'){
   if(mode==='many')s.roomLevel=2;
   s.dusts.push({...s.dusts[0],uid:2});s.nextUid=3;
  }
 }
 if(mode==='known')s.collectionBook.discovered.push('pink');
 await p.addInitScript(([k,s,pk,prefs])=>{if(!localStorage.getItem(k)){localStorage.setItem(k,JSON.stringify(s));localStorage.setItem(pk,JSON.stringify(prefs))}},[key,s,prefix+PREFS_KEY,{...defaultPreferences(),language:lang}]);
 const read=()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 await p.goto(url);await p.tap('#beginPlaying');await p.waitForTimeout(600);
 if(['goal','short'].includes(mode)){
  await p.tap('.navigation [data-page="collection"]');
  await p.tap('.undiscovered[data-detail="pink"]');
  const goal='[data-collect-target="pink"]';
  await p.waitForSelector(goal);
  assert.match(await p.innerText('#modalTitle'),/No\.03/);
  assert.doesNotMatch(await p.innerText('#modal'),/로제타|Rosetta/);
  assert.equal(await p.locator('.star-materials').count(),0);
  await p.waitForTimeout(350);await shot('clue');
  await p.tap(goal);
  const recipe='.detail-collect-target [data-recipe="pink"]';
  await p.waitForSelector(recipe);
  await p.waitForTimeout(350);await shot('goal');
  assert.equal(await p.locator('.star-materials > div').count(),3);
  assert.equal(await p.locator('.material-short').count(),mode==='short'?1:0);
  assert.equal(await p.evaluate(()=>document.querySelector('.modal-body').scrollWidth<=document.querySelector('.modal-body').clientWidth),true);
  assert.doesNotMatch(await p.innerText('#modal'),/로제타|Rosetta/);
  await p.tap('[data-clear-target="pink"]');await p.waitForSelector(goal);
  assert.equal(await p.locator('.star-materials').count(),0);
  await p.tap(goal);await p.tap(recipe);
  await p.waitForSelector(mode==='short'?'#mixContent':'#glowTrigger.is-calling');
  await p.waitForTimeout(500);await shot('mix');
  assert.equal((await read()).collectionBook.target,'pink');
  assert.deepEqual((await read()).collectionBook.discovered,['crumb']);
  if(mode==='goal'){
   await p.tap('#glowTrigger');
   await p.waitForSelector('.discovery-label');
   assert.match(await p.innerText('.discovery-label'),/No\.03/);
   assert.deepEqual((await read()).collectionBook.discovered,['crumb','pink']);
  }
  assert.deepEqual(errors,[]);console.log(mode,width,'goal OK');await p.close();return;
 }
 const checkLight=async()=>{
  const light=await p.evaluate(()=>{
   const glow=document.querySelector('#glowTrigger');
   return {full:glow.classList.contains('room-full'),aura:getComputedStyle(glow.querySelector('.glow-aura')).display!=='none',
    moving:[...document.querySelectorAll('.glow-aura,.glow-orbit,.glow-glyph,.birth-spark')].some(el=>getComputedStyle(el).animationName!=='none')};
  });
  const stored=['stored','random','storedRepeat'].includes(mode);
  assert.equal(light.full,stored);
  assert.equal(light.aura,!stored);
  if(stored)assert.equal(light.moving,false);
 };
 await checkLight();await shot('idle');
 await p.evaluate(()=>(document.querySelector('.birth-slot')||document.querySelector('#glowTrigger')).click());
 await p.waitForSelector('#mixContent');
 const action=p.locator('#placeMix');
 const geometry=()=>p.evaluate(()=>{
  const box=selector=>document.querySelector(selector).getBoundingClientRect();
  const panel=box('.mix-dialog'),footer=box('.mix-action'),picker=box('.mix-picker'),button=box('#placeMix');
  return {top:panel.top,button:button.top,clear:picker.bottom<=footer.top+1&&box('.mix-result').bottom<button.top&&button.bottom<=innerHeight};
 });
 await p.waitForTimeout(450);
 const start=await geometry();
 assert.ok(start.clear);
 await shot('empty');
 if(mode==='random'){
  await action.tap();await p.waitForSelector('#modal.hidden',{state:'attached'});
  assert.equal((await read()).pending,null);
  await p.tap('#glowTrigger');
  await p.waitForSelector('.sky-visit');
  const after=await read();
  assert.equal(after.dusts.length,3);
  assert.ok(after.dusts.at(-1).stored);
  assert.deepEqual(after.materials,s.materials);
  assert.deepEqual(errors,[]);console.log(mode,width,'OK');await p.close();return;
 }
 for(const pick of repeat?['daily','common','moon']:deep?['dream','common','stardust']:['pop','common','spark']){
  await p.tap('#pick-'+pick);
  assert.deepEqual(await geometry(),start);
 }
 await shot('picked');
 assert.equal(await p.locator('#summon').count(),0);
 await action.tap();await p.waitForSelector('#modal.hidden',{state:'attached'});
 assert.equal((await read()).pending,null);
 assert.equal((await read()).dusts.length,s.dusts.length);
 await checkLight();await shot('ready');
 if(mode==='stored')assert.match(await p.innerText('#glowTrigger'),lang==='ko'?/보관함/:/Storage/);
 await p.tap('#glowTrigger');
 await p.waitForSelector('.sky-visit');const first=!repeat&&mode!=='known';
 assert.equal(await p.locator('.first-discovery').count(),Number(first));
 if(first){
  assert.match(await p.innerText('.discovery-label'),deep?/No\.45/:/No\.03/);
  assert.equal(await p.innerText('.discovery-meter b'),mode==='quiet'?'2 / 50':'1 / 50');
  assert.equal(await p.locator('.discovery-track span').evaluate(el=>el.getAnimations().length>0),mode!=='quiet');
  await p.waitForFunction(()=>document.querySelector('.discovery-meter b')?.textContent==='2 / 50');
  assert.ok(await p.locator('.discovery-intro').isVisible());
 }else{
  const note=await p.innerText('.visit-words');
  assert.match(note,mode==='known'?/다시 만난 별/:new RegExp('같은 종 '+s.nextUid+'마리|'+s.nextUid+' of this kind'));
  assert.doesNotMatch(note,/도감|Collection|첫 발견|First discovery/);
  assert.equal(await p.locator('#visitMerge').count(),Number(pair));
 }
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);

 const position=()=>p.locator('.visit-words').evaluate(el=>{
  const note=el.getBoundingClientRect(),field=el.parentElement.getBoundingClientRect();
  return [note.top-field.top,note.left+note.width/2-field.left-field.width/2,note.height];
 });
 const anchor=await position();
 const actions=()=>p.locator('.visit-words button').evaluateAll(nodes=>nodes.map(el=>el.getBoundingClientRect().toJSON()));
 const beforeActions=await actions();
 assert.ok(Math.abs(anchor[1])<1&&anchor[0]>=0&&anchor[0]<=24,JSON.stringify(anchor));
 assert.ok(await p.locator('.visit-newborn').evaluate(el=>{
  const star=el.getBoundingClientRect(),note=document.querySelector('.visit-words').getBoundingClientRect();
  return star.top+star.height/2>note.bottom||star.right<note.left||star.left>note.right;
 }));
 await shot('reveal');
 console.log(mode,width,(await p.innerText('.visit-words')).replaceAll('\n',' '),(await read()).collectionBook.discovered);
 await p.waitForSelector('.sky-visit.settled');await shot('end');
 assert.deepEqual(await position(),anchor);
 assert.deepEqual(await actions(),beforeActions);
 const expected=repeat?['crumb']:['crumb',species];
 assert.deepEqual((await read()).collectionBook.discovered,expected);
 if(pair){
  await p.tap('#visitMerge');
  if(mode==='many'){
   await p.waitForSelector('[data-merge-preview]');
   assert.equal(await p.locator('[data-merge-preview]').count(),2);
   await p.tap('[data-merge-preview]');
  }
  await p.waitForSelector('[data-commit-merge]');
  assert.match(await p.innerText('[data-commit-merge]'),/#1/);
  await shot('preview');
  await p.tap('[data-swap-merge]');
  assert.ok((await p.innerText('[data-commit-merge]')).includes('#'+s.nextUid));
  await p.tap('[data-back-merge]');
  await p.locator('[data-merge-preview]').last().tap();
  assert.ok((await p.innerText('[data-commit-merge]')).includes('#'+(s.nextUid-1)));
  await p.tap('[data-back-merge]');await p.tap('[data-dismiss-merge]');
  assert.deepEqual((await read()).dusts.map(d=>d.uid),mode==='many'?[1,2,3]:[1,2]);
 }else if(mode==='stored'||mode==='storedRepeat'){
  await p.tap('#visitStored');
  await p.waitForSelector('.storage-card.just-met [data-detail-uid="3"]');
 }else if(first){
  await p.tap('#visitMeet');await p.waitForSelector('.star-detail');
  if(!deep)assert.match(await p.innerText('.star-detail'),lang==='ko'?/로제타/:/Rosetta/);
  await p.keyboard.press('Escape');
  await p.tap('[data-page="collection"]');
  const fresh=p.locator('.dust-tile.is-fresh');
  await fresh.waitFor();
  await p.waitForTimeout(500);
  assert.equal(await fresh.getAttribute('data-species'),species);
  assert.match(await fresh.locator('.card-num').innerText(),deep?/45/:/03/);
  assert.equal(await fresh.locator('[data-icon="sparkle"]').count(),1);
  assert.equal(await p.locator('.dust-tile').count(),50);
  assert.ok(await fresh.evaluate(el=>el.getBoundingClientRect().bottom<=document.querySelector('.navigation').getBoundingClientRect().top));
  assert.equal(await p.evaluate(()=>scrollY>0),deep);
  await shot('catalog');
  await p.tap('#collection-tab-stories');
  await p.tap('#collection-tab-dust');
  assert.equal(await fresh.count(),0);
  assert.match(await p.innerText('.catalog-progress'),/2.50/);
 }else {
  await p.tap('#visitNext');
  assert.equal(await p.locator('.sky-visit').count(),0);
  await p.keyboard.press('Escape');
  await p.tap('.navigation [data-page="collection"]');
  await p.waitForSelector('.dust-tile');
  assert.equal(await p.locator('.dust-tile.is-fresh').count(),0);
 }
 assert.equal(await p.locator('.sky-visit').count(),0);
 await p.reload();await p.waitForSelector('#beginPlaying, [data-page="collection"]:visible');if(await p.locator('#beginPlaying').isVisible())await p.tap('#beginPlaying');await p.waitForTimeout(500);
 assert.equal(await p.locator('.sky-visit').count(),0);
 assert.deepEqual((await read()).collectionBook.discovered,expected);
 if(pair)assert.equal((await read()).dusts.length,s.nextUid);
 assert.deepEqual(errors,[]);await p.close();
}
try{await Promise.all([[390,'ko','first'],[320,'en','first'],[320,'ko','quiet'],[390,'en','stored'],[1280,'ko','known'],[430,'en','duplicate'],[320,'en','deep'],[390,'ko','deep'],[390,'ko','goal'],[320,'en','short'],[320,'en','stored'],[474,'ko','stored'],[390,'ko','random'],[1280,'en','first'],[390,'ko','pair'],[320,'en','pair'],[390,'ko','many'],[320,'en','storedRepeat']].map(args=>check(...args)))}finally{await browser.close()}
