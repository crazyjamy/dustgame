import test from 'node:test';
import assert from 'node:assert/strict';
import {storyNavigation} from '../web/story-navigation.mjs';

for(const [position,count] of [[1,1],[1,3],[2,3],[3,3]]){
  test(`reader keeps all controls at ${position}/${count}`,()=>{
    const html=storyNavigation((ko,en)=>en,position>1 && 'data-prev',position<count && 'data-next','Growth stories',position,count);
    const buttons=html.match(/<button[^>]+>/g);
    assert.equal(buttons.length,3);
    assert.equal(buttons[0].includes('disabled'),position===1);
    assert.equal(buttons[2].includes('disabled'),position===count);
    assert.equal(buttons[0].includes('data-prev'),position>1);
    assert.equal(buttons[2].includes('data-next'),position<count);
    assert.match(buttons[1],/data-reader-list/);
    assert.ok(html.includes(`${position} / ${count}`));
  });
}
