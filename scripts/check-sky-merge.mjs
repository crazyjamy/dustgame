import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:8379/';
const browser=await chromium.launch({channel:'chrome'});
async function check(width){
 const reduced=width===430,errors=[];
 const p=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,reducedMotion:reduced?'reduce':'no-preference'});
 p.setDefaultTimeout(24000);
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.click('#beginPlaying');await p.waitForTimeout(650);
 const snap=async id=>{if(process.env.CAPTURE_DIR)await p.screenshot({path:process.env.CAPTURE_DIR+'/'+width+'-'+id+'.png'})};
 const fromStorage=process.argv.includes("--stored");
 const s=sceneState(normalizeScene({mode:'merge',star:'crumb',rank:3}));
 s.roomPositions.dust={1:{x:30,y:32},2:{x:70,y:48}};
 // T-12: one star knows its first visitor, the other was born before that record.
 s.nextUid=Math.max(s.nextUid,9);s.dusts[0].greeting='hop';s.dusts[1].greeting='sway';
 delete s.dusts[0].metBy;s.dusts[1].metBy={uid:7,id:'soot',nickname:'가장먼저마중나온친구별이'};
 if(fromStorage)s.dusts[1].stored=true;
 await p.evaluate(({s,width})=>{
  localStorage.setItem('tiny-dust-club-v1',JSON.stringify(s));
  localStorage.setItem('tiny-dust-settings-v1',JSON.stringify({...JSON.parse(localStorage.getItem('tiny-dust-settings-v1')),version:1,volume:35,visualEffects:true,introSeen:true,motionReduced:false,sound:false,language:width===1280?'en':'ko'}));
 },{s,width});
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(900);
 const save=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
 try{
 await p.tap('.room-dust[data-dust="1"]');
 await p.tap('[data-open-merge="1"]');
 const close=p.locator('.merge-heading [data-dismiss-merge]');
 assert.equal(await close.getAttribute('aria-label'),width===1280?'Close':'닫기');
 assert.equal(await close.locator('[data-icon="close"]').count(),1);
 const rect=await close.boundingBox();
 assert.ok(rect.width>=44&&rect.height>=44);
 await close.tap();
 assert.equal(await p.locator('#skyMerge').count(),0);
 await p.tap('.room-dust[data-dust="1"]');
 await p.tap('[data-open-merge="1"]');
 await snap('list');
 if(fromStorage)assert.match(await p.innerText('[data-merge-preview]'),/보관함|Storage/);
 await p.tap('[data-merge-preview]');
 await p.tap('[data-swap-merge]');
 await p.tap('[data-back-merge]');
 assert.equal((await save()).dusts.length,2);
 await p.tap('[data-merge-preview]');
 await p.tap('[data-swap-merge]');
 await p.waitForTimeout(550);
 const lines=await p.locator('.merge-memory li').allInnerTexts();
 assert.match(lines[0],width===1280?/^Keep #2 Sway greeting · First greeted by /:/^남을 별 #2 ‘살랑’ 인사 · 처음 반겨 준 별 .+‘가장먼저마중나온친구별이’$/);
 assert.match(lines[1],width===1280?/^Join #1 Hop greeting$/:/^합쳐질 별 #1 ‘폴짝’ 인사$/);
 const greets=await p.evaluate(()=>[...document.querySelectorAll('.merge-actor>.dust-art')].flatMap(e=>e.getAnimations()).filter(a=>a.id==='greeting').length);
 assert.equal(greets,reduced?0:2);
 const fit=await p.evaluate(()=>{const tray=document.querySelector('.merge-tray'),b=document.querySelector('[data-commit-merge]').getBoundingClientRect(),names=[...document.querySelectorAll('.merge-actor')].map(e=>e.getBoundingClientRect());return {scroll:tray.scrollHeight-tray.clientHeight,bottom:innerHeight-b.bottom,height:b.height,gap:tray.getBoundingClientRect().top-Math.max(...names.map(r=>r.bottom)),tray:tray.clientHeight};});
 console.log(width,JSON.stringify(fit));
 await snap('pair');
 assert.ok(fit.bottom>=0&&fit.height>=44,'합치기 버튼이 화면 안에 있어야 한다');
 if(width===1280)assert.match(await p.innerText('#skyMerge'),/Merge into #2/);
 if(width===390){
  await p.evaluate(()=>{
   const write=Storage.prototype.setItem;
   Storage.prototype.setItem=function(key,value){
    if(key==='tiny-dust-club-v1'&&JSON.parse(value).dusts.length===1){
     Storage.prototype.setItem=write;throw new Error('test failed write');
    }
    return write.call(this,key,value);
   };
  });
  await p.tap('[data-commit-merge]');
  await p.waitForSelector('#skyMerge',{state:'detached'});
  assert.equal((await save()).dusts.length,2);
  await p.tap('.room-dust[data-dust="1"]');
  await p.tap('[data-open-merge="1"]');
  await p.tap('[data-merge-preview]');
  await p.tap('[data-swap-merge]');
 }
 await p.tap('[data-commit-merge]');
 if(!reduced){
  await p.waitForTimeout(1250);await snap('meet');
  assert.equal(await p.locator('.merge-grown').count(),1);
 }
 await p.waitForSelector('#skyMerge [data-chapter]');
 await snap('result');
 assert.equal(await p.locator('#modal:visible').count(),0);
 const after=await save();
 if(fromStorage){
  assert.equal(after.dusts[0].stored,false);
  assert.deepEqual(after.roomPositions.dust[2],{x:30,y:32});
 }
 assert.deepEqual(after.dusts.map(d=>[d.uid,d.xp,d.readStories]),[[2,6,[0,1]]]);
 await p.tap('[data-chapter]');
 await p.waitForSelector('#modal:visible');
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(650);
 const restored=await save();
 assert.deepEqual(restored.dusts.map(d=>[d.uid,d.xp]),[[2,6]]);
 assert.deepEqual([restored.gold,restored.sparkles],[after.gold,after.sparkles]);
 if(width===390){
  await p.goto(url+'?dev=1',{waitUntil:'domcontentloaded'});
  await p.selectOption('#devSceneType','merge');
  await p.selectOption('#devSceneStar','crumb');
  await p.selectOption('#devSceneRank','1');
  await p.tap('#devSceneForm button[type=submit]');
  await p.waitForTimeout(700);await snap('dev');
  assert.equal(await p.locator('[data-swap-merge]').count(),0);
  await p.tap('[data-commit-merge]');
  await p.waitForSelector('#skyMerge [data-chapter="1:0"]');
  await p.tap('[data-dismiss-merge]');
  await p.tap('#devHomeTools [data-dev-scenes]');await p.waitForTimeout(450);
  await p.locator('#practiceMode').evaluate(el=>el.click());
  await p.waitForFunction(()=>!sessionStorage.getItem('dustgame-practice-mode'));
  assert.deepEqual((await save()).dusts,restored.dusts);
 }
 assert.deepEqual(errors,[]);
 console.log(width,'OK');
 }catch(e){await snap('fail');console.error(errors,await p.locator('body').innerText().then(s=>s.slice(-400)));throw e}
}
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
try{await Promise.all((process.env.WIDTH?[+process.env.WIDTH]:[320,390,430,1280]).map(check))}finally{await browser.close()}
