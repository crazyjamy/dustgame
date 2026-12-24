import test from 'node:test';
import assert from 'node:assert/strict';
import {rememberFairyVisit,familiarFairy} from '../web/fairy-visits.mjs';
import {fairyDirector,updateFairies} from '../web/fairy-moods.mjs';
import {createState,restore} from '../web/dust-engine.mjs';
import {encodeSave,decodeSave} from '../web/save-files.mjs';
import {defaultPreferences} from '../web/player-settings.mjs';
const t=Date.UTC(2026,11,22,14,59,59),day=86400000;
test('three independent Korean reward days, no farming, streak requirement or score inflation',()=>{
 const s={};
 for(const id of ['keeper','nari','fairy']){
  assert.equal(familiarFairy(s,id),false);
  for(const time of [t,t,t-day,t+1000])rememberFairyVisit(s,id,time);
  assert.equal(s.fairyVisits[id].count,2);
  assert.equal(familiarFairy(s,id),false);
  rememberFairyVisit(s,id,t+8*day);
  assert.ok(familiarFairy(s,id));
  const cap=JSON.stringify(s);
  rememberFairyVisit(s,id,t+9*day);assert.equal(JSON.stringify(s),cap);
 }
});
test('old saves have no inferred bond; backups retain only valid records without changing rewards',()=>{
 const s=createState(t);
 Object.assign(s,{fairyOwned:true,adventureCount:20,nariObservation:2});
 assert.equal(restore(JSON.stringify(s),t).fairyVisits,undefined);
 for(let i=0;i<3;i++)rememberFairyVisit(s,'fairy',t+i*day);
 const original=structuredClone(s.fairyVisits);
 Object.assign(s.fairyVisits,{nari:{day:4,count:90},keeper:null,other:{day:1,count:3}});
 const {state}=decodeSave(encodeSave(s,defaultPreferences(),t+2*day),t+2*day);
 assert.deepEqual(state.fairyVisits,original);
 assert.equal(state.gold,s.gold);assert.equal(state.sparkles,s.sparkles);
 assert.equal(state.nariObservation,2);assert.equal(state.adventureCount,20);
});
test('welcome and matching saved events use the same timing, preserve the wink and reset on merge',()=>{
 const rows=[['fairy','fairyCollect','gold'],['keeper','adventureDoor','return'],['nari','roomQuestGuide','mission']];
 for(const [id,button,event] of rows){
  const make=()=>({dataset:{fairy:id},style:{setProperty(k,v){this[k]=v}},closest:()=>null,querySelector:()=>({})});
  let svg=make();
  const root={getElementById:k=>k===button?{querySelector:()=>svg}:null};
  const d=fairyDirector(0,null,k=>k===id);
  const run=(ms,enabled=true)=>updateFairies(root,d,ms,enabled);
  d.signal('welcome',0);run(0);run(1000);
  assert.equal(svg.dataset.familiar,'welcome');assert.equal(svg.dataset.beaming,'');
  run(2700);assert.equal(svg.dataset.familiar,undefined);assert.equal(svg.dataset.beaming,undefined);
  d.signal(event,3000);run(3000);
  svg=make();run(4600);
  assert.equal(svg.style['--familiar-elapsed'],'-1600ms');
  assert.equal(svg.dataset.beaming,id==='nari'?undefined:'');
  run(5400);assert.equal(svg.dataset.beaming,id==='nari'?'':undefined);
  run(5500,false);assert.equal(svg.dataset.familiar,undefined);
  d.signal('merge',6000);run(6000);assert.equal(svg.dataset.familiar,undefined);
 }
});
