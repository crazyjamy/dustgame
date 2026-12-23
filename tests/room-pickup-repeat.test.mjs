import test from 'node:test';
import assert from 'node:assert/strict';
import {createPickupGuard} from '../web/star-directory.mjs';

const button=(id,x=0,kind='dailySparkle')=>({
 dataset:{[kind]:String(id)},
 getBoundingClientRect:()=>({left:x,right:x+48,top:0,bottom:48})
});
const tap={detail:1,clientX:24,clientY:24};
const ok=()=>true;

test('QA-028 a new owner at the same spot cannot take the second tap, even with a new element',async()=>{
 let t=0,count=0;
 const claim=createPickupGuard(()=>t);
 const collect=()=>{count++;return true};
 assert.ok(await claim(button(2),tap,collect));
 for(t of [133,140,299])assert.equal(await claim(button(1),tap,collect),false);
 assert.equal(count,1);
 t=300;
 assert.ok(await claim(button(1),tap,collect));
 assert.equal(count,2);
});
test('QA-028 reused gold buttons retain the original recipient and area across a save',async()=>{
 let t=0;
 const claim=createPickupGuard(()=>t),gold=button(2,0,'collectGold');
 await claim(gold,tap,async()=>{t=400;gold.dataset.collectGold='1';return true});
 assert.equal(await claim(gold,{detail:0},ok),false);
 assert.ok(await claim(button(3,52),{...tap,clientX:76},ok));
 assert.equal(await claim(gold,tap,ok),false);
 assert.ok(await claim(button(2),tap,ok));
});
test('QA-028 failed saves do not lock the area and a moved button uses the actual tap point',async()=>{
 const claim=createPickupGuard(()=>0);
 assert.equal(await claim(button(2),tap,()=>false),false);
 assert.ok(await claim(button(1),tap,ok));
 assert.equal(await claim(button(3,20),{...tap,clientX:46},ok),false);
 assert.ok(await claim(button(3,20),{...tap,clientX:54},ok));
});

test('QA-028 uses event time when a quick second click waits behind a busy frame',async()=>{
 let t=100;
 const claim=createPickupGuard(()=>t);
 await claim(button(2),{...tap,timeStamp:95},ok);
 t=650;
 assert.equal(await claim(button(1),{...tap,timeStamp:245},ok),false);
 assert.ok(await claim(button(1),{...tap,timeStamp:405},ok));
});
test('QA-028 reserves the original area while saving and releases it on failure',async()=>{
 const claim=createPickupGuard(()=>100);
 let finish;
 const pending=claim(button(2),tap,()=>new Promise(resolve=>{finish=resolve}));
 assert.equal(await claim(button(1),tap,ok),false);
 assert.ok(await claim(button(3,52),{...tap,clientX:76},ok));
 finish(false);
 await pending;
 await assert.rejects(claim(button(2),tap,async()=>{throw Error('storage')}),/storage/);
 assert.ok(await claim(button(1),tap,ok));
});
test('QA-028 a sparkle that moves onto the same star’s gold cannot take the second tap',async()=>{
 let t=0;
 const claim=createPickupGuard(()=>t);
 const gold=button(2,0,'collectGold');
 gold.closest=()=>({querySelector:()=>button(2,52)});
 await claim(gold,tap,ok);
 t=200;
 assert.equal(await claim(button(2),tap,ok),false);
 assert.ok(await claim(button(2,52),{...tap,clientX:76},ok));
 t=300;
 assert.ok(await claim(button(2),tap,ok));
});
