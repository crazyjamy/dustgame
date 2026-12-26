import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {DUSTS} from '../web/dust-data.mjs';
import letters from '../web/final-postcard-text.mjs';
import {LUMI_LINES} from '../web/lumi-lines.mjs';
const ui=readFileSync(new URL('../web/dust.mjs',import.meta.url),'utf8');
test('every star has its own short note in both languages',()=>{
 assert.deepEqual(Object.keys(LUMI_LINES).sort(),DUSTS.map(d=>d.id).sort());
 for(const n of [0,1])assert.equal(new Set(Object.values(LUMI_LINES).map(line=>line[n])).size,DUSTS.length);
 for(const [id,[ko,en]] of Object.entries(LUMI_LINES)){
  assert.ok(ko.includes(letters[id].ko.name)&&en.includes(letters[id].en.name),id);
  assert.match(ko,/어요\.$/,id);
  assert.ok(ko.length<=64&&en.length<=120,id);
  assert.doesNotMatch(en,/\b(he|she|him|her|his|hers)\b/i,id);
 }
});
test('the note appears only after the fifth growth story',()=>{
 const body=ui.slice(ui.indexOf('function finalGrowthLine('),ui.indexOf('function growthReaderBody('));
 for(const lang of [0,1]){
  const line=vm.runInNewContext(body+'\nfinalGrowthLine',{LUMI_LINES,tripCopy:(...t)=>t[lang]});
  for(const {id} of DUSTS){
   for(const index of [0,1,2,3])assert.equal(line(id,index),'');
   assert.ok(line(id,4).includes('<p>'+LUMI_LINES[id][lang]+'</p>'),id);
  }
 }
});
