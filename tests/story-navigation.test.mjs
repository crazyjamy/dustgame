import test from 'node:test';
import assert from 'node:assert/strict';
import {storyNavigation} from '../web/story-navigation.mjs';

test('a reader offers only adjacent entries and finishes at the unlocked boundary',()=>{
  const render=(previous,next,position,count)=>storyNavigation((ko,en)=>en,previous,next,'Growth stories',position,count);
  const only=render(null,null,1,1);
  assert.match(only,/Growth stories · 1 of 1 unlocked/);
  assert.match(only,/data-reader-finish/);
  assert.doesNotMatch(only,/Previous entry|Next entry/);
  const first=render(null,'data-next',1,3);
  assert.match(first,/Next entry/);
  assert.doesNotMatch(first,/Previous entry|data-reader-finish/);
  const middle=render('data-prev','data-next',2,3);
  assert.match(middle,/Previous entry/);
  assert.match(middle,/Next entry/);
  const last=render('data-prev',null,3,3);
  assert.match(last,/Previous entry/);
  assert.match(last,/Finish reading/);
  assert.doesNotMatch(last,/Next entry/);
});

test('the forward or finish button describes the entry currently being read',()=>{
  const render=(next,position)=>storyNavigation(ko=>ko,'data-prev',next,'성장 이야기',position,3);
  assert.match(render('data-next',2),/다음 편<br><small>성장 이야기 · 현재 2\/3<\/small>/);
  assert.match(render(null,3),/읽기 마치기<br><small>성장 이야기 · 현재 3\/3<\/small>/);
});
