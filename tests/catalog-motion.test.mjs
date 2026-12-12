import test from 'node:test';
import assert from 'node:assert/strict';
import {enterSections} from '../web/interaction-motion.mjs';

test('filter entrance keeps offscreen cards accessible without scheduling their animations',async t=>{
 const scheduled=[];
 let reduced=false;
 class Card {
  constructor(top){
   this.top=top;
   this.style={setProperty:(_,i)=>this.index=i,removeProperty:()=>delete this.index};
   this.classList={add:()=>scheduled.push([top,this.index]),remove:()=>{}};
  }
  getBoundingClientRect(){return {top:this.top,bottom:this.top+100};}
  getClientRects(){return [this.getBoundingClientRect()];}
  matches(){return false;}
  getAnimations(){
   return this.index===undefined?[]:[{animationName:'section-appear',finished:Promise.resolve()}];
  }
 }
 const env={HTMLElement:Card,document:{documentElement:{matches:()=>reduced}},window:{innerHeight:500},matchMedia:()=>({matches:true})};
 for(const [key,value] of Object.entries(env)){
  const previous=Object.getOwnPropertyDescriptor(globalThis,key);
  globalThis[key]=value;
  t.after(()=>previous?Object.defineProperty(globalThis,key,previous):delete globalThis[key]);
 }
 const grid={children:[-100,-10,200,499,500,700].map(y=>new Card(y)),classList:{contains:k=>k==='dust-grid'},closest:()=>null};
 enterSections(grid);
 assert.deepEqual(scheduled,[[-10,0],[200,1],[499,2]]);
 await Promise.resolve();
 assert.equal(grid.children.length,6);
 assert.ok(grid.children.every(card=>card.index===undefined));
 reduced=true;
 enterSections(grid);
 assert.equal(scheduled.length,3);
});
