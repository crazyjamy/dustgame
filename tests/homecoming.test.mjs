import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,restore} from '../web/dust-engine.mjs';
import {moveRoomItem} from '../web/room-layout.mjs';
import {keepHomecomingLetter,toggleMemoryDecor} from '../web/room-memory.mjs';
test('homecoming mobile remembers its sky position while stored and after reload',()=>{
 const s=createState(0),id='homecoming-mobile';
 assert.equal(moveRoomItem(s,'furniture',id,28,-35).ok,false);
 Object.assign(s.roomMemory,{unlocked:[0,1,2,3],read:[0,1,2,3,4],claimed:true,placed:true});
 assert.equal(moveRoomItem(s,'furniture',id,28,-35).ok,true);
 s.roomMemory.placed=false;
 assert.equal(moveRoomItem(s,'furniture',id,58,-10).ok,false);
 const loaded=restore(JSON.stringify(s));
 assert.deepEqual(loaded.roomPositions.furniture[id],{x:28,y:-35});
 loaded.roomMemory.placed=true;
 assert.equal(moveRoomItem(loaded,'furniture',id,58,-10).ok,true);
});

test('homecoming keeps one separate postcard across storage, reload and later returns',()=>{
 const state=createState(0);
 const star=state.dusts[0];
 assert.equal(keepHomecomingLetter(state,star,10),false);
 state.roomMemory={version:1,claimed:true,placed:false,read:[0,1,2,3,4],unlocked:[0,1,2,3]};
 assert.equal(keepHomecomingLetter(state,star,20),false);
 toggleMemoryDecor(state);
 const routesBefore=state.life.postcards.length;
 assert.equal(keepHomecomingLetter(state,star,30),true);
 toggleMemoryDecor(state);
 const saved=restore(JSON.stringify(state),40);
 assert.deepEqual(saved.roomMemory.homecomingLetter,{dustId:star.id,nickname:'',at:30});
 toggleMemoryDecor(saved);
 assert.equal(keepHomecomingLetter(saved,star,50),false);
 assert.equal(saved.roomMemory.homecomingLetter.at,30);
 assert.equal(saved.life.postcards.length,routesBefore);
});
