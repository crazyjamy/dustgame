import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {uiIcon} from '../web/ui-icons.mjs';

const read=name=>readFileSync(new URL('../web/'+name,import.meta.url),'utf8');
const source=read('dust.mjs');
const dock=source.slice(source.indexOf('function careDock('),source.indexOf('function hideDustPopup('));
function render({english=false,companion=false,candidates=[],xp=2}={}){
 return vm.runInNewContext(dock+';careDock(active)',{
  active:{uid:23,id:'crumb',xp},state:{},uiIcon,
  remainingCompanion:()=>companion,mergeCandidates:()=>candidates,
  tripCopy:(ko,en)=>english?en:ko,journeyComplete:()=>false,dustPortrait:()=>'',
  starIdentity:(_,id)=>id,selectedIncome:()=>'timer',hasJourney:()=>true,journeyCue:()=>'clue'
 });
}
test('quick actions show localized labels and keep the selected star and timer',()=>{
 for(const english of [false,true]){
  const html=render({english});
  for(const label of english?['Star profile','Store','Merge stars']:['별 상세보기','보관하기','별 합치기']){
    assert.ok(html.includes('<span>'+label+'</span>'));
  }
  assert.match(html,/dustPopupName[\s\S]*timer[\s\S]*data-detail="crumb" data-detail-uid="23"[\s\S]*data-store="23"[\s\S]*data-open-merge="23"[\s\S]*clue/);
 }
});
test('companion and maximum level restrictions survive the new layout',()=>{
 assert.doesNotMatch(render({companion:true}),/data-open-merge/);
 assert.match(render({companion:true,candidates:[{}]}),/data-open-merge/);
 assert.match(render({xp:10,english:true}),/data-open-merge="23" disabled>.*Max level/);
});
test('only the star picker gives all quick actions full touch targets',()=>{
 const css=read('star-detail.css');
 for(const selector of ['.compact-income','.compact-actions .button']){
  const rule=css.split('#dustPopup .star-quick '+selector+' {')[1].split('}')[0];
  assert.match(rule,/min-width: var\(--size-reading-target\)/);
  assert.match(rule,/min-height: var\(--size-(primary-touch-target|reading-target)\)/);
 }
});
