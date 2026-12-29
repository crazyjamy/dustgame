import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {birthSlotNudge} from '../web/birth-slot-room.mjs';

const css=f=>readFileSync(new URL('../web/'+f,import.meta.url),'utf8');

test('QA-043: the merge tray cancel keeps a 44px target and the bottom menu hides while the tray is open',()=>{
 const growth=css('dust-growth.css');
 assert.match(growth,/\.sky-merge-row \.text-button\{[^}]*min-width:var\(--size-reading-target\);min-height:var\(--size-reading-target\)/);
 assert.match(growth,/body:has\(#skyMerge\) \.app-shell > \.navigation\{visibility:hidden;pointer-events:none\}/);
});

test('QA-043: the native iOS tab bar hides for the merge tray too',()=>{
 const bridge=readFileSync(new URL('../mobile/tab-bar.mjs',import.meta.url),'utf8');
 assert.match(bridge,/isVisible = \(\) =>[^;]*&& !document\.getElementById\('skyMerge'\);/);
 assert.match(bridge,/observer\.observe\(document\.body, \{ \.\.\.classChanges, childList: true \}\);/);
});

test('QA-043: merge tray buttons use the shared action surfaces and sizes',()=>{
 const actions=css('action-surfaces.css'),app=css('dust.mjs');
 assert.match(actions,/:is\(#main#main, #modal#modal, #startup, #skyMerge#skyMerge\) \.button/);
 assert.match(css('galaxy-theme.css'),/:is\(#main,#modal,#skyMerge\) \.button\.action-large \{/);
 const trays=app.slice(app.indexOf('function openMerge('),app.indexOf('function pairButton('))+app.slice(app.indexOf('function previewMerge('),app.indexOf('guides.signal(\'merge\''));
 for(const [tag] of trays.matchAll(/<button class="button [^>]*>/g))assert.match(tag,/action-large/);
});

test('QA-044: a birth slot steps off a decor it covers and stays put otherwise',()=>{
 const bounds={left:0,top:92,right:320,bottom:501};
 // 320×568 guest scene before the fix: rarity slot over the Solar Wind Detector.
 const slot={left:138,top:227,right:182,bottom:271},detector={left:121,top:213,right:160,bottom:275};
 const [dx,dy]=birthSlotNudge(slot,[detector],bounds);
 const moved={left:slot.left+dx,right:slot.right+dx,top:slot.top+dy,bottom:slot.bottom+dy};
 assert.ok(dx>0&&dy===0,'moves away from the detector on its own side');
 assert.ok(moved.left>=detector.right+4,'leaves a 4px gap');
 assert.deepEqual(birthSlotNudge(slot,[{left:200,top:400,right:260,bottom:460}],bounds),[0,0]);
 // Never leaves the room.
 const edge={left:276,top:227,right:320,bottom:271};
 const [ex]=birthSlotNudge(edge,[{left:250,top:220,right:300,bottom:280}],bounds);
 assert.ok(edge.left+ex>=0&&edge.right+ex<=320);
});

test('QA-044: slot nudge is applied to the slot position and its merge animation',()=>{
 const layout=css('collection-layout.css');
 assert.match(layout,/left:calc\(50% \+ var\(--slot-x\) \+ var\(--slot-nudge-x,0px\)\)/);
 assert.match(layout,/top:calc\(50% \+ clamp\(28px,6%,42px\) \+ var\(--slot-y\) \+ var\(--slot-nudge-y,0px\)\)/);
 assert.match(layout,/var\(--slot-x\) \+ var\(--slot-nudge-x,0px\)\) \* -1/);
 const dust=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(dust,/function placeRoomPickups\(production=null\)\{\n placeBirthSlots\(\);/);
});
