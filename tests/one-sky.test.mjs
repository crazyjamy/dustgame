import test from 'node:test';
import assert from 'node:assert/strict';
import {backupSky,convertSky,shownStars,skyCamera,skyLimits} from '../web/one-sky.mjs';
import {createState,restore,mix,finishMix,mergeCandidates,mergeDust,storeDust} from '../web/dust-engine.mjs';
import {startClock,goldProduction,collectGold} from '../web/economy.mjs';
import {currentRoom,roomCapacity,storageCapacity,homeCount,storedCount} from '../web/rooms.mjs';
import {lifeScene} from '../web/dust-life.mjs';
import {encodeSave,decodeSave} from '../web/save-files.mjs';
import {defaultPreferences} from '../web/player-settings.mjs';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
const now=Date.UTC(2026,11,28,3);
function fill(s,n,m){
 for(let i=s.dusts.length;i<n+m;i++){
  const d={...structuredClone(s.dusts[0]),uid:i+1,stored:i>=n};startClock(s,d,now);s.dusts.push(d)
 }
 s.nextUid=n+m+1;return s
}
test('new sky limits and a fixed legacy floor across all upgrades',()=>{
 const s=convertSky(createState(now));
 for(let i=1;i<=100;i++){
  s.roomLevel=i;assert.equal(roomCapacity(s),Math.min(50,2*i));
  assert.equal(storageCapacity(s),20+[5,10,15,25,35,50,75,100].filter(x=>x<=i).length*10)
 }
 const old=createState(now);old.roomLevel=31;
 const next=convertSky(old,currentRoom(old));
 next.roomLevel=100;
 assert.deepEqual(skyLimits(next),{capacity:62,storage:500});
 assert.equal(convertSky(next,currentRoom(next)),next)
});
test('legacy conversion preserves the source and selected resident across two exports',()=>{
 const old=sceneState(normalizeScene({mode:'zones',star:'lemon'}),now);
 old.roomLevel=100;fill(old,200,1190);old.selectedUid=199;
 old.galaxyLooks={owned:['lilac','tide'],wear:{sky:'lilac'},byZone:{1:{sky:'tide'}}};
 old.zones={current:1,names:{1:'저녁'},furniture:{rug:1}};
 old.roomPositions.dust[199]={x:21,y:35};old.dusts[198].zone=1;
 const raw=JSON.stringify(old),s=convertSky(old,currentRoom(old));
 assert.equal(JSON.stringify(old),raw);assert.equal(s.galaxyLooks.wear.sky,'tide');
 assert.equal(s.oneSky.previous.zones.names[1],'저녁');
 assert.equal(s.oneSky.previous.stars[199],1);
 assert.equal(shownStars(s,s.dusts.slice(0,200)).at(-1).uid,199);
 assert.equal(lifeScene(s).size,50);
 const round=s=>decodeSave(encodeSave(s,defaultPreferences(),now),now).state;
 const copy=round(round(s));
 assert.equal(homeCount(copy),200);assert.equal(storedCount(copy),1190);
 assert.deepEqual(copy.oneSky,JSON.parse(JSON.stringify(s.oneSky)));
 assert.deepEqual(copy.dusts.map(d=>goldProduction(copy,d,now+90000).amount),old.dusts.map(d=>goldProduction(old,d,now+90000).amount))
});
test('failed backup and corrupt projections never replace the source',()=>{
 const data=new Map([['g','source']]),store={getItem:k=>data.get(k)??null,setItem:()=>{}};
 assert.throws(()=>backupSky(store,'g','source'));assert.equal(data.get('g'),'source');
 store.setItem=(k,v)=>data.set(k,v);backupSky(store,'g','source');assert.throws(()=>backupSky(store,'g','another'));
 const s=convertSky(createState(now));s.oneSky.dust[1]=3;
 assert.throws(()=>restore(JSON.stringify(s),now));
});
for(const keep of [1,2])test('merge with stored partner, keeping #'+keep,()=>{
 const s=fill(convertSky(createState(now)),2,0);
 s.dusts.forEach((d,i)=>{d.nickname=['햇살','노을'][i];d.xp=4;d.readStories=[i]});
 s.roomPositions.dust[1]={x:20,y:42};s.oneSky.dust[1]=0;
 const at=now+120000;
 assert.ok(storeDust(s,2,at).ok);
 const before=JSON.stringify(s);
 assert.equal(mergeCandidates(s,1)[0].uid,2);assert.equal(JSON.stringify(s),before);
 const amount=s.dusts.reduce((a,d)=>a+goldProduction(s,d,at).amount,0),gold=s.gold;
 const r=mergeDust(s,keep,3-keep,at);assert.ok(r.ok);
 assert.equal(s.gold-gold,amount);assert.equal(collectGold(s,keep,at).ok,false);
 assert.equal(mergeDust(s,keep,3-keep,at).ok,false);
 const t=restore(JSON.stringify(s),at);
 assert.equal(t.selectedUid,keep);assert.equal(t.dusts[0].stored,false);
 assert.equal(t.dusts[0].nickname,['햇살','노을'][keep-1]);
 assert.deepEqual(t.dusts[0].readStories,[0,1]);assert.deepEqual(t.roomPositions.dust[keep],{x:20,y:42});
 assert.equal(t.oneSky.dust[keep],0)
});
test('last seat survives a partial T-23 mix and a reload, no spending at capacity',()=>{
 const s=fill(convertSky(createState(now)),50,99);s.roomLevel=100;
 s.materials.essence.spark=10;
 assert.ok(mix(s,{essence:'spark'},now,()=>0).ok);
 const t=restore(JSON.stringify(s),now+200);
 assert.ok(finishMix(t,now+1400).dust.stored);assert.equal(finishMix(t,now+1500),null);
 assert.equal(t.materials.essence.spark,7);const raw=JSON.stringify(t);
 assert.equal(mix(t,{essence:'spark'},now+1600).ok,false);assert.equal(JSON.stringify(t),raw)
});
test('neighbours connect across a seam but not at the same x in two different views',()=>{
 const s=fill(convertSky(createState(now)),2,0);
 s.roomPositions.dust={1:{x:95,y:32},2:{x:5,y:32}};s.oneSky.dust={1:0,2:1};
 assert.equal(lifeScene(s).get(1).pair.other.uid,2);
 s.roomPositions.dust[1].x=5;assert.equal(lifeScene(s).get(1).pair,null);
 const c=skyCamera();assert.deepEqual(c.local(c.screen({x:11,y:2},2)),{x:11,y:2,page:2})
});
test('storage does not scatter a small group and a trip keeps the other pages stable',()=>{
 const s=convertSky(createState(now));s.roomLevel=5;
 fill(s,2,10);
 assert.deepEqual([...lifeScene(s).values()].map(e=>e.page),[1,1]);
 const t=convertSky(createState(now));t.roomLevel=5;fill(t,10,0);
 const initial=lifeScene(t);
 t.adventures.push({uid:t.dusts[0].uid});
 const away=lifeScene(t);
 assert.equal(away.size,9);
 for(const [uid,e] of away)assert.equal(e.page,initial.get(uid).page)
});
