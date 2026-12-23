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

test('expedition records keep a stable viewport and pagination restores the inner scroll position', async()=>{
 const {readFileSync}=await import('node:fs');
 const behavior=readFileSync(new URL('../web/notebook-scroll.mjs',import.meta.url),'utf8');
 const source=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.ok(behavior.includes('.trip-book-content:not([data-trip-panel="discover"])'));
 assert.ok(source.includes('data-trip-panel="${tab}"'));
 const handler=source.slice(source.indexOf('if(a.expeditionMore)'),source.indexOf("if('starlightWindow' in a)"));
 assert.ok(handler.includes("section.closest('.trip-book-content')"));
 assert.ok(handler.includes('scroller.scrollTop=top'));
 assert.ok(handler.includes("querySelectorAll('.notification-row')[displayed]"));
 assert.ok(handler.includes('focus({preventScroll:true})'));
});

test('focused Nari tabs cannot collapse under a press on the story archive',()=>{
 const visible=scrollTabState({anchor:0,hidden:false},18,{focused:true});
 assert.deepEqual(visible,{anchor:18,hidden:false});
 assert.equal(scrollTabState(visible,18).hidden,false);
 assert.equal(scrollTabState(visible,34).hidden,true);
 assert.equal(scrollTabState({anchor:34,hidden:true},35,{focused:true,engaged:false}).hidden,false);
});
