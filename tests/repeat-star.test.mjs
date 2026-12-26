import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,mix,finishMix,mergeDust,mergeCandidates,unlockedStories,restore} from '../web/dust-engine.mjs';
import {DUSTS} from '../web/dust-data.mjs';
import {claimFurnitureQuest} from '../web/furniture-quests.mjs';
import {repeatStar,repeatStarCopy} from '../web/repeat-star.mjs';
const now=Date.parse('2027-01-02T03:00Z');
function player(){
 const s=createState(now);
 s.roomLevel=5;
 Object.assign(s.dusts[0],{xp:2,readStories:[0]});
 claimFurnitureQuest(s,'rug',now);
 s.dusts.push({...structuredClone(s.dusts[0]),uid:s.nextUid++,id:'soot',xp:0,readStories:[]});
 return restore(JSON.stringify(s),now);
}
test('the suggested star opens a new story after one matching recipe',()=>{
 const s=player(),before=structuredClone(s),d=repeatStar(s);
 assert.deepEqual(s,before);
 assert.equal(d.uid,s.selectedUid);
 for(const uid of [1,2]){
  s.selectedUid=uid;
  const next=structuredClone(s),star=repeatStar(next),info=DUSTS.find(x=>x.id===star.id),open=unlockedStories(star);
  assert.equal(star.uid,uid);
  for(const key of ['group','rarity','essence'])next.materials[key][info[key]]+=9;
  assert.ok(mix(next,{group:info.group,rarity:info.rarity,essence:info.essence},now).ok);
  assert.equal(repeatStar(next),null);
  const born=finishMix(next,now+60000).dust;
  assert.equal(born.id,star.id);
  assert.equal(mergeCandidates(next,uid)[0].uid,born.uid);
  assert.equal(repeatStar(next),null);
  const grown=mergeDust(next,uid,born.uid,now+60000).dust;
  assert.equal(unlockedStories(grown),open+1);
  assert.equal(repeatStar(next),null);
  grown.readStories.push(open);
  assert.ok(repeatStar(next));
 }
});
test('a chosen goal, tutorial, full galaxy, unread story or matching star takes priority',()=>{
 for(const edit of [s=>s.collectionBook.target='pink',s=>s.ownedFurniture=[],s=>s.importedCats=true,s=>s.roomLevel=1,
  s=>s.dusts[0].readStories=[],s=>s.dusts.push({...s.dusts[1],uid:s.nextUid++}),
  s=>s.collectionBook.discovered=DUSTS.map(d=>d.id)]){
  const s=player();edit(s);assert.equal(repeatStar(s),null,String(edit));
 }
});
test('stored matches, finished species and fully grown stars are skipped',()=>{
 for(const edit of [s=>s.dusts.push({...s.dusts[0],uid:s.nextUid++,stored:true}),
  s=>s.finalObservations.crumb={},s=>Object.assign(s.dusts[0],{xp:10,readStories:[0,1,2,3,4]})]){
  const s=player();s.selectedUid=1;assert.equal(repeatStar(s).id,'crumb');edit(s);
  const d=repeatStar(s);assert.notEqual(d?.id,'crumb',String(edit));
 }
});
test('names take the right Korean particle and an English line',()=>{
 const ko=(k)=>k,en=(k,e)=>e;
 assert.equal(repeatStarCopy('soot',ko,k=>k).title,'움브라를 한 번 더 만나기');
 assert.equal(repeatStarCopy('cloud',ko,k=>k).title,'구상성단을 한 번 더 만나기');
 assert.equal(repeatStarCopy('soot',en,()=>'Umbra').title,'Meet Umbra again');
 for(const {id,name} of DUSTS)assert.match(repeatStarCopy(id,ko,k=>k).title,/[가-힣]+(을|를) 한 번 더 만나기$/,name);
});
