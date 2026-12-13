import test from 'node:test';
import assert from 'node:assert/strict';
import {DUSTS} from '../web/dust-data.mjs';
import {restore, mergeDust, readStory, unlockedStories} from '../web/dust-engine.mjs';
import {collectTrip} from '../web/star-trips.mjs';
import {normalizeScene, sceneState, sceneStory, storyEntries} from '../web/dev-scenes.mjs';

const seed = (mode, rank=1) => sceneState(normalizeScene({mode,star:'cocoa',rank}));
test('a zero-star rehearsal restores only with explicit support for empty games',()=>{
  const raw=JSON.stringify(seed('empty'));
  assert.throws(()=>restore(raw));
  const empty=restore(raw,Date.now(),{allowEmpty:true});
  assert.deepEqual(empty.dusts,[]);
  assert.deepEqual(empty.collectionBook.discovered,[]);
  const stored=restore(JSON.stringify(seed('stored')));
  assert.equal(stored.dusts[0].stored,true);
  assert.equal(stored.selectedUid,null);
});
test('each merge rehearsal unlocks exactly the selected next episode',()=>{
  for(let rank=1;rank<=5;rank++){
    const game=seed('merge',rank);
    assert.equal(unlockedStories(game.dusts[0]),rank-1);
    assert.equal(mergeDust(game,1,2).ok,true);
    assert.equal(unlockedStories(game.dusts[0]),rank);
    assert.equal(readStory(game,1,rank-1).ok,true);
    assert.equal(restore(JSON.stringify(game)).dusts[0].readStories.length,rank);
  }
});
test('every star has all ten preview entries without a player save',()=>{
  for(const star of DUSTS){
    const entries=storyEntries(star.id);
    assert.equal(entries.length,10);
    for(const {id} of entries){
      const scene=normalizeScene({mode:'story',star:star.id,entry:id});
      const page=sceneStory(scene);
      assert.ok(page.title && (page.body||page.greeting));
    }
  }
});
test('new and previously collected cards use the normal one-time return flow',()=>{
  for(const mode of ['newCard','repeatCard']){
    const s=seed(mode);
    assert.equal(s.life.postcards.length,mode==='newCard'?0:1);
    assert.equal(collectTrip(s),true);
    const reloaded=restore(JSON.stringify(s));
    assert.equal(reloaded.life.postcards.length,1);
    assert.equal(collectTrip(reloaded),false);
  }
});

test('farewell rehearsal starts ready for any chosen star without completing it',()=>{
 for(const {id} of DUSTS){
  const scene=normalizeScene({mode:'farewell',star:id});
  const s=sceneState(scene);
  assert.equal(s.dusts[0].id,id);
  assert.equal(s.dusts[0].xp,10);
  assert.deepEqual(s.dusts[0].readStories,[0,1,2,3,4]);
  assert.deepEqual(restore(JSON.stringify(s)).finalObservations,{});
 }
});

test('the shelter rehearsal starts fresh or just before the last memory; no final reward is granted',()=>{
 const start=seed('shelterStart'),ready=seed('shelterReady');
 assert.equal(start.roomLevel,1);assert.equal(start.dusts[0].xp,0);
 assert.deepEqual(start.roomMemory.read,[]);assert.equal(start.roomMemory.claimed,false);
 assert.equal(ready.roomLevel,3);assert.deepEqual(ready.roomMemory.read,[0,1,2,3]);
 assert.equal(ready.roomMemory.claimed,false);assert.equal(ready.roomMemory.placed,false);
 const reloaded=restore(JSON.stringify(ready));assert.deepEqual(reloaded.roomMemory,ready.roomMemory);
 assert.equal(reloaded.gold,60);assert.equal(reloaded.sparkles,6);
});
