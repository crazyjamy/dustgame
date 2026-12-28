// Run against a local build or the preview URL in isolated browser contexts.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {join} from 'node:path';

const url = process.argv[2] || 'http://127.0.0.1:8301/';
const browser = await chromium.launch({channel:'chrome'});
try {
 await Promise.all([320,390,430,1280].map(async width=>{
  const en=width>=430, longList=width===320||width===1280;
  const page=await browser.newPage({viewport:{width,height:width===320?568:844},isMobile:width<1000,hasTouch:true,locale:en?'en':'ko',reducedMotion:width===430?'reduce':'no-preference'});
  page.setDefaultTimeout(30000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',route=>route.request().method()==='GET'&&route.request().url().startsWith(url)?route.continue():route.abort());
  const snap=async name=>{
   if(process.env.CAPTURE_DIR)await page.screenshot({path:join(process.env.CAPTURE_DIR,width+'-'+name+'.png')});
  };
  const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('tiny-dust-club-v1')));
  async function birth(group,essence){
   await page.evaluate(()=>(document.querySelector('.birth-slot')||document.querySelector('#glowTrigger')).click());await page.waitForSelector('#mixContent');
   for(const [key,val] of Object.entries({group,rarity:'common',essence}))await page.tap('#pick-'+val);
   if(await page.locator('#placeMix').count()){await page.tap('#placeMix');await page.waitForSelector('#modal.hidden',{state:'attached'});await page.tap('#glowTrigger');}else await page.tap('#summon');
   await page.waitForSelector('.sky-visit');
  }
  await page.goto(url,{waitUntil:'domcontentloaded'});
  await page.tap('#beginPlaying');
  await page.waitForTimeout(600);
  if(longList||en){
   await page.evaluate(({longList,en,width})=>{
    const key='tiny-dust-club-v1',s=JSON.parse(localStorage.getItem(key));
    if(en){
     const pref='tiny-dust-settings-v1',settings=JSON.parse(localStorage.getItem(pref));
     settings.language='en';localStorage.setItem(pref,JSON.stringify(settings));
    }
    if(longList){
     // Leave one vacancy in storage. Only the desktop fixture has read a story.
     if(width===1280){s.dusts[0].xp=2;s.dusts[0].readStories=[0];}
     for(let uid=2;uid<=21;uid++)s.dusts.push({uid,id:uid===2?'pink':'crumb',stored:uid!==2,nickname:'',readStories:[],xp:0});
     s.nextUid=22;localStorage.setItem(key,JSON.stringify(s));
    }
   },{longList,en,width});
   await page.reload({waitUntil:'domcontentloaded'});
  }
  if(!longList){
   await birth('pop','spark');
   assert.equal(await page.locator('#visitStored').count(),0);
   await birth('daily','moon');
   await page.waitForSelector('#visitStored');
  }
  await birth('daily','moon');
  await page.waitForSelector('#visitStored');
  assert.equal(await page.locator('#visitNext:visible').count(),width===1280?0:1);
  assert.match(await page.innerText('#visitStored'),en?/View in storage/:/보관함에서 보기/);
  const before=await read(),uid=before.nextUid-1;
  assert.equal(uid,longList?22:4);
  assert.ok(before.dusts.filter(d=>d.stored&&d.id==='crumb').length>=2);
  assert.ok(await page.locator('#visitStored').evaluate(button=>{
   const style=getComputedStyle(button);
   return button.matches('.text-button.detail-link')&&button.offsetHeight>=44&&
    getComputedStyle(button,'::after').content!=='none'&&!button.textContent.includes('›')&&
    style.borderTopWidth==='0px';
  }));
  await snap('actions');
  await page.tap('#visitStored');
  await page.waitForSelector('.storage-card.just-met');
  await page.waitForTimeout(500);
  await snap('card');
  const row=page.locator('.storage-card.just-met');
  assert.equal(await row.count(),1);
  assert.equal(await row.locator('[data-detail-uid]').getAttribute('data-detail-uid'),String(uid));
  assert.ok(await row.evaluate(el=>{
   const r=el.getBoundingClientRect(),css=getComputedStyle(el);
   const bg=getComputedStyle(el,'::before');
   return r.top>=0&&r.bottom<=document.querySelector('nav [data-page="storage"]').getBoundingClientRect().top&&
    css.outlineStyle==='none'&&document.activeElement===el&&bg.pointerEvents==='none'&&
    bg.backgroundColor!=='rgba(0, 0, 0, 0)'&&bg.content!=='none';
  }));
  const animation=await row.evaluate(el=>{
   const bg=getComputedStyle(el,'::before');
   return [bg.animationName,bg.animationIterationCount];
  });
  assert.deepEqual(animation,[width===430?'none':'stored-arrival','1']);
  if(width===390){
   await page.waitForTimeout(1800);
   await snap('rest');
   assert.ok(await row.evaluate(el=>getComputedStyle(el,'::before').backgroundColor!=='rgba(0, 0, 0, 0)'));
  }
  if(width===320){
   await page.evaluate(()=>document.documentElement.classList.add('simple-effects'));
   assert.equal(await row.evaluate(el=>getComputedStyle(el,'::before').animationName),'none');
  }
  assert.equal(await page.locator('#modal:not(.hidden)').count(),0);
  await page.reload({waitUntil:'domcontentloaded'});
  await page.waitForSelector('#glowTrigger');
  const after=await read();
  for(const key of ['materials','selectedUid','roomPositions','gold','sparkles','collectionBook'])assert.deepEqual(after[key],before[key]);
  const roster=s=>s.dusts.map(d=>[d.uid,d.stored,d.xp,d.readStories]);
  assert.deepEqual(roster(after),roster(before));
  assert.deepEqual(errors,[]);
  console.log(width,'PASS',uid);
 }));
} finally {await browser.close();}
