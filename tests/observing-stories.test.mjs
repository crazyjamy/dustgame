import test from 'node:test';
import assert from 'node:assert/strict';
import {otherSkyCard, collectOtherSky, observingNotebook, light, sky} from '../web/constellation.mjs';
import {observingStories} from '../web/observing-stories.mjs';

test('all 38 notebook entries unlock distinct Korean and English stories from the original saved name', () => {
 const state = {};
 const names = [];
 for (let i = 0; i < 38; i++) {
  const day = new Date(Date.UTC(2026,11,8+i)).toISOString().slice(0,10);
  const name = otherSkyCard(state,day).figure[0];
  assert.ok(collectOtherSky(state,day,name,day));
  names.push(state.otherSkyNotes[day]);
 }
 assert.equal(new Set(names).size,38);
 for (const language of [0,1]) {
  const texts=names.map(name=>observingStories[name][language]);
  assert.equal(new Set(texts).size,38);
  assert.ok(texts.every(text=>typeof text==='string' && text.length>40));
 }
});

test('last light automatically archives all 50 Seoul stories, alongside 38 other skies', () => {
 const state = {};
 const seen = new Set();
 for (let i=0;i<365;i++) {
  const date=new Date(Date.UTC(2026,0,i+1)).toISOString().slice(0,10);
  const [name, stars]=sky(date);
  if (!seen.has(name)) {
   for (let j=1;j<stars.length;j++) assert.equal(light(state,'루미',false,date),undefined);
   assert.equal(observingNotebook(state).seoulCount,seen.size);
   assert.equal(light(state,'루미',false,date),name);
   seen.add(name);
  }
  light(state,'루미',true,date);
  if (i<38) collectOtherSky(state,date,otherSkyCard(state,date).figure[0],date);
 }
 const book=observingNotebook(JSON.parse(JSON.stringify(state)));
 assert.deepEqual([book.seoulCount,book.otherCount,book.notes.length,book.total],[50,38,88,88]);
 assert.equal(new Set(book.notes.map(n=>n.name)).size,88);
 for(const lang of [0,1]) {
  const texts=book.notes.map(n=>observingStories[n.name][lang]);
  assert.ok(texts.every(t=>typeof t==='string' && t.length>40));
  assert.equal(new Set(texts).size,88);
 }
});

test('old full receipts retain their earliest observation and undated completions stay undated', () => {
 const state={nightSky:{counts:{카시오페이아자리:5,오리온자리:7},days:{
  '2026-12-08':{count:5},'2026-12-07':{count:5},'2026-12-06':{count:4}
 }}};
 const notes=observingNotebook(state).notes;
 assert.deepEqual(notes.map(n=>[n.name,n.date]),[['카시오페이아자리','2026-12-07'],['오리온자리',null]]);
});

test('missing entries use each outline size and move to the collection only once', () => {
 const state={};
 const day='2026-12-08', [name,stars]=sky(day);
 const required=()=>observingNotebook(state).missingSeoul.find(row=>row.name===name)?.remaining;
 assert.equal(required(),stars.length);
 for(let i=1;i<stars.length;i++){
  light(state,'루미',false,day);
  assert.equal(required(),stars.length-i);
 }
 light(state,'루미',false,day);
 assert.equal(required(),undefined);
 const other=otherSkyCard(state,day).figure[0];
 assert.ok(observingNotebook(state).missingOther.includes(other));
 collectOtherSky(state,day,other,day);
 const {notes,missingOther,missingSeoul}=observingNotebook(JSON.parse(JSON.stringify(state)));
 assert.equal(missingOther.length,37);
 assert.equal(missingSeoul.length,49);
 assert.equal(notes.length,2);
 assert.equal(new Set([...missingOther,...missingSeoul.map(x=>x.name),...notes.map(x=>x.name)]).size,88);
});
