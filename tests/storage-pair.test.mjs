import test from 'node:test';
import assert from 'node:assert/strict';
import {storagePair,pairKey,pairChange} from '../web/storage-pair.mjs';
import {sceneState,normalizeScene} from '../web/dev-trip-scenes.mjs';
import {restore,readStory} from '../web/dust-engine.mjs';
import {homeCount,storedCount,storageCapacity} from '../web/rooms.mjs';
const now=Date.parse('2027-01-02T03:00Z');
const reload=s=>restore(JSON.stringify(s),now);
const setup=()=>reload(sceneState(normalizeScene({mode:'storagePair'}),now));
const key=s=>pairKey(storagePair(s));
const change=(s,action)=>pairChange(s,key(s),action,now);
test('storage clue selects the first complete pair and checks two free spaces',()=>{
 const s=setup();s.roomLevel=2;s.dusts.push({...s.dusts[0],id:'puff',uid:s.nextUid++});
 assert.equal(key(s),'offer:2:3');
 for(const free of [2,1,0]){
  if(free!==2)s.dusts.push({...s.dusts[0],id:free?'pink':'linen',uid:s.nextUid++});
  assert.equal(key(s),free===2?'offer:2:3':null);
 }
});
test('tutorial, targets, home pairs, prior stories and uncertain saves take priority',()=>{
 for(const edit of [s=>s.ownedFurniture=[],s=>s.collectionBook.target='pink',s=>s.dusts[0].readStories=[],
  s=>s.dusts.push({...s.dusts[0],uid:s.nextUid++}),s=>s.dusts[3].xp=2,s=>s.finalObservations.soot={},
  s=>s.dusts[1].readStories=[0],s=>s.importedCats=true]){
  const s=setup();edit(s);assert.equal(storagePair(s),null);
 }
 const legacy=setup();delete legacy.dusts[1].readStories;assert.equal(key(reload(reload(legacy))),null);
});
test('stale pair, duplicate action and full storage never partially move stars',()=>{
 const s=setup(),old=key(s),next=change(s,'take');
 assert.equal(pairChange(next,old,'take'),null);
 s.dusts[1].stored=false;assert.equal(pairChange(s,old,'take'),null);
 while(storedCount(next)<storageCapacity(next)-1)next.dusts.push({...next.dusts[3],uid:next.nextUid++});
 const before=structuredClone(next);assert.equal(change(next,'rest'),null);assert.deepEqual(next,before);
});
test('cancel after reload allows restoring both or leaving both without a merge',()=>{
 const s=setup(),out=reload(change(s,'take'));
 assert.equal(key(out),'taken:2:3');
 for(const op of ['keep','rest']){
  const end=reload(change(out,op));assert.equal(homeCount(end),op==='rest'?1:3);
  assert.deepEqual(end.dusts.map(d=>[d.uid,d.xp,d.nickname]),s.dusts.map(d=>[d.uid,d.xp,d.nickname]));
  assert.equal(end.storagePair,undefined);
 }
});
test('merge, read, rest and reload retain recipient, donor gift, prior story and third star',()=>{
 const s=setup(),gift={id:'soot',day:20000,firstAt:1711111111111,favoriteAt:null};
 s.starGifts={version:1,preferences:{},individuals:{3:gift}};
 const out=change(s,'take'),merged=reload(change(out,'merge'));
 assert.equal(key(merged),'merged:2');assert.equal(pairChange(merged,key(out),'merge'),null);
 assert.ok(readStory(merged,2,0).ok);
 const end=reload(change(reload(merged),'rest'));
 assert.equal(key(end),null);assert.equal(homeCount(end),1);assert.equal(storedCount(end),2);
 assert.deepEqual(end.starGifts.individuals,{2:gift});
 assert.deepEqual(end.dusts.map(d=>[d.uid,d.xp,d.nickname,d.readStories]),[[1,s.dusts[0].xp,'',[0]],[2,2,'밤비',[0]],[4,0,'달빛',[]]]);
});
test('67 stored stars: use second occurrence order, skip unlocked and extra copies, resume after reload',()=>{
 let s=reload(sceneState(normalizeScene({mode:'storageLong'}),now));
 const original=s.dusts.map(d=>d.uid);
 assert.equal(storedCount(s),67);
 for(const [a,b] of [[9,22],[2,36],[35,67]]){
  const offer=key(s);
  assert.equal(offer,'offer:'+a+':'+b);
  s=reload(change(change(s,'take'),'rest'));
  assert.equal(key(s),offer);
  s=reload(change(change(s,'take'),'merge'));
  assert.ok(readStory(s,a,0).ok);
  s=reload(change(s,'rest'));
  assert.equal(pairChange(s,offer,'take'),null);
  original.splice(original.indexOf(b),1);
  assert.deepEqual(s.dusts.map(d=>d.uid),original);
  assert.equal(homeCount(s),1);
 }
 assert.equal(key(s),null);
 assert.equal(storedCount(s),64);
 for(const uid of [9,2,35])assert.deepEqual(s.dusts.find(d=>d.uid===uid).readStories,[0]);
 assert.equal(s.dusts.find(d=>d.uid===68).xp,0);
});
