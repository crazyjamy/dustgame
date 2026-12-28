// T-11: tap one star of all 50 species in the room. Each must play its own greeting.
import {chromium} from 'playwright-core';
import assert from 'node:assert/strict';
import {DUSTS} from '../web/dust-data.mjs';
const url=process.argv[2]||'http://127.0.0.1:8311/',KEY='tiny-dust-club-v1',ids=DUSTS.map(d=>d.id),six=['spin','hop','sway','nod','peek','stretch'];
const browser=await chromium.launch({channel:'chrome'});
async function group(part){
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,locale:'ko'}),errors=[],moves={};
 p.setDefaultTimeout(20000);p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/*',r=>r.request().method()==='GET'&&r.request().url().startsWith(url)?r.continue():r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.tap('#beginPlaying');await p.waitForTimeout(500);
 await p.evaluate(({KEY,part})=>{
  const s=JSON.parse(localStorage.getItem(KEY));s.roomLevel=100;
  s.dusts=part.map(([id,greeting,xp],i)=>({uid:i+1,id,greeting,xp,stored:false,nickname:'',readStories:[]}));
  s.nextUid=part.length+1;s.selectedUid=1;s.roomPositions.dust={};
  localStorage.setItem(KEY,JSON.stringify(s));
 },{KEY,part});
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForSelector('.room-dust');await p.waitForTimeout(500);
 for(const [i,[id,greeting]] of part.entries()){
  const at=`.room-dust[data-dust="${i+1}"]`;
  await p.evaluate(at=>document.querySelector(at).click(),at);
  await p.waitForSelector(at+'[data-touch-phase="greet"]');
  // Rendered change against rest, sampled through the movement.
  const got=await p.evaluate(at=>{
   const host=document.querySelector(at),a=host.getAnimations({subtree:true}).find(a=>a.effect.getKeyframes().some(k=>k.transformOrigin));
   if(!a)return null;
   a.pause();const el=a.effect.target,total=a.effect.getTiming().duration,box=()=>{const r=el.querySelector('.dust-body').getBoundingClientRect();return [r.x,r.y,r.width,r.height]};
   a.currentTime=0;const rest=box();let far=0;
   for(const t of [.2,.3,.5,.6]){a.currentTime=total*t;far=Math.max(far,...box().map((v,i)=>Math.abs(v-rest[i])));}
   a.play();return {far,frames:JSON.stringify(a.effect.getKeyframes().map(k=>[k.rotate,k.scale,k.translate]))};
  },at);
  assert.ok(got,id+' has no greeting');assert.ok(got.far>1,id+' '+greeting+' barely moves '+got.far);
  if(moves[greeting])assert.equal(moves[greeting],got.frames,id);
  moves[greeting]=got.frames;
 }
 assert.deepEqual(errors,[]);
 await p.close();return moves;
}
try{
 const cast=ids.map((id,i)=>[id,six[i%6],[0,2,4,6,8][i%5]]),parts=[0,1,2,3].map(n=>cast.filter((_,i)=>i%4===n));
 const all=await Promise.all(parts.map(group)),shapes=Object.assign({},...all);
 assert.equal(new Set(Object.values(shapes)).size,6);
 console.log('PASS',cast.length,'species,',Object.keys(shapes).length,'greetings');
}finally{await browser.close();}
