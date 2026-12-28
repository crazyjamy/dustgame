import {readFileSync} from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {DUSTS} from '../web/dust-data.mjs';
import {SCOOT_LINES} from '../web/scoot-lines.mjs';
import {scootMoves,shownSpot} from '../web/room-scoot.mjs';

const room={width:390,height:720};
const star=(uid,x,y,more={})=>({uid,x,y,size:26,selected:false,placed:false,home:{x,y},...more});
const apply=(stars,moves)=>stars.map(s=>{const m=moves.find(m=>m.uid===s.uid);return m?{...s,x:m.x,y:m.y}:s;});
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

test('all 50 species step aside in their own words, in both languages',()=>{
 assert.deepEqual(Object.keys(SCOOT_LINES).sort(),DUSTS.map(d=>d.id).sort());
 for(const i of [0,1])assert.equal(new Set(Object.values(SCOOT_LINES).map(l=>l[i])).size,50);
 for(const [ko,en] of Object.values(SCOOT_LINES)){
  assert.ok(ko.length<=34&&/[가-힣]/.test(ko),ko);
  assert.ok(en.length<=60&&!/[가-힣]/.test(en),en);
 }
});

test('one of two covering stars moves just far enough and both stay neighbours',()=>{
 const stars=[star(1,180,570,{selected:true}),star(2,200,570)];
 const moves=scootMoves(stars,room);
 assert.deepEqual(moves.map(m=>[m.uid,m.home]),[[2,false]]);
 const [a,b]=apply(stars,moves);
 assert.ok(gap(a,b)>=30&&gap(a,b)<50,String(gap(a,b)));
 assert.deepEqual(scootMoves(apply(stars,moves),room),[],'settles after one step');
});

test('the selected star stays, then the hand-placed one',()=>{
 assert.equal(scootMoves([star(1,180,570),star(2,195,570,{selected:true})],room)[0].uid,1);
 assert.equal(scootMoves([star(1,180,570),star(2,195,570,{placed:true})],room)[0].uid,1);
 const both=[star(1,180,570,{placed:true}),star(2,195,570,{placed:true})];
 assert.equal(scootMoves(both,room)[0].uid,2,'hand-placed stars may also step aside');
});

test('stars that only sit side by side are left alone',()=>{
 assert.deepEqual(scootMoves([star(1,180,570),star(2,212,570)],room),[]);
});

test('a star goes home when the other one leaves, unless it is selected',()=>{
 const away=star(2,215,570,{home:{x:200,y:570}});
 assert.deepEqual(scootMoves([star(1,180,570),away],room),[]);
 assert.deepEqual(scootMoves([away],room),[{uid:2,x:200,y:570,home:true}]);
 assert.deepEqual(scootMoves([{...away,selected:true}],room),[]);
});

test('a tight automatic grid only makes room around the selected star',()=>{
 const grid=[];
 for(let i=0;i<50;i++)grid.push(star(i+1,32+(i%8)*45,520+Math.floor(i/8)*20,{size:12}));
 assert.deepEqual(scootMoves(grid,{...room,dense:true}),[]);
 grid[19].selected=true;
 const moves=scootMoves(grid,{...room,dense:true}),after=apply(grid,moves);
 assert.ok(moves.length>=1&&moves.length<=3);
 for(const m of moves)assert.ok(gap(after[19],m)>=gap(grid[19],grid[m.uid-1]));
 // Nobody else becomes harder to reach than the grid already made them.
 const closest=list=>Math.min(...list.flatMap((a,i)=>list.slice(i+1).map(b=>gap(a,b))));
 assert.ok(closest(after)>=closest(grid)-1e-9);
});

test('a star never steps onto a control or out of the room',()=>{
 const blocked=[{left:206,right:300,top:540,bottom:600}];
 const [m]=scootMoves([star(1,180,570,{selected:true}),star(2,184,570)],{...room,blocked});
 assert.ok(!(m.x>184&&m.x<322&&m.y>518&&m.y<622),JSON.stringify(m));
 const [edge]=scootMoves([star(1,24,570,{selected:true}),star(2,18,570)],room);
 assert.ok(edge.x>=16&&edge.x<=374);
});

test('planning leaves its input alone and an unmoved star is shown at home',()=>{
 const stars=[star(1,180,570),star(2,190,570)],copy=structuredClone(stars);
 scootMoves(stars,room);
 assert.deepEqual(stars,copy);
 const home={x:40,y:60};
 assert.equal(shownSpot(7,home),home);
});

test('only stars from Lv.3 talk while they step aside',()=>{
 const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
 assert.match(ui,/speakers:new Map\(visible\.filter\(d=>level\(d\.xp\)>=3\)/);
});
