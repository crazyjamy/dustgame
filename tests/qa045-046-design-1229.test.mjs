import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {clearSpot} from '../web/room-clear.mjs';
const css=readFileSync(new URL('../web/action-surfaces.css',import.meta.url),'utf8');
const app=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
const nari={left:324,right:380,top:655,bottom:711},moa={left:324,right:382,top:553,bottom:613};
const room={half:39,blockers:[nari,moa],width:390,height:721};
const covers=(p,b,h=39)=>p.x+h>b.left&&p.x-h<b.right&&p.y+h>b.top&&p.y-h<b.bottom;
test('QA-045 a star under a fixed room button is shown beside it',()=>{
 for(const at of [{x:340,y:690},{x:352,y:585},{x:300,y:660}]){
  const to=clearSpot(at,room);
  assert.ok(!covers(to,nari)&&!covers(to,moa),JSON.stringify(to));
  assert.ok(to.x>=39&&to.x<=351&&to.y>=39&&to.y<=682);
 }
});
test('QA-045 a clear star stays where it was, and a moved one keeps its distance',()=>{
 assert.deepEqual(clearSpot({x:120,y:300},room),{x:120,y:300});
 const other={x:270,y:675},to=clearSpot({x:320,y:680},{...room,others:[other]});
 assert.ok(!covers(to,nari));assert.ok(Math.hypot(to.x-other.x,to.y-other.y)>=44-1e-6);
});
test('QA-045 a birth slot only has to leave the middle of a star free',()=>{
 const slot={core:true,left:173,right:217,top:200,bottom:244},area={...room,blockers:[slot]};
 assert.deepEqual(clearSpot({x:240,y:222},area),{x:240,y:222});
 const to=clearSpot({x:195,y:225},area);
 assert.ok(!covers(to,slot,6));assert.ok(Math.hypot(to.x-195,to.y-225)<44);
});
test('QA-045 with no clear spot the star keeps its place',()=>{
 assert.deepEqual(clearSpot({x:50,y:50},{half:39,blockers:[{left:0,right:100,top:0,bottom:100}],width:100,height:100}),{x:50,y:50});
});
test('QA-045 hand-placed stars are never moved and nothing is saved',()=>{
 const body=app.slice(app.indexOf('function clearRoomButtons'),app.indexOf('function screenProp'));
 assert.match(body,/if\(star\.fixed\)continue/);
 assert.doesNotMatch(body,/save\(|roomPositions\.dust\[[^\]]+\]\s*=[^=]/);
 for(const id of ['roomQuestGuide','togglePlacement','adventureDoor','fairyCollect'])assert.ok(body.includes('#'+id));
});
test('QA-046 the reward colour is as strong as the shared neutral rule and comes after it',()=>{
 const shared=css.indexOf('.button:is(.secondary, .primary, .reward):not(.text-button) {'),reward=css.indexOf('.button.reward:not(.text-button) {');
 assert.ok(shared>=0&&reward>shared);
 assert.match(css.slice(reward,reward+140),/--action-bg: var\(--color-reward\)/);
});
