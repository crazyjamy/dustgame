// The DEV toolbar must remain tappable while the bottom navigation is visible.
import {chromium} from 'playwright-core';
import {resolve,sep} from 'node:path';
import assert from 'node:assert/strict';
const browser=await chromium.launch({channel:'chrome'});
const root=resolve('web');
try{
 for(const width of [390,320,1280]){
  const page=await browser.newPage({viewport:{width,height:844},hasTouch:true,isMobile:width<500});
  page.setDefaultTimeout(5000);
  const origin='http://127.0.0.1:18952';
  await page.route('**/*',async route=>{
   const u=new URL(route.request().url());
   const path=resolve(root,'.'+u.pathname);
   if(u.origin!==origin||!path.startsWith(root+sep))return route.abort();
   try{await route.fulfill({path,...(path.endsWith('.mjs')?{contentType:'text/javascript'}:{})})}
   catch{await route.abort()}
  });
  await page.goto(origin+'/index.html?dev=1');
  await page.locator('#devSceneType').selectOption('denseRewards');
  await page.locator('#devSceneForm button[type=submit]').tap();
  await page.locator('.room-dust.selected').waitFor();
  await page.waitForTimeout(600);
  const box=async s=>page.locator(s).boundingBox();
  const [bar,room,nav,header]=await Promise.all(['#devHomeTools','.room-playfield','.navigation','.topbar'].map(box));
  console.log(width,header.y+header.height,bar.y,bar.y+bar.height,room.y,room.y+room.height,nav.y);
  assert.ok(header.y+header.height<=bar.y+1&&bar.y+bar.height<=room.y+1&&room.y+room.height<=nav.y+1&&room.height>300);
  await page.locator('#devHomeTools [data-dev-scenes]').tap();
  await page.locator('#practiceMode').waitFor();
  assert.equal(await page.locator('#practiceMode').isChecked(),true);
  await page.close();
 }
}finally{await browser.close()}
