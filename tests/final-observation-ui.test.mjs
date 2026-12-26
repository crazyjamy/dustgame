import test from 'node:test';
import assert from 'node:assert/strict';
import {mountFinalPostcard} from '../web/final-postcards.mjs';
import letters from '../web/final-postcard-text.mjs';
import {escapeText as esc, storyNote} from '../web/story-text.mjs';
test('all final postcards preserve both faces and use static shared note with every source',()=>{
 for(const [id,letter] of Object.entries(letters)) for(const language of ['ko','en']) for(const choice of [false,true]){
  const stage={}, button={}, sheet={dataset:{show:'front'},style:{setProperty(){}},children:[]};
  const root={querySelector(selector){return selector==='.final-letter-sheet'?sheet:selector==='[data-flip]'?button:stage;}};
  mountFinalPostcard(root,{star:{id,color:'#abcdef'},art:()=>'',esc,language,choice});
  assert.match(root.innerHTML,/data-side="front"/);
  assert.match(root.innerHTML,/data-side="back"/);
  assert.match(root.innerHTML,/data-note-author="lumi"/);
  assert.match(root.innerHTML,/data-card-surface="surface"/);
  assert.doesNotMatch(root.innerHTML,/<details|<summary/);
  assert.ok(root.innerHTML.includes(esc(letter[language].note)));
  for(const {url,title} of letter.sources){assert.ok(root.innerHTML.includes(esc(url)));assert.ok(root.innerHTML.includes(esc(title)));}
  // Every front carries the star's own line. The successor's hello stays on older cards only.
  assert.ok(root.innerHTML.includes('<p>'+esc(letter[language].front)+'</p>'));
  assert.equal(root.innerHTML.includes('<p>'+esc(letter[language].back)+'</p>'),!choice);
  assert.equal(root.innerHTML.includes('final-closing-story'),!choice);
  if(!choice)assert.ok(root.innerHTML.replace(/<[^>]+>/g,'').includes(esc(letter[language].story)));
  button.onclick();assert.equal(sheet.dataset.show,'back');button.onclick();assert.equal(sheet.dataset.show,'front');
 }
});
test('common story note accepts multiple sources without altering single link behavior',()=>{
 const markup=storyNote('Note','Text',{source:'https://example.com',sources:[{url:'https://example.org',title:'A & B'}]});
 assert.equal((markup.match(/<a /g)||[]).length,2);assert.match(markup,/A &amp; B/);
});
