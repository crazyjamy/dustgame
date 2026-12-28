// Exercise a failed first conversion in an isolated profile. Never load a player's save.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createState} from '../web/dust-engine.mjs';
const url=process.argv[2]||'http://127.0.0.1:8735/';
const key='tiny-dust-club-v1',backup=key+':pre-one-sky';
const browser=await chromium.launch({channel:'chrome'});
try{
 const page=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
 page.setDefaultTimeout(12000);
 await page.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);
 await page.tap('#beginPlaying');
 await page.waitForTimeout(600);
 const old=createState(Date.now());
 old.roomLevel=10;
 old.dusts[0].nickname='하늘';
 const raw=JSON.stringify(old);
 await page.evaluate(([key,raw])=>localStorage.setItem(key,raw),[key,raw]);
 await page.addInitScript(backup=>{
  if(sessionStorage.getItem('tried'))return;
  sessionStorage.setItem('tried','yes');
  const write=Storage.prototype.setItem;
  Storage.prototype.setItem=function(k,v){
   if(k===backup)throw new DOMException('test: no room for backup','QuotaExceededError');
   return write.call(this,k,v)
  }
 },backup);
 const read=k=>page.evaluate(k=>localStorage.getItem(k),k);
 await page.reload();
 await page.waitForSelector('#rescueOriginal');
 assert.equal(await read(key),raw);
 assert.equal(await read(backup),null);
 const downloading=page.waitForEvent('download');
 await page.tap('#rescueOriginal');
 const download=await downloading;
 assert.equal(await readFile(await download.path(),'utf8'),raw);
 await page.reload();
 await page.waitForSelector('.one-sky');
 assert.equal(await read(backup),raw);
 const converted=JSON.parse(await read(key));
 assert.equal(converted.oneSky.version,1);
 assert.equal(converted.dusts[0].nickname,'하늘');
 await page.reload();
 await page.waitForSelector('.one-sky');
 assert.equal(await read(backup),raw);
 assert.deepEqual(JSON.parse(await read(key)).oneSky,converted.oneSky);
 assert.deepEqual(errors,[]);
 console.log('PASS blocked backup, byte-identical rescue, retry, reload')
}finally{await browser.close()}
