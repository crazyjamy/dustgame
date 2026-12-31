// T-23 특수 상황: 첫 방문, 자리 부족, 모두 발견, 모두 성장, 탄생 중, 모아 할인, 뒤로가기에서도 할 일이 막히지 않는지 눌러 본다.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {createState,restore} from '../web/dust-engine.mjs';
import {ROOMS} from '../web/rooms.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {completeObservation,completeCompanionFarewell,completedSpecies} from '../web/star-lifecycle.mjs';
import {readableRecords} from '../web/star-records.mjs';
import {storageCapacity} from '../web/rooms.mjs';
import {ROOM_CHAPTERS} from '../web/rooms.mjs';
const url=process.argv[2]||'http://127.0.0.1:8368/',KEY='tiny-dust-club-v1',SET='tiny-dust-settings-v1';
const base=(edit=()=>{})=>{const now=Date.now(),s=createState(now);s.adventureCount=1;s.ownedFurniture=['rug'];const add=(id,extra={})=>s.dusts.push({uid:s.nextUid++,id,stored:false,nickname:'',xp:0,readStories:[],...extra});edit(s,add);const out=restore(JSON.stringify(s),now);return out;};
const discoverAll=s=>{s.collectionBook.discovered=DUSTS.map(d=>d.id);};
// 첫 이야기와 은하계 성장을 모두 마친 뒤. 나리는 직접 고른 목표를 안내한다.
const later=(edit=()=>{},room=ROOMS.length)=>base((s,add)=>{s.dusts[0].xp=2;s.dusts[0].readStories=[0];s.roomLevel=room;s.fairyOwned=true;s.roomGrowth.read=ROOM_CHAPTERS.map(c=>c.level);s.roomGrowth.claimed=[...s.roomGrowth.read];edit(s,add);});
const allDone=()=>base(s=>{s.adventureCount=1;s.dusts.length=0;for(const d of DUSTS){const star={uid:s.nextUid++,id:d.id,stored:false,nickname:'',xp:10,readStories:[0,1,2,3,4]};s.dusts.push(star);assert.ok(completeObservation(s,star.uid,readableRecords(s,star),Date.now()),d.id);assert.ok(completeCompanionFarewell(s,star.uid,readableRecords(s,star),Date.now()),d.id);}assert.ok(DUSTS.every(d=>completedSpecies(s,d.id)));});
const states={
 allDone:allDone(),
 laterFound:later(s=>{discoverAll(s);s.collectionBook.target='soot';}),
 laterFull:later((s,add)=>{while(s.dusts.length<ROOMS.at(-1).capacity)add('pink');s.collectionBook.target='soot';}),
 laterMax:later((s,add)=>{while(s.dusts.length<ROOMS.at(-1).capacity)add('pink');for(let i=0;i<storageCapacity(s);i++)add('puff',{stored:true});}),
 full:base((s,add)=>{while(s.dusts.length<ROOMS[0].capacity)add('pink');s.collectionBook.target='soot';}),
 packed:base((s,add)=>{while(s.dusts.length<ROOMS[0].capacity)add('pink');for(let i=0;i<storageCapacity(s);i++)add('puff',{stored:true});s.collectionBook.target='soot';}),
 found:base(s=>{discoverAll(s);s.collectionBook.target='crumb';}),
 foundFree:base(discoverAll),
 moa:base(s=>{s.fairyOwned=true;s.sparkles=100;s.materials.rarity.rare=0;s.materials.essence.leaf=0;s.collectionBook.target='soot';}),
 pending:base(s=>{s.collectionBook.target='soot';s.pending={id:'soot',end:Date.now()+3600000,mode:'recipe'};})
};
const browser=await chromium.launch({channel:'chrome'}),failures=[];
const run=async(name,lang,fn)=>{
 const c=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2,locale:lang}),p=await c.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(9000);
 await p.route('**/*',r=>r.request().url().startsWith(url)?r.continue():r.abort());
 try{
  await p.goto(url);await p.click('#beginPlaying');await p.waitForTimeout(700);
  await p.evaluate(({s,KEY,SET,lang})=>{localStorage.setItem(SET,JSON.stringify({...JSON.parse(localStorage.getItem(SET)),language:lang}));if(s)localStorage.setItem(KEY,JSON.stringify(s));},{s:states[name],KEY,SET,lang});
  await p.reload();await p.waitForTimeout(700);
  const h={p,mix:()=>p.evaluate(()=>document.querySelector('#glowTrigger').click()),nari:()=>p.evaluate(()=>document.querySelector('#roomQuestGuide').click()),read:()=>p.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY),
   snap:async n=>{await p.waitForTimeout(400);if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,`edge-${name}-${lang}-${n}.png`)});
    const bad=await p.evaluate(()=>{const e=document.querySelector('#modal:not(.hidden)')||document.querySelector('#main');return {over:document.documentElement.scrollWidth-innerWidth,ko:document.documentElement.lang==='en'?e.innerText.match(/[가-힣]+/g)||[]:[],undef:/undefined|NaN|\[object/.test(e.innerText)};});assert.ok(bad.over<=0);assert.deepEqual(bad.ko,[]);assert.equal(bad.undef,false);}};
  await fn(h);assert.deepEqual(errors,[]);console.log(name,lang,'ok');
 }catch(e){failures.push(name+' '+lang);console.log(name,lang,'실패',e.message.split('\n').slice(0,8).join(' / '));if(process.env.CAPTURE_DIR)await p.screenshot({path:join(process.env.CAPTURE_DIR,`fail-${name}-${lang}.png`)});}
 await c.close();
};
const mains=p=>p.locator('#mixContent .button.primary').count();
const jobs=[];for(const lang of ['ko','en'])jobs.push(
 // 첫 방문: 나리의 안내대로 무료 별을 만나고, 둘째 별 안내가 같은 별의 재료를 채운 채 열린다.
 ['first',lang,async h=>{const {p}=h;await h.nari();await p.waitForSelector('#goalPanel');await h.snap('1-nari');assert.equal(await p.locator('#goalPanel .goal-row').count(),0,'첫 안내 중에는 목표를 숨긴다');
  await p.tap('#goalPanel .nari-current-goal .button.primary, #goalPanel .button.primary');await p.waitForSelector('#modal.hidden',{state:'attached'});await h.snap('2-room');await p.waitForFunction(()=>document.activeElement.id==='glowTrigger');assert.equal(await p.locator('.birth-slot.is-set,.room-playfield .silhouette').count(),0,'첫 안내에서는 다른 별을 추천하지 않는다');
  const n=(await h.read()).dusts.length;await p.tap('#glowTrigger');await p.waitForFunction(({k,n})=>JSON.parse(localStorage.getItem(k)).dusts.length===n+1,{k:KEY,n});await p.waitForTimeout(900);await h.snap('3-born');}],
 // 은하계만 차면 빛에서 만나고 새 별은 보관함으로 간다.
 ['full',lang,async h=>{const {p}=h;assert.equal(await p.locator('.birth-slot').count(),3);await h.snap('0-room');await p.tap('#birth-group');await p.waitForSelector('#placeMix:not(:disabled)');await h.snap('1-mix');assert.equal(await mains(p),1);
  for(const id of ['daily','rare','leaf'])await p.tap('#pick-'+id);await h.snap('2-filled');assert.equal(await mains(p),1);
  await p.tap('#modal .close');await p.waitForTimeout(500);await h.nari();await p.waitForSelector('#goalPanel');await h.snap('3-nari');await p.tap('#modal .close');await p.waitForTimeout(500);
  await p.tap('#birth-group');await p.waitForSelector('#mixContent');if(await p.locator('#clearMix').count())await p.tap('#clearMix');await p.tap('#placeMix');await p.waitForSelector('#modal.hidden',{state:'attached'});await p.tap('#glowTrigger');await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).dusts.some(d=>d.stored),KEY);}],
 ['packed',lang,async h=>{const {p}=h;await h.mix();await p.waitForSelector('#mixContent');await h.snap('1-mix');assert.equal(await p.locator('#summon,#placeMix').count(),0,'자리가 없으면 만날 수 없다');
  await p.tap('#mixContent .mix-action [data-open-rooms]');await p.waitForSelector('#mixContent',{state:'detached'});await h.snap('2-growth');}],
 ['laterMax',lang,async h=>{const {p}=h;await h.mix();await p.waitForSelector('#mixContent');await h.snap('1-mix');await p.tap('#mixContent .mix-action [data-open-storage]');await p.waitForSelector('#storagePanel');await h.snap('2-storage');}],
 ['allDone',lang,async h=>{const {p}=h;await p.tap('nav [data-page=shop]');await p.locator('#main [data-shop-tab="materials"],#main [data-shop-tab="ingredients"],#main [data-shop-tab="recipe"]').first().tap();await p.tap('#main [data-page=mix]');await p.waitForSelector('#collectionPanel');assert.equal(await p.locator('#mixContent').count(),0,'만날 별이 없으면 도감으로 간다');await h.snap('1-collection');}],
 ['laterFound',lang,async h=>{const {p}=h;await h.nari();await p.waitForSelector('#goalPanel');await h.snap('1-nari');}],
 ['laterFull',lang,async h=>{const {p}=h;await h.nari();await p.waitForSelector('#goalPanel');await h.snap('1-nari');
  // 은하계만 찼을 때 나리의 버튼으로 빛에 가고, 만난 별은 보관함으로 간다.
  if(await p.locator('.nari-deck').count())await p.tap('.nari-deck > summary');
  assert.match(await p.locator('#goalPanel').innerText(),lang==='ko'?/새 별은 보관함에서 지내요/:/Your new star will stay in storage/);
  const n=(await h.read()).dusts.length;await p.locator('#goalPanel [data-recipe=soot]').first().tap();
  await p.waitForSelector('#mixContent,#glowTrigger.is-calling');
  if(await p.locator('[data-bundle]').count()){await p.tap('[data-bundle]');await p.tap('#placeMix:not(:disabled)');}
  await p.waitForSelector('#modal.hidden',{state:'attached'});await h.snap('2-glow');await p.tap('#glowTrigger');
  await p.waitForFunction(({k,n})=>{const d=JSON.parse(localStorage.getItem(k)).dusts;return d.length===n+1&&d.at(-1).stored&&d.at(-1).id==='soot';},{k:KEY,n});}],
 ['found',lang,async h=>{const {p}=h;await h.snap('1-room');
  await h.nari();await p.waitForSelector('#goalPanel');await h.snap('2-nari');await p.tap('#modal .close');await p.waitForTimeout(500);
  await p.tap('nav [data-page=collection]');await p.tap('[data-species=crumb]');await p.waitForSelector('#modal [data-clear-target]');await h.snap('3-species');await p.tap('#modal [data-clear-target]');await p.waitForSelector('#modal [data-clear-target]',{state:'detached'});
  await p.waitForFunction(k=>JSON.parse(localStorage.getItem(k)).collectionBook.target===null,KEY);}],
 ['foundFree',lang,async h=>{const {p}=h;await h.nari();await p.waitForSelector('#goalPanel');await h.snap('1-nari');}],
 ['moa',lang,async h=>{const {p}=h;await p.tap('.birth-slot.is-group');await p.tap('#mixGoal');await p.waitForSelector('[data-bundle]');await h.snap('1-discount');const before=await h.read(),total=JSON.parse(await p.getAttribute('[data-bundle]','data-bundle')).total;
  await p.tap('[data-bundle]');await p.waitForSelector('#placeMix:not(:disabled)');await p.waitForFunction(({k,n})=>JSON.parse(localStorage.getItem(k)).sparkles===n,{k:KEY,n:before.sparkles-total});
  // 단서에서 직접 조합하면 재료 칸이 바로 보이고, 뒤로가기로 단서에 돌아온다.
  await p.tap('#modal .close');await p.waitForTimeout(500);await p.tap('nav [data-page=collection]');await p.tap('.dust-tile[data-detail=violet]');await p.tap('#detailMix');await p.waitForSelector('#mixContent');await h.snap('2-direct');
  assert.equal(await p.locator('#mixContent [aria-pressed=true][data-pick]').count(),0);await p.tap('#modal [data-story-back]');await p.waitForSelector('#modal [data-collect-target=violet]');
  await p.tap('#modal [data-collect-target=violet]');await p.waitForSelector('#modal [data-recipe=violet]');await p.tap('#modal [data-recipe=violet]');
  // 재료가 모두 있는 목표는 창을 거치지 않고 은하계의 빛으로 간다.
  await p.waitForSelector('#modal.hidden',{state:'attached'});await p.waitForSelector('#glowTrigger.is-ready .silhouette');assert.equal(await p.locator('.birth-slot.is-set').count(),3);await h.snap('3-newgoal');}],
 // 별이 없는 조합을 골라도 창이 멈추지 않고, 성장을 마친 별만 남은 재료는 까닭을 알려 준다.
 ['foundFree',lang,async h=>{const {p}=h,all=['group','rarity','essence'].map(k=>[...new Set(DUSTS.map(d=>d[k]))]);
  const [g,r,e]=all[0].flatMap(g=>all[1].flatMap(r=>all[2].map(e=>[g,r,e]))).find(v=>!DUSTS.some(d=>d.group===v[0]&&d.rarity===v[1]&&d.essence===v[2]));
  await p.tap('.birth-slot.is-group');for(const id of [g,r,e])await p.tap('#pick-'+id);assert.equal(await p.locator('#mixContent [data-pick][aria-pressed=true]').count(),3);
  assert.equal(await p.locator('#placeMix:disabled').count(),1);await h.snap('2-none');await p.tap('#modal .close');await p.waitForSelector('#modal.hidden',{state:'attached'});await p.tap('#glowTrigger');await p.waitForSelector('#mixContent');}],
 ['pending',lang,async h=>{const {p}=h;assert.equal(await p.locator('button.birth-slot').count(),0);await p.waitForSelector('#glowTrigger.busy');await h.mix();await p.waitForTimeout(400);assert.equal(await p.locator('#mixContent').count(),0,'태어나는 중에는 다시 눌러도 그대로다');await h.snap('1-room');
  await p.tap('nav [data-page=shop]');await p.tap('#main [data-shop-tab=materials]');await p.tap('#main [data-page=mix]');await p.waitForSelector('#mixContent');await h.snap('2-mix');assert.equal(await mains(p),0);assert.equal(await p.locator('#mixContent [data-pick]:not(:disabled)').count(),0);}]);
try{await Promise.all([0,1,2,3].map(async()=>{while(jobs.length)await run(...jobs.shift());}));}finally{await browser.close();}
assert.deepEqual(failures,[]);console.log('goal edges ok');
