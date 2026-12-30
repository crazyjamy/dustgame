import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {clearSpot,decorCore} from '../web/room-clear.mjs';
const app=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
// Measured on the test build, 375×667 DEV ‘오늘의 손님 · Lv.30’ (room 375×508): Nari bottom right,
// the Navigation Beacon just above it, and the other decorations of the scene.
const nari={left:309,right:365,top:442,bottom:498},beacon={left:310,right:358,top:365,bottom:433};
const others=[[129,246,325,478],[47,104,316,388],[265,335,420,473],[146,185,158,220]].map(([left,right,top,bottom])=>({left,right,top,bottom}));
const room={half:39,blockers:[nari],width:375,height:508};
const coversPoint=(p,x,y,h=39)=>Math.abs(p.x-x)<h&&Math.abs(p.y-y)<h;
const covers=(p,b,h=39)=>p.x+h>b.left&&p.x-h<b.right&&p.y+h>b.top&&p.y-h<b.bottom;
test('QA-051 a star stepping away from Nari leaves the middle of a decoration free',()=>{
 const at={x:330,y:460},avoid=[beacon,...others].map(decorCore);
 const old=clearSpot(at,room);
 assert.ok(coversPoint(old,334,399),'without avoid the star lands on the beacon (the bug): '+JSON.stringify(old));
 const to=clearSpot(at,{...room,avoid});
 assert.ok(!covers(to,nari),JSON.stringify(to));
 for(const c of avoid)assert.ok(!covers(to,c),JSON.stringify({to,c}));
 assert.ok(!coversPoint(to,334,399),JSON.stringify(to));
});
test('QA-051 a star that is not covered keeps its spot beside a decoration',()=>{
 const at={x:300,y:380};
 assert.deepEqual(clearSpot(at,{...room,avoid:[decorCore(beacon)]}),at);
});
test('QA-051 with nowhere clear of the decorations a moved star still leaves the button',()=>{
 const area={half:39,blockers:[{left:40,right:100,top:40,bottom:100}],avoid:[{left:0,right:300,top:0,bottom:300}],width:300,height:300};
 const to=clearSpot({x:70,y:70},area);
 assert.ok(!covers(to,area.blockers[0]),JSON.stringify(to));
});
test('QA-051 decorCore is the middle half of the decoration',()=>{
 assert.deepEqual(decorCore({left:0,right:48,top:0,bottom:68}),{left:12,right:36,top:17,bottom:51});
});
test('QA-051 the room measures decorations per region and passes them as avoid only',()=>{
 const body=app.slice(app.indexOf('function clearRoomButtons'),app.indexOf('function screenProp'));
 assert.match(body,/measure\('button\.decor'\)\.map\(decorCore\)/);
 assert.match(body,/avoid:decorsAt\(star\.rest\)/);
 assert.match(body,/blockers:star\.rest===1\?\[\.\.\.buttons,\.\.\.birth\]:buttons,/);
});
