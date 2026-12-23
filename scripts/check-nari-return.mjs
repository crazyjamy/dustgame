// Verify entry while the welcome toast is still visible. Each save is disposable.
import assert from 'node:assert/strict';
import {resolve,sep} from 'node:path';
import {existsSync} from 'node:fs';
import {chromium} from 'playwright-core';
import {createState} from '../web/dust-engine.mjs';
import {PREFS_KEY,defaultPreferences} from '../web/player-settings.mjs';
const root=resolve('web');
const browser=await chromium.launch({channel:'chrome'});
try{
 for(const [width,height,language] of [[320,480,'ko'],[375,667,'en'],[402,714,'ko'],[700,800,'ko'],[768,800,'en'],[1280,740,'ko']]){
  const page=await browser.newPage({viewport:{width,height},hasTouch:true,locale:language});
  page.setDefaultTimeout(6000);
  if(!process.argv[2])await page.route('**/*',route=>{
   const u=new URL(route.request().url()),file=resolve(root,'.'+u.pathname);
   if(u.host!=='design.test'||!file.startsWith(root+sep)||!existsSync(file))return route.abort();
   return route.fulfill({path:file,...(file.endsWith('.mjs')?{contentType:'text/javascript'}:{})});
  });
  await page.addInitScript(([key,prefs,state])=>{
   localStorage.setItem(key,JSON.stringify(prefs));
   localStorage.setItem('tiny-dust-club-v1',JSON.stringify(state));
  },[PREFS_KEY,{...defaultPreferences(),language},createState(Date.now()-120000)]);
  await page.goto(process.argv[2]||'http://design.test/index.html');
  await page.locator('#beginPlaying').tap();
  await page.locator('#toast.show').waitFor();
  await page.waitForTimeout(450);
  const metrics=await page.evaluate(()=>{
   const button=document.querySelector('#roomQuestGuide'),r=button.getBoundingClientRect();
   const toast=document.querySelector('#toast.show'),t=toast.getBoundingClientRect();
   const x=r.left+r.width/2,y=r.top+r.height/2;
   return {x,y,gap:Math.max(r.left-t.right,t.left-r.right,r.top-t.bottom,t.top-r.bottom),
    hit:button.contains(document.elementFromPoint(x,y)),fits:t.left>=0&&t.right<=innerWidth&&toast.scrollWidth<=toast.clientWidth+1};
  });
  console.log(width,language,metrics);
  if(!metrics.hit||metrics.gap<0||!metrics.fits)process.exitCode=1;
  else{
   await page.touchscreen.tap(metrics.x,metrics.y);
   await page.waitForTimeout(450);
   assert.ok(await page.locator('#goalPanel').isVisible());
   assert.equal(await page.locator('#toast.show').count(),0);
  }
  await page.close();
 }
}finally{await browser.close()}
