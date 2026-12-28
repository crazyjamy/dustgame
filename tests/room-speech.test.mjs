import test from 'node:test';
import assert from 'node:assert/strict';
import {speechMemory,greetingLine} from '../web/room-speech.mjs';
import {GREETINGS} from '../web/star-greetings.mjs';
test('one entry per tab, one copy per star, including across reloads',()=>{
 const data=new Map(),store=()=>({getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)});
 const a={uid:1,id:'crumb'},b={uid:2,id:'crumb'};
 const m=speechMemory(store,'game');
 assert(m.enter());assert.equal(m.line(a,'hi'),'hi');assert.equal(m.line(a,'hi'),'');
 const next=speechMemory(store,'game');assert(!next.enter());
 assert.equal(next.line(a,'hi'),'');assert.equal(next.line(b,'hi'),'hi');assert.equal(next.line(a,'cozy'),'cozy');
 assert(speechMemory(store,'dev').enter());
});
test('speech still works in memory when storage is unavailable',()=>{
 const m=speechMemory(()=>{throw Error('blocked')},'test');
 assert(m.enter());assert(!m.enter());
 for(const k of Object.keys(GREETINGS)){
  assert.match(greetingLine(k,(ko,en)=>en),/[a-z]/);
  assert.match(greetingLine(k,ko=>ko),/[가-힣]/)
 }
});
