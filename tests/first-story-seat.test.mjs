import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,mix,finishMix,storeDust,getDust} from '../web/dust-engine.mjs';
import {nextGoal} from '../web/progression.mjs';

test('All first observations lead to a pair without storing the first Sola',()=>{
 const species=new Set();
 for(let i=0;i<50;i++){
  const s=createState();
  assert(mix(s,{},0,()=>(i+0.5)/50).ok);
  const {dust}=finishMix(s,1400);
  species.add(dust.id);
  const goal=nextGoal(s);
  if(dust.id!=='crumb'){
   assert.equal(goal.action,'duplicate');
   assert.equal(goal.uid,1);
   assert(!dust.stored);
   assert(storeDust(s,dust.uid).ok);
   assert(mix(s,getDust('crumb'),2000).ok);
   finishMix(s,3400);
  }
  assert.equal(nextGoal(s).action,'merge');
 }
 assert.equal(species.size,50);
});
