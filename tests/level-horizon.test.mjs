import test from 'node:test';
import assert from 'node:assert/strict';
import {ROOMS} from '../web/rooms.mjs';
import {showHorizon} from '../web/level-horizon.mjs';

function fixture(t){
 const ctx={
  setTransform(){},fillRect(){},save(){},restore(){},translate(){},scale(){},
  createRadialGradient(){return {addColorStop(){}}},beginPath(){},fill(){},stroke(){},ellipse(x,y,rx,ry){this.top=y-ry},
  getImageData(x,y,w,h){return {data:new Uint8ClampedArray(w*h*4)}},putImageData(){}
 };
 const host={clientWidth:90,clientHeight:170,
  querySelector(s){return s==='.gl-haze'?this.sky:this.canvas},
  prepend(c){this.canvas=c}
 };
 const old=globalThis.document;
 t.after(()=>{if(old)globalThis.document=old;else delete globalThis.document});
 globalThis.document={createElement:()=>({dataset:{},setAttribute(){},getContext(){ctx.canvas=this;return ctx},remove(){delete host.canvas}})};
 return {host,ctx};
}
test('은하계 100레벨 모두 지평선 57%를 유지하고 테마가 바뀔 때만 교체한다',t=>{
 const {host,ctx}=fixture(t);
 const canvases=new Set();
 for(const room of ROOMS){
  showHorizon(host,room);
  assert.equal(host.canvas.dataset.sky,room.theme+'-1');
  assert.ok(Math.abs(ctx.top/1688-.57)<1e-8);
  canvases.add(host.canvas);
 }
 assert.equal(canvases.size,10);
});
test('공방 배경에만 레벨 빛 30%를 적용하고 기본 배경과 탭 이동 시 해제한다',t=>{
 const {host}=fixture(t),room=ROOMS[9];
 host.sky=true;showHorizon(host,room);
 assert.equal(host.canvas.dataset.sky,'1-0.3');
 host.sky=false;showHorizon(host,room);
 assert.equal(host.canvas.dataset.sky,'1-1');
 showHorizon(host,null);assert.equal(host.canvas,undefined);
});

test('상점 배너는 현재 공간의 레벨과 장착한 배경에 맞게 빛을 그린다',t=>{
 const {host,ctx}=fixture(t);
 host.classList={contains:name=>name==='gl-cover'};
 host.clientWidth=549;host.clientHeight=69;
 for(const room of [ROOMS[0],ROOMS[9],ROOMS[99]]){
  host.sky=room.level>=10;
  showHorizon(host,room);
  assert.equal(host.canvas.dataset.sky,room.theme+'-'+(host.sky ? .3 : 1));
  assert.ok(Math.abs(ctx.top/1688-.57)<1e-8);
  assert.equal(host.canvas.width,1098);
 }
});
