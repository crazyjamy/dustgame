import test from 'node:test';
import assert from 'node:assert/strict';
import {scrollTabState} from '../web/notebook-scroll.mjs';
test('notebook tabs hide after intentional downscroll, reveal on upscroll and reset at top',()=>{
 let s={anchor:0,hidden:false};
 s=scrollTabState(s,8); assert.equal(s.hidden,false);
 s=scrollTabState(s,20); assert.equal(s.hidden,true);
 s=scrollTabState(s,17); assert.equal(s.hidden,true);
 s=scrollTabState(s,7); assert.equal(s.hidden,false);
 s=scrollTabState(s,50); assert.equal(s.hidden,true);
 s=scrollTabState(s,35,{engaged:false}); assert.equal(s.hidden,true);
 s=scrollTabState(s,-10); assert.equal(s.hidden,false);
});
